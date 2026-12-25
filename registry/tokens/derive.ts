export type Recipe =
  | { kind: "accent" }
  | { kind: "edge" }
  | { kind: "on-accent" }
  | { kind: "neutral"; chroma: number; harmony?: number }
  | { kind: "state"; alpha: number; tint: Readonly<Record<Mode, StateTint>> }
  | { kind: "art"; hue: 1 | 2 | 3; chroma: number; lightness: Readonly<Record<Mode, number>> }

type StateTint = { lightness: number; chroma: number; alpha: number }

export type SourceToken = { name: string; css: string; recipe: unknown }

type Declarations = ReadonlyArray<readonly [name: string, value: string]>

type Rule = { selector: string; declarations: Declarations }

type Block = { condition: string | null; rules: ReadonlyArray<Rule> }

export type DerivedRules = ReadonlyArray<Block>

type RegistryCss = Record<string, Record<string, Record<string, string> | string>>

type Mode = "light" | "dark"

const relativeColour = "(color: oklch(from red l c h))"

const moods: ReadonlyArray<readonly [name: string, chroma: number]> = [
  ["tinted", 0.012],
  ["vivid", 0.03],
]

const harmonies: ReadonlyArray<readonly [name: string, declarations: Declarations]> = [
  ["monochrome", [["--harmony-mix", "0%"]]],
  [
    "analogous-next",
    [
      ["--harmony-mix", "100%"],
      ["--harmony-turn", "30"],
    ],
  ],
  [
    "analogous-previous",
    [
      ["--harmony-mix", "100%"],
      ["--harmony-turn", "-30"],
    ],
  ],
]

const moodOn = `:is(${moods.map(([name]) => `[data-mood="${name}"]`).join(", ")})`

const ink = 0.145

const paper = 0.985

const yellowWeight = "clamp(0, 1 - max(h - 95, 95 - h) / 40, 1)"

const staticPattern = /^oklch\(([\d.]+) [\d.]+ [\d.]+(?: \/ ([\d.]+%))?\)$/

export function parseRecipe(name: string, value: unknown): Recipe | null {
  if (value === undefined) {
    return null
  }
  if (typeof value === "object" && value !== null && "kind" in value) {
    switch (value.kind) {
      case "accent":
      case "edge":
      case "on-accent":
        return { kind: value.kind }
      case "neutral":
        if ("chroma" in value && typeof value.chroma === "number") {
          return "harmony" in value && typeof value.harmony === "number"
            ? { kind: "neutral", chroma: value.chroma, harmony: value.harmony }
            : { kind: "neutral", chroma: value.chroma }
        }
        break
      case "state":
        if ("alpha" in value && typeof value.alpha === "number" && "tint" in value) {
          const tint = value.tint
          if (typeof tint === "object" && tint !== null && "light" in tint && "dark" in tint) {
            const [light, dark] = [parseTint(tint.light), parseTint(tint.dark)]
            if (light !== null && dark !== null) {
              return { kind: "state", alpha: value.alpha, tint: { light, dark } }
            }
          }
        }
        break
      case "art":
        if (
          "hue" in value &&
          (value.hue === 1 || value.hue === 2 || value.hue === 3) &&
          "chroma" in value &&
          typeof value.chroma === "number" &&
          "lightness" in value &&
          typeof value.lightness === "object" &&
          value.lightness !== null &&
          "light" in value.lightness &&
          typeof value.lightness.light === "number" &&
          "dark" in value.lightness &&
          typeof value.lightness.dark === "number"
        ) {
          return {
            kind: "art",
            hue: value.hue,
            chroma: value.chroma,
            lightness: { light: value.lightness.light, dark: value.lightness.dark },
          }
        }
    }
  }
  throw new Error(`${name} has a me.wpei.derive recipe this build cannot read.`)
}

function assertNever(value: never): never {
  throw new Error(`Unhandled recipe ${JSON.stringify(value)}.`)
}

function parseTint(value: unknown): StateTint | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "lightness" in value &&
    typeof value.lightness === "number" &&
    "chroma" in value &&
    typeof value.chroma === "number" &&
    "alpha" in value &&
    typeof value.alpha === "number"
  ) {
    return { lightness: value.lightness, chroma: value.chroma, alpha: value.alpha }
  }
  return null
}

function percent(alpha: number): string {
  return `${Number((alpha * 100).toFixed(2))}%`
}

function turned(lightness: number | string, chroma: number, alpha = ""): string {
  return `oklch(from var(--seed) ${lightness} min(c, ${chroma}) calc(h + var(--harmony-turn, 0))${alpha})`
}

function harmonyMix(plain: string, tinted: string): string {
  return `color-mix(in oklab, ${plain}, ${tinted} var(--harmony-mix, 0%))`
}

