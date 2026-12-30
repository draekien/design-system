import { execFileSync } from "node:child_process"
import { createRequire } from "node:module"
import { join } from "node:path"
import { afterEach, describe, expect, it, vi } from "vitest"
import { z } from "zod"

const root = join(import.meta.dirname, "../../..")
const turbo = createRequire(import.meta.url).resolve("turbo/bin/turbo")

const dryRunSchema = z.object({
  globalCacheInputs: z.object({ files: z.record(z.string(), z.string()) }),
  tasks: z.array(
    z.object({
      taskId: z.string(),
      dependencies: z.array(z.string()),
      resolvedTaskDefinition: z.object({ env: z.array(z.string()).nullable() }),
    })
  ),
})

const dryRun = dryRunSchema.parse(
  JSON.parse(
    execFileSync(
      process.execPath,
      [turbo, "run", "build", "typecheck", "test", "test:a11y", "test:layout", "--dry=json"],
      { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
    )
  )
)

function task(id: string) {
  const found = dryRun.tasks.find(({ taskId }) => taskId === id)
  if (found === undefined) {
    throw new Error(`no task ${id}`)
  }
  return found
}

function upstream(id: string): ReadonlyArray<string> {
  return task(id).dependencies.flatMap((dependency) => [dependency, ...upstream(dependency)])
}

function packagesHashedBy(id: string): ReadonlySet<string> {
  return new Set(upstream(id).map((dependency) => dependency.split("#")[0] ?? ""))
}

describe("turbo task hashes", () => {
  it.each(["web#build", "web#typecheck", "web#test", "web#test:a11y", "web#test:layout"])(
    "%s changes when a workspace dependency changes",
    (id) => {
      expect(packagesHashedBy(id)).toContain("@workspace/registry")
      expect(packagesHashedBy(id)).toContain("@workspace/fixtures")
    }
  )

  it("change when the root tsconfig changes", () => {
    expect(Object.keys(dryRun.globalCacheInputs.files)).toContain("tsconfig.json")
  })

  it.each([
    ["web#test:a11y", ["A11Y_SHARD", "CI"]],
    ["web#test:layout", ["CI"]],
  ])("%s runs against the build and hashes its environment", (id, env) => {
    expect(task(id).dependencies).toContain("web#build")
    expect(task(id).resolvedTaskDefinition.env).toEqual(expect.arrayContaining(env))
  })
})

describe("playwright shard", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  async function loadConfig(value: string) {
    vi.stubEnv("A11Y_SHARD", value)
    vi.resetModules()
    const { default: config } = await import("../playwright.config.ts")
    return config
  }

  it.each([
    ["2/4", { current: 2, total: 4 }],
    ["", null],
  ])("reads A11Y_SHARD %j", async (value, shard) => {
    expect((await loadConfig(value)).shard ?? null).toEqual(shard)
  })

  it("rejects a malformed A11Y_SHARD", async () => {
    await expect(loadConfig("2of4")).rejects.toThrow('A11Y_SHARD is "2of4"')
  })
})
