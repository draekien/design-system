import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonVariants(): React.ReactElement {
  return (
    <div className="@container w-full text-body">
      <div className="flex @2xl:flex-row flex-col justify-center @2xl:divide-x @2xl:divide-y-0 divide-y *:py-2 @2xl:*:py-0">
        <Group title="Leading actions">
          <Variant name="primary">
            <Button>Send invoice</Button>
          </Variant>
          <Variant name="hero">
            <Button variant="hero">Get started</Button>
          </Variant>
        </Group>
        <Group title="Supporting actions">
          <Variant name="secondary">
            <Button color="secondary">Save draft</Button>
          </Variant>
          <Variant name="outline">
            <Button variant="outline">Preview</Button>
          </Variant>
          <Variant name="ghost">
            <Button variant="ghost">Duplicate</Button>
          </Variant>
        </Group>
        <Group title="Special actions">
          <Variant name="destructive">
            <Button color="destructive">Void</Button>
          </Variant>
          <Variant name="ghost destructive">
            <Button variant="ghost" color="destructive">
              Remove
            </Button>
          </Variant>
          <Variant name="inline">
            <Button variant="inline">Undo</Button>
          </Variant>
        </Group>
      </div>
    </div>
  )
}

function Group({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-related @2xl:px-3">
      <p aria-hidden="true" className="text-label text-muted-foreground">
        {title}
      </p>
      <ul aria-label={title} className="flex flex-wrap items-end justify-center gap-related">
        {children}
      </ul>
    </div>
  )
}

function Variant({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <li className="flex min-w-16 flex-col items-center gap-related">
      <span className="flex h-11 items-center">{children}</span>
      <code className="font-mono text-label text-muted-foreground">{name}</code>
    </li>
  )
}
