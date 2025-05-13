import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/weshre/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@studio": path.resolve(__dirname, "../studio/src"),
    },
  },
  define: {
    "process.env": {},
  },
  server: {
    port: 5173,
  },
});
