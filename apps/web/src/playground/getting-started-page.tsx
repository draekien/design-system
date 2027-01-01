import type * as React from "react"
import { CodeBlock } from "./code-block.tsx"
import { type Block, intro, outro, steps } from "./getting-started-content.ts"
import { PageTitle } from "./page-title.tsx"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import { Segments } from "./segments.tsx"

const note =
  "max-w-prose text-pretty text-muted-foreground text-sm leading-relaxed [&_code]:whitespace-nowrap"

export function GettingStartedPage(): React.ReactElement {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-page px-5 py-8 sm:px-8 lg:py-10">
      <header>
        <PageTitle>Getting started</PageTitle>
        <p className="mt-2 max-w-2xl text-pretty text-muted-foreground leading-relaxed [&_code]:whitespace-nowrap">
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
        if (block.kind === "code") {
          return (
            <CodeBlock
              key={block.code}
              code={block.code}
              fileName={block.fileName}
              className="overflow-hidden rounded-lg border"
            />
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
