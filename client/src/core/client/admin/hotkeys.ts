import { useEffect, useState } from "react";

import { HOTKEYS } from "./constants";

/** narraltiv: per-browser key overrides, set in the shortcuts help (?). */
export type HotkeyAction = keyof typeof HOTKEYS;
export type HotkeyMap = Record<HotkeyAction, string>;

const STORAGE_KEY = "narraltiv:hotkeys";
const CHANGED = "narraltiv:hotkeys-changed";

/** Actions a moderator may rebind to a single key. */
export const EDITABLE_HOTKEYS: HotkeyAction[] = [
  "NEXT",
  "PREV",
  "SWITCH_QUEUE",
  "ZEN",
  "CONTEXT_TAB",
  "ARTICLE_TAB",
  "APPROVE",
  "REJECT",
  "BAN",
];

function read(storage: Storage): Partial<HotkeyMap> {
  try {
    return JSON.parse(storage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function getHotkeys(storage: Storage): HotkeyMap {
  const own = read(storage);
  const map = { ...HOTKEYS };
  for (const action of EDITABLE_HOTKEYS) {
    const k = own[action];
    if (typeof k === "string" && /^[a-z0-9]$/.test(k)) {
      map[action] = k;
    }
  }
  return map;
}

/** Saves one key, or restores the default when `key` is null. */
export function setHotkey(
  window: Window,
  action: HotkeyAction,
  key: string | null
) {
  const own = read(window.localStorage);
  if (key === null || key === HOTKEYS[action]) {
    delete own[action];
  } else {
    own[action] = key;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(own));
  } catch {
    // storage unavailable: keep the defaults
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function resetHotkeys(window: Window) {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage unavailable
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** Current key map; re-renders when a moderator changes a key. */
export function useHotkeys(window: Window): HotkeyMap {
  const [map, setMap] = useState(() => getHotkeys(window.localStorage));
  useEffect(() => {
    const update = () => setMap(getHotkeys(window.localStorage));
    window.addEventListener(CHANGED, update);
    return () => window.removeEventListener(CHANGED, update);
  }, [window]);
  return map;
}
