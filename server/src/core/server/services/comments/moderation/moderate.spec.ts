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
import moderate, { Moderate } from "./moderate";

import {
  GQLCOMMENT_STATUS,
  GQLDSA_METHOD_OF_REDRESS,
  GQLUSER_ROLE,
} from "coral-server/graph/schema/__generated__/types";
import { I18n } from "coral-server/services/i18n";

jest.mock("coral-server/models/comment/comment");
jest.mock("coral-server/stacks/helpers");
jest.mock("coral-server/models/action/moderation/comment");
jest.mock("coral-server/models/user/user");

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
  const userModel = require("coral-server/models/user/user");
  const helpers = require("coral-server/stacks/helpers");
  /* eslint-enable @typescript-eslint/no-var-requires */

  const run = async (aiTraining: boolean | undefined, training?: boolean) => {
    const tenant = createTenantFixture();
    const story = createStoryFixture({ tenantID: tenant.id });
    const comment = createCommentFixture({ storyID: story.id });
    const moderator = createUserFixture({
      tenantID: tenant.id,
      role: GQLUSER_ROLE.MODERATOR,
      aiTraining,
    });
    const { ctx: mongoContext } = createMockMongoContex();

    commentModel.retrieveComment.mockImplementation(async () => comment);
    commentModel.updateCommentStatus.mockImplementation(async () => ({}));
    actionModel.createCommentModerationAction.mockReset();
    actionModel.createCommentModerationAction.mockImplementation(
      async () => ({})
    );
    userModel.retrieveUser.mockImplementation(async () => moderator);
    helpers.updateAllCommentCounts.mockImplementation(async () => ({}));

    await moderate(
      mongoContext,
      createMockRedis(),
      {} as Config,
      new I18n("en-US"),
      tenant,
      {
        commentID: comment.id,
        moderatorID: moderator.id,
        commentRevisionID: comment.revisions[comment.revisions.length - 1].id,
        status: GQLCOMMENT_STATUS.APPROVED,
        training,
      },
      new Date(),
      false,
      { actionCounts: {} }
    );

    return actionModel.createCommentModerationAction.mock.calls[0][2];
  };

  it("defaults to true", async () => {
    expect((await run(undefined)).training).toBe(true);
  });

  it("honours an explicit false", async () => {
    expect((await run(true, false)).training).toBe(false);
  });

  it("falls back to the moderator setting", async () => {
    expect((await run(false)).training).toBe(false);
  });

  it("honours an explicit true over the moderator setting", async () => {
    expect((await run(false, true)).training).toBe(true);
  });
});
