import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { InstallCommand, PageSection } from "./playground-controls.tsx"
import { inlineCode, textLink } from "./playground-styles.ts"
import {
  createAppCommand,
  createAppUiDirectoryCommand,
  initCommand,
  installCommand,
  skillInstallCommands,
  tokensItemName,
} from "./registry-items.ts"

const createAppDocsUrl = "https://create-d9-app.wpei.me/docs/getting-started"

const githubRegistryDocsUrl = "https://ui.shadcn.com/docs/registry/github"

const exampleItemName = "list"

const exampleHookName = "use-list"

const note = "max-w-prose text-pretty text-muted-foreground text-sm leading-relaxed"

const mono = cn(inlineCode, "whitespace-nowrap")

export function GettingStartedPage(): React.ReactElement {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-page px-5 py-8 sm:px-8 lg:py-10">
      <header className="max-w-2xl">
        <h1 className="font-semibold text-3xl tracking-[-0.03em] [font-stretch:108%]">
          Getting started
        </h1>
        <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
          Set up shadcn in a React project, then install the agent skill and the components.{" "}
          <code className={mono}>create-d9-app</code> needs pnpm. For the other commands with npm or
          bun, replace <code className={mono}>pnpm dlx</code> with <code className={mono}>npx</code>{" "}
          or <code className={mono}>bunx</code>.
        </p>
      </header>

      <ol
        aria-label="Steps"
        className="flex list-decimal flex-col gap-page ps-6 marker:font-semibold marker:text-lg marker:text-muted-foreground"
      >
        <li className="ps-1">
          <PageSection title="Set up shadcn and tokens">
            <div className="flex flex-col gap-section">
              <Substep title="New project">
                <InstallCommand command={createAppCommand} />
                <InstallCommand command={createAppUiDirectoryCommand} />
                <p className={note}>
                  A Turborepo monorepo with TanStack Start, Tailwind 4 and shadcn on Base UI. Run
                  the shadcn commands below from <code className={mono}>packages/ui</code>. See the{" "}
                  <a href={createAppDocsUrl} className={cn(textLink, "whitespace-nowrap")}>
                    create-d9-app docs
                  </a>
                  .
                </p>
              </Substep>
              <Substep title="Or an existing React project">
                <InstallCommand command={initCommand} />
                <p className={note}>
                  Adds <code className={mono}>components.json</code> and the{" "}
                  <code className={mono}>cn</code> utility.
                </p>
              </Substep>
              <Substep title="Either way, install tokens">
                <InstallCommand command={installCommand(tokensItemName)} />
                <p className={note}>
                  The registry needs no entry in components.json. Install tokens before any
                  component: a component adds only the variables you are missing, so without this
                  step your current colours and font stay. Your CSS file now imports{" "}
                  <code className={mono}>@fontsource-variable/mona-sans</code>.
                </p>
              </Substep>
            </div>
          </PageSection>
        </li>

        <li className="ps-1">
          <PageSection title="Install the agent skill">
            <p className={note}>
              The skill teaches your coding agent the rules these components assume. Run either
              command, or skip this step if you do not use a coding agent. Run it from the project
              root, where your agent starts.
            </p>
            <div className="flex flex-col gap-related">
              {skillInstallCommands.map((command) => (
                <InstallCommand key={command} command={command} />
              ))}
            </div>
            <p className={note}>
              Add <code className={mono}>--global</code> to skills add, or{" "}
              <code className={mono}>--scope user</code> to gh skill install, to install it for
              every project.
            </p>
          </PageSection>
        </li>

        <li className="ps-1">
          <PageSection title="Install components">
            <InstallCommand command={installCommand(exampleItemName)} />
            <p className={note}>
              Replace <code className={mono}>{exampleItemName}</code> with any item on the{" "}
              <Link to="/playground" className={textLink}>
                Overview
              </Link>
              . Each component installs into your components folder. Add{" "}
              <code className={mono}>#&lt;tag&gt;</code> to install from a release. If a command
              fails, see{" "}
              <a href={githubRegistryDocsUrl} className={textLink}>
                shadcn's GitHub registry docs
              </a>
              .
            </p>
            <p className={note}>
              <code className={mono}>list</code> and <code className={mono}>table</code> come
              without selection, peek, sorting or keyboard control. Install the hooks that add them,
              such as <code className={mono}>{exampleHookName}</code> for a list.
            </p>
            <InstallCommand command={installCommand(exampleHookName)} />
          </PageSection>
        </li>
      </ol>

      <p className={note}>
        Next, read the{" "}
        <Link to="/playground/rules" className={textLink}>
          Rules
        </Link>{" "}
        these components follow, or open{" "}
        <Link
          to="/playground/components/$component"
          params={{ component: exampleItemName }}
          className={textLink}
        >
          List
        </Link>
        .
      </p>
    </div>
  )
}

function Substep({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex min-w-0 flex-col gap-related">
      <h3 className="font-medium text-sm">{title}</h3>
      {children}
    </div>
  )
}
