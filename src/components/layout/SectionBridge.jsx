/**
 * Decorative blend between sections — fog + energy trail only.
 * Does not affect layout, typography, or content.
 */
const SectionBridge = () => (
  <div
    className="relative h-10 sm:h-12 md:h-14 pointer-events-none select-none overflow-hidden -my-1"
    aria-hidden="true"
  >
    <div
      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px opacity-40"
      style={{
        background:
          "linear-gradient(90deg, transparent 5%, rgba(0,212,255,0.35) 30%, rgba(123,97,255,0.4) 50%, rgba(0,212,255,0.3) 70%, transparent 95%)",
      }}
    />
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(70vw,520px)] h-16 rounded-full opacity-50 universe-fog-drift"
      style={{
        background:
          "radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, rgba(123,97,255,0.06) 45%, transparent 70%)",
        filter: "blur(28px)",
        "--fog-dur": "36s",
        "--fog-delay": "0s",
      }}
    />
    <div
      className="absolute top-[42%] left-0 h-[2px] w-[35%] universe-ribbon-flow opacity-50"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(0,212,255,0.45), rgba(123,97,255,0.35), transparent)",
        filter: "blur(1px)",
        "--ribbon-dur": "28s",
        "--ribbon-delay": "-4s",
      }}
    />
    <span
      className="absolute top-[38%] h-1 w-1 rounded-full universe-stream-particle-0"
      style={{
        background: "rgba(0,212,255,0.6)",
        boxShadow: "0 0 6px rgba(0,212,255,0.5)",
        "--stream-dur": "22s",
        "--stream-delay": "-2s",
      }}
    />
    <span
      className="absolute top-[52%] h-1 w-1 rounded-full universe-stream-particle-1"
      style={{
        background: "rgba(123,97,255,0.55)",
        boxShadow: "0 0 6px rgba(123,97,255,0.45)",
        "--stream-dur": "26s",
        "--stream-delay": "-8s",
      }}
    />
  </div>
);

export default SectionBridge;
