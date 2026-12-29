// Sample the same curve as the ink trail. The plane banks with the tangent
// without needing a JavaScript callback on every frame.
function flightFrames(path) {
  const length = path.getTotalLength();
  const ratio = window.innerHeight / window.innerWidth * 2;
  return Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    const point = path.getPointAtLength(length * t);
    const ahead = path.getPointAtLength(length * t + 1);
    const angle = Math.atan2((ahead.y - point.y) * ratio, ahead.x - point.x);
    const roll = 28 + (i === 80 ? -35 : angle * 180 / Math.PI);
    return {
      opacity: Math.min(1, t * 15, (1 - t) * 12),
      transform: `translate(${point.x / 10}vw,${point.y / 5}vh) translate(-50%,-50%) rotate(${roll}deg) scale(${.56 + t * t * 1.1})`,
    };
  });
}

// One shared clock keeps the train, drawing, cursor and final reveal in sync.
export function startIntro(root) {
  const animations = [];
  const ease = "cubic-bezier(.2,.72,.2,1)";
  const play = (selector, delay, duration, frames, easing = "linear") => {
    const el = selector === ".nav" ? document.querySelector(selector) : root.querySelector(selector);
    if (el) animations.push(el.animate(frames, { delay, duration, easing, fill: "both" }));
  };
  const caption = (selector, start, duration) => play(selector, start, duration, [
    { opacity: 0, transform: "translateY(22px) scale(.96)", easing: ease },
    { opacity: 1, transform: "none", offset: .24 },
    { opacity: 1, transform: "scale(1.025)", offset: .79 },
    { opacity: 0, transform: "translateY(-18px) scale(1.055)" },
  ]);
  const draw = (selector, start, duration) =>
    play(selector, start, duration, { strokeDashoffset: [1, 0] }, "ease-in-out");

  play(".op-progress", 0, 14300, { transform: ["scaleX(0)", "scaleX(1)"] });
  play(".op-city", 0, 4600, { transform: ["scale(1.09)", "scale(1)"] }, ease);
  play(".op-train", 0, 4490, { transform: ["translateX(-860px)", "translateX(1460px)"] });
  caption(".op-first", 100, 3800);
  play(".op-first small", 120, 900, { opacity: [0,1], letterSpacing: [".48em",".26em"] }, ease);
  play(".op-flight", 340, 3910, flightFrames(root.querySelector(".op-route path")));
  play(".op-route path", 340, 3910, { strokeDashoffset: [.25,-.75], opacity: [0,.65,.6,0] });
  play(".op-departure", 3750, 960, { opacity: [1,0], transform: ["none","scale(1.13)"] }, "ease-in-out");

  // The sketch fills in like a railway pass, then gets stamped.
  play(".op-dusk", 3750, 6870, { opacity: [0,1,1,1,1,1,1,0], transform: ["scale(1.13)","scale(1)"] });
  caption(".op-second", 4260, 2780);
  caption(".op-third", 7070, 3120);
  play(".op-studio", 4030, 6550, [
    { transform: "perspective(1200px) rotateX(36deg) rotateY(-15deg) translateY(36%) scale(.68)", opacity: 0, easing: ease },
    { transform: "perspective(1200px) rotateX(6deg) rotateY(-7deg) scale(.95)", opacity: 1, offset: .17 },
    { transform: "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)", opacity: 1, offset: .88, easing: "ease-in" },
    { transform: "scale(1.22)", opacity: 0 },
  ]);
  draw(".op-bar .op-monogram path", 4360, 950);
  play(".op-track", 5250, 2150, { clipPath: ["inset(0 100% 0 0)", "inset(0)"] }, ease);
  play(".op-stamp", 8120, 510, [
    { opacity: 0, transform: "scale(2.1) rotate(24deg)" },
    { opacity: 1, transform: "scale(.88)", offset: .67 },
    { opacity: 1, transform: "scale(1)" },
  ]);
  draw(".op-sketch", 4580, 1280);
  play(".op-sketch", 5770, 1980, { opacity: [1,.3,0] });
  play(".op-signature", 5830, 660, { clipPath: ["inset(0 100% 0 0)", "inset(0)"] }, ease);
  play(".op-enter", 6640, 540, { opacity: [0,1], transform: ["translateY(26%)","none"] }, ease);
  play(".op-print", 6450, 1680, [
    { opacity: 0, transform: "translate(76%,-23%) rotate(15deg) scale(.83)" },
    { opacity: 1, transform: "translate(64%,-18%) rotate(14deg) scale(.94)", offset: .27, easing: "ease-in-out" },
    { opacity: 1, transform: "translate(-3%,2%) rotate(2deg)", offset: .86, easing: ease },
    { opacity: 1, transform: "rotate(5deg)" },
  ]);
  const cursor = (x,y,offset,scale = 1) => ({
    transform: `translate(${x}cqw,${y}cqw) scale(${scale})`,
    offset: (offset - 4840) / 5050,
    opacity: offset === 4840 || offset === 9890 ? 0 : 1,
    easing: "ease-in-out",
  });
  play(".op-pointer", 4840, 5050, [
    cursor(8,42,4840), cursor(9,18,5360), cursor(47,28,5990),
    cursor(97,17,6904,.84), cursor(79,23,7895), cursor(79,22,8130),
    cursor(23,44,9320), cursor(23,44,9550,.8), cursor(23,44,9890),
  ]);
  play(".op-enter", 9420, 340, { scale: [1,.92,1] });
  play(".op-click", 9510, 560, { opacity: [0,1,0], scale: [.2,1,3.2] }, ease);

  caption(".op-title", 10350, 3030);
  draw(".op-rings", 10350, 1150);
  draw(".op-title path", 10530, 1120);
  play(".op-seal", 10350, 1600, { transform: ["rotate(-20deg) scale(.62)","none"] }, ease);
  play(".op-film", 12800, 1040, { opacity: [1,0] }, "ease-in-out");
  play(".op-skip", 13000, 650, { opacity: [1,0] });
  [".nav", ".hero-figure", ".hero-name", ".hero-roles", ".hero-about", ".hero-actions", ".hero-links"]
    .forEach((selector,i) => play(selector, 13000 + i*90, 760, {
      opacity: [0,1], transform: [i ? "translateY(18px)" : "translateY(-12px)", "none"],
    }, ease));
  play(".hero-plane", 13400, 900, {
    opacity: [0,1], transform: ["translate(-120%,90%) rotate(-18deg) scale(.55)", "rotate(6deg)"],
  }, ease);
  for (let i = 0; i < 4; i++) {
    draw(".op-script path:nth-of-type(" + (i+1) + ")", 6070 + 242*i, 300);
    draw(".hero-signature path:nth-of-type(" + (i+1) + ")", 13200 + 245*i, 320);
  }
  play(".hero-signature circle", 13600, 120, { opacity: [0,1] });
  return animations;
}
