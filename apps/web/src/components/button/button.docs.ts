import type { Button as BaseButton } from "@base-ui/react/button"
import type { Button, ButtonCount, ConfirmButton, HoldButton } from "@/components/button.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ButtonConfirm } from "./button-confirm.tsx"
import { ButtonCountExample } from "./button-count.tsx"
import { ButtonHero } from "./button-hero.tsx"
import { ButtonHold } from "./button-hold.tsx"
import { ButtonIcons } from "./button-icons.tsx"
import { ButtonLink } from "./button-link.tsx"
import { ButtonLoading } from "./button-loading.tsx"
import { ButtonRanks } from "./button-ranks.tsx"

export const buttonSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const variantProp = {
  type: '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "inline" | "hero"',
  required: false,
  default: '"primary"',
} as const

const sizeProp = {
  type: '"sm" | "md" | "icon-sm" | "icon"',
  required: false,
  default: '"md"',
} as const

const classNameProp = {
  type: "string",
  required: false,
  default: null,
} as const

export const buttonDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Button } from "@/components/button"`,
    code: `<Button onClick={sendReminder}>Send reminder</Button>`,
    description:
      "Use for an action on the current page. Give a surface one primary or hero button and rank the rest secondary, outline or ghost. Releasing the pointer off the button runs nothing. Use HoldButton or ConfirmButton when the action cannot be undone.",
  },
  composition: {
    name: "Button",
    item: null,
    children: [{ name: "ButtonCount", item: null, children: [] }],
  },
  examples: [
    {
      name: "button-ranks",
      title: "Ranks",
      description: "Pair one primary with lower ranks; each group is one surface's actions.",
      Preview: ButtonRanks,
      source: requireSource(buttonSources, "./button-ranks.tsx"),
    },
    {
      name: "button-icons",
      title: "Icons",
      description: "Mark the icon's side; name an icon-only button with aria-label.",
      Preview: ButtonIcons,
      source: requireSource(buttonSources, "./button-icons.tsx"),
    },
    {
      name: "button-count",
      title: "Count",
      description: "Use for a count that belongs to the action, such as stars.",
      Preview: ButtonCountExample,
      source: requireSource(buttonSources, "./button-count.tsx"),
    },
    {
      name: "button-loading",
      title: "Loading",
      description: "Use while the action runs; announce the work beside it.",
      Preview: ButtonLoading,
      source: requireSource(buttonSources, "./button-loading.tsx"),
    },
    {
      name: "button-hold",
      title: "Hold",
      description: "Use for an action that cannot be undone and is done often.",
      Preview: ButtonHold,
      source: requireSource(buttonSources, "./button-hold.tsx"),
    },
    {
      name: "button-confirm",
      title: "Confirm",
      description: "Use for an action that cannot be undone and is done rarely.",
      Preview: ButtonConfirm,
      source: requireSource(buttonSources, "./button-confirm.tsx"),
    },
    {
      name: "button-hero",
      title: "Hero",
      description: "Use once on a page that asks the reader to start something.",
      Preview: ButtonHero,
      source: requireSource(buttonSources, "./button-hero.tsx"),
    },
    {
      name: "button-link",
      title: "Link",
      description: "Use buttonClass on an <a> that goes to another page.",
      Preview: ButtonLink,
      source: requireSource(buttonSources, "./button-link.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Button",
      spreads: {
        label: "Base UI Button",
        href: "https://base-ui.com/react/components/button#api-reference",
      },
      props: {
        variant: variantProp,
        size: sizeProp,
        loading: { type: "boolean", required: false, default: "false" },
        ref: { type: "Ref<HTMLButtonElement>", required: false, default: null },
        className: classNameProp,
      } satisfies ApiTable<typeof Button, typeof BaseButton>,
    },
    {
      kind: "part",
      name: "ButtonCount",
      spreads: { label: "nothing", href: null },
      props: {
        icon: { type: "ReactElement", required: true, default: null },
        value: { type: "number", required: true, default: null },
        unit: { type: "string", required: true, default: null },
        locale: { type: "string", required: false, default: '"en"' },
      } satisfies ApiTable<typeof ButtonCount, "span">,
    },
    {
      kind: "part",
      name: "HoldButton",
      spreads: { label: "Button", href: "#button" },
      props: {
        onHold: { type: "() => void", required: true, default: null },
        confirmLabel: { type: "string", required: true, default: null },
      } satisfies ApiTable<typeof HoldButton, typeof Button>,
    },
    {
      kind: "part",
      name: "ConfirmButton",
      spreads: { label: "Button", href: "#button" },
      props: {
        onConfirm: { type: "() => void", required: true, default: null },
        confirmLabel: { type: "string", required: true, default: null },
        timeout: { type: "number", required: false, default: "4000" },
      } satisfies ApiTable<typeof ConfirmButton, typeof Button>,
    },
  ],
}
