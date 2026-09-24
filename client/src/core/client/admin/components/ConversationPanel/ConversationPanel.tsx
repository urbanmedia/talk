import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent, useEffect, useMemo, useRef } from "react";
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

/** Depth-first order of the whole thread, each comment with its depth. */
function flatten(root: Node, children: Node[]) {
  const byParent = new Map<string, Node[]>();
  for (const c of children) {
    const pid = c.parent ? c.parent.id : "";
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

const ConversationThread: FunctionComponent<Props & { comment: Thread }> = ({
  comment,
  commentID,
  onUsernameClicked,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const items = useMemo(() => {
    const root = comment.rootParent || comment;
    return flatten(
      root,
      root.allChildComments.edges.map((e) => e.node)
    );
  }, [comment]);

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
      {items.map(({ node, depth }) => (
        <div key={node.id} className={styles.item}>
          <ConversationModalCommentContainer
            comment={node}
            indent={depth}
            isHighlighted={node.id === commentID}
            onUsernameClick={onUsernameClicked}
          />
        </div>
      ))}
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
