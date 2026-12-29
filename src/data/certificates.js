import { cloudImage, cloudThumb } from "@/lib/cloudinary";

const scan = (file) => ({ image: cloudImage(file), thumb: cloudThumb(file) });

/** Names, dates and wording follow what is printed on each document. */
export const CERTIFICATES = [
  { id: "java", title: "Java Programming", issuer: "Success Classes of Engineering", date: "2024 to 2025", kind: "Certification", ...scan("v1798553613/portfolio-java-programming_v6c9cl") },
  { id: "mern", title: "MERN Stack Development", issuer: "Success Classes of Engineering", date: "2024 to 2025", kind: "Certification", ...scan("v1798553613/portfolio-mern-stack_hsmtgz") },
  { id: "ml", title: "Machine Learning & NLP", issuer: "Success Classes of Engineering", date: "2025 to 2026", kind: "Certification", ...scan("v1798553613/portfolio-machine-learning-nlp_b9bjdo") },
  { id: "intern", title: "Software Developer Internship", issuer: "Sapphire Infocom", date: "14 August to 13 November 2025", kind: "Internship completion", ...scan("v1798553613/portfolio-sapphire-internship_c68g9j") },
  { id: "codealpha", title: "Java Programming Internship", issuer: "CodeAlpha", date: "1 to 30 July 2026", kind: "Internship completion", ...scan("v1798553613/portfolio-codealpha-internship_domkdm") },
  { id: "ai", title: "Build Your Own Generative AI Model", issuer: "NxtWave", date: "Issued 2/1/2025", kind: "Workshop completion", ...scan("v1798553612/portfolio-ai-model-completion_kuz87c") },
  { id: "hackathon", title: "KGCE Hackathon 2K25", issuer: "Konkan Gyanpeeth College of Engineering", date: "16 September 2025", kind: "Participation, Team Sankalp Green", ...scan("v1798553613/portfolio-kgce-hackathon_bqitas") },
  { id: "pitch", title: "Google Pitch Night 2026", issuer: "Google Student Ambassador Program", date: "29 May 2026", kind: "Participation", ...scan("v1798553613/portfolio-google-pitch-night_bnz6yw") },
  { id: "flutter", title: "App Development with FlutterFlow", issuer: "SIGCE", date: "1 June 2026", kind: "Workshop participation", ...scan("v1798553613/portfolio-flutterflow-workshop_sba9yi") },
  { id: "ai-workshop", title: "AI for Students Workshop", issuer: "NxtWave", date: "Issued 2/1/2025", kind: "Workshop participation", ...scan("v1798553612/portfolio-ai-workshop-participation_gyfdpk") },
];
