import {
  createFileRoute,
  getRouteApi,
  stripSearchParams,
  useHydrated,
} from "@tanstack/react-router"
import { ComponentOverview } from "../../../../playground/component-page.tsx"
import { componentSearch } from "../../../../playground/playground-search.ts"

const defaults = componentSearch.parse({})

const component = getRouteApi("/playground/components/$component")

export const Route = createFileRoute("/playground/components/$component/")({
  validateSearch: componentSearch,
  search: { middlewares: [stripSearchParams(defaults)] },
  component: OverviewRoute,
})

function OverviewRoute() {
  const item = component.useLoaderData()
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()

  return (
    <ComponentOverview
      item={item}
      tab={hydrated ? search.tab : defaults.tab}
      onTabChange={(tab) => void navigate({ search: { tab }, replace: true, resetScroll: false })}
    />
  )
}
