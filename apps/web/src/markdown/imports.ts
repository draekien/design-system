export const fixtureRoot = "fixtures/"

export function linkedImports(path: string, code: string): ReadonlyArray<string> {
  return Array.from(
    code.matchAll(/from "((?:\.\.?|@workspace\/fixtures)\/[^"]+\.tsx?)"/g),
    ([, specifier = ""]) =>
      specifier.startsWith("@")
        ? specifier.replace("@workspace/fixtures/", fixtureRoot)
        : new URL(specifier, `file:///${path}`).pathname.slice(1)
  )
}

export function lockupLinks(
  main: string | null,
  examples: ReadonlyArray<{ path: string; code: string }>
): ReadonlyArray<string> {
  const shown = new Set(examples.map(({ path }) => path))
  const imported = examples.flatMap(({ path, code }) => linkedImports(path, code))
  return [...new Set([...(main === null ? [] : [main]), ...imported])].filter(
    (path) => !shown.has(path)
  )
}

export const sourceRoot = "/source/"

export function sourcePagePath(file: string): string {
  return `${sourceRoot}${file}.md`
}
