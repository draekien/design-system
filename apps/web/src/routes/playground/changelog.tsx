import { createFileRoute } from "@tanstack/react-router"
import { ChangelogPage } from "../../playground/changelog-page.tsx"
import { siteName } from "../../site.ts"

export const Route = createFileRoute("/playground/changelog")({
  head: () => ({
    meta: [
      { title: `Changelog · Playground · ${siteName}` },
      { name: "description", content: "Which items changed on each day, and how." },
    ],
  }),
  component: ChangelogPage,
})
