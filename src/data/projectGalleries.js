/** Authentic screenshots. Only URLs live here, and only the lazy case-study chunk imports them. */
const GLOBS = {
  virtual_bank: import.meta.glob("../assets/images/projects/virtual-bank/*.webp", { eager: true, import: "default", query: "?url" }),
  tradeflow: import.meta.glob("../assets/images/projects/tradeflow/*.webp", { eager: true, import: "default", query: "?url" }),
  grand_azure: import.meta.glob("../assets/images/projects/grand-azure/*.webp", { eager: true, import: "default", query: "?url" }),
  game_forge: import.meta.glob("../assets/images/projects/game-forge/*.webp", { eager: true, import: "default", query: "?url" }),
  digidine: import.meta.glob("../assets/images/projects/digidine/0*.webp", { eager: true, import: "default", query: "?url" }),
  ocuvision: import.meta.glob("../assets/images/projects/ocuvision/*.webp", { eager: true, import: "default", query: "?url" }),
  agrove: import.meta.glob("../assets/images/projects/agrove/*.webp", { eager: true, import: "default", query: "?url" }),
  car_insurance: import.meta.glob("../assets/images/projects/car-insurance/0*.webp", { eager: true, import: "default", query: "?url" }),
  grade_tracker: import.meta.glob("../assets/images/projects/grade-tracker/*.webp", { eager: true, import: "default", query: "?url" }),
  academic_ai: import.meta.glob("../assets/images/projects/academic-ai/*.webp", { eager: true, import: "default", query: "?url" }),
};

const CAPTIONS = {
  virtual_bank: ["Home page", "Feature overview", "Sign in", "Open an account", "Deposit with PIN", "Check a transfer", "Transfer done", "Receipt", "Virtual card", "Dashboard"],
  tradeflow: ["Market and order ticket", "Watchlist and alerts", "Portfolio", "Conditional orders", "Performance analytics", "Strategy Lab"],
  grand_azure: ["Today, in the browser", "Today, on the desktop", "Home page", "Reservation calendar", "Rooms", "Front desk, desktop", "Billing, desktop", "Invoice"],
  agrove: ["Crop advice", "Activity log", "Home page", "Farmer dashboard"],
  digidine: ["Menu", "Cart", "Pickup code", "Staff order queue", "Live order status", "Admin dashboard", "Sales and orders", "Managing the menu"],
  car_insurance: ["Employee dashboard", "Low-risk driver", "High-risk driver", "Claim check", "History", "Analytics"],
  grade_tracker: ["Dashboard", "Import from a sheet", "Leaderboard", "Students"],
  academic_ai: ["Ask a question", "Study order", "Repeated questions"],
  ocuvision: ["Home page", "Photo datasets", "How the app works"],
  game_forge: ["Lobby", "Redline Bay", "Sky Courier", "Lotus Crossing", "Tidebreak", "Jade Ruins", "Store", "Mastery", "Daily challenges"],
};

export function getProjectGallery(projectId) {
  const files = GLOBS[projectId] || {};
  return Object.keys(files)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key, i) => ({ src: files[key], caption: CAPTIONS[projectId]?.[i] || `Screen ${i + 1}` }));
}
