/** The paper plane that travels down the page and opens into a letter at Contact. */
export function Flight({ delivered = false }) {
  return (
    <svg aria-hidden="true" className={delivered ? "fold delivered" : "fold"} viewBox="0 0 120 100">
      <g className="plane">
        <path fill="#c58647" d="M38 51 44 91 65 65 115 6Z" />
        <path fill="#76411e" d="M44 91 55 60 70 71Z" />
        <path fill="#fff0c8" d="M3 39 115 6 38 51Z" />
        <path fill="#f7bb70" d="M55 60 115 6 94 93Z" />
        <path fill="#ffdb9c" d="M55 60 115 6 86 75Z" />
        <path fill="none" stroke="#fff4ca" d="M38 51 115 6 55 60" />
      </g>
      <g className="letter">
        <rect x="9" y="17" width="102" height="68" rx="4" fill="#e4a862" />
        <path d="M9 85 60 42 111 85" fill="#facc85" />
        <path d="M9 17 60 59 111 17" fill="#fff1ce" />
      </g>
    </svg>
  );
}
