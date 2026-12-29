import { useEffect } from "react";

let holders = 0;

/** Stops the page behind a dialog from scrolling until the last open dialog lets go. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const pages = [document.documentElement, document.body];
    holders += 1;
    pages.forEach((el) => { el.style.overflow = "hidden"; });
    return () => {
      holders -= 1;
      if (!holders) pages.forEach((el) => { el.style.overflow = ""; });
    };
  }, [locked]);
}
