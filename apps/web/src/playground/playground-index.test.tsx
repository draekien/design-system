import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { PlaygroundIndex } from "./playground-index.tsx"
import { componentItems, hookItems, type RegistryItem, registryItems } from "./registry-items.ts"

async function renderPage() {
  const rootRoute = createRootRoute()
  const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/playground",
    component: PlaygroundIndex,
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([pageRoute]),
    history: createMemoryHistory({ initialEntries: ["/playground"] }),
  })
  render(<RouterProvider router={router} />)
  return await screen.findByRole("region", { name: "Registry items" })
}

function linksIn(section: HTMLElement, group: string): Array<string> {
  return within(within(section).getByRole("region", { name: group }))
    .getAllByRole("link", { name: /^Open / })
    .map((link) => link.textContent)
}

function openLabels(items: ReadonlyArray<RegistryItem>): Array<string> {
  return items.map((item) => `Open ${item.title}`)
}

describe("PlaygroundIndex", () => {
  it("links to the rules, which the sidebar keeps inside a closed folder", async () => {
    await renderPage()

    expect(screen.getByRole("link", { name: "rules" }).getAttribute("href")).toBe(
      "/playground/rules"
    )
  })

  it("groups components and hooks apart from the theme and utilities", async () => {
    const section = await renderPage()

    expect(linksIn(section, "Components")).toEqual(openLabels(componentItems))
    expect(linksIn(section, "Hooks")).toEqual(openLabels(hookItems))
    expect(linksIn(section, "Theme and utilities")).toEqual(
      openLabels(
        registryItems.filter((item) => item.type !== "registry:ui" && item.type !== "registry:hook")
      )
    )
  })
})
