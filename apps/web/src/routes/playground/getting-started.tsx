import { createFileRoute } from "@tanstack/react-router"
import { GettingStartedPage } from "../../playground/getting-started-page.tsx"
import { siteName } from "../../site.ts"

export const Route = createFileRoute("/playground/getting-started")({
  head: () => ({
    meta: [
      { title: `Getting started · Playground · ${siteName}` },
      {
        name: "description",
        content:
          "Set up shadcn in a React project, then install the agent skill and the components from this registry.",
      },
    ],
  }),
  component: GettingStartedPage,
})
