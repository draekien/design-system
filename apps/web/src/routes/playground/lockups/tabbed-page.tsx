import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { TabbedPagePage } from "../../../lockups/tabbed-page/tabbed-page.page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/tabbed-page")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Tabbed page · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the tabbed page lockup, built from the tabs, button and relative time components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: TabbedPageRoute,
})

function TabbedPageRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <TabbedPagePage key={String(hydrated)} search={hydrated ? search : playgroundSearchDefaults} />
  )
}
