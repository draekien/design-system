import { Link } from "@tanstack/react-router"
import * as React from "react"
import { TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"
import { requireItemDocs } from "../item-docs/docs-index.ts"
import { apiEntryId, type ItemDocs } from "../item-docs/item-docs.ts"
import { usedIn } from "../lockups/lockups.ts"
import { componentSections, sectionLabel } from "./component-sections.ts"
import { componentSpecimens } from "./component-specimens.tsx"
import { ApiReference, CompositionTree, ExampleList, UsageContent } from "./item-docs-sections.tsx"
import { ItemChanges } from "./item-record.tsx"
import { overviewExamples } from "./overview-examples.ts"
import { PageBody, PageFrame, PageNav, type PageNavSection, PageWithNav } from "./page-nav.tsx"
import { PageTitle } from "./page-title.tsx"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import type { SectionTab } from "./playground-search.ts"
import { textLink } from "./playground-styles.ts"
import { PreviewFrame } from "./preview-frame.tsx"
import { installCommand, type RegistryItem, tokensItemName } from "./registry-items.ts"

const sectionId = {
  specimen: "specimen",
  usage: "usage",
  composition: "composition",
  examples: "examples",
  api: "api",
  usedIn: "used-in",
  changes: "changes",
} as const

function Description({ item }: { item: RegistryItem }): React.ReactElement {
  return (
    <p className="max-w-lg text-pretty text-muted-foreground leading-relaxed">{item.description}</p>
  )
}

const overviewTab = "overview"

/** A component's page: its header and tabs, with the open `section`'s content as `children`. */
export function ComponentFrame({
  item,
  section = overviewTab,
  children,
}: {
  item: RegistryItem
  section: string | undefined
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Tabs value={section} className="block">
      <PageFrame header={<ComponentHeader item={item} />}>{children}</PageFrame>
    </Tabs>
  )
}

function ComponentHeader({ item }: { item: RegistryItem }): React.ReactElement {
  return (
    <>
      <PageTitle>{item.title}</PageTitle>
      <div className="mt-5">
        <Install item={item} />
      </div>
      <TabGroup aria-label={`${item.title} sections`} activateOnFocus={false} className="mt-4">
        <TabItem
          value={overviewTab}
          render={
            <Link
              to="/playground/components/$component"
              params={{ component: item.name }}
              activeOptions={{ exact: true, includeSearch: false }}
            />
          }
        >
          <TabLabel>Overview</TabLabel>
        </TabItem>
        {componentSections(item.name).map((section) => (
          <TabItem
            key={section}
            value={section}
            render={
              <Link
                to="/playground/components/$component/$section"
                params={{ component: item.name, section }}
              />
            }
          >
            <TabLabel>{sectionLabel[section]}</TabLabel>
          </TabItem>
        ))}
      </TabGroup>
    </>
  )
}

function Install({ item }: { item: RegistryItem }): React.ReactElement {
  return (
    <div className="flex max-w-lg flex-col gap-2">
      <InstallCommand command={installCommand(item.name)} />
      {item.registryDependencies.includes(tokensItemName) ? (
        <p className="text-muted-foreground text-sm">
          Install{" "}
          <Link to="/playground/tokens" className={textLink}>
            tokens
          </Link>{" "}
          once before your first component.
        </p>
      ) : null}
    </div>
  )
}

function Specimen({
  item,
  tab,
  onTabChange,
}: {
  item: RegistryItem
  tab: SectionTab
  onTabChange: (tab: SectionTab) => void
}): React.ReactElement | null {
  const specimen = componentSpecimens[item.name]
  if (specimen === undefined) {
    return null
  }
  return (
    <PageSection id={sectionId.specimen} title="Specimen">
      <PreviewFrame
        label="Specimen view"
        tab={tab}
        onTabChange={onTabChange}
        code={specimen.code}
        fileName={specimen.fileName}
        Preview={specimen.Preview}
        className="min-h-80 max-h-112"
      />
    </PageSection>
  )
}

const usageLink = { id: sectionId.usage, label: "Usage" }

const examplesLink = { id: sectionId.examples, label: "Examples" }

function apiLink(docs: ItemDocs): PageNavSection {
  return {
    id: sectionId.api,
    label: "API Reference",
    children: docs.api.map((entry) => ({ id: apiEntryId(entry.name), label: entry.name })),
  }
}

function UsageSection({ docs }: { docs: ItemDocs }): React.ReactElement {
  return (
    <PageSection id={sectionId.usage} title="Usage">
      <UsageContent usage={docs.usage} />
    </PageSection>
  )
}

function ExamplesSection(
  list: Omit<Parameters<typeof ExampleList>[0], "heading">
): React.ReactElement {
  const headingId = React.useId()
  return (
    <section
      id={sectionId.examples}
      aria-labelledby={headingId}
      className="scroll-mt-8 max-lg:scroll-mt-16"
    >
      <ExampleList
        heading={
          <h2 id={headingId} className="font-semibold text-lg tracking-tight">
            Examples
          </h2>
        }
        {...list}
      />
    </section>
  )
}

function ApiSection({ docs }: { docs: ItemDocs }): React.ReactElement {
  return (
    <PageSection id={sectionId.api} title="API Reference">
      <ApiReference entries={docs.api} />
    </PageSection>
  )
}

function UsedIn({ item }: { item: RegistryItem }): React.ReactElement {
  const dependents = usedIn(item)
  return (
    <PageSection id={sectionId.usedIn} title="Used in">
      {dependents.length === 0 ? (
        <p className="text-muted-foreground text-sm">No lockup uses this component yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {dependents.map((lockup) => (
            <li key={lockup.name} className="text-sm">
              <Link to={lockup.page} className={textLink}>
                {lockup.title}
              </Link>
              <p className="mt-0.5 max-w-lg text-pretty text-muted-foreground">
                {lockup.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageSection>
  )
}

function Changes({ item }: { item: RegistryItem }): React.ReactElement {
  return (
    <PageSection id={sectionId.changes} title="Changes">
      <ItemChanges changelog={item.changelog} />
    </PageSection>
  )
}

export function ComponentOverview({
  item,
  example,
  onExampleChange,
}: {
  item: RegistryItem
  example: string | undefined
  onExampleChange: (name: string) => void
}): React.ReactElement {
  const docs = requireItemDocs(item.name)
  const specimen = componentSpecimens[item.name]
  if (docs.kind !== "component" || specimen === undefined) {
    throw new Error(`No component docs or specimen for ${item.name}.`)
  }
  const { summary } = docs
  return (
    <PageBody
      tab={overviewTab}
      rail={<PageNav sections={[examplesLink, { id: sectionId.usedIn, label: "Used in" }]} />}
    >
      <div className="flex flex-col gap-section">
        <Description item={item} />
        {summary === undefined ? null : (
          <ul className="flex max-w-lg list-disc text-pretty flex-col gap-related pl-5 text-muted-foreground text-sm">
            {summary.map(({ term, detail }) => (
              <li key={term}>
                <span className="font-medium text-foreground">{term}:</span> {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ExamplesSection
        examples={overviewExamples(docs, specimen)}
        selected={example}
        onSelect={onExampleChange}
      />
      <UsedIn item={item} />
    </PageBody>
  )
}

export function ComponentCode({ item }: { item: RegistryItem }): React.ReactElement {
  const docs = requireItemDocs(item.name)
  if (docs.kind !== "component") {
    throw new Error(`${item.name} has no component docs.`)
  }
  return (
    <PageBody
      tab="code"
      rail={
        <PageNav
          sections={[usageLink, { id: sectionId.composition, label: "Composition" }, apiLink(docs)]}
        />
      }
    >
      <UsageSection docs={docs} />
      <PageSection id={sectionId.composition} title="Composition">
        <CompositionTree root={docs.composition} />
        {docs.alsoComposes?.map((root) => (
          <CompositionTree key={root.name} root={root} />
        ))}
      </PageSection>
      <ApiSection docs={docs} />
    </PageBody>
  )
}

export function ComponentChangelog({ item }: { item: RegistryItem }): React.ReactElement {
  return (
    <PageBody tab="changelog">
      <Changes item={item} />
    </PageBody>
  )
}

/** The single page of a hook or lib item. */
export function ItemPage({ item }: { item: RegistryItem }): React.ReactElement {
  const docs = requireItemDocs(item.name)
  const hasSpecimen = componentSpecimens[item.name] !== undefined
  const [tab, setTab] = React.useState<SectionTab>("preview")
  return (
    <PageWithNav
      header={
        <>
          <PageTitle>{item.title}</PageTitle>
          <div className="mt-2">
            <Description item={item} />
          </div>
          <div className="mt-5">
            <Install item={item} />
          </div>
        </>
      }
      rail={
        <PageNav
          sections={[
            ...(hasSpecimen ? [{ id: sectionId.specimen, label: "Specimen" }] : []),
            usageLink,
            examplesLink,
            apiLink(docs),
            { id: sectionId.changes, label: "Changes" },
          ]}
        />
      }
    >
      <Specimen item={item} tab={tab} onTabChange={setTab} />
      <UsageSection docs={docs} />
      <ExamplesSection examples={docs.examples} />
      <ApiSection docs={docs} />
      <Changes item={item} />
    </PageWithNav>
  )
}
