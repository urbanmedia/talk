import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent } from "react";

import SparklesIcon from "coral-admin/App/AITraining/SparklesIcon";
import { SvgIcon } from "coral-ui/components/icons";
import { BaseButton } from "coral-ui/components/v2";

import styles from "./TrainingToggle.css";

interface Props {
  /** The moderator's own AI training setting. */
  defaultOn: boolean;
  /** True when the next decision on this comment inverts the default. */
  inverted: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

/** narraltiv: per-decision exception from the AI training default; faint while it follows the default. */
const TrainingToggle: FunctionComponent<Props> = ({
  defaultOn,
  inverted,
  onToggle,
  disabled,
}) => {
  const on = defaultOn !== inverted;
  const id = `narraltiv-card-training-${on ? "on" : "off"}${
    inverted ? "-exception" : ""
  }`;
  return (
    <Localized id={id} attrs={{ title: true, "aria-label": true }}>
      <BaseButton
        className={cn(styles.root, {
          [styles.off]: !on,
          [styles.inverted]: inverted,
        })}
        role="switch"
        aria-checked={on}
        onClick={onToggle}
        disabled={disabled}
        title={on ? "Used for AI training" : "Not used for AI training"}
        aria-label={on ? "Used for AI training" : "Not used for AI training"}
        data-exception={inverted}
        data-testid="moderate-comment-trainingToggle"
      >
        <SvgIcon size="md" Icon={SparklesIcon} />
      </BaseButton>
    </Localized>
  );
};

export default TrainingToggle;
