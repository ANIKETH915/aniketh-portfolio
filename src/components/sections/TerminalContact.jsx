import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { sendEmail } from "@/services/sendEmail";
import ContactToast from "@/components/ui/ContactToast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const SUCCESS_TOAST =
  "✅ Message sent successfully. I'll get back to you soon.";
const ERROR_TOAST = "❌ Failed to send message. Please try again.";

const WELCOME = [
  "Welcome to aniketh.dev — interactive shell",
  'Type "help" to list commands. Contact form is under the Message tab.',
];

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return false;
  if (window.lenis) window.lenis.scrollTo(el, { offset: -96, duration: 1.1 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
};

const openProject = (id) => {
  scrollToId("projects");
  setTimeout(() => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: { id } }));
  }, 450);
};

const runCommand = (raw) => {
  const input = raw.trim();
  const lower = input.toLowerCase();
  const lines = [`$ ${input}`];

  if (!input) return lines;

  if (lower === "help") {
    return [
      ...lines,
      "Available commands:",
      "  help          about         projects      skills",
      "  experience    resume        github        linkedin",
      "  contact       clear",
      "Hidden: sudo hire aniketh | open digidine | open agrove | open insurance",
    ];
  }

  if (lower === "clear") return [];

  if (lower === "about") {
    scrollToId("about");
    return [
      ...lines,
      "Aniketh M Shringeshwar — Full Stack & AI Engineer.",
      "Building scalable software, intelligent systems, and polished web experiences.",
      "→ Scrolling to About…",
    ];
  }

  if (lower === "projects") {
    scrollToId("projects");
    return [...lines, "Flagship work: DigiDine · Agrove · Insurance ML", "→ Opening Projects…"];
  }

  if (lower === "skills") {
    scrollToId("skills");
    return [...lines, "Stack: React, Node, MongoDB, Python, ML, Power BI…", "→ Opening Skills…"];
  }

  if (lower === "experience") {
    scrollToId("experience");
    return [...lines, "→ Opening Experience…"];
  }

  if (lower === "resume") {
    window.open("/resume/Aniketh_M_Shringeshwar_Resume.pdf", "_blank", "noopener,noreferrer");
    return [...lines, "Opening Aniketh_M_Shringeshwar_Resume.pdf…"];
  }

  if (lower === "github") {
    window.open("https://github.com/ANIKETH915", "_blank", "noopener,noreferrer");
    return [...lines, "→ github.com/ANIKETH915"];
  }

  if (lower === "linkedin") {
    window.open(
      "https://www.linkedin.com/in/aniketh-shringeshwar123/",
      "_blank",
      "noopener,noreferrer"
    );
    return [...lines, "→ LinkedIn profile"];
  }

  if (lower === "contact") {
    scrollToId("contact");
    return [...lines, "→ Contact section. Use the Message tab to send a note."];
  }

  if (lower === "sudo hire aniketh") {
    return [
      ...lines,
      "[AUTH] elevated privileges granted ✓",
      "Decision: HIRE Aniketh M Shringeshwar",
      "Next: email anikethbhat710@gmail.com or type contact",
      "Status: ready to ship production-grade software.",
    ];
  }

  if (lower === "open digidine") {
    openProject("digidine");
    return [...lines, "Launching DigiDine case study…"];
  }
  if (lower === "open agrove") {
    openProject("agrove");
    return [...lines, "Launching Agrove case study…"];
  }
  if (lower === "open insurance") {
    openProject("car_insurance");
    return [...lines, "Launching Insurance Risk ML case study…"];
  }

  return [
    ...lines,
    `Command not found: ${input}`,
    'Type "help" for available commands.',
  ];
};

