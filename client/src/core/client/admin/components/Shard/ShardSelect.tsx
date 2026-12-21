import { Localized } from "@fluent/react/compat";
import { useRouter } from "found";
import React, { FunctionComponent, useCallback } from "react";

import { useCoralContext } from "coral-framework/lib/bootstrap";
import { Option, SelectField } from "coral-ui/components/v2";

import { currentShard, SHARD_KEY, SHARDS } from "./shard";

import styles from "./ShardSelect.css";

/** narraltiv: pick a share of the queue when several moderators work at once. */
const ShardSelect: FunctionComponent = () => {
  const { match, router } = useRouter();
  const { window } = useCoralContext();
  const shard = currentShard(match.location.query) || "";
  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value;
      try {
        if (value) {
          window.localStorage.setItem(SHARD_KEY, value);
        } else {
          window.localStorage.removeItem(SHARD_KEY);
        }
      } catch {
        // storage unavailable: the URL still carries the choice
      }
      router.replace({
        ...match.location,
        query: { ...match.location.query, shard: value },
      });
    },
    [match.location, router, window]
  );
  return (
    <div className={styles.root}>
      <Localized id="narraltiv-shard-label" attrs={{ "aria-label": true }}>
        <SelectField value={shard} onChange={onChange} aria-label="Split">
          <Localized id="narraltiv-shard-all">
            <Option value="">Whole queue</Option>
          </Localized>
          {SHARDS.map((s) => (
            <Option key={s} value={s}>
              {s.toUpperCase()}
            </Option>
          ))}
        </SelectField>
      </Localized>
    </div>
  );
};

export default ShardSelect;
