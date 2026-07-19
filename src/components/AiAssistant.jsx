import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

const SUGGESTIONS = [
  "Who is Aniketh?",
  "Show projects",
  "What are his skills?",
  "How can I contact him?",
];

const KNOWLEDGE = [
  {
    keys: ["who", "about", "aniketh", "introduce", "bio"],
    answer:
      "I'm Aniketh M Shringeshwar — a Full Stack & AI-focused engineer. I build scalable software, intelligent systems, and modern web apps with clean architecture and strong UX. Explore the About and Journey sections for the full story.",
  },
  {
    keys: ["project", "digidine", "agrove", "insurance", "portfolio", "built"],
    answer:
      "Flagship projects: DigiDine (restaurant SaaS with QR ordering & Razorpay), Agrove (agritech farm portal), and Car Insurance Risk & Claim Prediction (LightGBM, 92% holdout accuracy). Type open digidine / open agrove / open insurance in the Contact terminal, or scroll to Projects.",
  },
  {
    keys: ["skill", "stack", "tech", "language", "react", "node", "python"],
    answer:
      "Core stack includes React, Node.js, Express, MongoDB, Firebase, Python, SQL, Pandas, Scikit-Learn, LightGBM, and Power BI — plus strong fundamentals in Java and C. Visit the Skills section for the full matrix.",
  },
  {
    keys: ["experience", "intern", "sapphire", "work"],
    answer:
      "Experience highlights include a Sapphire internship (MERN) and shipping production-facing full-stack and ML work. Check the Experience and Certificates sections for details.",
  },
  {
    keys: ["contact", "email", "hire", "reach", "linkedin", "github"],
    answer:
      "Best reach: anikethbhat710@gmail.com · LinkedIn: aniketh-shringeshwar123 · GitHub: ANIKETH915. You can also use the Contact terminal (Message tab) or try `sudo hire aniketh` ☺",
  },
  {
    keys: ["resume", "cv"],
    answer:
      "Use the Download Resume button in the Hero, or type `resume` in the Contact terminal shell. Place resume.pdf in /public if the link 404s.",
  },
  {
    keys: ["github", "commit", "contribution", "repo"],
    answer:
      "The GitHub Analytics section shows live repos, language mix, streak, heatmap, and recent activity pulled from the GitHub API for @ANIKETH915.",
  },
  {
    keys: ["hello", "hi", "hey"],
    answer:
      "Hey! I'm Aniketh's portfolio assistant. Ask about projects, skills, experience, or how to get in touch — or tap a quick suggestion below.",
  },
];

function answerFor(text) {
  const q = text.toLowerCase();
  for (const item of KNOWLEDGE) {
    if (item.keys.some((k) => q.includes(k))) return item.answer;
  }
  return "I can help with Aniketh's background, projects (DigiDine, Agrove, Insurance ML), skills, experience, GitHub stats, and contact info. Try one of the suggestions, or visit the matching section on the page.";
}

const AiAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi — I'm Aniketh's portfolio assistant. Ask me anything about his work, stack, or how to connect.",
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const pushAnswer = (question) => {
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setTyping(true);
    const reply = answerFor(question);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
      setTyping(false);
    }, 450 + Math.min(800, reply.length * 4));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || typing) return;
    setInput("");
    pushAnswer(q);
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open AI portfolio assistant"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className={`fixed bottom-5 right-5 z-[10040] h-14 w-14 rounded-2xl border border-[#00D4FF]/35 bg-[#111827]/90 backdrop-blur-xl text-[#00D4FF] shadow-[0_12px_40px_-12px_rgba(0,212,255,0.45)] flex items-center justify-center ${
          open ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <MessageCircle size={22} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-[10045] w-[min(100vw-1.5rem,380px)] h-[min(70vh,520px)] flex flex-col rounded-[22px] border border-white/12 bg-[#0B1220]/95 backdrop-blur-2xl shadow-[0_28px_80px_-24px_rgba(0,0,0,0.7)] overflow-hidden"
            role="dialog"
            aria-label="Portfolio AI assistant"
          >
            <div className="shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between bg-[#111827]/80">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] flex items-center justify-center text-[#0B1220]">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold font-display">Portfolio Assistant</p>
                  <p className="text-[10px] font-mono text-[#00D4FF]/80 flex items-center gap-1">
                    <Sparkles size={9} /> Local · no backend
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition"
                aria-label="Close assistant"
              >
                <X size={15} />
              </button>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-gradient-to-br from-[#00D4FF]/25 to-[#7B61FF]/25 text-white border border-[#00D4FF]/25"
                      : "mr-auto bg-white/[0.04] text-slate-300 border border-white/[0.07]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="mr-auto bg-white/[0.04] border border-white/[0.07] rounded-2xl px-3.5 py-2.5 text-slate-500 text-[12px] font-mono">
                  typing<span className="animate-pulse">…</span>
                </div>
              )}
            </div>

            <div className="shrink-0 px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={typing}
                  onClick={() => pushAnswer(s)}
                  className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-white/[0.08] text-slate-400 hover:text-[#00D4FF] hover:border-[#00D4FF]/35 transition disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="shrink-0 p-3 border-t border-white/[0.08] flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills…"
                className="flex-1 rounded-xl bg-[#111827]/80 border border-white/[0.08] px-3 py-2.5 text-[13px] text-slate-200 outline-none focus:border-[#00D4FF]/4"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] text-[#0B1220] flex items-center justify-center disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiAssistant;
