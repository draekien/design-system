import { Menu } from "@base-ui/react/menu"
import type * as React from "react"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  type SelectionBarActionsProps,
  SelectionBarMenu,
  SelectionBarMenuItem,
  type SelectionBarProps,
} from "@/components/selection-bar.tsx"
import { cn } from "@/lib/cn.ts"

export function ExportAction(): React.ReactElement {
  return <SelectionBarAction>Export</SelectionBarAction>
}

export function DemoMenu(): React.ReactElement {
  return (
    <SelectionBarMenu>
      <SelectionBarMenuItem>Print</SelectionBarMenuItem>
    </SelectionBarMenu>
  )
}

export function DemoBar({
  actions = <ExportAction />,
  menu = true,
  className,
  ...props
}: Partial<Omit<SelectionBarProps, "children">> & {
  actions?: SelectionBarActionsProps["children"] | null
  menu?: boolean
}): React.ReactElement {
  const more = menu ? <DemoMenu key="menu" /> : null
  return (
    <SelectionBar
      count={3}
      label="Selected invoices"
      announcement=""
      clearShortcut="Escape"
      onClear={() => {}}
      className={cn("static w-full min-w-0", className)}
      {...props}
    >
      {actions === null
        ? (more ?? undefined)
        : [<SelectionBarActions key="actions">{actions}</SelectionBarActions>, more]}
    </SelectionBar>
  )
}

export function MenuItems({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Menu.Root>
      <div role="menu" aria-label="Show actions" className="flex w-40 max-w-full flex-col gap-run">
        {children}
      </div>
    </Menu.Root>
  )
}
