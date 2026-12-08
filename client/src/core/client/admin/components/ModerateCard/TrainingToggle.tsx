import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent } from "react";

import { CheckIcon, SvgIcon } from "coral-ui/components/icons";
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

/** narraltiv: per-decision exception from the AI training default. */
const TrainingToggle: FunctionComponent<Props> = ({
  defaultOn,
  inverted,
  onToggle,
  disabled,
}) => (
  <BaseButton
    className={cn(styles.root, { [styles.inverted]: inverted })}
    role="checkbox"
    aria-checked={inverted}
    onClick={onToggle}
    disabled={disabled}
    data-testid="moderate-comment-trainingToggle"
  >
    <span className={styles.box}>
      {inverted && <SvgIcon size="xxs" Icon={CheckIcon} />}
    </span>
    {defaultOn ? (
      <Localized id="narraltiv-card-trainingExclude">
        <span>not for training</span>
      </Localized>
    ) : (
      <Localized id="narraltiv-card-trainingInclude">
        <span>for training</span>
      </Localized>
    )}
  </BaseButton>
);

export default TrainingToggle;
