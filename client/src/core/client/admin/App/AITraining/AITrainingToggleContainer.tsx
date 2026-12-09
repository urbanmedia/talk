import { Localized } from "@fluent/react/compat";
import cn from "classnames";
import React, { FunctionComponent, useCallback } from "react";
import { graphql } from "react-relay";

import { useMutation, withFragmentContainer } from "coral-framework/lib/relay";
import { GQLUSER_ROLE } from "coral-framework/schema";
import { SvgIcon } from "coral-ui/components/icons";
import { BaseButton } from "coral-ui/components/v2";

import { AITrainingToggleContainer_viewer } from "coral-admin/__generated__/AITrainingToggleContainer_viewer.graphql";

import SparklesIcon from "./SparklesIcon";
import UpdateAITrainingMutation from "./UpdateAITrainingMutation";

import styles from "./AITrainingToggleContainer.css";

interface Props {
  viewer: AITrainingToggleContainer_viewer | null;
}

/** narraltiv: per-moderator consent to use decisions for AI training. */
const AITrainingToggleContainer: FunctionComponent<Props> = ({ viewer }) => {
  const updateAITraining = useMutation(UpdateAITrainingMutation);
  const onClick = useCallback(() => {
    if (viewer) {
      void updateAITraining({
        userID: viewer.id,
        aiTraining: !viewer.aiTraining,
      });
    }
  }, [viewer, updateAITraining]);

  if (
    !viewer ||
    (viewer.role !== GQLUSER_ROLE.ADMIN &&
      viewer.role !== GQLUSER_ROLE.MODERATOR)
  ) {
    return null;
  }

  return (
    <Localized
      id={
        viewer.aiTraining
          ? "narraltiv-aiTraining-on"
          : "narraltiv-aiTraining-off"
      }
      attrs={{ title: true, "aria-label": true }}
    >
      <BaseButton
        className={cn(styles.root, { [styles.off]: !viewer.aiTraining })}
        role="switch"
        aria-checked={viewer.aiTraining}
        onClick={onClick}
        title={viewer.aiTraining ? "AI training: on" : "AI training: off"}
        aria-label={viewer.aiTraining ? "AI training: on" : "AI training: off"}
        data-testid="aiTraining-toggle"
      >
        <SvgIcon size="lg" Icon={SparklesIcon} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
      </BaseButton>
    </Localized>
  );
};

const enhanced = withFragmentContainer<Props>({
  viewer: graphql`
    fragment AITrainingToggleContainer_viewer on User {
      id
      role
      aiTraining
    }
  `,
})(AITrainingToggleContainer);

export default enhanced;
