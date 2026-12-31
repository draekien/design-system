import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { RecordCardPage } from "../../../lockups/record-card/record-card.page.tsx"
import {
  type PlaygroundSearch,
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/record-card")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Record card · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the record card lockup, built from the card, status, entity, relative time and preview card components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: RecordCardRoute,
})

function RecordCardRoute() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()

  function handleSearchChange(patch: Partial<PlaygroundSearch>) {
    void navigate({
      search: (previous) => ({ ...previous, ...patch }),
      replace: true,
      resetScroll: false,
    })
  }

  return (
    <RecordCardPage
      key={String(hydrated)}
      search={hydrated ? search : playgroundSearchDefaults}
      onSearchChange={handleSearchChange}
    />
  )
}
