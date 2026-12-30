import { popoverCardRules } from "../experiments/popover-card-rules.ts"
import { popoverCardDescription, popoverCardStory } from "../experiments/popover-card-story.ts"
import { lockups, recordListLockup } from "../lockups/lockups.ts"
import {
  featuredData,
  featuredStates,
  overviewIntro,
  registryIntro,
} from "../playground/playground-content.ts"
import { installCommand, registryItems } from "../playground/registry-items.ts"
import { siteThemeCss } from "../playground/theme-css.ts"
import { document, fence, list } from "./format.ts"
import { itemHref, markdownHref } from "./links.ts"
import { sentence } from "./segments.ts"
import { rulesSection, storySection } from "./story.ts"

export function overviewPage(): string {
  return document(
    "# Playground",
    sentence(overviewIntro),
    "## Lockups",
    `### [${recordListLockup.title}](${markdownHref(recordListLockup.page)})`,
    recordListLockup.description,
    list([
      `Built from: ${recordListLockup.components.map((item) => item.name).join(", ")}`,
      `States: ${featuredStates}`,
      `Data: ${featuredData}`,
    ]),
    list(
      lockups
        .filter((lockup) => lockup !== recordListLockup)
        .map((lockup) => `[${lockup.title}](${markdownHref(lockup.page)})`)
    ),
    `[Set the theme](${markdownHref("/playground/theme")})`,
    "## Registry items",
    sentence(registryIntro),
    list(
      registryItems.map(
        (item) =>
          `[${item.title}](${itemHref(item.name)}): ${item.description} \`${installCommand(item.name)}\``
      )
    )
  )
}

export function themePage(): string {
  return document(
    "# Theme",
    "The theme page sets a seed colour, a mood, a hover tint and any colour token for this site, stored in the reader's browser.",
    `Default values of every token: [Tokens](${markdownHref("/playground/tokens")}).`,
    "The default theme's CSS variables:",
    "## CSS variables",
    fence("css", siteThemeCss)
  )
}

export function popoverCardPage(): string {
  return document(
    "# Popover card",
    popoverCardDescription,
    storySection(popoverCardStory),
    rulesSection(popoverCardRules, popoverCardStory)
  )
}
