import type * as React from "react"
import { type ArtCover, type ArtTone, artCover } from "@/lib/generated-art.ts"

const covers = ["usr_1000", "usr_1015", "usr_1003", "usr_1005"].map((seed) => ({
  seed,
  cover: artCover(seed),
}))

const fill: Record<ArtTone, string> = {
  1: "fill-art-tone-1",
  2: "fill-art-tone-2",
  3: "fill-art-tone-3",
}

const stroke: Record<ArtTone, string> = {
  1: "stroke-art-tone-1",
  2: "stroke-art-tone-2",
  3: "stroke-art-tone-3",
}

function shapes(cover: ArtCover): React.ReactNode {
  switch (cover.pattern) {
    case "hills":
      return cover.ridges.map((ridge) => (
        <path key={ridge.tone} d={ridge.d} className={fill[ridge.tone]} />
      ))
    case "contours":
      return cover.rings.map((ring) => (
        <path key={ring} d={ring} fill="none" className="stroke-art-tone-2" />
      ))
    case "dots":
      return cover.dots.map((dot) => (
        <circle
          key={`${dot.cx} ${dot.cy}`}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          className={fill[dot.tone]}
        />
      ))
    case "waves":
      return cover.lines.map((line) => (
        <path key={line.d} d={line.d} fill="none" strokeWidth={1.5} className={stroke[line.tone]} />
      ))
  }
}

export function GeneratedArtCovers(): React.ReactElement {
  return (
    <ul className="grid w-full grid-cols-2 gap-related">
      {covers.map(({ seed, cover }) => (
        <li key={seed} className="flex flex-col gap-related text-sm">
          <svg
            data-art=""
            style={cover.style}
            viewBox="0 0 300 100"
            aria-hidden="true"
            className="aspect-3/1 w-full rounded-sm bg-art-surface"
          >
            {shapes(cover)}
          </svg>
          <span>
            {cover.pattern} <code className="text-muted-foreground text-xs">{seed}</code>
          </span>
        </li>
      ))}
    </ul>
  )
}
