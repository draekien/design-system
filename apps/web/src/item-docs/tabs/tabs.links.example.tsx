import * as React from "react"
import { TabLabel, TabsLink, TabsNav } from "@/components/tabs.tsx"
import { useTabIndicator } from "@/hooks/use-tab-indicator.ts"

const pages = ["Details", "Payments", "History"] as const

export function TabsLinks(): React.ReactElement {
  const [open, setOpen] = React.useState<(typeof pages)[number]>("Details")
  const indicator = useTabIndicator()
  return (
    <TabsNav aria-label="Invoice INV-204" className="w-full max-w-lg" {...indicator}>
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
        </TabsLink>
      ))}
    </TabsNav>
  )
}