const TerminalContact = () => {
  const [tab, setTab] = useState("shell");
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [logs, setLogs] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [toast, setToast] = useState(null);
  const [shellLines, setShellLines] = useState(WELCOME);
  const [cmd, setCmd] = useState("");
  const logTerminalRef = useRef(null);
  const shellRef = useRef(null);
  const inputRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (logTerminalRef.current) {
      logTerminalRef.current.scrollTop = logTerminalRef.current.scrollHeight;
    }
  }, [logs, isSending]);

  useEffect(() => {
    if (shellRef.current) {
      shellRef.current.scrollTop = shellRef.current.scrollHeight;
    }
  }, [shellLines]);

  const showToast = useCallback((type, message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ type, message });
    toastTimerRef.current = setTimeout(() => setToast(null), 5200);
  }, []);

  const validateForm = useCallback(() => {
    const errors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name) errors.name = "Full name is required.";
    if (!email) errors.email = "Email address is required.";
    else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
    if (!subject) errors.subject = "Subject is required.";
    if (!message) errors.message = "Message is required.";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    if (!validateForm()) {
      setLogs([
        "$ send --secure",
        "[WARN] VALIDATION FAILED — CHECK REQUIRED FIELDS",
      ]);
      return;
    }

    setIsSending(true);
    setLogs([
      "$ send --via emailjs",
      "[INFO] ENCRYPTING PAYLOAD…",
      "[INFO] TRANSMITTING TO anikethbhat2@gmail.com…",
    ]);

    try {
      await sendEmail({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      setLogs((prev) => [
        ...prev,
        "[SUCCESS] MESSAGE DELIVERED",
        "[OK] AWAITING REPLY CHANNEL",
      ]);
      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setIsSuccess(true);
      showToast("success", SUCCESS_TOAST);
    } catch {
      setLogs((prev) => [
        ...prev,
        "[ERROR] TRANSMISSION FAILED",
        "[WARN] PLEASE RETRY OR USE CONNECT CHANNELS",
      ]);
      showToast("error", ERROR_TOAST);
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setFieldErrors({});
    setLogs([]);
    setIsSuccess(false);
  };

  const formReady =
    formData.name.trim() &&
    formData.email.trim() &&
    formData.subject.trim() &&
    formData.message.trim();

  const submitShell = useCallback(
    (e) => {
      e?.preventDefault?.();
      const result = runCommand(cmd);
      if (cmd.trim().toLowerCase() === "clear") {
        setShellLines(WELCOME);
      } else {
        setShellLines((prev) => [...prev, ...result]);
      }
      setCmd("");
    },
    [cmd]
  );

  const inputClass =
    "bg-[#0B1220]/60 border border-white/[0.08] hover:border-white/[0.14] focus:border-[#00D4FF]/45 focus:ring-2 focus:ring-[#00D4FF]/12 rounded-[14px] px-4 py-3 text-sm text-slate-200 outline-none transition-all duration-300 font-mono placeholder:text-slate-600";

  return (
    <section id="contact" className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      <div className="mb-8 sm:mb-10 text-left">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          09 // Contact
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
          Explore the developer terminal, or drop a message — also available via email, LinkedIn, or GitHub.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
        <div className="lg:col-span-7 flex flex-col">
          <div
            className="group relative rounded-[22px] border border-white/[0.1] bg-[#111827]/55 backdrop-blur-xl overflow-hidden flex flex-col flex-1 transition-all duration-500 hover:border-[#00D4FF]/20"
            style={{
              boxShadow: "0 24px 64px -24px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-px opacity-60 pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
            />

            <div className="bg-[#0B1220]/90 px-5 sm:px-6 py-3.5 flex items-center justify-between border-b border-white/[0.06]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                <span className="text-slate-500 text-[11px] font-mono ml-2.5 truncate">
                  ssh guest@aniketh.dev
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {["shell", "message"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-lg border transition-all ${
                      tab === t
                        ? "border-[#00D4FF]/40 bg-[#00D4FF]/12 text-[#00D4FF]"
                        : "border-transparent text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
                <Terminal size={14} className="text-[#00D4FF]/50 ml-1" />
              </div>
            </div>

            <div className="p-5 md:p-7 bg-[#0B1220]/75 flex-1 flex flex-col min-h-[350px]">
              <AnimatePresence mode="wait">
                {tab === "shell" ? (
                  <motion.div
                    key="shell"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col flex-1 min-h-0"
                    onClick={() => inputRef.current?.focus()}
                  >
                    <div
                      ref={shellRef}
                      className="flex-1 overflow-y-auto font-mono text-[12px] leading-relaxed text-left space-y-1 mb-4 max-h-[320px] pr-1"
                    >
                      {shellLines.map((line, i) => (
                        <div
                          key={`${i}-${line.slice(0, 12)}`}
                          className={
                            line.startsWith("$")
                              ? "text-[#00D4FF]"
                              : line.startsWith("[")
                                ? "text-emerald-400/90"
                                : "text-slate-400"
                          }
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                    <form onSubmit={submitShell} className="flex items-center gap-2 border-t border-white/[0.06] pt-3">
                      <span className="text-[#00D4FF] font-mono text-[12px] shrink-0">guest@aniketh:~$</span>
                      <input
                        ref={inputRef}
                        value={cmd}
                        onChange={(e) => setCmd(e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none text-[13px] font-mono text-slate-200 placeholder:text-slate-600"
                        placeholder="try help"
                        autoComplete="off"
                        spellCheck={false}
                        aria-label="Terminal command"
                      />
                    </form>
                  </motion.div>
                ) : !isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-col gap-2 text-left">
                      <label
                        htmlFor="contact-name"
                        className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none"
                      >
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
                        autoComplete="name"
                        placeholder="Full name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        className={`${inputClass} ${fieldErrors.name ? "border-rose-400/50 focus:border-rose-400/60" : ""}`}
                      />
                      {fieldErrors.name && (
                        <p className="text-[11px] text-rose-400/90 font-mono">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 text-left">
                      <label
                        htmlFor="contact-email"
                        className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none"
                      >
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
                        autoComplete="email"
                        placeholder="Email address"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className={`${inputClass} ${fieldErrors.email ? "border-rose-400/50 focus:border-rose-400/60" : ""}`}
                      />
                      {fieldErrors.email && (
                        <p className="text-[11px] text-rose-400/90 font-mono">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 text-left">
                      <label
                        htmlFor="contact-subject"
                        className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none"
                      >
                        <span>guest@aniketh.dev:~$</span>
                        <span className="text-white/90">enter_subject</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        disabled={isSending}
                        placeholder="Subject"
                        aria-invalid={Boolean(fieldErrors.subject)}
                        className={`${inputClass} ${fieldErrors.subject ? "border-rose-400/50 focus:border-rose-400/60" : ""}`}
                      />
                      {fieldErrors.subject && (
                        <p className="text-[11px] text-rose-400/90 font-mono">{fieldErrors.subject}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 text-left">
                      <label
                        htmlFor="contact-message"
                        className="text-[#00D4FF] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 select-none"
                      >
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
                        placeholder="Your message…"
                        aria-invalid={Boolean(fieldErrors.message)}
                        className={`${inputClass} resize-none ${fieldErrors.message ? "border-rose-400/50 focus:border-rose-400/60" : ""}`}
                      />
                      {fieldErrors.message && (
                        <p className="text-[11px] text-rose-400/90 font-mono">{fieldErrors.message}</p>
                      )}
                    </div>

                    <div className="flex justify-end mt-1">
                      <button
                        type="submit"
                        disabled={isSending || !formReady}
                        className="min-w-[9.5rem] px-6 py-3 bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-[#0B1220] font-bold text-sm tracking-wide rounded-[14px] flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-6px_rgba(0,212,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
                      >
                        {isSending ? (
                          <>
                            <Loader2 size={15} className="animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            <span>Send Message</span>
                          </>
                        )}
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
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <CheckCircle2 className="text-emerald-400 w-16 h-16 mb-6 drop-shadow-[0_0_24px_rgba(52,211,153,0.45)]" />
                    </motion.div>
                    <h3 className="text-white text-2xl font-bold font-display mb-2">
                      Message sent
                    </h3>
                    <p className="text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
                      Thanks for reaching out — I’ll get back to you soon at your email.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 border border-white/[0.1] hover:border-[#00D4FF]/35 bg-white/[0.02] text-slate-300 rounded-[14px] text-xs font-semibold transition-all hover:-translate-y-0.5"
                    >
                      WRITE NEW MESSAGE
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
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
                  <span className="text-slate-600 italic">
                    Shell ready. Try <span className="text-[#00D4FF]/70">help</span> or send a message.
                  </span>
                ) : (
                  logs.map((log, index) => {
                    let colorClass = "text-slate-400";
                    if (log.startsWith("$")) colorClass = "text-[#00D4FF]";
                    else if (log.includes("[OK]") || log.includes("[SUCCESS]"))
                      colorClass = "text-emerald-400";
                    else if (log.includes("[ERROR]") || log.includes("[WARN]"))
                      colorClass = "text-rose-400/90";
                    else if (log.includes("[INFO]")) colorClass = "text-[#7B61FF]";
                    return (
                      <div key={index} className={colorClass}>
                        {log}
                      </div>
                    );
                  })
                )}
                {isSending && <span className="inline-block w-1.5 h-3.5 bg-[#00D4FF] animate-pulse" />}
              </div>
            </div>
            <div className="relative text-[10px] font-mono text-slate-600 border-t border-white/[0.06] pt-4 text-left">
              CHANNEL STATUS:{" "}
              <span className={isSuccess ? "text-emerald-400/80" : isSending ? "text-[#00D4FF]/80" : "text-slate-500"}>
                {isSuccess ? "DELIVERED" : isSending ? "SENDING..." : "STANDBY"}
              </span>
            </div>
          </div>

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
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 text-slate-400 hover:text-white hover:-translate-y-1"
              >
                <Mail size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aniketh-shringeshwar123/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 text-slate-400 hover:text-white hover:-translate-y-1"
              >
                <FaLinkedin size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">LinkedIn</span>
              </a>
              <a
                href="https://github.com/ANIKETH915"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="flex flex-col items-center justify-center p-4 bg-white/[0.02] hover:bg-[#00D4FF]/[0.06] border border-white/[0.07] hover:border-[#00D4FF]/35 rounded-[18px] transition-all duration-300 text-slate-400 hover:text-white hover:-translate-y-1"
              >
                <FaGithub size={20} className="text-[#00D4FF] mb-2" />
                <span className="text-[10px] font-mono uppercase tracking-wider">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ContactToast toast={toast} onClose={() => setToast(null)} />
    </section>
  );
};

export default TerminalContact;
