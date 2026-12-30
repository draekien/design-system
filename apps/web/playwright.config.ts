import { defineConfig } from "@playwright/test"

const port = 4317

function shardFrom(value: string | undefined) {
  if (value === undefined || value === "") {
    return null
  }
  const match = /^(\d+)\/(\d+)$/.exec(value)
  if (match === null) {
    throw new Error(`A11Y_SHARD is "${value}", expected <current>/<total>`)
  }
  return { current: Number(match[1]), total: Number(match[2]) }
}

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: "100%",
  shard: shardFrom(process.env.A11Y_SHARD),
  forbidOnly: process.env.CI !== undefined,
  reporter: process.env.CI === undefined ? [["list"], ["html", { open: "never" }]] : "github",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}-{platform}{ext}",
  use: { baseURL: `http://127.0.0.1:${port}`, browserName: "chromium" },
  projects: [
    { name: "a11y", testMatch: "a11y.e2e.ts" },
    { name: "layout", testMatch: "layout.e2e.ts" },
    { name: "screenshots", testMatch: "screenshots.e2e.ts" },
  ],
  webServer: {
    command: `pnpm exec vite preview --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: process.env.CI === undefined,
  },
})
