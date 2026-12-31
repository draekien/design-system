import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { ExperimentPage } from "../../../experiments/experiment-page.tsx"
import {
  experimentSearch,
  experimentSearchDefaults,
} from "../../../experiments/experiment-search.ts"
import { popoverCardRules } from "../../../experiments/popover-card.rules.ts"
import {
  popoverCardDescription,
  popoverCardStory,
} from "../../../experiments/popover-card.story.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/experiments/popover-card")({
  validateSearch: experimentSearch,
  search: { middlewares: [stripSearchParams(experimentSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Popover card · Experiments · Playground · ${siteName}` },
      { name: "description", content: popoverCardDescription },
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
      description={popoverCardDescription}
      canvas="/canvas/experiments/popover-card"
      search={hydrated ? search : experimentSearchDefaults}
      story={popoverCardStory}
      rules={popoverCardRules}
    />
  )
}
