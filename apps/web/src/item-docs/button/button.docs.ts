import type { Button as BaseButton } from "@base-ui/react/button"
import type {
  Button,
  ButtonAddon,
  ButtonLabel,
  ButtonLink as ButtonLinkPart,
  ButtonMedia,
} from "@/components/button.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { ButtonAddonExample } from "./button.addon.example.tsx"
import { ButtonConfirm } from "./button.confirm.example.tsx"
import { ButtonHero } from "./button.hero.example.tsx"
import { ButtonHold } from "./button.hold.example.tsx"
import { ButtonIcons } from "./button.icons.example.tsx"
import { ButtonLink } from "./button.link.example.tsx"
import { ButtonRanks } from "./button.ranks.example.tsx"

export const buttonSources = import.meta.glob<string>(
  ["./*.tsx", "!./*.test.tsx", "!./*.specifications.tsx", "!./*.guidelines.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const variantProp = {
  type: '"filled" | "outline" | "ghost" | "hero" | "inline"',
  required: false,
  default: '"filled"',
} as const

const colorProp = {
  type: '"primary" | "secondary" | "destructive" | "neutral"',
  required: false,
  default: '"primary" for filled and hero, else "neutral"',
} as const

const sizeProp = {
  type: '"sm" | "md" | "lg"',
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
  summary: [
    {
      term: "Five variants",
      detail: "filled, hero, outline, ghost and inline; hero adds a streak",
    },
    {
      term: "Color",
      detail: "filled takes primary, secondary or destructive; ghost takes neutral or destructive",
    },
    {
      term: "Three sizes",
      detail: "sm, md (the default) and lg; inline takes no size",
    },
    {
      term: "Content",
      detail:
        "a label, with an optional ButtonMedia and ButtonAddon, or ButtonMedia alone with an aria-label",
    },
    { term: "States", detail: "loading, disabled, hold to run, and press twice to confirm" },
    { term: "As a link", detail: "ButtonLink has the same look and is announced as a link" },
    { term: "Labels", detail: "one verb and at most one noun, in sentence case" },
  ],
  usage: {
    imports: `import { Button } from "@/components/button"`,
    code: `<Button onClick={saveDraft}>Save draft</Button>`,
    description:
      "Use for an action on the current page. Give a surface one primary, hero or filled destructive button and rank the rest secondary, outline or ghost. Releasing the pointer off the button runs nothing. If an action cannot be undone, check intent with useHoldAction, useConfirmAction or an AlertDialog.",
  },
  composition: {
    name: "Button",
    item: null,
    children: [
      { name: "ButtonMedia", item: null, children: [] },
      { name: "ButtonLabel", item: null, children: [] },
      { name: "ButtonAddon", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "button-ranks",
      title: "Ranks",
      description: "Pair one primary with lower ranks; each group is one surface's actions.",
      states: ["loading", "disabled"],
      Preview: ButtonRanks,
      source: requireSource(buttonSources, "./button.ranks.example.tsx"),
    },
    {
      name: "button-icons",
      title: "Icons",
      description:
        "Put an icon in ButtonMedia and the text in ButtonLabel; name icon-only buttons with aria-label.",
      states: ["loading", "disabled"],
      Preview: ButtonIcons,
      source: requireSource(buttonSources, "./button.icons.example.tsx"),
    },
    {
      name: "button-addon",
      title: "Addon",
      description: "Use for a count that belongs to the action, such as stars.",
      states: ["loading", "disabled"],
      Preview: ButtonAddonExample,
      source: requireSource(buttonSources, "./button.addon.example.tsx"),
    },
    {
      name: "button-hold",
      title: "Hold",
      description: "Hold to run an action that cannot be undone; releasing early cancels.",
      states: ["loading", "disabled"],
      Preview: ButtonHold,
      source: requireSource(buttonSources, "./button.hold.example.tsx"),
    },
    {
      name: "button-confirm",
      title: "Confirm",
      description: "Press twice to run an action that cannot be undone.",
      states: ["loading", "disabled"],
      Preview: ButtonConfirm,
      source: requireSource(buttonSources, "./button.confirm.example.tsx"),
    },
    {
      name: "button-hero",
      title: "Hero",
      description: "Use once on a page that asks the reader to start something.",
      states: ["loading", "disabled"],
      Preview: ButtonHero,
      source: requireSource(buttonSources, "./button.hero.example.tsx"),
    },
    {
      name: "button-link",
      title: "Link",
      description: "Use ButtonLink for an action that goes to another page.",
      Preview: ButtonLink,
      source: requireSource(buttonSources, "./button.link.example.tsx"),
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
        color: colorProp,
        size: sizeProp,
        loading: { type: "boolean", required: false, default: "false" },
        confirmation: {
          type: "ButtonConfirmation, from useHoldAction or useConfirmAction",
          required: false,
          default: null,
        },
        ref: { type: "Ref<HTMLButtonElement>", required: false, default: null },
        className: classNameProp,
      } satisfies ApiTable<typeof Button, typeof BaseButton>,
    },
    {
      kind: "part",
      name: "ButtonMedia",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof ButtonMedia, "span">,
    },
    {
      kind: "part",
      name: "ButtonLabel",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof ButtonLabel, "span">,
    },
    {
      kind: "part",
      name: "ButtonAddon",
      spreads: { label: "<span>", href: null },
      props: {
        align: { type: '"inline-start" | "inline-end"', required: false, default: '"inline-end"' },
        render: renderProp,
      } satisfies ApiTable<typeof ButtonAddon, "span">,
    },
    {
      kind: "part",
      name: "ButtonLink",
      spreads: { label: "<a>", href: null },
      props: {
        variant: variantProp,
        color: colorProp,
        size: sizeProp,
        render: renderProp,
      } satisfies ApiTable<typeof ButtonLinkPart, "a">,
    },
  ],
}
