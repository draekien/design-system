import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@/components/button.tsx"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { Row, Stack } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { OpenPreview, Person, PersonDetails } from "./preview-card-open.specifications.tsx"

export const previewCardGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a preview card for more about one named person, record or value that is already on screen. It sits on that value's own trigger.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Open from the person's own name, so the card answers who they are.",
        Specimen: () => (
          <OpenPreview trigger={<Person initials="MO" name="Mira Okafor" />} className="h-28">
            <PersonDetails name="Mira Okafor" description="Record owner · Security" />
          </OpenPreview>
        ),
      },
      {
        verdict: "dont",
        caption: "A separate info icon hides which value the card is about.",
        Specimen: () => (
          <OpenPreview
            trigger={<HugeiconsIcon icon={InformationCircleIcon} className="size-4" />}
            className="h-28"
          >
            <PersonDetails name="Mira Okafor" description="Record owner · Security" />
          </OpenPreview>
        ),
      },
    ],
  },
  {
    id: "content",
    title: "Content",
    body: "Build the card from Card parts and keep only links in it. The card closes as the pointer leaves, so in a row keep every field in peek and on the item's page.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Link to the full record from the top right of the card.",
        Specimen: () => (
          <OpenPreview trigger={<Person initials="DN" name="Dana Nguyen" />} className="h-28">
            <PersonDetails name="Dana Nguyen" description="Billing lead" link="Profile" />
          </OpenPreview>
        ),
      },
      {
        verdict: "dont",
        caption: "A button in the card is lost when the pointer slips off before the press.",
        Specimen: () => (
          <OpenPreview trigger={<Person initials="DN" name="Dana Nguyen" />} className="h-40">
            <CardSubject>
              <CardName>Dana Nguyen</CardName>
            </CardSubject>
            <Row>
              <Button size="sm" variant="outline">
                Reassign invoices
              </Button>
            </Row>
          </OpenPreview>
        ),
      },
    ],
  },
  {
    id: "keyboard-route",
    title: "Keyboard route",
    body: "The trigger takes no focus by default, so a list row stays one tab stop. Where a surface has no peek or link to these fields, such as a standalone value, pass tabIndex={0}.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Make a standalone value focusable so keyboard users can open its card.",
        Specimen: () => (
          <Stack>
            <p className="text-muted-foreground">Approver</p>
            <PreviewCard>
              <PreviewCardTrigger tabIndex={0}>
                <Person initials="PS" name="Priya Shah" />
              </PreviewCardTrigger>
              <PreviewCardContent>
                <PersonDetails name="Priya Shah" description="Approver · Finance" />
              </PreviewCardContent>
            </PreviewCard>
          </Stack>
        ),
      },
      {
        verdict: "dont",
        caption: "A focusable value inside a row link adds a tab stop and nests a control.",
        Specimen: () => (
          <a href="#invoices" className="flex items-center gap-related rounded-lg border p-3">
            INV-2041
            <PreviewCard>
              <PreviewCardTrigger tabIndex={0}>
                <Person initials="PS" name="Priya Shah" />
              </PreviewCardTrigger>
              <PreviewCardContent>
                <PersonDetails name="Priya Shah" description="Approver · Finance" />
              </PreviewCardContent>
            </PreviewCard>
          </a>
        ),
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: "The card opens below the start of its trigger and moves when the window has no room. Set side or align where it would cover content people compare.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Open upward so the card stays clear of the total below.",
        Specimen: () => (
          <Stack>
            <OpenPreview trigger="INV-2041" side="top" className="h-24">
              <CardSubject>
                <CardName>INV-2041</CardName>
                <CardDescription>Bluegum Health</CardDescription>
              </CardSubject>
            </OpenPreview>
            <p className="w-60 max-w-full border-t pt-2">Total due $4,120.00</p>
          </Stack>
        ),
      },
      {
        verdict: "caution",
        caption: "The default placement can cover the total the reader is checking.",
        Specimen: () => (
          <div className="relative h-24 w-72 max-w-full">
            <p className="absolute inset-x-0 top-10 flex justify-between gap-related border-t pt-2">
              <span>Total due</span>
              <span className="tabular-nums">$4,120.00</span>
            </p>
            <OpenPreview trigger="INV-2041">
              <CardSubject>
                <CardName>INV-2041</CardName>
                <CardDescription>Bluegum Health</CardDescription>
              </CardSubject>
            </OpenPreview>
          </div>
        ),
      },
    ],
  },
]
