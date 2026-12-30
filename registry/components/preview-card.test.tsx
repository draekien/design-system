import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { CardAction, CardName, CardSubject } from "@/components/card.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

describe("PreviewCardContent", () => {
  it("keeps a click inside the card from activating the row link around its trigger", async () => {
    const user = userEvent.setup()
    const handleRowClick = vi.fn()
    render(
      <List aria-label="Records">
        <ListRow>
          <ListRowLink href="#records/REC-104" onClick={handleRowClick}>
            <ListRowSubject>
              <ListRowName>Quarterly access review</ListRowName>
            </ListRowSubject>
            <ListRowFact>
              <PreviewCard open>
                <PreviewCardTrigger>Mira Okafor</PreviewCardTrigger>
                <PreviewCardContent>
                  <a href="#people/mira-okafor">Mira Okafor's profile</a>
                </PreviewCardContent>
              </PreviewCard>
            </ListRowFact>
          </ListRowLink>
        </ListRow>
      </List>
    )

    await user.click(screen.getByRole("link", { name: "Mira Okafor's profile" }))

    expect(handleRowClick).not.toHaveBeenCalled()
  })

  it("opens on keyboard focus when its trigger is focusable", async () => {
    const user = userEvent.setup()
    render(
      <PreviewCard>
        <PreviewCardTrigger tabIndex={0}>Mira Okafor</PreviewCardTrigger>
        <PreviewCardContent>
          <CardSubject>
            <CardName>Mira Okafor</CardName>
          </CardSubject>
        </PreviewCardContent>
      </PreviewCard>
    )

    await user.tab()

    expect(await screen.findByRole("heading", { name: "Mira Okafor" })).toBeTruthy()
  })

  it("draws the 2px focus ring on a focusable trigger", () => {
    render(
      <PreviewCard>
        <PreviewCardTrigger tabIndex={0}>Mira Okafor</PreviewCardTrigger>
      </PreviewCard>
    )

    expect(screen.getByText("Mira Okafor").className.split(" ")).toEqual(
      expect.arrayContaining([
        "[&[tabindex='0']]:focus-visible:outline-2",
        "[&[tabindex='0']]:focus-visible:outline-offset-2",
        "[&[tabindex='0']]:focus-visible:outline-ring",
      ])
    )
  })

  it("draws its content with the card's parts", () => {
    render(
      <PreviewCard open>
        <PreviewCardTrigger>Mira Okafor</PreviewCardTrigger>
        <PreviewCardContent>
          <CardSubject>
            <CardName>Mira Okafor</CardName>
          </CardSubject>
        </PreviewCardContent>
      </PreviewCard>
    )

    expect(screen.getByRole("heading", { name: "Mira Okafor" })).toBeTruthy()
  })

  it("refuses a card action, because the card closes as the pointer leaves it", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)

    expect(() =>
      render(
        <PreviewCard open>
          <PreviewCardTrigger>Mira Okafor</PreviewCardTrigger>
          <PreviewCardContent>
            <CardAction>Reassign</CardAction>
          </PreviewCardContent>
        </PreviewCard>
      )
    ).toThrow("CardAction cannot render inside a hover card")
  })
})
