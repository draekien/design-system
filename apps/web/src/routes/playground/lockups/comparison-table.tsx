import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { ComparisonTablePage } from "../../../lockups/comparison-table/comparison-table.page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/comparison-table")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Comparison table · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the table lockup, built from the table and preview card components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: TableRoute,
})

function TableRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <ComparisonTablePage
      key={String(hydrated)}
      search={hydrated ? search : playgroundSearchDefaults}
    />
  )
}
