import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { DetailsPanelPage } from "../../../lockups/details-panel/details-panel.page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/details-panel")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Details panel · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the record details panel lockup, built from the inline item, avatar and preview card components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: BulletRoute,
})

function BulletRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <DetailsPanelPage
      key={String(hydrated)}
      search={hydrated ? search : playgroundSearchDefaults}
    />
  )
}
