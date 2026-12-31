import * as React from "react"
import { Avatar } from "@/components/avatar.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"
import { ProfileCard } from "../profile-card/profile-card.tsx"
import type { ProfilePerson } from "./profile-people.ts"

const sentenceChip =
  "relative -my-0.5 h-auto min-h-0 cursor-pointer items-baseline text-foreground hover:bg-state-active data-popup-open:bg-state-active align-baseline pl-px pe-1.5 leading-4.5 has-data-[slot=avatar]:pl-px before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-[''] pointer-coarse:before:h-hit-coarse"

/** The profile card a person's chip opens: generated art and initials, whatever pictures the profile holds. */
export function ChipProfileCard({ profile }: { profile: ProfilePerson }): React.ReactElement {
  return <ProfileCard state="loaded" profile={{ ...profile, cover: null, photo: null }} />
}

/**
 * A person inside running text: a 20px chip whose name sits on the text's baseline, holding a 16px
 * avatar. It is not a link; hovering or pressing it opens the person's profile card.
 */
export function EntityChip({
  profile,
  anchor,
}: {
  profile: ProfilePerson
  anchor?: number
}): React.ReactElement {
  const { person } = profile
  const popupRef = React.useRef<HTMLDivElement>(null)
  return (
    <Popover>
      <Chip
        render={<PopoverTrigger openOnHover delay={300} />}
        data-anchor={anchor}
        className={sentenceChip}
      >
        <ChipMedia className="self-center">
          <Avatar seed={person.id}>{person.initials.slice(0, 1)}</Avatar>
        </ChipMedia>
        <ChipName>{person.name}</ChipName>
      </Chip>
      <PopoverContent
        ref={popupRef}
        initialFocus={popupRef}
        aria-label={person.name}
        className="p-0 ring-0"
      >
        <ChipProfileCard profile={profile} />
      </PopoverContent>
    </Popover>
  )
}
