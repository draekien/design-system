import type { Meter as BaseMeter } from "@base-ui/react/meter"
import type { Meter } from "@/components/meter.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { MeterFill } from "./meter.fill.example.tsx"
import { MeterRange } from "./meter.range.example.tsx"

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

export const meterDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Range", detail: "min to max, 0 to 100 unless you pass them" },
    { term: "Value as text", detail: "written beside the bar" },
    { term: "Format", detail: "any Intl number format, or a percentage of the range" },
    { term: "Name", detail: "passed as aria-label" },
    { term: "Outside the range", detail: "drawn and read as the nearest end" },
    { term: "Abbreviated rows", detail: "the bar is dropped and the value stays" },
  ],
  usage: {
    imports: `import { Meter } from "@/components/meter"`,
    code: `<Meter value={0.4} max={1} format={{ style: "percent" }} aria-label="Paid" />`,
    description: null,
  },
  composition: {
    name: "Meter",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "meter-fill",
      title: "Fill",
      description: "Use to show progress toward a total.",
      Preview: MeterFill,
      source: requireSource(sources, "./meter.fill.example.tsx"),
    },
    {
      name: "meter-range",
      title: "Range",
      description: "Use when values are counts or units rather than a share of 1.",
      Preview: MeterRange,
      source: requireSource(sources, "./meter.range.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Meter",
      spreads: {
        label: "Base UI Meter",
        href: "https://base-ui.com/react/components/meter#api-reference",
      },
      props: {} satisfies ApiTable<typeof Meter, typeof BaseMeter.Root>,
    },
  ],
}
