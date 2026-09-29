import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent } from "react";
import { graphql } from "react-relay";

import { getModerationLink } from "coral-framework/helpers";
import { QueryRenderData, QueryRenderer } from "coral-framework/lib/relay";
import { CallOut, Spinner, Timestamp } from "coral-ui/components/v2";
import { QueryError } from "coral-ui/components/v3";

import { ArticlePanelQuery as QueryTypes } from "coral-admin/__generated__/ArticlePanelQuery.graphql";

import styles from "./ArticlePanel.css";

interface Props {
  commentID: string;
}

/** narraltiv: article facts from Coral's story metadata, no full text. */
const ArticlePanel: FunctionComponent<Props> = ({ commentID }) => (
  <QueryRenderer<QueryTypes>
    query={graphql`
      query ArticlePanelQuery($commentID: ID!) {
        comment(id: $commentID) {
          id
          story {
            id
            url
            isClosed
            metadata {
              title
              author
              section
              description
              image
              publishedAt
            }
            commentCounts {
              totalPublished
              statuses {
                NONE
                PREMOD
                APPROVED
                REJECTED
              }
            }
            moderationQueues {
              reported {
                count
              }
              pending {
                count
              }
              unmoderated {
                count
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
      const { story } = props.comment;
      const m = story.metadata;
      const s = story.commentCounts.statuses;
      const q = story.moderationQueues;
      const facts: Array<[string, string, React.ReactNode]> = [
        ["narraltiv-article-section", "Section", m?.section || "–"],
        ["narraltiv-article-author", "Author", m?.author || "–"],
        [
          "narraltiv-article-published",
          "Published",
          m?.publishedAt ? <Timestamp>{m.publishedAt}</Timestamp> : "–",
        ],
        [
          "narraltiv-article-comments",
          "Published comments",
          story.commentCounts.totalPublished,
        ],
        ["narraltiv-article-unmoderated", "Unmoderated", q.unmoderated.count],
        ["narraltiv-article-pending", "Pending", q.pending.count],
        ["narraltiv-article-reported", "Reported", q.reported.count],
        ["narraltiv-article-rejected", "Rejected", s.REJECTED],
      ];
      return (
        <div className={styles.root}>
          {m?.image && (
            <a href={m.image} target="_blank" rel="noopener noreferrer">
              <img className={styles.image} src={m.image} alt="" />
            </a>
          )}
          <h2 className={styles.title}>{m?.title || story.url}</h2>
          {m?.description && (
            <p className={styles.description}>{m.description}</p>
          )}
          <dl className={styles.facts}>
            {facts.map(([id, label, value]) => (
              <div key={id} className={styles.fact}>
                <Localized id={id}>
                  <dt>{label}</dt>
                </Localized>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.links}>
            <a href={story.url} target="_blank" rel="noopener noreferrer">
              <Localized id="narraltiv-article-open">
                <span>Open article</span>
              </Localized>
            </a>
            <a href={getModerationLink({ storyID: story.id })}>
              <Localized id="narraltiv-article-moderate">
                <span>Moderate this article</span>
              </Localized>
            </a>
          </div>
        </div>
      );
    }}
  />
);

export default ArticlePanel;
