/// <reference types="vitest/config" />

import { fileURLToPath } from "node:url"
import babel from "@rolldown/plugin-babel"
import tailwindcss from "@tailwindcss/vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { registryJsdoc } from "./registry-jsdoc.ts"
import { sourcePagePath } from "./src/markdown/imports.ts"
import { markdownPages, sourceFiles } from "./src/markdown/paths.ts"

const isTest = process.env.VITEST === "true"
const base = process.env.SITE_BASE_PATH || "/"

export default defineConfig({
  base,
  server: { port: 3000 },
  preview: { host: "127.0.0.1" },
  resolve: { tsconfigPaths: true },
  plugins: [
    !isTest && devtools(),
    !isTest && tailwindcss(),
    !isTest &&
      tanstackStart({
        importProtection: { behavior: "error" },
        pages: [
          { path: "/playground/lockups/people-panel" },
          { path: "/playground/lockups/details-panel" },
          { path: "/playground/lockups/tabbed-page" },
          { path: "/playground/lockups/record-labels" },
          { path: "/playground/lockups/record-card" },
          { path: "/playground/lockups/summary-card" },
          { path: "/playground/lockups/metric-card" },
          { path: "/playground/lockups/record-list" },
          { path: "/playground/lockups/comparison-table" },
          { path: "/playground/tokens" },
          { path: "/playground/theme" },
          { path: "/playground/rules" },
          { path: "/playground/getting-started" },
          { path: "/playground/changelog" },
          { path: "/canvas/lockups/people-panel" },
          { path: "/canvas/lockups/details-panel" },
          { path: "/canvas/lockups/tabbed-page" },
          { path: "/canvas/lockups/record-labels" },
          { path: "/canvas/lockups/record-card" },
          { path: "/canvas/lockups/summary-card" },
          { path: "/canvas/lockups/metric-card" },
          { path: "/canvas/lockups/record-list" },
          { path: "/canvas/lockups/comparison-table" },
          { path: "/llms.txt", prerender: { crawlLinks: false } },
          ...[
            ...markdownPages().map((page) => `${page}/index.md`),
            ...sourceFiles().map(sourcePagePath),
          ].map((path) => ({ path, prerender: { crawlLinks: false } })),
        ],
        prerender: {
          enabled: true,
          crawlLinks: true,
          autoSubfolderIndex: true,
          filter: ({ path }) => !path.includes("?"),
        },
      }),
    registryJsdoc(fileURLToPath(new URL("../../registry/components", import.meta.url))),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  test: {
    testTimeout: 30_000,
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
