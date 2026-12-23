import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent } from "react";

import { PropTypesOf } from "coral-framework/types";
import { AppBar, Begin, Divider, End } from "coral-ui/components/v2/AppBar";

import { AITrainingToggleContainer } from "./AITraining";
import { DecisionHistoryButton } from "./DecisionHistory";
import {
  NotificationContainer,
  NotificationProvider,
} from "./GlobalNotification";
import NavigationContainer from "./Navigation";
import UserMenuContainer from "./UserMenu";
import Version from "./Version";

import TagesspiegelLogo from "./TagesspiegelLogo";

import styles from "./Main.css";

interface Props {
  viewer: PropTypesOf<typeof UserMenuContainer>["viewer"] &
    PropTypesOf<typeof NavigationContainer>["viewer"] &
    PropTypesOf<typeof AITrainingToggleContainer>["viewer"];
  settings: PropTypesOf<typeof NavigationContainer>["settings"];
  children: React.ReactNode;
}

const Main: FunctionComponent<Props> = ({ children, viewer, settings }) => (
  <div className={styles.root}>
    <AppBar gutterBegin gutterEnd>
      <Begin itemGutter="double">
        {/* narraltiv: Tagesspiegel brand instead of the Coral logo. */}
        <div className={styles.logoContainer}>
          <TagesspiegelLogo className={styles.brand} />
          <span className={styles.brandDivider} aria-hidden="true" />
          <Localized id="narraltiv-brand-subtitle">
            <span className={styles.brandSub}>Community-Management</span>
          </Localized>
        </div>
        <NavigationContainer viewer={viewer} settings={settings} />
      </Begin>
      <End>
        <DecisionHistoryButton />
        <AITrainingToggleContainer viewer={viewer} />
        <Divider />
        <UserMenuContainer viewer={viewer} />
      </End>
    </AppBar>
    <NotificationProvider>
      <NotificationContainer />
      {children}
    </NotificationProvider>
    <Version />
  </div>
);

export default Main;
