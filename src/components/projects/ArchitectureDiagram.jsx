import { useState } from "react";
import { Network } from "lucide-react";

const FLOW_TABS = [
  { key: "system", label: "System Flow" },
  { key: "api", label: "API Flow" },
  { key: "database", label: "Database" },
  { key: "deploy", label: "Deployment" },
];

const FlowSvg = ({ nodes, accent = "#00D4FF", secondary = "#7B61FF" }) => {
  if (!nodes?.length) return null;
  const w = 560;
  const h = 88;
  const pad = 28;
  const boxW = Math.min(96, (w - pad * 2) / nodes.length - 12);
  const gap = (w - pad * 2 - boxW * nodes.length) / Math.max(nodes.length - 1, 1);
  const cy = h / 2;

  const positions = nodes.map((_, i) => ({
    x: pad + i * (boxW + gap) + boxW / 2,
    y: cy,
  }));

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Architecture flow diagram">
      <defs>
        <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {positions.slice(0, -1).map((p, i) => {
        const n = positions[i + 1];
        return (
          <line
            key={`e-${i}`}
            x1={p.x + boxW / 2 - 4}
            y1={p.y}
            x2={n.x - boxW / 2 + 4}
            y2={n.y}
            stroke="url(#archGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.7"
          />
        );
      })}
      {nodes.map((node, i) => {
        const p = positions[i];
        return (
          <g key={node.id}>
            <rect
              x={p.x - boxW / 2}
              y={p.y - 22}
              width={boxW}
              height={44}
              rx="10"
              fill="rgba(17,24,39,0.85)"
              stroke={i % 2 === 0 ? accent : secondary}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <text
              x={p.x}
              y={p.y - 2}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="10"
              fontFamily="Fira Code, monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
            {node.sub ? (
              <text
                x={p.x}
                y={p.y + 12}
                textAnchor="middle"
                fill="#64748b"
                fontSize="8"
                fontFamily="Fira Code, monospace"
              >
                {node.sub}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

const ArchitectureDiagram = ({
  diagram,
  accentColor = "#00D4FF",
  secondaryAccent = "#7B61FF",
  architecture = [],
}) => {
  const [tab, setTab] = useState("system");
  if (!diagram) return null;

  const nodes = diagram[tab] || diagram.system || [];

  return (
    <div className="glass-cyber-card rounded-[20px] p-4 sm:p-5 border border-white/[0.08] bg-[#111827]/40 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h4 className="text-[11px] font-bold font-mono uppercase tracking-wider text-[#7B61FF] flex items-center gap-1.5">
          <Network size={13} />
          Architecture Viewer
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {FLOW_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border transition-all duration-300 ${
                tab === t.key
                  ? "border-[#00D4FF]/40 bg-[#00D4FF]/12 text-[#00D4FF]"
                  : "border-white/[0.08] bg-white/[0.02] text-slate-500 hover:text-slate-300 hover:border-white/15"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.06] bg-[#0B1220]/50 px-2 py-3 mb-4 overflow-x-auto">
        <FlowSvg nodes={nodes} accent={accentColor} secondary={secondaryAccent} />
      </div>

      {architecture.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {architecture.map((item) => (
            <li
              key={item}
              className="text-[12px] text-slate-400 leading-snug border border-white/[0.05] rounded-lg px-2.5 py-2 bg-white/[0.02]"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ArchitectureDiagram;
