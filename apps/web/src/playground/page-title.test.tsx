import { createMemoryHistory, RouterProvider } from "@tanstack/react-router"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { getRouter } from "../router.tsx"

vi.mock("@tanstack/react-devtools", () => ({ TanStackDevtools: () => null }))

Element.prototype.scrollIntoView = () => {}
Object.defineProperty(document, "fonts", { value: { ready: Promise.resolve() } })

const onePagePerHeader = [
  "/playground",
  "/playground/getting-started",
  "/playground/changelog",
  "/playground/theme",
  "/playground/rules",
  "/playground/tokens",
  "/playground/components/button",
  "/playground/components/button/code",
  "/playground/hooks/use-sort",
  "/playground/lib/cn",
  "/playground/lockups/record-card",
  "/playground/experiments/popover-card",
]

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("PageTitle", () => {
  it.each(onePagePerHeader)("copies the Markdown file of %s", async (page) => {
    const user = userEvent.setup()
    const router = getRouter()
    router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [page] }) })
    render(<RouterProvider router={router} />)
    const copy = await screen.findByRole("button", { name: "Copy Markdown" }, { timeout: 10_000 })
    const fetchFile = vi.fn(async () => new Response("# Page"))
    vi.stubGlobal("fetch", fetchFile)
    vi.stubGlobal("ClipboardItem", class {})
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { write: async () => {} },
    })

    await user.click(copy)

    expect(fetchFile).toHaveBeenCalledWith(`${page}/index.md`)
  })
})
