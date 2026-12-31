import { cardDocs } from "../../item-docs/card/card.docs.ts"
import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { ProfileCardNoCover } from "./profile-card.no-cover.example.tsx"

const avatarPart = {
  name: "Avatar",
  item: null,
  children: [
    { name: "AvatarImage", item: null, children: [] },
    { name: "AvatarFallback", item: null, children: [] },
  ],
}

const sources = import.meta.glob<string>("./profile-card.no-cover.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const profileCardDocs: LockupDocs = {
  kind: "lockup",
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
    <Avatar seed="usr_1000">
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
      'Put an Avatar after CardMedia in CardSubject to make a person card. Pass the person\'s id as seed to the Avatar, and to CardMedia kind="generated" when they have no cover. Name the email action in a tooltip.',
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
      description: "Use when a person has no cover picture, or it fails to load.",
      Preview: ProfileCardNoCover,
      source: requireSource(sources, "./profile-card.no-cover.example.tsx"),
    },
  ],
}
