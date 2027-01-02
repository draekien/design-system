import {
  ArrowUpRight01Icon,
  Copy01Icon,
  Delete02Icon,
  Mail01Icon,
  Money01Icon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import * as React from "react"

import { Button } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemLabel,
  MenuItemMedia,
  MenuLinkItem,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"

function Row({ icon, label }: Readonly<{ icon: IconSvgElement; label: string }>) {
  return (
    <>
      <MenuItemMedia>
        <HugeiconsIcon icon={icon} />
      </MenuItemMedia>
      <MenuItemLabel>{label}</MenuItemLabel>
    </>
  )
}

export function MenuRecordActions(): React.ReactElement {
  const [result, setResult] = React.useState("")

  return (
    <div className="flex flex-col items-start gap-related text-body">
      <Menu>
        <MenuTrigger render={<Button variant="filled" color="secondary" />}>
          Invoice actions
        </MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuGroupLabel>Invoice</MenuGroupLabel>
            <MenuItem onClick={() => setResult("Editing INV-2041")}>
              <Row icon={PencilEdit02Icon} label="Edit invoice" />
            </MenuItem>
            <MenuItem onClick={() => setResult("Duplicated INV-2041")}>
              <Row icon={Copy01Icon} label="Duplicate invoice" />
            </MenuItem>
            <MenuLinkItem href="#client">
              <Row icon={ArrowUpRight01Icon} label="Open client" />
            </MenuLinkItem>
          </MenuGroup>
          <Separator />
          <MenuGroup>
            <MenuGroupLabel>Payment</MenuGroupLabel>
            <MenuItem onClick={() => setResult("Recorded a payment on INV-2041")}>
              <Row icon={Money01Icon} label="Record payment" />
            </MenuItem>
            <MenuItem onClick={() => setResult("Reminder sent for INV-2041")}>
              <Row icon={Mail01Icon} label="Send reminder" />
            </MenuItem>
          </MenuGroup>
          <Separator />
          <MenuItem color="destructive" onClick={() => setResult("Deleted draft INV-2041")}>
            <Row icon={Delete02Icon} label="Delete draft" />
          </MenuItem>
        </MenuContent>
      </Menu>
      <output className="flex min-h-6 items-center gap-related text-muted-foreground">
        {result}
        {result === "Deleted draft INV-2041" ? (
          <Button variant="inline" onClick={() => setResult("Restored draft INV-2041")}>
            Undo
          </Button>
        ) : null}
      </output>
    </div>
  )
}
