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

  return (
    <section id="contact" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      
      {/* Background glow bubbles */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: Terminal Styled Form (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden flex flex-col flex-1 shadow-2xl">
            {/* Terminal Window top bar */}
            <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-500 text-xs font-mono ml-2">ssh guest@aniketh.dev -p 22</span>
              </div>
              <Terminal size={14} className="text-slate-500" />
            </div>

            {/* Terminal Input Body */}
            <div className="p-6 md:p-8 bg-[#020208]/90 flex-1 flex flex-col justify-between min-h-[350px]">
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
                    <div className="flex flex-col gap-1.5 text-left">
                      <label htmlFor="contact-name" className="text-cyan-400 font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white">enter_name</span>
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
                        className="bg-white/[0.02] border border-white/[0.06] hover:border-white/10 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/15 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition font-mono"
                      />
                    </div>

                    {/* Email Prompt */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <label htmlFor="contact-email" className="text-cyan-400 font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white">enter_email</span>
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
                        className="bg-white/[0.02] border border-white/[0.06] hover:border-white/10 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/15 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition font-mono"
                      />
                    </div>

                    {/* Message Prompt */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <label htmlFor="contact-message" className="text-cyan-400 font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 select-none">
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white">enter_message</span>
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
                        className="bg-white/[0.02] border border-white/[0.06] hover:border-white/10 focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/15 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition resize-none font-mono"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end mt-4">
                      <button
                        type="submit"
                        disabled={isSending || !formData.name || !formData.email || !formData.message}
                        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-[#020208] font-bold text-sm tracking-wide rounded-xl flex items-center gap-2 cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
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
                      className="px-6 py-2.5 border border-white/10 hover:border-cyan-500/30 bg-white/[0.02] hover:bg-white/[0.07] text-slate-300 hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition"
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
          <div className="glass-panel bg-slate-950/80 border border-white/5 rounded-3xl p-6 flex-1 flex flex-col justify-between relative overflow-hidden min-h-[220px]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-[40px] rounded-full pointer-events-none" />
            
            <div>
              <h4 className="text-slate-400 text-xs font-bold font-mono uppercase tracking-wider mb-4">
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
                    if (log.startsWith("$")) colorClass = "text-cyan-400";
                    else if (log.includes("[SUCCESS]") || log.includes("DEMO COMPLETE")) colorClass = "text-emerald-400";
                    else if (log.includes("[INFO]")) colorClass = "text-purple-400";
                    return <div key={index} className={colorClass}>{log}</div>;
                  })
                )}
                {isSending && (
                  <span className="inline-block w-1.5 h-3.5 bg-cyan-400 animate-pulse align-middle" />
                )}
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-600 border-t border-white/5 pt-4 text-left">
              CHANNEL STATUS: {isSuccess ? "READY" : isSending ? "PREPARING..." : "STANDBY"}
            </div>
          </div>

          {/* Social media connections */}
          <div className="glass-panel border border-white/5 rounded-3xl p-6 flex flex-col gap-4">
            <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider text-left pl-1">
              Connect Channels
            </h4>

            <div className="grid grid-cols-3 gap-3">
              <a
                href="mailto:anikethbhat710@gmail.com"
                aria-label="Send email to Aniketh"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 hover:border-cyan-500/30 rounded-3xl transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:scale-[1.02]"
              >
                <Mail size={20} className="text-cyan-400 mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aniketh-shringeshwar123/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 hover:border-cyan-500/30 rounded-3xl transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:scale-[1.02]"
              >
                <FaLinkedin size={20} className="text-cyan-400 mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">LinkedIn</span>
              </a>
              <a
                href="https://github.com/ANIKETH915"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 hover:border-cyan-500/30 rounded-3xl transition-all duration-300 cursor-pointer text-slate-400 hover:text-white hover:scale-[1.02]"
              >
                <FaGithub size={20} className="text-cyan-400 mb-2" />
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
