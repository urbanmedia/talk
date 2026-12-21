import { defaultTo } from "lodash";

import {
  CommentConnectionInput,
  countCommentLabels,
  labelFilter,
} from "coral-server/models/comment";
import { hiddenLabelCodes } from "coral-server/models/tenant";
import { retrieveCommentConnection } from "coral-server/services/comments";

import {
  GQLCOMMENT_SORT,
  GQLModerationQueueTypeResolver,
} from "../schema/__generated__/types";

export interface ModerationQueueInput {
  selector: string;
  connection: Partial<CommentConnectionInput>;
  count: number | null;
}

export const ModerationQueue: GQLModerationQueueTypeResolver<ModerationQueueInput> =
  {
    id: ({ selector, connection: { filter } }) => {
      // NOTE: (wyattjoh) when the queues change shape in the future, investigate adding more dynamicness to this id generation
      if (filter && filter.storyID) {
        return selector + "::storyID:" + (filter.storyID as string);
      }

      return selector;
    },
    comments: (
      { connection },
      { first, after, orderBy, label },
      { mongo, tenant, logger }
    ) => {
      return retrieveCommentConnection(mongo, tenant.id, {
        ...connection,
        filter: {
          ...connection.filter,
          ...labelFilter(label, hiddenLabelCodes(tenant)),
        },
        first: defaultTo(first, 10),
        after,
        orderBy: defaultTo(orderBy, GQLCOMMENT_SORT.CREATED_AT_DESC),
      });
    },
    labelCounts: ({ connection }, args, { mongo, tenant }) =>
      countCommentLabels(
        mongo,
        tenant.id,
        connection.filter || {},
        hiddenLabelCodes(tenant)
      ),
  };
