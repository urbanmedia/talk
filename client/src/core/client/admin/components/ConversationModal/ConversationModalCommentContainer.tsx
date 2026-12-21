import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import { useRouter } from "found";
import React, {
  FunctionComponent,
  useCallback,
  useMemo,
  useState,
} from "react";
import { graphql } from "react-relay";

import { MediaContainer } from "coral-admin/components/MediaContainer";
import {
  ApproveCommentMutation,
  RejectCommentMutation,
} from "coral-admin/mutations";
import { parseModerationOptions } from "coral-framework/helpers";
import {
  useLocal,
  useMutation,
  withFragmentContainer,
} from "coral-framework/lib/relay";
import { CheckIcon, RemoveIcon, SvgIcon } from "coral-ui/components/icons";
import {
  Button,
  ClickOutside,
  Dropdown,
  Flex,
  HorizontalGutter,
  Popover,
  Timestamp,
} from "coral-ui/components/v2";

import { ConversationModalCommentContainer_comment } from "coral-admin/__generated__/ConversationModalCommentContainer_comment.graphql";
import { ConversationModalCommentContainerLocal } from "coral-admin/__generated__/ConversationModalCommentContainerLocal.graphql";

import { CommentContent, InReplyTo, UsernameButton } from "../Comment";
import { Circle, Line } from "../Timeline";
import ConversationModalRepliesQuery from "./ConversationModalRepliesQuery";

import { RejectCommentReasonInput } from "coral-stream/__generated__/RejectCommentMutation.graphql";
import ModerationReason from "../ModerationReason/ModerationReason";
import styles from "./ConversationModalCommentContainer.css";

/**
 * narraltiv: indent without limit; beyond FULL_STEPS levels each step gets
 * narrower and "reply to" is highlighted.
 */
const FULL_STEPS = 6;
export const indentOf = (depth: number) =>
  `calc(${Math.min(depth, FULL_STEPS)} * var(--spacing-3) + ${Math.max(
    depth - FULL_STEPS,
    0
  )} * var(--spacing-1))`;

interface Props {
  comment: ConversationModalCommentContainer_comment;
  isHighlighted: boolean;
  onUsernameClick: (id?: string) => void;
  isParent?: boolean;
  isReply?: boolean;
  /** narraltiv: thread depth in the side panel; enables indent and approve. */
  indent?: number;
  /** narraltiv: the comment the selected comment replies to. */
  isParentOfSelected?: boolean;
}

