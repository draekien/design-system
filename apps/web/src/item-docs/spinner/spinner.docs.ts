import type { Spinner } from "@/components/spinner.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { SpinnerStatus } from "./spinner.status.example.tsx"

export const spinnerSources = import.meta.glob<string>(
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

export const spinnerDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Shape", detail: "a turning ring with a quarter gap over a faint full ring" },
    { term: "Size", detail: "16px by default, set with className; the ring stays 2px wide" },
    { term: "Color", detail: "takes the color of the text around it" },
    { term: "Screen readers", detail: "always hidden, so words beside it name the work" },
    { term: "Reduced motion", detail: "the ring holds still" },
    { term: "In a switch", detail: "a pending Switch draws one in its thumb" },
  ],
  usage: {
    imports: `import { Spinner } from "@/components/spinner"`,
    code: `<p role="status">
  {saving ? (
    <>
      <Spinner />
      Saving
    </>
  ) : null}
</p>`,
    description:
      "Use while work the reader started runs. Put the word for the work beside it, in a status region that stays mounted: screen readers skip the spinner, and reduced motion stops it turning. Size it with className; it takes the text color, so check its contrast.",
  },
  composition: {
    name: "Spinner",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "spinner-status",
      title: "Status",
      description: "Use for work that starts on its own, such as an autosave.",
      Preview: SpinnerStatus,
      source: requireSource(spinnerSources, "./spinner.status.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Spinner",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof Spinner, "span">,
    },
  ],
}
