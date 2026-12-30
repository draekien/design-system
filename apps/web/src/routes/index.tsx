import { createFileRoute, stripSearchParams } from "@tanstack/react-router"
import { fixtureStateSearch } from "@workspace/fixtures/state.ts"
import { Home } from "../home.tsx"

export const Route = createFileRoute("/")({
  validateSearch: fixtureStateSearch,
  search: { middlewares: [stripSearchParams({ state: "loaded" })] },
  component: Home,
})
