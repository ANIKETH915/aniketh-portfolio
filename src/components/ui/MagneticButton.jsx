import { useRef, useCallback } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reusable magnetic hover effect button.
 */
export default function MagneticButton({
  children,
  className,
  onClick,
  type = "button",
  ariaLabel,
  href,
  download,
}) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const enabled =
    !prefersReducedMotion() &&
    typeof window !== "undefined" &&
    window.innerWidth >= 768;

  const handleMouseMove = useCallback((e) => {
    if (!enabled || !ref.current) return;
    if (!rectRef.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
    const { clientX, clientY } = e;
    const { left, top, width, height } = rectRef.current;
    const x = (clientX - (left + width / 2)) * 0.22;
    const y = (clientY - (top + height / 2)) * 0.22;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, [enabled]);

  const handleMouseLeave = useCallback(() => {
    rectRef.current = null;
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0,0,0)";
  }, []);

  const sharedClass = `${className} cursor-pointer transition-transform duration-200 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220]`;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        download={download}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={sharedClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={sharedClass}
    >
      {children}
    </button>
  );
}
