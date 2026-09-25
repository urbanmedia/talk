import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import { useRouter } from "found";
import React, { FunctionComponent, useCallback } from "react";

import styles from "./Labels.css";

export const UNLABELED_CODE = "__unlabeled";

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

/** narraltiv: filters a queue by label (lane); the choice lives in the URL. */
const LabelFilterBar: FunctionComponent<Props> = ({
  labels,
  counts,
  total,
}) => {
  const { match, router } = useRouter();
  const active: string | undefined = match.location.query.label;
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
  const countOf = (code: string) =>
    counts ? counts.find((c) => c.code === code)?.count ?? 0 : null;

  const chip = (
    key: string,
    label: React.ReactNode,
    count: number | null | undefined,
    code?: string,
    color?: string | null
  ) => (
    <button
      key={key}
      type="button"
      aria-pressed={active === code}
      className={cn(styles.filter, { [styles.filterActive]: active === code })}
      onClick={() => setLabel(code)}
    >
      {color && <i className={styles.dot} style={{ background: color }} />}
      {label}
      {count !== null && count !== undefined && (
        <span className={styles.count}>{count}</span>
      )}
    </button>
  );

  return (
    <div className={styles.filterBar} role="group" aria-label="Label filter">
      {chip(
        "all",
        <Localized id="narraltiv-labels-all">
          <span>All</span>
        </Localized>,
        total
      )}
      {labels
        .filter((l) => l.enabled)
        .map((l) => chip(l.code, l.name, countOf(l.code), l.code, l.color))}
      {chip(
        UNLABELED_CODE,
        <Localized id="narraltiv-labels-unlabeled">
          <span>No label</span>
        </Localized>,
        countOf(UNLABELED_CODE),
        UNLABELED_CODE
      )}
    </div>
  );
};

export default LabelFilterBar;
