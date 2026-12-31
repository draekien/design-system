import type * as React from "react"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/avatar.tsx"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/popover.tsx"

const reviewers = [
  { initials: "AR", name: "Aisha Rahman" },
  { initials: "SD", name: "Sofia Duarte" },
  { initials: "KT", name: "Kenji Takahashi" },
]

export function PopoverHover(): React.ReactElement {
  return (
    <Popover>
      <AvatarGroup
        size="lg"
        label={`${reviewers.length} reviewers`}
        render={<PopoverTrigger openOnHover delay={300} />}
      >
        {reviewers.map((reviewer) => (
          <Avatar key={reviewer.initials}>
            <AvatarFallback>{reviewer.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <PopoverContent>
        <PopoverTitle>Reviewers · {reviewers.length}</PopoverTitle>
        <ul>
          {reviewers.map((reviewer) => (
            <li key={reviewer.initials} className="flex min-h-7 items-center">
              {reviewer.name}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
