import tokenFile from "@/tokens/component.tokens.json" with { type: "json" }
import type { Specification } from "../item-docs/specification.ts"

export type ComponentToken = {
  $value: number | { value: number; unit: string }
  $extensions?: { "me.wpei.unit"?: string }
}

const componentTokens: Readonly<Record<string, Readonly<Record<string, ComponentToken>>>> =
  tokenFile.component

const tokenGroups: Readonly<Record<string, string>> = { "inline-item": "status-media" }

export function tokensOf(item: string): Readonly<Record<string, ComponentToken>> | undefined {
  return componentTokens[tokenGroups[item] ?? item]
}

/** The CSS variable that carries one of an item's component tokens. */
export function tokenVariable(item: string, name: string): string {
  return `--${tokenGroups[item] ?? item}-${name}`
}

/** The color token a class sets, with its opacity in percent where the class gives one. */
export function colorOf(className: string): { token: string; opacity?: string } {
  const variable = /:var\(--(?:color-)?([\w-]+)\)\]$/.exec(className)?.[1]
  const [token = className, opacity] = (
    variable ??
    className.replace(/^(?:.*:)?(?:bg|text|border|fill|stroke|inset-ring|ring|outline)-/, "")
  ).split("/")
  return { token, opacity }
}

/** What the Color table prints for a class: `ring 40%` for `inset-ring-ring/40`. */
export function colorName(className: string | null): string {
  if (className === null) {
    return "none"
  }
  const { token, opacity } = colorOf(className)
  return opacity === undefined ? token : `${token} ${opacity}%`
}

/** The Color table's columns after its first, in page order. */
export function colorHeads({ colorParts }: Specification): readonly [string, string, string] {
  return [
    colorParts?.container ?? "Container",
    colorParts?.label ?? "Label",
    colorParts?.border ?? "Border",
  ]
}

const sections = [
  { id: "variants", label: "Variants" },
  { id: "configurations", label: "Configurations" },
  { id: "anatomy", label: "Anatomy" },
  { id: "color", label: "Color" },
  { id: "states", label: "States" },
  { id: "measurements", label: "Measurements" },
  { id: "tokens", label: "Tokens" },
] as const

export type SpecificationSectionId = (typeof sections)[number]["id"]

export function tokenValue({ $value, $extensions }: ComponentToken): string {
  return typeof $value === "number"
    ? [$value, $extensions?.["me.wpei.unit"]].join("")
    : [$value.value, $value.unit].join("")
}

export function variantTableId(by: string): string {
  return `variants-${by.toLowerCase()}`
}

export function variantTableTitle(by: string): string {
  return `By ${/[a-z][A-Z]/.test(by) ? by : by.toLowerCase()}`
}

/** The sections a specification draws, in page order, as "On this page" entries. */
export function specificationNav(
  item: string,
  specification: Specification
): ReadonlyArray<{
  id: SpecificationSectionId
  label: string
  children?: ReadonlyArray<{ id: string; label: string }>
}> {
  return sections
    .filter(({ id }) =>
      id === "tokens" ? tokensOf(item) !== undefined : specification[id] !== undefined
    )
    .map((section) =>
      section.id === "variants" && specification.variants !== undefined
        ? {
            ...section,
            children: specification.variants.map(({ by }) => ({
              id: variantTableId(by),
              label: variantTableTitle(by),
            })),
          }
        : section
    )
}
