import { useEffect } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function getFocusableElements(container) {
  if (!container) return [];
  return [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (el) => !el.hasAttribute("inert") && el.offsetParent !== null
  );
}

/**
 * Provides Escape handling, Tab focus trapping, initial dialog focus,
 * and automatic focus restoration back to the opener when a dialog closes.
 */
export function useDialogA11y({
  isOpen,
  onClose,
  dialogRef,
  suspended = false,
}) {
  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return undefined;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = window.requestAnimationFrame(() => {
      const container = dialogRef?.current;
      if (!container) return;
      if (container.contains(document.activeElement)) return;
      const focusable = getFocusableElements(container);
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      if (opener && opener.isConnected) {
        window.requestAnimationFrame(() => {
          if (opener.isConnected) opener.focus({ preventScroll: true });
        });
      }
    };
  }, [isOpen, dialogRef]);

  useEffect(() => {
    if (!isOpen || suspended || typeof document === "undefined") return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key !== "Tab") return;
      const container = dialogRef?.current;
      if (!container) return;

      const focusable = getFocusableElements(container);
      if (focusable.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !container.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, suspended, onClose, dialogRef]);
}
