import type { RelativeTime } from "@/components/relative-time.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { RelativeTimeLocale } from "./relative-time.locale.example.tsx"
import { RelativeTimeRanges } from "./relative-time.ranges.example.tsx"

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

export const relativeTimeDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Units", detail: "minutes, hours, days, weeks, months and years" },
    { term: "Past and future", detail: "written as ago or in" },
    { term: "Fixed now", detail: "you pass it, so server and browser agree" },
    { term: "Locale", detail: "en unless you pass one" },
    { term: "Narrow form", detail: "in a ButtonAddon or an abbreviated list, table or card fact" },
    { term: "Machine readable", detail: "the exact moment stays in the datetime attribute" },
  ],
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
      source: requireSource(sources, "./relative-time.ranges.example.tsx"),
    },
    {
      name: "relative-time-locale",
      title: "Locale",
      description: "Use when the reader's locale is not English.",
      Preview: RelativeTimeLocale,
      source: requireSource(sources, "./relative-time.locale.example.tsx"),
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
