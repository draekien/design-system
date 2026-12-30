import tokenFile from "@/tokens/component.tokens.json" with { type: "json" }
import type { Specification } from "../components/specification.ts"

export type ComponentToken = {
  $value: number | { value: number; unit: string }
  $extensions?: { "me.wpei.unit"?: string }
}

const componentTokens: Readonly<Record<string, Readonly<Record<string, ComponentToken>>>> =
  tokenFile.component

export function tokensOf(item: string): Readonly<Record<string, ComponentToken>> | undefined {
  return componentTokens[item]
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
  return `By ${by.toLowerCase()}`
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
