import { Localized } from "@fluent/react/compat";
import React, {
  FunctionComponent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { graphql } from "react-relay";

import ConversationModalCommentContainer from "coral-admin/components/ConversationModal/ConversationModalCommentContainer";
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
 * Depth-first order of the whole thread, each comment with its depth.
 * Comments whose parent is missing (e.g. not visible) hang under the root.
 */
function flatten(root: Node, children: Node[]) {
  const ids = new Set([root.id, ...children.map((c) => c.id)]);
  const byParent = new Map<string, Node[]>();
  for (const c of children) {
    const pid = c.parent && ids.has(c.parent.id) ? c.parent.id : root.id;
    byParent.set(pid, [...(byParent.get(pid) || []), c]);
  }
  const out: Array<{ node: Node; depth: number }> = [];
  const walk = (n: Node, depth: number) => {
    out.push({ node: n, depth });
    (byParent.get(n.id) || []).forEach((c) => walk(c, depth + 1));
  };
  walk(root, 0);
  return out;
}

type Row =
  | { kind: "comment"; node: Node; depth: number }
  | { kind: "collapsed"; key: string; count: number };

const ConversationThread: FunctionComponent<Props & { comment: Thread }> = ({
  comment,
  commentID,
  onUsernameClicked,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const [opened, setOpened] = useState<string[]>([]);

  const { items, parentID } = useMemo(() => {
    const root = comment.rootParent || comment;
    const children = root.allChildComments.edges.map((e) => e.node);
    // The selected comment must always be there, even if the list lacks it.
    if (root.id !== comment.id && !children.some((c) => c.id === comment.id)) {
      children.push(comment as unknown as Node);
    }
    return {
      items: flatten(root, children),
      parentID: comment.parent ? comment.parent.id : null,
    };
  }, [comment]);

  // Path from the root to the selected comment, plus the selected subtree.
  const visible = useMemo(() => {
    const byID = new Map(items.map((i) => [i.node.id, i.node]));
    const keep = new Set<string>();
    let cur: Node | undefined = byID.get(commentID);
    while (cur) {
      keep.add(cur.id);
      cur = cur.parent ? byID.get(cur.parent.id) : undefined;
    }
    const idx = items.findIndex((i) => i.node.id === commentID);
    if (idx >= 0) {
      const d = items[idx].depth;
      for (let j = idx + 1; j < items.length && items[j].depth > d; j++) {
        keep.add(items[j].node.id);
      }
    }
    return keep;
  }, [items, commentID]);

  const rows = useMemo(() => {
    const out: Row[] = [];
    let run: typeof items = [];
    const flush = () => {
      if (run.length === 0) {
        return;
      }
      const key = run[0].node.id;
      if (opened.includes(key)) {
        run.forEach((r) => out.push({ kind: "comment", ...r }));
      } else {
        out.push({ kind: "collapsed", key, count: run.length });
      }
      run = [];
    };
    for (const it of items) {
      if (showAll || visible.has(it.node.id)) {
        flush();
        out.push({ kind: "comment", ...it });
      } else {
        run.push(it);
      }
    }
    flush();
    return out;
  }, [items, visible, showAll, opened]);

  const hidden = items.length - visible.size;

  // Open at the comment in question, not at the top of the thread.
  useEffect(() => {
    const panel = scrollRef.current;
    const el = panel?.querySelector(
      `[data-testid="conversation-modal-comment-${commentID}"]`
    );
    if (panel && el) {
      const offset =
        el.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      panel.scrollTop += offset - panel.clientHeight / 4;
    }
  }, [commentID, items]);

  return (
    <div ref={scrollRef} className={styles.scroll}>
      {hidden > 0 && (
        <button
          type="button"
          className={styles.toggleAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? (
            <Localized id="narraltiv-conversation-showPath">
              <span>Only the path to this comment</span>
            </Localized>
          ) : (
            <Localized
              id="narraltiv-conversation-showAll"
              vars={{ count: items.length }}
            >
              <span>Show whole thread ({items.length})</span>
            </Localized>
          )}
        </button>
      )}
      {rows.map((row) =>
        row.kind === "collapsed" ? (
          <button
            key={`c-${row.key}`}
            type="button"
            className={styles.collapsed}
            onClick={() => setOpened([...opened, row.key])}
          >
            <Localized
              id="narraltiv-conversation-collapsed"
              vars={{ count: row.count }}
            >
              <span>{row.count} more replies</span>
            </Localized>
          </button>
        ) : (
          <div key={row.node.id} className={styles.item}>
            <ConversationModalCommentContainer
              comment={row.node}
              indent={row.depth}
              isHighlighted={row.node.id === commentID}
              isParentOfSelected={row.node.id === parentID}
              onUsernameClick={onUsernameClicked}
            />
          </div>
        )
      )}
    </div>
  );
};

const ConversationPanel: FunctionComponent<Props> = ({
  commentID,
  onUsernameClicked,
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
        return <Spinner />;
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
        />
      );
    }}
  />
);

export default ConversationPanel;
