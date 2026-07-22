import { useEffect } from "react";

/**
 * Reusable React hook to manage body scroll locks and Lenis instance scrolling.
 * @param {boolean} locked - Whether the scrolling should be locked.
 */
export function useScrollLock(locked) {
  useEffect(() => {
    if (locked) {
      window.lenis?.stop();
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      window.lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      window.lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [locked]);
}
