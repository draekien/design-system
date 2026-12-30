import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Home } from "./home.tsx"
import { themeOverrideCss } from "./playground/theme-css.ts"
import { parsePlaygroundTheme, themeStorageKey } from "./playground/theme-store.ts"

function renderHome() {
  const rootRoute = createRootRoute()
  const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: Home })
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  })
  render(<RouterProvider router={router} />)
}

describe("Home", () => {
  afterEach(() => window.localStorage.clear())

  it("copies a prompt that points an agent at llms.txt", async () => {
    const user = userEvent.setup()
    renderHome()

    await user.click(await screen.findByRole("button", { name: "Copy prompt" }))

    expect(await navigator.clipboard.readText()).toContain(`${window.location.origin}/llms.txt`)
    expect(screen.getByRole("button", { name: "Copied" })).toBeDefined()
  })

  it("shows the prompt to select when the browser blocks the copy", async () => {
    const user = userEvent.setup()
    renderHome()
    const button = await screen.findByRole("button", { name: "Copy prompt" })
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(new Error("blocked"))

    await user.click(button)

    expect(screen.getByText(/llms\.txt, an index of this design system/)).toBeDefined()
  })

  it("copies the command for the component the visitor picks", async () => {
    const user = userEvent.setup()
    renderHome()

    await user.click(await screen.findByRole("button", { name: "Choose a component, now table" }))
    await user.click(await screen.findByRole("menuitemradio", { name: "list" }))
    const install = within(screen.getByRole("region", { name: "Install with shadcn" }))
    const copy = install.getAllByRole("button", { name: "Copy" }).at(-1)
    if (copy === undefined) {
      throw new Error("No command to copy.")
    }
    await user.click(copy)

    expect(await navigator.clipboard.readText()).toBe(
      "pnpm dlx shadcn@latest add draekien/design-system/list"
    )
  })

  it("links the repository at the end of the page", async () => {
    renderHome()

    expect(
      await screen.findByRole("link", { name: "Star on GitHub" }, { timeout: 10_000 })
    ).toHaveProperty("href", "https://github.com/draekien/design-system")
  })

  it("ends the rules on a list with a record already previewed", async () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {})
    const user = userEvent.setup()
    renderHome()
    const stage = within(await screen.findByRole("region", { name: "Rules in action" }))

    await user.click(stage.getByRole("button", { name: /Preview a record without leaving/ }))

    expect(
      within(await screen.findByLabelText("Peek")).getByText(/Confirms who holds admin roles/)
    ).toBeDefined()
  })

  it("changes a radius the saved theme sets for dark mode", async () => {
    window.localStorage.setItem(
      themeStorageKey,
      JSON.stringify({ mode: "dark", css: ".dark {\n  --radius: 1rem;\n}" })
    )
    renderHome()
    const slider = await screen.findByRole("slider", { name: "Radius" }, { timeout: 10_000 })
    await waitFor(() => expect(slider.getAttribute("aria-valuetext")).toBe("16 pixels"))

    fireEvent.change(slider, { target: { value: "0" } })

    const { css } = parsePlaygroundTheme(window.localStorage.getItem(themeStorageKey))
    expect(css).not.toContain("--radius: 1rem")
  })

  it("saves the seed colour and radius the visitor picks", async () => {
    const user = userEvent.setup()
    renderHome()
    const seeds = within(
      await screen.findByRole("group", { name: "Seed colour" }, { timeout: 10_000 })
    )
    const preset = seeds.getAllByRole("button").at(-1)
    if (preset === undefined) {
      throw new Error("No preset to pick.")
    }

    await user.click(preset)
    fireEvent.change(screen.getByRole("slider", { name: "Radius" }), { target: { value: "0" } })

    const saved = parsePlaygroundTheme(window.localStorage.getItem(themeStorageKey))
    expect(saved.accent).toEqual({ kind: "preset", name: preset.textContent })
    expect(saved.css).toContain("--radius: 0rem")
    expect(themeOverrideCss(saved.css)).toContain(":root:root { --radius: 0rem; }")

    fireEvent.change(screen.getByRole("slider", { name: "Radius" }), { target: { value: "10" } })

    expect(parsePlaygroundTheme(window.localStorage.getItem(themeStorageKey)).css).toBe("")
  })
})
