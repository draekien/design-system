import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { type Block, intro, outro, type Segment, steps } from "./getting-started-content.ts"
import { ItemPageLink } from "./item-page-link.tsx"
import { NoteText } from "./note-text.tsx"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import { textLink } from "./playground-styles.ts"
import { requireRegistryItem } from "./registry-items.ts"

const note =
  "max-w-prose text-pretty text-muted-foreground text-sm leading-relaxed [&_code]:whitespace-nowrap"

export function GettingStartedPage(): React.ReactElement {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-page px-5 py-8 sm:px-8 lg:py-10">
      <header className="max-w-2xl">
        <h1 className="font-semibold text-3xl tracking-[-0.03em] [font-stretch:108%]">
          Getting started
        </h1>
        <p className="mt-2 text-pretty text-muted-foreground leading-relaxed [&_code]:whitespace-nowrap">
          <Segments text={intro} />
        </p>
      </header>

      <ol
        aria-label="Steps"
        className="flex list-decimal flex-col gap-page ps-6 marker:font-semibold marker:text-lg marker:text-muted-foreground"
      >
        {steps.map((step) => (
          <li key={step.title} className="ps-1">
            <PageSection title={step.title}>
              <Blocks blocks={step.blocks} />
              {step.substeps.length === 0 ? null : (
                <div className="flex flex-col gap-section">
                  {step.substeps.map((substep) => (
                    <div key={substep.title} className="flex min-w-0 flex-col gap-related">
                      <h3 className="font-medium text-sm">{substep.title}</h3>
                      <Blocks blocks={substep.blocks} />
                    </div>
                  ))}
                </div>
              )}
            </PageSection>
          </li>
        ))}
      </ol>

      <p className={note}>
        <Segments text={outro} />
      </p>
    </div>
  )
}

function Blocks({ blocks }: { blocks: ReadonlyArray<Block> }): React.ReactElement {
  return (
    <>
      {blocks.map((block) => {
        if (block.kind === "note") {
          return (
            <p key={JSON.stringify(block.text)} className={note}>
              <Segments text={block.text} />
            </p>
          )
        }
        return (
          <div key={block.commands.join()} className="flex flex-col gap-related">
            {block.commands.map((command) => (
              <InstallCommand key={command} command={command} />
            ))}
          </div>
        )
      })}
    </>
  )
}

function Segments({ text }: { text: ReadonlyArray<Segment> }): React.ReactElement {
  return (
    <>
      {text.map((segment) =>
        typeof segment === "string" ? (
          <NoteText key={segment} text={segment} />
        ) : (
          <SegmentLink key={segment.label} segment={segment} />
        )
      )}
    </>
  )
}

function SegmentLink({ segment }: { segment: Exclude<Segment, string> }): React.ReactElement {
  switch (segment.kind) {
    case "external":
      return (
        <a href={segment.href} className={cn(textLink, segment.nowrap && "whitespace-nowrap")}>
          {segment.label}
        </a>
      )
    case "page":
      return (
        <Link to={segment.to} className={textLink}>
          {segment.label}
        </Link>
      )
    case "component":
      return (
        <ItemPageLink item={requireRegistryItem(segment.name)} className={textLink}>
          {segment.label}
        </ItemPageLink>
      )
  }
}
