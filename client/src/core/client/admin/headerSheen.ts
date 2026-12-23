/**
 * narraltiv: one red sheen pass through the header when the admin opens and
 * whenever the browser tab becomes visible again; independent of loading.
 */
const PASS_MS = 1800;
const CLASS = "narraltiv-sheen";

export default function headerSheen(window: Window) {
  const root = window.document.documentElement;
  let timer: number | null = null;

  const pass = () => {
    if (timer !== null) {
      window.clearTimeout(timer);
    }
    // Restart the animation even if the class is still set.
    root.classList.remove(CLASS);
    void root.offsetWidth;
    root.classList.add(CLASS);
    timer = window.setTimeout(() => {
      timer = null;
      root.classList.remove(CLASS);
    }, PASS_MS);
  };

  // First pass once the header is on screen (the app renders after bootstrap).
  const waitForHeader = (tries: number) => {
    if (window.document.querySelector("[data-sheen]")) {
      pass();
    } else if (tries > 0) {
      window.setTimeout(() => waitForHeader(tries - 1), 100);
    }
  };
  waitForHeader(100);
  window.document.addEventListener("visibilitychange", () => {
    if (window.document.visibilityState === "visible") {
      pass();
    }
  });
}
