import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { useCopyStatus } from "./use-copy-status.ts"

export function Segmented({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <fieldset
      className={cn("inline-flex items-center gap-0.5 rounded-lg bg-muted p-0.5", className)}
    >
      <legend className="sr-only">{label}</legend>
      {children}
    </fieldset>
  )
}

export function ControlGroup({
  label,
  hint,
  children,
}: {
  label: string
  hint?: React.ReactNode
  children: React.ReactNode
}): React.ReactElement {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className="flex flex-col gap-2.5">
      <h2 id={id} className="font-medium text-muted-foreground text-xs">
        {label}
      </h2>
      {children}
      {hint === undefined ? null : (
        <p className="text-pretty text-muted-foreground text-xs leading-relaxed">{hint}</p>
      )}
    </section>
  )
}

export function CopyButton({
  text,
  label,
  className,
}: {
  text: string
  label: string
  className?: string
}): React.ReactElement {
  const { state, copy: handleCopy } = useCopyStatus(() => navigator.clipboard.writeText(text))
  const { status } = state

  return (
    <Button variant="ghost" size="sm" onClick={handleCopy} className={className}>
      <ButtonMedia>
        <HugeiconsIcon
          icon={status === "copied" ? Tick02Icon : Copy01Icon}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </ButtonMedia>
      <ButtonLabel aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Select and copy" : label}
      </ButtonLabel>
    </Button>
  )
}

export function InstallCommand({
  command,
  className,
  children = command,
}: {
  command: string
  className?: string
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border bg-card py-1 pr-1 pl-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04)]",
        className
      )}
    >
      <code className="min-w-0 flex-1 py-1.5 font-mono [overflow-wrap:anywhere] text-[0.8125rem]">
        <span aria-hidden="true" className="select-none text-muted-foreground">
          ${" "}
        </span>
        {children}
      </code>
      <CopyButton text={command} label="Copy" />
    </div>
  )
}

export function PageSection({
  id,
  title,
  description,
  children,
}: {
  id?: string
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}): React.ReactElement {
  const headingId = React.useId()
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex scroll-mt-8 flex-col gap-3 max-lg:scroll-mt-16"
    >
      <header>
        <h2 id={headingId} className="font-semibold text-lg tracking-tight">
          {title}
        </h2>
        {description === undefined ? null : (
          <p className="mt-0.5 max-w-lg text-pretty text-muted-foreground text-sm">{description}</p>
        )}
      </header>
      {children}
    </section>
  )
}
