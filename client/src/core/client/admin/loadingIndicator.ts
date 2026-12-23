/**
 * narraltiv: marks <html> with "narraltiv-loading" while GraphQL requests run
 * longer than DELAY_MS, so the header can glow; quick requests never flash.
 */
const DELAY_MS = 250;
const CLASS = "narraltiv-loading";

export default function trackGraphQLLoading(window: Window) {
  const original = window.fetch.bind(window);
  let pending = 0;
  let timer: number | null = null;
  const root = window.document.documentElement;

  const update = () => {
    if (pending > 0 && timer === null && !root.classList.contains(CLASS)) {
      timer = window.setTimeout(() => {
        timer = null;
        if (pending > 0) {
          root.classList.add(CLASS);
        }
      }, DELAY_MS);
    }
    if (pending === 0) {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
      root.classList.remove(CLASS);
    }
  };

  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : String(input);
    if (!url.includes("/api/graphql")) {
      return original(input, init);
    }
    pending++;
    update();
    return original(input, init).finally(() => {
      pending--;
      update();
    });
  };
}
