import { avatarDocs } from "../../components/avatar/avatar.docs.ts"
import { cardDocs } from "../../components/card/card.docs.ts"
import { type ComponentDocs, requireSource } from "../../components/item-docs.ts"
import { ProfileCardNoCover } from "./profile-card-no-cover.tsx"

const avatarPart = {
  name: "Avatar",
  item: null,
  children: [
    { name: "AvatarImage", item: null, children: [] },
    { name: "AvatarFallback", item: null, children: [] },
  ],
}

const sources = import.meta.glob<string>("./profile-card-no-cover.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const profileCardDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card"`,
    code: `<Card render={<section aria-label="Mira Okafor" />}>
  <CardAside
    actions={<CardAction aria-label="Email Mira Okafor">{mailIcon}</CardAction>}
  />
  <CardSubject>
    <CardMedia kind="picture" src="/covers/mira.jpg" />
    <Avatar>
      <AvatarImage src="/people/mira.jpg" alt="" />
      <AvatarFallback>MO</AvatarFallback>
    </Avatar>
    <CardName>
      <CardLink href="/people/mira">Mira Okafor</CardLink>
    </CardName>
    <CardDescription>Security lead</CardDescription>
  </CardSubject>
  <CardFacts layout="bullets">
    <CardFact label="Team" icon={teamIcon}>Security team</CardFact>
    <CardFact label="Open records" icon={recordsIcon}>4 open records</CardFact>
  </CardFacts>
</Card>`,
    description:
      "An Avatar after CardMedia in CardSubject makes a person card: the cover crops to 3:1 and the 40px avatar sits on its bottom edge. Name the email action in a tooltip.",
  },
  composition: {
    name: "PersonProfile",
    item: null,
    children: [
      {
        ...cardDocs.composition,
        item: "card",
        children: cardDocs.composition.children.map((part) =>
          part.name === "CardSubject"
            ? {
                ...part,
                children: part.children.flatMap((child) =>
                  child.name === "CardId" ? [{ ...avatarPart, item: "avatar" }] : [child]
                ),
              }
            : part
        ),
      },
    ],
  },
  examples: [
    {
      name: "profile-card-no-cover",
      title: "No cover",
      description:
        "A person with no cover, and a cover that fails to load, each draw an empty banner; the avatar still names them.",
      Preview: ProfileCardNoCover,
      source: requireSource(sources, "./profile-card-no-cover.tsx"),
    },
  ],
  api: [...cardDocs.api, ...avatarDocs.api],
}
