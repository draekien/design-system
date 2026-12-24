import { createFileRoute, getRouteApi, Link, notFound } from "@tanstack/react-router"
import { ComponentCode } from "../../../../playground/component-page.tsx"
import {
  componentSections,
  sectionContent,
  sectionLabel,
} from "../../../../playground/component-sections.ts"
import { PageBody } from "../../../../playground/page-nav.tsx"
import { textLink } from "../../../../playground/playground-styles.ts"
import { componentItems } from "../../../../playground/registry-items.ts"
import { siteName } from "../../../../site.ts"

const component = getRouteApi("/playground/components/$component")

export const Route = createFileRoute("/playground/components/$component/$section")({
  loader: ({ params }) => {
    const item = componentItems.find((candidate) => candidate.name === params.component)
    const section = componentSections(params.component).find(
      (candidate) => candidate === params.section
    )
    if (item === undefined || section === undefined) {
      throw notFound()
    }
    return { title: item.title, section }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title:
          loaderData === undefined
            ? `Not found · Playground · ${siteName}`
            : `${loaderData.title} ${sectionLabel[loaderData.section].toLowerCase()} · Playground · ${siteName}`,
      },
    ],
  }),
  component: SectionRoute,
  notFoundComponent: MissingSection,
})

function MissingSection() {
  const { component: name } = Route.useParams()
  const title = componentItems.find((candidate) => candidate.name === name)?.title ?? name
  return (
    <PageBody>
      <p className="text-muted-foreground text-sm">
        {title} has no page at this address.{" "}
        <Link
          to="/playground/components/$component"
          params={{ component: name }}
          className={textLink}
        >
          Go to Overview
        </Link>
      </p>
    </PageBody>
  )
}

function SectionRoute() {
  const item = component.useLoaderData()
  const { section } = Route.useLoaderData()
  if (section === "code") {
    return <ComponentCode item={item} />
  }
  const Content = sectionContent[item.name]?.[section]
  return <PageBody>{Content === undefined ? null : <Content />}</PageBody>
}
