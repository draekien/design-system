import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { ExperimentPage } from "../../../experiments/experiment-page.tsx"
import {
  experimentSearch,
  experimentSearchDefaults,
} from "../../../experiments/experiment-search.ts"
import { popoverCardRules } from "../../../experiments/popover-card-rules.ts"
import { popoverCardStory } from "../../../experiments/popover-card-story.ts"
import { siteName } from "../../../site.ts"

const DESCRIPTION = "For a card about one value that opens on press and holds the actions on it."

export const Route = createFileRoute("/playground/experiments/popover-card")({
  validateSearch: experimentSearch,
  search: { middlewares: [stripSearchParams(experimentSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Popover card · Experiments · Playground · ${siteName}` },
      { name: "description", content: DESCRIPTION },
    ],
  }),
  component: PopoverCardExperiment,
})

function PopoverCardExperiment() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <ExperimentPage
      key={String(hydrated)}
      title="Popover card"
      description={DESCRIPTION}
      canvas="/canvas/experiments/popover-card"
      search={hydrated ? search : experimentSearchDefaults}
      story={popoverCardStory}
      rules={popoverCardRules}
    />
  )
}
