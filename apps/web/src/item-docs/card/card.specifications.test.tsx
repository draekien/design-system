import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardFooter,
  CardId,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { cardMeasurements, cardSpecification, cardStates } from "./card.specifications.tsx"

const source = registrySource("components/card.tsx", "styles/card.css")

function Everything(): React.ReactElement {
  return (
    <Card>
      <CardSubject>
        <CardMedia kind="missing" reason="No picture" />
        <Avatar>
          <AvatarFallback>MO</AvatarFallback>
        </Avatar>
        <CardId>INV-2041</CardId>
        <CardName>
          <CardLink href="#INV-2041">Annual license</CardLink>
        </CardName>
        <CardDescription>Bluegum Health</CardDescription>
      </CardSubject>
      <CardAside actions={<CardAction>Edit</CardAction>}>Draft</CardAside>
      <CardFacts>
        <CardFact label="Owner">Priya Shah</CardFact>
      </CardFacts>
      <CardFacts layout="labelled">
        <CardFact label="Team">Finance</CardFact>
      </CardFacts>
      <CardFooter>Changed today</CardFooter>
    </Card>
  )
}

const elements: Readonly<Record<(typeof cardMeasurements)[number]["name"], string>> = {
  Card: "[data-slot=card]",
  CardName: "[data-slot=card-name]",
  CardId: "[data-slot=card-id]",
  CardDescription: "[data-slot=card-description]",
  "CardFact in a row": "[data-slot=card-facts]:first-of-type [data-slot=card-fact]",
  "CardFact labelled": "[data-slot=card-facts]:last-of-type [data-slot=card-fact]",
  CardFooter: "[data-slot=card-footer]",
  CardAction: "[data-slot=card-action]",
  CardMedia: "[data-slot=card-media]",
  "CardMedia on a person card": "[data-slot=card-subject]",
  "Avatar in CardSubject": "[data-slot=card-subject]",
}

function classesOf(selector: string): ReadonlyArray<string> {
  const { container } = render(<Everything />)
  const matches = Array.from(container.querySelectorAll(selector))
  expect(matches.length).toBeGreaterThan(0)
  return matches.flatMap((element) =>
    [
      element,
      element.closest("[data-slot=card]"),
      element.closest("[data-slot=card-facts]"),
      ...element.querySelectorAll("dt"),
    ].flatMap((related) => related?.getAttribute("class")?.split(" ") ?? [])
  )
}

describe("card specifications", () => {
  it("lists only classes the registry source has", () => {
    expect(missingClasses(sourcedClasses(cardSpecification), source)).toEqual([])
  })

  it.each(cardMeasurements)("measures $name by classes it renders with", ({ name, cells }) => {
    const classes = classesOf(elements[name])
    for (const cell of cells) {
      for (const from of cell?.from?.split(" ") ?? []) {
        expect(classes).toContain(from)
      }
    }
  })

  it("lists only state strings the source has", () => {
    for (const state of cardStates) {
      for (const from of state.from) {
        expect(source).toContain(from)
      }
    }
  })

  it("lists every value of each prop that changes the look", () => {
    expect(cardSpecification.variants?.map(({ rows }) => rows.map((row) => row.name))).toEqual([
      ['layout="row"', 'layout="labelled"', 'layout="bullets"'],
      ['kind="picture"', 'kind="missing"', 'kind="generated"'],
      ['narrow="keep"', 'narrow="abbreviate"', 'narrow="hide"'],
    ])
  })

  it("draws every variant and state", () => {
    const specimens = [
      ...(cardSpecification.variants ?? []).flatMap(({ rows }) => rows),
      ...cardStates,
    ]
    for (const { Specimen } of specimens) {
      const { container, unmount } = render(<Specimen />)
      expect(container.querySelector("[data-slot=card]")).not.toBeNull()
      unmount()
    }
  })
})
