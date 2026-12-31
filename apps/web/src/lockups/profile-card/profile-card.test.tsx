import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { artCover } from "@/lib/generated-art.ts"
import { assigneeProfile, worstProfile } from "../shared/profile-people.ts"
import { ProfileCard } from "./profile-card.tsx"

function parts(container: HTMLElement) {
  return {
    cover: container.querySelector<HTMLElement>("[data-slot=card-media]"),
    avatar: container.querySelector<HTMLElement>("[data-slot=avatar]"),
  }
}

describe("ProfileCard", () => {
  it("draws the person's generated cover and avatar when they have neither", () => {
    const { container } = render(<ProfileCard state="loaded" profile={worstProfile} />)
    const { cover, avatar } = parts(container)

    expect(cover?.dataset.pattern).toBe(artCover(worstProfile.person.id).pattern)
    expect(avatar?.hasAttribute("data-art")).toBe(true)
  })

  it("keeps the cover picture and seeds only the avatar of a person with no photo", () => {
    const { container } = render(<ProfileCard state="loaded" profile={assigneeProfile} />)
    const { cover, avatar } = parts(container)

    expect(cover?.tagName).toBe("IMG")
    expect(avatar?.dataset.tier).toBe(artCover(assigneeProfile.person.id).tier)
  })

  it("draws no generated art while the card loads", () => {
    const { container } = render(<ProfileCard state="loading" profile={worstProfile} />)
    const { cover, avatar } = parts(container)

    expect(cover?.hasAttribute("data-art")).toBe(false)
    expect(avatar?.hasAttribute("data-art")).toBe(false)
  })

  it("keeps the actions open while the Email tooltip is open", async () => {
    render(<ProfileCard state="loaded" profile={assigneeProfile} />)
    const email = screen.getByRole("button", { name: `Email ${assigneeProfile.person.name}` })

    await userEvent.hover(email)

    await vi.waitFor(() => expect(email.hasAttribute("data-popup-open")).toBe(true))
  })
})
