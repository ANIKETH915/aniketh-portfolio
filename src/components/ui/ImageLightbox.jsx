import { useEffect, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export function ImageLightbox({ images, initialIndex = 0, isOpen, onClose, title = "" }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const [prevIndex, setPrevIndex] = useState(initialIndex);
  if (initialIndex !== prevIndex) {
    setIndex(initialIndex);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setPrevIndex(initialIndex);
  }

  const dragRef = useRef({ active: false, startX: 0, startY: 0, ox: 0, oy: 0 });
  const touchRef = useRef({ x: 0, y: 0 });
  const stageRef = useRef(null);
  const count = images?.length || 0;

  const handlePrev = useCallback(() => {
    if (!count) return;
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    if (!count) return;
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setIndex((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [isOpen, onClose, handlePrev, handleNext]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isOpen) return undefined;
    const onWheelNative = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.15 : 0.15;
      setZoom((z) => {
        const next = Math.min(4, Math.max(1, z + delta));
        if (next <= 1) setOffset({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener("wheel", onWheelNative, { passive: false });
    return () => el.removeEventListener("wheel", onWheelNative);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !count) return undefined;
    const targets = [
      images[index],
      images[(index + 1) % count],
      images[(index - 1 + count) % count],
    ].filter(Boolean);
    targets.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
    return undefined;
  }, [isOpen, images, index, count]);

  if (!isOpen || !count || typeof document === "undefined") return null;

  const activeImage = images[index];
  if (!activeImage) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10050] flex flex-col bg-[#020617]/96 backdrop-blur-2xl select-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} image viewer` : "Image viewer"}
    >
      <div
        className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#020617]/60 backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold font-display truncate">{title}</p>
          {count > 1 && (
            <p className="text-[11px] font-mono text-slate-400 mt-0.5">
              {index + 1} / {count}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setZoom((z) => Math.max(1, z - 0.35));
              if (zoom <= 1.35) setOffset({ x: 0, y: 0 });
            }}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(4, z + 0.35))}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Close viewer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden px-3 sm:px-10"
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={() => {
          if (zoom > 1) {
            setZoom(1);
            setOffset({ x: 0, y: 0 });
          } else {
            setZoom(2);
          }
        }}
        onTouchStart={(e) => {
          if (e.touches.length === 1) {
            touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }
        }}
        onTouchEnd={(e) => {
          if (zoom > 1) return;
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          if (Math.abs(dx) < 50) return;
          if (dx > 0) handlePrev();
          else handleNext();
        }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startY: e.clientY,
            ox: offset.x,
            oy: offset.y,
          };
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          setOffset({
            x: dragRef.current.ox + (e.clientX - dragRef.current.startX),
            y: dragRef.current.oy + (e.clientY - dragRef.current.startY),
          });
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        style={{ cursor: zoom > 1 ? "grab" : "zoom-in" }}
      >
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full border border-white/15 bg-[#020617]/70 text-white/90 hover:scale-105 transition cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full border border-white/15 bg-[#020617]/70 text-white/90 hover:scale-105 transition cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <motion.div
          key={activeImage}
          style={{ x: offset.x, y: offset.y, scale: zoom }}
          className="relative max-h-[min(82vh,100%)] max-w-full flex items-center justify-center select-none will-change-transform"
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          <img
            src={activeImage}
            alt={title ? `${title} — image ${index + 1}` : `Image ${index + 1}`}
            className="max-h-[min(82vh,100%)] max-w-[min(100%,1200px)] w-auto h-auto object-contain object-center rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.9)] border border-white/10 pointer-events-none select-none bg-[#0B1220]/40"
            draggable={false}
            decoding="async"
          />
        </motion.div>
      </div>
    </motion.div>,
    document.body
  );
}
