import { useEffect, useRef, useState } from "react";

/**
 * Mount children only when the section nears the viewport (reduces initial work).
 * Triggers loading immediately when the section is within range, using an expanded rootMargin.
 */
const LazySection = ({ children, rootMargin = "600px 0px", minHeight = "1px", className = "", id }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [visible, rootMargin]);

  return (
    <div ref={ref} id={id} className={`runtime-anim ${className}`.trim()} style={{ minHeight: visible ? "0px" : minHeight }}>
      {visible ? children : null}
    </div>
  );
};

export default LazySection;