function state(alpha: number, tint: StateTint): string {
  return harmonyMix(
    `oklch(from var(--foreground) l c h / ${percent(alpha)})`,
    turned(tint.lightness, tint.chroma, ` / ${percent(tint.alpha)}`)
  )
}

function accent(mode: Mode): string {
  const [min, max] = mode === "light" ? [0.4, 0.72] : [0.65, 0.8]
  const over = `max(0, l - ${max})`
  const chroma =
    mode === "light" ? `calc(c + ${over} * 0.25)` : `min(calc(c + ${over} * 0.25), 0.2)`
  return `oklch(from var(--seed) clamp(${min}, l, ${max}) ${chroma} calc(h - ${over} * 140 * ${yellowWeight}))`
}

function edge(mode: Mode): string {
  return mode === "light"
    ? "oklch(from var(--primary) min(calc(l - 0.0495), 0.64) calc(c + 0.019) calc(h - 5.98))"
    : "var(--primary)"
}

const inkToPaper = Number((paper - ink).toFixed(3))

const onAccentByLightness = `oklch(from var(--primary) calc(${ink} + clamp(0, (0.565 - l) * 1000, 1) * ${inkToPaper}) 0 0)`

const onAccentByContrast = `oklch(from contrast-color(var(--primary)) calc(${ink} + l * ${inkToPaper}) 0 0)`

function neutralParts(token: SourceToken): { lightness: string; alpha: string } {
  const [, lightness, alpha] = staticPattern.exec(token.css) ?? []
  if (lightness === undefined) {
    throw new Error(`${token.name} must be an oklch colour to take a neutral recipe.`)
  }
  return { lightness, alpha: alpha === undefined ? "" : ` / ${alpha}` }
}

function withHarmony(token: SourceToken, plain: string, harmony: number | undefined): string {
  if (harmony === undefined) {
    return plain
  }
  const { lightness, alpha } = neutralParts(token)
  return harmonyMix(plain, turned(lightness, harmony, alpha))
}

function neutral(token: SourceToken, chroma: number): string {
  const { lightness, alpha } = neutralParts(token)
  return `oklch(from var(--seed) ${lightness} calc(var(--mood-chroma) * ${chroma}) h${alpha})`
}

function inDark(selectors: ReadonlyArray<string>): ReadonlyArray<string> {
  return selectors.flatMap((selector) =>
    selector === ":root" ? [".dark"] : [`.dark${selector}`, `.dark ${selector}`]
  )
}

function rule(selectors: ReadonlyArray<string>, declarations: Declarations): Rule {
  return { selector: selectors.join(", "), declarations }
}

const accentSelectors = [":root", "[data-theme]", "[data-mood]", "[data-harmony]"]

const analogousOn = '[data-harmony^="analogous"]'

const harmonySelectors = [
  analogousOn,
  `${analogousOn} :is([data-theme], [data-mood], [data-harmony]):not(:where(${moodOn}))`,
]

const neutralSelectors = [moodOn, `${moodOn} :is([data-theme], [data-mood], [data-harmony])`]

const resetSelectors = ['[data-mood="neutral"]', `${moodOn} [data-mood="neutral"]`]

function withRecipes(tokens: ReadonlyArray<SourceToken>) {
  return tokens.flatMap((token) => {
    const recipe = parseRecipe(token.name, token.recipe)
    return recipe === null ? [] : [{ token, recipe }]
  })
}

