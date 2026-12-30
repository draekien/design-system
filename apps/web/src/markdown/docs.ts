import {
  type CompositionNode,
  consumerSource,
  type DocExample,
  type Usage,
} from "../components/item-docs.ts"
import {
  changelogByDate,
  installCommand,
  type RegistryItem,
  tokensItemName,
} from "../playground/registry-items.ts"
import { blocks, fence, list } from "./format.ts"
import { itemHref } from "./links.ts"

export function install(item: RegistryItem): string {
  return blocks(
    fence("sh", installCommand(item.name)),
    item.registryDependencies.includes(tokensItemName)
      ? `Install [tokens](${itemHref(tokensItemName)}) once before your first component.`
      : null
  )
}

export function usage({ imports, code, description }: Usage): string {
  return blocks("## Usage", fence("tsx", imports), fence("tsx", code), description)
}

export function examples(docs: ReadonlyArray<DocExample>): string {
  return blocks(
    "## Examples",
    ...docs.map((example) =>
      blocks(
        `### ${example.title}`,
        example.description,
        fence("tsx", consumerSource(example.source))
      )
    )
  )
}

export function composition(node: CompositionNode, depth = 0): string {
  return [
    `${"  ".repeat(depth)}- ${node.item === null ? node.name : `[${node.name}](${itemHref(node.item)})`}`,
    ...node.children.map((child) => composition(child, depth + 1)),
  ].join("\n")
}

export function changes(item: RegistryItem, heading = "##"): string {
  return blocks(
    `${heading} Changes`,
    list(
      changelogByDate(item.changelog).map(
        ({ date, descriptions }) => `${date}: ${descriptions.join(" ")}`
      )
    )
  )
}
