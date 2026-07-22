import { useEffect, useState, lazy, Suspense, useRef, useCallback } from "react";
import Home from "@/pages/Home";
import Preloader from "@/components/layout/Preloader";
import BackgroundLayers from "@/components/layout/BackgroundLayers";
import { usePerformanceProfile } from "@/hooks/usePerformanceProfile";
import { initScrollActivity } from "@/hooks/scrollActivity";

const CustomCursor = lazy(() => import("@/components/layout/CustomCursor"));
const AiAssistant = lazy(() => import("@/components/ui/AiAssistant"));

function App() {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);
  const loadingRef = useRef(true);
  const profile = usePerformanceProfile();

  const finishLoading = useCallback(() => {
    loadingRef.current = false;
    setLoading(false);
  }, []);

  useEffect(() => {
    initScrollActivity();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let lenis;

    const start = async () => {
      // Native scroll is smoother on low-RAM / integrated GPU machines
      if (profile.preferNativeScroll) return;

      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      lenis = new Lenis({
        // Shorter lerp = less compositor work per frame on weak GPUs
        duration: prefersReducedMotion ? 0.35 : profile.tier === "medium" ? 0.75 : 0.95,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1,
        syncTouch: false,
        infinite: false,
      });

      lenisRef.current = lenis;
      window.lenis = lenis;

      if (loadingRef.current) lenis.stop();
      else lenis.start();

      // Cap to display refresh; skip Lenis ticks while tab hidden
      let last = 0;
      const raf = (time) => {
        rafId = requestAnimationFrame(raf);
        if (document.visibilityState !== "visible") return;
        // ~60fps budget — skip duplicate sub-frame work
        if (time - last < 14) return;
        last = time;
        lenis.raf(time);
      };
      rafId = requestAnimationFrame(raf);
    };

    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(() => {
        start();
      }, { timeout: 1800 });
      return () => {
        cancelled = true;
        cancelIdleCallback(id);
        cancelAnimationFrame(rafId);
        lenis?.destroy();
        lenisRef.current = null;
        if (window.lenis === lenis) delete window.lenis;
      };
    }

    const t = window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
      if (window.lenis === lenis) delete window.lenis;
    };
  }, [profile.preferNativeScroll, profile.tier]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (loading) lenis.stop();
    else lenis.start();
  }, [loading]);

  useEffect(() => {
    if (navigator.webdriver) return;

    const prefetch = () => {
      const sections = [
        import("@/components/sections/AboutBento"),
        import("@/components/sections/SkillsMatrix"),
        import("@/components/sections/projects/Projects"),
        import("@/components/sections/GithubDashboard"),
        import("@/components/sections/ExperienceSection"),
        import("@/components/sections/JourneyTimeline"),
        import("@/components/sections/CertificateDeck"),
        import("@/components/sections/ResumeSection"),
        import("@/components/sections/TerminalContact"),
      ];
      Promise.all(sections).catch((err) => console.warn("Preloading sections failed:", err));
    };

    // Prefetch immediately on idle to capture chunks during Preloader boot animation
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(prefetch, { timeout: 1200 });
      return () => cancelIdleCallback(id);
    }
    const t = window.setTimeout(prefetch, 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Preloader onComplete={finishLoading} />
      {profile.tier === "high" && !profile.isMobile && !navigator.webdriver && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}
      <BackgroundLayers appReady={!loading} />
      <Home />
      {!loading && !navigator.webdriver && profile.tier === "high" && (
        <Suspense fallback={null}>
          <AiAssistant />
        </Suspense>
      )}
    </>
  );
}

export default App;
