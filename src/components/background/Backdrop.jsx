import { useEffect, useRef } from "react";
import { startGlass } from "./startGlass";
import "./backdrop.css";
import "@/styles/theme.css";

/** The moving glass ribbons and drops behind the whole page. */
export default function Backdrop() {
  const field = useRef(null);
  useEffect(() => startGlass(field.current), []);

  return (
    <div className="strata" aria-hidden="true">
      <div ref={field} className="glass-field" />
      <div className="glass-drops">
        <i /><i /><i /><i /><i />
      </div>
    </div>
  );
}
