import { consumerSource } from "../components/item-docs.ts"

export function blocks(...parts: ReadonlyArray<string | null>): string {
  return parts.filter((part) => part !== null && part !== "").join("\n\n")
}

export function document(...parts: ReadonlyArray<string | null>): string {
  return `${blocks(...parts)}\n`
}

export function list(items: ReadonlyArray<string>): string {
  return items.map((item) => `- ${item}`).join("\n")
}

export function fence(language: string, code: string): string {
  const runs = Array.from(code.matchAll(/`+/g), ([run]) => run.length + 1)
  const marks = "`".repeat(Math.max(3, ...runs))
  return `${marks}${language}\n${code.trimEnd()}\n${marks}`
}

export function codeBlock(source: string): string {
  return fence("tsx", consumerSource(source.replaceAll('"@workspace/registry/', '"@/')))
}

export function table(
  columns: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<string | null>>
): string {
  const line = (cells: ReadonlyArray<string | null>) =>
    `| ${cells.map((cell) => (cell ?? "—").replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ")} |`
  return [line(columns), line(columns.map(() => "---")), ...rows.map(line)].join("\n")
}
