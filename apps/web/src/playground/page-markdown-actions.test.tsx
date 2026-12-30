import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { PageTitle } from "./page-title.tsx"

async function renderTitle(path: string) {
  const rootRoute = createRootRoute()
  const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/playground/rules",
    component: () => <PageTitle>Rules</PageTitle>,
  })
  const router = createRouter({
    routeTree: rootRoute.addChildren([pageRoute]),
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  return await screen.findByRole("button", { name: "Copy Markdown" })
}

function stubClipboard() {
  const written: Array<Blob> = []
  vi.stubGlobal(
    "ClipboardItem",
    class {
      readonly data: Record<string, Promise<Blob>>
      constructor(data: Record<string, Promise<Blob>>) {
        this.data = data
      }
    }
  )
  const write = async (items: ReadonlyArray<{ data: Record<string, Promise<Blob>> }>) => {
    for (const item of items) {
      const blob = await item.data["text/plain"]
      if (blob !== undefined) {
        written.push(blob)
      }
    }
  }
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { write } })
  return written
}

function stubFetch(body: string, status = 200) {
  const fetchFile = vi.fn(async () => new Response(body, { status }))
  vi.stubGlobal("fetch", fetchFile)
  return fetchFile
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe("page Markdown actions", () => {
  it("links to the Markdown file from the menu", async () => {
    const user = userEvent.setup()
    await renderTitle("/playground/rules")

    await user.click(screen.getByRole("button", { name: "More Markdown actions" }))

    const link = await screen.findByRole("menuitem", { name: "View Markdown" })
    expect(link.getAttribute("href")).toBe("/playground/rules/index.md")
  })

  it("copies the page's Markdown file as plain text", async () => {
    const user = userEvent.setup()
    const written = stubClipboard()
    const fetchFile = vi.fn(
      async () => new Response("# Rules", { headers: { "content-type": "text/markdown" } })
    )
    const copy = await renderTitle("/playground/rules/")
    vi.stubGlobal("fetch", fetchFile)

    await user.click(copy)

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe("Page copied as Markdown")
    )
    expect(fetchFile).toHaveBeenCalledWith("/playground/rules/index.md")
    expect(written.map((blob) => blob.type)).toEqual(["text/plain"])
    expect(await written[0]?.text()).toBe("# Rules")
  })

  it("says the file did not load, keeps saying so, and copies nothing", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const written = stubClipboard()
    const copy = await renderTitle("/playground/rules")
    stubFetch("Not found", 404)

    await user.click(copy)

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(
        "Could not load this page's Markdown. Check your connection, then try again."
      )
    )
    act(() => {
      vi.advanceTimersByTime(10_000)
    })
    expect(screen.getByRole("status").textContent).toContain("Could not load")
    expect(written).toEqual([])
  })

  it("marks the button busy and fetches once while the file loads", async () => {
    const user = userEvent.setup()
    stubClipboard()
    const copy = await renderTitle("/playground/rules")
    const fetchFile = vi.fn(() => new Promise<Response>(() => {}))
    vi.stubGlobal("fetch", fetchFile)

    await user.click(copy)
    await user.click(copy)

    expect(copy.getAttribute("aria-busy")).toBe("true")
    expect(fetchFile).toHaveBeenCalledTimes(1)
  })

  it("says the browser blocked the copy when the clipboard refuses a loaded file", async () => {
    const user = userEvent.setup()
    stubClipboard()
    const copy = await renderTitle("/playground/rules")
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: async () => Promise.reject(new Error("NotAllowedError")) },
    })
    stubFetch("# Rules")

    await user.click(copy)

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(
        "Your browser blocked the copy. Allow clipboard access, then try again."
      )
    )
  })

  it("says the browser cannot copy when it has no clipboard, without fetching", async () => {
    const user = userEvent.setup()
    stubClipboard()
    const copy = await renderTitle("/playground/rules")
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined })
    const fetchFile = stubFetch("# Rules")

    await user.click(copy)

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(
        "This browser cannot copy here. Open the site over HTTPS in an up-to-date browser, then try again."
      )
    )
    expect(fetchFile).not.toHaveBeenCalled()
  })
})
