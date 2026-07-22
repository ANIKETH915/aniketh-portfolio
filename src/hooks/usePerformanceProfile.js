import { useMemo, useState, useEffect } from "react";

const checkIsMobile = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));

const getTier = () => {
  if (typeof window === "undefined") return "medium";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return "low";

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn?.saveData);
  const slowNet =
    conn?.effectiveType === "slow-2g" ||
    conn?.effectiveType === "2g" ||
    conn?.effectiveType === "3g";

  const isMobile = checkIsMobile();

  const lowMemory = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4;
  const lowCores =
    typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
  const veryLowMemory = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2;

  if (saveData || slowNet || veryLowMemory || isMobile || (lowMemory && lowCores)) return "low";
  if (lowMemory || lowCores) return "medium";
  return "high";
};

/**
 * Device / network aware profile for backgrounds, particles, and lazy mounts.
 */
export function usePerformanceProfile() {
  const [tier, setTier] = useState(getTier);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setTier(getTier());
    const onResize = () => setTier(getTier());
    mq.addEventListener("change", onMotion);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mq.removeEventListener("change", onMotion);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return useMemo(() => {
    const isMobile = checkIsMobile();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lowRam =
      typeof navigator !== "undefined" &&
      typeof navigator.deviceMemory === "number" &&
      navigator.deviceMemory <= 4;

    const lowCores =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    const highDesktop = tier === "high" && !isMobile;

    return {
      tier,
      isMobile,
      prefersReducedMotion,
      lowRam,
      // Native scroll on constrained devices — Lenis + blur backgrounds fight iGPUs
      preferNativeScroll: isMobile || tier !== "high" || lowRam || prefersReducedMotion || lowCores,
      enableThree: highDesktop && !lowRam,
      enableHeavyUniverse: highDesktop && !lowRam,
      particleScale: tier === "low" ? 0.18 : tier === "medium" ? 0.32 : lowCores ? 0.4 : 0.5,
      deferWebglMs: 9000,
      deferUniverseMs: tier === "low" ? 3500 : tier === "medium" ? 2500 : 1800,
    };
  }, [tier]);
}
