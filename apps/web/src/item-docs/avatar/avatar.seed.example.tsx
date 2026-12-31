import type * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"

const people = [
  { id: "usr_1000", name: "Mira Okafor", initials: "MO" },
  { id: "usr_1014", name: "Jonas Lindqvist", initials: "JL" },
  { id: "usr_1027", name: "Aisha Rahman", initials: "AR" },
]

export function AvatarSeed(): React.ReactElement {
  return (
    <ul className="flex flex-wrap items-center gap-section text-sm">
      {people.map((person) => (
        <li key={person.id} className="flex items-center gap-related">
          <Avatar size="lg" seed={person.id}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
          {person.name}
        </li>
      ))}
    </ul>
  )
}