function modeRules(mode: Mode, tokens: ReadonlyArray<SourceToken>) {
  const recipes = withRecipes(tokens)
  const select = (selectors: ReadonlyArray<string>) =>
    mode === "light" ? selectors : inDark(selectors)
  const accentDeclarations = recipes.flatMap(({ token, recipe }): Declarations => {
    switch (recipe.kind) {
      case "accent":
        return [[`--${token.name}`, accent(mode)]]
      case "edge":
        return [[`--${token.name}`, edge(mode)]]
      case "on-accent":
        return [[`--${token.name}`, onAccentByLightness]]
      case "state":
        return [[`--${token.name}`, state(recipe.alpha, recipe.tint[mode])]]
      case "neutral":
      case "art":
        return []
      default:
        return assertNever(recipe)
    }
  })
  const neutrals = recipes.flatMap(({ token, recipe }) =>
    recipe.kind === "neutral" ? [{ token, chroma: recipe.chroma, harmony: recipe.harmony }] : []
  )
  const declare = (entries: typeof neutrals, base: (entry: (typeof neutrals)[number]) => string) =>
    entries.map(
      (entry) =>
        [`--${entry.token.name}`, withHarmony(entry.token, base(entry), entry.harmony)] as const
    )
  const plain = ({ token }: (typeof neutrals)[number]) => token.css
  const harmonised = declare(
    neutrals.filter(({ harmony }) => harmony !== undefined),
    plain
  )
  const contrast = recipes.flatMap(
    ({ token, recipe }): Declarations =>
      recipe.kind === "on-accent" ? [[`--${token.name}`, onAccentByContrast]] : []
  )
  const art = recipes.flatMap(
    ({ token, recipe }): Declarations =>
      recipe.kind === "art"
        ? [
            [
              `--${token.name}`,
              `oklch(${recipe.lightness[mode]} ${recipe.chroma} var(--art-hue-${recipe.hue}))`,
            ],
          ]
        : []
  )
  return {
    art: rule(select(["[data-art]"]), art),
    supported: [
      rule(select(accentSelectors), accentDeclarations),
      rule(
        mode === "light" ? harmonySelectors : [...inDark(harmonySelectors), `${analogousOn} .dark`],
        harmonised
      ),
      rule(
        select(neutralSelectors),
        declare(neutrals, ({ token, chroma }) => neutral(token, chroma))
      ),
      rule(select(resetSelectors), declare(neutrals, plain)),
    ],
    contrast: [rule(select(accentSelectors), contrast)],
  }
}

export function buildDerivedRules({
  light,
  dark,
}: {
  light: ReadonlyArray<SourceToken>
  dark: ReadonlyArray<SourceToken>
}): DerivedRules {
  const seed = withRecipes(light).find(({ recipe }) => recipe.kind === "accent")
  if (seed === undefined) {
    throw new Error("No light token has an accent recipe to take the default --seed from.")
  }
  const darkRecipes = new Map(withRecipes(dark).map(({ token, recipe }) => [token.name, recipe]))
  for (const { token, recipe } of withRecipes(light)) {
    const other = darkRecipes.get(token.name)
    if (recipe.kind === "art" && JSON.stringify(other) !== JSON.stringify(recipe)) {
      throw new Error(`${token.name} has different art recipes in the light and dark token files.`)
    }
  }
  const lightRules = modeRules("light", light)
  const darkRules = modeRules("dark", dark)
  return [
    {
      condition: null,
      rules: [
        rule([":where(:root)"], [["--seed", seed.token.css]]),
        ...[lightRules.art, darkRules.art].filter((candidate) => candidate.declarations.length > 0),
      ],
    },
    {
      condition: `@supports ${relativeColour}`,
      rules: [
        rule(['[data-mood="neutral"]'], [["--mood-chroma", "0"]]),
        ...moods.map(([name, chroma]) =>
          rule([`[data-mood="${name}"]`], [["--mood-chroma", String(chroma)]])
        ),
        ...harmonies.map(([name, declarations]) =>
          rule([`[data-harmony="${name}"]`], declarations)
        ),
        ...lightRules.supported,
        ...darkRules.supported,
      ].filter((candidate) => candidate.declarations.length > 0),
    },
    {
      condition: `@supports (color: contrast-color(red)) and ${relativeColour}`,
      rules: [...lightRules.contrast, ...darkRules.contrast].filter(
        (candidate) => candidate.declarations.length > 0
      ),
    },
  ]
}

export function buildPresetRules(
  presets: ReadonlyArray<{ name: string; css: string }>
): DerivedRules {
  return [
    {
      condition: null,
      rules: presets.map(({ name, css }) => rule([`[data-theme="${name}"]`], [["--seed", css]])),
    },
  ]
}

function ruleCss({ selector, declarations }: Rule, indent: string): string {
  const body = declarations.map(([name, value]) => `${indent}  ${name}: ${value};`).join("\n")
  return `${indent}${selector} {\n${body}\n${indent}}`
}

export function toCss(blocks: DerivedRules): string {
  return blocks
    .map(({ condition, rules }) =>
      condition === null
        ? rules.map((candidate) => ruleCss(candidate, "")).join("\n\n")
        : `${condition} {\n${rules.map((candidate) => ruleCss(candidate, "  ")).join("\n\n")}\n}`
    )
    .map((block) => `${block}\n`)
    .join("\n")
}

export function toRegistryCss(blocks: DerivedRules): RegistryCss {
  const entries = (rules: ReadonlyArray<Rule>): Array<[string, Record<string, string>]> =>
    rules.map(({ selector, declarations }) => [selector, Object.fromEntries(declarations)])
  return Object.fromEntries(
    blocks.flatMap(
      ({ condition, rules }): Array<[string, RegistryCss[string]]> =>
        condition === null ? entries(rules) : [[condition, Object.fromEntries(entries(rules))]]
    )
  )
}
