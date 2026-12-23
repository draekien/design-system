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
import { SiteTheme, SiteThemeStatus } from "./site-theme.tsx"
import {
  applyTheme,
  defaultPlaygroundTheme,
  type PlaygroundTheme,
  parsePlaygroundTheme,
  savePlaygroundTheme,
  themeModeScript,
  themeOverrideStorageKey,
  themeOverrideStyleId,
  themeStorageKey,
  usePlaygroundTheme,
} from "./theme-store.ts"

const theme = (overrides: Partial<PlaygroundTheme>): PlaygroundTheme => ({
  ...defaultPlaygroundTheme,
  ...overrides,
})

const root = document.documentElement

function rootTheme() {
  return {
    dark: root.classList.contains("dark"),
    theme: root.getAttribute("data-theme"),
    mood: root.getAttribute("data-mood"),
    harmony: root.getAttribute("data-harmony"),
    seed: root.style.getPropertyValue("--seed"),
  }
}

function runHeadScript() {
  // biome-ignore lint/nursery/noImpliedEval: themeModeScript is the inline head script's source text, so the test runs it as the browser does
  new Function(themeModeScript)()
}

function nextFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    let left = count
    const tick = () => {
      left -= 1
      if (left === 0) {
        resolve()
      } else {
        window.requestAnimationFrame(tick)
      }
    }
    window.requestAnimationFrame(tick)
  })
}

function transitionsPaused(): boolean {
  return root.hasAttribute("data-theme-switching")
}

function overrideStyle(): string | null {
  return document.getElementById(themeOverrideStyleId)?.textContent ?? null
}

afterEach(() => {
  vi.restoreAllMocks()
  document.getElementById(themeOverrideStyleId)?.remove()
  window.localStorage.clear()
  applyTheme(root, defaultPlaygroundTheme)
})

describe("SiteTheme", () => {
  it("themes the whole page with the stored preset, mood and harmony", () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" }, mood: "vivid" }))

    render(<SiteTheme />)

    expect(rootTheme()).toEqual({
      dark: false,
      theme: "nord",
      mood: "vivid",
      harmony: null,
      seed: "",
    })
  })

  it("follows a theme saved after the page loaded", () => {
    render(<SiteTheme />)

    act(() => {
      savePlaygroundTheme(
        theme({
          mode: "dark",
          accent: { kind: "custom", seed: "#0f766e" },
          harmony: "analogous-next",
        })
      )
    })

    expect(rootTheme()).toEqual({
      dark: true,
      theme: "custom",
      mood: null,
      harmony: "analogous-next",
      seed: "#0f766e",
    })
  })

  it("switches colours without running every element's colour transition", async () => {
    render(<SiteTheme />)
    await nextFrames(2)

    act(() => {
      savePlaygroundTheme(theme({ accent: { kind: "preset", name: "ocean" } }))
    })

    expect(transitionsPaused()).toBe(true)
    await nextFrames(2)
    expect(transitionsPaused()).toBe(false)
  })

  it("draws pasted token values on the page and keeps them for the next first paint", () => {
    savePlaygroundTheme(theme({ css: ":root { --primary: red; } aside { display: none; }" }))

    render(<SiteTheme />)

    expect(overrideStyle()).toBe(":root:not(.dark) { --primary: red; }")
    expect(window.localStorage.getItem(themeOverrideStorageKey)).toBe(
      ":root:not(.dark) { --primary: red; }"
    )
  })

  it("drops a mood that the newly saved theme no longer has", () => {
    savePlaygroundTheme(theme({ mood: "tinted" }))
    render(<SiteTheme />)

    act(() => {
      savePlaygroundTheme(theme({ accent: { kind: "preset", name: "ocean" } }))
    })

    expect(rootTheme()).toMatchObject({ theme: "ocean", mood: null })
  })
})

