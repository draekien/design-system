import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import type { SelectionBarMenuItemProps } from "@/components/selection-bar.tsx"
import { Anatomy } from "../../playground/anatomy.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { selectionBarAccessibility } from "./selection-bar.accessibility.tsx"
import { selectionBarGuidelines } from "./selection-bar.guidelines.tsx"
import { selectionBarSpecification, selectionBarStates } from "./selection-bar.specifications.tsx"

const source = registrySource(
  "components/selection-bar.tsx",
  "components/button.tsx",
  "components/separator.tsx"
)

const colors = {
  neutral: true,
  destructive: true,
} satisfies Record<NonNullable<SelectionBarMenuItemProps["color"]>, true>

const specimens = [
  ...(selectionBarSpecification.variants ?? []).flatMap(({ rows }) => rows),
  ...selectionBarStates,
]

function drawnClasses(): ReadonlySet<string> {
  const { anatomy } = selectionBarSpecification
  const { container, unmount } = render(
    <>
      {anatomy === undefined ? null : <Anatomy anatomy={anatomy} />}
      {specimens.map(({ name, Specimen }) => (
        <Specimen key={name} />
      ))}
    </>
  )
  const classes = new Set(
    Array.from(container.querySelectorAll("*")).flatMap((element) => [...element.classList])
  )
  unmount()
  return classes
}

describe("selection bar specifications", () => {
  it("lists only classes the registry source has", () => {
    expect(missingClasses(sourcedClasses(selectionBarSpecification), source)).toEqual([])
  })

  it("lists only classes a drawn part has, apart from the closed menu's", () => {
    const drawn = drawnClasses()
    const inMenuPopup = new Set(["w-48", "shadow-popover"])

    expect(
      sourcedClasses(selectionBarSpecification).filter(
        (name) => !(drawn.has(name) || inMenuPopup.has(name))
      )
    ).toEqual([])
  })

  it("lists only state classes and props the source has", () => {
    for (const { from } of selectionBarStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists every menu item color", () => {
    const table = selectionBarSpecification.variants?.find(({ by }) => by === "Color")

    expect(table?.rows.map(({ name }) => name)).toEqual(
      Object.keys(colors).map((color) => `color="${color}"`)
    )
  })

  it("draws no specimen on any tab fixed over the page", () => {
    const { anatomy } = selectionBarSpecification
    const everySpecimen = [
      ...specimens.map(({ Specimen }) => Specimen),
      ...selectionBarGuidelines.flatMap(({ examples }) => examples.map((each) => each.Specimen)),
      ...selectionBarAccessibility.topics.flatMap(({ examples }) =>
        examples.map((each) => each.Specimen)
      ),
      ...selectionBarAccessibility.labelling.examples.map((each) => each.Specimen),
    ]
    const { container } = render(
      <>
        {anatomy === undefined ? null : <Anatomy anatomy={anatomy} />}
        {everySpecimen.map((Specimen, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the list never reorders
          <Specimen key={index} />
        ))}
      </>
    )

    expect(container.querySelectorAll("[data-slot=selection-bar]").length).toBeGreaterThan(0)
    expect(container.querySelectorAll(".fixed")).toHaveLength(0)
  })
})
