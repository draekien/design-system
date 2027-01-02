import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { useTruncatedTooltip } from "@/hooks/use-truncated-tooltip.ts"

const long = [
  "Quarterly access review for contractors and external auditors",
  "Data retention policy for archived customer correspondence",
]

const areas = ["Billing", "Onboarding", "Security", "Support", "Research", "Hiring"]
const quarters = ["Q1", "Q2", "Q3", "Q4"]

const projects = [
  ...long,
  ...areas.flatMap((area) => quarters.map((quarter) => `${area} ${quarter}`)),
]

export function MenuLongList(): React.ReactElement {
  const [result, setResult] = React.useState("")
  const truncated = useTruncatedTooltip()

  return (
    <div className="flex flex-col items-start gap-related text-body">
      <Menu>
        <MenuTrigger render={<Button variant="filled" color="secondary" />}>Move task</MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Projects</MenuGroupLabel>
            {projects.map((project) => (
              <Tooltip key={project} {...truncated.root}>
                <TooltipTrigger
                  render={
                    <MenuItem onClick={() => setResult(`Moved to ${project}`)}>{project}</MenuItem>
                  }
                />
                <TooltipContent side="inline-end" className="max-w-64">
                  {project}
                </TooltipContent>
              </Tooltip>
            ))}
          </MenuGroup>
        </MenuContent>
      </Menu>
      <output className="min-h-6 text-muted-foreground">{result}</output>
    </div>
  )
}
