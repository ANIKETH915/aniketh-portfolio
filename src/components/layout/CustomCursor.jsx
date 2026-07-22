import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

const CustomCursor = () => {
  const { hoverType } = useMousePosition();
  const [enabled, setEnabled] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (enabled) {
      document.body.classList.add("custom-cursor-active");
    } else {
      document.body.classList.remove("custom-cursor-active");
    }
    return () => document.body.classList.remove("custom-cursor-active");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const ringVariants = {
    default: {
      width: 40,
      height: 40,
      borderColor: "rgba(0, 212, 255, 0.45)",
      backgroundColor: "transparent",
      borderRadius: "50%",
      rotate: 0,
    },
    pointer: {
      width: 55,
      height: 55,
      borderColor: "rgba(123, 97, 255, 0.8)",
      backgroundColor: "rgba(123, 97, 255, 0.08)",
      borderRadius: "50%",
      rotate: 0,
    },
    text: {
      width: 8,
      height: 35,
      borderColor: "rgba(0, 212, 255, 0.85)",
      backgroundColor: "rgba(0, 212, 255, 0.15)",
      borderRadius: "4px",
      rotate: 0,
    },
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10050] border-2 -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ x: cursorXSpring, y: cursorYSpring }}
        animate={hoverType}
        variants={ringVariants}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        aria-hidden="true"
      />
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#00D4FF] rounded-full pointer-events-none z-[10050] -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: hoverType === "pointer" ? 1.4 : hoverType === "text" ? 0.5 : 1,
          backgroundColor: hoverType === "pointer" ? "#7B61FF" : "#00D4FF",
        }}
        transition={{ type: "tween", duration: 0.1 }}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
