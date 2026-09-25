import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent, useState } from "react";

import { ModerationLabel } from "./LabelFilterBar";

import styles from "./Labels.css";

interface CommentLabel {
  readonly code: string;
  readonly confidence: number | null;
  readonly reason: string | null;
  readonly categories: ReadonlyArray<string>;
  readonly source: { readonly name: string; readonly model: string | null };
}

interface Props {
  labels: ReadonlyArray<CommentLabel>;
  taxonomy: ReadonlyArray<ModerationLabel>;
}

/** narraltiv: AI labels on a card; a hint for the moderator, not a decision. */
const LabelChips: FunctionComponent<Props> = ({ labels, taxonomy }) => {
  const [open, setOpen] = useState<string | null>(null);
  const shown = labels
    .map((l) => ({ label: l, def: taxonomy.find((t) => t.code === l.code) }))
    .filter(({ def }) => !def || def.enabled)
    .slice(0, 2);
  if (shown.length === 0) {
    return null;
  }
  const current = shown.find(({ label }) => label.code === open);
  return (
    <div className={styles.chips}>
      <div className={styles.chipRow}>
        {shown.map(({ label, def }) => (
          <button
            key={label.code}
            type="button"
            className={cn(styles.chip, {
              [styles.chipOpen]: open === label.code,
            })}
            style={{ borderColor: def?.color || undefined }}
            aria-expanded={open === label.code}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(open === label.code ? null : label.code);
            }}
          >
            <i
              className={styles.dot}
              style={{ background: def?.color || undefined }}
            />
            {def?.name || label.code}
            {label.confidence !== null && (
              <span className={styles.confidence}>
                {Math.round(label.confidence * 100)} %
              </span>
            )}
          </button>
        ))}
      </div>
      {current && (
        <div className={styles.reason}>
          {current.label.categories.length > 0 && (
            <>
              <Localized id="narraltiv-labels-categories">
                <div className={styles.reasonHeading}>Patterns</div>
              </Localized>
              <ul className={styles.categories}>
                {current.label.categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
          {current.label.reason && (
            <p className={styles.reasonText}>{current.label.reason}</p>
          )}
          <span className={styles.source}>
            {current.label.source.name}
            {current.label.source.model
              ? ` · ${current.label.source.model}`
              : ""}
          </span>
        </div>
      )}
    </div>
  );
};

export default LabelChips;
