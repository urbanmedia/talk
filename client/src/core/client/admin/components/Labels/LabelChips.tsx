import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent, useState } from "react";

import { useCoralContext } from "coral-framework/lib/bootstrap";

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

// The PScore label (Paul's model).
const SCORE_CODE = "tsp_score";
// Lanes that stop a PScore rejection; same list as the server queue filter.
const REJECT_VETO_CODES = ["escalation", "newsroom_hint"];

/** narraltiv: AI labels on a card; a hint for the moderator, not a decision. */
const LabelChips: FunctionComponent<Props> = ({ labels, taxonomy }) => {
  const [open, setOpen] = useState<string | null>(null);
  const { locales } = useCoralContext();
  const all = labels
    .map((l) => ({ label: l, def: taxonomy.find((t) => t.code === l.code) }))
    .filter(
      ({ label, def }) => label.code !== SCORE_CODE && (!def || def.enabled)
    );
  const shown = all.slice(0, 2);
  // The PScore decides the recommendation; its category is the route.
  const score = labels.find((l) => l.code === SCORE_CODE);
  const route = score?.categories[0];
  const reject =
    route === "reject" &&
    !labels.some((l) => REJECT_VETO_CODES.includes(l.code));
  const release = route === "release";
  const scoreChip = score && score.confidence !== null && (
    <Localized id="narraltiv-labels-score" attrs={{ title: true }}>
      <span className={cn(styles.chip, styles.scoreChip)} title="PScore">
        PScore
        <span className={styles.confidence}>
          {/* One decimal: the thresholds are 6.2 % and 98.8 %. */}
          {new Intl.NumberFormat(locales, {
            maximumFractionDigits: 1,
          }).format(score.confidence * 100)}{" "}
          %
        </span>
      </span>
    </Localized>
  );
  const badge = (reject || release) && (
    <Localized
      id={
        reject
          ? "narraltiv-recommendations-reject"
          : "narraltiv-recommendations-release"
      }
    >
      <span
        className={cn(styles.recommendation, {
          [styles.recommendationReject]: reject,
          [styles.recommendationRelease]: !reject,
        })}
      >
        {reject ? "Rejection recommended" : "Approval recommended"}
      </span>
    </Localized>
  );
  if (shown.length === 0) {
    return badge || scoreChip ? (
      <div className={styles.chips}>
        <div className={styles.chipRow}>
          {badge}
          {scoreChip}
        </div>
      </div>
    ) : null;
  }
  const current = shown.find(({ label }) => label.code === open);
  return (
    <div className={styles.chips}>
      <div className={styles.chipRow}>
        {badge}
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
        {scoreChip}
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
