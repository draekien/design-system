import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseRichTooltipUnavailable } from "./use-rich-tooltip.unavailable.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useRichTooltipDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button, ButtonMedia } from "@/components/button"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "@/components/tooltip"
import { useRichTooltip } from "@/hooks/use-rich-tooltip"`,
    code: `const help = useRichTooltip()

<RichTooltip {...help.root}>
  <RichTooltipTrigger
    {...help.trigger}
    render={<Button variant="ghost" aria-label="Reference format" />}
  >
    <ButtonMedia>
      <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={1.75} aria-hidden="true" />
    </ButtonMedia>
  </RichTooltipTrigger>
  <RichTooltipContent {...help.content}>
    <RichTooltipTitle>Reference format</RichTooltipTitle>
  </RichTooltipContent>
</RichTooltip>`,
    description:
      "Use on every RichTooltip so it opens on keyboard focus. Tab moves into its content and Esc closes it.",
  },
  examples: [
    {
      name: "use-rich-tooltip-unavailable",
      title: "Unavailable action",
      description: "Use beside a disabled button to say who can run it.",
      Preview: UseRichTooltipUnavailable,
      source: requireSource(sources, "./use-rich-tooltip.unavailable.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useRichTooltip",
      signature: `useRichTooltip(): RichTooltipProps`,
      description:
        "Returns root, trigger and content props to spread on RichTooltip, RichTooltipTrigger and RichTooltipContent.",
    },
  ],
}
