import { ChevronsRight, MousePointer2, TrainFront } from "lucide-react";
import { Flight } from "@/components/background/PaperPlane";
import Signature from "../Signature";
import Departure from "./Departure";
import "./opening.css";

function Monogram() {
  return (
    <svg viewBox="0 0 58 44" className="op-monogram">
      <path pathLength="1" d="M3 39 21 5l18 34M10 27h19M50 9c-5-7-21-5-21 4 0 10 23 7 23 18 0 9-13 11-21 6" />
    </svg>
  );
}

function Studio() {
  return (
    <div className="op-studio">
      <div className="op-page">
        <div className="op-bar">
          <Monogram /><span>Journey pass</span><TrainFront /> Dombivli
        </div>
        <div className="op-stub"><div /></div>
        <svg className="op-track" viewBox="0 0 580 230" fill="none" stroke="currentColor">
          <path d="M0 215Q258 203 350 147T580 102M0 226Q258 209 350 151T580 109" strokeWidth="3" />
          <path d="M135 230Q278 212 360 166T580 125" strokeWidth="18" strokeDasharray="3 11" />
          <path d="M320 94V61L366 22L402 52L421 38L490 88L530 51L580 64V206H320Z" fill="currentColor" opacity=".12" stroke="none"/>
          <g transform="translate(333 87) rotate(-12)" strokeWidth="2">
            <path d="M0 61L8 12Q12 0 27 0H260V62H0Z" fill="#fff3d8"/>
            <path d="M4 44H260M2 49H260M10 29L15 10H38V29ZM49 0V62M129 0V62M209 0V62" />
            {[58,138,218].map(x => <path key={x} transform={`translate(${x} 10)`} d="M0 0h12v20H0zM17 0h12v20H17zM34 0h12v20H34zM51 0h12v20H51z" fill="currentColor"/>)}
            <circle cx="22" cy="38" r="3" />
          </g>
        </svg>
        <svg className="op-sketch" viewBox="0 0 640 360" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path pathLength="1" d="M46 110h210v33H46zM46 159h274v42H46zM46 240h155v38H46z" />
          <path pathLength="1" d="M404 82h168v224H404zM404 82l168 224M572 82 404 306" />
        </svg>
        <div className="op-signature">Aniketh M.<Signature className="op-script" /><small>Java Full Stack Developer</small></div>
        <div className="op-enter">My journey <Flight /></div>
      </div>
      <div className="op-print">
        <img src="/aniketh_profile.webp" alt="" width="800" height="1067" draggable="false" />
        <div className="op-stamp"><Flight /></div>
      </div>
      <MousePointer2 className="op-pointer" fill="#003e33" stroke="#fffcef" />
      <span className="op-click" />
    </div>
  );
}

const Opening = ({ onSkip }) => (
  <div className="op" data-op>
    <div className="op-film" aria-hidden="true">
      <Departure />
      <div className="op-dusk" />
      <Studio />
      <div className="op-caption op-second">I build <em>software,</em></div>
      <div className="op-caption op-third">mostly <em>in Java.</em></div>
      <div className="op-caption op-title">
        <div className="op-seal">
          <Monogram />
          <svg viewBox="0 0 120 120" className="op-rings">
            <circle pathLength="1" cx="60" cy="60" r="57" />
            <circle pathLength="1" cx="60" cy="60" r="52" />
          </svg>
        </div>
        Welcome to <em>my portfolio.</em>
      </div>
    </div>
    <div className="op-progress" aria-hidden="true" />
    <button type="button" className="btn btn-clear op-skip" onClick={onSkip}>
      Skip intro <ChevronsRight aria-hidden="true" />
    </button>
  </div>
);

export default Opening;
