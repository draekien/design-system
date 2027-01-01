import {
  createAppCommand,
  createAppUiDirectoryCommand,
  initCommand,
  installCommand,
  skillInstallCommands,
  tokensItemName,
} from "./registry-items.ts"

export type Segment =
  | string
  | { kind: "external"; label: string; href: string; nowrap: boolean }
  | {
      kind: "page"
      label: string
      to: "/playground" | "/playground/getting-started" | "/playground/rules" | "/playground/tokens"
    }
  | { kind: "component"; label: string; name: string }

export type Block =
  | { kind: "commands"; commands: ReadonlyArray<string> }
  | { kind: "note"; text: ReadonlyArray<Segment> }
  | { kind: "code"; code: string; fileName: string }

export type Step = {
  title: string
  blocks: ReadonlyArray<Block>
  substeps: ReadonlyArray<{ title: string; blocks: ReadonlyArray<Block> }>
}

const pointerCursorCss = `@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled),
  [role="checkbox"]:not([data-disabled]),
  [role="switch"]:not([data-disabled]) {
    cursor: pointer;
  }
}`

const exampleItemName = "list"

const exampleHookName = "use-list"

function commands(...values: ReadonlyArray<string>): Block {
  return { kind: "commands", commands: values }
}

function note(...text: ReadonlyArray<Segment>): Block {
  return { kind: "note", text }
}

export const intro: ReadonlyArray<Segment> = [
  "Set up shadcn in a React project, then install the agent skill and the components. `create-d9-app` needs pnpm. For the other commands with npm or bun, replace `pnpm dlx` with `npx` or `bunx`.",
]

export const steps: ReadonlyArray<Step> = [
  {
    title: "Set up shadcn and tokens",
    blocks: [],
    substeps: [
      {
        title: "New project",
        blocks: [
          commands(createAppCommand),
          commands(createAppUiDirectoryCommand),
          note(
            "A Turborepo monorepo with TanStack Start, Tailwind 4 and shadcn on Base UI. Run the shadcn commands below from `packages/ui`. See the ",
            {
              kind: "external",
              label: "create-d9-app docs",
              href: "https://create-d9-app.wpei.me/docs/getting-started",
              nowrap: true,
            },
            "."
          ),
        ],
      },
      {
        title: "Or an existing React project",
        blocks: [commands(initCommand), note("Adds `components.json` and the `cn` utility.")],
      },
      {
        title: "Either way, install tokens",
        blocks: [
          commands(installCommand(tokensItemName)),
          note(
            "The registry needs no entry in components.json. Install tokens before any component: a component adds only the variables you are missing, so without this step your current colours and font stay. Your CSS file now imports `@fontsource-variable/mona-sans`."
          ),
        ],
      },
    ],
  },
  {
    title: "Install the agent skill",
    substeps: [],
    blocks: [
      note(
        "The skill teaches your coding agent the rules these components assume. Run either command, or skip this step if you do not use a coding agent. Run it from the project root, where your agent starts."
      ),
      commands(...skillInstallCommands),
      note(
        "Add `--global` to skills add, or `--scope user` to gh skill install, to install it for every project."
      ),
    ],
  },
  {
    title: "Install components",
    substeps: [],
    blocks: [
      commands(installCommand(exampleItemName)),
      note(
        `Replace \`${exampleItemName}\` with any item on the `,
        { kind: "page", label: "Overview", to: "/playground" },
        ". Each component installs into your components folder. Add `#<tag>` to install from a release. If a command fails, see ",
        {
          kind: "external",
          label: "shadcn's GitHub registry docs",
          href: "https://ui.shadcn.com/docs/registry/github",
          nowrap: false,
        },
        "."
      ),
      note(
        `\`list\` and \`table\` come without selection, peek, sorting or keyboard control. Install the hooks that add them, such as \`${exampleHookName}\` for a list.`
      ),
      commands(installCommand(exampleHookName)),
    ],
  },
  {
    title: "Show a pointer on buttons (optional)",
    substeps: [],
    blocks: [
      note(
        "Buttons, tabs, checkboxes and switches keep the default cursor. To show a pointer, add this to your global CSS."
      ),
      { kind: "code", code: pointerCursorCss, fileName: "globals.css" },
    ],
  },
]

export const outro: ReadonlyArray<Segment> = [
  "Next, read the ",
  { kind: "page", label: "Rules", to: "/playground/rules" },
  " these components follow, or open ",
  { kind: "component", label: "List", name: exampleItemName },
  ".",
]
