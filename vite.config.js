import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: "index.html",
        notFound: "404.html",
        privacy: "privacy.html",
        terms: "terms.html",
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
