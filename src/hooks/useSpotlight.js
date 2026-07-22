import { useRef, useState, useCallback } from "react";

/**
 * Custom hook for spotlight hover cards.
 * Sets CSS custom properties `--mouse-x` and `--mouse-y` on target element.
 */
export function useSpotlight() {
  const ref = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--mouse-x", `${x}px`);
    ref.current.style.setProperty("--mouse-y", `${y}px`);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsFocused(false);
  }, []);

  return {
    ref,
    isFocused,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  };
}
