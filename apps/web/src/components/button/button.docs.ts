import type { Button as BaseButton } from "@base-ui/react/button"
import type { Button, ButtonAddon, ButtonLink as ButtonLinkPart } from "@/components/button.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { ButtonAddonExample } from "./button-addon.tsx"
import { ButtonConfirm } from "./button-confirm.tsx"
import { ButtonHero } from "./button-hero.tsx"
import { ButtonHold } from "./button-hold.tsx"
import { ButtonIcons } from "./button-icons.tsx"
import { ButtonLink } from "./button-link.tsx"
import { ButtonLoading } from "./button-loading.tsx"
import { ButtonRanks } from "./button-ranks.tsx"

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
  summary: [
    {
      term: "Five variants",
      detail: "filled, hero, outline, ghost and inline",
    },
    {
      term: "Color",
      detail: "filled takes primary, secondary or destructive; ghost takes neutral or destructive",
    },
    {
      term: "Four sizes",
      detail: "sm, md (the default), icon-sm and icon; inline and hero take no size",
    },
    {
      term: "Content",
      detail: "a label with an optional icon and ButtonAddon, or an icon alone with an aria-label",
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
    children: [{ name: "ButtonAddon", item: null, children: [] }],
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
      name: "button-addon",
      title: "Addon",
      description: "Use for a count that belongs to the action, such as stars.",
      Preview: ButtonAddonExample,
      source: requireSource(buttonSources, "./button-addon.tsx"),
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
      description: "Use for an action that cannot be undone, which releasing early cancels.",
      Preview: ButtonHold,
      source: requireSource(buttonSources, "./button-hold.tsx"),
    },
    {
      name: "button-confirm",
      title: "Confirm",
      description: "Use for an action that cannot be undone, which the second press runs.",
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
      description: "Use ButtonLink for an action that goes to another page.",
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
