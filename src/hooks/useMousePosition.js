import { useState, useEffect } from "react";

export const useMousePosition = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hoverType, setHoverType] = useState("default");

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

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

      const isArcade = target.closest("[data-cursor='arcade']");
      const isText = target.closest("h1") || target.closest("h2") || target.closest("[data-cursor='text']");

      if (isArcade) {
        setHoverType("arcade");
      } else if (isPointer) {
        setHoverType("pointer");
      } else if (isText) {
        setHoverType("text");
      } else {
        setHoverType("default");
      }
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", updateHoverType);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", updateHoverType);
    };
  }, []);

  return { x: position.x, y: position.y, hoverType };
};
