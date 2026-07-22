import { useState, useEffect, useRef, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const GalleryCarousel = memo(function GalleryCarousel({
  images,
  title,
  accent,
  onOpen,
  keyboard = true,
}) {
  const [index, setIndex] = useState(0);
  const touchRef = useRef({ x: 0 });
  const count = images?.length || 0;

  useEffect(() => {
    setIndex((i) => (count ? Math.min(i, count - 1) : 0));
  }, [count]);

  const prev = () => {
    if (!count) return;
    setIndex((i) => (i - 1 + count) % count);
  };
  const next = () => {
    if (!count) return;
    setIndex((i) => (i + 1) % count);
  };

  useEffect(() => {
    if (!keyboard || !count) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => (i - 1 + count) % count);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndex((i) => (i + 1) % count);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, keyboard]);

  if (!count) return null;

  const safeIndex = Math.min(index, count - 1);
  const currentSrc = images[safeIndex];

  return (
    <div className="relative w-full max-w-[720px] mx-auto px-0 sm:px-1">
      <div className="flex items-center justify-between mb-3 px-1">
        <p className="text-[11px] font-mono text-slate-400 tabular-nums">
          {safeIndex + 1} <span className="text-slate-600">/</span> {count}
        </p>
        {count > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              className="p-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25 transition cursor-pointer"
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              className="p-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25 transition cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      <div
        className="relative overflow-hidden rounded-[16px] border border-white/[0.12] bg-[#0B1220]/7 group/gal"
        style={{ boxShadow: `0 20px 44px -24px ${accent}66` }}
        onTouchStart={(e) => {
          touchRef.current.x = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          if (Math.abs(dx) < 40) return;
          if (dx > 0) prev();
          else next();
        }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/[0.08] bg-white/[0.03]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/90" />
          <span className="ml-1.5 text-[9px] font-mono text-slate-500 truncate">{title}</span>
        </div>

        {/*
          Stable frame: content-driven height from an in-flow sizer, with a
          soft max so ultra-tall shots never blow open the case study.
          Animated slides stay absolute so enter/exit never stack height.
        */}
        <div className="relative w-full overflow-hidden bg-[#0B1220]">
          <img
            src={currentSrc}
            alt=""
            aria-hidden
            className="w-full h-auto max-h-[min(52vh,420px)] block invisible pointer-events-none select-none object-contain object-top mx-auto"
            draggable={false}
          />

          <AnimatePresence initial={false} mode="sync">
            <motion.button
              key={currentSrc}
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onOpen?.(safeIndex)}
              className="absolute inset-0 block w-full h-full cursor-zoom-in overflow-hidden"
              aria-label="Open fullscreen"
            >
              <img
                src={currentSrc}
                alt={`${title} screenshot ${safeIndex + 1}`}
                className="w-full h-full object-contain object-top transition-transform duration-500 ease-out group-hover/gal:scale-[1.02]"
                draggable={false}
              />
              <span className="absolute bottom-2.5 right-2.5 text-[9px] font-mono px-2 py-1 rounded-md border border-white/15 bg-[#0B1220]/75 text-slate-300 opacity-0 group-hover/gal:opacity-100 transition-opacity">
                Zoom
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-2 mt-3.5 overflow-x-auto pb-1 scrollbar-none">
          {images.slice(0, 8).map((thumb, i) => (
            <button
              key={`gal-thumb-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              className="relative shrink-0 rounded-lg overflow-hidden border transition-all duration-250 cursor-pointer"
              style={{
                width: 56,
                height: 38,
                borderColor: i === safeIndex ? accent : "rgba(255,255,255,0.12)",
                boxShadow: i === safeIndex ? `0 0 14px ${accent}40` : undefined,
                opacity: i === safeIndex ? 1 : 0.5,
                transform: i === safeIndex ? "scale(1.05)" : "scale(1)",
              }}
              aria-label={`Screenshot ${i + 1}`}
              aria-current={i === safeIndex ? "true" : undefined}
            >
              <img
                src={thumb}
                alt=""
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
