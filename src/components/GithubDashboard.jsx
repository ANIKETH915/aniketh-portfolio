import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useGithubStats } from "../hooks/useGithubStats";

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
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(90vw,520px)] h-64 bg-[#00D4FF]/[0.05] blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[min(70vw,400px)] h-48 bg-[#7B61FF]/[0.05] blur-[100px] rounded-full -z-10 pointer-events-none" />

      {/* Header — centered */}
      <div className="mb-8 sm:mb-10 text-center max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow !mb-2"
        >
          04 // Consistency
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="section-title"
        >
          Coding Consistency
        </motion.h2>
        <div className="section-divider !mx-auto" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subtitle !mx-auto !max-w-md text-center"
        >
          A live view of how consistently I write and ship code.
        </motion.p>
      </div>

      {/* Loading */}
      {loading && !data && (
        <div className="max-w-4xl mx-auto rounded-[22px] border border-white/[0.08] bg-[#111827]/45 backdrop-blur-xl p-8 sm:p-10 animate-pulse">
          <div className="h-[140px] sm:h-[168px] rounded-xl bg-white/[0.04]" />
          <div className="mt-6 h-4 w-48 mx-auto rounded bg-white/[0.04]" />
        </div>
      )}

      {/* Error */}
      {error && !data && !loading && (
        <div className="max-w-lg mx-auto text-center rounded-[22px] border border-white/[0.08] bg-[#111827]/45 backdrop-blur-xl px-6 py-10">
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

      {/* Heatmap hero */}
      {data && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative rounded-[22px] border border-white/[0.1] bg-[#111827]/55 backdrop-blur-xl p-5 sm:p-7 md:p-8 overflow-hidden"
            style={{
              boxShadow:
                "0 24px 64px -28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-px opacity-70 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)",
              }}
            />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#00D4FF]/[0.06] blur-[80px] rounded-full pointer-events-none" />

            <div className="relative flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#00D4FF]/90">
                Contribution Calendar · {data.contribYear}
              </p>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
                <span>Less</span>
                {[0, 1, 3, 6, 10].map((n) => (
                  <span
                    key={n}
                    className="w-2.5 h-2.5 rounded-[2px]"
                    style={{ background: heatColor(n) }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="relative overflow-x-auto pb-1 -mx-1 px-1">
              <div className="inline-flex gap-[3px] min-w-full justify-center sm:gap-[3.5px]">
                {data.heatWeeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px] sm:gap-[3.5px]">
                    {week.map((day, di) => (
                      <div
                        key={day.count < 0 ? `${wi}-pad-${di}` : day.date}
                        title={
                          day.count < 0
                            ? undefined
                            : `${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`
                        }
                        className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] md:w-[13px] md:h-[13px] rounded-[2px] transition-transform duration-200 hover:scale-125"
                        style={{ background: heatColor(day.count) }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-7 sm:mt-8 text-center space-y-2.5">
            <p className="text-white text-lg sm:text-xl font-display font-semibold tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#7B61FF]">
                {data.totalContrib.toLocaleString()}+
              </span>{" "}
              Contributions This Year
            </p>
            {data.streak > 0 && (
              <p className="text-slate-400 text-sm sm:text-[15px]">
                Current Streak:{" "}
                <span className="text-slate-200 font-medium tabular-nums">{data.streak}</span> Days
              </p>
            )}
            <p className="text-[11px] font-mono text-slate-500 tracking-wide">
              Live data from GitHub
            </p>
          </div>

          {/* Profile CTA */}
          <div className="mt-7 flex justify-center">
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border border-white/[0.1] bg-white/[0.03] text-slate-300 text-[12px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D4FF]/40 hover:text-white hover:shadow-[0_0_28px_-8px_rgba(0,212,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              <FaGithub size={15} className="text-[#00D4FF] transition-transform group-hover:scale-110" />
              View GitHub Profile
              <ExternalLink
                size={12}
                className="opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default GithubDashboard;
