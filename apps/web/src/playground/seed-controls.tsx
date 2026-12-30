import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { Segmented } from "./playground-controls.tsx"
import { focusRing, segmentItem } from "./playground-styles.ts"
import {
  type Accent,
  type Harmony,
  harmonies,
  type Mood,
  moods,
  presetNames,
} from "./theme-store.ts"

const moodLabels: Readonly<Record<Mood, string>> = {
  neutral: "Neutral",
  tinted: "Tinted",
  vivid: "Vivid",
}

const harmonyLabels: Readonly<Record<Harmony, string>> = {
  monochrome: "Monochrome",
  "analogous-next": "Next hue",
  "analogous-previous": "Previous hue",
}

const defaultCustomSeed = "#0f766e"

export function ControlRow({
  caption,
  children,
}: {
  caption: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex flex-col gap-2">
      <span aria-hidden="true" className="text-muted-foreground text-xs">
        {caption}
      </span>
      {children}
    </div>
  )
}

function seedStyle(seed: string): React.CSSProperties & { "--seed": string } {
  return { "--seed": seed }
}

const paletteFills = ["bg-primary", "bg-muted-foreground", "bg-muted"] as const

export function SeedPalette({
  theme,
  seed,
  square = "size-3",
}: {
  theme: string
  seed?: string
  square?: string
}): React.ReactElement {
  return (
    <span
      data-theme={theme}
      data-mood="vivid"
      aria-hidden="true"
      style={seed === undefined ? undefined : seedStyle(seed)}
      className="inline-flex shrink-0 gap-0.5"
    >
      {paletteFills.map((fill) => (
        <span
          key={fill}
          className={cn(
            "rounded-checkbox [corner-shape:squircle] ring-1 ring-border ring-inset",
            square,
            fill
          )}
        />
      ))}
    </span>
  )
}

export function SeedPicker({
  accent,
  onAccentChange,
  className,
}: {
  accent: Accent
  onAccentChange: (accent: Accent) => void
  className?: string
}): React.ReactElement {
  const customSeed = accent.kind === "custom" ? accent.seed : defaultCustomSeed

  return (
    <Segmented label="Seed colour" className={className}>
      {presetNames.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={accent.kind === "preset" && accent.name === name}
          onClick={() => onAccentChange({ kind: "preset", name })}
          className={segmentItem}
        >
          <SeedPalette theme={name} />
          {name}
        </button>
      ))}
      <label
        aria-current={accent.kind === "custom"}
        className={cn(
          segmentItem,
          "relative cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-2 has-focus-visible:outline-solid"
        )}
      >
        <SeedPalette theme="custom" seed={customSeed} />
        Custom
        {accent.kind === "custom" ? <span className="sr-only">, selected</span> : null}
        <input
          type="color"
          value={customSeed}
          onChange={(event) => onAccentChange({ kind: "custom", seed: event.target.value })}
          onClick={() => onAccentChange({ kind: "custom", seed: customSeed })}
          className={cn("absolute inset-0 cursor-pointer opacity-0", focusRing)}
        />
      </label>
    </Segmented>
  )
}

export function MoodPicker({
  mood,
  onMoodChange,
}: {
  mood: Mood
  onMoodChange: (mood: Mood) => void
}): React.ReactElement {
  return (
    <Segmented label="Mood" className="self-start">
      {moods.map((candidate) => (
        <button
          key={candidate}
          type="button"
          aria-pressed={mood === candidate}
          onClick={() => onMoodChange(candidate)}
          className={segmentItem}
        >
          {moodLabels[candidate]}
        </button>
      ))}
    </Segmented>
  )
}

export function HarmonyPicker({
  harmony,
  onHarmonyChange,
}: {
  harmony: Harmony
  onHarmonyChange: (harmony: Harmony) => void
}): React.ReactElement {
  return (
    <Segmented label="Hover and selected" className="self-start">
      {harmonies.map((candidate) => (
        <button
          key={candidate}
          type="button"
          aria-pressed={harmony === candidate}
          onClick={() => onHarmonyChange(candidate)}
          className={segmentItem}
        >
          {harmonyLabels[candidate]}
        </button>
      ))}
    </Segmented>
  )
}

export function SeedControls({
  accent,
  mood,
  harmony,
  onAccentChange,
  onMoodChange,
  onHarmonyChange,
  children,
}: {
  accent: Accent
  mood: Mood
  harmony: Harmony
  onAccentChange: (accent: Accent) => void
  onMoodChange: (mood: Mood) => void
  onHarmonyChange: (harmony: Harmony) => void
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex flex-col gap-4">
      <ControlRow caption="Seed colour">
        <SeedPicker
          accent={accent}
          onAccentChange={onAccentChange}
          className="flex flex-wrap justify-start"
        />
      </ControlRow>
      <ControlRow caption="Mood">
        <MoodPicker mood={mood} onMoodChange={onMoodChange} />
      </ControlRow>
      <ControlRow caption="Hover and selected">
        <HarmonyPicker harmony={harmony} onHarmonyChange={onHarmonyChange} />
      </ControlRow>
      {children}
    </div>
  )
}
