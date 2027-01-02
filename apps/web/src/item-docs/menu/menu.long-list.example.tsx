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

  return (
    <div className="flex flex-col items-start gap-related text-body">
      <Menu>
        <MenuTrigger render={<Button variant="filled" color="secondary" />}>Move task</MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Projects</MenuGroupLabel>
            {projects.map((project) => (
              <MenuItem key={project} onClick={() => setResult(`Moved to ${project}`)}>
                {project}
              </MenuItem>
            ))}
          </MenuGroup>
        </MenuContent>
      </Menu>
      <output className="min-h-6 text-muted-foreground">{result}</output>
    </div>
  )
}
