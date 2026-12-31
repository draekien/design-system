import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { CodeBlock } from "./code-block.tsx"
import { ColorSwatch } from "./color-token.tsx"
import { ItemChanges } from "./item-record.tsx"
import { NoteText } from "./note-text.tsx"
import { scales, seedCss, seedDescription, seedMarkup } from "./page-prose.ts"
import { PageTitle } from "./page-title.tsx"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import { textLink } from "./playground-styles.ts"
import {
  installCommand,
  requireRegistryItem,
  tokensItemName,
  tokensPageChangesId,
  usageText,
} from "./registry-items.ts"
import { SeedPalette } from "./seed-controls.tsx"
import { isColorValue, themeModes, themeValues } from "./theme-css.ts"
import { presetNames, usePlaygroundTheme } from "./theme-store.ts"

const tokensItem = requireRegistryItem(tokensItemName)

const presetsItem = requireRegistryItem("theme-presets")

const codeText = /(?<![\w-])(--[a-z][\w-]*|data-[a-z]+(="[\w-]+")?)|"[\w-]+"/g

export function TokensPage(): React.ReactElement {
  const theme = usePlaygroundTheme()
  const values = themeValues(theme.css)

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-8 sm:px-8 lg:py-10">
      <header>
        <PageTitle>{tokensItem.title}</PageTitle>
        <div className="mt-2 flex max-w-lg flex-col gap-related text-pretty text-muted-foreground leading-relaxed [&_code]:whitespace-nowrap">
          <p>{tokensItem.description}</p>
          {usageText(tokensItem.docs)
            .split(/(?<=\.) (?=[A-Z])/)
            .map((sentence) => (
              <p key={sentence}>
                <NoteText text={sentence.replace(codeText, "`$&`")} />
              </p>
            ))}
        </div>
        <InstallCommand command={installCommand(tokensItemName)} className="mt-5 max-w-lg" />
      </header>

      <PageSection
        title="Values"
        description={
          <>
            {theme.css === ""
              ? "The default theme, which the item installs. "
              : "The default theme with your overrides. "}
            <Link to="/playground/theme" className={textLink}>
              Change it in the theme settings
            </Link>
          </>
        }
      >
        <table className="w-full table-fixed border-separate border-spacing-0 rounded-xl border bg-card text-sm">
          <thead>
            <tr className="text-left text-muted-foreground text-xs">
              <th scope="col" className="w-[34%] border-b px-3 py-2 font-medium">
                Token
              </th>
              {themeModes.map(({ mode, label }) => (
                <th key={mode} scope="col" className="border-b px-3 py-2 font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...values.dark.keys()].map((name) => (
              <tr key={name}>
                <th
                  scope="row"
                  className="truncate px-3 py-1.5 text-left font-mono font-normal text-xs"
                >
                  {name.slice(2)}
                </th>
                {themeModes.map(({ mode }) => (
                  <td key={mode} className="px-3 py-1.5">
                    <TokenValue value={values[mode].get(name)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </PageSection>

      <PageSection title="Theme from a seed" description={seedDescription}>
        <CodeBlock code={seedCss} fileName="app.css" className="rounded-xl border" />
        <CodeBlock code={seedMarkup} fileName="layout.tsx" className="rounded-xl border" />
      </PageSection>

      <PageSection title={presetsItem.title} description={presetsItem.description}>
        <InstallCommand command={installCommand(presetsItem.name)} />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
          {presetNames.map((name) => (
            <li key={name} className="flex items-center gap-2 text-sm">
              <SeedPalette theme={name} square="size-4" />
              <code className="font-mono text-xs">{name}</code>
            </li>
          ))}
        </ul>
        <div id={tokensPageChangesId.presets} className="mt-section flex flex-col gap-related">
          <h3 className="font-medium text-sm">Changes</h3>
          <ItemChanges changelog={presetsItem.changelog} />
        </div>
      </PageSection>

      <PageSection title="Scales">
        <table className="w-full table-fixed border-separate border-spacing-0 rounded-xl border bg-card text-sm">
          <thead>
            <tr className="text-left text-muted-foreground text-xs">
              <th scope="col" className="w-[34%] border-b px-3 py-2 font-medium">
                Token
              </th>
              <th scope="col" className="border-b px-3 py-2 font-medium">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {scales.map(([name, value]) => (
              <tr key={name}>
                <th
                  scope="row"
                  className="truncate px-3 py-1.5 text-left font-mono font-normal text-xs"
                >
                  {name}
                </th>
                <td className="px-3 py-1.5">
                  <TokenValue value={value} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </PageSection>

      <PageSection id={tokensPageChangesId.tokens} title="Changes">
        <ItemChanges changelog={tokensItem.changelog} />
      </PageSection>
    </div>
  )
}

function TokenValue({ value }: { value: string | undefined }) {
  if (value === undefined) {
    return <span className="text-muted-foreground text-xs">Not set</span>
  }
  return (
    <span className="flex min-w-0 items-center gap-2">
      {isColorValue(value) && <ColorSwatch value={value} className="size-5 rounded-[0.3rem]" />}
      <span className="truncate font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
        {value}
      </span>
    </span>
  )
}
