import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { ProfileCardPage } from "../../../lockups/profile-card/profile-card.page.tsx"
import {
  type PlaygroundSearch,
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/profile-card")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Profile card · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the profile card lockup, built from the card and avatar components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: ProfileCardRoute,
})

function ProfileCardRoute() {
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
    <ProfileCardPage
      key={String(hydrated)}
      search={hydrated ? search : playgroundSearchDefaults}
      onSearchChange={handleSearchChange}
    />
  )
}
