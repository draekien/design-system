import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardTrigger } from "@/components/preview-card.tsx"

describe("InlineItem", () => {
  it("names an icon after the label for screen readers through its label", () => {
    render(
      <InlineItem render={<a href="/workspaces/legal" />}>
        <InlineItemLabel>Legal</InlineItemLabel>
        <InlineItemMedia label=", restricted">
          <svg />
        </InlineItemMedia>
      </InlineItem>
    )

    expect(screen.getByRole("link", { name: "Legal, restricted" })).toBeTruthy()
  })

  it("leaves media without a label out of the accessible name", () => {
    render(
      <InlineItem render={<button type="button" />}>
        <InlineItemMedia>
          <svg>
            <title>Flag</title>
          </svg>
        </InlineItemMedia>
        <InlineItemLabel>High</InlineItemLabel>
      </InlineItem>
    )

    expect(screen.getByRole("button", { name: "High" })).toBeTruthy()
  })

  it.each([
    ["label", <InlineItemLabel key="label">In review</InlineItemLabel>, "In review"],
    ["addon", <InlineItemAddon key="addon">since 3 Oct</InlineItemAddon>, "since 3 Oct"],
  ])("marks the %s as the long form an abbreviated fact hides", (_part, element, text) => {
    render(element)

    expect(screen.getByText(text).dataset.abbreviation).toBe("long")
  })

  it("leaves a hover card trigger it renders identifiable, so the trigger draws no tint", () => {
    render(
      <PreviewCard>
        <InlineItem render={<PreviewCardTrigger render={<a href="/workspaces/legal" />} />}>
          Legal
        </InlineItem>
      </PreviewCard>
    )

    expect(screen.getByRole("link").dataset.slot).toBe("preview-card-trigger")
  })
})
