import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useGithubStats } from "@/hooks/useGithubStats";

const heatColor = (count) => {
  if (count < 0) return "transparent";
  if (!count) return "rgba(255,255,255,0.045)";
  if (count === 1) return "rgba(0,212,255,0.2)";
  if (count <= 3) return "rgba(0,212,255,0.38)";
  if (count <= 6) return "rgba(123,97,255,0.5)";
  return "rgba(0,212,255,0.82)";
};

const GithubDashboard = () => {
  const sectionRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const { data, loading, error } = useGithubStats({ enabled });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnabled(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="github"
      ref={sectionRef}
      className="scroll-mt-36 px-6 max-w-7xl mx-auto relative overflow-x-hidden pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Soft supporting backdrop — low intensity for readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div
          className="absolute left-1/2 top-28 sm:top-32 h-56 w-[min(90%,640px)] -translate-x-1/2 rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,212,255,0.12), rgba(123,97,255,0.06), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-40 sm:top-44 mx-auto h-40 max-w-3xl opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,212,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,212,255,0.9) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          }}
        />
        <svg className="absolute left-1/2 top-36 sm:top-40 h-36 w-[min(80%,520px)] -translate-x-1/2 opacity-[0.08]" viewBox="0 0 100 40" preserveAspectRatio="none">
          <line x1="10" y1="12" x2="35" y2="22" stroke="#00D4FF" strokeWidth="0.4" />
          <line x1="35" y1="22" x2="55" y2="10" stroke="#7B61FF" strokeWidth="0.4" />
          <line x1="55" y1="10" x2="78" y2="24" stroke="#00D4FF" strokeWidth="0.4" />
          <line x1="35" y1="22" x2="62" y2="32" stroke="#7B61FF" strokeWidth="0.35" />
          <circle cx="10" cy="12" r="0.8" fill="#00D4FF" />
          <circle cx="35" cy="22" r="0.9" fill="#7B61FF" />
          <circle cx="55" cy="10" r="0.8" fill="#00D4FF" />
          <circle cx="78" cy="24" r="0.8" fill="#7B61FF" />
          <circle cx="62" cy="32" r="0.7" fill="#00D4FF" />
        </svg>
      </div>

      {/* Header */}
      <div className="mb-10 sm:mb-12 lg:mb-14 text-center max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow !mb-3"
        >
          04 // Consistency
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.04 }}
          className="section-title text-[1.85rem] sm:text-[2.35rem] tracking-tight"
        >
          Coding Consistency
        </motion.h2>
        <div className="section-divider !mx-auto !mt-3.5 !mb-4" />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="text-slate-500 text-[13px] sm:text-sm leading-relaxed max-w-sm mx-auto"
        >
          A live view of how consistently I write and ship code.
        </motion.p>
      </div>

      {loading && !data && (
        <div className="max-w-3xl mx-auto rounded-[24px] border border-white/[0.09] bg-[#111827]/5 p-6 sm:p-7 animate-pulse">
          <div className="h-[120px] sm:h-[132px] rounded-xl bg-white/[0.04]" />
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-white/[0.04]" />
            ))}
          </div>
        </div>
      )}

      {error && !data && !loading && (
        <div className="max-w-md mx-auto text-center rounded-[24px] border border-white/[0.09] bg-[#111827]/5 px-6 py-9">
          <p className="text-slate-400 text-sm mb-4">Could not load the contribution calendar.</p>
          <a
            href="https://github.com/ANIKETH915"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#00D4FF] text-sm font-mono hover:underline"
          >
            <FaGithub size={14} />
            View GitHub Profile →
          </a>
        </div>
      )}

      {data && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          {/* Contribution calendar card */}
          <div
            className="relative rounded-[24px] border border-white/[0.1] bg-[#0B1220]/55 p-4 sm:p-5 md:p-6 overflow-hidden"
            style={{
              boxShadow:
                "0 20px 48px -28px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.03) inset",
            }}
          >
            {/* Gradient border wash */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70"
              style={{
                padding: 1,
                background:
                  "linear-gradient(135deg, rgba(0,212,255,0.35), transparent 42%, rgba(123,97,255,0.28))",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
            <div
              className="pointer-events-none absolute top-0 inset-x-8 h-px opacity-80"
              style={{
                background: "linear-gradient(90deg, transparent, #00D4FF88, #7B61FF88, transparent)",
              }}
            />
            <div
              className="pointer-events-none absolute -top-16 left-1/2 h-40 w-56 -translate-x-1/2 rounded-full opacity-50"
              style={{
                background: "radial-gradient(circle, rgba(0,212,255,0.1), transparent 70%)",
              }}
            />

            <div className="relative flex flex-wrap items-center justify-between gap-2.5 mb-4">
              <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-[#00D4FF]/90">
                Contribution Calendar · Last 12 Months
              </p>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                <span>Less</span>
                {[0, 1, 3, 6, 10].map((n) => (
                  <span
                    key={n}
                    className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px]"
                    style={{ background: heatColor(n) }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            {/* Rolling 12-month heatmap — fits container, no horizontal scroll */}
            <div className="relative w-full overflow-hidden">
              <div className="flex w-full justify-center gap-[1.5px] sm:gap-[2px] md:gap-[2.5px]">
                {data.heatWeeks.map((week, wi) => (
                  <div
                    key={wi}
                    className="flex min-w-0 flex-1 flex-col gap-[1.5px] sm:gap-[2px] md:gap-[2.5px]"
                  >
                    {week.map((day, di) => (
                      <div
                        key={day.count < 0 ? `${wi}-pad-${di}` : day.date}
                        title={
                          day.count < 0
                            ? undefined
                            : `${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`
                        }
                        className="aspect-square w-full max-w-full rounded-[1.5px] sm:rounded-[2px] transition-transform duration-150 hover:scale-110 hover:z-[1]"
                        style={{ background: heatColor(day.count) }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compact stats row — existing values only */}
          <div className="mt-7 sm:mt-8 lg:mt-9 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="rounded-2xl border border-white/[0.09] bg-[#111827]/45 px-3 py-3.5 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/16">
              <p className="text-lg sm:text-xl font-black font-display tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B61FF]">
                {data.totalContrib.toLocaleString()}+
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                Contributions
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#111827]/45 px-3 py-3.5 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/16">
              <p className="text-lg sm:text-xl font-black font-display tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B61FF]">
                {data.streak}
                <span className="text-sm font-semibold text-slate-400 ml-1">
                  {data.streak === 1 ? "Day" : "Days"}
                </span>
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                Current Streak
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#111827]/45 px-3 py-3.5 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/16">
              <p className="text-lg sm:text-xl font-black font-display tabular-nums text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B61FF]">
                {data.contribYear}
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                Activity
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#111827]/45 px-3 py-3.5 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/16">
              <p className="text-lg sm:text-xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B61FF]">
                GitHub
              </p>
              <p className="mt-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                Live Data
              </p>
            </div>
          </div>

          {/* Profile CTA */}
          <div className="mt-8 sm:mt-9 lg:mt-10 flex justify-center pb-2">
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group gh-profile-btn inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl border border-white/[0.12] bg-white/[0.04] text-slate-200 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] transition-[transform,border-color,background-color,color] duration-250 hover:-translate-y-0.5 hover:border-[#00D4FF]/45 hover:text-white hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              <FaGithub
                size={16}
                className="text-[#00D4FF] transition-transform duration-250 group-hover:scale-110 group-hover:rotate-[-6deg]"
              />
              View GitHub Profile
              <ExternalLink
                size={13}
                className="opacity-55 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-90"
              />
            </a>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default GithubDashboard;
