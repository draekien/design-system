import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { RecordLabelsCanvas } from "../../../lockups/record-labels/record-labels.canvas.tsx"
import { CanvasDocument, type CanvasMessageSearch } from "../../../playground/canvas-frame.tsx"
import { canvasPointerSearch, canvasSearch } from "../../../playground/playground-search.ts"

const search = canvasSearch.extend(canvasPointerSearch.shape)

const defaults = search.parse({})

export const Route = createFileRoute("/canvas/lockups/record-labels")({
  validateSearch: search,
  search: { middlewares: [stripSearchParams(defaults)] },
  head: () => ({
    meta: [{ title: "Record labels canvas" }, { name: "robots", content: "noindex" }],
  }),
  component: ChipCanvasRoute,
})

function ChipCanvasRoute() {
  const current = Route.useSearch()
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()
  const options = hydrated ? current : defaults

  function handleFrameNavigate(next: CanvasMessageSearch) {
    void navigate({ search: next, replace: true, resetScroll: false })
  }

  return (
    <CanvasDocument search={options} schema={search} onFrameNavigate={handleFrameNavigate}>
      <RecordLabelsCanvas options={options} />
    </CanvasDocument>
  )
}
