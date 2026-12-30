import type { Segment } from "../playground/getting-started-content.ts"
import { itemHref, markdownHref } from "./links.ts"

function segment(value: Segment): string {
  if (typeof value === "string") {
    return value
  }
  switch (value.kind) {
    case "external":
      return `[${value.label}](${value.href})`
    case "page":
      return `[${value.label}](${markdownHref(value.to)})`
    case "component":
      return `[${value.label}](${itemHref(value.name)})`
  }
}

export function sentence(text: ReadonlyArray<Segment>): string {
  return text.map(segment).join("")
}
