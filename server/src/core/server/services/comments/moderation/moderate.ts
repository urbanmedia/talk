import { ERROR_CODES } from "coral-common/common/lib/errors";
import { Config } from "coral-server/config";
import { MongoContext } from "coral-server/data/context";
import {
  CommentNotFoundError,
  CommentRevisionNotFoundError,
  OperationForbiddenError,
} from "coral-server/errors";
import { GQLCOMMENT_STATUS } from "coral-server/graph/schema/__generated__/types";
import { EncodedCommentActionCounts } from "coral-server/models/action/comment";
import {
  createCommentModerationAction,
  CreateCommentModerationActionInput,
} from "coral-server/models/action/moderation/comment";
import {
  CommentLabel,
  getLatestRevision,
  hasRevision,
  retrieveComment,
  SCORE_CODE,
  updateCommentStatus,
} from "coral-server/models/comment";
import { Tenant } from "coral-server/models/tenant";
import { I18n } from "coral-server/services/i18n";
import { AugmentedRedis } from "coral-server/services/redis";
import { updateAllCommentCounts } from "coral-server/stacks/helpers";

export type Moderate = Omit<CreateCommentModerationActionInput, "storyID">;

/** narraltiv: an explicit per-decision value wins, else the moderator's setting (absent = on). */
/** narraltiv: PScore and lane labels at decision time (labels without a confidence are skipped). */
export function aiSnapshot(labels?: CommentLabel[]) {
  const scored = (labels || []).filter((l) => typeof l.confidence === "number");
  const score = scored.find((l) => l.code === SCORE_CODE);
  return {
    pscore: score ? score.confidence : null,
    route: score?.categories?.[0] ?? null,
    lanes: scored
      .filter((l) => l.code !== SCORE_CODE)
      .map((l) => ({ code: l.code, confidence: l.confidence ?? null })),
  };
}

export function trainingFor(
  requested: boolean | null | undefined,
  moderator: { aiTraining?: boolean }
): boolean {
  return typeof requested === "boolean"
    ? requested
    : moderator.aiTraining !== false;
}

export default async function moderate(
  mongo: MongoContext,
  redis: AugmentedRedis,
  config: Config,
  i18n: I18n,
  tenant: Tenant,
  input: Moderate,
  now: Date,
  isArchived = false,
  updateAllCommentCountsArgs: {
    actionCounts: Readonly<EncodedCommentActionCounts>;
    options?: {
      updateShared: boolean;
      updateStory: boolean;
      updateSite: boolean;
      updateUser: boolean;
    };
  }
) {
  if (
    tenant.dsa?.enabled &&
    input.status === GQLCOMMENT_STATUS.REJECTED &&
    !input.rejectionReason
  ) {
    throw new OperationForbiddenError(
      ERROR_CODES.VALIDATION,
      "DSA features enabled, rejection reason is required",
      "comment",
      "moderate"
    );
  }
  // TODO: wrap these operations in a transaction?
  const commentsColl =
    isArchived && mongo.archive ? mongo.archivedComments() : mongo.comments();

  // Get the comment that we're moderating.
  const comment = await retrieveComment(
    commentsColl,
    tenant.id,
    input.commentID
  );
  if (!comment) {
    throw new CommentNotFoundError(input.commentID);
  }

  // Get the latest revision on that comment.
  const revision = getLatestRevision(comment);

  // Ensure that the latest revision is the same revision that we're moderating.
  if (revision.id !== input.commentRevisionID) {
    // The revision has been updated since then! Ensure that this revision ID
    // does exist.
    if (!hasRevision(comment, input.commentRevisionID)) {
      throw new CommentRevisionNotFoundError(
        input.commentID,
        input.commentRevisionID
      );
    }

    // The comment has this revision, it just isn't the latest one. Return the
    // same comment back because we didn't modify anything.
    return { result: { before: comment, after: null } };
  }

  // TODO: (wyattjoh) this is a pretty race condition prone check here, replace
  // with a more concrete query that can prevent the comment being edited in the
  // time it takes to go from the above block to the next block.

  // Update the Comment's status.
  const result = await updateCommentStatus(
    mongo,
    tenant.id,
    input.commentID,
    input.commentRevisionID,
    input.status,
    isArchived
  );
  if (!result) {
    throw new CommentRevisionNotFoundError(
      input.commentID,
      input.commentRevisionID
    );
  }

  // narraltiv: only interactive decisions carry training; bulk paths (ban, deletion) stay unmarked.
  const { training, ...rest } = input;

  // Create the moderation action in the audit log.
  const action = await createCommentModerationAction(
    mongo,
    tenant.id,
    {
      ...rest,
      storyID: comment.storyID,
      ...(typeof training === "boolean" ? { training } : {}),
      ai: aiSnapshot(comment.labels),
    },
    now,
    isArchived
  );
  if (!action) {
    // TODO: wrap in better error?
    throw new Error("could not create moderation action");
  }

  // update the comment counts
  const counts = await updateAllCommentCounts(
    mongo,
    redis,
    config,
    i18n,
    {
      ...result,
      tenant,
      actionCounts: updateAllCommentCountsArgs.actionCounts,
    },
    updateAllCommentCountsArgs.options
  );

  return { result, counts };
}
