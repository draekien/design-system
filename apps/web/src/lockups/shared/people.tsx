import type { SamplePerson } from "@workspace/fixtures/record-details.ts"
import type * as React from "react"
import { Avatar, AvatarFallback, AvatarGroup, type AvatarProps } from "@/components/avatar.tsx"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { PopoverContent, PopoverTitle } from "@/components/popover.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import { cardSurface, entityNameLine } from "./lockup.styles.ts"

function shapeOf(person: SamplePerson): AvatarProps["shape"] {
  return person.kind === "team" ? "square" : "circle"
}

/** One person's avatar, square for a team. */
export function PersonAvatar({
  person,
  size,
}: {
  person: SamplePerson
  size?: AvatarProps["size"]
}): React.ReactElement {
  return (
    <Avatar size={size} shape={shapeOf(person)} seed={person.id}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

/** The person's avatar and name. */
export function PersonEntity({ person }: { person: SamplePerson }): React.ReactElement {
  return (
    <Entity>
      <EntityMedia shape={shapeOf(person)} seed={person.id}>
        {person.initials}
      </EntityMedia>
      <EntityName>{person.name}</EntityName>
    </Entity>
  )
}

/** One person's name and the line about them, as their hover card shows it. */
export function PersonCard({ person }: { person: SamplePerson }): React.ReactElement {
  return (
    <CardSubject>
      <CardName>{person.name}</CardName>
      <CardDescription>{person.summary}</CardDescription>
    </CardSubject>
  )
}

/** The person's avatar and name, a link to their profile with a hover card naming them. */
export function PersonLink({ person }: { person: SamplePerson }): React.ReactElement {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        render={<a href={person.profileUrl} />}
        className={cn(
          "focus-ring justify-start rounded-sm pointer-coarse:min-h-11",
          entityNameLine
        )}
      >
        <PersonEntity person={person} />
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PersonCard person={person} />
      </PreviewCardContent>
    </PreviewCard>
  )
}

/** The people's avatars in a group; it draws three and counts the rest. */
export function PeopleGroup({
  people,
  ...props
}: Omit<React.ComponentProps<typeof AvatarGroup>, "children"> & {
  people: ReadonlyArray<SamplePerson>
}): React.ReactElement {
  return (
    <AvatarGroup {...props}>
      {people.map((person) => (
        <PersonAvatar key={person.name} person={person} />
      ))}
    </AvatarGroup>
  )
}

/** Each person as a link to their profile: avatar, name, and one line about them. */
export function PeopleList({
  people,
}: {
  people: ReadonlyArray<SamplePerson>
}): React.ReactElement {
  return (
    <ul className="flex flex-col gap-run">
      {people.map((person) => (
        <li key={person.name} className="flex">
          <a
            href={person.profileUrl}
            className={cn(
              "focus-ring flex min-h-7 min-w-0 grow items-center rounded-sm pointer-coarse:min-h-11",
              entityNameLine
            )}
          >
            <Entity className="min-w-0 grow">
              <EntityMedia shape={shapeOf(person)} seed={person.id}>
                {person.initials}
              </EntityMedia>
              <EntityName>{person.name}</EntityName>
              <EntityDescription>{person.summary}</EntityDescription>
            </Entity>
          </a>
        </li>
      ))}
    </ul>
  )
}

function peopleHeading(title: string, people: ReadonlyArray<SamplePerson>): string {
  return `${title} · ${people.length}`
}

/** The popup's contents: `title` with the count, then everyone as links to their profiles. */
export function PeoplePopupBody({
  title,
  people,
}: {
  title: string
  people: ReadonlyArray<SamplePerson>
}): React.ReactElement {
  return (
    <div className={cn(cardSurface, "flex flex-col gap-related")}>
      <p className="font-medium text-sm">{peopleHeading(title, people)}</p>
      <PeopleList people={people} />
    </div>
  )
}

/** A popover's popup listing `people` under `title`, below its trigger. */
export function PeoplePopup({
  title,
  people,
}: {
  title: string
  people: ReadonlyArray<SamplePerson>
}): React.ReactElement {
  return (
    <PopoverContent>
      <PopoverTitle>{peopleHeading(title, people)}</PopoverTitle>
      <PeopleList people={people} />
    </PopoverContent>
  )
}
