import { Dialog } from "@base-ui/react/dialog"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonLink, ButtonMedia } from "@/components/button.tsx"
import {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/tooltip.tsx"
import { useRichTooltip } from "@/hooks/use-rich-tooltip.ts"

/** Draws an open tooltip inside the specimen, so it scrolls under the site's header. */
export function InPlace({ children }: { children: React.ReactNode }): React.ReactElement {
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)
  return (
    <div ref={setNode}>
      {node === null ? null : (
        <Dialog.Root modal={false}>
          <Dialog.Portal keepMounted container={node}>
            {children}
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </div>
  )
}

export function OpenTooltip({
  label,
  icon,
  text = label,
  shortcut,
}: {
  label: string
  icon: IconSvgElement
  text?: string
  shortcut?: string
}): React.ReactElement {
  return (
    <div className="flex justify-center px-10 py-7">
      <Tooltip open>
        <TooltipTrigger
          render={<Button variant="ghost" aria-label={label} aria-keyshortcuts={shortcut} />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={icon} />
          </ButtonMedia>
        </TooltipTrigger>
        <InPlace>
          <TooltipContent shortcut={shortcut}>{text}</TooltipContent>
        </InPlace>
      </Tooltip>
    </div>
  )
}

export function InfoTrigger({ label }: { label: string }): React.ReactElement {
  const help = useRichTooltip()
  return (
    <RichTooltip {...help.root}>
      <RichTooltipTrigger {...help.trigger} render={<Button variant="ghost" aria-label={label} />}>
        <ButtonMedia>
          <HugeiconsIcon icon={InformationCircleIcon} />
        </ButtonMedia>
      </RichTooltipTrigger>
      <RichTooltipContent {...help.content}>
        <RichTooltipTitle>{label}</RichTooltipTitle>
        <RichTooltipDescription>A voided invoice cannot be sent.</RichTooltipDescription>
      </RichTooltipContent>
    </RichTooltip>
  )
}

export function OpenRichTooltip({
  title,
  description,
  link,
  children,
  inert = false,
  trigger,
}: {
  title: string
  description: string
  link?: string
  children?: React.ReactNode
  inert?: boolean
  trigger?: string
}): React.ReactElement {
  return (
    <div className="flex w-60 max-w-full justify-center pt-32 pb-2">
      <RichTooltip open>
        {trigger === undefined ? (
          <RichTooltipTrigger render={<Button variant="ghost" aria-label={title} />}>
            <ButtonMedia>
              <HugeiconsIcon icon={InformationCircleIcon} />
            </ButtonMedia>
          </RichTooltipTrigger>
        ) : (
          <RichTooltipTrigger render={<Button variant="filled" color="secondary" />}>
            {trigger}
          </RichTooltipTrigger>
        )}
        <InPlace>
          <RichTooltipContent initialFocus={false} finalFocus={false} inert={inert}>
            <RichTooltipTitle>{title}</RichTooltipTitle>
            <RichTooltipDescription>{description}</RichTooltipDescription>
            {link === undefined ? null : (
              <ButtonLink variant="inline" href="#billing-rules">
                {link}
              </ButtonLink>
            )}
            {children}
          </RichTooltipContent>
        </InPlace>
      </RichTooltip>
    </div>
  )
}
