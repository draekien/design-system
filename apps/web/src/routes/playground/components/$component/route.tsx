import { createFileRoute, notFound, Outlet } from "@tanstack/react-router"
import { ComponentHeader } from "../../../../playground/component-page.tsx"
import { PageFrame } from "../../../../playground/page-nav.tsx"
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
  return (
    <PageFrame key={item.name} header={<ComponentHeader item={item} />}>
      <Outlet />
    </PageFrame>
  )
}
