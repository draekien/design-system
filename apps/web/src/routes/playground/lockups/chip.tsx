import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { ChipPage } from "../../../playground/chip-page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/chip")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Chip · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the policy records lockup, built from the chip, list and preview card components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: ChipRoute,
})

function ChipRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return <ChipPage key={String(hydrated)} search={hydrated ? search : playgroundSearchDefaults} />
}
