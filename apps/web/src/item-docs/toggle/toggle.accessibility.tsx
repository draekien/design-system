import { PinIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?raw suffix to the file as a string
import tokenCss from "@workspace/registry/styles/tokens.gen.css?raw"
import { ButtonMedia } from "@/components/button.tsx"
import { Toggle } from "@/components/toggle.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { readThemes, tintedContrastRatio } from "@/tokens/contrast.ts"
import type { Accessibility } from "../accessibility.ts"
import { forcedFocus } from "../forced-focus.ts"

const themes = readThemes(tokenCss)

const [lightTint, darkTint] = Array.from(
  tokenCss.matchAll(/--state-pressed-opacity:\s*([\d.]+)/g),
  (match) => Number(match[1])
)
const tints = { light: lightTint, dark: darkTint }

function measureLabelOnTint(): string {
  const ratios = (["light", "dark"] as const).map((theme) => {
    const { foreground, background } = themes[theme]
    if (foreground == null || background == null) {
      throw new Error(`The ${theme} theme has no opaque foreground and background.`)
    }
    const alpha = tints[theme]
    if (alpha == null) {
      throw new Error(`The ${theme} theme has no pressed opacity.`)
    }
    const value = tintedContrastRatio(foreground, {
      under: background,
      over: foreground,
      alpha,
    })
    return `${value.toFixed(2)}:1 ${theme}`
  })
  return `Label on the tint ${ratios.join(", ")}, needs 4.5:1`
}

const labelOnTint = measureLabelOnTint()

function PinToggle(): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Toggle variant="ghost" aria-label="Pin note" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={PinIcon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>Pin note</TooltipContent>
    </Tooltip>
  )
}

export const toggleAccessibility: Accessibility = {
  cases: [
    "Find a toggle and hear its name and whether it is on",
    "Turn it on or off",
    "Tell that it is unavailable",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 and the outline edge 3:1. A ghost toggle's tint and inner shadow are under 3:1, so use outline where the on state must be unmistakable.",
      examples: [
        {
          Specimen: () => <Toggle>Show archived</Toggle>,
          text: "Off",
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Edge", foreground: "control-border", background: "background" },
          ],
        },
        {
          Specimen: () => <Toggle defaultPressed>Show archived</Toggle>,
          text: `On. ${labelOnTint}`,
          measures: [{ term: "Edge", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => (
            <Toggle variant="ghost" defaultPressed>
              Show archived
            </Toggle>
          ),
          text: `Ghost, on. ${labelOnTint}`,
          measures: [],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px ring outside the toggle. Its hit area is at least 24px high, and 44px on a touch screen.",
      examples: [
        {
          Specimen: () => <Toggle className={forcedFocus}>Show archived</Toggle>,
          text: "Focused",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "State and name",
      body: "Screen readers announce a toggle as a button that is pressed or not pressed. A name that changed with the state would contradict that.",
      examples: [],
    },
    {
      title: "Forced colors",
      body: "An on toggle is filled with the system highlight color, or gray when disabled.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "No circle grows from a press. The inner shadow and tint still show.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a toggle" },
      { keys: "Space or Enter", action: "Turn it on or off" },
    ],
    notes: ["Tab skips a disabled toggle."],
  },
  labelling: {
    body: "The accessible name is the visible label. An icon alone takes an aria-label and a tooltip with the same words. A disabled icon-only toggle cannot show its tooltip.",
    examples: [
      {
        role: "button",
        name: "Show archived",
        Specimen: () => <Toggle>Show archived</Toggle>,
      },
      { role: "button", name: "Pin note", Specimen: PinToggle },
    ],
  },
}
