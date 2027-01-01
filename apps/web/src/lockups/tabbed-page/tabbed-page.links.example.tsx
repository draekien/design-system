import * as React from "react"
import { RelativeTime } from "@/components/relative-time.tsx"
import { TabAddon, TabLabel, TabsLink, TabsNav } from "@/components/tabs.tsx"
import { useTabIndicator } from "@/hooks/use-tab-indicator.ts"

const pages = ["Details", "Payments"] as const

export function TabbedPageLinks(): React.ReactElement {
  const titleId = React.useId()
  const [open, setOpen] = React.useState<(typeof pages)[number]>("Details")
  const indicator = useTabIndicator()
  return (
    <article className="flex w-full max-w-lg flex-col gap-section">
      <header className="flex flex-col gap-4">
        <h2 id={titleId} className="font-semibold text-xl tracking-tight">
          Invoice INV-204
        </h2>
        <TabsNav aria-labelledby={titleId} {...indicator}>
          {pages.map((page) => (
            <TabsLink
              key={page}
              href={`#${page.toLowerCase()}`}
              aria-current={page === open ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault()
                setOpen(page)
              }}
            >
              <TabLabel>{page}</TabLabel>
              {page === "Payments" ? <TabAddon>2</TabAddon> : null}
            </TabsLink>
          ))}
        </TabsNav>
      </header>
      {open === "Details" ? (
        <p className="text-sm">Harbour Print, $12,840, due 15 January.</p>
      ) : (
        <p className="text-sm">
          2 payments; the last was made{" "}
          <RelativeTime dateTime="2026-12-29T09:00:00Z" now="2027-01-01T09:00:00Z" />.
        </p>
      )}
    </article>
  )
}
