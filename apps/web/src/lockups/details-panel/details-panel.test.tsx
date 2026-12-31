import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { BulletReadonly } from "./details-panel.readonly.example.tsx"
import { DetailsPanel } from "./details-panel.tsx"

describe("the sentence saying who can change the priority", () => {
  it("links the owner's name to their profile in the read-only example", () => {
    render(<BulletReadonly />)

    expect(screen.getByRole("link", { name: "Mira Okafor" })).toHaveProperty(
      "href",
      "https://example.com/people/mo"
    )
  })

  it("links the owner's name to their profile in the details panel", () => {
    render(<DetailsPanel state="no-permission" />)

    expect(screen.getByRole("link", { name: "Mira Okafor" })).toHaveProperty(
      "href",
      "https://example.com/people/mo"
    )
  })
})
