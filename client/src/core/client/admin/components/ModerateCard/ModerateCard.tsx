import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import key from "keymaster";
import { noop } from "lodash";
import React, {
  FunctionComponent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { MediaContainer } from "coral-admin/components/MediaContainer";
import { HOTKEYS } from "coral-admin/constants";
import { GQLWordlistMatch } from "coral-framework/schema";
import { PropTypesOf } from "coral-framework/types";
import {
  ArrowRightIcon,
  ButtonSvgIcon,
  CheckIcon,
  ConversationChatTextIcon,
  RemoveIcon,
  SvgIcon,
} from "coral-ui/components/icons";
import {
  Button,
  Card,
  ClickOutside,
  Dropdown,
  Flex,
  HorizontalGutter,
  Popover,
  TextLink,
  Timestamp,
} from "coral-ui/components/v2";
import { StarRating } from "coral-ui/components/v3";

import { RejectCommentReasonInput } from "coral-stream/__generated__/RejectCommentMutation.graphql";

import { CommentContent, InReplyTo, UsernameButton } from "../Comment";
import ModerationReason from "../ModerationReason/ModerationReason";
import ApproveButton from "./ApproveButton";
import CommentAuthorContainer from "./CommentAuthorContainer";
import FeatureButton from "./FeatureButton";
import MarkersContainer from "./MarkersContainer";
import RejectButton from "./RejectButton";

import styles from "./ModerateCard.css";

interface Props {
  id: string;
  username: string;
  createdAt: string;
  body: string;
  highlight?: boolean;
  inReplyTo?: {
    id: string;
    username: string | null;
  } | null;
  parentBody?: string | null;
  /** narraltiv: AI label chips in their own row below the header. */
  labelChips?: React.ReactNode;
  comment: PropTypesOf<typeof MarkersContainer>["comment"] &
    PropTypesOf<typeof CommentAuthorContainer>["comment"] &
    PropTypesOf<typeof MediaContainer>["comment"];
  settings: PropTypesOf<typeof MarkersContainer>["settings"];
  status: "approved" | "rejected" | "undecided";
  featured: boolean;
  moderatedBy: React.ReactNode | null;
  viewContextHref: string;
  showStory: boolean;
  storyTitle?: React.ReactNode;
  storyHref?: string;
  /** narraltiv: the comment on the article page. */
  frontendHref?: string;
  siteName: string | null;
  onModerateStory?: React.EventHandler<React.MouseEvent>;
  onApprove: () => void;
  onReject: () => void;
  onFeature: () => void;
  onUsernameClick: (id?: string) => void;
  onConversationClick: (() => void) | null;
  onFocusOrClick: () => void;
  mini?: boolean;
  hideUsername?: boolean;
  selected?: boolean;
  /**
   * If set to true, it means this comment is about to be removed
   * from the queue. This will trigger some styling changes to
   * reflect that
   */
  dangling?: boolean;
  deleted?: boolean;

  /**
   * If set to true, it means that this comment cannot be moderated by the
   * current user.
   */
  readOnly?: boolean;
  edited: boolean;
  selectPrev?: () => void;
  selectNext?: () => void;
  onBan: () => void;
  isQA?: boolean;
  rating?: number | null;

  bannedWords?: Readonly<Array<Readonly<GQLWordlistMatch>>>;
  suspectWords?: Readonly<Array<Readonly<GQLWordlistMatch>>>;
  isArchived?: boolean;
  isArchiving?: boolean;
  dsaFeaturesEnabled: boolean;
  onReason: (reason: RejectCommentReasonInput) => void;
  /** narraltiv: "stacked" puts labelled decision buttons in a column on the right. */
  decisionPlacement?: "aside" | "stacked" | "hidden";
  /** narraltiv: per-decision AI training exception, shown with the decision. */
  trainingToggle?: React.ReactNode;
  /** narraltiv: hidden reply suggestions, only when enabled for the viewer. */
  replySuggestions?: React.ReactNode;
}

const ModerateCard: FunctionComponent<Props> = ({
  id,
  username,
  createdAt,
  body,
  highlight = false,
  inReplyTo,
  parentBody,
  labelChips,
  comment,
  settings,
  rating,
  viewContextHref,
  status,
  featured,
  onApprove,
  onReject,
  onFeature,
  onUsernameClick,
  dangling,
  showStory,
  storyTitle,
  storyHref,
  frontendHref,
  onModerateStory,
  siteName,
  moderatedBy,
  selected,
  onFocusOrClick,
  onConversationClick,
  mini = false,
  hideUsername = false,
  deleted = false,
  readOnly = false,
  edited,
  selectNext,
  selectPrev,
  onBan,
  isQA,
  bannedWords,
  suspectWords,
  isArchived,
  isArchiving,
  onReason,
  dsaFeaturesEnabled,
  decisionPlacement = "aside",
  trainingToggle,
  replySuggestions,
}) => {
  const div = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selected) {
      key.setScope(id);
    }
  }, [selected, id]);

  useEffect(() => {
    if (selectNext) {
      key(HOTKEYS.NEXT, id, selectNext);
    }
    if (selectPrev) {
      key(HOTKEYS.PREV, id, selectPrev);
    }
    if (onBan) {
      key(HOTKEYS.BAN, id, onBan);
    }
    key(HOTKEYS.APPROVE, id, onApprove);
    key(HOTKEYS.REJECT, id, onReject);

    return () => {
      // Remove all events that are set in the ${id} scope.
      key.deleteScope(id);
    };

    return noop;
  }, [id, selectNext, selectPrev, onBan, onApprove, onReject]);

  useEffect(() => {
    if (selected && div && div.current) {
      div.current.focus();
    }
  }, [selected, div]);

  const commentBody = useMemo(
    () =>
      deleted ? (
        <Localized id="moderate-comment-deleted-body">
          <div className={styles.deleted}>
            This comment is no longer available. The commenter has deleted their
            account.
          </div>
        </Localized>
      ) : (
        body
      ),
    [deleted, body]
  );

  const commentAuthorClick = useCallback(() => {
    onUsernameClick();
  }, [onUsernameClick]);

  const commentParentAuthorClick = useCallback(() => {
    if (inReplyTo) {
      onUsernameClick(inReplyTo.id);
    }
  }, [onUsernameClick, inReplyTo]);

  const rejectDisabled =
    status === "rejected" ||
    dangling ||
    deleted ||
    readOnly ||
    isArchived ||
    isArchiving;
  const approveDisabled =
    status === "approved" ||
    dangling ||
    deleted ||
    readOnly ||
    isArchived ||
    isArchiving;

  // narraltiv: labelled buttons for the stacked decision column.
  const rejectBarButton = (
    <Popover
      id={`reject-reason-bar-${id}`}
      modifiers={{ arrow: { enabled: false }, offset: { offset: "0, 4" } }}
      body={({ toggleVisibility }) => (
        <ClickOutside onClickOutside={toggleVisibility}>
          <Dropdown>
            <ModerationReason
              onReason={(reason) => {
                onReason(reason);
                toggleVisibility();
              }}
              onCancel={toggleVisibility}
              id={id}
            />
          </Dropdown>
        </ClickOutside>
      )}
      placement="bottom-end"
    >
      {({ toggleVisibility, ref }) => (
        <button
          ref={ref}
          type="button"
          className={cn(styles.decisionButton, styles.rejectButton, {
            [styles.decided]: status === "rejected",
          })}
          disabled={rejectDisabled}
          onClick={dsaFeaturesEnabled ? toggleVisibility : onReject}
        >
          <SvgIcon size="xs" Icon={RemoveIcon} />
          {status === "rejected" ? (
            <Localized id="narraltiv-card-rejected">
              <span>Rejected</span>
            </Localized>
          ) : (
            <Localized id="narraltiv-card-reject">
              <span>Reject</span>
            </Localized>
          )}
          <kbd className={styles.hotkey}>{HOTKEYS.REJECT}</kbd>
        </button>
      )}
    </Popover>
  );
  const approveBarButton = (
    <button
      type="button"
      className={cn(styles.decisionButton, styles.approveButton, {
        [styles.decided]: status === "approved",
      })}
      disabled={approveDisabled}
      onClick={onApprove}
    >
      <SvgIcon size="xs" Icon={CheckIcon} />
      {status === "approved" ? (
        <Localized id="narraltiv-conversation-approved">
          <span>Approved</span>
        </Localized>
      ) : (
        <Localized id="narraltiv-conversation-approveButton">
          <span>Approve</span>
        </Localized>
      )}
      <kbd className={styles.hotkey}>{HOTKEYS.APPROVE}</kbd>
    </button>
  );

  const decisionButtons = (
    <Flex itemGutter>
      <Popover
        id={`reject-reason-${id}`}
        modifiers={{
          arrow: { enabled: false },
          offset: { offset: "0, 4" },
        }}
        body={({ toggleVisibility, visible }) => {
          return (
            <ClickOutside onClickOutside={toggleVisibility}>
              <Dropdown>
                <ModerationReason
                  onReason={(reason) => {
                    onReason(reason);
                    toggleVisibility();
                  }}
                  onCancel={toggleVisibility}
                  id={id}
                />
              </Dropdown>
            </ClickOutside>
          );
        }}
        placement="bottom-start"
      >
        {({ toggleVisibility, visible, ref }) => {
          return (
            <RejectButton
              ref={ref}
              toggle={dsaFeaturesEnabled}
              open={visible}
              onClick={dsaFeaturesEnabled ? toggleVisibility : onReject}
              invert={status === "rejected"}
              disabled={
                status === "rejected" ||
                dangling ||
                deleted ||
                readOnly ||
                isArchived ||
                isArchiving
              }
              readOnly={readOnly}
              className={cn({
                [styles.miniButton]: mini,
              })}
            />
          );
        }}
      </Popover>
      <ApproveButton
        onClick={onApprove}
        invert={status === "approved"}
        disabled={
          status === "approved" ||
          dangling ||
          deleted ||
          readOnly ||
          isArchived ||
          isArchiving
        }
        readOnly={readOnly}
        className={cn({
          [styles.miniButton]: mini,
        })}
      />
    </Flex>
  );

  return (
    <Card
      className={cn(
        styles.root,
        { [styles.borderless]: mini },
        { [styles.dangling]: dangling },
        { [styles.deleted]: deleted },
        { [styles.selected]: selected },
        { [styles.stackedCard]: decisionPlacement === "stacked" }
      )}
      ref={div}
      tabIndex={0}
      data-testid={`moderate-comment-card-${id}`}
      id={`moderate-comment-${id}`}
      onClick={onFocusOrClick}
    >
      <Flex>
        <div
          className={cn(styles.mainContainer, {
            [styles.mainContainerFull]: decisionPlacement !== "aside",
          })}
        >
          <div
            className={cn(styles.topBar, {
              [styles.topBarMini]: mini && !inReplyTo,
            })}
          >
            <Flex alignItems="center">
              {!hideUsername && username && (
                <>
                  <UsernameButton
                    username={username}
                    onClick={commentAuthorClick}
                  />
                  <CommentAuthorContainer comment={comment} />
                </>
              )}
              <Timestamp absolute className={styles.timestamp}>
                {createdAt}
              </Timestamp>
              {edited && (
                <Localized id="moderate-comment-edited">
                  <span className={styles.edited}>(edited)</span>
                </Localized>
              )}
              <FeatureButton
                featured={featured}
                onClick={onFeature}
                enabled={!deleted && !isQA && !readOnly}
              />
            </Flex>
            {inReplyTo && inReplyTo.username && (
              <InReplyTo onUsernameClick={commentParentAuthorClick}>
                {inReplyTo.username}
              </InReplyTo>
            )}
            {labelChips}
          </div>
          {rating && (
            <div className={styles.ratingsArea}>
              <StarRating rating={rating} />
            </div>
          )}
          <div className={styles.contentArea}>
            {inReplyTo && parentBody && !mini && (
              <CommentContent className={styles.parentQuote}>
                {parentBody}
              </CommentContent>
            )}
            <div className={styles.content}>
              <CommentContent
                className={styles.commentBody}
                highlight={highlight}
                bannedWords={bannedWords}
                suspectWords={suspectWords}
              >
                {commentBody}
              </CommentContent>
              <MediaContainer comment={comment} />
            </div>
            {onConversationClick && (
              <div className={styles.viewContext}>
                <Button iconLeft variant="text" onClick={onConversationClick}>
                  <ButtonSvgIcon Icon={ConversationChatTextIcon} />
                  <Localized id="moderate-comment-viewConversation">
                    <span>View conversation</span>
                  </Localized>
                </Button>
              </div>
            )}
            {decisionPlacement === "aside" && (
              <div
                className={cn(styles.separator, {
                  [styles.ruledSeparator]: !mini,
                })}
              />
            )}
          </div>
          <div className={styles.footer}>
            <HorizontalGutter spacing={3}>
              {showStory && (
                <div data-testid="moderate-comment-storyInfo">
                  <div className={styles.storyLabel}>
                    <Localized id="moderate-comment-storyLabel">
                      <span>Comment on</span>
                    </Localized>
                    <span>:</span>
                  </div>
                  <div className={styles.commentOn}>
                    {siteName && (
                      <span className={styles.siteName}>
                        {siteName}
                        <SvgIcon
                          Icon={ArrowRightIcon}
                          className={styles.siteNameArrow}
                          size="xxs"
                        />
                      </span>
                    )}
                    <span className={styles.storyTitle}>{storyTitle}</span>
                  </div>
                  <div>
                    <Localized id="moderate-comment-moderateStory">
                      <TextLink
                        href={storyHref}
                        onClick={onModerateStory}
                        className={styles.link}
                      >
                        Moderate Story
                      </TextLink>
                    </Localized>
                    {frontendHref && (
                      <>
                        {" · "}
                        <Localized id="narraltiv-comment-openFrontend">
                          <TextLink
                            href={frontendHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                          >
                            Open in article
                          </TextLink>
                        </Localized>
                      </>
                    )}
                  </div>
                </div>
              )}
              {replySuggestions}
              <MarkersContainer
                onUsernameClick={onUsernameClick}
                comment={comment}
                settings={settings}
              />
            </HorizontalGutter>
          </div>
        </div>
        {decisionPlacement === "aside" && (
          <Flex
            className={cn(styles.aside, {
              [styles.asideWithoutReplyTo]: !inReplyTo,
              [styles.asideMini]: mini && !inReplyTo,
              [styles.asideMiniWithReplyTo]:
                mini && inReplyTo && inReplyTo.username,
            })}
            alignItems="center"
            direction="column"
            itemGutter
          >
            {!mini && (
              <Localized id="moderate-comment-decision">
                <div className={styles.decision}>DECISION</div>
              </Localized>
            )}
            {decisionButtons}
            <span className={styles.trainingSlot}>{trainingToggle}</span>
            {moderatedBy}
          </Flex>
        )}
      </Flex>
      {decisionPlacement === "stacked" && (
        <div className={styles.decisionColumn}>
          {approveBarButton}
          {rejectBarButton}
          <div className={styles.decisionMeta}>
            <span className={styles.trainingSlot}>{trainingToggle}</span>
            {moderatedBy}
          </div>
        </div>
      )}
      {decisionPlacement === "hidden" && (
        <div className={styles.decisionMetaOnly}>{moderatedBy}</div>
      )}
    </Card>
  );
};

export default ModerateCard;
