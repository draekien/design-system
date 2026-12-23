import { GithubIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import { ButtonLink } from "@/components/button.tsx"
import { Mark } from "./mark.tsx"
import { SiteThemeStatus } from "./playground/site-theme.tsx"
import { RecordDemo } from "./record-demo.tsx"
import { siteName } from "./site.ts"
import { stateRules } from "./state-rules.ts"
import { StateSwap } from "./state-swap.tsx"

const repositoryUrl = "https://github.com/draekien/design-system"

export function Home({ state }: { state: FixtureState }) {
  return (
    <div className="mx-auto flex min-h-svh max-w-7xl flex-col px-5 sm:px-10 lg:px-16">
      <header className="flex min-h-20 flex-wrap items-center py-2">
        <a
          href="https://wpei.me"
          className="-m-2 inline-flex items-center gap-3 rounded-md p-2 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Mark className="h-5 w-auto text-primary" />
          <span className="sr-only">William Pei</span>
        </a>
        <Wordmark />
        <SiteThemeStatus className="ml-auto min-w-0 justify-end max-sm:data-message:basis-full" />
      </header>

      <main className="grid flex-1 items-start gap-page py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-16">
        <div className="max-w-xl">
          <h1 className="text-balance font-semibold text-[2.75rem] leading-[1.04] tracking-[-0.035em] [font-stretch:108%] sm:text-6xl">
            <span className="whitespace-nowrap">Rule-driven</span> UI for{" "}
            <span className="whitespace-nowrap">data-dense</span> interfaces.
          </h1>
          <p className="mt-6 text-pretty text-lg text-muted-foreground leading-relaxed">
            Show what matters, when it matters. Use the styled components, the headless hooks, or
            both. Built on Base UI, installed with shadcn.
          </p>
          <div className="mt-9 flex flex-wrap items-start gap-x-5 gap-y-4">
            <ButtonLink variant="hero" href={repositoryUrl} className="w-48">
              <HugeiconsIcon
                icon={GithubIcon}
                strokeWidth={1.75}
                data-icon="inline-start"
                aria-hidden="true"
              />
              Watch on GitHub
            </ButtonLink>
            <div className="flex flex-col items-end gap-3">
              <ButtonLink
                variant="outline"
                className="h-10 w-48 px-5 font-semibold font-stretch-semi-expanded"
                render={<Link to="/playground" />}
              >
                Open the playground
              </ButtonLink>
              <Link
                to="/playground/rules"
                className="rounded-sm font-medium text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-3"
              >
                Read the rules
              </Link>
            </div>
          </div>
        </div>

        <section aria-label="Live rule demo" className="min-w-0">
          <RecordDemo state={state} />
          <RuleCard state={state} />
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-6 text-muted-foreground text-xs">
        <p>A personal project by William Pei.</p>
        <p>Records on this page are sample data.</p>
      </footer>
    </div>
  )
}

function Wordmark() {
  return (
    <p className="ml-3 shrink-0 font-medium text-[0.9375rem] tracking-tight" translate="no">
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

function RuleCard({ state }: { state: FixtureState }) {
  const rule = stateRules[state]

  return (
    <article className="relative mt-5 rounded-xl border bg-card p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-8px_rgb(0_0_0/0.08)] sm:ml-[18%] sm:p-6">
      <p aria-live="polite" className="sr-only">
        {rule.label} state: {rule.title}
      </p>
      <StateSwap
        state={state}
        renderState={(option) => <RuleContent state={option} />}
        className="flex flex-col"
      />
    </article>
  )
}

function RuleContent({ state }: { state: FixtureState }) {
  const rule = stateRules[state]

  return (
    <>
      <h2 className="text-balance font-semibold text-base">{rule.title}</h2>
      <p className="mt-2 text-pretty text-muted-foreground text-sm leading-relaxed">{rule.body}</p>
    </>
  )
}
