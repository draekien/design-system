import { createFileRoute, notFound, Outlet, useParams } from "@tanstack/react-router"
import { ComponentFrame } from "../../../../playground/component-page.tsx"
import { componentItems } from "../../../../playground/registry-items.ts"
import { siteName } from "../../../../site.ts"

export const Route = createFileRoute("/playground/components/$component")({
  loader: ({ params }) => {
    const item = componentItems.find((candidate) => candidate.name === params.component)
    if (item === undefined) {
      throw notFound()
    }
    return item
  },
  head: ({ loaderData }) => ({
    meta:
      loaderData === undefined
        ? [{ title: `Not found · Playground · ${siteName}` }]
        : [
            { title: `${loaderData.title} · Playground · ${siteName}` },
            { name: "description", content: loaderData.description },
          ],
  }),
  component: ComponentLayout,
})

function ComponentLayout() {
  const item = Route.useLoaderData()
  const { section } = useParams({ strict: false })
  return (
    <ComponentFrame key={item.name} item={item} section={section}>
      <Outlet />
    </ComponentFrame>
  )
}
