import type { RelativeTime } from "@/components/relative-time.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { RelativeTimeLocale } from "./relative-time-locale.tsx"
import { RelativeTimeRanges } from "./relative-time-ranges.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const relativeTimeDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { RelativeTime } from "@/components/relative-time"`,
    code: `<RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />`,
    description: "Pass now so the server and the browser render the same text.",
  },
  composition: {
    name: "RelativeTime",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "relative-time-ranges",
      title: "Ranges",
      description: "Use when a moment can fall minutes, days or months from now.",
      Preview: RelativeTimeRanges,
      source: requireSource(sources, "./relative-time-ranges.tsx"),
    },
    {
      name: "relative-time-locale",
      title: "Locale",
      description: "Use when the reader's locale is not English.",
      Preview: RelativeTimeLocale,
      source: requireSource(sources, "./relative-time-locale.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "RelativeTime",
      spreads: { label: "<time>", href: null },
      props: {
        dateTime: {
          type: "string",
          required: true,
          default: null,
        },
        now: {
          type: "string",
          required: true,
          default: null,
        },
        locale: {
          type: "Intl.LocalesArgument",
          required: false,
          default: '"en"',
        },
        render: renderProp,
      } satisfies ApiTable<typeof RelativeTime, "time">,
    },
  ],
}
