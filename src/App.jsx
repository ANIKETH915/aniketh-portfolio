import { useEffect, useState, lazy, Suspense, useRef } from "react";
import Lenis from "lenis";
import Home from "@/pages/Home";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";
import AiAssistant from "@/components/ui/AiAssistant";

const ThreeBackground = lazy(() => import("@/components/layout/ThreeBackground"));
const UniverseBackground = lazy(() => import("@/components/layout/UniverseBackground"));

function App() {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.45 : 1.45,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: prefersReducedMotion ? 1 : 0.88,
      touchMultiplier: 1.15,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;
    lenis.stop();

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (window.lenis === lenis) delete window.lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (loading) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [loading]);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />
      <CustomCursor />
      <Suspense fallback={null}>
        <ThreeBackground />
        <UniverseBackground />
      </Suspense>
      <Home />
      {!loading && <AiAssistant />}
    </>
  );
}

export default App;
