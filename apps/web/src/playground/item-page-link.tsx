import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { type RegistryItem, tokensItemName, tokensPageChangesId } from "./registry-items.ts"

type LinkProps = { className?: string; children?: React.ReactNode }

export function ItemPageLink({
  item,
  changes = false,
  className,
  children,
}: {
  item: RegistryItem
  changes?: boolean
} & LinkProps): React.ReactElement {
  const props = { className, children }
  const hash = changes ? "changes" : undefined
  if (item.type === "registry:theme") {
    const section = item.name === tokensItemName ? "tokens" : "presets"
    const tokensHash = changes ? tokensPageChangesId[section] : undefined
    return <Link to="/playground/tokens" hash={tokensHash} {...props} />
  }
  if (item.type === "registry:lib") {
    return <Link to="/playground/lib/$item" params={{ item: item.name }} hash={hash} {...props} />
  }
  if (item.type === "registry:hook") {
    return <Link to="/playground/hooks/$item" params={{ item: item.name }} hash={hash} {...props} />
  }
  if (changes) {
    return (
      <Link
        to="/playground/components/$component/$section"
        params={{ component: item.name, section: "changelog" }}
        {...props}
      />
    )
  }
  return (
    <Link to="/playground/components/$component" params={{ component: item.name }} {...props} />
  )
}
