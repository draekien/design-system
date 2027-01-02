import {
  Briefcase01Icon,
  MoreVerticalIcon,
  PinIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import {
  Card,
  CardAction,
  CardAside,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

export function CardAsideActions(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="w-full max-w-xs">
      <Card>
        <CardSubject>
          <CardId>REC-104</CardId>
          <CardName>
            <CardLink href="#REC-104">Quarterly access review</CardLink>
          </CardName>
        </CardSubject>
        <CardAside
          actions={
            <>
              <Tooltip>
                <TooltipTrigger render={<CardAction aria-label="Pin" />}>
                  <HugeiconsIcon icon={PinIcon} size={16} strokeWidth={1.75} aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>Pin</TooltipContent>
              </Tooltip>
              <Menu open={open} onOpenChange={setOpen}>
                <Tooltip disabled={open}>
                  <TooltipTrigger
                    render={<MenuTrigger aria-label="Show actions" render={<CardAction />} />}
                  >
                    <HugeiconsIcon
                      icon={MoreVerticalIcon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </TooltipTrigger>
                  <TooltipContent>Show actions</TooltipContent>
                </Tooltip>
                <MenuContent>
                  <MenuItem>Edit</MenuItem>
                  <MenuItem>Duplicate</MenuItem>
                  <MenuItem>Archive</MenuItem>
                </MenuContent>
              </Menu>
            </>
          }
        >
          <span className="text-muted-foreground text-xs">Draft</span>
        </CardAside>
        <CardFacts>
          <CardFact label="Owner">
            <PreviewCard>
              <PreviewCardTrigger className="relative z-raised min-w-0 justify-start [&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current">
                <Entity>
                  <EntityMedia>MO</EntityMedia>
                  <EntityName>Mira Okafor</EntityName>
                </Entity>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <span className="flex min-w-0 items-center gap-related">
                    <EntityMedia>MO</EntityMedia>
                    <CardName>Mira Okafor</CardName>
                  </span>
                </CardSubject>
                <CardFacts layout="bullets">
                  <CardFact
                    label="Role"
                    icon={<HugeiconsIcon icon={Briefcase01Icon} strokeWidth={1.75} />}
                  >
                    Security lead
                  </CardFact>
                  <CardFact
                    label="Team"
                    icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}
                  >
                    Security team
                  </CardFact>
                </CardFacts>
              </PreviewCardContent>
            </PreviewCard>
          </CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
