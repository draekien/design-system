import { lockups } from "../lockups/lockups.ts"
import {
  encodingRules,
  generalRules,
  rankingRules,
  ranks,
  rulesIntro,
  sourceRules,
} from "../playground/design-rules.ts"
import { type Block, intro, outro, steps } from "../playground/getting-started-content.ts"
import { scales, seedCss, seedDescription, seedMarkup } from "../playground/page-prose.ts"
import { requireRegistryItem, tokensItemName, usageText } from "../playground/registry-items.ts"
import { themeModes, themeValues } from "../playground/theme-css.ts"
import { presetNames } from "../playground/theme-store.ts"
import { changes, install } from "./docs.ts"
import { blocks, document, fence, list, table } from "./format.ts"
import { markdownHref } from "./links.ts"
import { sentence } from "./segments.ts"

function markdown(block: Block): string {
  switch (block.kind) {
    case "note":
      return sentence(block.text)
    case "code":
      return fence(block.fileName.endsWith(".css") ? "css" : "tsx", block.code)
    case "commands":
      return fence("sh", block.commands.join("\n"))
  }
}

function body(content: ReadonlyArray<Block>): string {
  return blocks(...content.map(markdown))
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
    "## Encoding a rule",
    list(encodingRules),
    "## Where the rules come from",
    list(sourceRules),
    "## Rules for every surface",
    list(generalRules),
    "## Rules for each lockup",
    list(lockups.map((lockup) => `[${lockup.title}](${markdownHref(lockup.page)})`))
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
    `[Change them in the theme settings](${markdownHref("/playground/theme")})`,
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
