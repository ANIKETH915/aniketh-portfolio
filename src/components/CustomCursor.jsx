import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMousePosition } from "../hooks/useMousePosition";

const CustomCursor = () => {
  const { x, y, hoverType } = useMousePosition();
  const [isMobile, setIsMobile] = useState(true);

  // Smooth springs for the outer ring
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect mobile/touch devices
    const checkDevice = () => {
      const mobile = 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    return () => {
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  useEffect(() => {
    if (!isMobile) {
      document.body.classList.add("custom-cursor-active");
    } else {
      document.body.classList.remove("custom-cursor-active");
    }
  }, [isMobile]);

  useEffect(() => {
    cursorX.set(x);
    cursorY.set(y);
  }, [x, y, cursorX, cursorY]);

  if (isMobile) return null;

  // Variants for cursor style based on hoverType
  const ringVariants = {
    default: {
      width: 40,
      height: 40,
      borderColor: "rgba(0, 242, 254, 0.45)",
      backgroundColor: "transparent",
      borderRadius: "50%",
      rotate: 0,
    },
    pointer: {
      width: 55,
      height: 55,
      borderColor: "rgba(168, 85, 247, 0.8)",
      backgroundColor: "rgba(168, 85, 247, 0.08)",
      borderRadius: "50%",
      rotate: 0,
    },
    text: {
      width: 8,
      height: 35,
      borderColor: "rgba(0, 242, 254, 0.85)",
      backgroundColor: "rgba(0, 242, 254, 0.15)",
      borderRadius: "4px",
      rotate: 0,
    },
    arcade: {
      width: 45,
      height: 45,
      borderColor: "rgba(245, 158, 11, 0.9)",
      backgroundColor: "rgba(245, 158, 11, 0.12)",
      borderRadius: "4px",
      rotate: 45,
    }
  };

  return (
    <>
      {/* Outer elastic ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] border-2 -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={hoverType}
        variants={ringVariants}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-cyan-400 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          x: x,
          y: y,
        }}
        animate={{
          scale: hoverType === "pointer" ? 1.4 : hoverType === "arcade" ? 0.7 : hoverType === "text" ? 0.5 : 1,
          backgroundColor: hoverType === "pointer" ? "#c084fc" : hoverType === "arcade" ? "#fbbf24" : "#22d3ee"
        }}
        transition={{ type: "tween", duration: 0.1 }}
      />
    </>
  );
};

export default CustomCursor;
