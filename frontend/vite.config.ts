import tailwindcss from "@tailwindcss/vite";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import mkcert from "vite-plugin-mkcert";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    mkcert(),
  ],
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8080",
      "/socket.io": {
        target: "http://127.0.0.1:8080",
        ws: true,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        obs: "./obs.html",
        panel: "./panel.html",
        config: "./config.html",
      },
    },
  },
});