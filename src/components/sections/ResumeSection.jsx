import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";

const RESUME_HREF = "/resume/Aniketh_M_Shringeshwar_Resume.pdf";
const RESUME_FILENAME = "Aniketh_M_Shringeshwar_Resume.pdf";

const ResumeSection = () => {
  return (
    <section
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
        className="max-w-5xl mx-auto"
      >
        <div
          className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0B1220]/45 backdrop-blur-xl p-6 sm:p-8 md:p-10 lg:p-12"
          style={{
            boxShadow:
              "0 32px 64px -24px rgba(0,0,0,0.65), 0 0 40px -20px rgba(0,212,255,0.22), 0 0 0 1px rgba(255,255,255,0.03) inset",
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

          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Preview — left on desktop */}
            <div className="md:col-span-5 flex justify-center">
              <a
                href={RESUME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full max-w-[265px] sm:max-w-[285px] md:max-w-[310px] transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-[20px]"
                aria-label="Open resume PDF preview"
              >
                {/* Floating ambient glow specifically behind preview */}
                <div
                  className="pointer-events-none absolute -inset-3 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                  style={{
                    background: "radial-gradient(circle, rgba(0,212,255,0.18) 0%, rgba(123,97,255,0.12) 70%)",
                  }}
                />

                <div
                  className="relative overflow-hidden rounded-[20px] border border-white/[0.14] bg-[#0E1526]/80 aspect-[1/1.414] transition-all duration-500"
                  style={{
                    boxShadow: "0 28px 64px -22px rgba(0,212,255,0.38), 0 0 0 1px rgba(255,255,255,0.065) inset",
                  }}
                >
                  {/* First-page PDF preview */}
                  <object
                    data={`${RESUME_HREF}#page=1&toolbar=0&navpanes=0&scrollbar=0`}
                    type="application/pdf"
                    className="absolute inset-0 h-full w-full pointer-events-none opacity-[0.92]"
                    aria-hidden
                  >
                    {/* Rich document fallback if PDF rendering is disabled */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#0B1220] via-[#111827] to-[#0A0E1A] p-6 text-center">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D4FF]/25 bg-[#00D4FF]/8 text-[#00D4FF] transition-transform duration-500 group-hover:scale-110"
                        style={{
                          boxShadow: "0 0 32px -8px rgba(0,212,255,0.45), 0 0 0 1px rgba(0,212,255,0.1) inset",
                        }}
                      >
                        <FileText size={28} className="stroke-[2]" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[12px] font-mono uppercase tracking-wider text-slate-300 font-semibold">
                          PDF Resume
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono">
                          Click to view document
                        </p>
                      </div>
                    </div>
                  </object>

                  {/* Soft overlays for premium page depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020208]/82 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-[20px] pointer-events-none" />

                  {/* Label overlay tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl border border-white/12 bg-[#0B1220]/82 px-3 py-2 backdrop-blur-md transition-colors duration-300 group-hover:border-white/18">
                    <FileText size={14} className="text-[#00D4FF] shrink-0" />
                    <span className="text-[10.5px] font-mono text-slate-300 truncate">
                      {RESUME_FILENAME}
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Info + actions — right on desktop */}
            <div className="md:col-span-7 text-center md:text-left md:pl-4 lg:pl-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/8 text-[#00D4FF] text-[10px] font-mono uppercase tracking-[0.16em] mb-4 font-semibold">
                Curriculum Vitae
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white tracking-tight mb-4 leading-tight">
                Aniketh M Shringeshwar
              </h3>
              <p className="text-slate-300 text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-lg mx-auto md:mx-0 mb-8">
                Access my verified professional resume summarizing my formal education, specialized technical stack, projects, and work experience. Ideal for quick review or printing.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4">
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[14px] text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  style={{
                    background: "linear-gradient(135deg, #00D4FF, #7B61FF)",
                    boxShadow: "0 14px 32px -14px rgba(0,212,255,0.5)",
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
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[14px] text-[12px] font-bold uppercase tracking-[0.12em] border border-[#00D4FF]/30 bg-[#00D4FF]/8 text-[#7ddfff] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/14 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/45"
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
