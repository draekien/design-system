import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { Segmented } from "./playground-controls.tsx"
import { focusRing, segmentItem } from "./playground-styles.ts"
import { type Accent, type Mood, moods, presetNames } from "./theme-store.ts"

const moodLabels: Readonly<Record<Mood, string>> = {
  neutral: "Neutral",
  tinted: "Tinted",
  vivid: "Vivid",
}

const defaultCustomSeed = "#0f766e"

function ControlRow({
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

export function PresetSwatch({
  theme,
  className,
}: {
  theme: string
  className?: string
}): React.ReactElement {
  return (
    <span
      data-theme={theme}
      aria-hidden="true"
      className={cn(
        "size-3 shrink-0 rounded-full bg-(--seed) ring-1 ring-border ring-inset",
        className
      )}
    />
  )
}

export function SeedControls({
  accent,
  mood,
  onAccentChange,
  onMoodChange,
}: {
  accent: Accent
  mood: Mood
  onAccentChange: (accent: Accent) => void
  onMoodChange: (mood: Mood) => void
}): React.ReactElement {
  const customSeed = accent.kind === "custom" ? accent.seed : defaultCustomSeed

  return (
    <div className="flex flex-col gap-4">
      <ControlRow caption="Seed colour">
        <Segmented label="Seed colour" className="flex flex-wrap justify-start">
          {presetNames.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={accent.kind === "preset" && accent.name === name}
              onClick={() => onAccentChange({ kind: "preset", name })}
              className={segmentItem}
            >
              <PresetSwatch theme={name} />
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
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-full ring-1 ring-border ring-inset"
              style={{ backgroundColor: customSeed }}
            />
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
      </ControlRow>
      <ControlRow caption="Mood">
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
      </ControlRow>
    </div>
  )
}
