import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent, useCallback, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";

import { useMutation } from "coral-framework/lib/relay";
import { GQLREPLY_SUGGESTION_EVENT_KIND } from "coral-framework/schema";
import { Spinner } from "coral-ui/components/v2";

import LogReplySuggestionEventMutation from "./LogReplySuggestionEventMutation";
import SuggestRepliesMutation from "./SuggestRepliesMutation";

import styles from "./ReplySuggestions.css";

interface Props {
  commentID: string;
  frontendHref?: string;
}

interface Result {
  id: string;
  suggestions: ReadonlyArray<{ strategy: string; text: string }>;
}

/** narraltiv: reply suggestions for one comment; nothing is posted. */
const ReplySuggestions: FunctionComponent<Props> = ({
  commentID,
  frontendHref,
}) => {
  const suggestReplies = useMutation(SuggestRepliesMutation);
  const logEvent = useMutation(LogReplySuggestionEventMutation);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState<number | null>(null);

  const suggest = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      setResult(await suggestReplies({ commentID }));
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [suggestReplies, commentID]);
  const log = useCallback(
    (index: number, kind: GQLREPLY_SUGGESTION_EVENT_KIND) => {
      if (result) {
        // Logging must never get in the way of the moderator.
        logEvent({ id: result.id, index, kind }).catch(() => undefined);
      }
    },
    [logEvent, result]
  );

  return (
    <div className={styles.root}>
      <Localized id="narraltiv-replySuggestions-suggest">
        <button
          type="button"
          className={styles.textButton}
          onClick={suggest}
          disabled={loading}
          data-testid="replySuggestions-suggest"
        >
          Suggest reply
        </button>
      </Localized>
      {loading && (
        <div className={styles.status}>
          <Spinner size="xs" />
          <Localized id="narraltiv-replySuggestions-loading">
            <span>Writing suggestions…</span>
          </Localized>
        </div>
      )}
      {failed && (
        <Localized id="narraltiv-replySuggestions-error">
          <div className={styles.status}>Could not load suggestions.</div>
        </Localized>
      )}
      {result && !loading && result.suggestions.length === 0 && (
        <Localized id="narraltiv-replySuggestions-empty">
          <div className={styles.status}>No suggestions.</div>
        </Localized>
      )}
      {result && !loading && result.suggestions.length > 0 && (
        <ul className={styles.list}>
          {result.suggestions.map((s, i) => (
            <li key={i} className={styles.card}>
              {s.strategy && (
                <div className={styles.strategy}>{s.strategy}</div>
              )}
              <p className={styles.text}>{s.text}</p>
              <div className={styles.actions}>
                <CopyToClipboard
                  text={s.text}
                  onCopy={() => {
                    setCopied(i);
                    log(i, GQLREPLY_SUGGESTION_EVENT_KIND.COPY);
                  }}
                >
                  <button type="button" className={styles.action}>
                    {copied === i ? (
                      <Localized id="narraltiv-replySuggestions-copied">
                        <span>Copied</span>
                      </Localized>
                    ) : (
                      <Localized id="narraltiv-replySuggestions-copy">
                        <span>Copy</span>
                      </Localized>
                    )}
                  </button>
                </CopyToClipboard>
                {frontendHref && (
                  <Localized id="narraltiv-replySuggestions-open">
                    <a
                      className={styles.action}
                      href={frontendHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        log(i, GQLREPLY_SUGGESTION_EVENT_KIND.OPEN)
                      }
                    >
                      Open in comment section
                    </a>
                  </Localized>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReplySuggestions;
