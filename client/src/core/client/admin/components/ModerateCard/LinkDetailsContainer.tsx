import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent } from "react";
import { graphql } from "react-relay";

import { withFragmentContainer } from "coral-framework/lib/relay";
import { HyperlinkIcon, SvgIcon } from "coral-ui/components/icons";

import { LinkDetailsContainer_comment } from "coral-admin/__generated__/LinkDetailsContainer_comment.graphql";
import { LinkDetailsContainer_settings } from "coral-admin/__generated__/LinkDetailsContainer_settings.graphql";

import getFrontendURL from "./getFrontendURL";

import styles from "./LinkDetailsContainer.css";

interface Props {
  comment: LinkDetailsContainer_comment;
  settings: LinkDetailsContainer_settings;
}

/** narraltiv: links that open the comment instead of copying its URL. */
const LinkDetailsContainer: FunctionComponent<Props> = ({ comment }) => (
  <>
    <div className={styles.label}>
      <Localized id="narraltiv-linkDetails-label">Open this comment</Localized>
    </div>
    <a
      className={styles.linkButton}
      href={getFrontendURL(comment.story.url, comment.id)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SvgIcon size="md" Icon={HyperlinkIcon} />
      <Localized id="moderate-in-stream-link-copy">
        <span>In Stream</span>
      </Localized>
    </a>
    <a
      className={styles.linkButton}
      href={`/admin/moderate/comment/${comment.id}`}
    >
      <SvgIcon size="md" Icon={HyperlinkIcon} />
      <Localized id="moderate-in-moderation-link-copy">
        <span>In Moderation</span>
      </Localized>
    </a>
  </>
);

const enhanced = withFragmentContainer<Props>({
  comment: graphql`
    fragment LinkDetailsContainer_comment on Comment {
      id
      story {
        id
        url
      }
    }
  `,
  settings: graphql`
    fragment LinkDetailsContainer_settings on Settings {
      organization {
        url
      }
    }
  `,
})(LinkDetailsContainer);

export default enhanced;
