import { useEffect, useRef } from "react";

/** Adds `is-in` once when the element enters, and keeps `is-off` in sync so CSS can pause ambient motion. */
export function useInView({ margin = "-12% 0px" } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const enter = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("is-in");
        enter.disconnect();
      },
      { rootMargin: margin }
    );
    const presence = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    enter.observe(el);
    presence.observe(el);
    return () => {
      enter.disconnect();
      presence.disconnect();
    };
  }, [margin]);

  return ref;
}
