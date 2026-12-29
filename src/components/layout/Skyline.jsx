// Both ends of the journey share the same local train. Keep SVG references per scene.
export default function Skyline({ id, className }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 1440 240">
      <defs>
        <linearGradient id={`${id}-coach`} x2="0" y2="1">
          <stop stopColor="#fff4c6" /><stop offset=".12" stopColor="#a89c80" />
          <stop offset=".22" stopColor="#e3cd9a" /><stop offset=".62" stopColor="#e7bc83" />
          <stop offset=".63" stopColor="#ae4141" /><stop offset=".85" stopColor="#792938" />
          <stop offset=".86" stopColor="#d6b583" /><stop offset="1" stopColor="#635345" />
        </linearGradient>
        <linearGradient id={`${id}-beam`}>
          <stop stopColor="#fff2b2" stopOpacity=".72" /><stop offset="1" stopColor="#ffe0a8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="white" /><stop offset=".15" stopColor="#ffd37d" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffad45" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-window`} width="19" height="20" patternUnits="userSpaceOnUse">
          <rect width="16" height="19" rx="2" fill="#342725" />
          <rect x="1" y="1" width="14" height="16" rx="1" fill="#ffe5a2" />
          <path d="M1 17Q1 10 8 10T15 17M1 6H15" stroke="#654431" fill="#634532" />
          <circle cx="8" cy="9" r="3" fill="#54342a" />
        </pattern>
        <g id={`${id}-car`}>
          <path d="M0 43H206V56H0Z" fill="#101d22"/>
          <rect width="202" height="51" rx="6" fill={`url(#${id}-coach)`} />
          <path d="M0 6H202M0 44H202" stroke="#694737" />
          <rect width="190" height="19" fill={`url(#${id}-window)`} transform="translate(6 10)" />
          {[44,139].map(x => (
            <g key={x} transform={`translate(${x} 8)`}>
              <rect width="23" height="41" fill="#393533" stroke="#c48a59" strokeWidth="3" />
              <path d="M3 4h7v17H3zM13 4h7v17h-7z" fill="#ffdc91" />
              <path d="M11 0v40" stroke="#ae8660"/>
            </g>
          ))}
          <path d="M26 0v-4h41v4M124 0v-4h26v4" fill="#263334" />
        </g>
        <pattern id={`${id}-bridge`} width="188" height="100" patternUnits="userSpaceOnUse">
          <path d="M0 0H188V100H176V78C176 5 12 5 12 78V100H0Z" fill="#071c20" />
          <path d="M6 87C6 0 182 0 182 87M0 8H188" stroke="#345150" strokeWidth="3" fill="none" />
        </pattern>
        <pattern id={`${id}-wires`} width="360" height="240" patternUnits="userSpaceOnUse">
          <path d="M0 42Q180 68 360 42M0 58H360M60 42H126L60 19M120 42V58M244 54V58" stroke="#0e292b" strokeWidth="2" fill="none" />
          <path d="M58 10V142H64V10Z" fill="#0e292b" />
        </pattern>
      </defs>
      <path fill={`url(#${id}-wires)`} d="M0 0H1440V143H0Z"/>
      <g className="op-train">
        {[0,206,412,618].map(x => <use key={x} href={`#${id}-car`} x={x} y="84" />)}
        <path d="M646 84l23-13-19-12h29M235 84l23-13-19-12h29" stroke="#293336" strokeWidth="3" fill="none" />
        <path d="M807 84H830Q842 85 849 134H807Z" fill="#efaa39" />
        <path d="M812 90h19l7 19h-26Z" fill="#102931" />
        <path d="M847 122l175-35v53H847Z" fill={`url(#${id}-beam)`} />
        <circle cx="846" cy="122" r="36" fill={`url(#${id}-light)`} />
        <circle cx="846" cy="122" r="4" fill="#fffbd4" />
      </g>
      <path d="M0 139H1440V240H0Z" fill={`url(#${id}-bridge)`}/>
      <path d="M0 139H1440" stroke="#9f845c" strokeWidth="3" />
      <path d="M0 153H1440" stroke="#ffda87" strokeWidth="4" strokeDasharray="4 90" />
    </svg>
  );
}
