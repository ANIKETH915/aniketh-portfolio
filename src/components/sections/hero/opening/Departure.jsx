import city from "@/assets/images/intro-city.webp";
import { Flight } from "@/components/background/PaperPlane";
import Skyline from "@/components/layout/Skyline";

export default function Departure() {
  return (
    <div className="op-departure">
      <img className="op-city" src={city} alt="" fetchPriority="high" />
      <Skyline id="op" className="op-rail" />
      <div className="op-caption op-first">
        <small>Dombivli, India</small>
        Hi, I'm <em>Aniketh.</em>
      </div>
      <svg className="op-route" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <path pathLength="1" d="M-90 335 C145 358 220 189 410 231 S720 358 837 192 Q924 68 1100 -22" />
      </svg>
      <div className="op-flight"><Flight /></div>
    </div>
  );
}
