import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent, useEffect, useState } from "react";

import {
  EDITABLE_HOTKEYS,
  HotkeyAction,
  resetHotkeys,
  setHotkey,
  useHotkeys,
} from "coral-admin/hotkeys";
import { useCoralContext } from "coral-framework/lib/bootstrap";
import {
  Card,
  CardCloseButton,
  Flex,
  HorizontalGutter,
  Modal,
} from "coral-ui/components/v2";

import styles from "./HotkeysModal.css";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface Row {
  id: string;
  label: string;
  action?: HotkeyAction;
  fixed?: string;
}

const NAVIGATION: Row[] = [
  { id: "hotkeysModal-shortcuts-next", label: "Next comment", action: "NEXT" },
  {
    id: "hotkeysModal-shortcuts-prev",
    label: "Previous comment",
    action: "PREV",
  },
  {
    id: "hotkeysModal-shortcuts-search",
    label: "Open search",
    fixed: "ctrl+f",
  },
  {
    id: "hotkeysModal-shortcuts-jump",
    label: "Jump to specific queue",
    fixed: "1..6",
  },
  {
    id: "hotkeysModal-shortcuts-switch",
    label: "Switch queues",
    action: "SWITCH_QUEUE",
  },
  {
    id: "hotkeysModal-shortcuts-zen",
    label: "Toggle single-comment view",
    action: "ZEN",
  },
  {
    id: "hotkeysModal-shortcuts-toggle",
    label: "Toggle shortcuts help",
    fixed: "?",
  },
  {
    id: "narraltiv-hotkeys-contextTab",
    label: "Show context",
    action: "CONTEXT_TAB",
  },
  {
    id: "narraltiv-hotkeys-articleTab",
    label: "Show article",
    action: "ARTICLE_TAB",
  },
];

const DECISIONS: Row[] = [
  { id: "hotkeysModal-shortcuts-approve", label: "Approve", action: "APPROVE" },
  { id: "hotkeysModal-shortcuts-reject", label: "Reject", action: "REJECT" },
  {
    id: "hotkeysModal-shortcuts-ban",
    label: "Ban comment author",
    action: "BAN",
  },
];

/** narraltiv: shortcut help; a click on a key rebinds it for this browser. */
const HotkeysModal: FunctionComponent<Props> = ({ open, onClose }) => {
  const { window } = useCoralContext();
  const hotkeys = useHotkeys(window);
  const [editing, setEditing] = useState<HotkeyAction | null>(null);

  useEffect(() => {
    if (!editing) {
      return;
    }
    // Capture phase, so the key does not also trigger its old action.
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const k = e.key.toLowerCase();
      if (k === "escape") {
        setEditing(null);
        return;
      }
      if (!/^[a-z0-9]$/.test(k)) {
        return;
      }
      const taken = EDITABLE_HOTKEYS.find(
        (a) => a !== editing && hotkeys[a] === k
      );
      if (taken) {
        setHotkey(window, taken, hotkeys[editing]);
      }
      setHotkey(window, editing, k);
      setEditing(null);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [editing, hotkeys, window]);

  const row = (r: Row) => (
    <Flex alignItems="center" key={r.id}>
      <div className={styles.hotKeyContainer}>
        {r.action && EDITABLE_HOTKEYS.includes(r.action) ? (
          <Localized id="narraltiv-hotkeys-edit" attrs={{ title: true }}>
            <button
              type="button"
              title="Click, then press a key"
              className={cn(styles.hotKey, styles.hotKeyEdit, {
                [styles.hotKeyEditing]: editing === r.action,
              })}
              onClick={() => setEditing(r.action!)}
            >
              {editing === r.action ? "…" : hotkeys[r.action]}
            </button>
          </Localized>
        ) : (
          <div className={styles.hotKey}>{r.fixed}</div>
        )}
      </div>
      <Localized id={r.id}>
        <div className={styles.hotKeyAction}>{r.label}</div>
      </Localized>
    </Flex>
  );

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="banModal-title">
      {({ firstFocusableRef }) => (
        <Card className={styles.root}>
          <CardCloseButton onClick={onClose} ref={firstFocusableRef} />
          <HorizontalGutter spacing={3}>
            <Localized id="hotkeysModal-title">
              <h1 className={styles.title}>Keyboard shortcuts</h1>
            </Localized>
            <Flex itemGutter>
              <HorizontalGutter spacing={2}>
                <Localized id="hotkeysModal-navigation-shortcuts">
                  <div className={styles.subTitle}>Navigation shortcuts</div>
                </Localized>
                {NAVIGATION.map(row)}
              </HorizontalGutter>
              <HorizontalGutter spacing={2}>
                <Localized id="hotkeysModal-moderation-decisions">
                  <div className={styles.subTitle}>Moderation decisions</div>
                </Localized>
                {DECISIONS.map(row)}
              </HorizontalGutter>
            </Flex>
            <Flex alignItems="center" justifyContent="space-between">
              <Localized id="narraltiv-hotkeys-hint">
                <div className={styles.hint}>
                  Click a key to change it for this browser.
                </div>
              </Localized>
              <Localized id="narraltiv-hotkeys-reset">
                <button
                  type="button"
                  className={styles.reset}
                  onClick={() => resetHotkeys(window)}
                >
                  Reset
                </button>
              </Localized>
            </Flex>
          </HorizontalGutter>
        </Card>
      )}
    </Modal>
  );
};

export default HotkeysModal;
