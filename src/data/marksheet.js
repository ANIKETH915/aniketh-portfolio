import { cloudDownload, cloudImage } from "@/lib/cloudinary";

const sheet = (file) => ({ image: cloudImage(file), download: cloudDownload(file) });

/** SGPI and exam session as printed on each marksheet. The scans are on Cloudinary. */
export const SEMESTERS = [
  { ...sheet("v1798553612/portfolio-sem-1_ewxrdg"), size: [1071, 1477], sgpi: "6.22", exam: "Winter 2023" },
  { ...sheet("v1798553612/portfolio-sem-2_zsaw6q"), size: [908, 1280], sgpi: "6.80", exam: "Winter 2024" },
  { ...sheet("v1798553612/portfolio-sem-3_amej1t"), size: [900, 1280], sgpi: "8.39", exam: "November 2024" },
  { ...sheet("v1798553612/portfolio-sem-4_dvuozv"), size: [938, 1280], sgpi: "8.50", exam: "May 2025" },
  { ...sheet("v1798553612/portfolio-sem-5_xqbnw8"), size: [1177, 1600], sgpi: "8.09", exam: "November 2025" },
];
