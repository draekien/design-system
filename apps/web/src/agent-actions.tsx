import { AlertCircleIcon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import * as React from "react"
import { Button, ButtonLabel, ButtonLink, ButtonMedia } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"
import { siteBase } from "./markdown/links.ts"
import { useCopyStatus } from "./playground/use-copy-status.ts"

const indexDescription = "An index of the docs as Markdown"

const copyLabel = {
  idle: "Copy prompt",
  copied: "Copied",
  failed: "Copy failed",
} as const

const copyIcon = {
  idle: Copy01Icon,
  copied: Tick02Icon,
  failed: AlertCircleIcon,
} as const

const announcement = {
  idle: "",
  pending: "",
  copied: "Agent prompt copied",
  failed: "Your browser blocked the copy. Select the prompt below and copy it.",
} as const

function agentPrompt(origin: string): string {
  return `Read ${origin}${siteBase}/llms.txt, an index of this design system's docs as Markdown. Open the pages that match my task before you write UI code.`
}

export function DocsLink(): React.ReactElement {
  return (
    <ButtonLink
      variant="outline"
      className="h-10 px-5 font-semibold font-stretch-semi-expanded"
      render={<Link to="/playground" />}
    >
      Read docs
    </ButtonLink>
  )
}

export function AgentActions(): React.ReactElement {
  const descriptionId = React.useId()
  const [prompt, setPrompt] = React.useState("")
  const { state, copy: handleCopy } = useCopyStatus(
    async () => {
      const text = agentPrompt(window.location.origin)
      setPrompt(text)
      await navigator.clipboard.writeText(text)
    },
    { keepsFailure: true }
  )
  const { status } = state
  const shown = status === "pending" ? "idle" : status

  return (
    <div className="flex flex-col gap-related">
      <p className="text-sm leading-relaxed">
        Your coding agent can read{" "}
        <Tooltip>
          <TooltipTrigger
            render={
              <ButtonLink
                variant="inline"
                href={`${siteBase}/llms.txt`}
                aria-describedby={descriptionId}
              >
                llms.txt
              </ButtonLink>
            }
          />
          <TooltipContent>{indexDescription}</TooltipContent>
        </Tooltip>
        <span id={descriptionId} hidden>
          {indexDescription}
        </span>
        .
      </p>
      <div className="flex flex-wrap gap-related">
        <Button variant="hero" size="lg" onClick={handleCopy}>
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
        <DocsLink />
      </div>
      <p
        role="status"
        className={status === "failed" ? "text-error-foreground text-xs" : "sr-only"}
      >
        {announcement[status]}
      </p>
      {status === "failed" ? (
        <p className="select-all rounded-lg border bg-card p-3 text-xs leading-relaxed">{prompt}</p>
      ) : null}
    </div>
  )
}
