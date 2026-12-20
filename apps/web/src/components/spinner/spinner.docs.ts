import type { Spinner } from "@/components/spinner.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { SpinnerSaving } from "./spinner-saving.tsx"
import { SpinnerStatus } from "./spinner-status.tsx"

export const spinnerSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const spinnerDocs: ComponentDocs = {
  kind: "component",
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
      "Use while work the reader started runs. Put the word for the work beside it, in a status region that stays mounted: screen readers skip the spinner, and reduced motion stops it turning. Size it with className; it takes the text colour, so check its contrast.",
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
      source: requireSource(spinnerSources, "./spinner-status.tsx"),
    },
    {
      name: "spinner-saving",
      title: "Saving",
      description: "Use beside the word for the work while it runs.",
      Preview: SpinnerSaving,
      source: requireSource(spinnerSources, "./spinner-saving.tsx"),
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
