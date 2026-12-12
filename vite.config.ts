import path from "node:path"
import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// `--mode demo` builds the public demo: local mode (no Firebase, no login) with a sample library.
const DEMO_ENV = {
  "import.meta.env.VITE_FIREBASE_API_KEY": "\"\"",
  "import.meta.env.VITE_FIREBASE_PROJECT_ID": "\"\"",
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  define: mode === "demo" ? DEMO_ENV : {},
  envDir: process.env.VITEST ? false : undefined,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    execArgv: ["--no-experimental-webstorage"],
  },
}))
