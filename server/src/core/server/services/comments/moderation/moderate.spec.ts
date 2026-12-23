import { patchTextUtil } from "coral-server/test/textEncoder";
patchTextUtil();

import { Config } from "coral-server/config";
import {
  createCommentFixture,
  createStoryFixture,
  createTenantFixture,
  createUserFixture,
} from "coral-server/test/fixtures";
import {
  createMockMongoContex,
  createMockRedis,
} from "coral-server/test/mocks";
import moderate, { aiSnapshot, Moderate, trainingFor } from "./moderate";

import {
  GQLCOMMENT_STATUS,
  GQLDSA_METHOD_OF_REDRESS,
  GQLUSER_ROLE,
} from "coral-server/graph/schema/__generated__/types";
import { I18n } from "coral-server/services/i18n";

jest.mock("coral-server/models/comment/comment");
jest.mock("coral-server/stacks/helpers");
jest.mock("coral-server/models/action/moderation/comment");

it("requires a valid rejection reason if dsaFeatures are enabled", async () => {
  const tenant = createTenantFixture({
    dsa: {
      enabled: true,
      methodOfRedress: { method: GQLDSA_METHOD_OF_REDRESS.NONE },
    },
  });
  const config = {} as Config;
  const story = createStoryFixture({ tenantID: tenant.id });
  const comment = createCommentFixture({ storyID: story.id });
  const moderator = createUserFixture({
    tenantID: tenant.id,
    role: GQLUSER_ROLE.MODERATOR,
  });
  const { ctx: mongoContext } = createMockMongoContex();
  const redis = createMockRedis();

  /* eslint-disable-next-line */
  require("coral-server/models/comment/comment").retrieveComment.mockImplementation(
    async () => comment
  );

  /* eslint-disable-next-line */
  require("coral-server/models/comment/comment").updateCommentStatus.mockImplementation(
    async () => ({})
  );

  /* eslint-disable-next-line */
  require("coral-server/models/action/moderation/comment").createCommentModerationAction.mockImplementation(
    async () => ({})
  );

  /* eslint-disable-next-line */
  require("coral-server/stacks/helpers").updateAllCommentCounts.mockImplementation(
    async () => ({})
  );

  const input: Moderate = {
    commentID: comment.id,
    moderatorID: moderator.id,
    commentRevisionID: comment.revisions[comment.revisions.length - 1].id,
    status: GQLCOMMENT_STATUS.REJECTED,
  };

  await expect(
    async () =>
      await moderate(
        mongoContext,
        redis,
        config,
        new I18n("en-US"),
        tenant,
        input,
        new Date(),
        false,
        {
          actionCounts: {},
        }
      )
  ).rejects.toThrow();
});

describe("training", () => {
  /* eslint-disable @typescript-eslint/no-var-requires */
  const commentModel = require("coral-server/models/comment/comment");
  const actionModel = require("coral-server/models/action/moderation/comment");
  const helpers = require("coral-server/stacks/helpers");
  /* eslint-enable @typescript-eslint/no-var-requires */

  const run = async (training?: boolean) => {
    const tenant = createTenantFixture();
    const story = createStoryFixture({ tenantID: tenant.id });
    const comment = createCommentFixture({ storyID: story.id });
    const { ctx: mongoContext } = createMockMongoContex();

    commentModel.retrieveComment.mockImplementation(async () => comment);
    commentModel.updateCommentStatus.mockImplementation(async () => ({}));
    actionModel.createCommentModerationAction.mockReset();
    actionModel.createCommentModerationAction.mockImplementation(
      async () => ({})
    );
    helpers.updateAllCommentCounts.mockImplementation(async () => ({}));

    await moderate(
      mongoContext,
      createMockRedis(),
      {} as Config,
      new I18n("en-US"),
      tenant,
      {
        commentID: comment.id,
        moderatorID: "moderator",
        commentRevisionID: comment.revisions[comment.revisions.length - 1].id,
        status: GQLCOMMENT_STATUS.REJECTED,
        training,
      },
      new Date(),
      false,
      { actionCounts: {} }
    );

    return actionModel.createCommentModerationAction.mock.calls[0][2];
  };

  it("stores an explicit value", async () => {
    expect((await run(false)).training).toBe(false);
    expect((await run(true)).training).toBe(true);
  });

  it("leaves bulk decisions without a value unmarked", async () => {
    expect(await run(undefined)).not.toHaveProperty("training");
  });

  it("trainingFor prefers the decision, then the moderator setting", () => {
    expect(trainingFor(undefined, {})).toBe(true);
    expect(trainingFor(null, { aiTraining: false })).toBe(false);
    expect(trainingFor(false, { aiTraining: true })).toBe(false);
    expect(trainingFor(true, { aiTraining: false })).toBe(true);
  });
});

describe("aiSnapshot", () => {
  const source = { kind: "SERVICE" as const, name: "tsp-labeller" };
  const createdAt = new Date();
  it("keeps the PScore route and scored lanes", () => {
    expect(
      aiSnapshot([
        {
          code: "tsp_score",
          confidence: 0.99,
          categories: ["reject"],
          source,
          createdAt,
        },
        { code: "escalation", confidence: 0.6, source, createdAt },
        { code: "sample_2212", source, createdAt },
      ])
    ).toEqual({
      pscore: 0.99,
      route: "reject",
      lanes: [{ code: "escalation", confidence: 0.6 }],
    });
  });
  it("is empty without labels", () => {
    expect(aiSnapshot(undefined)).toEqual({
      pscore: null,
      route: null,
      lanes: [],
    });
  });
});
