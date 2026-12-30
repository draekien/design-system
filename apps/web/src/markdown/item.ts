import { requireItemDocs } from "../components/docs-index.ts"
import type { ApiFunction } from "../components/item-docs.ts"
import type { RegistryItem } from "../playground/registry-items.ts"
import { changes, examples, install, usage } from "./docs.ts"
import { blocks, document, fence } from "./format.ts"

function apiFunction({ name, signature, description }: ApiFunction): string {
  return blocks(`### ${name}`, fence("ts", signature), description)
}

export function itemPage(item: RegistryItem): string {
  const docs = requireItemDocs(item.name)
  if (docs.kind !== "lib") {
    throw new Error(`${item.name} has no hook or lib docs.`)
  }
  return document(
    `# ${item.title}`,
    item.description,
    install(item),
    usage(docs.usage),
    examples(docs.examples),
    "## API Reference",
    ...docs.api.map(apiFunction),
    changes(item)
  )
}
