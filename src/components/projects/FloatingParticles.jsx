import { motion } from "framer-motion";

const PARTICLES = [
  { color: "bg-cyan-400/20", size: 4, left: "8%", top: "12%", duration: 22 },
  { color: "bg-purple-400/25", size: 6, left: "85%", top: "18%", duration: 28 },
  { color: "bg-cyan-400/15", size: 3, left: "72%", top: "55%", duration: 20 },
  { color: "bg-purple-500/20", size: 5, left: "15%", top: "68%", duration: 26 },
  { color: "bg-emerald-400/15", size: 4, left: "45%", top: "80%", duration: 24 },
  { color: "bg-cyan-500/15", size: 7, left: "92%", top: "72%", duration: 30 },
  { color: "bg-purple-400/10", size: 2, left: "30%", top: "25%", duration: 18 },
  { color: "bg-cyan-400/10", size: 3, left: "60%", top: "35%", duration: 21 },
];

const FloatingParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
    {PARTICLES.map((p, i) => (
      <motion.div
        key={i}
        className={`absolute rounded-full ${p.color} blur-[1px]`}
        style={{
          width: p.size,
          height: p.size,
          left: p.left,
          top: p.top,
        }}
        animate={{
          y: [-20, 20, -20],
          x: [-12, 12, -12],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: p.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default FloatingParticles;
