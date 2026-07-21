import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";

/**
 * Premium toast notifications for contact form feedback.
 */
const ContactToast = ({ toast, onClose }) => {
  const isSuccess = toast?.type === "success";

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-4 right-4 z-[10050] mx-auto flex max-w-md items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:left-auto sm:right-6 sm:mx-0"
          style={{
            borderColor: isSuccess
              ? "rgba(52, 211, 153, 0.35)"
              : "rgba(251, 113, 133, 0.35)",
            background: isSuccess
              ? "linear-gradient(135deg, rgba(11,18,32,0.92), rgba(16,40,36,0.9))"
              : "linear-gradient(135deg, rgba(11,18,32,0.92), rgba(40,16,24,0.9))",
            boxShadow: isSuccess
              ? "0 0 40px -16px rgba(52,211,153,0.35)"
              : "0 0 40px -16px rgba(251,113,133,0.35)",
          }}
        >
          <div
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
              isSuccess
                ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                : "border-rose-400/30 bg-rose-400/10 text-rose-400"
            }`}
          >
            {isSuccess ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          </div>
          <p className="flex-1 pt-0.5 text-left text-[13px] leading-relaxed text-slate-200">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="mt-0.5 rounded-lg p-1 text-slate-500 transition-colors hover:bg-white/[0.06] hover:text-slate-300"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactToast;
