import { useState, useEffect } from "react";

/**
 * Animated counter that increments smoothly on render after an optional delay.
 */
export default function AnimatedCounter({ value, suffix = "", delay = 0 }) {
  const [display, setDisplay] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setStart(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!start) return;
    let frame;
    let t0;
    const duration = 1700;

    const tick = (timestamp) => {
      if (!t0) t0 = timestamp;
      const progress = Math.min((timestamp - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, start]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}
