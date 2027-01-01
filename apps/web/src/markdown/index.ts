import { popoverCardDescription } from "../experiments/popover-card.description.ts"
import { lockups } from "../lockups/lockups.ts"
import { componentSections, sectionLabel } from "../playground/component-sections.ts"
import {
  componentItems,
  hookItems,
  libItems,
  type RegistryItem,
} from "../playground/registry-items.ts"
import { siteName } from "../site.ts"
import { changelogPage } from "./changelog.ts"
import { overview, section } from "./component.ts"
import { document, list } from "./format.ts"
import { gettingStarted, rules, tokens } from "./foundations.ts"
import { sourceRoot } from "./imports.ts"
import { itemPage } from "./item.ts"
import { markdownHref } from "./links.ts"
import { lockupPage } from "./lockup.ts"
import { sourcePage } from "./lockup-source.ts"
import { overviewPage, popoverCardPage, themePage } from "./site-pages.ts"

type Page = {
  path: string
  title: string
  description: string | null
  listed: boolean
  render: () => string
}

function hookOrLib(folder: string, items: ReadonlyArray<RegistryItem>): ReadonlyArray<Page> {
  return items.map((item) => ({
    path: `/playground/${folder}/${item.name}`,
    title: item.title,
    description: item.description,
    listed: true,
    render: () => itemPage(item),
  }))
}

export const markdownGroups: ReadonlyArray<{ title: string; pages: ReadonlyArray<Page> }> = [
  {
    title: "Foundations",
    pages: [
      {
        path: "/playground",
        title: "Overview",
        description: null,
        listed: true,
        render: overviewPage,
      },
      {
        path: "/playground/getting-started",
        title: "Getting started",
        description: null,
        listed: true,
        render: gettingStarted,
      },
      {
        path: "/playground/changelog",
        title: "Changelog",
        description: "Which items changed on each day, and how.",
        listed: true,
        render: changelogPage,
      },
      { path: "/playground/rules", title: "Rules", description: null, listed: true, render: rules },
      {
        path: "/playground/theme",
        title: "Theme",
        description: null,
        listed: true,
        render: themePage,
      },
      {
        path: "/playground/tokens",
        title: "Tokens",
        description: null,
        listed: true,
        render: tokens,
      },
    ],
  },
  {
    title: "Components",
    pages: componentItems.flatMap((item) => [
      {
        path: `/playground/components/${item.name}`,
        title: item.title,
        description: item.description,
        listed: true,
        render: () => overview(item),
      },
      ...componentSections(item.name).map((name) => ({
        path: `/playground/components/${item.name}/${name}`,
        title: `${item.title} ${sectionLabel[name].toLowerCase()}`,
        description: null,
        listed: false,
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
      listed: true,
      render: () => lockupPage(lockup),
    })),
  },
  {
    title: "Experiments",
    pages: [
      {
        path: "/playground/experiments/popover-card",
        title: "Popover card",
        description: popoverCardDescription,
        listed: true,
        render: popoverCardPage,
      },
    ],
  },
]

function llmsIndex(): string {
  return document(
    `# ${siteName}`,
    ...markdownGroups.flatMap(({ title, pages }) => [
      `## ${title}`,
      list(
        pages
          .filter((page) => page.listed)
          .map(({ path, title, description }) => {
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
