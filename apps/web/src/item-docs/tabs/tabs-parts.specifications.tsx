import type * as React from "react"
import { TabAddon, TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"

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
      <TabGroup aria-label="Harbour Print" className={listClassName}>
        {children}
      </TabGroup>
    </Tabs>
  )
}

type TabLook = Partial<React.ComponentProps<typeof TabItem>> & { "data-pressing"?: "" }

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
      <TabItem value="invoices" {...open}>
        <TabLabel>Invoices</TabLabel>
        <TabAddon>12</TabAddon>
      </TabItem>
      <TabItem value="files" {...closed}>
        <TabLabel>Files</TabLabel>
      </TabItem>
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
      <TabGroup aria-label="Harbour Print">
        {views.map(({ name }) => (
          <TabItem key={name} value={name}>
            <TabLabel>{name}</TabLabel>
          </TabItem>
        ))}
      </TabGroup>
      {views.map(({ name, content }) => (
        <TabContent key={name} value={name}>
          {content}
        </TabContent>
      ))}
    </Tabs>
  )
}
