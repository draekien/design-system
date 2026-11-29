/// <reference types="vitest/config" />
import babel from "@rolldown/plugin-babel"
import tailwindcss from "@tailwindcss/vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const isTest = process.env.VITEST === "true"
const base = process.env.SITE_BASE_PATH || "/"

export default defineConfig({
  base,
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  plugins: [
    !isTest && devtools(),
    !isTest && tailwindcss(),
    !isTest &&
      tanstackStart({
        importProtection: { behavior: "error" },
        pages: [
          { path: "/playground/lockups/avatar" },
          { path: "/playground/lockups/bullet" },
          { path: "/playground/lockups/chip" },
          { path: "/playground/lockups/entity" },
          { path: "/playground/lockups/record-card" },
          { path: "/playground/lockups/summary-card" },
          { path: "/playground/lockups/metric-card" },
          { path: "/playground/lockups/list" },
          { path: "/playground/lockups/table" },
          { path: "/playground/tokens" },
          { path: "/playground/theme" },
          { path: "/playground/rules" },
          { path: "/canvas/lockups/avatar" },
          { path: "/canvas/lockups/bullet" },
          { path: "/canvas/lockups/chip" },
          { path: "/canvas/lockups/entity" },
          { path: "/canvas/lockups/record-card" },
          { path: "/canvas/lockups/summary-card" },
          { path: "/canvas/lockups/metric-card" },
          { path: "/canvas/lockups/list" },
          { path: "/canvas/lockups/table" },
        ],
        prerender: {
          enabled: true,
          crawlLinks: true,
          autoSubfolderIndex: true,
          filter: ({ path }) => !path.includes("?"),
        },
      }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          setupFiles: ["./src/setup.ts"],
          css: { include: /tokens\.gen\.css/ },
        },
      },
    ],
  },
})
