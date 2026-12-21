/** narraltiv: queue split for parallel shifts ("2a" = first of two), kept per browser. */
export const SHARD_KEY = "narraltiv:shard";
export const SHARDS = ["2a", "2b", "3a", "3b", "3c"];

export function currentShard(query: Record<string, string | undefined>) {
  if (query.shard !== undefined) {
    return SHARDS.includes(query.shard) ? query.shard : null;
  }
  try {
    // prepareVariables has no CoralContext; admin only runs in the browser.
    // eslint-disable-next-line no-restricted-globals
    const stored = window.localStorage.getItem(SHARD_KEY);
    return stored && SHARDS.includes(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** The label argument carries the shard as "label~2a" (or "~2a" without a lane). */
export function labelWithShard(query: Record<string, string | undefined>) {
  const shard = currentShard(query);
  const label = query.label || "";
  return shard ? `${label}~${shard}` : label || null;
}
