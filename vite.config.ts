import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Vercel sandbox/preview hosts (*.vercel.run) must be allowed for the dev and preview servers.
const allowedHosts = [".vercel.run", ".vercel.app"];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  server: { allowedHosts },
  preview: { allowedHosts },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
