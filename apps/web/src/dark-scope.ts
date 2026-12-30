import type * as React from "react"
import { usePlaygroundTheme } from "./playground/theme-store.ts"

export type DarkScope = {
  "data-theme": string
  "data-mood": string | undefined
  "data-harmony": string | undefined
  style: (React.CSSProperties & { "--seed": string }) | undefined
}

export function useDarkScope(): DarkScope {
  const { accent, mood, harmony } = usePlaygroundTheme()
  return {
    "data-theme": accent.kind === "preset" ? accent.name : "custom",
    "data-mood": mood === "neutral" ? undefined : mood,
    "data-harmony": harmony === "monochrome" ? undefined : harmony,
    style: accent.kind === "custom" ? { "--seed": accent.seed } : undefined,
  }
}
