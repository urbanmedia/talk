import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent, useState } from "react";

import { useHotkeys } from "coral-admin/hotkeys";
import { useCoralContext } from "coral-framework/lib/bootstrap";
import { Tab, TabBar } from "coral-ui/components/v2";
import { useHotkey } from "coral-ui/hooks";

import ArticlePanel from "./ArticlePanel";
import ConversationPanel from "./ConversationPanel";

import styles from "./ContextPanel.css";

type ContextTab = "CONTEXT" | "ARTICLE";

interface Props {
  commentID: string;
  onUsernameClicked: (userID: string) => void;
}

/** narraltiv: right-hand column with thread context and article info. */
const ContextPanel: FunctionComponent<Props> = ({
  commentID,
  onUsernameClicked,
}) => {
  const [tab, setTab] = useState<ContextTab>("CONTEXT");
  const { window } = useCoralContext();
  const hotkeys = useHotkeys(window);
  useHotkey(hotkeys.CONTEXT_TAB, () => setTab("CONTEXT"));
  useHotkey(hotkeys.ARTICLE_TAB, () => setTab("ARTICLE"));
  return (
    <div className={styles.root}>
      <TabBar
        activeTab={tab}
        variant="secondary"
        onTabClick={(id: ContextTab) => setTab(id)}
        className={styles.tabBar}
      >
        <Tab tabID="CONTEXT">
          <Localized id="narraltiv-context-tab-context">
            <span>Context</span>
          </Localized>
        </Tab>
        <Tab tabID="ARTICLE">
          <Localized id="narraltiv-context-tab-article">
            <span>Article</span>
          </Localized>
        </Tab>
      </TabBar>
      <div className={styles.body}>
        {tab === "CONTEXT" ? (
          <ConversationPanel
            commentID={commentID}
            onUsernameClicked={onUsernameClicked}
          />
        ) : (
          <ArticlePanel commentID={commentID} />
        )}
      </div>
    </div>
  );
};

export default ContextPanel;
