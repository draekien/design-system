import {
  Card,
  CardAside,
  CardFact,
  CardFacts,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import type { Accessibility } from "../accessibility.ts"
import { forcedInsetFocus } from "../forced-focus.ts"
import { Described } from "./card-parts.guidelines.tsx"
import { ActionCard, Frame, PinAndMore, Subject } from "./card-parts.specifications.tsx"

export const cardAccessibility: Accessibility = {
  cases: [
    "Find a record's card by its heading",
    "Open the record's page from its name",
    "Run an action on the card",
    "Hear each fact with its property name",
    "Open the rest of a description",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 and a focus ring 3:1. The card's edge is a faint hairline, so give each card a name rather than rely on the edge.",
      examples: [
        {
          Specimen: () => (
            <Frame>
              <Card>
                <Subject />
              </Card>
            </Frame>
          ),
          text: null,
          measures: [
            { term: "Text", foreground: "card-foreground", background: "card" },
            { term: "Label", foreground: "muted-foreground", background: "card" },
          ],
        },
        {
          Specimen: () => (
            <Frame className="max-w-44">
              <Card>
                <CardSubject>
                  <CardMedia kind="missing" reason="Hidden" />
                  <CardName>Onboarding</CardName>
                </CardSubject>
              </Card>
            </Frame>
          ),
          text: null,
          measures: [{ term: "Text", foreground: "muted-foreground", background: "muted" }],
        },
      ],
    },
    {
      title: "Focus",
      body: "A focused name link draws no ring of its own: the card takes a light tint and a 1px ring at 40% strength, too faint to reach 3:1. An action and more draw a 2px ring.",
      examples: [
        {
          Specimen: () => (
            <ActionCard
              shown
              className="inset-ring-ring/40 [--card-tint:var(--color-state-hover)]"
            />
          ),
          text: "Name link focused",
          measures: [],
        },
        {
          Specimen: () => <ActionCard shown pinClassName={forcedInsetFocus} />,
          text: "Action focused",
          measures: [{ term: "Ring", foreground: "ring", background: "card" }],
        },
      ],
    },
    {
      title: "Target size",
      body: "The name link covers the card. An action and more are at least 24px high, and an action's touch area is 44px.",
      examples: [],
    },
    {
      title: "Hidden actions",
      body: "Actions out of sight stay in the tab order and show once focus is inside the card. On a touch screen they always show.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "Actions appear without sliding, and a generated cover stays still.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to the name link, an action or more" },
      { keys: "Enter", action: "Follow the name link" },
      { keys: "Space or Enter", action: "Run an action" },
      { keys: "Enter or Space on more", action: "Open or close the description" },
    ],
    notes: [
      "Tab follows source order, not position. Place CardAside after CardSubject so the name link comes first.",
      "A card without a link, an action or more takes no focus.",
    ],
  },
  labelling: {
    body: "The name is a level 3 heading, so pass render to CardName when the page needs another level. A row and bullets give each property name to screen readers only. Name an icon action with aria-label and a tooltip in the same words.",
    examples: [
      {
        role: "heading",
        name: "Annual license",
        Specimen: () => (
          <Frame>
            <Card>
              <CardSubject>
                <CardName>Annual license</CardName>
              </CardSubject>
            </Card>
          </Frame>
        ),
      },
      {
        role: "link",
        name: "Data retention",
        Specimen: () => (
          <Frame>
            <Card>
              <Subject record="INV-2044" name="Data retention" />
            </Card>
          </Frame>
        ),
      },
      {
        role: "button",
        name: "Pin",
        Specimen: () => (
          <Frame>
            <Card>
              <CardSubject>
                <CardName>Audit export</CardName>
              </CardSubject>
              <CardAside actions={<PinAndMore />} />
            </Card>
          </Frame>
        ),
      },
      { role: "button", name: "more", Specimen: Described },
      {
        role: "text",
        name: "Owner Priya Shah",
        Specimen: () => (
          <Frame>
            <Card>
              <CardFacts>
                <CardFact label="Owner">Priya Shah</CardFact>
              </CardFacts>
            </Card>
          </Frame>
        ),
      },
    ],
  },
}
