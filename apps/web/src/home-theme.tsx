import { useHydrated } from "@tanstack/react-router"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import { TableLockup } from "./lockups/comparison-table/table-lockup.tsx"
import { Segmented } from "./playground/playground-controls.tsx"
import { focusRing, segmentItem } from "./playground/playground-styles.ts"
import { SeedPicker } from "./playground/seed-controls.tsx"
import { setThemeToken, siteThemeCss, themeModes, tokensByName } from "./playground/theme-css.ts"
import { savePlaygroundTheme, usePlaygroundTheme } from "./playground/theme-store.ts"

const siteRadius = tokensByName(siteThemeCss, "light").get("--radius")?.value ?? "0.625rem"

function radiusPixels(value: string): number | null {
  const [, amount, unit] = /^(\d*\.?\d+)(rem|px)$/.exec(value) ?? []
  return amount === undefined ? null : Math.round(Number(amount) * (unit === "rem" ? 16 : 1))
}

function isSampleLink(event: React.MouseEvent): boolean {
  const anchor = event.target instanceof Element ? event.target.closest("a") : null
  return anchor?.hostname.endsWith("example.com") === true
}

export function HomeTheme(): React.ReactElement {
  const section = React.useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const hydrated = useHydrated()
  const isReduced = hydrated && prefersReduced === true
  const theme = usePlaygroundTheme()
  const titleId = React.useId()
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "center center"] })
  const tilt = useTransform(scrollYProgress, [0, 1], [18, 0])
  const transform = useTransform(tilt, (degrees) =>
    degrees < 0.1 || isReduced ? "none" : `perspective(1600px) rotateX(${degrees}deg)`
  )
  const css = theme.css || siteThemeCss
  const ownRadius = tokensByName(css, "light").get("--radius")?.value
  const radius = radiusPixels(ownRadius ?? siteRadius) ?? radiusPixels(siteRadius) ?? 0

  function handleRadius(pixels: number) {
    const value = `${pixels / 16}rem`
    const next =
      ownRadius === undefined
        ? `${css}\n\n:root {\n  --radius: ${value};\n}`
        : setThemeToken(css, "light", "--radius", value)
    savePlaygroundTheme({ ...theme, css: next === siteThemeCss ? "" : next })
  }

  return (
    <section
      ref={section}
      aria-labelledby={titleId}
      className="overflow-x-clip bg-primary py-page text-primary-foreground"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-page px-5 sm:px-10 lg:px-16">
        <h2
          id={titleId}
          className="font-bold text-[clamp(3.5rem,13vw,10rem)] leading-[0.86] tracking-[-0.04em] [font-stretch:112%]"
        >
          Make it yours.
        </h2>
        <div className="flex flex-col gap-section">
          <div className="flex flex-col gap-1 self-stretch rounded-lg bg-background p-1 text-foreground lg:flex-row lg:items-center lg:self-start">
            <SeedPicker
              accent={theme.accent}
              onAccentChange={(accent) => savePlaygroundTheme({ ...theme, accent })}
              className="grid grid-cols-2 bg-transparent p-0 *:justify-start sm:grid-cols-3 md:grid-cols-5"
            />
            <div
              aria-hidden="true"
              className="mx-1 my-1 h-px bg-border lg:my-0 lg:h-16 lg:w-px lg:shrink-0"
            />
            <div className="flex flex-wrap items-center gap-related px-1 lg:flex-col lg:items-start">
              <label className="flex min-h-8 items-center gap-related px-2 text-xs">
                Radius
                <input
                  type="range"
                  aria-label="Radius"
                  aria-valuetext={`${radius} pixels`}
                  min={0}
                  max={16}
                  value={radius}
                  onChange={(event) => handleRadius(Number(event.target.value))}
                  className={cn("w-32 accent-primary pointer-coarse:h-hit-coarse", focusRing)}
                />
                <output aria-hidden="true" className="w-8 text-right tabular-nums">
                  {radius}px
                </output>
              </label>
              <Segmented label="Mode">
                {themeModes.map(({ mode, label }) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={theme.mode === mode}
                    onClick={() => savePlaygroundTheme({ ...theme, mode })}
                    className={segmentItem}
                  >
                    {label}
                  </button>
                ))}
              </Segmented>
            </div>
          </div>
          <motion.div
            style={{ transform, transformOrigin: "top" }}
            onClickCapture={(event: React.MouseEvent) => {
              if (isSampleLink(event)) {
                event.preventDefault()
              }
            }}
            className="min-w-0 text-foreground"
          >
            <TableLockup state="loaded" isBarBelowTable />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
