/**
 * narraltiv: marks <html> with "narraltiv-loading" during every GraphQL
 * request, for at least MIN_MS so even quick requests show one full sheen.
 */
const MIN_MS = 1800;
const CLASS = "narraltiv-loading";

export default function trackGraphQLLoading(window: Window) {
  const original = window.fetch.bind(window);
  const root = window.document.documentElement;
  let pending = 0;
  let shownAt = 0;
  let timer: number | null = null;

  const start = () => {
    pending++;
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    if (!root.classList.contains(CLASS)) {
      root.classList.add(CLASS);
      shownAt = Date.now();
    }
  };

  const end = () => {
    pending--;
    if (pending > 0) {
      return;
    }
    const wait = Math.max(0, shownAt + MIN_MS - Date.now());
    timer = window.setTimeout(() => {
      timer = null;
      if (pending === 0) {
        root.classList.remove(CLASS);
      }
    }, wait);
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
