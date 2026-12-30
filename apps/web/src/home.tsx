import { Link } from "@tanstack/react-router"
import * as React from "react"
import { ButtonLink } from "@/components/button.tsx"
import { ComponentPicker } from "./component-picker.tsx"
import { HomeAgent } from "./home-agent.tsx"
import { HomeRules } from "./home-rules.tsx"
import { Mark } from "./mark.tsx"
import { InstallCommand } from "./playground/playground-controls.tsx"
import { installCommand, tokensItemName } from "./playground/registry-items.ts"
import { SiteThemeStatus } from "./playground/site-theme.tsx"
import { installSectionId, repositoryUrl, siteName } from "./site.ts"

const HomeTheme = React.lazy(async () => ({
  default: (await import("./home-theme.tsx")).HomeTheme,
}))

const navLink = "border-transparent text-sm"

export function Home(): React.ReactElement {
  const installTitleId = React.useId()
  const [component, setComponent] = React.useState("table")
  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex min-h-20 w-full max-w-7xl flex-wrap items-center px-5 py-2 sm:px-10 lg:px-16">
        <a
          href="https://wpei.me"
          className="-m-2 inline-flex items-center gap-3 rounded-md p-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Mark className="h-5 w-auto text-primary" />
          <span className="sr-only">William Pei</span>
        </a>
        <Wordmark />
        <nav aria-label="Site" className="ml-auto flex gap-section">
          <ButtonLink variant="inline" className={navLink} render={<Link to="/playground/rules" />}>
            Rules
          </ButtonLink>
          <ButtonLink variant="inline" className={navLink} href={repositoryUrl}>
            GitHub
          </ButtonLink>
        </nav>
        <SiteThemeStatus className="min-w-0 justify-end pl-section empty:pl-0 data-message:basis-full" />
      </header>
      <a
        href={`#${installSectionId}`}
        className="focus-ring sr-only self-start rounded-sm focus:not-sr-only"
      >
        Skip to install
      </a>

      <main>
        <HomeRules />
        <React.Suspense fallback={<div className="min-h-svh bg-primary" />}>
          <HomeTheme />
        </React.Suspense>
        <HomeAgent />
        <section
          id={installSectionId}
          aria-labelledby={installTitleId}
          className="mx-auto flex w-full max-w-3xl flex-col items-center gap-section px-5 pt-page pb-24"
        >
          <h2
            id={installTitleId}
            className="text-balance text-center font-semibold text-4xl tracking-tight"
          >
            Install with shadcn
          </h2>
          <InstallCommand command={installCommand(tokensItemName)} className="w-full" />
          <InstallCommand command={installCommand(component)} className="w-full">
            {installCommand("")}
            <ComponentPicker value={component} onValueChange={setComponent} />
          </InstallCommand>
          <ButtonLink variant="outline" href={repositoryUrl}>
            Star on GitHub
          </ButtonLink>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-5 pt-page pb-24 text-muted-foreground text-xs sm:px-10 lg:px-16">
        <p>A personal project by William Pei.</p>
        <p>Records on this page are sample data.</p>
      </footer>
    </div>
  )
}

function Wordmark() {
  return (
    <p className="ml-3 shrink-0 font-medium text-sm tracking-tight" translate="no">
      <span aria-hidden="true" className="text-muted-foreground">
        {"{{"}
      </span>
      {siteName}
      <span aria-hidden="true" className="text-muted-foreground">
        {"}}"}
      </span>
    </p>
  )
}
