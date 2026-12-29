import { startTransition, Suspense, useEffect, useRef, useState } from "react";
import { whenIdle } from "@/lib/idle";
import { MOUNT_EVENT } from "@/lib/navigate";

/**
 * Mounts a below-the-fold section while the browser is idle, so nothing is left
 * to build during a scroll. A fast scroll or a jump mounts it earlier. The
 * placeholder keeps its height; the shared background shows through it.
 */
const LazySection = ({ id, load, mood, join, children, heights: [phone, tablet, desktop], rootMargin = "900px 0px" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (visible) return undefined;
    let gone = false;
    whenIdle(() => !gone && load().then(() => gone || startTransition(() => setVisible(true))));
    const show = () => setVisible(true);
    window.addEventListener(MOUNT_EVENT, show);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && show(), { rootMargin });
    io.observe(ref.current);
    return () => {
      gone = true;
      window.removeEventListener(MOUNT_EVENT, show);
      io.disconnect();
    };
  }, [visible, load, rootMargin]);

  const hold = <div className="hold" style={{ "--h1": `${phone}px`, "--h2": `${tablet}px`, "--h3": `${desktop}px` }} />;

  return (
    <div ref={ref} id={id} className={`anchor ${join}`} data-mood={mood}>
      {visible ? <Suspense fallback={hold}>{children}</Suspense> : hold}
    </div>
  );
};

export default LazySection;
