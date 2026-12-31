import { Briefcase01Icon, UserMultipleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import {
  Card,
  CardFact,
  CardFacts,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"

function NameChip({
  name,
  initials,
  shape,
  seed,
  href,
  fact,
}: {
  name: string
  initials: string
  shape: "circle" | "square"
  seed: string
  href: string
  fact: { label: string; value: string; icon: IconSvgElement }
}): React.ReactElement {
  const popupRef = React.useRef<HTMLDivElement>(null)
  return (
    <Popover>
      <Chip
        shape={shape === "square" ? "badge" : "pill"}
        render={<PopoverTrigger openOnHover delay={300} />}
        className="relative -my-0.5 h-auto min-h-0 cursor-pointer items-baseline text-foreground hover:bg-state-active data-popup-open:bg-state-active pe-1.5 pl-px align-baseline leading-4.5 before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-[''] has-data-[slot=avatar]:pl-px pointer-coarse:before:h-hit-coarse"
      >
        <ChipMedia className="self-center">
          <Avatar shape={shape} seed={seed}>
            {initials.slice(0, 1)}
          </Avatar>
        </ChipMedia>
        <ChipName>{name}</ChipName>
      </Chip>
      <PopoverContent
        ref={popupRef}
        initialFocus={popupRef}
        aria-label={name}
        className="p-0 ring-0"
      >
        <Card>
          <CardSubject>
            <CardMedia kind="generated" seed={seed} />
            <Avatar shape={shape} seed={seed}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <CardName>
              <CardLink href={href}>{name}</CardLink>
            </CardName>
          </CardSubject>
          <CardFacts layout="bullets">
            <CardFact
              label={fact.label}
              icon={<HugeiconsIcon icon={fact.icon} strokeWidth={1.75} />}
            >
              {fact.value}
            </CardFact>
          </CardFacts>
        </Card>
      </PopoverContent>
    </Popover>
  )
}

export function EntitySentence(): React.ReactElement {
  return (
    <p className="max-w-sm text-sm pointer-coarse:leading-6">
      Only{" "}
      <NameChip
        name="Mira Okafor"
        initials="MO"
        seed="usr_1001"
        shape="circle"
        href="https://example.com/people/mo"
        fact={{ label: "Role", value: "Security lead", icon: Briefcase01Icon }}
      />
      , the record's owner, can change its priority. Ask{" "}
      <NameChip
        name="Security team"
        initials="ST"
        seed="team_security"
        shape="square"
        href="https://example.com/teams/security"
        fact={{ label: "Members", value: "6 members", icon: UserMultipleIcon }}
      />{" "}
      for access.
    </p>
  )
}
