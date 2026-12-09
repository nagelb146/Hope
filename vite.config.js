import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { allPages } from "./src/pages/content.js";

const pageEntries = [
  "index.html",
  ...allPages.map(({ href }) => href.slice(1)),
  "pages/event-detail.html",
];

export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/",
  publicDir: "src/assets",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        pageEntries.map((entry) => [
          entry.replace(/\.html$/, "").replace(/[/-]/g, "_"),
          resolve(import.meta.dirname, entry),
        ]),
      ),
    },
  },
  server: {
    strictPort: true,
  },
});
