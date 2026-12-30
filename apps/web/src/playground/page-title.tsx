import type * as React from "react"
import { PageMarkdownActions } from "./page-markdown-actions.tsx"

export function PageTitle({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
      <h1 className="font-semibold text-3xl tracking-[-0.03em] [font-stretch:108%]">{children}</h1>
      <PageMarkdownActions />
    </div>
  )
}
