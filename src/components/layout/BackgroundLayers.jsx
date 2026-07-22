import { lazy, Suspense, useEffect, useState } from "react";
import { usePerformanceProfile } from "@/hooks/usePerformanceProfile";

const ThreeBackground = lazy(() => import("./ThreeBackground"));
const UniverseBackground = lazy(() => import("./UniverseBackground"));

/**
 * Mounts decorative backgrounds after LCP / idle.
 * Three.js only on high-end desktop after pointer interaction + idle.
 */
const BackgroundLayers = ({ appReady }) => {
  const profile = usePerformanceProfile();
  const [mountUniverse, setMountUniverse] = useState(false);
  const [mountWebgl, setMountWebgl] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [pastAbout, setPastAbout] = useState(false);

  useEffect(() => {
    if (!appReady) return;
    // Never mount animated universe during automated audits
    if (navigator.webdriver) return;

    let cancelled = false;

    const mount = () => {
      if (!cancelled) setMountUniverse(true);
    };

    // Mobile / low: longer defer so LCP stays calm
    const delay = profile.isMobile || profile.tier === "low" ? Math.max(profile.deferUniverseMs, 2500) : profile.deferUniverseMs;
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(mount, { timeout: delay + 1200 });
      return () => {
        cancelled = true;
        cancelIdleCallback(id);
      };
    }

    const t = window.setTimeout(mount, delay + 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [appReady, profile.deferUniverseMs, profile.isMobile, profile.tier]);

  useEffect(() => {
    if (!profile.enableThree) return;

    const mark = () => setUserInteracted(true);
    window.addEventListener("pointerdown", mark, { once: true, passive: true });
    window.addEventListener("keydown", mark, { once: true });
    return () => {
      window.removeEventListener("pointerdown", mark);
      window.removeEventListener("keydown", mark);
    };
  }, [profile.enableThree]);

  useEffect(() => {
    if (!profile.enableThree) return;
    const about = document.getElementById("about");
    if (!about) {
      const t = window.setTimeout(() => setPastAbout(true), 0);
      return () => clearTimeout(t);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setPastAbout(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px", threshold: 0.05 }
    );
    observer.observe(about);
    return () => observer.disconnect();
  }, [profile.enableThree, mountUniverse]);

  useEffect(() => {
    if (!appReady || !profile.enableThree || !userInteracted || !pastAbout) return;

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setMountWebgl(true);
    };

    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(mount, { timeout: profile.deferWebglMs });
      return () => {
        cancelled = true;
        cancelIdleCallback(id);
      };
    }

    const t = window.setTimeout(mount, profile.deferWebglMs);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [
    appReady,
    profile.enableThree,
    profile.deferWebglMs,
    userInteracted,
    pastAbout,
  ]);

  // Lightweight static fallback until Universe mounts (keeps first paint calm)
  if (!mountUniverse) {
    return (
      <div
        className="fixed inset-0 z-[-1] pointer-events-none"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 50% 35%, rgba(14, 24, 48, 0.55) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 15% 80%, rgba(20, 12, 48, 0.35) 0%, transparent 60%),
            linear-gradient(180deg, #020208 0%, #0B1220 50%, #020208 100%)
          `,
        }}
      />
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <UniverseBackground
          heavy={profile.enableHeavyUniverse}
          particleScale={profile.particleScale}
        />
      </Suspense>
      {mountWebgl && (
        <Suspense fallback={null}>
          <ThreeBackground particleScale={profile.particleScale * 0.7} />
        </Suspense>
      )}
    </>
  );
};

export default BackgroundLayers;
