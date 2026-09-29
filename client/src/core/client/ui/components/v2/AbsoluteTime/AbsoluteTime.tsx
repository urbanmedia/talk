import React, { FunctionComponent, useMemo } from "react";

import { useDateTimeFormatter } from "coral-ui/hooks";
import { PropTypesOf } from "coral-ui/types";

interface Props {
  date: string;
  className?: string;
  /** narraltiv: "28.09.26 14:05" instead of the long form. */
  compact?: boolean;
}

const LONG: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
};

const COMPACT: Intl.DateTimeFormatOptions = {
  year: "2-digit",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
};

const AbsoluteTime: FunctionComponent<Props> = ({
  date,
  className,
  compact = false,
}) => {
  const formatter = useDateTimeFormatter(compact ? COMPACT : LONG);

  const formatted = useMemo(() => {
    const out = formatter(date);
    return compact ? out.replace(",", "") : out;
  }, [formatter, date, compact]);

  return <span className={className}>{formatted}</span>;
};

export default AbsoluteTime;

export type AbsoluteTimeProps = PropTypesOf<typeof AbsoluteTime>;
