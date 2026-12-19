import { describe, expect, it } from "vitest"
import { type ArtPalette, artCover, artPalette } from "@/lib/generated-art.ts"

const seeds = Array.from({ length: 20000 }, (_, i) => `user-${i}`)

const palettes = seeds.map(artPalette)

function hues({ style }: ArtPalette): [number, number, number] {
  return [Number(style["--art-hue-1"]), Number(style["--art-hue-2"]), Number(style["--art-hue-3"])]
}

describe("artPalette", () => {
  it("returns the same palette for the same seed", () => {
    expect(artPalette("mira.okafor@example.com")).toEqual(artPalette("mira.okafor@example.com"))
  })

  it("gives different seeds different hues", () => {
    const distinct = new Set(palettes.slice(0, 200).map((palette) => hues(palette)[0]))
    expect(distinct.size).toBeGreaterThan(120)
  })

  it("draws a palette for an empty seed", () => {
    expect(artPalette("").tier).toMatch(/^(single|dual|shiny)$/)
  })

  it("never draws a yellow hue from 75 to 115 degrees", () => {
    const outside = palettes
      .flatMap((palette) => hues(palette))
      .filter((first) => (first >= 75 && first <= 115) || first < 0 || first >= 360)
    expect(outside).toEqual([])
  })

  it("draws dual about 1 in 8 and shiny about 1 in 256", () => {
    const counts = { single: 0, dual: 0, shiny: 0 }
    for (const { tier } of palettes) counts[tier] += 1
    expect(counts.dual / seeds.length).toBeGreaterThan(0.1)
    expect(counts.dual / seeds.length).toBeLessThan(0.15)
    expect(counts.shiny).toBeGreaterThan(40)
    expect(counts.shiny).toBeLessThan(120)
  })

  it("keeps one hue for single, adds +60 for dual, and steps 60 degrees for shiny, past the yellow band", () => {
    const byTier = new Map(palettes.map((palette) => [palette.tier, palette]))
    const turn = (h: number, by: number) => {
      const stepped = (h + by) % 360
      return stepped >= 75 && stepped <= 115 ? stepped + 41 : stepped
    }
    const pick = (tier: ArtPalette["tier"]): ArtPalette => {
      const palette = byTier.get(tier)
      if (palette === undefined) throw new Error(`No ${tier} palette in the seeds.`)
      return palette
    }
    const [s1, s2, s3] = hues(pick("single"))
    expect([s2, s3]).toEqual([s1, s1])
    const [d1, d2, d3] = hues(pick("dual"))
    expect([d2, d3]).toEqual([d1, turn(d1, 60)])
    const [h1, h2, h3] = hues(pick("shiny"))
    expect([h2, h3]).toEqual([turn(h1, 60), turn(h1, 120)])
  })
})

describe("artCover", () => {
  it("returns the same cover for the same seed", () => {
    expect(artCover("user-42")).toEqual(artCover("user-42"))
  })

  it("shares the seed's palette", () => {
    const { tier, style } = artCover("user-42")
    expect({ tier, style }).toEqual(artPalette("user-42"))
  })

  it("gives two dots covers on the same side different layouts", () => {
    const layouts = seeds
      .slice(0, 400)
      .map(artCover)
      .flatMap((cover) => (cover.pattern === "dots" ? [JSON.stringify(cover.dots)] : []))
    expect(new Set(layouts).size).toBeGreaterThan(layouts.length / 2)
  })

  it("draws each of the four patterns", () => {
    const patterns = new Set(seeds.slice(0, 400).map((seed) => artCover(seed).pattern))
    expect([...patterns].sort()).toEqual(["contours", "dots", "hills", "waves"])
  })

  it("draws the parts of each pattern inside the 300 by 100 cover", () => {
    for (const seed of seeds.slice(0, 400)) {
      const cover = artCover(seed)
      switch (cover.pattern) {
        case "hills":
          expect(cover.ridges.map((ridge) => ridge.tone)).toEqual([1, 2, 3])
          for (const ridge of cover.ridges) expect(ridge.d).toMatch(/^M-16 /)
          expect(cover.ridges.map((ridge) => ridge.shift)).toEqual([
            { x: 12, y: 6 },
            { x: 7, y: 4 },
            { x: 3, y: 2 },
          ])
          break
        case "contours":
          expect(cover.rings).toHaveLength(11)
          for (const ring of cover.rings) expect(ring).toMatch(/^M.+Z$/)
          break
        case "dots":
          expect(cover.dots.length).toBeGreaterThan(40)
          for (const dot of cover.dots) {
            expect(dot.cx).toBeGreaterThan(0)
            expect(dot.cx).toBeLessThan(300)
            expect(dot.cy).toBeGreaterThan(0)
            expect(dot.cy).toBeLessThan(100)
            expect(dot.r).toBeGreaterThan(0)
            expect(dot.r).toBeLessThanOrEqual(5)
          }
          break
        case "waves":
          expect(cover.lines).toHaveLength(9)
          expect(cover.wavelength).toBeGreaterThan(150)
          expect(cover.wavelength).toBeLessThan(252)
          break
      }
    }
  })
})
