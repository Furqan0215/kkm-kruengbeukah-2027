const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function isElementVisible(element: HTMLElement): boolean {
  return (
    element.offsetParent !== null || element.getClientRects().length > 0
  );
}

/**
 * Helper ringan focus trap untuk menahan fokus Tab / Shift+Tab
 * di dalam modal, lightbox, atau drawer navigasi.
 */
export function trapFocusOnTab(
  event: KeyboardEvent,
  container: HTMLElement | null
): void {
  if (event.key !== "Tab" || !container) return;

  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isElementVisible);

  if (focusables.length === 0) {
    event.preventDefault();
    container.focus();
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}
