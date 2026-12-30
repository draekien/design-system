import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { previewCardSpecification, previewCardStates } from "./preview-card.specifications.tsx"
import { OpenPreview, PersonDetails } from "./preview-card-open.specifications.tsx"

const source = registrySource("components/preview-card.tsx", "components/card.tsx")

function classesOf(selector: string): ReadonlyArray<string> {
  return document.querySelector(selector)?.getAttribute("class")?.split(" ") ?? []
}

describe("preview card specifications", () => {
  it("lists only classes the source has", () => {
    const classes = sourcedClasses(previewCardSpecification).filter(
      (name) => !["sideOffset", "=", "4,", "render={<span", "/>}"].includes(name)
    )

    expect(missingClasses(classes, source)).toEqual([])
    expect(source).toContain("sideOffset = 4,")
    expect(source).toContain("render={<span />}")
  })

  it("splits the variants by content, since no prop changes the look", () => {
    expect(
      previewCardSpecification.variants?.map(({ by, rows }) => [by, rows.map(({ name }) => name)])
    ).toEqual([["Content", ["Subject", "Facts", "Link"]]])
  })

  it("lists the enter scale token", () => {
    expect(Object.keys(tokensOf("preview-card") ?? {})).toEqual(["enter-scale"])
  })

  it("draws the listed classes on the card and its trigger", async () => {
    render(
      <OpenPreview trigger="Owner">
        <PersonDetails name="Mira Okafor" description="Security" link="Profile" />
      </OpenPreview>
    )
    await screen.findByRole("heading", { name: "Mira Okafor" })

    expect(classesOf("[data-slot=preview-card-content]")).toEqual(
      expect.arrayContaining([
        "w-60",
        "p-3",
        "rounded-lg",
        "gap-related",
        "bg-popover",
        "text-popover-foreground",
        "inset-ring",
        "inset-ring-border",
        "shadow-popover",
        "**:data-[slot=card-name]:text-sm",
        "**:data-[slot=card-name]:font-medium",
        "**:data-[slot=card-name]:line-clamp-none",
        "**:data-[slot=card-description]:whitespace-normal",
      ])
    )
    expect(classesOf("[data-slot=preview-card-trigger]")).toEqual(
      expect.arrayContaining([
        "min-h-6",
        "min-w-6",
        "[&[tabindex='0']]:pointer-coarse:min-h-hit-coarse",
      ])
    )
    expect(classesOf("[data-slot=card-description]")).toContain("text-muted-foreground")
  })

  it("lists only state behaviour the source has", () => {
    for (const { from } of previewCardStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })
})
