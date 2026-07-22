import { useState, useEffect } from "react";

export const useMousePosition = () => {
  const [hoverType, setHoverType] = useState("default");

  useEffect(() => {
    const updateHoverType = (e) => {
      const target = e.target;
      if (!target) return;

      const isPointer =
        target.closest("button") ||
        target.closest("a") ||
        target.closest("[role='button']") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest(".glass-card") ||
        target.closest("[data-cursor='pointer']");

      const isText =
        target.closest("h1") ||
        target.closest("h2") ||
        target.closest("[data-cursor='text']");

      const nextType = isPointer ? "pointer" : isText ? "text" : "default";
      setHoverType((prev) => (prev !== nextType ? nextType : prev));
    };

    window.addEventListener("mouseover", updateHoverType, { passive: true });

    return () => {
      window.removeEventListener("mouseover", updateHoverType);
    };
  }, []);

  return { hoverType };
};
