import type * as React from "react"
import { Tabs, TabsCount, TabsList, TabsPanel, TabsTab } from "@/components/tabs.tsx"

export function Strip({
  open = "invoices",
  listClassName,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Tabs>, "children" | "defaultValue"> & {
  open?: string
  listClassName?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Tabs defaultValue={open} {...props}>
      <TabsList aria-label="Harbour Print" className={listClassName}>
        {children}
      </TabsList>
    </Tabs>
  )
}

type TabLook = Partial<React.ComponentProps<typeof TabsTab>> & { "data-pressed"?: "" }

/** An open tab beside a closed one, which takes `closed`. */
export function Pair({
  orientation,
  open,
  closed,
}: {
  orientation?: "horizontal" | "vertical"
  open?: TabLook
  closed?: TabLook
}): React.ReactElement {
  return (
    <Strip orientation={orientation}>
      <TabsTab value="invoices" {...open}>
        Invoices
        <TabsCount>12</TabsCount>
      </TabsTab>
      <TabsTab value="files" {...closed}>
        Files
      </TabsTab>
    </Strip>
  )
}

/** Tabs with their views, the first one open. */
export function Views({
  views,
}: {
  views: ReadonlyArray<{ name: string; content: string }>
}): React.ReactElement {
  return (
    <Tabs defaultValue={views[0]?.name}>
      <TabsList aria-label="Harbour Print">
        {views.map(({ name }) => (
          <TabsTab key={name} value={name}>
            {name}
          </TabsTab>
        ))}
      </TabsList>
      {views.map(({ name, content }) => (
        <TabsPanel key={name} value={name}>
          {content}
        </TabsPanel>
      ))}
    </Tabs>
  )
}
