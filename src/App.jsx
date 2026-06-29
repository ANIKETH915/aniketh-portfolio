import { useEffect, useState, lazy, Suspense } from "react";
import Lenis from "lenis";
import Home from "./pages/Home";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";

const ThreeBackground = lazy(() => import("./components/ThreeBackground"));

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll engine
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      prevent: () => loading // Prevent scrolling if loading is active
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    if (loading) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />
      <CustomCursor />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      <Home />
    </>
  );
}

export default App;