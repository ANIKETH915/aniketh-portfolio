import digidineHero from "../../assets/projects/digidine-hero.png";
import agroveHero from "../../assets/projects/agrove-hero.png";
import mernCert from "../../assets/mern_stack_certificate.jpeg";
import googlePitchCert from "../../assets/google_pitch_night_certificate.jpeg";
import sapphireCert from "../../assets/sapphire_internship_certificate.jpeg";
import mlNlpCert from "../../assets/machine_learning_nlp_certificate.jpeg";
import aiModelCert from "../../assets/ai_model_completion_certificate.jpeg";
import dataAnalyticsCert from "../../assets/ata_analytics_sql_certificate.jpeg";
import kgceCert from "../../assets/kgce_hackathon_certificate.jpeg";
import javaCert from "../../assets/java_programming_certificate.jpeg";

const DIGIDINE_DEMO = "https://www.youtube.com/embed/-EoYIJPeWZA";
const AGROVE_DEMO = "https://www.youtube.com/embed/tHF2T7WiEZI";

export const PROJECTS = [
  {
    id: "digidine",
    title: "DigiDine",
    fullTitle: "DigiDine – Smart Restaurant Management Platform",
    categoryLabel: "Full Stack · SaaS",
    indexLabel: "01",
    identity: "flagship",
    mediaRatio: "tall",
    desc: "Restaurant SaaS that turns tables into digital storefronts—QR menus, live kitchen routing, Razorpay checkout, and loyalty in one platform.",
    overview:
      "DigiDine is a scalable MERN platform that digitizes restaurant operations through table-specific QR menus, real-time order routing to kitchen dashboards, integrated Razorpay payments, and a reward-point loyalty engine — built for high-traffic venues.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase", "JWT", "Razorpay"],
    highlights: [
      "QR ordering & kitchen sync",
      "Razorpay payments",
      "Published Springer case study",
    ],
    cardImages: [digidineHero],
    screenshots: [mernCert, googlePitchCert, kgceCert, javaCert],
    demoVideo: DIGIDINE_DEMO,
    walkthroughDesc:
      "Watch a quick walkthrough demonstrating the complete workflow including authentication, dashboard navigation, ordering process, payment flow, and admin features.",
    features: [
      "QR-driven digital menus with table-specific routing and instant order placement",
      "Real-time kitchen dashboard with order status tracking and live order pipelines",
      "Multi-role authentication separating customer, staff, kitchen, and admin experiences",
      "Razorpay payment integration with secure checkout and transaction flows",
      "Reward point system driving repeat visits with configurable loyalty tiers",
      "Admin analytics dashboard for menu performance and operational insights",
    ],
    architecture: [
      "React SPA with role-based routing and protected dashboard views",
      "Node.js + Express REST API with JWT middleware and MongoDB persistence",
      "Firebase for real-time order sync and notification hooks",
      "Razorpay webhook integration for payment confirmation and order state updates",
      "Modular service layer separating menu, orders, kitchen, and admin domains",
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
    challenges: [
      "Synchronizing live order state across customer, kitchen, and admin views without race conditions",
      "Designing scalable menu schemas that support table-specific pricing and availability",
      "Integrating payment flows while maintaining order integrity on network failures",
    ],
    futureImprovements: [
      "Kitchen display system (KDS) with priority queuing during peak hours",
      "Inventory auto-depletion linked to menu item availability",
      "Multi-branch franchise support with centralized analytics",
      "Native mobile apps for staff and delivery workflows",
    ],
    repo: "https://github.com/ANIKETH915/digidine-canteen-system",
    live: "https://digidine-canteen-system-e20pvy9g4-aniketh.vercel.app",
    caseStudy: "https://link.springer.com/chapter/10.1007/978-3-031-97713-8_16",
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
    desc: "Cloud farm portal for crop monitoring, weather-aware scheduling, inventory alerts, and role-based field dashboards.",
    overview:
      "Agrove is a responsive full-stack AgriTech portal with real-time crop health logs, weather-aware scheduling, inventory alerts, and role-separated views for farm managers and field workers — digitizing agricultural operations at scale.",
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
    highlights: [
      "Crop lifecycle tracking",
      "Weather-aware advisories",
      "Field-ready responsive UI",
    ],
    cardImages: [agroveHero],
    screenshots: [sapphireCert, mernCert, googlePitchCert, kgceCert],
    demoVideo: AGROVE_DEMO,
    walkthroughDesc:
      "Watch a walkthrough covering farmer dashboards, crop lifecycle management, inventory tracking, weather insights, and analytics views across the platform.",
    features: [
      "Farmer dashboard with crop lifecycle tracking and field activity logs",
      "Crop management module with planting, irrigation, and harvest milestones",
      "Weather integration for scheduling and advisory workflows",
      "Inventory management with low-stock alerts and supplier tracking",
      "Analytics views for yield trends and operational performance",
      "Mobile-responsive UI for field use on tablets and smartphones",
    ],
    architecture: [
      "React frontend with modular dashboard widgets and responsive grid layouts",
      "Express REST APIs with MongoDB collections for crops, inventory, and orders",
      "Firebase Authentication with role-based access for managers and field workers",
      "Weather API integration layer for advisory scheduling hooks",
      "Reusable chart components for sales, crop health, and inventory analytics",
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
    challenges: [
      "Building intuitive dashboards for users with varying technical literacy",
      "Structuring flexible crop lifecycle data across diverse farm types",
      "Balancing real-time updates with offline-friendly field usage patterns",
    ],
    futureImprovements: [
      "IoT sensor integration for soil moisture and temperature monitoring",
      "AI-powered crop disease detection from field photos",
      "Marketplace module connecting farmers directly to buyers",
      "Regional language support for advisory content",
    ],
    repo: "https://github.com/Devendra194/Agrove1",
    live: "https://agrove-six.vercel.app/",
    caseStudy: null,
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
    metric: { value: "92%", label: "Holdout accuracy" },
    desc: "End-to-end ML pipeline scoring policyholder risk and claim likelihood—from EDA to LightGBM with interpretable insights.",
    overview:
      "An end-to-end machine learning workflow from EDA through feature engineering to LightGBM classification, achieving 92% accuracy on holdout data with interpretable feature importance for stakeholder review.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn", "LightGBM"],
    highlights: [
      "LightGBM classification",
      "Feature importance insights",
      "Batch inference ready",
    ],
    cardImages: [mlNlpCert, aiModelCert, dataAnalyticsCert],
    screenshots: [mlNlpCert, aiModelCert, dataAnalyticsCert, javaCert],
    demoVideo: null,
    walkthroughDesc:
      "Watch a demo of the ML pipeline from data preprocessing and feature engineering through model training, evaluation metrics, and risk prediction outputs.",
    features: [
      "Automated ETL pipeline cleaning null values, encoding categoricals, and normalizing features",
      "LightGBM gradient boosting with stratified k-fold cross-validation",
      "Claim prediction and risk analysis with ROC-AUC and confusion matrix evaluation",
      "Feature engineering and importance visualization for interpretable model insights",
      "Data visualization dashboards for stakeholder-ready analytics review",
      "Modular inference pipeline for batch prediction on new policyholder records",
    ],
    architecture: [
      "Pandas-based preprocessing pipeline with reproducible train/test splits",
      "Scikit-Learn pipelines for encoding, scaling, and feature selection",
      "LightGBM classifier with hyperparameter tuning via cross-validation",
      "Evaluation module producing ROC curves, confusion matrices, and feature importance plots",
      "Batch inference script for scoring new policyholder records",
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
    challenges: [
      "Handling class imbalance in claim vs. non-claim datasets",
      "Engineering meaningful features from high-cardinality categorical variables",
      "Balancing model accuracy with interpretability for underwriting stakeholders",
    ],
    futureImprovements: [
      "Deploy model as a REST API with real-time scoring endpoints",
      "SHAP-based explainability dashboard for individual policy predictions",
      "Automated retraining pipeline on incoming claims data",
      "Integration with underwriting workflow tools",
    ],
    repo: "https://github.com/ANIKETH915/Car-Insurance-Risk-and-Claim-Prediction",
    live: "https://car-insurance-risk-and-claim-predicti.netlify.app",
    caseStudy: null,
    accentColor: "#7B61FF",
    glowColor: "rgba(123, 97, 255, 0.22)",
    secondaryAccent: "#00D4FF",
  },
];
