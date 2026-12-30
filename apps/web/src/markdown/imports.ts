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

export const sourceRoot = "/source/"

export function sourcePagePath(file: string): string {
  return `${sourceRoot}${file}.md`
}
