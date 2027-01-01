import { createFileRoute, getRouteApi, Link, notFound } from "@tanstack/react-router"
import { accessibilityNav } from "../../../../item-docs/accessibility.ts"
import { AccessibilitySections } from "../../../../playground/accessibility-sections.tsx"
import { sectionContent } from "../../../../playground/component-content.ts"
import { ComponentChangelog, ComponentCode } from "../../../../playground/component-page.tsx"
import { componentSections, sectionLabel } from "../../../../playground/component-sections.ts"
import { GuidelineSections } from "../../../../playground/guideline-sections.tsx"
import { PageBody, PageNav } from "../../../../playground/page-nav.tsx"
import { textLink } from "../../../../playground/playground-styles.ts"
import { componentItems } from "../../../../playground/registry-items.ts"
import { specificationNav } from "../../../../playground/specification-nav.ts"
import { SpecificationSections } from "../../../../playground/specification-sections.tsx"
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
  if (section === "changelog") {
    return <ComponentChangelog item={item} />
  }
  if (section === "specifications") {
    const specification = sectionContent[item.name]?.specifications
    if (specification === undefined) {
      return <PageBody tab={section}>{null}</PageBody>
    }
    return (
      <PageBody
        tab={section}
        rail={<PageNav sections={specificationNav(item.name, specification)} />}
      >
        <SpecificationSections item={item.name} specification={specification} />
      </PageBody>
    )
  }
  if (section === "guidelines") {
    const guidelines = sectionContent[item.name]?.guidelines
    if (guidelines === undefined) {
      return <PageBody tab={section}>{null}</PageBody>
    }
    return (
      <PageBody
        tab={section}
        rail={<PageNav sections={guidelines.map(({ id, title }) => ({ id, label: title }))} />}
      >
        <GuidelineSections guidelines={guidelines} />
      </PageBody>
    )
  }
  if (section === "accessibility") {
    const accessibility = sectionContent[item.name]?.accessibility
    if (accessibility === undefined) {
      return <PageBody tab={section}>{null}</PageBody>
    }
    return (
      <PageBody tab={section} rail={<PageNav sections={accessibilityNav(accessibility)} />}>
        <AccessibilitySections accessibility={accessibility} />
      </PageBody>
    )
  }
  return assertNever(section)
}

function assertNever(value: never): never {
  throw new Error(`No tab for ${String(value)}.`)
}
