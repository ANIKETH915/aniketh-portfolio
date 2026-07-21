import digidineHero from "@/assets/images/projects/digidine-hero.png";
import agroveHero from "@/assets/images/projects/agrove-hero.png";

const DIGIDINE_DEMO = "https://www.youtube.com/embed/-EoYIJPeWZA";
const AGROVE_DEMO = "https://www.youtube.com/embed/tHF2T7WiEZI";

/** Eager-load + sort real project screenshots */
const loadShots = (globMap) =>
  Object.keys(globMap)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => globMap[key]);

const digidineShots = loadShots(
  import.meta.glob("../assets/images/projects/digidine/*.{png,jpg,jpeg,PNG,JPG,JPEG}", {
    eager: true,
    import: "default",
  })
);

const agroveShots = loadShots(
  import.meta.glob("../assets/images/projects/agrove/*.{png,jpg,jpeg,PNG,JPG,JPEG}", {
    eager: true,
    import: "default",
  })
);

const carInsuranceShots = loadShots(
  import.meta.glob(
    "../assets/images/projects/car-insurance/*.{png,jpg,jpeg,PNG,JPG,JPEG}",
    {
      eager: true,
      import: "default",
    }
  )
);

const digidineGallery = digidineShots.length > 0 ? digidineShots : [];
const agroveGallery = agroveShots.length > 0 ? agroveShots : [];
const carInsuranceGallery = carInsuranceShots.length > 0 ? carInsuranceShots : [];
const carInsuranceHero = carInsuranceGallery[0] || digidineHero;

