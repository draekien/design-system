// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?raw suffix to the file as a string
import tokensCss from "@workspace/registry/styles/tokens.gen.css?raw"

export type ThemeMode = "light" | "dark"

export const themeModes: ReadonlyArray<{ mode: ThemeMode; label: string }> = [
  { mode: "light", label: "Light" },
  { mode: "dark", label: "Dark" },
]

export type ThemeToken = { name: string; value: string; start: number; end: number }

export type Oklch = { l: number; c: number; h: number; alpha: number }

const blockSelector: Readonly<Record<ThemeMode, string>> = { light: ":root", dark: ".dark" }

const blockPattern = /(:root|\.dark)\s*\{([^{}]*)\}/g

const declarationPattern = /(--[\w-]+)\s*:\s*([^;{}]*[^;{}\s])/g

const colorPattern = /^(#[0-9a-f]{3,8}|(oklch|oklab|lch|lab|rgba?|hsla?|hwb|color)\(.*\))$/i

const oklchPattern =
  /^oklch\(\s*([\d.]+%?|none)\s+([\d.]+%?|none)\s+([\d.]+(?:deg)?|none)\s*(?:\/\s*([\d.]+%?)\s*)?\)$/i

export const siteThemeCss: string = Array.from(tokensCss.matchAll(blockPattern), (match) =>
  match[0].replaceAll(/\s*\n\s*/g, "\n  ").replace(/\s*\}$/, "\n}")
).join("\n\n")

const siteTokens: Readonly<Record<ThemeMode, ReadonlyMap<string, ThemeToken>>> = {
  light: tokensByName(siteThemeCss, "light"),
  dark: tokensByName(siteThemeCss, "dark"),
}

const overrideSelector: Readonly<Record<ThemeMode, string>> = {
  light: ":root:not(.dark)",
  dark: ":is(:root.dark, :root .dark)",
}

const sharedSelector = ":root:root"

function ruleFor(selector: string, tokens: ReadonlyArray<ThemeToken>): string {
  const declarations = tokens.map((token) => `${token.name}: ${token.value};`).join(" ")
  return declarations === "" ? "" : `${selector} { ${declarations} }`
}

const rulePattern = /(\s*)([^{}]*)\{([^{}]*)\}/g

const commentPattern = /\/\*[\s\S]*?\*\//g

const statementPattern = /@[^{};]*;/g

function customPropertiesOnly(css: string): string {
  return css
    .replaceAll(commentPattern, "")
    .replaceAll(statementPattern, "")
    .replaceAll(rulePattern, (_rule: string, space: string, selector: string, body: string) => {
      const declarations = Array.from(body.matchAll(declarationPattern), ([, name, value]) => {
        return `${name}: ${value};`
      })
      return declarations.length === 0
        ? space
        : `${space}${selector.trim()} { ${declarations.join(" ")} }`
    })
}

export function themeOverrideCss(css: string): string {
  return customPropertiesOnly(css)
    .replaceAll(blockPattern, (block: string) => {
      const mode: ThemeMode = block.startsWith(".dark") ? "dark" : "light"
      const changed = readThemeTokens(block, mode).filter(
        (token) => siteTokens[mode].get(token.name)?.value !== token.value
      )
      if (changed.length === 0) {
        return ""
      }
      const isShared = (token: ThemeToken) => mode === "light" && !siteTokens.dark.has(token.name)
      return [
        ruleFor(
          overrideSelector[mode],
          changed.filter((token) => !isShared(token))
        ),
        ruleFor(sharedSelector, changed.filter(isShared)),
      ]
        .filter(Boolean)
        .join("\n\n")
    })
    .replaceAll(/\n{3,}/g, "\n\n")
    .trim()
}

export function readThemeTokens(css: string, mode: ThemeMode): ThemeToken[] {
  const tokens: ThemeToken[] = []
  for (const block of css.matchAll(blockPattern)) {
    if (block[1] !== blockSelector[mode]) {
      continue
    }
    const bodyStart = block.index + block[0].indexOf("{") + 1
    for (const declaration of (block[2] ?? "").matchAll(declarationPattern)) {
      const name = declaration[1] ?? ""
      const value = declaration[2] ?? ""
      const end = bodyStart + declaration.index + declaration[0].length
      tokens.push({ name, value, start: end - value.length, end })
    }
  }
  return tokens
}

export function tokensByName(css: string, mode: ThemeMode): ReadonlyMap<string, ThemeToken> {
  return new Map(readThemeTokens(css, mode).map((token) => [token.name, token]))
}

export function setThemeToken(css: string, mode: ThemeMode, name: string, value: string): string {
  const token = readThemeTokens(css, mode)
    .filter((candidate) => candidate.name === name)
    .at(-1)
  if (token === undefined) {
    return css
  }
  return css.slice(0, token.start) + value + css.slice(token.end)
}

export function setSharedThemeToken(css: string, name: string, value: string): string {
  const light = tokensByName(css, "light").has(name)
    ? setThemeToken(css, "light", name, value)
    : `${css}\n\n:root {\n  ${name}: ${value};\n}`
  return setThemeToken(light, "dark", name, value)
}

export function isColorValue(value: string): boolean {
  return colorPattern.test(value.trim())
}

function readNumber(text: string | undefined, percentOf: number): number {
  if (text === undefined || text === "none") {
    return 0
  }
  return text.endsWith("%") ? (Number.parseFloat(text) / 100) * percentOf : Number.parseFloat(text)
}

export function parseOklch(value: string): Oklch | null {
  const match = oklchPattern.exec(value.trim())
  if (match === null) {
    return null
  }
  return {
    l: readNumber(match[1], 1),
    c: readNumber(match[2], 0.4),
    h: readNumber(match[3], 1),
    alpha: match[4] === undefined ? 1 : readNumber(match[4], 1),
  }
}

function round(value: number, digits: number): number {
  return Number(value.toFixed(digits))
}

export function formatOklch({ l, c, h, alpha }: Oklch): string {
  const channels = `${round(l, 4)} ${round(c, 4)} ${round(h, 2)}`
  return alpha < 1 ? `oklch(${channels} / ${round(alpha * 100, 0)}%)` : `oklch(${channels})`
}

function cascade(...layers: ReadonlyArray<ReadonlyMap<string, ThemeToken>>): Map<string, string> {
  const values = new Map<string, string>()
  for (const layer of layers) {
    for (const [name, token] of layer) {
      values.set(name, token.value)
    }
  }
  return values
}

export function themeValues(
  userCss: string
): Readonly<Record<ThemeMode, ReadonlyMap<string, string>>> {
  const site = {
    light: tokensByName(siteThemeCss, "light"),
    dark: tokensByName(siteThemeCss, "dark"),
  }
  const user = { light: tokensByName(userCss, "light"), dark: tokensByName(userCss, "dark") }
  return {
    light: cascade(site.light, user.light),
    dark: cascade(site.light, site.dark, user.light, user.dark),
  }
}
