import { lockups } from "../lockups/lockups.ts"
import { componentSections, sectionLabel } from "../playground/component-sections.ts"
import {
  componentItems,
  hookItems,
  libItems,
  type RegistryItem,
} from "../playground/registry-items.ts"
import { siteName } from "../site.ts"
import { overview, section } from "./component.ts"
import { document, list } from "./format.ts"
import { gettingStarted, rules, tokens } from "./foundations.ts"
import { sourceRoot } from "./imports.ts"
import { itemPage } from "./item.ts"
import { markdownHref } from "./links.ts"
import { lockupPage } from "./lockup.ts"
import { sourcePage } from "./lockup-source.ts"

type Page = { path: string; title: string; description: string | null; render: () => string }

function hookOrLib(folder: string, items: ReadonlyArray<RegistryItem>): ReadonlyArray<Page> {
  return items.map((item) => ({
    path: `/playground/${folder}/${item.name}`,
    title: item.title,
    description: item.description,
    render: () => itemPage(item),
  }))
}

export const markdownGroups: ReadonlyArray<{ title: string; pages: ReadonlyArray<Page> }> = [
  {
    title: "Foundations",
    pages: [
      {
        path: "/playground/getting-started",
        title: "Getting started",
        description: null,
        render: gettingStarted,
      },
      { path: "/playground/rules", title: "Rules", description: null, render: rules },
      { path: "/playground/tokens", title: "Tokens", description: null, render: tokens },
    ],
  },
  {
    title: "Components",
    pages: componentItems.flatMap((item) => [
      {
        path: `/playground/components/${item.name}`,
        title: item.title,
        description: item.description,
        render: () => overview(item),
      },
      ...componentSections(item.name).map((name) => ({
        path: `/playground/components/${item.name}/${name}`,
        title: `${item.title} ${sectionLabel[name].toLowerCase()}`,
        description: null,
        render: () => section(item, name),
      })),
    ]),
  },
  { title: "Hooks", pages: hookOrLib("hooks", hookItems) },
  { title: "Lib", pages: hookOrLib("lib", libItems) },
  {
    title: "Lockups",
    pages: lockups.map((lockup) => ({
      path: lockup.page,
      title: lockup.title,
      description: lockup.description,
      render: () => lockupPage(lockup),
    })),
  },
]

function llmsIndex(): string {
  return document(
    `# ${siteName}`,
    ...markdownGroups.flatMap(({ title, pages }) => [
      `## ${title}`,
      list(
        pages.map(({ path, title, description }) => {
          const link = `[${title}](${markdownHref(path)})`
          return description === null ? link : `${link}: ${description}`
        })
      ),
    ])
  )
}

/** The markdown file served at a path under the site base, or null when the path is not one. */
export function renderAgentFile(path: string): string | null {
  if (path === "/llms.txt") {
    return llmsIndex()
  }
  if (path.startsWith(sourceRoot)) {
    return sourcePage(path.slice(sourceRoot.length).replace(/\.md$/, ""))
  }
  const page = markdownGroups
    .flatMap((group) => group.pages)
    .find((candidate) => `${candidate.path}/index.md` === path)
  return page === undefined ? null : page.render()
}
