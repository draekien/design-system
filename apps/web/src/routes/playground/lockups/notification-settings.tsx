import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { NotificationSettingsPage } from "../../../lockups/notification-settings/notification-settings.page.tsx"
import {
  type PlaygroundSearch,
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/notification-settings")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Notification settings · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try the notification settings lockup, built from the card and switch components, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: NotificationSettingsRoute,
})

function NotificationSettingsRoute() {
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
    <NotificationSettingsPage
      key={String(hydrated)}
      search={hydrated ? search : playgroundSearchDefaults}
      onSearchChange={handleSearchChange}
    />
  )
}
