import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import type { Segment } from "./getting-started-content.ts"
import { ItemPageLink } from "./item-page-link.tsx"
import { NoteText } from "./note-text.tsx"
import { textLink } from "./playground-styles.ts"
import { requireRegistryItem } from "./registry-items.ts"

export function Segments({ text }: { text: ReadonlyArray<Segment> }): React.ReactElement {
  return (
    <>
      {text.map((segment) =>
        typeof segment === "string" ? (
          <NoteText key={segment} text={segment} />
        ) : (
          <SegmentLink key={segment.label} segment={segment} />
        )
      )}
    </>
  )
}

function SegmentLink({ segment }: { segment: Exclude<Segment, string> }): React.ReactElement {
  switch (segment.kind) {
    case "external":
      return (
        <a href={segment.href} className={cn(textLink, segment.nowrap && "whitespace-nowrap")}>
          {segment.label}
        </a>
      )
    case "page":
      return (
        <Link to={segment.to} className={textLink}>
          {segment.label}
        </Link>
      )
    case "component":
      return (
        <ItemPageLink item={requireRegistryItem(segment.name)} className={textLink}>
          {segment.label}
        </ItemPageLink>
      )
  }
}
