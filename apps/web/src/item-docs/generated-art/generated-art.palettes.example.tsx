import type * as React from "react"
import { artPalette } from "@/lib/generated-art.ts"

const palettes = ["usr_1000", "usr_1014", "usr_1027"].map((seed) => ({
  seed,
  ...artPalette(seed),
}))

export function GeneratedArtPalettes(): React.ReactElement {
  return (
    <ul className="grid w-full grid-cols-3 gap-related">
      {palettes.map(({ seed, tier, style }) => (
        <li key={seed} className="flex flex-col gap-related text-sm">
          <span
            data-art=""
            style={style}
            className="size-20 rounded-full bg-linear-135 from-art-avatar-start via-art-avatar-mid to-art-avatar-end"
          />
          <span>
            {tier} <code className="text-muted-foreground text-xs">{seed}</code>
          </span>
        </li>
      ))}
    </ul>
  )
}
