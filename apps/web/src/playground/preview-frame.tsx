import { CodeIcon, ViewIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import type { ExampleStates } from "../item-docs/item-docs.ts"
import { CodeBlock } from "./code-block.tsx"
import { Segmented } from "./playground-controls.tsx"
import type { SectionTab } from "./playground-search.ts"
import { frameSurface, segmentItem } from "./playground-styles.ts"

export function PreviewFrame({
  label,
  tab,
  onTabChange,
  code,
  fileName,
  Preview,
  className,
  fill = false,
  previewProps,
  side,
}: {
  label: string
  tab: SectionTab
  onTabChange: (tab: SectionTab) => void
  code: string
  fileName: string
  Preview: React.ComponentType<ExampleStates>
  className?: string
  fill?: boolean
  previewProps?: ExampleStates
  side?: React.ReactNode
}): React.ReactElement {
  const body = cn(className, fill && "min-h-0 min-w-0 flex-1")
  return (
    <div
      className={cn(
        frameSurface,
        fill && "flex max-h-[100dvh] min-h-[50dvh] flex-col lg:max-h-[75dvh]"
      )}
    >
      <div
        role="toolbar"
        aria-label={label}
        className="flex min-h-[3.0625rem] items-center justify-end border-b bg-background/60 px-3 py-2"
      >
        <Segmented label="View" className="w-40 [&>button]:flex-1">
          <button
            type="button"
            aria-pressed={tab === "preview"}
            onClick={() => onTabChange("preview")}
            className={segmentItem}
          >
            <HugeiconsIcon icon={ViewIcon} size={14} strokeWidth={1.75} aria-hidden="true" />
            Preview
          </button>
          <button
            type="button"
            aria-pressed={tab === "code"}
            onClick={() => onTabChange("code")}
            className={segmentItem}
          >
            <HugeiconsIcon icon={CodeIcon} size={14} strokeWidth={1.75} aria-hidden="true" />
            Code
          </button>
        </Segmented>
      </div>
      {tab === "code" && !fill ? (
        <CodeBlock code={code} fileName={fileName} className={body} />
      ) : (
        <div className={cn("relative flex min-h-0", fill && "flex-1")}>
          <div
            inert={tab === "code"}
            className={cn(
              "flex w-full items-center-safe justify-center-safe overflow-auto bg-muted/50 [--tabs-surface:color-mix(in_oklab,var(--muted)_50%,var(--card))] bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-6",
              body,
              side && "max-sm:pb-28 sm:pr-46",
              tab === "code" && "invisible"
            )}
          >
            <Preview {...previewProps} />
          </div>
          {tab === "code" ? (
            <CodeBlock code={code} fileName={fileName} className="absolute inset-0" />
          ) : (
            side
          )}
        </div>
      )}
    </div>
  )
}
