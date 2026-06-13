import { useEffect, useState } from "react";
import Lenis from "lenis";
import Home from "./pages/Home";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ThreeBackground from "./components/ThreeBackground";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll engine
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      prevent: (e) => loading // Prevent scrolling if loading is active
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
      <ThreeBackground />
      <Home />
    </>
  );
}

export default App;