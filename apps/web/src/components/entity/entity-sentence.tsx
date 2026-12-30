import type * as React from "react"
import { Avatar } from "@/components/avatar.tsx"
import { CardFact, CardFacts, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"

function NameChip({
  name,
  initials,
  shape,
  href,
  fact,
}: {
  name: string
  initials: string
  shape: "circle" | "square"
  href: string
  fact: { label: string; value: string }
}): React.ReactElement {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        render={<a href={href} />}
        className={cn(
          "relative -my-0.5 inline-flex min-h-0 min-w-0 max-w-full align-baseline before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-[''] focus-visible:outline-2 focus-visible:outline-ring",
          shape === "square" ? "rounded-sm" : "rounded-full"
        )}
      >
        <Chip
          shape={shape === "square" ? "badge" : "pill"}
          className="h-auto items-baseline pe-1.5 pl-px leading-4.5 has-data-[slot=avatar]:pl-px [&_[data-slot=chip-name]]:-mb-px [&_[data-slot=chip-name]]:border-b [&_[data-slot=chip-name]]:border-transparent [&:hover_[data-slot=chip-name]]:border-current"
        >
          <ChipMedia className="self-center">
            <Avatar shape={shape}>{initials}</Avatar>
          </ChipMedia>
          <ChipName>{name}</ChipName>
        </Chip>
      </PreviewCardTrigger>
      <PreviewCardContent sideOffset={6}>
        <CardSubject>
          <CardName>{name}</CardName>
        </CardSubject>
        <CardFacts layout="labelled">
          <CardFact label={fact.label}>{fact.value}</CardFact>
        </CardFacts>
      </PreviewCardContent>
    </PreviewCard>
  )
}

export function EntitySentence(): React.ReactElement {
  return (
    <p className="max-w-sm text-sm">
      Only{" "}
      <NameChip
        name="Mira Okafor"
        initials="M"
        shape="circle"
        href="https://example.com/people/mo"
        fact={{ label: "Role", value: "Security lead" }}
      />
      , the record's owner, can change its priority. Ask{" "}
      <NameChip
        name="Security team"
        initials="S"
        shape="square"
        href="https://example.com/teams/security"
        fact={{ label: "Members", value: "6 members" }}
      />{" "}
      for access.
    </p>
  )
}
