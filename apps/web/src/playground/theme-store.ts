import presets from "@workspace/registry/tokens/presets.tokens.json" with { type: "json" }
import * as React from "react"
import { z } from "zod"

export const themeStorageKey = "design-system:playground-theme"

const changeEvent = "design-system:playground-theme-change"

const [firstPreset, ...otherPresets] = Object.keys(presets.preset)

if (firstPreset === undefined) {
  throw new Error("presets.tokens.json has no presets.")
}

export const presetNames: readonly [string, ...string[]] = [firstPreset, ...otherPresets]

const defaultPreset = "ember"

export const moods = ["neutral", "tinted", "vivid"] as const

export type Mood = (typeof moods)[number]

export const harmonies = ["monochrome", "analogous-next", "analogous-previous"] as const

export type Harmony = (typeof harmonies)[number]

const accentSchema = z
  .discriminatedUnion("kind", [
    z.object({ kind: z.literal("preset"), name: z.enum(presetNames) }),
    z.object({ kind: z.literal("custom"), seed: z.string() }),
  ])
  .catch({ kind: "preset", name: defaultPreset })

const themeSchema = z.object({
  mode: z.enum(["light", "dark"]).catch("light"),
  css: z.string().catch(""),
  accent: accentSchema,
  mood: z.enum(moods).catch("neutral"),
  harmony: z.enum(harmonies).catch("monochrome"),
})

export type PlaygroundTheme = z.output<typeof themeSchema>

export type Accent = PlaygroundTheme["accent"]

export const defaultPlaygroundTheme: PlaygroundTheme = {
  mode: "light",
  css: "",
  accent: { kind: "preset", name: defaultPreset },
  mood: "neutral",
  harmony: "monochrome",
}

/** Sets the stored mode on `<html>` before first paint; run once from the document head. */
export const themeModeScript = `try{document.documentElement.classList.toggle("dark",JSON.parse(localStorage.getItem(${JSON.stringify(themeStorageKey)})??"{}").mode==="dark")}catch{}`

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(changeEvent, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(changeEvent, onChange)
  }
}

function readStoredTheme(): string | null {
  try {
    return window.localStorage.getItem(themeStorageKey)
  } catch {
    return null
  }
}

export function parsePlaygroundTheme(raw: string | null): PlaygroundTheme {
  if (raw === null) {
    return defaultPlaygroundTheme
  }
  try {
    return themeSchema.parse(JSON.parse(raw))
  } catch {
    return defaultPlaygroundTheme
  }
}

export function usePlaygroundTheme(): PlaygroundTheme {
  const raw = React.useSyncExternalStore(subscribe, readStoredTheme, () => null)
  return React.useMemo(() => parsePlaygroundTheme(raw), [raw])
}

export function savePlaygroundTheme(theme: PlaygroundTheme): boolean {
  try {
    window.localStorage.setItem(themeStorageKey, JSON.stringify(theme))
  } catch {
    return false
  }
  window.dispatchEvent(new Event(changeEvent))
  return true
}

export function countCustomProperties(css: string): number {
  return css.match(/--[\w-]+\s*:/g)?.length ?? 0
}

export function usesSiteTheme(theme: PlaygroundTheme): boolean {
  return (
    theme.css === "" &&
    theme.accent.kind === "preset" &&
    theme.accent.name === defaultPreset &&
    theme.mood === "neutral" &&
    theme.harmony === "monochrome"
  )
}

type CanvasThemeAttributes = {
  "data-theme"?: string
  "data-mood"?: Mood
  "data-harmony"?: Harmony
  style?: React.CSSProperties & { "--seed": string }
}

export function canvasThemeAttributes(theme: PlaygroundTheme): CanvasThemeAttributes {
  const mood = {
    ...(theme.mood === "neutral" ? {} : { "data-mood": theme.mood }),
    ...(theme.harmony === "monochrome" ? {} : { "data-harmony": theme.harmony }),
  }
  switch (theme.accent.kind) {
    case "preset":
      return { "data-theme": theme.accent.name, ...mood }
    case "custom":
      return { "data-theme": "custom", ...mood, style: { "--seed": theme.accent.seed } }
  }
}
