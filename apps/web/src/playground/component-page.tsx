import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { requireItemDocs } from "../components/docs-index.ts"
import { apiEntryId } from "../components/item-docs.ts"
import { usedIn } from "../lockups/lockups.ts"
import { componentSpecimens } from "./component-specimens.tsx"
import { ApiReference, CompositionTree, ExampleList, UsageContent } from "./item-docs-sections.tsx"
import { ItemChanges, ItemMetaList } from "./item-record.tsx"
import { PageNav, type PageNavSection, PageWithNav } from "./page-nav.tsx"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import type { SectionTab } from "./playground-search.ts"
import { focusRing, textLink } from "./playground-styles.ts"
import { PreviewFrame } from "./preview-frame.tsx"
import { installCommand, type RegistryItem, tokensItemName } from "./registry-items.ts"

export function ComponentPage({
  item,
  tab = "preview",
  onTabChange,
}: {
  item: RegistryItem
  tab?: SectionTab
  onTabChange?: (tab: SectionTab) => void
}): React.ReactElement {
  const isComponent = item.type === "registry:ui"
  const specimen = componentSpecimens[item.name]
  if (isComponent && specimen === undefined) {
    throw new Error(`No specimen for ${item.name}; add it to componentSpecimens.`)
  }
  const dependents = usedIn(item)
  const docs = requireItemDocs(item.name)
  const sections: ReadonlyArray<PageNavSection> = [
    ...(specimen === undefined ? [] : [{ id: sectionId.specimen, label: "Specimen" }]),
    { id: sectionId.usage, label: "Usage" },
    ...(docs.kind === "component" ? [{ id: sectionId.composition, label: "Composition" }] : []),
    { id: sectionId.examples, label: "Examples" },
    {
      id: sectionId.api,
      label: "API Reference",
      children: docs.api.map((entry) => ({ id: apiEntryId(entry.name), label: entry.name })),
    },
    ...(isComponent ? [{ id: sectionId.usedIn, label: "Used in" }] : []),
    { id: sectionId.changes, label: "Changes" },
  ]

  return (
    <PageWithNav
      header={
        <>
          <h1 className="font-semibold text-3xl tracking-[-0.03em] [font-stretch:108%]">
            {item.title}
          </h1>
          <p className="mt-2 max-w-2xl text-pretty text-muted-foreground leading-relaxed">
            {item.description}
          </p>
          <ItemMetaList meta={item.meta} className="mt-4" />
          <InstallCommand command={installCommand(item.name)} className="mt-5 max-w-2xl" />
          {item.registryDependencies.includes(tokensItemName) ? (
            <p className="mt-2 max-w-2xl text-muted-foreground text-sm">
              Install{" "}
              <Link to="/playground/tokens" className={textLink}>
                tokens
              </Link>{" "}
              once before your first component.
            </p>
          ) : null}
        </>
      }
      rail={<PageNav sections={sections} />}
    >
      {specimen === undefined ? null : (
        <PageSection id={sectionId.specimen} title="Specimen">
          <PreviewFrame
            label="Specimen view"
            tab={tab}
            onTabChange={(next) => onTabChange?.(next)}
            code={specimen.code}
            fileName={specimen.fileName}
            Preview={specimen.Preview}
            className="min-h-80 max-h-112"
          />
        </PageSection>
      )}

      <PageSection id={sectionId.usage} title="Usage">
        <UsageContent usage={docs.usage} />
      </PageSection>

      {docs.kind === "component" && (
        <PageSection id={sectionId.composition} title="Composition">
          <CompositionTree root={docs.composition} />
        </PageSection>
      )}

      <PageSection id={sectionId.examples} title="Examples">
        <ExampleList examples={docs.examples} />
      </PageSection>

      <PageSection id={sectionId.api} title="API Reference">
        <ApiReference entries={docs.api} />
      </PageSection>

      {isComponent && (
        <PageSection id={sectionId.usedIn} title="Used in">
          {dependents.length === 0 ? (
            <p className="text-muted-foreground text-sm">No lockup uses this component yet.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {dependents.map((lockup) => (
                <li key={lockup.name} className="text-sm">
                  <Link
                    to={lockup.page}
                    className={cn(
                      "rounded-sm font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground",
                      focusRing
                    )}
                  >
                    {lockup.title}
                  </Link>
                  <p className="mt-0.5 max-w-2xl text-pretty text-muted-foreground">
                    {lockup.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </PageSection>
      )}

      <PageSection id={sectionId.changes} title="Changes">
        <ItemChanges changelog={item.changelog} />
      </PageSection>
    </PageWithNav>
  )
}

const sectionId = {
  specimen: "specimen",
  usage: "usage",
  composition: "composition",
  examples: "examples",
  api: "api",
  usedIn: "used-in",
  changes: "changes",
} as const
