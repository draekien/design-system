import { consumerSource } from "../components/item-docs.ts"
import { blocks, fence } from "./format.ts"

const files = import.meta.glob<string>(
  ["../**/*.{ts,tsx}", "!../**/*.test.*", "!../markdown/**", "!../routes/**"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

export type SourceFile = { path: string; code: string }

function resolve(from: string, specifier: string): string {
  return new URL(specifier, `file:///${from}`).pathname.slice(1)
}

function relativeImports({ path, code }: SourceFile): ReadonlyArray<string> {
  return Array.from(code.matchAll(/from "(\.\.?\/[^"]+)"/g), ([, specifier = ""]) =>
    resolve(path, specifier)
  )
}

export function lockupFile(path: string): SourceFile {
  const code = files[`../${path}`]
  if (code === undefined) {
    throw new Error(`No source file at ${path}.`)
  }
  return { path, code }
}

export function sourceSection(main: SourceFile, examples: ReadonlyArray<SourceFile>): string {
  const shown = new Set(examples.map(({ path }) => path))
  const found = new Map<string, SourceFile>([[main.path, main]])
  const queue = [main, ...examples]
  for (const file of queue) {
    for (const path of relativeImports(file)) {
      if (!found.has(path) && !shown.has(path)) {
        const imported = lockupFile(path)
        found.set(path, imported)
        queue.push(imported)
      }
    }
  }
  return blocks(
    "## Source",
    ...Array.from(found.values(), ({ path, code }) =>
      blocks(`### ${path}`, fence("tsx", consumerSource(code)))
    )
  )
}
