import { Menu } from "@base-ui/react/menu"
import {
  AlertCircleIcon,
  ArrowDown01Icon,
  Copy01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useLocation } from "@tanstack/react-router"
import * as React from "react"
import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"
import { menuItem, menuSurface } from "../lockups/shared/table.styles.ts"
import { markdownHref } from "../markdown/links.ts"
import { type CopyStatus, useCopyStatus } from "./use-copy-status.ts"

const copyLabel = {
  idle: "Copy Markdown",
  copied: "Copied",
  failed: "Copy failed",
} as const

const copyIcon = {
  idle: Copy01Icon,
  copied: Tick02Icon,
  failed: AlertCircleIcon,
} as const

const announcement: Readonly<Record<CopyStatus, string>> = {
  idle: "",
  pending: "",
  copied: "Page copied as Markdown",
  failed: "Your browser blocked the copy. Allow clipboard access, then try again.",
}

const loadFailureAnnouncement =
  "Could not load this page's Markdown. Check your connection, then try again."

const unsupportedAnnouncement =
  "This browser cannot copy here. Open the site over HTTPS in an up-to-date browser, then try again."

class LoadError extends Error {}

class UnsupportedError extends Error {}

function failureAnnouncement(error: unknown): string {
  if (error instanceof LoadError) {
    return loadFailureAnnouncement
  }
  return error instanceof UnsupportedError ? unsupportedAnnouncement : announcement.failed
}

async function fileBlob(href: string): Promise<Blob> {
  try {
    const response = await fetch(href)
    if (!response.ok) {
      throw new Error(`${response.status} for ${href}`)
    }
    return new Blob([await response.text()], { type: "text/plain" })
  } catch (error) {
    throw new LoadError(href, { cause: error })
  }
}

async function copyFile(href: string): Promise<void> {
  if (!("clipboard" in navigator && navigator.clipboard && "ClipboardItem" in window)) {
    throw new UnsupportedError(href)
  }
  const file = fileBlob(href)
  try {
    await navigator.clipboard.write([new ClipboardItem({ "text/plain": file })])
  } catch (error) {
    await file
    throw error
  }
}

export function PageMarkdownActions(): React.ReactElement {
  const page = useLocation({ select: (location) => location.pathname.replace(/\/$/, "") })
  return <Actions key={page} href={markdownHref(page)} />
}

function Actions({ href }: { href: string }): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  const { state, copy: handleCopy } = useCopyStatus(() => copyFile(href), { keepsFailure: true })
  const { status } = state
  const message =
    state.status === "failed" ? failureAnnouncement(state.error) : announcement[status]
  const shown = status === "pending" ? "idle" : status
  return (
    <div className="-ms-2.5 -me-2 flex flex-wrap justify-end py-0.5 pointer-coarse:-me-3.5 pointer-coarse:-mt-1 pointer-coarse:pt-0">
      <Button variant="ghost" loading={status === "pending"} onClick={handleCopy}>
        <ButtonMedia>
          <HugeiconsIcon icon={copyIcon[shown]} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel className="grid justify-items-start">
          {Object.entries(copyLabel).map(([key, label]) => (
            <span
              key={key}
              aria-hidden={key !== shown}
              className={cn("col-start-1 row-start-1", key !== shown && "invisible")}
            >
              {label}
            </span>
          ))}
        </ButtonLabel>
      </Button>
      <Menu.Root open={open} onOpenChange={setOpen}>
        <Tooltip disabled={open}>
          <TooltipTrigger
            render={
              <Menu.Trigger
                render={<Button variant="ghost" aria-label="More Markdown actions" />}
              />
            }
          >
            <ButtonMedia>
              <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={1.75} aria-hidden="true" />
            </ButtonMedia>
          </TooltipTrigger>
          <TooltipContent>More Markdown actions</TooltipContent>
        </Tooltip>
        <Menu.Portal>
          <Menu.Positioner side="bottom" align="end" sideOffset={4} className="z-popover">
            <Menu.Popup className={menuSurface}>
              <Menu.LinkItem href={href} closeOnClick className={menuItem}>
                View Markdown
              </Menu.LinkItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <p
        role="status"
        className={
          status === "failed"
            ? "w-0 min-w-full text-pretty text-start text-error-foreground text-xs"
            : "sr-only"
        }
      >
        <span className="block px-2.5">{message}</span>
      </p>
    </div>
  )
}
