/**
 * narraltiv: marks <html> with "narraltiv-loading" only while GraphQL requests
 * run longer than DELAY_MS, so the header sheen shows real waits, not every click.
 */
const DELAY_MS = 600;
const CLASS = "narraltiv-loading";

export default function trackGraphQLLoading(window: Window) {
  const original = window.fetch.bind(window);
  const root = window.document.documentElement;
  let pending = 0;
  let timer: number | null = null;

  const start = () => {
    pending++;
    if (timer === null && !root.classList.contains(CLASS)) {
      timer = window.setTimeout(() => {
        timer = null;
        if (pending > 0) {
          root.classList.add(CLASS);
        }
      }, DELAY_MS);
    }
  };

  const end = () => {
    pending--;
    if (pending > 0) {
      return;
    }
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    root.classList.remove(CLASS);
  };

  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : String(input);
    if (!url.includes("/api/graphql")) {
      return original(input, init);
    }
    start();
    return original(input, init).finally(end);
  };
}
