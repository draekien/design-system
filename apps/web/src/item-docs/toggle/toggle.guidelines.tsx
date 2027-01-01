import { PinIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Switch } from "@/components/switch.tsx"
import { Toggle } from "@/components/toggle.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import type { Guidelines } from "../guideline.ts"
import { InPlace } from "../tooltip/tooltip-open.specifications.tsx"

export const toggleGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a toggle for a toolbar action, a view choice or a row's single small icon action that stays on or off. A setting that saves as soon as it is pressed takes a switch.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The choice changes the view and stays on until pressed again.",
        Specimen: () => <Toggle defaultPressed>Show archived</Toggle>,
      },
      {
        verdict: "dont",
        caption: "A saved setting drawn as a toggle reads as a view choice.",
        Specimen: () => <Toggle defaultPressed>Email reminders</Toggle>,
      },
      {
        verdict: "do",
        caption: "Use a switch for a setting that saves on press.",
        Specimen: () => (
          // biome-ignore lint/a11y/noLabelWithoutControl: Switch renders the input the label wraps
          <label className="flex items-center gap-related text-body">
            Email reminders
            <Switch defaultChecked />
          </label>
        ),
      },
      {
        verdict: "dont",
        caption: "An action that runs once has no on state, so it takes a button.",
        Specimen: () => <Toggle defaultPressed>Export</Toggle>,
      },
    ],
  },
  {
    id: "label",
    title: "Label",
    body: "Name what is on, and keep the name the same in both states. The icon may change.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The name reads the same on and off.",
        Specimen: () => <Toggle defaultPressed>Show archived</Toggle>,
      },
      {
        verdict: "dont",
        caption: "A name that flips leaves the reader unsure what on means.",
        Specimen: () => <Toggle defaultPressed>Hide archived</Toggle>,
      },
    ],
  },
  {
    id: "variant",
    title: "Variant",
    body: null,
    options: [
      {
        name: "Outline",
        use: "A filter above a list, or any on state that must be unmistakable, since ghost draws no edge.",
        Specimen: () => <Toggle>Show archived</Toggle>,
      },
      {
        name: "Ghost",
        use: "A toggle in a toolbar beside other ghost buttons, or a row's single small icon action.",
        Specimen: () => (
          <div className="flex items-center gap-related pointer-coarse:gap-hit-coarse-gap">
            <Toggle variant="ghost" size="sm">
              Pin
            </Toggle>
            <Button variant="ghost" size="sm">
              Share
            </Button>
          </div>
        ),
      },
    ],
    examples: [],
  },
  {
    id: "icon-only",
    title: "Icon only",
    body: "Give an icon-only toggle an aria-label and a tooltip with the same words. A disabled one cannot show its tooltip.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Hover or focus names the action.",
        Specimen: () => (
          <div className="flex justify-center px-10 py-7">
            <Tooltip open>
              <TooltipTrigger render={<Toggle variant="ghost" aria-label="Pin note" />}>
                <ButtonMedia>
                  <HugeiconsIcon icon={PinIcon} />
                </ButtonMedia>
              </TooltipTrigger>
              <InPlace>
                <TooltipContent>Pin note</TooltipContent>
              </InPlace>
            </Tooltip>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "Without a tooltip, a sighted reader has to guess what the icon does.",
        Specimen: () => (
          <Toggle variant="ghost" aria-label="Pin note">
            <ButtonMedia>
              <HugeiconsIcon icon={PinIcon} />
            </ButtonMedia>
          </Toggle>
        ),
      },
    ],
  },
]
