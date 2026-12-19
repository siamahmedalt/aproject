import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // During `npm run dev`, API calls go to the Spring Boot app (port 8123 by default)
    proxy: { "/api": process.env.API_PROXY_TARGET || "http://localhost:8123" },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    css: false,
  },
});
