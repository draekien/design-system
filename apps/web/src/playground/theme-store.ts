import presets from "@workspace/registry/tokens/presets.tokens.json" with { type: "json" }
import * as React from "react"
import { z } from "zod"

export const themeStorageKey = "design-system:playground-theme"

export const themeOverrideStorageKey = "design-system:playground-theme-override"

export const themeOverrideStyleId = "site-theme-override"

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

/** Draws the stored theme and its token overrides before first paint, as `SiteTheme` does; run once from the document head. */
export const themeModeScript = `try{const t=JSON.parse(localStorage.getItem(${JSON.stringify(themeStorageKey)})??"{}")??{},a=t.accent??{},r=document.documentElement,c=a.kind==="custom"&&typeof a.seed==="string",m=${JSON.stringify(moods.slice(1))}.includes(t.mood)?t.mood:null,h=${JSON.stringify(harmonies.slice(1))}.includes(t.harmony)?t.harmony:null;r.classList.toggle("dark",t.mode==="dark");r.setAttribute("data-theme",c?"custom":${JSON.stringify(presetNames)}.includes(a.name)?a.name:${JSON.stringify(defaultPreset)});m?r.setAttribute("data-mood",m):r.removeAttribute("data-mood");h?r.setAttribute("data-harmony",h):r.removeAttribute("data-harmony");c?r.style.setProperty("--seed",a.seed):r.style.removeProperty("--seed");const o=localStorage.getItem(${JSON.stringify(themeOverrideStorageKey)});if(o){const s=document.createElement("style");s.id=${JSON.stringify(themeOverrideStyleId)};s.textContent=o;document.head.append(s)}}catch{}`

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

/** Saves the default theme in `mode`, keeping the visitor's light or dark choice. */
export function resetPlaygroundTheme(mode: PlaygroundTheme["mode"]): boolean {
  return savePlaygroundTheme({ ...defaultPlaygroundTheme, mode })
}

/**
 * Saves `previous` in the current `mode`. Returns the saved theme as `isStaleResetResult` compares
 * it, or `null` when the browser blocks storage.
 */
export function restorePlaygroundTheme(
  previous: PlaygroundTheme,
  mode: PlaygroundTheme["mode"]
): string | null {
  const restored = { ...previous, mode }
  return savePlaygroundTheme(restored) ? JSON.stringify(restored) : null
}

/**
 * Whether a message about a theme reset or its Undo no longer describes `theme`: a reset once the
 * theme differs from the default, a restore once it differs from the restored one.
 */
export function isStaleResetResult(
  result: { kind: "reset" } | { kind: "restored"; theme: string },
  theme: PlaygroundTheme
): boolean {
  return result.kind === "reset" ? !usesDefaultTheme(theme) : JSON.stringify(theme) !== result.theme
}

export function countCustomProperties(css: string): number {
  return css.match(/--[\w-]+\s*:/g)?.length ?? 0
}

export function usesDefaultTheme(theme: PlaygroundTheme): boolean {
  return (
    theme.css === "" &&
    theme.accent.kind === "preset" &&
    theme.accent.name === defaultPreset &&
    theme.mood === "neutral" &&
    theme.harmony === "monochrome"
  )
}

function setOptionalAttribute(root: HTMLElement, name: string, value: string | null) {
  if (value === null) {
    root.removeAttribute(name)
  } else {
    root.setAttribute(name, value)
  }
}

/** Draws `theme` on `root`, replacing whatever theme it drew before. */
export function applyTheme(root: HTMLElement, theme: PlaygroundTheme): void {
  root.classList.toggle("dark", theme.mode === "dark")
  setOptionalAttribute(root, "data-mood", theme.mood === "neutral" ? null : theme.mood)
  setOptionalAttribute(root, "data-harmony", theme.harmony === "monochrome" ? null : theme.harmony)
  switch (theme.accent.kind) {
    case "preset":
      root.setAttribute("data-theme", theme.accent.name)
      root.style.removeProperty("--seed")
      return
    case "custom":
      root.setAttribute("data-theme", "custom")
      root.style.setProperty("--seed", theme.accent.seed)
      return
  }
}
