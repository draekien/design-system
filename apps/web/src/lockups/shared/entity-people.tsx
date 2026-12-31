import { Popover } from "@base-ui/react/popover"
import * as React from "react"
import { Avatar } from "@/components/avatar.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { ProfileCard } from "../profile-card/profile-card.tsx"
import type { ProfilePerson } from "./profile-people.ts"

const sentenceChip =
  "relative -my-0.5 h-auto min-h-0 cursor-pointer items-baseline text-foreground hover:bg-state-active data-popup-open:bg-state-active align-baseline pl-px pe-1.5 leading-4.5 has-data-[slot=avatar]:pl-px before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-[''] pointer-coarse:before:h-hit-coarse"

const chipPopup =
  "w-60 origin-(--transform-origin) rounded-lg bg-popover text-popover-foreground shadow-popover outline-hidden transition-[opacity,scale] duration-quick ease-out data-ending-style:opacity-0 data-ending-style:duration-0 data-starting-style:scale-(--preview-card-enter-scale) data-starting-style:opacity-0 motion-reduce:transition-none"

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
    <Popover.Root>
      <Chip
        render={<Popover.Trigger openOnHover delay={300} />}
        data-anchor={anchor}
        className={sentenceChip}
      >
        <ChipMedia className="self-center">
          <Avatar seed={person.id}>{person.initials.slice(0, 1)}</Avatar>
        </ChipMedia>
        <ChipName>{person.name}</ChipName>
      </Chip>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} className="z-popover">
          <Popover.Popup
            ref={popupRef}
            initialFocus={popupRef}
            aria-label={person.name}
            className={chipPopup}
          >
            <ChipProfileCard profile={profile} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
