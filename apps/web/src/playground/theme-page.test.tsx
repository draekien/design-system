import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { ThemePage } from "./theme-page.tsx"
import {
  defaultPlaygroundTheme,
  parsePlaygroundTheme,
  savePlaygroundTheme,
  themeStorageKey,
} from "./theme-store.ts"

afterEach(() => {
  vi.restoreAllMocks()
  window.localStorage.clear()
})

function renderPage() {
  const rootRoute = createRootRoute()
  const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/playground/theme",
    component: ThemePage,
  })
  render(
    <RouterProvider
      router={createRouter({
        routeTree: rootRoute.addChildren([pageRoute]),
        history: createMemoryHistory({ initialEntries: ["/playground/theme"] }),
      })}
    />
  )
}

async function resetNord() {
  savePlaygroundTheme({ ...defaultPlaygroundTheme, accent: { kind: "preset", name: "nord" } })
  renderPage()
  const editor = await screen.findByRole<HTMLTextAreaElement>("textbox", { name: /CSS/i })
  await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))
  return editor
}

function storedTheme() {
  return parsePlaygroundTheme(window.localStorage.getItem(themeStorageKey))
}

describe("ThemePage", () => {
  it("restores the reset theme and the unapplied CSS from Undo", async () => {
    savePlaygroundTheme({
      ...defaultPlaygroundTheme,
      accent: { kind: "preset", name: "nord" },
    })
    renderPage()
    const editor = await screen.findByRole<HTMLTextAreaElement>("textbox", { name: /CSS/i })
    await userEvent.type(editor, "/* draft */")
    const draft = editor.value

    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))
    expect(editor.value).not.toBe(draft)
    await userEvent.click(screen.getByRole("button", { name: "Undo" }))

    expect(screen.getByText("Theme restored.")).toBeTruthy()
    expect(editor.value).toBe(draft)
    expect(storedTheme().accent).toEqual({ kind: "preset", name: "nord" })
    expect(document.activeElement?.textContent).toBe("Theme restored.")
  })

  it("drops Undo once the CSS is edited, so Undo cannot overwrite the edit", async () => {
    const editor = await resetNord()

    await userEvent.type(editor, "/* newer */")

    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
    expect(screen.queryByText("Theme reset, light mode kept.")).toBeNull()
  })

  it("keeps Undo when only the light or dark mode changes", async () => {
    await resetNord()

    await userEvent.click(screen.getByRole("button", { name: "Dark" }))

    expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy()
    expect(screen.getByText("Theme reset, light mode kept.")).toBeTruthy()
  })

  it("keeps Undo and says so when the browser blocks the restore", async () => {
    await resetNord()
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError")
    })

    await userEvent.click(screen.getByRole("button", { name: "Undo" }))

    expect(screen.getByText("Not restored: this browser blocks storage.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy()
  })

  it("drops a restored message once the theme is changed elsewhere", async () => {
    await resetNord()
    await userEvent.click(screen.getByRole("button", { name: "Undo" }))

    act(() => {
      savePlaygroundTheme(defaultPlaygroundTheme)
    })

    expect(screen.queryByText("Theme restored.")).toBeNull()
  })
})
