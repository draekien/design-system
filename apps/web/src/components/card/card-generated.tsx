import type * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import {
  Card,
  CardDescription,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"

const people = [
  { id: "usr_1000", name: "Mira Okafor", initials: "MO", role: "Security lead" },
  { id: "usr_1015", name: "Tomas Varga", initials: "TV", role: "Finance analyst" },
  { id: "usr_1003", name: "Lena Brandt", initials: "LB", role: "Platform engineer" },
  { id: "usr_1005", name: "Kofi Mensah", initials: "KM", role: "Support manager" },
]

export function CardGenerated(): React.ReactElement {
  return (
    <ul className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(14rem,100%),1fr))] gap-related">
      {people.map((person) => (
        <li key={person.id}>
          <Card>
            <CardSubject>
              <CardMedia kind="generated" seed={person.id} />
              <Avatar seed={person.id}>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
              <CardName>
                <CardLink href={`#${person.id}`}>{person.name}</CardLink>
              </CardName>
              <CardDescription>{person.role}</CardDescription>
            </CardSubject>
          </Card>
        </li>
      ))}
    </ul>
  )
}
