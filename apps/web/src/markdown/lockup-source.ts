import { blocks, codeBlock, document, list } from "./format.ts"
import { fixtureRoot, linkedImports, sourcePagePath } from "./imports.ts"
import { siteBase } from "./links.ts"

const files = import.meta.glob<string>(
  ["../**/*.{ts,tsx}", "!../**/*.test.*", "!../markdown/**", "!../routes/**"],
  { query: "?raw", import: "default", eager: true }
)

const fixtures = import.meta.glob<string>(
  ["../../../../packages/fixtures/src/**/*.{ts,tsx}", "!**/*.test.*"],
  { query: "?raw", import: "default", eager: true }
)

function read(path: string): string | undefined {
  return path.startsWith(fixtureRoot)
    ? fixtures[`../../../../packages/fixtures/src/${path.slice(fixtureRoot.length)}`]
    : files[`../${path}`]
}

export type SourceFile = { path: string; code: string }

export type MainSource = SourceFile | { path: null; code: string }

export function sourceFile(path: string): SourceFile {
  const code = read(path)
  if (code === undefined) {
    throw new Error(`No source file at ${path}.`)
  }
  return { path, code }
}

function sourceLinks(paths: ReadonlyArray<string>): string {
  return list(paths.map((path) => `[${path}](${siteBase}${sourcePagePath(sourceFile(path).path)})`))
}

export function sourceSection(main: MainSource, examples: ReadonlyArray<SourceFile>): string {
  const shown = new Set(examples.map(({ path }) => path))
  const imported = examples.flatMap(({ path, code }) => linkedImports(path, code))
  const linked = new Set(
    [...(main.path === null ? [] : [main.path]), ...imported].filter((path) => !shown.has(path))
  )
  return blocks(
    "## Source",
    main.path === null ? codeBlock(main.code) : null,
    sourceLinks([...linked])
  )
}

export function sourcePage(path: string): string | null {
  const code = read(path)
  if (code === undefined) {
    return null
  }
  const imports = new Set(linkedImports(path, code))
  return document(
    `# ${path}`,
    codeBlock(code),
    imports.size === 0 ? null : blocks("## Imports", sourceLinks([...imports]))
  )
}
