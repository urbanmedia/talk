import React, { FunctionComponent, useMemo } from "react";
import { graphql } from "react-relay";

import { withFragmentContainer } from "coral-framework/lib/relay";
import { GQLCOMMENT_STATUS } from "coral-framework/schema";

import { RecentHistoryContainer_settings } from "coral-admin/__generated__/RecentHistoryContainer_settings.graphql";
import { RecentHistoryContainer_user } from "coral-admin/__generated__/RecentHistoryContainer_user.graphql";

import RecentHistory from "./RecentHistory";

const PUBLISHED_STATUSES = [GQLCOMMENT_STATUS.NONE, GQLCOMMENT_STATUS.APPROVED];

interface Props {
  user: RecentHistoryContainer_user;
  settings: RecentHistoryContainer_settings;
}

type Statuses = RecentHistoryContainer_user["recentCommentHistory"]["statuses"];

/** Submitted comments and the share rejected among published + rejected. */
function summarize(statuses: Statuses) {
  const submitted = Object.values(statuses).reduce((a, n) => a + n, 0);
  const published = PUBLISHED_STATUSES.reduce((a, s) => a + statuses[s], 0);
  const rejected = statuses[GQLCOMMENT_STATUS.REJECTED];
  const total = published + rejected;
  return { submitted, rejectionRate: total === 0 ? 0 : rejected / total };
}

const RecentHistoryContainer: FunctionComponent<Props> = ({
  user,
  settings,
}) => {
  const recent = useMemo(
    () => summarize(user.recentCommentHistory.statuses),
    [user]
  );
  // narraltiv: all-time figures as the main view; 7 days are too short.
  const allTime = useMemo(
    () => (user.commentCounts ? summarize(user.commentCounts.statuses) : null),
    [user]
  );
  const triggered =
    settings.recentCommentHistory.enabled &&
    recent.rejectionRate >= settings.recentCommentHistory.triggerRejectionRate;

  return (
    <RecentHistory
      triggered={triggered}
      timeFrame={settings.recentCommentHistory.timeFrame}
      rejectionRate={recent.rejectionRate}
      submitted={recent.submitted}
      allTime={allTime}
    />
  );
};

const enhanced = withFragmentContainer<Props>({
  user: graphql`
    fragment RecentHistoryContainer_user on User {
      commentCounts {
        statuses {
          NONE
          APPROVED
          REJECTED
          PREMOD
          SYSTEM_WITHHELD
        }
      }
      recentCommentHistory {
        statuses {
          NONE
          APPROVED
          REJECTED
          PREMOD
          SYSTEM_WITHHELD
        }
      }
    }
  `,
  settings: graphql`
    fragment RecentHistoryContainer_settings on Settings {
      recentCommentHistory {
        enabled
        timeFrame
        triggerRejectionRate
      }
    }
  `,
})(RecentHistoryContainer);

export default enhanced;
