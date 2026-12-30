import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { focusRing } from "./playground-styles.ts"
import {
  setSharedThemeToken,
  siteThemeCss,
  type ThemeMode,
  themeValues,
  tokensByName,
} from "./theme-css.ts"

function radiusPixels(value: string | undefined): number | null {
  if (value === "0") {
    return 0
  }
  const [, amount, unit] = /^(\d*\.?\d+)(rem|px)$/.exec(value ?? "") ?? []
  return amount === undefined ? null : Math.round(Number(amount) * (unit === "rem" ? 16 : 1))
}

const siteRadiusPixels =
  radiusPixels(tokensByName(siteThemeCss, "light").get("--radius")?.value) ?? 10

export function RadiusControl({
  css,
  mode,
  onCssChange,
}: {
  css: string
  mode: ThemeMode
  onCssChange: (css: string) => void
}): React.ReactElement {
  const radius = radiusPixels(themeValues(css)[mode].get("--radius")) ?? siteRadiusPixels

  return (
    <div className="flex min-h-8 items-center gap-related text-xs">
      <input
        type="range"
        aria-label="Radius"
        aria-valuetext={`${radius} pixels`}
        min={0}
        max={16}
        value={radius}
        onChange={(event) =>
          onCssChange(setSharedThemeToken(css, "--radius", `${Number(event.target.value) / 16}rem`))
        }
        className={cn("w-32 accent-primary pointer-coarse:h-hit-coarse", focusRing)}
      />
      <output aria-hidden="true" className="w-8 text-right tabular-nums">
        {radius}px
      </output>
    </div>
  )
}