const ConversationModalCommentContainer: FunctionComponent<Props> = ({
  comment,
  isHighlighted,
  isParent,
  isReply,
  onUsernameClick,
  indent,
  isParentOfSelected = false,
}) => {
  const inPanel = indent !== undefined;
  const rejectComment = useMutation(RejectCommentMutation);
  const approveComment = useMutation(ApproveCommentMutation);
  const { match } = useRouter();
  const { storyID, siteID, section } = parseModerationOptions(match);
  const [{ moderationQueueSort, dsaFeaturesEnabled }] =
    useLocal<ConversationModalCommentContainerLocal>(graphql`
      fragment ConversationModalCommentContainerLocal on Local {
        moderationQueueSort
        dsaFeaturesEnabled
      }
    `);
  const commentAuthorClick = useCallback(() => {
    if (comment.author) {
      onUsernameClick(comment.author.id);
    }
  }, [onUsernameClick, comment.author]);
  const commentParentAuthorClick = useCallback(() => {
    if (comment.parent && comment.parent.author) {
      onUsernameClick(comment.parent.author.id);
    }
  }, [onUsernameClick, comment.parent]);
  const [showReplies, setShowReplies] = useState(false);
  const onShowReplies = useCallback(() => {
    setShowReplies(true);
  }, []);
  const onRejectComment = useCallback(
    async (reason?: RejectCommentReasonInput) => {
      if (!comment.revision) {
        return;
      }
      await rejectComment({
        commentID: comment.id,
        commentRevisionID: comment.revision.id,
        storyID,
        siteID,
        section,
        orderBy: moderationQueueSort,
        reason,
      });
    },
    [
      comment.id,
      comment.revision,
      match,
      moderationQueueSort,
      rejectComment,
      storyID,
      siteID,
      section,
    ]
  );
  const onApproveComment = useCallback(async () => {
    if (!comment.revision) {
      return;
    }
    await approveComment({
      commentID: comment.id,
      commentRevisionID: comment.revision.id,
      storyID,
      siteID,
      section,
      orderBy: moderationQueueSort,
    });
  }, [
    approveComment,
    comment.id,
    comment.revision,
    moderationQueueSort,
    section,
    siteID,
    storyID,
  ]);
  const rejectButtonOptions = useMemo((): {
    localization: string;
    variant: "regular" | "outlined";
    ariaLabel: string;
    text: string;
    disabled: boolean;
  } => {
    if (comment.status === "REJECTED") {
      return {
        localization: "conversation-modal-rejectButton-rejected",
        variant: "regular",
        ariaLabel: "Rejected",
        text: "Rejected",
        disabled: true,
      };
    }
    return {
      localization: "conversation-modal-rejectButton",
      variant: "outlined",
      ariaLabel: "Reject",
      text: "Reject",
      disabled: false,
    };
  }, [comment.status]);
  return (
    <HorizontalGutter
      data-testid={`conversation-modal-comment-${comment.id}`}
      className={cn({
        [styles.panelItem]: inPanel,
        [styles.parentOfSelected]: isParentOfSelected,
      })}
      style={
        inPanel
          ? {
              marginLeft: indentOf(indent ?? 0),
            }
          : undefined
      }
    >
      {isParentOfSelected && (
        <Localized id="narraltiv-conversation-parentOfSelected">
          <div className={styles.parentLabel}>Referenced comment</div>
        </Localized>
      )}
      <Flex>
        {!inPanel && (
          <Flex
            direction="column"
            alignItems="center"
            className={cn(styles.adornments, {
              [styles.highlightedCircle]: isHighlighted,
            })}
          >
            {!isReply && <Circle className={styles.circle} />}
            {(isParent || isReply) && <Line className={styles.line} />}
          </Flex>
        )}
        <HorizontalGutter
          spacing={1}
          className={cn(styles.root, {
            [styles.highlighted]: isHighlighted,
          })}
        >
          <Flex className={cn({ [styles.panelRow]: inPanel })}>
            <Flex className={styles.commentWrapper}>
              <Flex direction="column">
                <div>
                  <Flex alignItems="center">
                    {comment.author && comment.author.username && (
                      <UsernameButton
                        onClick={commentAuthorClick}
                        username={comment.author.username}
                      />
                    )}
                    <Timestamp absolute>{comment.createdAt}</Timestamp>
                  </Flex>
                  {comment.parent &&
                    comment.parent.author &&
                    comment.parent.author.username && (
                      <div
                        className={cn({
                          [styles.deepReply]: (indent ?? 0) > FULL_STEPS,
                        })}
                      >
                        <InReplyTo onUsernameClick={commentParentAuthorClick}>
                          {comment.parent.author.username}
                        </InReplyTo>
                      </div>
                    )}
                </div>

                <div>
                  {comment.body && (
                    <CommentContent className={styles.commentText}>
                      {comment.body}
                    </CommentContent>
                  )}
                  <MediaContainer comment={comment} />
                </div>
              </Flex>
            </Flex>
            <Flex className={cn({ [styles.panelActions]: inPanel })}>
              {inPanel && (
                <button
                  type="button"
                  className={cn(styles.panelButton, styles.panelApprove, {
                    [styles.panelDecided]: comment.status === "APPROVED",
                  })}
                  disabled={comment.status === "APPROVED"}
                  onClick={onApproveComment}
                >
                  <SvgIcon size="xs" Icon={CheckIcon} />
                  {comment.status === "APPROVED" ? (
                    <Localized id="narraltiv-conversation-approved">
                      <span>Approved</span>
                    </Localized>
                  ) : (
                    <Localized id="narraltiv-conversation-approveButton">
                      <span>Approve</span>
                    </Localized>
                  )}
                </button>
              )}
              <Popover
                id={`reject-reason-${comment.id}`}
                modifiers={{
                  arrow: { enabled: false },
                  offset: { offset: "0, 4" },
                }}
                placement="bottom-start"
                body={({ toggleVisibility, visible }) => (
                  <ClickOutside onClickOutside={toggleVisibility}>
                    <Dropdown>
                      <ModerationReason
                        id={comment.id}
                        onCancel={toggleVisibility}
                        onReason={(reason) => {
                          void onRejectComment(reason);
                          toggleVisibility();
                        }}
                      />
                    </Dropdown>
                  </ClickOutside>
                )}
              >
                {({ toggleVisibility, ref }) => (
                  <Localized
                    id={rejectButtonOptions.localization}
                    attrs={{ "aria-label": true }}
                    elems={{ icon: <SvgIcon size="xs" Icon={RemoveIcon} /> }}
                  >
                    {inPanel ? (
                      <button
                        ref={ref}
                        type="button"
                        className={cn(styles.panelButton, styles.panelReject, {
                          [styles.panelDecided]: comment.status === "REJECTED",
                        })}
                        disabled={rejectButtonOptions.disabled}
                        onClick={
                          dsaFeaturesEnabled
                            ? toggleVisibility
                            : () => onRejectComment()
                        }
                        aria-label={rejectButtonOptions.ariaLabel}
                      >
                        <SvgIcon size="xs" Icon={RemoveIcon} />
                        {rejectButtonOptions.text}
                      </button>
                    ) : (
                      <Button
                        ref={ref}
                        className={styles.rejectButton}
                        color="alert"
                        variant={rejectButtonOptions.variant}
                        iconLeft
                        disabled={rejectButtonOptions.disabled}
                        onClick={
                          dsaFeaturesEnabled
                            ? toggleVisibility
                            : () => onRejectComment()
                        }
                        aria-label={rejectButtonOptions.ariaLabel}
                      >
                        <SvgIcon size="xs" Icon={RemoveIcon} />
                        {rejectButtonOptions.text}
                      </Button>
                    )}
                  </Localized>
                )}
              </Popover>
            </Flex>
          </Flex>
        </HorizontalGutter>
      </Flex>
      {!inPanel && isReply && comment.replyCount > 0 && (
        <div className={styles.showReplies}>
          {!showReplies && (
            <Localized id="conversation-modal-showReplies">
              <Button
                color="mono"
                variant="outlined"
                onClick={onShowReplies}
                fullWidth
              >
                Show replies
              </Button>
            </Localized>
          )}
          {showReplies && (
            <ConversationModalRepliesQuery
              onUsernameClicked={onUsernameClick}
              commentID={comment.id}
            />
          )}
        </div>
      )}
    </HorizontalGutter>
  );
};

const enhanced = withFragmentContainer<Props>({
  comment: graphql`
    fragment ConversationModalCommentContainer_comment on Comment {
      id
      body
      createdAt
      author {
        username
        id
      }
      revision {
        id
      }
      status
      replyCount
      parent {
        author {
          username
          id
        }
      }
      ...MediaContainer_comment
    }
  `,
})(ConversationModalCommentContainer);

export default enhanced;
