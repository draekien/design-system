import { LockIcon, Shield01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"

export function ChipMediaExample(): React.ReactElement {
  return (
    <div className="flex flex-col items-start gap-related">
      <span className="flex flex-wrap items-center gap-related">
        <span className="sr-only">Labels:</span>
        <Chip>
          <ChipMedia>
            <HugeiconsIcon icon={Shield01Icon} />
          </ChipMedia>
          <ChipName>Security</ChipName>
        </Chip>
        <Chip>
          <ChipMedia>
            <HugeiconsIcon icon={LockIcon} />
          </ChipMedia>
          <ChipName>Restricted</ChipName>
        </Chip>
      </span>
      <span className="flex items-center gap-related">
        <span className="sr-only">Reviewers:</span>
        <Chip>
          <ChipMedia>
            <Avatar>
              <AvatarFallback>PS</AvatarFallback>
            </Avatar>
          </ChipMedia>
          <ChipName>Priya Shah</ChipName>
        </Chip>
      </span>
    </div>
  )
}