export const PROJECTS = [
  {
    id: "digidine",
    title: "DigiDine",
    fullTitle: "DigiDine – Smart Restaurant Management Platform",
    categoryLabel: "Full Stack · SaaS",
    indexLabel: "01",
    identity: "flagship",
    mediaRatio: "tall",
    frame: "browser",
    tagline: "QR menus to kitchen to payment — one platform.",
    desc: "Restaurant SaaS that turns tables into digital storefronts—QR menus, live kitchen routing, Razorpay checkout, and loyalty in one platform.",
    overview:
      "A scalable MERN platform that digitizes restaurant operations with table-specific QR menus, live kitchen routing, Razorpay checkout, and loyalty rewards.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase", "JWT", "Razorpay"],
    highlights: ["QR ordering & kitchen sync", "Razorpay payments", "Multi-role dashboards"],
    cardImages: [digidineHero],
    heroImage: digidineHero,
    screenshots: digidineGallery,
    demoVideo: DIGIDINE_DEMO,
    walkthroughDesc:
      "End-to-end walkthrough: auth, dashboards, ordering, payments, and admin flows.",
    features: [
      "QR-driven digital menus with table-specific routing",
      "Real-time kitchen dashboard with live order pipelines",
      "Multi-role auth for customer, staff, kitchen, and admin",
      "Razorpay checkout with secure transaction flows",
      "Reward points for repeat visits",
      "Admin analytics for menu and ops insights",
    ],
    architecture: [
      "React SPA with role-based routing",
      "Express REST API with JWT + MongoDB",
      "Firebase realtime order sync",
      "Razorpay webhooks for payment state",
      "Modular menu, orders, kitchen, admin services",
    ],
    architectureFlow: [
      { label: "QR Menu", sub: "Customer" },
      { label: "React SPA", sub: "Roles" },
      { label: "Express API", sub: "JWT" },
      { label: "MongoDB", sub: "Orders" },
      { label: "Razorpay", sub: "Checkout" },
      { label: "Kitchen Dash", sub: "Realtime" },
    ],
    architectureDiagram: {
      system: [
        { id: "qr", label: "QR Menu", sub: "Customer" },
        { id: "spa", label: "React SPA", sub: "Roles" },
        { id: "api", label: "Express API", sub: "JWT" },
        { id: "db", label: "MongoDB", sub: "Orders" },
        { id: "pay", label: "Razorpay", sub: "Checkout" },
      ],
      api: [
        { id: "auth", label: "Auth", sub: "/api/auth" },
        { id: "menu", label: "Menu", sub: "/api/menu" },
        { id: "orders", label: "Orders", sub: "/api/orders" },
        { id: "kitchen", label: "Kitchen", sub: "Realtime" },
      ],
      database: [
        { id: "users", label: "Users" },
        { id: "menus", label: "Menus" },
        { id: "orderdocs", label: "Orders" },
        { id: "loyalty", label: "Loyalty" },
      ],
      deploy: [
        { id: "vercel", label: "Vercel", sub: "Frontend" },
        { id: "nodehost", label: "Node Host", sub: "API" },
        { id: "atlas", label: "Atlas", sub: "MongoDB" },
      ],
    },
    overviewCards: {
      purpose: "Digitize dine-in ordering from table scan to kitchen fulfillment.",
      problem: "Paper menus, slow service, and fragmented payment/loyalty tooling.",
      solution: "Unified QR ordering, live kitchen sync, payments, and rewards.",
      users: "Restaurants, café chains, kitchen staff, and diners.",
      goals: "Faster turns, fewer errors, measurable ops insight.",
    },
    featureCards: [
      {
        icon: "QrCode",
        title: "QR Ordering",
        desc: "Table-specific menus with instant order placement.",
      },
      {
        icon: "LayoutDashboard",
        title: "Kitchen Live View",
        desc: "Real-time pipelines and status tracking for staff.",
      },
      {
        icon: "Shield",
        title: "Role-Based Access",
        desc: "Customer, staff, kitchen, and admin experiences.",
      },
      {
        icon: "CreditCard",
        title: "Razorpay Checkout",
        desc: "Secure payments with webhook-backed order state.",
      },
      {
        icon: "Gift",
        title: "Loyalty Engine",
        desc: "Reward points that drive repeat visits.",
      },
      {
        icon: "BarChart3",
        title: "Admin Analytics",
        desc: "Menu performance and operational insights.",
      },
    ],
    techGroups: {
      Frontend: ["React", "Tailwind CSS"],
      Backend: ["Node.js", "Express", "JWT"],
      Database: ["MongoDB", "Firebase"],
      Payments: ["Razorpay"],
      Deployment: ["Vercel", "Node Host"],
      Tools: ["Git", "Postman"],
    },
    process: [
      { title: "Research", desc: "Mapped restaurant pain points and peak-hour flows." },
      { title: "Design", desc: "Role-based UX for diner, kitchen, and admin." },
      { title: "Development", desc: "MERN APIs, realtime sync, payment webhooks." },
      { title: "Testing", desc: "Order races, payment edge cases, role guards." },
      { title: "Deployment", desc: "Frontend on Vercel, API + Atlas in production." },
    ],
    challengeCards: [
      {
        problem: "Live order state racing across diner, kitchen, and admin.",
        solution: "Firebase sync with guarded status transitions.",
        result: "Consistent pipelines under concurrent orders.",
      },
      {
        problem: "Menus needed table-specific pricing and availability.",
        solution: "Flexible schemas with scoped menu routing.",
        result: "Reliable QR menus per table context.",
      },
      {
        problem: "Payments failing mid-flow broke order integrity.",
        solution: "Webhook confirmation before finalizing state.",
        result: "Orders stay consistent on network failure.",
      },
    ],
    stats: [
      { value: "6+", label: "Core modules" },
      { value: "4", label: "User roles" },
      { value: "Realtime", label: "Kitchen sync" },
      { value: "Live", label: "Payments" },
    ],
    learnings: [
      { title: "Realtime Systems", desc: "Syncing multi-role UIs without races." },
      { title: "React", desc: "Protected dashboards and role routing." },
      { title: "API Design", desc: "Modular domain services for orders." },
      { title: "Payments", desc: "Webhook-first checkout integrity." },
      { title: "MongoDB", desc: "Schemas for menus, loyalty, and ops." },
      { title: "Product UX", desc: "Designing for kitchen-speed workflows." },
    ],
    roadmap: [
      { title: "Kitchen Display", desc: "Priority queuing for peak hours." },
      { title: "Inventory Sync", desc: "Auto-deplete items from menu stock." },
      { title: "Multi-Branch", desc: "Franchise analytics in one console." },
      { title: "Mobile Apps", desc: "Native staff and delivery clients." },
    ],
    challenges: [
      "Synchronizing live order state across roles without race conditions",
      "Scalable menu schemas for table-specific pricing",
      "Payment integrity on network failures",
    ],
    futureImprovements: [
      "Kitchen display system with priority queuing",
      "Inventory auto-depletion linked to menus",
      "Multi-branch franchise analytics",
      "Native mobile apps for staff workflows",
    ],
    repo: "https://github.com/ANIKETH915/digidine-canteen-system",
    live: "https://digidine-canteen-system-e20pvy9g4-aniketh.vercel.app",
    accentColor: "#00D4FF",
    glowColor: "rgba(0, 212, 255, 0.22)",
    secondaryAccent: "#7B61FF",
  },
  {
    id: "agrove",
    title: "Agrove",
    fullTitle: "Agrove – Farm Management & Advisory Portal",
    categoryLabel: "Full Stack · Agritech",
    indexLabel: "02",
    identity: "field",
    mediaRatio: "balanced",
    frame: "browser",
    tagline: "Field ops, weather advisories, and inventory — in one portal.",
    desc: "Cloud farm portal for crop monitoring, weather-aware scheduling, inventory alerts, and role-based field dashboards.",
    overview:
      "Responsive AgriTech portal with crop health logs, weather-aware scheduling, inventory alerts, and role-separated views for managers and field workers.",
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
    highlights: ["Crop lifecycle tracking", "Weather-aware advisories", "Field-ready UI"],
    cardImages: [agroveHero],
    heroImage: agroveHero,
    screenshots: agroveGallery,
    demoVideo: AGROVE_DEMO,
    walkthroughDesc:
      "Dashboards, crop lifecycle, inventory, weather insights, and analytics.",
    features: [
      "Farmer dashboard with crop lifecycle tracking",
      "Planting, irrigation, and harvest milestones",
      "Weather integration for advisory scheduling",
      "Inventory alerts and supplier tracking",
      "Yield and ops analytics views",
      "Mobile-responsive field UI",
    ],
    architecture: [
      "React dashboards with modular widgets",
      "Express REST + MongoDB for crops and stock",
      "Firebase Auth with manager/worker roles",
      "Weather API advisory hooks",
      "Reusable analytics chart components",
    ],
    architectureFlow: [
      { label: "Field UI", sub: "Mobile" },
      { label: "React App", sub: "Dashboards" },
      { label: "Express", sub: "REST" },
      { label: "MongoDB", sub: "Crops" },
      { label: "Weather API", sub: "Advisory" },
      { label: "Analytics", sub: "Charts" },
    ],
    architectureDiagram: {
      system: [
        { id: "field", label: "Field UI", sub: "Mobile" },
        { id: "dash", label: "React App", sub: "Dashboards" },
        { id: "api", label: "Express", sub: "REST" },
        { id: "db", label: "MongoDB", sub: "Crops" },
        { id: "wx", label: "Weather", sub: "Advisory" },
      ],
      api: [
        { id: "auth", label: "Auth", sub: "Firebase" },
        { id: "crops", label: "Crops", sub: "/api/crops" },
        { id: "inv", label: "Inventory", sub: "/api/stock" },
        { id: "analytics", label: "Analytics", sub: "Charts" },
      ],
      database: [
        { id: "farms", label: "Farms" },
        { id: "cropsdb", label: "Crops" },
        { id: "inventory", label: "Inventory" },
        { id: "logs", label: "Activity" },
      ],
      deploy: [
        { id: "vercel", label: "Vercel", sub: "Frontend" },
        { id: "apihost", label: "API Host", sub: "Node" },
        { id: "atlas", label: "Atlas", sub: "MongoDB" },
      ],
    },
    overviewCards: {
      purpose: "Give farms a single digital system for crops, stock, and advisories.",
      problem: "Scattered logs, weather guesswork, and weak field visibility.",
      solution: "Role-based portal with lifecycle tracking and weather hooks.",
      users: "Farm managers, field workers, and agritech operators.",
      goals: "Clear schedules, fewer stockouts, better yield visibility.",
    },
    featureCards: [
      {
        icon: "Sprout",
        title: "Crop Lifecycle",
        desc: "Planting to harvest milestones in one view.",
      },
      {
        icon: "CloudSun",
        title: "Weather Advisories",
        desc: "Schedule work around forecast signals.",
      },
      {
        icon: "Package",
        title: "Inventory Alerts",
        desc: "Low-stock warnings and supplier tracking.",
      },
      {
        icon: "Users",
        title: "Role Dashboards",
        desc: "Manager vs field worker experiences.",
      },
      {
        icon: "LineChart",
        title: "Yield Analytics",
        desc: "Trends for ops and performance review.",
      },
      {
        icon: "Smartphone",
        title: "Field-Ready UI",
        desc: "Responsive layouts for tablets and phones.",
      },
    ],
    techGroups: {
      Frontend: ["React", "Responsive UI"],
      Backend: ["Node.js", "Express"],
      Database: ["MongoDB"],
      Auth: ["Firebase"],
      Integrations: ["Weather API"],
      Deployment: ["Vercel"],
    },
    process: [
      { title: "Research", desc: "Studied farm workflows and literacy constraints." },
      { title: "Design", desc: "Simple dashboards for managers and field crews." },
      { title: "Development", desc: "Crops, inventory, auth, and weather modules." },
      { title: "Testing", desc: "Validated mobile field use and role access." },
      { title: "Deployment", desc: "Shipped responsive portal to Vercel." },
    ],
    challengeCards: [
      {
        problem: "Users with mixed technical literacy needed clarity.",
        solution: "Simple widgets, clear hierarchy, mobile-first layouts.",
        result: "Dashboards usable in the field.",
      },
      {
        problem: "Crop data varied wildly across farm types.",
        solution: "Flexible lifecycle models and milestone schemas.",
        result: "One system fitting diverse crops.",
      },
      {
        problem: "Realtime needs vs flaky field connectivity.",
        solution: "Responsive UI patterns and resilient data fetches.",
        result: "Practical field usage without fragility.",
      },
    ],
    stats: [
      { value: "6+", label: "Modules" },
      { value: "2", label: "Primary roles" },
      { value: "Live", label: "Weather hooks" },
      { value: "Mobile", label: "Field UI" },
    ],
    learnings: [
      { title: "Product Design", desc: "Building for non-technical farm users." },
      { title: "React", desc: "Modular dashboard composition." },
      { title: "Node.js", desc: "Domain APIs for crops and stock." },
      { title: "Firebase Auth", desc: "Role-separated access cleanly." },
      { title: "Data Modeling", desc: "Flexible agricultural lifecycles." },
      { title: "Responsive UX", desc: "Field-first mobile layouts." },
    ],
    roadmap: [
      { title: "IoT Sensors", desc: "Soil moisture and temperature feeds." },
      { title: "Disease AI", desc: "Photo-based crop health detection." },
      { title: "Marketplace", desc: "Connect farmers directly to buyers." },
      { title: "Local Languages", desc: "Advisory content localization." },
    ],
    challenges: [
      "Dashboards for varying technical literacy",
      "Flexible crop lifecycle data across farm types",
      "Realtime vs offline-friendly field patterns",
    ],
    futureImprovements: [
      "IoT sensor integration",
      "AI crop disease detection",
      "Marketplace for farmers and buyers",
      "Regional language support",
    ],
    repo: "https://github.com/Devendra194/Agrove1",
    live: "https://agrove-six.vercel.app/",
    accentColor: "#34d399",
    glowColor: "rgba(52, 211, 153, 0.22)",
    secondaryAccent: "#0ea5e9",
  },
  {
    id: "car_insurance",
    title: "Insurance Risk & Claim Prediction",
    fullTitle: "Car Insurance Risk & Claim Prediction",
    categoryLabel: "AI & Data Science",
    indexLabel: "03",
    identity: "insight",
    mediaRatio: "compact",
    frame: "desktop",
    tagline: "From raw policies to LightGBM risk scores.",
    metric: { value: "92%", label: "Holdout accuracy" },
    desc: "End-to-end ML pipeline scoring policyholder risk and claim likelihood—from EDA to LightGBM with interpretable insights.",
    overview:
      "End-to-end ML workflow from EDA through feature engineering to LightGBM classification — 92% holdout accuracy with interpretable feature importance.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn", "LightGBM"],
    highlights: ["LightGBM classification", "Feature importance", "Batch inference"],
    cardImages: [carInsuranceHero],
    heroImage: carInsuranceHero,
    screenshots: carInsuranceGallery.slice(1),
    demoVideo: null,
    walkthroughDesc:
      "Pipeline from preprocessing and features through training, metrics, and scoring.",
    features: [
      "ETL cleaning, encoding, and normalization",
      "LightGBM with stratified k-fold CV",
      "Claim risk scoring with ROC-AUC review",
      "Feature importance for stakeholder insight",
      "Analytics-ready visualizations",
      "Batch inference for new policies",
    ],
    architecture: [
      "Pandas preprocessing with reproducible splits",
      "Sklearn encoding, scaling, selection",
      "LightGBM with CV hyperparameter tuning",
      "ROC, confusion matrix, importance plots",
      "Batch scoring scripts for new records",
    ],
    architectureFlow: [
      { label: "Raw Data", sub: "Policies" },
      { label: "ETL", sub: "Pandas" },
      { label: "Features", sub: "Sklearn" },
      { label: "LightGBM", sub: "Train" },
      { label: "Prediction API", sub: "Score" },
      { label: "Dashboard", sub: "Insights" },
    ],
    architectureDiagram: {
      system: [
        { id: "raw", label: "Raw Data", sub: "Policies" },
        { id: "etl", label: "ETL", sub: "Pandas" },
        { id: "fe", label: "Features", sub: "Sklearn" },
        { id: "model", label: "LightGBM", sub: "Train" },
        { id: "score", label: "Scoring", sub: "Batch" },
      ],
      api: [
        { id: "prep", label: "Preprocess", sub: "Clean" },
        { id: "train", label: "Train", sub: "CV" },
        { id: "eval", label: "Evaluate", sub: "ROC" },
        { id: "infer", label: "Infer", sub: "Batch" },
      ],
      database: [
        { id: "trainset", label: "Train Set" },
        { id: "testset", label: "Test Set" },
        { id: "artifacts", label: "Artifacts" },
        { id: "metrics", label: "Metrics" },
      ],
      deploy: [
        { id: "notebook", label: "Notebook", sub: "Explore" },
        { id: "pipeline", label: "Pipeline", sub: "Scripts" },
        { id: "netlify", label: "Netlify", sub: "Demo" },
      ],
    },
    overviewCards: {
      purpose: "Score policyholder claim risk with an interpretable ML pipeline.",
      problem: "Underwriters need accurate, explainable claim likelihood signals.",
      solution: "EDA → features → LightGBM → batch scoring with importance plots.",
      users: "Underwriters, analysts, and insurance product teams.",
      goals: "92% holdout accuracy with stakeholder-ready insights.",
    },
    featureCards: [
      {
        icon: "Database",
        title: "Automated ETL",
        desc: "Clean, encode, and normalize policy features.",
      },
      {
        icon: "Brain",
        title: "LightGBM Model",
        desc: "Gradient boosting with stratified CV.",
      },
      {
        icon: "Gauge",
        title: "Risk Scoring",
        desc: "Claim likelihood with ROC-AUC evaluation.",
      },
      {
        icon: "Search",
        title: "Interpretability",
        desc: "Feature importance for underwriting review.",
      },
      {
        icon: "PieChart",
        title: "Analytics Views",
        desc: "Stakeholder-ready metric visualizations.",
      },
      {
        icon: "Cpu",
        title: "Batch Inference",
        desc: "Score new policyholder records at scale.",
      },
    ],
    techGroups: {
      Frontend: ["Demo UI"],
      "Machine Learning": ["LightGBM", "Scikit-Learn"],
      "Data Stack": ["Python", "Pandas", "NumPy"],
      Evaluation: ["ROC-AUC", "Confusion Matrix"],
      Deployment: ["Netlify", "Pipeline Scripts"],
      Tools: ["Jupyter", "Git"],
    },
    process: [
      { title: "Research", desc: "Framed claim prediction and class imbalance." },
      { title: "Design", desc: "Defined ETL, CV, and evaluation protocol." },
      { title: "Development", desc: "Built features, LightGBM, and scoring scripts." },
      { title: "Testing", desc: "Holdout metrics and importance sanity checks." },
      { title: "Deployment", desc: "Packaged demo and batch inference path." },
    ],
    challengeCards: [
      {
        problem: "Severe class imbalance between claim and non-claim.",
        solution: "Stratified CV and careful metric selection.",
        result: "Stable 92% holdout accuracy.",
      },
      {
        problem: "High-cardinality categoricals lacked signal.",
        solution: "Targeted encoding and feature engineering.",
        result: "Stronger, more usable model inputs.",
      },
      {
        problem: "Stakeholders needed interpretability, not a black box.",
        solution: "Feature importance and clear evaluation plots.",
        result: "Underwriting-ready explanations.",
      },
    ],
    stats: [
      { value: "92%", label: "Holdout accuracy" },
      { value: "LightGBM", label: "Primary model" },
      { value: "CV", label: "Stratified folds" },
      { value: "Batch", label: "Inference ready" },
    ],
    learnings: [
      { title: "Machine Learning", desc: "End-to-end classification workflows." },
      { title: "LightGBM", desc: "Tuning boosters under imbalance." },
      { title: "Feature Engineering", desc: "Turning messy policy fields into signal." },
      { title: "Data Cleaning", desc: "Reproducible ETL with Pandas." },
      { title: "Evaluation", desc: "ROC, matrices, and honest holdouts." },
      { title: "API Design", desc: "Path to realtime scoring services." },
    ],
    roadmap: [
      { title: "Scoring API", desc: "Realtime risk endpoints." },
      { title: "SHAP Dashboard", desc: "Per-policy explanations." },
      { title: "Auto-Retrain", desc: "Pipelines on fresh claims data." },
      { title: "Fraud Signals", desc: "Expand into anomaly detection." },
      { title: "Underwriting Ops", desc: "Embed scores in workflows." },
      { title: "Cloud Deploy", desc: "Managed training and serving." },
    ],
    challenges: [
      "Class imbalance in claim datasets",
      "High-cardinality categorical features",
      "Accuracy vs interpretability tradeoff",
    ],
    futureImprovements: [
      "REST API for realtime scoring",
      "SHAP explainability dashboard",
      "Automated retraining pipeline",
      "Underwriting workflow integration",
    ],
    repo: "https://github.com/ANIKETH915/Car-Insurance-Risk-and-Claim-Prediction",
    live: "https://car-insurance-risk-and-claim-predicti.netlify.app",
    accentColor: "#7B61FF",
    glowColor: "rgba(123, 97, 255, 0.22)",
    secondaryAccent: "#00D4FF",
  },
];
