import { Copy01Icon, Delete02Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemLabel,
  MenuItemMedia,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"
import { cn } from "@/lib/cn.ts"

const inFlow =
  "flex min-w-0 max-w-full flex-col items-start gap-1 [&>div]:max-w-full [&_[role=presentation][data-side]]:max-w-full! [&_[role=presentation][data-side]]:static! [&_[role=presentation][data-side]]:max-h-none! [&_[role=presentation][data-side]]:transform-none!"

export function OpenMenu({
  label = "Actions",
  triggerHidden = false,
  children,
}: Readonly<{
  label?: string
  triggerHidden?: boolean
  children: React.ReactNode
}>): React.ReactElement {
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)
  return (
    <div inert ref={setNode} className={inFlow}>
      <Menu open={true} modal={false}>
        <MenuTrigger
          render={
            triggerHidden ? (
              <button type="button" className="sr-only" />
            ) : (
              <Button variant="filled" color="secondary" />
            )
          }
        >
          {label}
        </MenuTrigger>
        {node === null ? null : <MenuContent container={node}>{children}</MenuContent>}
      </Menu>
    </div>
  )
}

export function OpenSubmenu(): React.ReactElement {
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)
  const [subnode, setSubnode] = React.useState<HTMLDivElement | null>(null)
  return (
    <div inert className="flex items-start">
      <div ref={setNode} className={inFlow}>
        <Menu open={true} modal={false}>
          <MenuTrigger render={<Button variant="filled" color="secondary" />}>Actions</MenuTrigger>
          {node === null ? null : (
            <MenuContent container={node} className="min-w-32">
              <MenuItem>Duplicate</MenuItem>
              <MenuSubmenu open={true}>
                <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
                {subnode === null ? null : (
                  <MenuContent container={subnode} className="min-w-32">
                    <MenuItem>Backlog</MenuItem>
                    <MenuItem>Done</MenuItem>
                  </MenuContent>
                )}
              </MenuSubmenu>
            </MenuContent>
          )}
        </Menu>
      </div>
      <div className="flex flex-col">
        <Button aria-hidden={true} className="invisible mb-1 w-0 overflow-hidden px-0" />
        <span className="min-h-8 pointer-coarse:min-h-hit-coarse" />
        <div ref={setSubnode} className={cn(inFlow, "mt-run")} />
      </div>
    </div>
  )
}

export function IconRow({
  icon,
  label,
}: Readonly<{ icon: IconSvgElement; label: string }>): React.ReactElement {
  return (
    <>
      <MenuItemMedia>
        <HugeiconsIcon icon={icon} />
      </MenuItemMedia>
      <MenuItemLabel>{label}</MenuItemLabel>
    </>
  )
}

export function Actions({
  disabled = false,
  editClassName,
}: Readonly<{ disabled?: boolean; editClassName?: string }>): React.ReactElement {
  return (
    <OpenMenu>
      <MenuItem className={editClassName}>
        <IconRow icon={PencilEdit02Icon} label="Edit" />
      </MenuItem>
      <MenuItem disabled={disabled}>
        <IconRow icon={Copy01Icon} label="Duplicate" />
      </MenuItem>
      <Separator />
      <MenuItem color="destructive">
        <IconRow icon={Delete02Icon} label="Delete" />
      </MenuItem>
    </OpenMenu>
  )
}

export function Destructive({ className }: Readonly<{ className?: string }>): React.ReactElement {
  return (
    <OpenMenu>
      <MenuItem color="destructive" className={className}>
        Delete
      </MenuItem>
    </OpenMenu>
  )
}

export function AnatomyRow({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <div className="flex min-h-8 items-center gap-related px-2 text-sm [&_svg]:size-4">
      {children}
    </div>
  )
}

export function AnatomyItem({
  icon,
  label,
  mark,
}: Readonly<{ icon: IconSvgElement; label: string; mark?: string }>): React.ReactElement {
  return (
    <AnatomyRow>
      <IconRow icon={icon} label={label} />
      {mark === undefined ? null : (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            d={mark}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </AnatomyRow>
  )
}
