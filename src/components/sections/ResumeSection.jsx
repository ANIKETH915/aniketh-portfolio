import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";

const RESUME_HREF = "/resume/Aniketh_M_Shringeshwar_Resume.pdf";
const RESUME_FILENAME = "Aniketh_M_Shringeshwar_Resume.pdf";

const ResumeSection = () => {
  return (
    <section
      id="resume"
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      {/* Soft ambient support */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div
          className="absolute left-1/2 top-1/2 h-64 w-[min(90%,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,212,255,0.1), rgba(123,97,255,0.06), transparent 70%)",
          }}
        />
      </div>

      <div className="mb-8 sm:mb-10 text-center max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow !mb-2"
        >
          08 // Resume
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.04 }}
          className="section-title"
        >
          Resume
        </motion.h2>
        <div className="section-divider !mx-auto" />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="section-subtitle !mx-auto !max-w-md text-center"
        >
          A concise snapshot of my education, skills, projects, and experience.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto"
      >
        <div
          className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#0B1220]/45 backdrop-blur-xl p-5 sm:p-6 md:p-7"
          style={{
            boxShadow:
              "0 24px 56px -28px rgba(0,0,0,0.55), 0 0 40px -20px rgba(0,212,255,0.2), 0 0 0 1px rgba(255,255,255,0.03) inset",
          }}
        >
          {/* Gradient border */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70"
            style={{
              padding: 1,
              background:
                "linear-gradient(135deg, rgba(0,212,255,0.35), transparent 45%, rgba(123,97,255,0.28))",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
          <div
            className="pointer-events-none absolute top-0 inset-x-10 h-px opacity-80"
            style={{
              background: "linear-gradient(90deg, transparent, #00D4FF88, #7B61FF88, transparent)",
            }}
          />
          <div
            className="pointer-events-none absolute -top-20 right-8 h-48 w-48 rounded-full opacity-50"
            style={{
              background: "radial-gradient(circle, rgba(123,97,255,0.14), transparent 70%)",
            }}
          />

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Preview — left on desktop */}
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <a
                href={RESUME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full max-w-[240px] sm:max-w-[260px] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-[18px]"
                aria-label="Open resume PDF preview"
              >
                <div
                  className="relative overflow-hidden rounded-[18px] border border-white/[0.12] bg-[#111827]/8 aspect-[3/4]"
                  style={{
                    boxShadow: "0 18px 40px -20px rgba(0,212,255,0.35)",
                  }}
                >
                  {/* First-page PDF preview */}
                  <object
                    data={`${RESUME_HREF}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
                    type="application/pdf"
                    className="absolute inset-0 h-full w-full pointer-events-none opacity-90"
                    aria-hidden
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1220] via-[#111827] to-[#0B1220] p-6">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10"
                        style={{ boxShadow: "0 0 24px -8px rgba(0,212,255,0.45)" }}
                      >
                        <FileText size={26} className="text-[#00D4FF]" />
                      </div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 text-center">
                        PDF Resume
                      </p>
                    </div>
                  </object>

                  {/* Soft overlays for premium frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06] rounded-[18px] pointer-events-none" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1220]/75 px-2.5 py-2 backdrop-blur-sm">
                    <FileText size={14} className="text-[#00D4FF] shrink-0" />
                    <span className="text-[10px] font-mono text-slate-300 truncate">
                      {RESUME_FILENAME}
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Info + actions — right on desktop */}
            <div className="md:col-span-7 text-center md:text-left">
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#00D4FF]/90 mb-2">
                Curriculum Vitae
              </p>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white tracking-tight mb-3">
                Aniketh M Shringeshwar - Resume
              </h3>
              <p className="text-slate-400 text-[13.5px] sm:text-[14px] leading-relaxed max-w-md mx-auto md:mx-0 mb-6">
                View or download my latest resume showcasing my education, skills, projects, and
                experience.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-3">
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[14px] text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-transform duration-250 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #7B61FF)",
                    boxShadow: "0 14px 32px -14px rgba(0,212,255,0.45)",
                  }}
                >
                  <ExternalLink
                    size={14}
                    className="transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  View Resume
                </a>

                <a
                  href={RESUME_HREF}
                  download={RESUME_FILENAME}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[14px] text-[12px] font-semibold uppercase tracking-[0.1em] border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#7ddfff] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00D4FF]/65 hover:bg-[#00D4FF]/16 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/45"
                  style={{
                    boxShadow: "0 0 24px -12px rgba(0,212,255,0.35)",
                  }}
                >
                  <Download
                    size={14}
                    className="transition-transform duration-250 group-hover:translate-y-0.5"
                  />
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ResumeSection;
