import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import { useRouter } from "found";
import React, { FunctionComponent, useCallback, useState } from "react";

import { useCoralContext } from "coral-framework/lib/bootstrap";

import styles from "./Labels.css";

export const UNLABELED_CODE = "__unlabeled";

const COLLAPSED_KEY = "narraltiv:lanesCollapsed";

export interface ModerationLabel {
  readonly code: string;
  readonly name: string;
  readonly color: string | null;
  readonly enabled: boolean;
}

interface Props {
  labels: ReadonlyArray<ModerationLabel>;
  counts?: ReadonlyArray<{ readonly code: string; readonly count: number }>;
  total?: number | null;
}

function readCollapsed(storage: Storage) {
  try {
    return storage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * narraltiv: collapsible lane menu that filters the queue by label; the
 * choice lives in the URL, the collapsed state in the browser.
 */
const LabelFilterBar: FunctionComponent<Props> = ({
  labels,
  counts,
  total,
}) => {
  const { match, router } = useRouter();
  const param: string | undefined = match.location.query.label;
  const range = param ? /^(.+):(\d{1,3})-(\d{1,3})$/.exec(param) : null;
  const active = range ? range[1] : param;
  const min = range ? Number(range[2]) : 50;
  const max = range ? Number(range[3]) : 100;
  const { window } = useCoralContext();
  const [collapsed, setCollapsed] = useState(() =>
    readCollapsed(window.localStorage)
  );
  const toggle = useCallback(() => {
    setCollapsed((c) => {
      try {
        window.localStorage.setItem(COLLAPSED_KEY, c ? "0" : "1");
      } catch {
        // storage unavailable: keep the state for this page only
      }
      return !c;
    });
  }, [window]);
  const setLabel = useCallback(
    (code?: string) => {
      const query = { ...match.location.query };
      if (code) {
        query.label = code;
      } else {
        delete query.label;
      }
      router.replace({ ...match.location, query });
    },
    [match.location, router]
  );
  const setRange = useCallback(
    (lo: number, hi: number) => {
      if (!active) {
        return;
      }
      const query = { ...match.location.query };
      query.label =
        lo <= 50 && hi >= 100 ? active : `${active}:${lo}-${Math.max(lo, hi)}`;
      router.replace({ ...match.location, query });
    },
    [active, match.location, router]
  );
  const steps = [50, 60, 70, 80, 90, 100];
  const countOf = (code: string) =>
    counts ? counts.find((c) => c.code === code)?.count ?? 0 : null;

  const lane = (
    key: string,
    name: string,
    label: React.ReactNode,
    count: number | null | undefined,
    code: string | undefined,
    dot: React.ReactNode
  ) => (
    <button
      key={key}
      type="button"
      title={collapsed ? name : undefined}
      aria-label={collapsed ? name : undefined}
      aria-pressed={active === code}
      className={cn(styles.lane, { [styles.laneActive]: active === code })}
      onClick={() => setLabel(code)}
    >
      {dot}
      {!collapsed && <span className={styles.laneName}>{label}</span>}
      {count !== null && count !== undefined && (
        <span className={styles.laneCount}>{count}</span>
      )}
    </button>
  );

  return (
    <nav
      className={cn(styles.lanes, { [styles.lanesCollapsed]: collapsed })}
      aria-label="Lanes"
    >
      <div className={styles.lanesHead}>
        {!collapsed && (
          <Localized id="narraltiv-lanes-title">
            <span className={styles.lanesTitle}>Lanes</span>
          </Localized>
        )}
        <Localized
          id={collapsed ? "narraltiv-lanes-expand" : "narraltiv-lanes-collapse"}
          attrs={{ title: true, "aria-label": true }}
        >
          <button
            type="button"
            className={styles.lanesToggle}
            onClick={toggle}
            title={collapsed ? "Expand" : "Collapse"}
            aria-label={collapsed ? "Expand" : "Collapse"}
            aria-expanded={!collapsed}
          >
            {collapsed ? "»" : "«"}
          </button>
        </Localized>
      </div>
      {lane(
        "all",
        "Alle",
        <Localized id="narraltiv-labels-all">
          <span>All</span>
        </Localized>,
        total,
        undefined,
        <i className={cn(styles.dot, styles.dotAll)} />
      )}
      {labels
        .filter((l) => l.enabled)
        .map((l) => (
          <React.Fragment key={l.code}>
            {lane(
              l.code,
              l.name,
              l.name,
              countOf(l.code),
              l.code,
              <i
                className={styles.dot}
                style={{ background: l.color || undefined }}
              />
            )}
            {!collapsed && active === l.code && (
              <div className={styles.range}>
                <select
                  aria-label="von %"
                  value={min}
                  onChange={(e) => setRange(Number(e.target.value), max)}
                >
                  {steps.slice(0, -1).map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
                <span>–</span>
                <select
                  aria-label="bis %"
                  value={max}
                  onChange={(e) => setRange(min, Number(e.target.value))}
                >
                  {steps.slice(1).map((v) => (
                    <option key={v} value={v} disabled={v <= min}>
                      {v}
                    </option>
                  ))}
                </select>
                <span>%</span>
              </div>
            )}
          </React.Fragment>
        ))}
      {lane(
        UNLABELED_CODE,
        "Ohne Label",
        <Localized id="narraltiv-labels-unlabeled">
          <span>No label</span>
        </Localized>,
        countOf(UNLABELED_CODE),
        UNLABELED_CODE,
        <i className={cn(styles.dot, styles.dotNone)} />
      )}
    </nav>
  );
};

export default LabelFilterBar;
