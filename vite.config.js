import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    target: "es2020",
    cssMinify: true,
    chunkSizeWarningLimit: 600,
    modulePreload: {
      resolveDependencies: (filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes("motion") &&
            !dep.includes("three") &&
            !dep.includes("lenis") &&
            !dep.includes("Universe") &&
            !dep.includes("ThreeBackground") &&
            !dep.includes("AiAssistant") &&
            !dep.includes("CustomCursor") &&
            !dep.includes("emailjs")
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("three")) return "three";
          if (id.includes("framer-motion")) return "motion";
          // Do NOT bundle all lucide/react-icons into one chunk — that
          // forces every icon used by lazy sections onto the critical path.
          if (id.includes("@emailjs")) return "emailjs";
          if (id.includes("lenis")) return "lenis";
        },
      },
    },
  },
});
