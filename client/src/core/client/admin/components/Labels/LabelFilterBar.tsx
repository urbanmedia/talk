import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import { useRouter } from "found";
import React, { FunctionComponent, useCallback, useState } from "react";

import { useCoralContext } from "coral-framework/lib/bootstrap";
import { Tooltip, TooltipButton } from "coral-ui/components/v2";

import styles from "./Labels.css";

export const UNLABELED_CODE = "__unlabeled";
export const REJECT_CODE = "__reject";
export const RELEASE_CODE = "__release";

const COLLAPSED_KEY = "narraltiv:lanesCollapsed";

export interface ModerationLabel {
  readonly code: string;
  readonly name: string;
  readonly color: string | null;
  readonly enabled: boolean;
  readonly rejectFrom?: number | null;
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
  const { window, locales } = useCoralContext();
  const number = new Intl.NumberFormat(locales);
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
  const setMin = useCallback(
    (lo: number) => {
      if (!active) {
        return;
      }
      const query = { ...match.location.query };
      query.label = lo <= 50 ? active : `${active}:${lo}-100`;
      router.replace({ ...match.location, query });
    },
    [active, match.location, router]
  );
  const steps = [50, 60, 70, 80, 90];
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
        <span className={styles.laneCount}>{number.format(count)}</span>
      )}
    </button>
  );

  return (
    <div className={styles.laneStack}>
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
            id={
              collapsed ? "narraltiv-lanes-expand" : "narraltiv-lanes-collapse"
            }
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
                <div className={styles.range} role="group" aria-label="ab %">
                  <span className={styles.rangeLabel}>ab</span>
                  {steps.map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={min === v}
                      className={cn(styles.rangeChip, {
                        [styles.rangeChipActive]: min === v,
                      })}
                      onClick={() => setMin(v)}
                    >
                      {v}
                    </button>
                  ))}
                  <span className={styles.rangeLabel}>%</span>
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
      <nav
        className={cn(styles.lanes, { [styles.lanesCollapsed]: collapsed })}
        aria-label="Empfehlung"
      >
        {!collapsed && (
          <div className={styles.lanesHead}>
            <Localized id="narraltiv-recommendations-title">
              <span className={styles.lanesTitle}>Recommendation</span>
            </Localized>
          </div>
        )}
        {lane(
          REJECT_CODE,
          "Ablehnen",
          <Localized id="narraltiv-recommendations-rejectShort">
            <span>Reject</span>
          </Localized>,
          countOf(REJECT_CODE),
          REJECT_CODE,
          <i className={cn(styles.dot, styles.dotReject)} />
        )}
        <div className={styles.laneRow}>
          {lane(
            RELEASE_CODE,
            "Freigeben",
            <Localized id="narraltiv-recommendations-releaseShort">
              <span>Approve</span>
            </Localized>,
            countOf(RELEASE_CODE),
            RELEASE_CODE,
            <i className={cn(styles.dot, styles.dotRelease)} />
          )}
          {!collapsed && (
            <Tooltip
              id="narraltiv-releaseInfo"
              title={
                <Localized id="narraltiv-recommendations-releaseInfo-title">
                  <span>Why 0?</span>
                </Localized>
              }
              body={
                <Localized id="narraltiv-recommendations-releaseInfo-body">
                  <span>Approval recommendations are off for now.</span>
                </Localized>
              }
              button={({ toggleVisibility, ref }) => (
                <Localized
                  id="narraltiv-recommendations-releaseInfo-button"
                  attrs={{ "aria-label": true }}
                >
                  <TooltipButton
                    className={styles.laneInfo}
                    aria-label="About approval recommendations"
                    toggleVisibility={toggleVisibility}
                    ref={ref}
                  />
                </Localized>
              )}
            />
          )}
        </div>
      </nav>
    </div>
  );
};

export default LabelFilterBar;
