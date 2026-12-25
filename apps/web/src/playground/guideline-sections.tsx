import { Alert02Icon, Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import type { GuidelineExample, Guidelines, Verdict } from "../components/guideline.ts"
import { PageSection } from "./playground-controls.tsx"

const verdicts: Readonly<
  Record<Verdict, { word: string; icon: IconSvgElement; frame: string; chip: string }>
> = {
  do: {
    word: "Do",
    icon: Tick02Icon,
    frame: "border-success-foreground",
    chip: "bg-success text-success-foreground",
  },
  dont: {
    word: "Don't",
    icon: Cancel01Icon,
    frame: "border-error-foreground border-dashed",
    chip: "bg-error text-error-foreground",
  },
  caution: {
    word: "Caution",
    icon: Alert02Icon,
    frame: "border-warning-foreground border-dashed",
    chip: "bg-warning text-warning-foreground",
  },
}

function handleSpecimenClick(event: React.MouseEvent): void {
  const onLink = event.target instanceof Element && event.target.closest("a") !== null
  if (onLink && !(event.metaKey || event.ctrlKey || event.shiftKey)) {
    event.preventDefault()
  }
}

function Example({ verdict, caption, Specimen }: GuidelineExample): React.ReactElement {
  const { word, icon, frame, chip } = verdicts[verdict]
  return (
    <figure className="row-span-2 grid min-w-0 grid-rows-subgrid gap-y-2">
      <div
        className={cn(
          "relative mt-3 flex min-h-36 items-center justify-center rounded-lg border px-4 py-6 text-body",
          frame
        )}
      >
        <span
          className={cn(
            "absolute -top-3 left-3 inline-flex h-6 items-center gap-1 rounded-full px-2 font-medium text-label",
            chip
          )}
        >
          <HugeiconsIcon icon={icon} size={14} strokeWidth={2} aria-hidden="true" />
          {word}
        </span>
        <div className="contents" onClickCapture={handleSpecimenClick}>
          <Specimen />
        </div>
      </div>
      <figcaption className="text-pretty text-muted-foreground text-sm">{caption}</figcaption>
    </figure>
  )
}

export function GuidelineSections({ guidelines }: { guidelines: Guidelines }): React.ReactElement {
  return (
    <>
      {guidelines.map(({ id, title, body, options, examples }) => (
        <PageSection key={id} id={id} title={title} description={body ?? undefined}>
          {options.length === 0 ? null : (
            <ul className="flex flex-col gap-section py-3">
              {options.map(({ name, use, Specimen }) => (
                <li key={name} className="grid items-center gap-related sm:grid-cols-[12rem_1fr]">
                  <div className="flex text-body" onClickCapture={handleSpecimenClick}>
                    <Specimen />
                  </div>
                  <p className="text-pretty text-muted-foreground text-sm">
                    <code className="font-medium font-mono text-foreground">{name}</code> {use}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <div className="grid gap-section sm:grid-cols-2">
            {examples.map((example) => (
              <Example key={example.caption} {...example} />
            ))}
          </div>
        </PageSection>
      ))}
    </>
  )
}
