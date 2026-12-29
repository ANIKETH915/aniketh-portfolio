import {
  BookOpen, Car, ChartCandlestick, Gamepad2, GraduationCap, Hotel, Landmark,
  ScanEye, Sprout, Utensils, Check, Play, ExternalLink, ArrowUpRight,
} from "lucide-react";
import { useState } from "react";
import { COVERS, VIDEOS } from "@/data/projectCovers";
import "./story.css";

const photos = import.meta.glob("../../../assets/images/projects/stories/*.webp", {
  eager: true, import: "default",
});

// Each spread follows one task. Screen indexes point into the original lightbox gallery.
const stories = {
  digidine: {
    logo: Utensils, title: "Order before you reach the canteen",
    intro: "You order from your phone and the waiter sees it straight away. When it’s ready, show the pickup code and take your food.",
    flow: ["Order status", "Order placed", "Preparing", "Ready for pickup", "Collected"],
    shots: [[0, "The menu, with prices."], [3, "New orders show up here for the waiter."], [6, "The day’s orders and sales, for the admin."]],
  },
  virtual_bank: {
    logo: Landmark, title: "Send money and see where it goes",
    intro: "Send ₹500 to another user and it leaves your account and reaches theirs, both at once. You get a receipt at the end.",
    flow: ["Send money", "Choose recipient", "Review amount", "Confirm PIN", "Get receipt"],
    shots: [[9, "Your balance and latest payments."], [5, "One last look before you send."], [8, "Lost the card? Freeze it here."]],
  },
  tradeflow: {
    logo: ChartCandlestick, title: "Practise trading with virtual cash",
    intro: "You start with ₹1,00,000 that isn’t real. Say what price you want to buy at, and the order goes through when the stock gets there.",
    flow: ["Limit order", "Select stock", "Set limit", "Wait for price", "Trade filled"],
    shots: [[0, "The chart, with the order form next to it."], [2, "What you own and how it’s doing."], [5, "Try a strategy on past prices first."]],
  },
  grand_azure: {
    logo: Hotel, title: "One hotel, two apps",
    intro: "The front desk can work in the browser or in the Java desktop app. Whatever you change in one shows up in the other.",
    flow: ["Guest stay", "Reserved", "Checked in", "Bill settled", "Checked out"],
    shots: [[3, "Two weeks of bookings, room by room."], [5, "Check-in on the desktop app."], [7, "The bill a guest takes home."]],
  },
  game_forge: {
    logo: Gamepad2, title: "Five games, one account",
    intro: "Racing, flying, road crossing, table tennis and snake. I drew all of it in plain Java, without a game engine.",
    flow: ["Player progress", "Pick a game", "Finish a round", "Earn coins", "Unlock a skin"],
    shots: [[0, "Pick a game from here."], [1, "Redline Bay, the racing game."], [6, "Buy skins with the coins you’ve won."]],
  },
  ocuvision: {
    logo: ScanEye, title: "Grading eye photos with a trained model",
    intro: "Give it a photo of the retina and it grades it for diabetic retinopathy. It got 83.8% of the 542 test photos right.",
    flow: ["Eye photo", "Sign in", "Upload photo", "Get the grade", "Save PDF"],
    shots: [[0, "You sign in from here."], [1, "The photo collections I looked at."], [2, "The three steps, start to finish."]],
  },
  agrove: {
    logo: Sprout, title: "A farm diary on the web",
    intro: "Write down what you did on the farm each day and look it up later. There’s also a page with advice for your crops.",
    flow: ["Farm journal", "Open farm", "Log activity", "Review notes", "Check advice"],
    shots: [[3, "The first page a farmer sees."], [1, "Every day’s work, in one list."], [0, "Advice for each crop."]],
  },
  car_insurance: {
    logo: Car, title: "Driver risk and claim checks",
    intro: "An insurance office can check two things here: how risky a driver is, and if a claim is likely to be approved.",
    flow: ["Claim review", "Enter details", "Run model", "Review estimate", "Save PDF"],
    shots: [[1, "A driver with a low risk score."], [3, "The model’s answer for one claim."], [4, "All the earlier checks."]],
  },
  grade_tracker: {
    logo: GraduationCap, title: "From a mark sheet to class results",
    intro: "Upload the marks as an Excel or CSV file and the app works out the grades, the pass rate and the toppers.",
    flow: ["Class results", "Add students", "Import marks", "Check grades", "See rankings"],
    shots: [[1, "Check the sheet before saving it."], [0, "Pass rate and grades for the class."], [2, "Who scored the most."]],
  },
  academic_ai: {
    logo: BookOpen, title: "Which questions keep coming?",
    intro: "Upload old papers and it shows the questions that repeat, even if the wording is different. Then ask it anything from your notes.",
    flow: ["Exam prep", "Upload papers", "Find repeats", "Plan revision", "Ask a question"],
    shots: [[2, "Questions that came more than once."], [1, "What to study first."], [0, "Ask, and get an answer from your notes."]],
  },
};

function Recording({ id, title }) {
  const [started, setStarted] = useState(false);
  const { src, duration } = VIDEOS[id];
  return (
    <div className="spread-movie">
      {started ? (
        <video controls muted autoPlay playsInline tabIndex={0} src={src} aria-label={title + " recorded walkthrough"}
          ref={el => el?.focus({ preventScroll: true })} />
      ) : (
        <button type="button" aria-label={`Play ${title} walkthrough, ${duration}`}
          onClick={event => {
            event.currentTarget.parentElement.scrollIntoView({ block: "nearest" });
            setStarted(true);
          }}>
          <img src={COVERS[id]} alt="" />
          <span className="movie-play"><Play fill="currentColor" /></span>
          <span className="movie-time">{duration}</span>
        </button>
      )}
    </div>
  );
}

export default function ProjectStory({ project, gallery, onShot }) {
  const { id, title, live, note } = project;
  const { logo: Logo, title: headline, intro, flow, shots } = stories[id];
  const video = VIDEOS[id];
  return (
    <div className="spread">
      <header className="spread-hero">
        <img className="spread-art" alt="" src={photos[`../../../assets/images/projects/stories/${id}.webp`]} />
        <div className="spread-copy">
          <span className="spread-type"><Logo aria-hidden="true" />{project.subtitle}</span>
          <h2 id="study-title">{title}</h2>
          <p className="spread-title">{headline}</p>
          <p>{intro}</p>
          {(live || !video) && <div className="spread-links">
            {live ? <a href={live} target="_blank" rel="noopener noreferrer"><ExternalLink />Visit website</a>
              : <button type="button" onClick={() => onShot(shots[0][0])}><ArrowUpRight />View screens</button>}
          </div>}
          {note && <small>{note}</small>}
        </div>
        <div className="spread-phone" aria-hidden="true">
          <Logo />
          <strong>{flow[0]}</strong>
          {flow.slice(1).map(step => <span key={step}><Check />{step}</span>)}
        </div>
      </header>
      <div className={video ? "spread-media" : undefined}>
        {video && <Recording id={id} title={title} />}
        <div className="spread-scenes">
          {shots.map(([index, caption]) => (
            <button key={index} type="button" onClick={() => onShot(index)}>
              <img src={gallery[index].src} alt="" />
              <strong>{gallery[index].caption}<ArrowUpRight aria-hidden="true" /></strong>
              {caption}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
