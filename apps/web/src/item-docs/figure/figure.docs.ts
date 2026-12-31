import type { Figure } from "@/components/figure.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { FigureColumn } from "./figure.column.example.tsx"
import { FigureFormats } from "./figure.formats.example.tsx"

const sources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

export const figureDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Any number format", detail: "currency, percent, unit and the other Intl options" },
    { term: "Locale", detail: "en unless you pass one" },
    { term: "Tabular digits", detail: "digits line up down a column" },
    { term: "One line", detail: "the value never wraps" },
    { term: "Compact form", detail: "in a ButtonAddon or an abbreviated list, table or card fact" },
    { term: "Full value read", detail: "screen readers hear it in either form" },
  ],
  usage: {
    imports: `import { Figure } from "@/components/figure"`,
    code: `<Figure value={12_840.5} format={{ style: "currency", currency: "AUD" }} locale="en-AU" />`,
    description: "Pass a locale so the server and the browser render the same text.",
  },
  composition: {
    name: "Figure",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "figure-column",
      title: "Column",
      description: "Use when numbers must line up down a list.",
      Preview: FigureColumn,
      source: requireSource(sources, "./figure.column.example.tsx"),
    },
    {
      name: "figure-formats",
      title: "Formats",
      description: "Use when a value is a percent, a plain number or a unit.",
      Preview: FigureFormats,
      source: requireSource(sources, "./figure.formats.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Figure",
      spreads: { label: "<data>", href: null },
      props: {
        value: {
          type: "number",
          required: true,
          default: null,
        },
        format: {
          type: "Intl.NumberFormatOptions",
          required: false,
          default: null,
        },
        locale: {
          type: "Intl.LocalesArgument",
          required: false,
          default: '"en"',
        },
        render: renderProp,
      } satisfies ApiTable<typeof Figure, "data">,
    },
  ],
}
