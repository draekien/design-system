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
  return `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``
}

export function table(
  columns: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<string | null>>
): string {
  const line = (cells: ReadonlyArray<string | null>) =>
    `| ${cells.map((cell) => (cell ?? "—").replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ")} |`
  return [line(columns), line(columns.map(() => "---")), ...rows.map(line)].join("\n")
}
