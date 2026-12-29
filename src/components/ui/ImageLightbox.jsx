import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import "./lightbox.css";

const clampZoom = (z) => Math.min(4, Math.max(1, z));

function Dialog({ images, captions, initialIndex, onClose, onIndex, title }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const stage = useRef(null);
  const dialog = useRef(null);
  const count = images.length;

  useDialogA11y({ isOpen: true, onClose, dialogRef: dialog });

  const move = useCallback(
    (d) => {
      if (count < 2) return;
      setZoom(1);
      const next = (index + d + count) % count;
      setIndex(next);
      onIndex?.(next);
    },
    [count, index, onIndex]
  );

  useEffect(() => {
    document.documentElement.classList.add("lightbox-open");
    return () => document.documentElement.classList.remove("lightbox-open");
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  /* Wheel zoom needs a non-passive listener. */
  useEffect(() => {
    const el = stage.current;
    const onWheel = (e) => {
      e.preventDefault();
      setZoom((z) => clampZoom(z + (e.deltaY > 0 ? -0.2 : 0.2)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (count < 2) return;
    [1, -1].forEach((d) => {
      const img = new Image();
      img.decoding = "async";
      img.src = images[(index + d + count) % count];
    });
  }, [images, index, count]);

  const caption = captions[index] || title;

  return createPortal(
    <div ref={dialog} className="lb" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
      <div className="lb-bar">
        <p aria-live="polite">{caption}</p>
        <button type="button" className="icon-btn" onClick={() => setZoom((z) => clampZoom(z - 0.5))} disabled={zoom <= 1} aria-label="Zoom out">
          <ZoomOut size={20} aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={() => setZoom((z) => clampZoom(z + 0.5))} disabled={zoom >= 4} aria-label="Zoom in">
          <ZoomIn size={20} aria-hidden="true" />
        </button>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div ref={stage} className={`lb-stage ${zoom > 1 ? "zoomed" : ""}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={images[index]} src={images[index]} alt={caption} style={{ "--z": zoom }} draggable={false} />
      </div>
      {count > 1 && (
        <div className="lb-foot">
          <button type="button" className="icon-btn" onClick={() => move(-1)} aria-label="Previous image">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <span>
            {index + 1} of {count}
          </span>
          <button type="button" className="icon-btn" onClick={() => move(1)} aria-label="Next image">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>,
    document.body
  );
}

export function ImageLightbox({ images = [], captions = [], initialIndex = 0, isOpen, onClose, onIndex, title = "Image" }) {
  if (!isOpen || !images.length || typeof document === "undefined") return null;
  return <Dialog images={images} captions={captions} initialIndex={initialIndex} onClose={onClose} onIndex={onIndex} title={title} />;
}
