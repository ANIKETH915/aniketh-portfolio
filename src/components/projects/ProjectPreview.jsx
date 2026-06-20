import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Brain,
  Sprout,
  Layout,
  Gamepad2,
  Users,
  Sparkles,
} from "lucide-react";

const PREVIEW_CONFIG = {
  digidine: {
    gradient: "from-cyan-500/20 via-slate-900 to-purple-600/20",
    icon: UtensilsCrossed,
    iconColor: "text-cyan-400",
    bars: ["#00f2fe", "#a855f7", "#10b981", "#f59e0b"],
    label: "Order Dashboard",
  },
  ml: {
    gradient: "from-emerald-500/20 via-slate-900 to-cyan-600/15",
    icon: Brain,
    iconColor: "text-emerald-400",
    bars: ["#10b981", "#06b6d4", "#a855f7", "#f59e0b"],
    label: "Model Analytics",
  },
  dashboard: {
    gradient: "from-purple-500/20 via-slate-900 to-emerald-600/15",
    icon: Sprout,
    iconColor: "text-purple-400",
    bars: ["#a855f7", "#10b981", "#00f2fe", "#fb923c"],
    label: "Farm Overview",
  },
  portfolio: {
    gradient: "from-cyan-500/15 via-slate-900 to-purple-500/20",
    icon: Layout,
    iconColor: "text-cyan-400",
    bars: ["#00f2fe", "#a855f7", "#ffffff", "#10b981"],
    label: "Portfolio UI",
  },
  arcade: {
    gradient: "from-amber-500/20 via-slate-900 to-orange-600/15",
    icon: Gamepad2,
    iconColor: "text-amber-400",
    bars: ["#f59e0b", "#fb923c", "#ef4444", "#a855f7"],
    label: "Game Hub",
  },
  crud: {
    gradient: "from-orange-500/15 via-slate-900 to-amber-600/15",
    icon: Users,
    iconColor: "text-orange-400",
    bars: ["#fb923c", "#f59e0b", "#00f2fe", "#10b981"],
    label: "Admin Panel",
  },
  ai: {
    gradient: "from-purple-500/20 via-slate-900 to-cyan-500/15",
    icon: Sparkles,
    iconColor: "text-purple-400",
    bars: ["#a855f7", "#00f2fe", "#10b981", "#f59e0b"],
    label: "Study Engine",
  },
};

const ProjectPreview = ({ variant = "portfolio", className = "", featured = false }) => {
  const config = PREVIEW_CONFIG[variant] || PREVIEW_CONFIG.portfolio;
  const Icon = config.icon;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.06] bg-slate-950/80 ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient}`} />
      <div className="absolute inset-0 bg-grid-cyber opacity-40" />

      {/* Mock browser chrome */}
      <div className="relative z-10 flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-slate-950/60 backdrop-blur-sm">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-3 text-[9px] font-mono text-slate-500 truncate">
          {config.label}
        </span>
      </div>

      {/* Mock UI content */}
      <div className="relative z-10 p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center ${config.iconColor}`}
            >
              <Icon size={featured ? 18 : 14} />
            </div>
            <div>
              <div className="h-2 w-16 sm:w-24 bg-white/10 rounded-full mb-1.5" />
              <div className="h-1.5 w-10 sm:w-14 bg-white/[0.06] rounded-full" />
            </div>
          </div>
          <div className="hidden sm:flex gap-1.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-lg bg-white/[0.03] border border-white/[0.05]" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {config.bars.map((color, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0.4 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-md origin-bottom"
              style={{
                height: featured ? `${40 + i * 14}px` : `${28 + i * 10}px`,
                background: `linear-gradient(to top, ${color}40, ${color}15)`,
                border: `1px solid ${color}25`,
              }}
            />
          ))}
        </div>

        <div className="space-y-2 mt-1">
          {[0.9, 0.7, 0.5].map((w, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full bg-white/[0.06]"
              style={{ width: `${w * 100}%` }}
            />
          ))}
        </div>
      </div>

      {/* Scanline overlay */}
      <div className="absolute inset-0 hologram-scanlines opacity-20 pointer-events-none z-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default ProjectPreview;
