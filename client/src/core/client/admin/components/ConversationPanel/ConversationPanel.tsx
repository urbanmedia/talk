import { Localized } from "@fluent/react/compat";
import React, {
  FunctionComponent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { graphql } from "react-relay";

import ConversationModalCommentContainer, {
  indentOf,
} from "coral-admin/components/ConversationModal/ConversationModalCommentContainer";
import { QueryRenderData, QueryRenderer } from "coral-framework/lib/relay";
import { CallOut, Spinner } from "coral-ui/components/v2";
import { QueryError } from "coral-ui/components/v3";

import { ConversationPanelQuery as QueryTypes } from "coral-admin/__generated__/ConversationPanelQuery.graphql";

import styles from "./ConversationPanel.css";

interface Props {
  commentID: string;
  onUsernameClicked: (userID: string) => void;
}

type Thread = NonNullable<QueryTypes["response"]["comment"]>;
type Node = Thread["allChildComments"]["edges"][number]["node"];

/**
 * Children per comment for the whole thread. Comments whose parent is
 * missing (e.g. not visible) hang under the root.
 */
function buildTree(root: Node, children: Node[]) {
  const ids = new Set([root.id, ...children.map((c) => c.id)]);
  const byParent = new Map<string, Node[]>();
  for (const c of children) {
    const pid = c.parent && ids.has(c.parent.id) ? c.parent.id : root.id;
    byParent.set(pid, [...(byParent.get(pid) || []), c]);
  }
  return byParent;
}

type Row =
  | { kind: "comment"; node: Node; depth: number }
  | { kind: "toggle"; node: Node; depth: number; count: number; open: boolean };

const ConversationThread: FunctionComponent<
  Props & { comment: Thread; embedded?: boolean }
> = ({ comment, commentID, onUsernameClicked, embedded = false }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { root, byParent, parentID, path } = useMemo(() => {
    const r = comment.rootParent || comment;
    const children = r.allChildComments.edges.map((e) => e.node);
    // The selected comment must always be there, even if the list lacks it.
    if (r.id !== comment.id && !children.some((c) => c.id === comment.id)) {
      children.push(comment as unknown as Node);
    }
    const tree = buildTree(r, children);
    const byID = new Map([r, ...children].map((n) => [n.id, n]));
    const onPath = new Set<string>();
    let cur: Node | undefined = byID.get(commentID);
    while (cur) {
      onPath.add(cur.id);
      cur = cur.parent ? byID.get(cur.parent.id) : undefined;
    }
    return {
      root: r,
      byParent: tree,
      parentID: comment.parent ? comment.parent.id : null,
      path: onPath,
    };
  }, [comment, commentID]);

  // Open by default: the path to the selected comment and its own replies.
  const [open, setOpen] = useState<Set<string>>(() =>
    embedded ? new Set(byParent.keys()) : new Set(path)
  );
  const toggle = (id: string) => {
    const next = new Set(open);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setOpen(next);
  };
  const total = useMemo(() => {
    let n = 1;
    byParent.forEach((list) => (n += list.length));
    return n;
  }, [byParent]);
  const allOpen =
    open.size >= byParent.size &&
    [...byParent.keys()].every((k) => open.has(k));

  const rows = useMemo(() => {
    const out: Row[] = [];
    const walk = (n: Node, depth: number) => {
      out.push({ kind: "comment", node: n, depth });
      const kids = byParent.get(n.id) || [];
      if (kids.length === 0) {
        return;
      }
      const isOpen = open.has(n.id);
      out.push({
        kind: "toggle",
        node: n,
        depth,
        count: kids.length,
        open: isOpen,
      });
      if (isOpen) {
        kids.forEach((c) => walk(c, depth + 1));
      }
    };
    walk(root, 0);
    return out;
  }, [root, byParent, open]);

  // Open at the comment in question, not at the top of the thread.
  useEffect(() => {
    if (embedded) {
      return;
    }
    const panel = scrollRef.current;
    const el = panel?.querySelector(
      `[data-testid="conversation-modal-comment-${commentID}"]`
    );
    if (panel && el) {
      const offset =
        el.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      panel.scrollTop += offset - panel.clientHeight / 4;
    }
  }, [commentID, embedded]);

  return (
    <div ref={scrollRef} className={embedded ? undefined : styles.scroll}>
      {!embedded && total > 1 && (
        <button
          type="button"
          className={styles.toggleAll}
          onClick={() =>
            setOpen(allOpen ? new Set(path) : new Set(byParent.keys()))
          }
        >
          {allOpen ? (
            <Localized id="narraltiv-conversation-showPath">
              <span>Only the path to this comment</span>
            </Localized>
          ) : (
            <Localized
              id="narraltiv-conversation-showAll"
              vars={{ count: total }}
            >
              <span>Show whole thread ({total})</span>
            </Localized>
          )}
        </button>
      )}
      {rows.map((row) =>
        row.kind === "toggle" ? (
          <button
            key={`t-${row.node.id}`}
            type="button"
            className={styles.replies}
            style={{ marginLeft: indentOf(row.depth + 1) }}
            aria-expanded={row.open}
            onClick={() => toggle(row.node.id)}
          >
            {row.open ? "▾ " : "▸ "}
            {row.open ? (
              <Localized id="narraltiv-conversation-hideReplies">
                <span>Hide replies</span>
              </Localized>
            ) : (
              <Localized
                id="narraltiv-conversation-replies"
                vars={{ count: row.count }}
              >
                <span>{row.count} replies</span>
              </Localized>
            )}
          </button>
        ) : (
          <div key={row.node.id} className={styles.item}>
            <ConversationModalCommentContainer
              comment={row.node}
              indent={row.depth}
              isHighlighted={!embedded && row.node.id === commentID}
              isParentOfSelected={!embedded && row.node.id === parentID}
              onUsernameClick={onUsernameClicked}
            />
          </div>
        )
      )}
      {!embedded && (
        <Neighbors
          threads={comment.story.comments.edges
            .map((e) => e.node)
            .filter((n) => n.id !== root.id)}
          onUsernameClicked={onUsernameClicked}
        />
      )}
    </div>
  );
};

type Neighbor = Thread["story"]["comments"]["edges"][number]["node"];

/** Other top-level threads of the article, collapsed until opened. */
const Neighbors: FunctionComponent<{
  threads: Neighbor[];
  onUsernameClicked: (userID: string) => void;
}> = ({ threads, onUsernameClicked }) => {
  const [show, setShow] = useState(false);
  const [opened, setOpened] = useState<string[]>([]);
  if (threads.length === 0) {
    return null;
  }
  return (
    <div className={styles.neighbors}>
      <button
        type="button"
        className={styles.toggleAll}
        aria-expanded={show}
        onClick={() => setShow(!show)}
      >
        {show ? "▾ " : "▸ "}
        <Localized
          id="narraltiv-conversation-neighbors"
          vars={{ count: threads.length }}
        >
          <span>Other threads on this article ({threads.length})</span>
        </Localized>
      </button>
      {show &&
        threads.map((t) =>
          opened.includes(t.id) ? (
            <div key={t.id} className={styles.neighbor}>
              <ConversationPanel
                commentID={t.id}
                onUsernameClicked={onUsernameClicked}
                embedded
              />
              <button
                type="button"
                className={styles.replies}
                onClick={() => setOpened(opened.filter((id) => id !== t.id))}
              >
                <Localized id="narraltiv-conversation-closeThread">
                  <span>▴ Close thread</span>
                </Localized>
              </button>
            </div>
          ) : (
            <div key={t.id} className={styles.neighbor}>
              <ConversationModalCommentContainer
                comment={t}
                indent={0}
                isHighlighted={false}
                onUsernameClick={onUsernameClicked}
              />
              {t.replyCount > 0 && (
                <button
                  type="button"
                  className={styles.replies}
                  style={{ marginLeft: indentOf(1) }}
                  onClick={() => setOpened([...opened, t.id])}
                >
                  {"▸ "}
                  <Localized
                    id="narraltiv-conversation-replies"
                    vars={{ count: t.replyCount }}
                  >
                    <span>{t.replyCount} replies</span>
                  </Localized>
                </button>
              )}
            </div>
          )
        )}
    </div>
  );
};

const ConversationPanel: FunctionComponent<Props & { embedded?: boolean }> = ({
  commentID,
  onUsernameClicked,
  embedded = false,
}) => (
  <QueryRenderer<QueryTypes>
    query={graphql`
      query ConversationPanelQuery($commentID: ID!) {
        comment(id: $commentID) {
          id
          parent {
            id
          }
          ...ConversationModalCommentContainer_comment
          story {
            id
            comments(first: 50, orderBy: CREATED_AT_ASC) {
              edges {
                node {
                  id
                  replyCount
                  ...ConversationModalCommentContainer_comment
                }
              }
            }
          }
          allChildComments(orderBy: CREATED_AT_ASC) {
            edges {
              node {
                id
                parent {
                  id
                }
                ...ConversationModalCommentContainer_comment
              }
            }
          }
          rootParent {
            id
            parent {
              id
            }
            ...ConversationModalCommentContainer_comment
            allChildComments(orderBy: CREATED_AT_ASC) {
              edges {
                node {
                  id
                  parent {
                    id
                  }
                  ...ConversationModalCommentContainer_comment
                }
              }
            }
          }
        }
      }
    `}
    variables={{ commentID }}
    cacheConfig={{ force: true }}
    render={({ props, error }: QueryRenderData<QueryTypes>) => {
      if (error) {
        return <QueryError error={error} />;
      }
      if (!props) {
        return (
          <div className={styles.loading}>
            <Spinner />
          </div>
        );
      }
      if (!props.comment) {
        return (
          <CallOut>
            <Localized id="conversation-modal-commentNotFound">
              Comment not found.
            </Localized>
          </CallOut>
        );
      }
      return (
        <ConversationThread
          comment={props.comment}
          commentID={commentID}
          onUsernameClicked={onUsernameClicked}
          embedded={embedded}
        />
      );
    }}
  />
);

export default ConversationPanel;