describe("themeModeScript", () => {
  const stored = [
    theme({ accent: { kind: "preset", name: "rose" }, mood: "tinted" }),
    theme({
      mode: "dark",
      accent: { kind: "custom", seed: "#123456" },
      harmony: "analogous-previous",
    }),
    defaultPlaygroundTheme,
  ]

  it.each(stored)("themes the page before first paint as SiteTheme does after it: %o", (saved) => {
    window.localStorage.setItem(themeStorageKey, JSON.stringify(saved))

    runHeadScript()
    const beforePaint = rootTheme()
    applyTheme(root, parsePlaygroundTheme(JSON.stringify(saved)))

    expect(beforePaint).toEqual(rootTheme())
  })

  it("draws the stored token values before first paint", () => {
    window.localStorage.setItem(themeOverrideStorageKey, ":root:not(.dark) { --primary: red; }")

    runHeadScript()

    expect(overrideStyle()).toBe(":root:not(.dark) { --primary: red; }")
  })

  it("draws the site theme when nothing is stored", () => {
    applyTheme(root, theme({ accent: { kind: "preset", name: "nord" }, mood: "vivid" }))

    runHeadScript()

    expect(rootTheme()).toMatchObject({ dark: false, theme: "ember", mood: null, harmony: null })
  })
})

function StoredMode() {
  return <output aria-label="Stored mode">{usePlaygroundTheme().mode}</output>
}

function usesStoredAccent() {
  const accent = parsePlaygroundTheme(window.localStorage.getItem(themeStorageKey)).accent
  return accent.kind === "preset" ? accent.name : accent.seed
}

async function renderStatus() {
  const rootRoute = createRootRoute()
  const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/playground/tokens",
    component: () => (
      <>
        <SiteThemeStatus />
        <StoredMode />
      </>
    ),
  })
  const themeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/playground/theme" })
  const router = createRouter({
    routeTree: rootRoute.addChildren([pageRoute, themeRoute]),
    history: createMemoryHistory({ initialEntries: ["/playground/tokens"] }),
  })
  render(<RouterProvider router={router} />)
  return await screen.findByLabelText("Stored mode")
}

describe("SiteThemeStatus", () => {
  it("keeps the reset message and Undo after focus moves elsewhere", async () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" } }))
    await renderStatus()
    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))

    await userEvent.click(document.body)

    expect(screen.getByText("Theme reset, light mode kept.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy()
  })

  it("drops the restored message once another theme is chosen", async () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" } }))
    await renderStatus()
    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))
    await userEvent.click(screen.getByRole("button", { name: "Undo" }))

    act(() => {
      savePlaygroundTheme(theme({ mood: "tinted" }))
    })

    expect(screen.queryByText("Theme restored.")).toBeNull()
  })

  it("forgets a reset once another theme is chosen", async () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" } }))
    await renderStatus()
    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))

    act(() => {
      savePlaygroundTheme(theme({ mood: "tinted" }))
    })
    act(() => {
      savePlaygroundTheme(theme({}))
    })

    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull()
  })

  it("says the theme was not reset when the browser blocks storage", async () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" } }))
    await renderStatus()
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError")
    })

    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))

    expect(screen.getByText("Not reset: this browser blocks storage.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reset theme" })).toBeTruthy()
  })

  it("shows nothing while the site uses the default theme", async () => {
    await renderStatus()

    expect(screen.queryByRole("button", { name: "Reset theme" })).toBeNull()
  })

  it("resets the colours to the default, keeps dark mode and says so where focus lands", async () => {
    savePlaygroundTheme(theme({ mode: "dark", accent: { kind: "preset", name: "nord" } }))
    const storedMode = await renderStatus()

    expect(screen.getByRole("link", { name: "Edit theme" }).getAttribute("href")).toBe(
      "/playground/theme"
    )
    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))

    expect(screen.queryByRole("button", { name: "Reset theme" })).toBeNull()
    expect(storedMode.textContent).toBe("dark")
    const message = screen.getByText("Theme reset, dark mode kept.")
    expect(screen.getAllByRole("status")).toContain(message)
    expect(document.activeElement).toBe(message)
  })

  it("restores the reset theme from Undo, keeping the message while Undo has focus", async () => {
    savePlaygroundTheme(theme({ accent: { kind: "preset", name: "nord" } }))
    await renderStatus()
    await userEvent.click(screen.getByRole("button", { name: "Reset theme" }))

    await userEvent.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Undo" }))
    const status = screen.getByText("Theme reset, light mode kept.")

    await userEvent.keyboard("{Enter}")

    expect(status.textContent).toBe("Theme restored.")
    expect(usesStoredAccent()).toBe("nord")
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Reset theme" }))
  })
})
