import {
  CommentNotFoundError,
  StoryNotFoundError,
  UserForbiddenError,
} from "coral-server/errors";
import GraphContext from "coral-server/graph/context";
import { getLatestRevision } from "coral-server/models/comment";
import {
  logReplySuggestionEvent,
  replySuggestionsEnabled,
  suggestReplies,
} from "coral-server/services/narraltiv/replySuggestions";

import {
  GQLLogReplySuggestionEventInput,
  GQLSuggestRepliesInput,
} from "coral-server/graph/schema/__generated__/types";

import { validateUserModerationScopes } from "./helpers";
import { WithoutMutationID } from "./util";

/** narraltiv: hidden reply suggestions for moderators. */
export const ReplySuggestions = (ctx: GraphContext) => ({
  suggest: async ({ commentID }: WithoutMutationID<GQLSuggestRepliesInput>) => {
    const viewer = ctx.user!;
    if (!replySuggestionsEnabled(ctx.config, viewer)) {
      throw new UserForbiddenError(
        "reply suggestions are not enabled",
        "suggestReplies",
        "mutation",
        viewer.id
      );
    }
    await validateUserModerationScopes(ctx, viewer, { commentID });

    const comment = await ctx.loaders.Comments.comment.load(commentID);
    if (!comment) {
      throw new CommentNotFoundError(commentID);
    }
    const story = await ctx.loaders.Stories.story.load(comment.storyID);
    if (!story) {
      throw new StoryNotFoundError(comment.storyID);
    }
    const parent = comment.parentID
      ? await ctx.loaders.Comments.comment.load(comment.parentID)
      : null;

    return suggestReplies(
      ctx.mongo,
      ctx.config,
      ctx.tenant.id,
      viewer,
      commentID,
      {
        body: getLatestRevision(comment).body,
        parent_body: parent ? getLatestRevision(parent).body : null,
        story_title: story.metadata?.title ?? null,
        story_url: story.url,
        style: viewer.narraltiv?.replyStyle || null,
      },
      ctx.now
    );
  },
  logEvent: ({
    id,
    index,
    kind,
  }: WithoutMutationID<GQLLogReplySuggestionEventInput>) =>
    logReplySuggestionEvent(
      ctx.mongo,
      ctx.tenant.id,
      ctx.user!.id,
      id,
      index,
      kind,
      ctx.now
    ),
});
