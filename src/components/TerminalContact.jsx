import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, CheckCircle2, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const TerminalContact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [logs, setLogs] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const logTerminalRef = useRef(null);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [logs, isSending]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSending || isSuccess) return;
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setLogs(["$ compose --mailto anikethbhat710@gmail.com"]);

    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n—\nFrom: ${formData.name}\nReply-to: ${formData.email}`
    );
    const mailto = `mailto:anikethbhat710@gmail.com?subject=${subject}&body=${body}`;

    const t1 = setTimeout(() => {
      setLogs((prev) => [...prev, "[INFO] OPENING YOUR EMAIL CLIENT..."]);
    }, 350);

    const t2 = setTimeout(() => {
      window.location.href = mailto;
      setLogs((prev) => [
        ...prev,
        "[OK] MAILTO READY — COMPLETE SEND IN YOUR EMAIL APP",
      ]);
      setIsSending(false);
      setIsSuccess(true);
    }, 700);

    timeoutsRef.current = [t1, t2];
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setLogs([]);
    setIsSuccess(false);
  };

  const inputClass =
    "bg-[#0B1220]/60 border border-white/[0.08] hover:border-white/[0.14] focus:border-[#00D4FF]/45 focus:ring-2 focus:ring-[#00D4FF]/12 rounded-[14px] px-4 py-3 text-sm text-slate-200 outline-none transition-all duration-300 font-mono placeholder:text-slate-600";

  return (
    <section id="contact" className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      
      {/* Background glow bubbles */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[#7B61FF]/[0.06] blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/5 w-64 h-64 bg-[#00D4FF]/[0.04] blur-[100px] rounded-full -z-10 pointer-events-none" />

      {/* Section Header */}
      <div className="mb-8 sm:mb-10 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          07 // Contact
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
        >
          Get In Touch
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Drop a message through the terminal — or reach me directly via email, LinkedIn, or GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
        
        {/* LEFT COLUMN: Terminal Styled Form (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col">
          <div
            className="group relative rounded-[22px] border border-white/[0.1] bg-[#111827]/55 backdrop-blur-xl overflow-hidden flex flex-col flex-1 transition-all duration-500 hover:border-[#00D4FF]/20"
            style={{
              boxShadow:
                "0 24px 64px -24px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-px opacity-60 pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
            />

            {/* Terminal Window top bar */}
            <div className="bg-[#0B1220]/90 px-5 sm:px-6 py-3.5 flex items-center justify-between border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                <span className="text-slate-500 text-[11px] font-mono ml-2.5 truncate">ssh guest@aniketh.dev -p 22</span>
              </div>
              <Terminal size={14} className="text-[#00D4FF]/50 shrink-0" />
            </div>

            {/* Terminal Input Body */}
            <div className="p-6 md:p-8 bg-[#0B1220]/75 flex-1 flex flex-col justify-between min-h-[350px]">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Name Prompt */}
                    <div className="flex flex-col gap-2 text-left">
                      <label htmlFor="contact-name" className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white/90">enter_name</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        disabled={isSending}
                        placeholder="Type your name..."
                        className={inputClass}
                      />
                    </div>

                    {/* Email Prompt */}
                    <div className="flex flex-col gap-2 text-left">
                      <label htmlFor="contact-email" className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white/90">enter_email</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        disabled={isSending}
                        placeholder="Type your email..."
                        className={inputClass}
                      />
                    </div>

                    {/* Message Prompt */}
                    <div className="flex flex-col gap-2 text-left">
                      <label htmlFor="contact-message" className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white/90">enter_message</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        disabled={isSending}
                        rows={4}
                        placeholder="Type your message..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end mt-2">
                      <button
                        type="submit"
                        disabled={isSending || !formData.name || !formData.email || !formData.message}
                        className="px-6 py-3 bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-[#0B1220] font-bold text-sm tracking-wide rounded-[14px] flex items-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-6px_rgba(0,212,255,0.45),0_0_20px_rgba(123,97,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
                      >
                        <Send size={14} />
                        <span>SEND PACKET</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center my-auto text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                    >
                      <CheckCircle2 className="text-emerald-400 w-16 h-16 mb-6" />
                    </motion.div>
                    <h3 className="text-white text-2xl font-bold font-display mb-2">Email client opened</h3>
                    <p className="text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
                      Finish sending in your mail app, or email me directly at{" "}
                      <a
                        href="mailto:anikethbhat710@gmail.com"
                        className="text-[#00D4FF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded"
                      >
                        anikethbhat710@gmail.com
                      </a>
                      .
                    </p>
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 border border-white/[0.1] hover:border-[#00D4FF]/35 bg-white/[0.02] hover:bg-white/[0.05] text-slate-300 hover:text-white rounded-[14px] text-xs font-semibold cursor-pointer transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
                    >
                      WRITE NEW MESSAGE
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SSH Console Logs & Channels (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* SSH Output Log */}
          <div
            className="rounded-[22px] border border-white/[0.08] bg-[#111827]/55 backdrop-blur-xl p-5 sm:p-6 flex-1 flex flex-col justify-between relative overflow-hidden min-h-[220px]"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#7B61FF]/[0.08] blur-[48px] rounded-full pointer-events-none" />
            
            <div className="relative">
              <h4 className="text-slate-400 text-[11px] font-bold font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]/70" />
                Transmission Logs
              </h4>

              <div 
                ref={logTerminalRef}
                className="flex flex-col gap-2 font-mono text-[11px] text-left text-slate-400 max-h-[200px] overflow-y-auto leading-relaxed"
              >
                {logs.length === 0 ? (
                  <span className="text-slate-600 italic">No packet transmissions active. Standby...</span>
                ) : (
                  logs.map((log, index) => {
                    let colorClass = "text-slate-400";
                    if (log.startsWith("$")) colorClass = "text-[#00D4FF]";
                    else if (log.includes("[SUCCESS]") || log.includes("DEMO COMPLETE") || log.includes("[OK]")) colorClass = "text-emerald-400";
                    else if (log.includes("[INFO]")) colorClass = "text-[#7B61FF]";
                    return <div key={index} className={colorClass}>{log}</div>;
                  })
                )}
                {isSending && (
                  <span className="inline-block w-1.5 h-3.5 bg-[#00D4FF] animate-pulse align-middle" />
                )}
              </div>
            </div>

            <div className="relative text-[10px] font-mono text-slate-600 border-t border-white/[0.06] pt-4 text-left">
              CHANNEL STATUS:{" "}
              <span className={isSuccess ? "text-emerald-400/80" : isSending ? "text-[#00D4FF]/80" : "text-slate-500"}>
                {isSuccess ? "READY" : isSending ? "PREPARING..." : "STANDBY"}
              </span>
            </div>
          </div>

          {/* Social media connections */}
          <div
            className="rounded-[22px] border border-white/[0.08] bg-[#111827]/55 backdrop-blur-xl p-5 sm:p-6 flex flex-col gap-4"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            <h4 className="text-white text-[11px] font-bold font-mono uppercase tracking-wider text-left">
              Connect Channels
            </h4>

            <div className="grid grid-cols-3 gap-3">
              <a
                href="mailto:anikethbhat710@gmail.com"
                aria-label="Send email to Aniketh"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
              >
                <Mail size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aniketh-shringeshwar123/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
              >
                <FaLinkedin size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">LinkedIn</span>
              </a>
              <a
                href="https://github.com/ANIKETH915"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
              >
                <FaGithub size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">GitHub</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TerminalContact;
