import { useHydrated } from "@tanstack/react-router"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import * as React from "react"
import { TableLockup } from "./lockups/comparison-table/table-lockup.tsx"
import { Segmented } from "./playground/playground-controls.tsx"
import { segmentItem } from "./playground/playground-styles.ts"
import { RadiusControl } from "./playground/radius-control.tsx"
import { ControlRow, HarmonyPicker, MoodPicker, SeedPicker } from "./playground/seed-controls.tsx"
import { siteThemeCss, themeModes } from "./playground/theme-css.ts"
import { savePlaygroundTheme, usePlaygroundTheme } from "./playground/theme-store.ts"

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
  function handleCss(next: string) {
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
          <div className="flex flex-col gap-1 self-stretch rounded-lg bg-background p-1 text-foreground lg:self-start">
            <SeedPicker
              accent={theme.accent}
              onAccentChange={(accent) => savePlaygroundTheme({ ...theme, accent })}
              className="grid grid-cols-2 bg-transparent p-0 *:justify-start sm:grid-cols-3 md:grid-cols-5"
            />
            <div aria-hidden="true" className="mx-1 h-px bg-border" />
            <div className="flex flex-wrap items-start gap-section p-2">
              <ControlRow caption="Mode">
                <Segmented label="Mode" className="self-start">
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
              </ControlRow>
              <ControlRow caption="Mood">
                <MoodPicker
                  mood={theme.mood}
                  onMoodChange={(mood) => savePlaygroundTheme({ ...theme, mood })}
                />
              </ControlRow>
              <ControlRow caption="Hover and selected">
                <HarmonyPicker
                  harmony={theme.harmony}
                  onHarmonyChange={(harmony) => savePlaygroundTheme({ ...theme, harmony })}
                />
              </ControlRow>
              <ControlRow caption="Radius">
                <RadiusControl css={css} mode={theme.mode} onCssChange={handleCss} />
              </ControlRow>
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
