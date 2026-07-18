import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/mingtu-h5/",
  optimizeDeps: {
    include: ["preact", "preact/hooks"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  build: {
    target: "es2018",
    cssCodeSplit: true,
    sourcemap: false,
    reportCompressedSize: true,
  },
  plugins: [react({ jsxImportSource: "preact" })],
});
