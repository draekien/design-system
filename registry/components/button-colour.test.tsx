import { readFileSync } from "node:fs"
import { join } from "node:path"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Button, buttonClass } from "@/components/button.tsx"
import { readThemes, tintedContrastRatio } from "../tokens/contrast.ts"

function styles(path: string): string {
  return readFileSync(join(import.meta.dirname, "../styles", path), "utf8")
}

const themes = readThemes(styles("tokens.gen.css"))
const css = styles("button.css")
const filledDestructive = '[data-slot="button"][data-variant="filled"][data-color="destructive"]'

function layerOpacity(state: string): number {
  const rule = css
    .split("}")
    .find(
      (block) =>
        block.includes(filledDestructive) && block.includes(state) && block.includes("opacity:")
    )
  return Number(/opacity: ([\d.]+)/.exec(rule ?? "")?.[1])
}

describe("button colour", () => {
  it.each(["light", "dark"] as const)(
    "keeps a filled destructive label at 4.5:1 at rest, hovered and open in %s",
    (theme) => {
      const { background, destructive, foreground } = themes[theme]
      if (!(background && destructive && foreground)) {
        throw new Error("The theme lacks a colour.")
      }

      for (const alpha of [0, layerOpacity(":hover"), layerOpacity('[aria-expanded="true"]')]) {
        expect(
          tintedContrastRatio(background, { under: destructive, over: foreground, alpha })
        ).toBeGreaterThanOrEqual(4.5)
      }
    }
  )

  it("fills destructive with no gradient and keeps a ghost destructive unfilled", () => {
    const filled = buttonClass({ color: "destructive" }).split(" ")
    const ghost = buttonClass({ variant: "ghost", color: "destructive" }).split(" ")

    expect(filled).toContain("bg-destructive")
    expect(filled).toContain("text-background")
    expect(filled).not.toContain("bg-linear-to-b")
    expect(ghost).toContain("text-destructive")
    expect(ghost).not.toContain("bg-destructive")
    expect(ghost).not.toContain("button-lit-edge")
  })

  it("deepens a filled destructive fill while it asks", () => {
    render(
      <Button
        color="destructive"
        confirmation={{ kind: "press", verb: "void", question: "Void it?", isAsking: true }}
      >
        Void invoice
      </Button>
    )

    expect(screen.getByRole("button").hasAttribute("data-asking")).toBe(true)
    expect(layerOpacity("[data-asking]")).toBe(0.3)
  })

  it("accepts a variant chosen while the page runs", () => {
    const chosen = [true, false].map((quiet) => (
      <Button key={String(quiet)} variant={quiet ? "ghost" : "outline"}>
        Export
      </Button>
    ))

    expect(chosen).toHaveLength(2)
  })

  it("accepts only the listed variant and colour pairs", () => {
    const rejected = [
      // @ts-expect-error outline takes only neutral
      <Button key="outline" variant="outline" color="destructive" />,
      // @ts-expect-error filled takes no neutral
      <Button key="filled" color="neutral" />,
      // @ts-expect-error hero takes only primary
      <Button key="hero" variant="hero" color="secondary" />,
    ]

    expect(rejected).toHaveLength(3)
  })
})
