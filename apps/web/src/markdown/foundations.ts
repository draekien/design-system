import {
  generalRules,
  rankingRules,
  ranks,
  rulesIntro,
  sourceRules,
} from "../playground/design-rules.ts"
import {
  type Block,
  intro,
  outro,
  type Segment,
  steps,
} from "../playground/getting-started-content.ts"
import { scales, seedCss, seedDescription, seedMarkup } from "../playground/page-prose.ts"
import { requireRegistryItem, tokensItemName, usageText } from "../playground/registry-items.ts"
import { themeModes, themeValues } from "../playground/theme-css.ts"
import { presetNames } from "../playground/theme-store.ts"
import { changes, install } from "./docs.ts"
import { blocks, document, fence, list, table } from "./format.ts"
import { itemHref, markdownHref, siteBase } from "./links.ts"

function segment(value: Segment): string {
  if (typeof value === "string") {
    return value
  }
  switch (value.kind) {
    case "external":
      return `[${value.label}](${value.href})`
    case "page":
      return `[${value.label}](${value.to === "/playground" ? `${siteBase}/llms.txt` : markdownHref(value.to)})`
    case "component":
      return `[${value.label}](${itemHref(value.name)})`
  }
}

function sentence(text: ReadonlyArray<Segment>): string {
  return text.map(segment).join("")
}

function body(content: ReadonlyArray<Block>): string {
  return blocks(
    ...content.map((block) =>
      block.kind === "note" ? sentence(block.text) : fence("sh", block.commands.join("\n"))
    )
  )
}

export function gettingStarted(): string {
  return document(
    "# Getting started",
    sentence(intro),
    ...steps.flatMap((step) => [
      `## ${step.title}`,
      body(step.blocks),
      ...step.substeps.flatMap((substep) => [`### ${substep.title}`, body(substep.blocks)]),
    ]),
    sentence(outro)
  )
}

export function rules(): string {
  return document(
    "# Rules",
    rulesIntro,
    "## How information is ranked",
    table(
      ["Rank", "Name", "Holds", "Shows", "Drawn as"],
      ranks.map(({ rank, name, holds, shows, drawnAs }) => [
        String(rank),
        name,
        holds,
        shows,
        drawnAs,
      ])
    ),
    list(rankingRules),
    "## Where the rules come from",
    list(sourceRules),
    "## Rules for every surface",
    list(generalRules)
  )
}

export function tokens(): string {
  const item = requireRegistryItem(tokensItemName)
  const presets = requireRegistryItem("theme-presets")
  const values = themeValues("")
  return document(
    `# ${item.title}`,
    item.description,
    usageText(item.docs),
    install(item),
    "## Values",
    table(
      ["Token", ...themeModes.map(({ label }) => label)],
      [...values.dark.keys()].map((name) => [
        name.slice(2),
        ...themeModes.map(({ mode }) => values[mode].get(name) ?? "Not set"),
      ])
    ),
    "## Theme from a seed",
    seedDescription,
    fence("css", seedCss),
    fence("tsx", seedMarkup),
    `## ${presets.title}`,
    presets.description,
    install(presets),
    list(presetNames),
    changes(presets, "###"),
    "## Scales",
    table(["Token", "Value"], scales),
    changes(item)
  )
}
