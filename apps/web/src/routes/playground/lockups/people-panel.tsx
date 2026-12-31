import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { PeoplePanelPage } from "../../../lockups/people-panel/people-panel.page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/people-panel")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `People panel · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the people panel lockup, built from the avatar, entity and preview card components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: AvatarRoute,
})

function AvatarRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <PeoplePanelPage key={String(hydrated)} search={hydrated ? search : playgroundSearchDefaults} />
  )
}
