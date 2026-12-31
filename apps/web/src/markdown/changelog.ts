import { registryItems } from "../playground/registry-items.ts"
import { type ChangeLine, systemChangelog } from "../playground/system-changelog.ts"
import { blocks, document, list } from "./format.ts"
import { itemHref } from "./links.ts"

function line({ item, breaking, summary }: ChangeLine): string {
  const href = itemHref(item.name, { changes: true })
  const detail = [breaking ? "**Breaking**" : null, summary].filter(Boolean).join(" · ")
  return `${item.title}: ${detail} ([changelog](${href}))`
}

export function changelogPage(): string {
  return document(
    "# Changelog",
    ...systemChangelog(registryItems).map(({ date, lines }) =>
      blocks(`## ${date}`, list(lines.map(line)))
    )
  )
}
