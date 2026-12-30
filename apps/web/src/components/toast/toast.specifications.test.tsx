import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { toastSpecification, toastStates } from "./toast.specifications.tsx"

const source = registrySource("components/toast.tsx")

function Add(): React.ReactElement {
  const manager = useToastManager()
  return (
    <button
      type="button"
      onClick={() =>
        manager.add({
          title: "Couldn't archive REC-104",
          description: "The connection dropped.",
          timeout: 0,
          actionProps: { children: "Try again" },
        })
      }
    >
      Add
    </button>
  )
}

describe("toast specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(toastSpecification), source)).toEqual([])
  })

  it("lists only classes a drawn toast has", async () => {
    render(
      <ToastProvider>
        <Add />
        <Toast />
      </ToastProvider>
    )
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await screen.findByText("The connection dropped.")

    const drawn = new Set(
      Array.from(document.querySelectorAll("*"), (node) =>
        (node.getAttribute("class") ?? "").split(" ")
      ).flat()
    )
    expect(sourcedClasses(toastSpecification).filter((name) => !drawn.has(name))).toEqual([])
  })

  it("lists one variant for each toast type", () => {
    expect(toastSpecification.variants?.[0].rows.map((row) => row.name)).toEqual([
      'type="info"',
      'type="success"',
      'type="warning"',
      'type="error"',
    ])
  })

  it("lists only state classes the source has", () => {
    for (const state of toastStates) {
      for (const from of state.from) {
        expect(source).toContain(from)
      }
    }
  })

  it("draws a specimen toast inside its own box", async () => {
    const [{ Specimen }] = toastStates
    const { container } = render(<Specimen />)

    const title = await screen.findByText("Couldn't archive REC-104")

    expect(container.contains(title)).toBe(true)
  })
})
