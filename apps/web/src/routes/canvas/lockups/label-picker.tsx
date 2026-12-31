import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { LabelPickerCanvas } from "../../../lockups/label-picker/label-picker.canvas.tsx"
import { CanvasDocument, type CanvasMessageSearch } from "../../../playground/canvas-frame.tsx"
import { canvasPointerSearch, canvasSearch } from "../../../playground/playground-search.ts"

const search = canvasSearch.extend(canvasPointerSearch.shape)

const defaults = search.parse({})

export const Route = createFileRoute("/canvas/lockups/label-picker")({
  validateSearch: search,
  search: { middlewares: [stripSearchParams(defaults)] },
  head: () => ({
    meta: [{ title: "Label picker canvas" }, { name: "robots", content: "noindex" }],
  }),
  component: LabelPickerCanvasRoute,
})

function LabelPickerCanvasRoute() {
  const current = Route.useSearch()
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()
  const options = hydrated ? current : defaults

  function handleFrameNavigate(next: CanvasMessageSearch) {
    void navigate({ search: next, replace: true, resetScroll: false })
  }

  return (
    <CanvasDocument search={options} schema={search} onFrameNavigate={handleFrameNavigate}>
      <LabelPickerCanvas options={options} />
    </CanvasDocument>
  )
}
