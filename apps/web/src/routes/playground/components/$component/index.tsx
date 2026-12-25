import { createFileRoute, getRouteApi, useHydrated } from "@tanstack/react-router"
import { ComponentOverview } from "../../../../playground/component-page.tsx"
import { componentSearch } from "../../../../playground/playground-search.ts"

const component = getRouteApi("/playground/components/$component")

export const Route = createFileRoute("/playground/components/$component/")({
  validateSearch: componentSearch,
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
      example={hydrated ? search.example : undefined}
      onExampleChange={(example) =>
        void navigate({ search: { example }, replace: true, resetScroll: false })
      }
    />
  )
}
