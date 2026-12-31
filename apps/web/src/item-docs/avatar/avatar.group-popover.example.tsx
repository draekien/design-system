import { Popover } from "@base-ui/react/popover"
import type * as React from "react"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/avatar.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"

const watchers = [
  { initials: "MO", name: "Mira Okafor", role: "Security lead", href: "#mira-okafor" },
  { initials: "JL", name: "Jonas Lindqvist", role: "Compliance", href: "#jonas-lindqvist" },
  { initials: "AR", name: "Aisha Rahman", role: "Procurement", href: "#aisha-rahman" },
  { initials: "SD", name: "Sofia Duarte", role: "Platform", href: "#sofia-duarte" },
  { initials: "KT", name: "Kenji Takahashi", role: "Support", href: "#kenji-takahashi" },
]

export function AvatarGroupPopover(): React.ReactElement {
  return (
    <Popover.Root>
      <AvatarGroup
        size="lg"
        label={`${watchers.length} watchers`}
        render={<Popover.Trigger openOnHover delay={300} />}
      >
        {watchers.map((watcher) => (
          <Avatar key={watcher.initials}>
            <AvatarFallback>{watcher.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} className="z-popover">
          <Popover.Popup className="flex max-h-(--available-height) w-max min-w-48 max-w-64 flex-col gap-related overflow-y-auto rounded-lg border bg-popover p-3 text-popover-foreground text-xs shadow-popover outline-hidden">
            <Popover.Title className="font-semibold text-sm">
              Watchers · {watchers.length}
            </Popover.Title>
            <ul className="flex flex-col">
              {watchers.map((watcher) => (
                <li key={watcher.initials} className="flex min-w-0">
                  <a
                    href={watcher.href}
                    className="flex min-h-7 min-w-0 items-center rounded-sm pe-1 focus-visible:outline-2 focus-visible:outline-ring pointer-coarse:min-h-hit-coarse [&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current"
                  >
                    <Entity>
                      <EntityMedia>{watcher.initials}</EntityMedia>
                      <EntityName>{watcher.name}</EntityName>
                      <EntityDescription>{watcher.role}</EntityDescription>
                    </Entity>
                  </a>
                </li>
              ))}
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
