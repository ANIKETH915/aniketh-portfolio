import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  { percent: 0, text: "SYSTEM STATUS: BOOTING CORE INSTANCE..." },
  { percent: 8, text: "LOADING VIRTUAL ARCHITECTURE ENGINE..." },
  { percent: 15, text: "ALLOCATING WEBGL BUFFER MEMORY [OK]" },
  { percent: 23, text: "COMPILING GRAPHICS SHADER PIPELINES..." },
  { percent: 32, text: "MOUNTING CORE MODULE: THREEJS_PARTICLES.JS" },
  { percent: 42, text: "ESTABLISHING REVOLVING ORBITAL PATHS [OK]" },
  { percent: 50, text: "SYNCHRONIZING INTERACTIVE HUD ELEMENTS..." },
  { percent: 58, text: "DECRYPTION KEY LOADED: ANIKETH M SHRINGESHWAR" },
  { percent: 66, text: "IMPORTING PROJECT DIRECTORY: FLAGSHIP_BUILDS" },
  { percent: 75, text: "CONNECTING DATABASE: MYSQL_LOCAL_TUNNEL [OK]" },
  { percent: 83, text: "COMPILING BENTO GRID JOURNEY TIMELINE..." },
  { percent: 92, text: "INJECTING CERTIFICATE MATRIX DATA..." },
  { percent: 98, text: "VERIFYING COMPILED DESIGN TOKENS..." },
  { percent: 100, text: "SYSTEM OVERRIDE COMPLETE. ALL PORTALS ENGAGED." }
];

const VISIT_KEY = "aniketh-preloader-seen";

const Preloader = ({ onComplete }) => {
  const [skip] = useState(() => {
    try {
      if (typeof navigator !== "undefined" && navigator.webdriver) return true;
      return sessionStorage.getItem(VISIT_KEY) === "1";
    } catch {
      return false;
    }
  });

  const [percent, setPercent] = useState(0);
  const [logs, setLogs] = useState([]);
  const [isDone, setIsDone] = useState(skip);
  const terminalRef = useRef(null);

  useEffect(() => {
    if (skip) {
      onComplete();
      return;
    }

    document.body.style.overflow = "hidden";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const tickMs = prefersReducedMotion ? 16 : 70;
    const exitDelay = prefersReducedMotion ? 120 : 650;
    const completeDelay = prefersReducedMotion ? 200 : 850;

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          try {
            sessionStorage.setItem(VISIT_KEY, "1");
          } catch {
            /* ignore */
          }
          setTimeout(() => {
            setIsDone(true);
            document.body.style.overflow = "";
            setTimeout(onComplete, completeDelay);
          }, exitDelay);
          return 100;
        }

        const increment = prefersReducedMotion
          ? 25
          : Math.floor(Math.random() * 6) + 3;
        const next = Math.min(prev + increment, 100);

        const matchingLogs = BOOT_LOGS.filter(
          (log) => log.percent > prev && log.percent <= next
        );
        if (matchingLogs.length > 0) {
          setLogs((current) => [...current, ...matchingLogs.map((l) => l.text)]);
        }

        return next;
      });
    }, tickMs);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete, skip]);

  // Scroll to bottom of terminal when logs update
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  if (skip) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-[#020208] z-[99999] flex flex-col justify-between p-6 md:p-12 font-mono select-none"
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Top Bar */}
          <div className="flex justify-between items-center text-[10px] md:text-xs text-cyan-500/60 uppercase tracking-widest border-b border-white/5 pb-4">
            <div>AnikethOS_v1.0.6</div>
            <div className="hidden sm:block">SHL_CONNECT [IP: 192.168.1.100]</div>
            <div>STATUS: BOOTING</div>
          </div>

          {/* Central Percent Visualizer */}
          <div className="flex flex-col items-center justify-center my-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-8xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 tracking-tighter"
            >
              {percent}%
            </motion.div>
            
            {/* Progress Bar Container */}
            <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden mt-6 relative border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                style={{ width: `${percent}%` }}
              />
            </div>
            
            <div className="text-cyan-400 text-xs mt-4 uppercase tracking-[0.2em] animate-pulse">
              System Boot in Progress
            </div>
          </div>

          {/* Bottom Diagnostics Terminal */}
          <div
            ref={terminalRef}
            className="h-40 md:h-48 border border-white/10 bg-slate-950/80 rounded-lg p-4 text-left overflow-y-auto text-xs text-slate-300 md:text-sm shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]"
          >
            <div className="text-cyan-500 mb-1 flex items-center gap-1">
              <span className="animate-pulse">●</span>
              <span>aniketh@core-terminal:~$ init_boot --verbose</span>
            </div>
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.12 }}
                className="mb-1 text-slate-400 flex gap-2 items-start"
              >
                <span className="text-emerald-500 select-none">[SYS]</span>
                <span>{log}</span>
              </motion.div>
            ))}
            {percent < 100 && (
              <span className="inline-block w-2.5 h-4 bg-cyan-400 animate-pulse ml-1 align-middle" />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
