import type { SourcedState, SourcedValue, Specification } from "../specification.ts"
import { Pair, SwitchAnatomy } from "./switch-parts.specifications.tsx"

const forcedPull = "[--switch-pull:--spacing(0.25)]"

const forcedFocus =
  "[--switch-pull:--spacing(0.25)] *:data-[slot=switch-track]:outline-2 *:data-[slot=switch-track]:outline-ring *:data-[slot=switch-track]:outline-offset-2 *:data-[slot=switch-track]:outline-solid"

export const switchStates = [
  {
    name: "Rest",
    change: "Off is an empty track; on fills it and moves the thumb to the end",
    from: ["border-muted-foreground", "group-data-checked/switch:bg-primary"],
    Specimen: () => <Pair name="Rest" />,
  },
  {
    name: "Hover",
    change: "The thumb stretches 1px toward its other position; not under reduced motion",
    from: ["motion-safe:not-data-disabled:not-data-readonly:not-data-pending:hover:"],
    Specimen: () => <Pair name="Hover" className={forcedPull} />,
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside the track, with the same stretch as hover",
    from: [
      "group-focus-visible/switch:outline-2",
      "group-focus-visible/switch:outline-offset-2",
      "group-focus-visible/switch:outline-ring",
    ],
    Specimen: () => <Pair name="Focus" className={forcedFocus} />,
  },
  {
    name: "Pending",
    change: "A spinner takes the thumb's place; the track keeps its color",
    from: ["group-data-pending/switch:bg-transparent", "<Spinner"],
    Specimen: () => <Pair name="Pending" pending />,
  },
  {
    name: "Disabled",
    change: "50% opacity; an on track turns gray",
    from: [
      "data-disabled:opacity-50",
      "group-data-disabled/switch:group-data-checked/switch:bg-muted-foreground",
    ],
    Specimen: () => <Pair name="Disabled" disabled />,
  },
  {
    name: "Read-only",
    change: "A lock before the word; full opacity, and an on track turns gray",
    from: [
      'data-slot="switch-lock"',
      "group-data-readonly/switch:group-data-checked/switch:bg-muted-foreground",
    ],
    Specimen: () => <Pair name="Read-only" readOnly />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const trackWidth: SourcedValue = { value: "28px", from: "w-7" }

const trackHeight: SourcedValue = { value: "16px", from: "h-4" }

const thumbSize: SourcedValue = { value: "10px", from: "inset-y-0.5" }

const lockSize: SourcedValue = { value: "14px", from: "size-3.5" }

const spinnerSize: SourcedValue = { value: "10px", from: "size-2.5" }

const hitHeight: SourcedValue = { value: "24px", from: "after:h-hit-min" }

const touchHeight: SourcedValue = { value: "44px", from: "pointer-coarse:after:h-hit-coarse" }

const hitWidth: SourcedValue = { value: "whole switch", from: "after:inset-x-0" }

export const switchSpecification: Specification = {
  colorColumn: "State",
  colorParts: { container: "Track", label: "Thumb", border: "Edge" },
  configurations: [
    { setting: "Value", values: "Off, on", unavailable: null },
    { setting: "Pending", values: "On, off", unavailable: null },
    { setting: "Disabled", values: "On, off", unavailable: null },
    { setting: "Read-only", values: "On, off", unavailable: null },
  ],
  anatomy: {
    Drawing: SwitchAnatomy,
    parts: [
      {
        name: "Lock",
        details: [
          { label: "Shown", value: "read-only", from: 'data-slot="switch-lock"' },
          { label: "Size", ...lockSize },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
        ],
      },
      {
        name: "Word",
        details: [
          { label: "Reads", value: "Off or On", from: "grid" },
          { label: "Text", value: "12px", from: "text-label" },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Gap to track", value: "8px", from: "gap-related" },
        ],
      },
      {
        name: "Track",
        details: [
          { label: "Width", ...trackWidth },
          { label: "Height", ...trackHeight },
          { label: "Edge", value: "1px", from: "border" },
          { label: "Shape", value: "pill", from: "rounded-full" },
          { label: "Hit area", ...hitHeight },
          { label: "Touch area", ...touchHeight },
        ],
      },
      {
        name: "Thumb",
        details: [
          { label: "Size", ...thumbSize },
          { label: "Inset", value: "2px", from: "data-unchecked:left-0.5" },
          { label: "Moves in", value: "150ms", from: "duration-quick" },
        ],
      },
    ],
  },
  color: [
    {
      name: "Off",
      container: null,
      label: "text-muted-foreground",
      border: "border-muted-foreground",
    },
    {
      name: "On",
      container: "group-data-checked/switch:bg-primary",
      label: "group-data-checked/switch:text-card",
      border: "group-data-checked/switch:border-ring",
    },
    {
      name: "Disabled, on",
      container: "group-data-disabled/switch:group-data-checked/switch:bg-muted-foreground",
      label: "group-data-checked/switch:text-card",
      border: "group-data-disabled/switch:group-data-checked/switch:border-muted-foreground",
    },
    {
      name: "Read-only, on",
      container: "group-data-readonly/switch:group-data-checked/switch:bg-muted-foreground",
      label: "group-data-checked/switch:text-card",
      border: "group-data-readonly/switch:group-data-checked/switch:border-muted-foreground",
    },
  ],
  states: switchStates,
  measurements: {
    heading: "Part",
    columns: ["Width", "Height"],
    rows: [
      { name: "Track", cells: [trackWidth, trackHeight] },
      { name: "Thumb", cells: [thumbSize, thumbSize] },
      { name: "Spinner", cells: [spinnerSize, spinnerSize] },
      { name: "Lock", cells: [lockSize, lockSize] },
      { name: "Hit area", cells: [hitWidth, hitHeight] },
      { name: "Touch area", cells: [hitWidth, touchHeight] },
    ],
  },
}
