import { FaJava } from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiFirebase,
  SiPython,
  SiTailwindcss,
  SiExpress,
  SiThreedotjs,
  SiPandas,
  SiNumpy,
  SiMysql,
} from "react-icons/si";
import { Sparkles, Shield, CreditCard } from "lucide-react";

const TECH_ICON_MAP = {
  React: { icon: SiReact, color: "text-[#61DAFB]" },
  "React.js": { icon: SiReact, color: "text-[#61DAFB]" },
  "Node.js": { icon: SiNodedotjs, color: "text-[#339933]" },
  MongoDB: { icon: SiMongodb, color: "text-[#47A248]" },
  Firebase: { icon: SiFirebase, color: "text-[#FFCA28]" },
  Python: { icon: SiPython, color: "text-[#3776AB]" },
  LightGBM: { icon: SiPython, color: "text-[#10b981]" },
  "Scikit-Learn": { icon: SiPython, color: "text-[#F7931E]" },
  Java: { icon: FaJava, color: "text-[#F89820]" },
  "Java Swing": { icon: FaJava, color: "text-[#F89820]" },
  MySQL: { icon: SiMysql, color: "text-[#4479A1]" },
  JDBC: { icon: SiMysql, color: "text-[#4479A1]" },
  Pandas: { icon: SiPandas, color: "text-[#150458]" },
  NumPy: { icon: SiNumpy, color: "text-[#013243]" },
  Express: { icon: SiExpress, color: "text-[#ffffff]" },
  JWT: { icon: Shield, color: "text-[#00f2fe]" },
  Razorpay: { icon: CreditCard, color: "text-[#3395FF]" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "text-[#06B6D4]" },
  "Three.js": { icon: SiThreedotjs, color: "text-[#ffffff]" },
  "Framer Motion": { icon: Sparkles, color: "text-[#ffffff]" },
  Lenis: { icon: SiReact, color: "text-[#00f2fe]" },
  Multithreading: { icon: FaJava, color: "text-[#F89820]" },
};

const TechBadge = ({ name, size = "sm" }) => {
  const config = TECH_ICON_MAP[name];
  const Icon = config?.icon;
  const sizeClasses =
    size === "lg"
      ? "text-[10px] px-3 py-1.5 gap-2"
      : "text-[9px] px-2.5 py-1 gap-1.5";

  return (
    <span
      className={`inline-flex items-center font-mono ${sizeClasses} rounded-lg border border-white/[0.06] bg-white/[0.02] text-slate-300 transition-all duration-300 hover:border-cyan-500/30 hover:bg-cyan-500/[0.06] hover:text-white hover:shadow-[0_0_12px_rgba(6,182,212,0.12)] group/badge`}
    >
      {Icon && (
        <Icon
          className={`${config.color} shrink-0 transition-transform duration-300 group-hover/badge:scale-110`}
          size={size === "lg" ? 14 : 11}
        />
      )}
      <span>{name}</span>
    </span>
  );
};

export default TechBadge;
