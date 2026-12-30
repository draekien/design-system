import {
  generalRules,
  rankingRules,
  ranks,
  rulesIntro,
  sourceRules,
} from "../playground/design-rules.ts"
import { scales, seedCss, seedDescription, seedMarkup } from "../playground/page-prose.ts"
import {
  createAppCommand,
  createAppUiDirectoryCommand,
  initCommand,
  installCommand,
  requireRegistryItem,
  skillInstallCommands,
  tokensItemName,
  usageText,
} from "../playground/registry-items.ts"
import { themeModes, themeValues } from "../playground/theme-css.ts"
import { presetNames } from "../playground/theme-store.ts"
import { changes, install } from "./docs.ts"
import { document, fence, list, table } from "./format.ts"
import { markdownHref, siteBase } from "./links.ts"

export function gettingStarted(): string {
  return document(
    "# Getting started",
    "Set up shadcn in a React project, then install the agent skill and the components. `create-d9-app` needs pnpm. For the other commands with npm or bun, replace `pnpm dlx` with `npx` or `bunx`.",
    "## Set up shadcn and tokens",
    "### New project",
    fence("sh", `${createAppCommand}\n${createAppUiDirectoryCommand}`),
    "A Turborepo monorepo with TanStack Start, Tailwind 4 and shadcn on Base UI. Run the shadcn commands below from `packages/ui`. See the [create-d9-app docs](https://create-d9-app.wpei.me/docs/getting-started).",
    "### Or an existing React project",
    fence("sh", initCommand),
    "Adds `components.json` and the `cn` utility.",
    "### Either way, install tokens",
    fence("sh", installCommand(tokensItemName)),
    "The registry needs no entry in components.json. Install tokens before any component: a component adds only the variables you are missing, so without this step your current colours and font stay. Your CSS file now imports `@fontsource-variable/mona-sans`.",
    "## Install the agent skill",
    "The skill teaches your coding agent the rules these components assume. Run either command, or skip this step if you do not use a coding agent. Run it from the project root, where your agent starts.",
    fence("sh", skillInstallCommands.join("\n")),
    "Add `--global` to skills add, or `--scope user` to gh skill install, to install it for every project.",
    "## Install components",
    fence("sh", installCommand("list")),
    "Replace `list` with any item on the Overview. Each component installs into your components folder. Add `#<tag>` to install from a release. If a command fails, see [shadcn's GitHub registry docs](https://ui.shadcn.com/docs/registry/github).",
    `Every installable item is listed in [llms.txt](${siteBase}/llms.txt).`,
    "`list` and `table` come without selection, peek, sorting or keyboard control. Install the hooks that add them, such as `use-list` for a list.",
    fence("sh", installCommand("use-list")),
    `Next, read the [Rules](${markdownHref("/playground/rules")}) these components follow, or open [List](${markdownHref("/playground/components/list")}).`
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
