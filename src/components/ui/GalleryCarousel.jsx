import { useState, useEffect, useRef, memo, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Premium product-screenshot carousel.
 * Fixed frame height → no layout jump. object-contain → full image visible.
 */
export const GalleryCarousel = memo(function GalleryCarousel({
  images,
  title,
  accent,
  onOpen,
  keyboard = true,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const touchRef = useRef({ x: 0 });
  const reduceMotion = useReducedMotion();
  const count = images?.length || 0;
  const safeIndex = count ? Math.min(index, count - 1) : 0;
  const currentSrc = count ? images[safeIndex] : null;

  const goTo = useCallback(
    (next, dir = 0) => {
      if (!count) return;
      setDirection(dir);
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const prev = useCallback(() => goTo(safeIndex - 1, -1), [goTo, safeIndex]);
  const next = useCallback(() => goTo(safeIndex + 1, 1), [goTo, safeIndex]);

  /* Keyboard */
  useEffect(() => {
    if (!keyboard || !count) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(safeIndex - 1, -1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(safeIndex + 1, 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, keyboard, goTo, safeIndex]);

  /* Preload current + adjacent for buttery browsing */
  useEffect(() => {
    if (!count || !images?.length) return undefined;
    const targets = [
      images[safeIndex],
      images[(safeIndex + 1) % count],
      images[(safeIndex - 1 + count) % count],
    ].filter(Boolean);

    const loaders = targets.map((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      return img;
    });

    return () => {
      loaders.forEach((img) => {
        img.src = "";
      });
    };
  }, [images, safeIndex, count]);

  if (!count || !currentSrc) return null;

  const slideTransition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.38, ease: [0.22, 1, 0.36, 1] };

  const variants = {
    enter: (dir) =>
      reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 28 : dir < 0 ? -28 : 0 },
    center: { opacity: 1, x: 0 },
    exit: (dir) =>
      reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? -20 : dir < 0 ? 20 : 0 },
  };

  return (
    <div className="relative w-full max-w-[920px] mx-auto">
      <div className="flex items-center justify-between mb-4 px-0.5">
        <p className="text-[11px] font-mono text-slate-400 tabular-nums tracking-wide">
          <span className="text-white/90">{safeIndex + 1}</span>
          <span className="text-slate-600 mx-1.5">/</span>
          {count}
        </p>
      </div>

      <div
        className="relative overflow-hidden rounded-[18px] border border-white/[0.12] group/gal"
        style={{ boxShadow: `0 24px 56px -28px ${accent}55, 0 0 0 1px rgba(255,255,255,0.04) inset` }}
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
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.08] bg-[#0B1220]/85 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/90" />
          <span className="ml-2 text-[9px] font-mono text-slate-500 truncate">{title}</span>
        </div>

        {/* Left/Right Overlay Arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-4 top-[calc(50%+16px)] -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B1220]/75 text-slate-300 hover:text-white hover:bg-[#0B1220]/90 hover:scale-105 transition-all duration-200 backdrop-blur-md opacity-0 group-hover/gal:opacity-100 shadow-lg cursor-pointer"
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-4 top-[calc(50%+16px)] -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B1220]/75 text-slate-300 hover:text-white hover:bg-[#0B1220]/90 hover:scale-105 transition-all duration-200 backdrop-blur-md opacity-0 group-hover/gal:opacity-100 shadow-lg cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/*
          Fixed 16/10 showcase frame — consistent height, no jump.
          Screenshots use object-contain + center so the ENTIRE image is visible.
        */}
        <div className="relative w-full aspect-[16/10] cs-showcase-frame overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.button
              key={currentSrc}
              type="button"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              onClick={() => onOpen?.(safeIndex)}
              className="absolute inset-0 flex items-center justify-center cursor-zoom-in p-2 sm:p-3 md:p-4"
              aria-label="Open fullscreen"
            >
              <img
                src={currentSrc}
                alt={`${title} screenshot ${safeIndex + 1}`}
                className="max-w-full max-h-full w-auto h-auto object-contain object-center select-none rounded-md shadow-[0_12px_40px_-16px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-out group-hover/gal:scale-[1.015]"
                draggable={false}
                decoding="async"
                loading="eager"
              />
              <span className="pointer-events-none absolute bottom-3 right-3 text-[9px] font-mono px-2.5 py-1 rounded-md border border-white/15 bg-[#0B1220]/80 text-slate-300 opacity-0 group-hover/gal:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                Zoom
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-2 sm:gap-2.5 mt-4 overflow-x-auto pb-0.5 scrollbar-none">
          {images.map((thumb, i) => {
            const active = i === safeIndex;
            return (
              <button
                key={`gal-thumb-${i}`}
                type="button"
                onClick={() => goTo(i, i > safeIndex ? 1 : -1)}
                className="relative shrink-0 rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer cs-showcase-frame"
                style={{
                  width: 60,
                  height: 40,
                  borderColor: active ? accent : "rgba(255,255,255,0.12)",
                  boxShadow: active ? `0 0 16px ${accent}35` : undefined,
                  opacity: active ? 1 : 0.45,
                  transform: active ? "scale(1.06)" : "scale(1)",
                }}
                aria-label={`Screenshot ${i + 1}`}
                aria-current={active ? "true" : undefined}
              >
                <img
                  src={thumb}
                  alt=""
                  className="w-full h-full object-contain object-center p-0.5"
                  loading={Math.abs(i - safeIndex) <= 2 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});
