import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { GettingStartedPage } from "../playground/getting-started-page.tsx"
import { markdownGroups, renderAgentFile } from "./index.ts"
import { markdownPages } from "./paths.ts"

const pages = markdownGroups.flatMap((group) => group.pages)

function plain(text: string): string {
  return text
    .replaceAll(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replaceAll("`", "")
    .replace(/^\$ /, "")
    .replaceAll(/\s+/g, " ")
}

describe("agent markdown", () => {
  it("prerenders every page the index links to", () => {
    expect([...markdownPages()].sort()).toEqual(pages.map((page) => page.path).sort())
  })

  it.each(pages)("renders $path", ({ path, render }) => {
    const markdown = render()

    expect(markdown).toMatch(/^# /)
    expect(markdown).not.toContain("[object Object]")
    expect(renderAgentFile("/llms.txt")).toContain(`${path}/index.md`)
  })

  it.each(pages.filter((page) => page.path.startsWith("/playground/lockups/")))(
    "carries every file $path imports",
    ({ render }) => {
      const markdown = render()
      const imported = Array.from(
        markdown.matchAll(/from "\.\.?\/(?:[^"]*\/)?([^"/]+?)(?:\.tsx?)?"/g),
        ([, name]) => name
      )

      for (const name of imported) {
        expect(markdown).toMatch(new RegExp(`### (\\S+/)?${name}\\.tsx?|${name}\\.tsx`))
      }
    }
  )

  it("answers only the paths it lists", () => {
    expect(renderAgentFile("/playground/rules")).toBeNull()
    expect(renderAgentFile("/playground/components/nothing/index.md")).toBeNull()
  })

  it("carries every paragraph and heading of the getting started page", async () => {
    const rootRoute = createRootRoute()
    const router = createRouter({
      routeTree: rootRoute.addChildren([
        createRoute({
          getParentRoute: () => rootRoute,
          path: "/playground/getting-started",
          component: GettingStartedPage,
        }),
      ]),
      history: createMemoryHistory({ initialEntries: ["/playground/getting-started"] }),
    })
    const { container } = render(<RouterProvider router={router} />)
    await screen.findByRole("heading", { level: 1 })
    const markdown = plain(renderAgentFile("/playground/getting-started/index.md") ?? "")

    for (const element of container.querySelectorAll("h1, h2, h3, p, pre, code")) {
      expect(markdown).toContain(plain(element.textContent))
    }
  })
})
