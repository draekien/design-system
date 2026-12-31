import { Popover } from "@base-ui/react/popover"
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
    <Popover.Root>
      <Chip
        shape={shape === "square" ? "badge" : "pill"}
        render={<Popover.Trigger openOnHover delay={300} />}
        className="relative -my-0.5 h-auto min-h-0 cursor-pointer items-baseline text-foreground hover:bg-state-active data-popup-open:bg-state-active pe-1.5 pl-px align-baseline leading-4.5 before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-[''] has-data-[slot=avatar]:pl-px pointer-coarse:before:h-hit-coarse"
      >
        <ChipMedia className="self-center">
          <Avatar shape={shape} seed={seed}>
            {initials.slice(0, 1)}
          </Avatar>
        </ChipMedia>
        <ChipName>{name}</ChipName>
      </Chip>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} className="z-popover">
          <Popover.Popup
            ref={popupRef}
            initialFocus={popupRef}
            aria-label={name}
            className="w-60 origin-(--transform-origin) rounded-lg bg-popover text-popover-foreground shadow-popover outline-hidden transition-[opacity,scale] duration-quick ease-out data-ending-style:opacity-0 data-ending-style:duration-0 data-starting-style:scale-(--preview-card-enter-scale) data-starting-style:opacity-0 motion-reduce:transition-none"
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
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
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
