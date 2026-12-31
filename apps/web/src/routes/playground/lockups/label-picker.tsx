import { createFileRoute, stripSearchParams, useHydrated } from "@tanstack/react-router"
import { LabelPickerPage } from "../../../lockups/label-picker/label-picker.page.tsx"
import {
  playgroundSearch,
  playgroundSearchDefaults,
} from "../../../playground/playground-search.ts"
import { siteName } from "../../../site.ts"

export const Route = createFileRoute("/playground/lockups/label-picker")({
  validateSearch: playgroundSearch,
  search: { middlewares: [stripSearchParams(playgroundSearchDefaults)] },
  head: () => ({
    meta: [
      { title: `Label picker · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Try a record's Labels field, built from the chip component in a Base UI combobox, in every state, with your shadcn theme, then copy the code.",
      },
    ],
  }),
  component: LabelPickerRoute,
})

function LabelPickerRoute() {
  const search = Route.useSearch()
  const hydrated = useHydrated()
  return (
    <LabelPickerPage key={String(hydrated)} search={hydrated ? search : playgroundSearchDefaults} />
  )
}
