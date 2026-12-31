import { type LibDocs, requireSource } from "../item-docs.ts"
import { GeneratedArtCovers } from "./generated-art.covers.example.tsx"
import { GeneratedArtPalettes } from "./generated-art.palettes.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const generatedArtDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { artPalette } from "@/lib/generated-art"`,
    code: `const { style } = artPalette(person.id)

<span
  data-art=""
  style={style}
  className="bg-linear-135 from-art-avatar-start via-art-avatar-mid to-art-avatar-end"
/>`,
    description:
      "Seed with a stable id, or a username or email when there is none; never a name that can change. The same seed draws the same art on the server and the client. The art is decorative: the person's name beside it carries the meaning.",
  },
  examples: [
    {
      name: "generated-art-palettes",
      title: "Palettes",
      description:
        "Use when a person has no picture: most seeds draw one hue, 1 in 8 two, 1 in 256 three.",
      Preview: GeneratedArtPalettes,
      source: requireSource(sources, "./generated-art.palettes.example.tsx"),
    },
    {
      name: "generated-art-covers",
      title: "Covers",
      description:
        "Copy to draw a person's cover in an SVG, whichever of the four patterns its seed picks.",
      Preview: GeneratedArtCovers,
      source: requireSource(sources, "./generated-art.covers.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "artPalette",
      signature: "artPalette(seed: string): ArtPalette",
      description: `Returns { tier, style }: tier is "single", "dual" or "shiny", for one, two or three hues, and style, set on an element marked data-art, makes the art colours inside it draw in the seed's hues.`,
    },
    {
      kind: "function",
      name: "artCover",
      signature: "artCover(seed: string): ArtCover",
      description: `Returns the seed's palette plus a pattern, "hills", "contours", "dots" or "waves", and its shapes for a 300 by 100 viewBox: ridges, dots or lines, each with a tone from 1 to 3, or rings, which have none.`,
    },
  ],
}
