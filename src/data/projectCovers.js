import { cloudVideo } from "@/lib/cloudinary";
import virtualBank from "@/assets/images/projects/covers/virtual-bank.webp";
import tradeflow from "@/assets/images/projects/covers/tradeflow.webp";
import grandAzure from "@/assets/images/projects/covers/grand-azure.webp";
import gameForge from "@/assets/images/projects/covers/game-forge.webp";
import digidine from "@/assets/images/projects/covers/digidine.webp";
import insurance from "@/assets/images/projects/covers/car-insurance.webp";
import ocuvision from "@/assets/images/projects/covers/ocuvision.webp";
import agrove from "@/assets/images/projects/covers/agrove.webp";
import gradeTracker from "@/assets/images/projects/covers/grade-tracker.webp";
import academicAi from "@/assets/images/projects/covers/academic-ai.webp";

/** Static 16:9 project posters with real application screens. */
export const COVERS = {
  virtual_bank: virtualBank,
  tradeflow: tradeflow,
  grand_azure: grandAzure,
  game_forge: gameForge,
  digidine: digidine,
  car_insurance: insurance,
  ocuvision: ocuvision,
  agrove: agrove,
  grade_tracker: gradeTracker,
  academic_ai: academicAi,
};

/** Recordings of the running apps, about two minutes each, hosted on Cloudinary. */
const demo = (file, duration) => ({ src: cloudVideo(file), duration });
export const VIDEOS = {
  virtual_bank: demo("v1798552935/portfolio-virtual-bank_rbcp5n", "1:56"),
  tradeflow: demo("v1798552964/portfolio-tradeflow_mkjykx", "2:05"),
  grand_azure: demo("v1798552973/portfolio-grand-azure_ecgdk7", "2:07"),
  game_forge: demo("v1798553009/portfolio-game-forge_kquyi4", "2:15"),
  digidine: demo("v1798552985/portfolio-digidine_b764o4", "2:04"),
  car_insurance: demo("v1798552995/portfolio-car-insurance_vqzusy", "1:45"),
};
