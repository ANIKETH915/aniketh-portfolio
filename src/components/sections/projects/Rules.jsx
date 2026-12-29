import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { Flight } from "@/components/background/PaperPlane";
import "./rules.css";

/*
 * One rule from each project, small enough to try on the page. They run on made-up
 * numbers and copy only the behaviour described in projectsData.js.
 */
const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Virtual Bank: a transfer keeps its key, so a repeated request is recognised. */
export function TransferRule() {
  const [sent, setSent] = useState(0);
  const moved = sent > 0;
  return (
    <div className="rule">
      <div className="pay" data-sent={moved || undefined}>
        <p><small>You</small><strong>{rupees(moved ? 4500 : 5000)}</strong></p>
        <span className="pay-way" aria-hidden="true">
          {sent > 0 && <i key={sent} className={sent === 1 ? "pay-first" : "pay-again"}><Flight /></i>}
          {sent > 1 && <b key={`gate-${sent}`} />}
        </span>
        <p><small>Riya</small><strong>{rupees(moved ? 1700 : 1200)}</strong></p>
      </div>
      <div className="rule-do">
        <button type="button" className="rule-act" onClick={() => setSent(sent + 1)}>{moved ? "Send the same ₹500 again" : "Send ₹500"}</button>
        {moved && <button type="button" className="rule-again" onClick={() => setSent(0)}><RotateCcw size={16} aria-hidden="true" /> Start over</button>}
      </div>
      <p className="rule-says" role="status">
        {sent === 0 && "Send it, then send it again, as if the page had frozen and you pressed twice."}
        {sent === 1 && "₹500 sent. Now try pressing it again."}
        {sent > 1 && `Request ${sent} is the same transfer, so nothing moved.`}
      </p>
    </div>
  );
}

const PRICES = [410, 380, 402, 455, 430, 470, 442];
const LAST = PRICES.at(-1);
const height = (price) => ((480 - price) / 120) * 100;

/** TradeFlow: every purchase changes the average cost, and the profit is counted from there. */
export function AverageRule() {
  const [bought, setBought] = useState([1]);
  const paid = bought.length ? bought.reduce((t, i) => t + PRICES[i], 0) / bought.length : 0;
  const gain = (LAST - paid) * bought.length;
  /* The label keeps to whichever end of the chart has no point under it. */
  const clear = (from) => Math.min(...PRICES.slice(from, from + 2).map((p) => Math.abs(p - paid + 10)));
  const side = clear(0) > clear(PRICES.length - 2) ? "left" : "right";
  const toggle = (i) => setBought(bought.includes(i) ? bought.filter((b) => b !== i) : [...bought, i]);
  return (
    <div className="rule">
      <div className="buy">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={PRICES.map((p, i) => `${i ? "L" : "M"}${((i + .5) / PRICES.length) * 100} ${height(p)}`).join("")} />
        </svg>
        {bought.length > 0 && <div className="buy-average" style={{ transform: `translateY(${height(paid)}%)` }}><span style={{ [side]: 0 }}>Your average {rupees(paid)}</span></div>}
        {PRICES.map((p, i) => (
          <button key={p} type="button" aria-pressed={bought.includes(i)} onClick={() => toggle(i)} aria-label={`One share at ${rupees(p)}`}
            style={{ left: `${((i + .5) / PRICES.length) * 100}%`, top: `${height(p)}%` }}>
            <i /><span>{p}</span>
          </button>
        ))}
      </div>
      <p className="rule-says" role="status">
        {bought.length === 0 ? "Tap a price to buy one share there." : (
          <>{bought.length} {bought.length === 1 ? "share" : "shares"} at {rupees(paid)} on average. At today’s {rupees(LAST)} you’re {gain >= 0 ? "up" : "down"} <strong>{rupees(Math.abs(gain))}</strong>. Tap another price to buy there too.</>
        )}
      </p>
    </div>
  );
}

const GUESTS = ["Online guest", "Front desk"];

/** Grand Azure: two bookings for one room and the same dates; whichever reaches the database first keeps it. */
export function LastRoomRule() {
  const [round, setRound] = useState(0);
  const [won, setWon] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const book = () => {
    window.clearTimeout(timer.current);
    setWon(null);
    setRound(round + 1);
    const first = Math.random() < .5 ? 0 : 1;
    timer.current = window.setTimeout(() => setWon(first), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750);
  };
  const running = round > 0 && won === null;
  return (
    <div className="rule">
      <div className="room" data-running={running || undefined}>
        {GUESTS.map((g, i) => (
          <p key={g} data-result={won === null ? undefined : won === i ? "won" : "lost"}>
            <strong>{g}</strong>
            <small>
              {won === null && (running ? "Booking…" : "Wants Room 204, tonight")}
              {won === i && <><Check size={15} aria-hidden="true" /> Room 204 is yours</>}
              {won === 1 - i && <><X size={15} aria-hidden="true" /> Already booked</>}
            </small>
          </p>
        ))}
        <span className="room-door" data-taken={won !== null || undefined} aria-hidden="true"><b>204</b></span>
      </div>
      <div className="rule-do">
        <button type="button" className="rule-act" onClick={book} disabled={running}>{won === null ? "Book from both at once" : "Try it again"}</button>
      </div>
      <p className="rule-says" role="status">
        {won === null ? "One room left, two people pressing Book in the same moment." : `${GUESTS[won]} got there first. The other sees “The room is already booked for these dates.”`}
      </p>
    </div>
  );
}

const RUN = 5000;
const metres = (n) => `${n.toLocaleString("en-IN")} m`;

/** Game Forge: a distance has to be possible in the time the round took. The limit is the one in TelemetryValidator.java. */
export function RoundRule() {
  const [seconds, setSeconds] = useState(12);
  const limit = seconds * 160 + 500;
  const fair = RUN <= limit;
  return (
    <div className="rule" data-fair={fair}>
      <label className="race">
        <span>A 5,000 m run in Redline Bay that took <strong>{seconds} seconds</strong></span>
        <input type="range" min="5" max="90" value={seconds} onChange={(e) => setSeconds(+e.target.value)} style={{ "--at": `${((seconds - 5) / 85) * 100}%` }}
          aria-valuetext={`${seconds} seconds`} />
      </label>
      <p className="rule-says" role="status">
        {fair ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
        {fair ? `The game allows up to ${metres(limit)} in that time, so the coins count.` : `The game allows ${metres(limit)} at most in that time. No coins for this one.`}
      </p>
    </div>
  );
}
