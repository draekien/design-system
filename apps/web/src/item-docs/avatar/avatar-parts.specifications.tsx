import type * as React from "react"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  type AvatarGroupProps,
  AvatarImage,
  type AvatarProps,
} from "@/components/avatar.tsx"

const silhouette =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="19" r="8"/><path d="M8 48c2-11 8-16 16-16s14 5 16 16z"/></svg>'
  )

export function Person({
  initials,
  picture = false,
  ...props
}: Pick<AvatarProps, "size" | "shape" | "seed"> & {
  initials: string
  picture?: boolean
}): React.ReactElement {
  return (
    <Avatar {...props}>
      {picture ? <AvatarImage src={silhouette} alt="" /> : null}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}

export function Named({
  name,
  ...props
}: React.ComponentProps<typeof Person> & { name: string }): React.ReactElement {
  return (
    <span className="inline-flex items-center gap-related">
      <Person {...props} />
      {name}
    </span>
  )
}

const watchers = ["MO", "JL", "AR", "SD", "KT", "PS", "LW", "DC"]

export function Watchers({
  count,
  ...props
}: Pick<AvatarGroupProps, "size" | "max" | "label" | "render" | "className"> & {
  count: number
  "data-spread"?: ""
}): React.ReactElement {
  return (
    <AvatarGroup {...props}>
      {watchers.slice(0, count).map((initials) => (
        <Person key={initials} initials={initials} seed={`usr_${initials}`} />
      ))}
    </AvatarGroup>
  )
}
