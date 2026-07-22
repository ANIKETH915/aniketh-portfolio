import { useState, useEffect, useRef } from "react";

const BOOT_LOGS = [
  "SYSTEM STATUS: BOOTING CORE INSTANCE...",
  "LOADING VIRTUAL ARCHITECTURE ENGINE...",
  "ALLOCATING WEBGL BUFFER MEMORY [OK]",
  "COMPILING GRAPHICS SHADER PIPELINES...",
  "MOUNTING CORE MODULE: THREEJS_PARTICLES.JS",
  "ESTABLISHING REVOLVING ORBITAL PATHS [OK]",
  "SYNCHRONIZING INTERACTIVE HUD ELEMENTS...",
  "DECRYPTION KEY LOADED: ANIKETH M SHRINGESHWAR",
  "IMPORTING PROJECT DIRECTORY: FLAGSHIP_BUILDS",
  "SYSTEM OVERRIDE COMPLETE. ALL PORTALS ENGAGED.",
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
  const [visible, setVisible] = useState(!skip);
  const [percent, setPercent] = useState(0);
  const [logCount, setLogCount] = useState(1);
  const completedRef = useRef(false);
  const barRef = useRef(null);
  const lastUi = useRef(0);

  useEffect(() => {
    if (skip) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
      return;
    }

    document.body.style.overflow = "hidden";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = prefersReducedMotion ? 240 : 560;
    const start = performance.now();
    let raf = 0;

    const finish = () => {
      try {
        sessionStorage.setItem(VISIT_KEY, "1");
      } catch {
        /* ignore */
      }
      setPercent(100);
      setLogCount(BOOT_LOGS.length);
      if (barRef.current) barRef.current.style.width = "100%";

      window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
        window.setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete();
          }
        }, prefersReducedMotion ? 60 : 160);
      }, prefersReducedMotion ? 30 : 80);
    };

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.floor(eased * 100);
      if (barRef.current) barRef.current.style.width = `${next}%`;

      // Throttle React updates to cut main-thread work
      if (now - lastUi.current > 50 || t >= 1) {
        lastUi.current = now;
        setPercent(next);
        setLogCount(Math.min(BOOT_LOGS.length, 1 + Math.floor(eased * BOOT_LOGS.length)));
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      finish();
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [onComplete, skip]);

  if (skip || !visible) return null;

  return (
    <div className="fixed inset-0 bg-[#020208] z-[99999] flex flex-col justify-between p-6 md:p-12 font-mono select-none">
      <div className="flex justify-between items-center text-[10px] md:text-xs text-cyan-500/60 uppercase tracking-widest border-b border-white/5 pb-4">
        <div>AnikethOS_v1.0.6</div>
        <div className="hidden sm:block">SHL_CONNECT [IP: 192.168.1.100]</div>
        <div>STATUS: BOOTING</div>
      </div>

      <div className="flex flex-col items-center justify-center my-auto">
        <div className="text-8xl sm:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 tracking-tighter">
          {percent}%
        </div>

        <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden mt-6 relative border border-white/10">
          <div
            ref={barRef}
            className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-purple-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            style={{ width: "0%" }}
          />
        </div>

        <div className="text-cyan-400 text-xs mt-4 uppercase tracking-[0.2em]">
          System Boot in Progress
        </div>
      </div>

      <div className="h-40 md:h-48 border border-white/10 bg-slate-950/80 rounded-lg p-4 text-left overflow-hidden text-xs text-slate-300 md:text-sm shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]">
        <div className="text-cyan-500 mb-1 flex items-center gap-1">
          <span>●</span>
          <span>aniketh@core-terminal:~$ init_boot --verbose</span>
        </div>
        {BOOT_LOGS.slice(0, logCount).map((log, index) => (
          <div key={index} className="mb-1 text-slate-400 flex gap-2 items-start">
            <span className="text-emerald-500 select-none">[SYS]</span>
            <span>{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Preloader;
