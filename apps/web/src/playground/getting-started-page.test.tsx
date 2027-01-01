import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import readme from "../../../../README.md?raw"
import { GettingStartedPage } from "./getting-started-page.tsx"
import {
  createAppCommand,
  createAppUiDirectoryCommand,
  initCommand,
  installCommand,
  skillInstallCommands,
  tokensItemName,
} from "./registry-items.ts"

async function renderPage() {
  const rootRoute = createRootRoute()
  const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/playground/getting-started",
    component: GettingStartedPage,
  })
  const linkedRoutes = [
    "/playground",
    "/playground/rules",
    "/playground/components/$component",
  ].map((path) => createRoute({ getParentRoute: () => rootRoute, path }))
  const router = createRouter({
    routeTree: rootRoute.addChildren([pageRoute, ...linkedRoutes]),
    history: createMemoryHistory({ initialEntries: ["/playground/getting-started"] }),
  })
  render(<RouterProvider router={router} />)
  return await screen.findByRole("heading", { level: 1, name: "Getting started" })
}

function step(name: string) {
  return screen.getByRole("region", { name })
}

describe("GettingStartedPage", () => {
  it("lists set up, the agent skill and components as numbered steps in that order", async () => {
    await renderPage()

    const steps = within(screen.getByRole("list", { name: "Steps" })).getAllByRole("heading", {
      level: 2,
    })
    expect(steps.map((heading) => heading.textContent)).toEqual([
      "Set up shadcn and tokens",
      "Install the agent skill",
      "Install components",
      "Show a pointer on buttons (optional)",
    ])
  })

  it("offers create-d9-app for a new project and shadcn init for an existing one, then tokens", async () => {
    await renderPage()

    const setUp = within(step("Set up shadcn and tokens"))
    expect(setUp.getByText(createAppCommand)).toBeTruthy()
    expect(setUp.getByText(createAppUiDirectoryCommand)).toBeTruthy()
    expect(setUp.getByText(initCommand)).toBeTruthy()
    expect(setUp.getByText(installCommand(tokensItemName))).toBeTruthy()
    expect(setUp.getByRole("link", { name: "create-d9-app docs" })).toHaveProperty(
      "href",
      "https://create-d9-app.wpei.me/docs/getting-started"
    )
  })

  it("offers the agent skill commands as alternatives that can be skipped", async () => {
    await renderPage()

    const skill = within(step("Install the agent skill"))
    expect(skill.getByText(/Run either command, or skip this step/)).toBeTruthy()
    for (const command of skillInstallCommands) {
      expect(skill.getByText(command)).toBeTruthy()
    }
  })

  it("keeps the agent skill install at the project root, not in packages/ui", async () => {
    await renderPage()

    expect(
      within(step("Set up shadcn and tokens")).getByText(/Run the shadcn commands below from/)
    ).toBeTruthy()
    expect(
      within(step("Install the agent skill")).getByText(/Run it from the project root/)
    ).toBeTruthy()
  })

  it("tells npm and bun users that create-d9-app needs pnpm", async () => {
    await renderPage()

    const intro = screen.getByText(/Set up shadcn in a React project/)
    expect(intro.textContent).toContain("components. create-d9-app needs pnpm.")
  })

  it("shows a component install command and links to the full item list", async () => {
    await renderPage()

    const components = within(step("Install components"))
    expect(components.getByText(installCommand("list"))).toBeTruthy()
    expect(components.getByRole("link", { name: "Overview" })).toHaveProperty(
      "pathname",
      "/playground"
    )
  })

  it("shows a hook install command for the behaviour a list comes without", async () => {
    await renderPage()

    const components = within(step("Install components"))
    expect(components.getByText(installCommand("use-list"))).toBeTruthy()
  })

  it("offers the css that shows a pointer on buttons, checkboxes and switches", async () => {
    await renderPage()

    const pointer = within(step("Show a pointer on buttons (optional)"))
    expect(pointer.getByRole("button", { name: "Copy code" })).toBeTruthy()
    expect(step("Show a pointer on buttons (optional)").textContent).toContain(
      '[role="switch"]:not([data-disabled])'
    )
  })

  it("ends with links to the rules and to the example component", async () => {
    await renderPage()

    expect(screen.getByRole("link", { name: "Rules" })).toHaveProperty(
      "pathname",
      "/playground/rules"
    )
    expect(screen.getByRole("link", { name: "List" })).toHaveProperty(
      "pathname",
      "/playground/components/list"
    )
  })

  it("shows the same tokens command as the README", () => {
    expect(readme).toContain(installCommand(tokensItemName))
  })
})
