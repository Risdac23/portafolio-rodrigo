import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" permite publicar en GitHub Pages o abrir la carpeta dist sin problemas de rutas.
export default defineConfig({
  plugins: [react()],
  base: "./",
  // En desarrollo, las llamadas a /api van al servidor Node (npm start).
  server: {
    proxy: {
      "/api": { target: process.env.API_TARGET ?? "http://localhost:3000", secure: false },
    },
  },
});
