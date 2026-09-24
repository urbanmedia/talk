import React, { FunctionComponent, useRef } from "react";

import { Card, Modal } from "coral-ui/components/v2";

import UserHistoryDrawerQuery from "./UserHistoryDrawerQuery";

import styles from "./UserHistoryDrawer.css";

interface UserHistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  userID?: string;
  setUserID?: (id: string) => void;
  /** narraltiv: render as a permanent column instead of a modal. */
  inline?: boolean;
}

const UserHistoryDrawer: FunctionComponent<UserHistoryDrawerProps> = ({
  open,
  onClose,
  userID,
  setUserID,
  inline = false,
}) => {
  const firstRef = useRef<any>(null);
  const lastRef = useRef<any>(null);
  if (inline) {
    return (
      <Card className={styles.inline} data-testid="userHistoryDrawer-inline">
        {userID && (
          <UserHistoryDrawerQuery
            userID={userID}
            onClose={onClose}
            firstFocusableRef={firstRef}
            lastFocusableRef={lastRef}
            setUserID={setUserID}
          />
        )}
      </Card>
    );
  }
  return (
    <Modal open={open} onClose={onClose} data-testid="userHistoryDrawer-modal">
      {({ firstFocusableRef, lastFocusableRef }) => (
        <Card className={styles.root}>
          {userID && (
            <UserHistoryDrawerQuery
              userID={userID}
              onClose={onClose}
              firstFocusableRef={firstFocusableRef}
              lastFocusableRef={lastFocusableRef}
              setUserID={setUserID}
            />
          )}
        </Card>
      )}
    </Modal>
  );
};

export default UserHistoryDrawer;
