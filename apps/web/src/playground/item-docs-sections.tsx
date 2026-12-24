// biome-ignore lint/correctness/noUnresolvedImports: the registry-jsdoc Vite plugin serves this virtual module
import registryJsdoc from "virtual:registry-jsdoc"
import { Tabs } from "@base-ui/react/tabs"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/registry/components/table.tsx"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import {
  type ApiFunction,
  type ApiPart,
  apiEntryId,
  type CompositionNode,
  consumerSource,
  type DocExample,
  type Usage,
} from "../components/item-docs.ts"
import { CodeBlock } from "./code-block.tsx"
import { Disclosure } from "./disclosure.tsx"
import { ItemPageLink } from "./item-page-link.tsx"
import { NoteText } from "./note-text.tsx"
import type { SectionTab } from "./playground-search.ts"
import { focusRing, inlineCode, textLink } from "./playground-styles.ts"
import { PreviewFrame } from "./preview-frame.tsx"
import { requireRegistryItem } from "./registry-items.ts"

export function UsageContent({ usage }: { usage: Usage }): React.ReactElement {
  return (
    <div className="flex flex-col gap-3">
      {[
        { fileName: "imports.tsx", code: usage.imports },
        { fileName: "usage.tsx", code: usage.code },
      ].map((block) => (
        <div key={block.fileName} className="overflow-hidden rounded-xl border">
          <CodeBlock code={block.code} fileName={block.fileName} />
        </div>
      ))}
      {usage.description === null ? null : (
        <p className="max-w-2xl text-pretty text-sm leading-relaxed">
          <NoteText text={usage.description} />
        </p>
      )}
    </div>
  )
}

function CompositionItem({ node }: { node: CompositionNode }): React.ReactElement {
  return (
    <li className="py-0.5">
      {node.item === null ? (
        node.name
      ) : (
        <ItemPageLink item={requireRegistryItem(node.item)} className={textLink}>
          {node.name}
        </ItemPageLink>
      )}
      {node.children.length === 0 ? null : (
        <ul className="ml-1.5 border-l pl-4">
          {node.children.map((child) => (
            <CompositionItem key={child.name} node={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

export function CompositionTree({ root }: { root: CompositionNode }): React.ReactElement {
  return (
    <ul
      aria-label="Composition"
      className="overflow-x-auto rounded-xl border bg-card p-4 font-mono text-[0.8125rem] leading-relaxed"
    >
      <CompositionItem node={root} />
    </ul>
  )
}

function ExampleFrame({ example }: { example: DocExample }): React.ReactElement {
  const [tab, setTab] = React.useState<SectionTab>("preview")
  return (
    <PreviewFrame
      label={`${example.title} example view`}
      tab={tab}
      onTabChange={setTab}
      code={consumerSource(example.source)}
      fileName={`${example.name}.tsx`}
      Preview={example.Preview}
      className="max-h-112 min-h-64"
    />
  )
}

function Example({ example }: { example: DocExample }): React.ReactElement {
  const headingId = React.useId()
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <header>
        <h3 id={headingId} className="font-medium text-sm">
          {example.title}
        </h3>
        <p className="mt-0.5 max-w-2xl text-pretty text-muted-foreground text-sm">
          <NoteText text={example.description} />
        </p>
      </header>
      <ExampleFrame example={example} />
    </section>
  )
}

export function ExampleList({
  examples,
}: {
  examples: ReadonlyArray<DocExample>
}): React.ReactElement {
  const idPrefix = React.useId()
  const [first] = examples
  if (first === undefined || examples.length === 1) {
    return (
      <div className="flex flex-col gap-8">
        {examples.map((example) => (
          <Example key={example.name} example={example} />
        ))}
      </div>
    )
  }
  return (
    <Tabs.Root
      defaultValue={first.name}
      orientation="vertical"
      className="grid items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]"
    >
      <Tabs.List activateOnFocus aria-label="Examples" className="flex flex-col gap-0.5">
        {examples.map((example) => (
          <Tabs.Tab
            key={example.name}
            value={example.name}
            aria-labelledby={`${idPrefix}-${example.name}-title`}
            aria-describedby={`${idPrefix}-${example.name}-description`}
            className={cn(
              "flex cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted data-active:bg-muted",
              focusRing
            )}
          >
            <span id={`${idPrefix}-${example.name}-title`} className="font-medium">
              {example.title}
            </span>
            <span
              id={`${idPrefix}-${example.name}-description`}
              className="text-pretty text-muted-foreground"
            >
              <NoteText text={example.description} />
            </span>
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {examples.map((example) => (
        <Tabs.Panel
          key={example.name}
          value={example.name}
          keepMounted
          className={cn("min-w-0 rounded-xl", focusRing)}
        >
          <ExampleFrame example={example} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}

const propCell = "whitespace-normal py-2.5 align-top"

function TypeText({ type }: { type: string }): React.ReactNode {
  return type.split(/(?<=[<.])/).map((piece, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the pieces of one fixed string never reorder
    <React.Fragment key={index}>
      {index > 0 ? <wbr /> : null}
      {piece}
    </React.Fragment>
  ))
}

function PropsTable({
  name,
  props,
  notes,
}: {
  name: string
  props: ReadonlyArray<[string, ApiPart["props"][string]]>
  notes: Readonly<Record<string, string>>
}): React.ReactElement {
  return (
    <div className="@container">
      <div className="overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)] @max-stack:overflow-visible @max-stack:border-0 @max-stack:bg-transparent">
        <Table layout="content">
          <TableCaption className="sr-only">{name} props</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-0">Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="w-0">Default</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {props.map(([name, prop]) => (
              <TableRow key={name}>
                <TableHead
                  pinned={{ side: "start", offset: 0 }}
                  className={cn(
                    propCell,
                    "whitespace-nowrap font-medium font-mono text-[0.8125rem] @max-stack:font-semibold @max-stack:text-sm"
                  )}
                >
                  {name}
                  {prop.required ? (
                    <span className="ml-1 font-normal font-sans text-muted-foreground text-xs">
                      required
                    </span>
                  ) : null}
                </TableHead>
                <TableCell
                  label="Type"
                  mono
                  className={cn(propCell, "wrap-anywhere text-[0.8125rem]")}
                >
                  <TypeText type={prop.type} />
                </TableCell>
                <TableCell
                  label="Default"
                  mono
                  className={cn(
                    propCell,
                    "text-[0.8125rem]",
                    prop.default === null && "@max-stack:hidden"
                  )}
                >
                  {prop.default ?? <span className="text-muted-foreground">—</span>}
                </TableCell>
                <TableCell
                  label="Description"
                  className={cn(propCell, "text-pretty", !notes[name] && "@max-stack:hidden")}
                >
                  <div className="min-w-64 @max-stack:min-w-0">
                    <NoteText text={notes[name] ?? ""} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function PartReference({ part, open }: { part: ApiPart; open: boolean }): React.ReactElement {
  const props = Object.entries(part.props)
  const notes = registryJsdoc[part.name]
  if (notes === undefined) {
    throw new Error(`No registry component exports ${part.name}.`)
  }
  const headingId = React.useId()
  return (
    <section
      id={apiEntryId(part.name)}
      aria-labelledby={headingId}
      className="flex scroll-mt-8 flex-col gap-2"
    >
      <h3 id={headingId} className="font-medium font-mono text-sm">
        {part.name}
      </h3>
      {notes.description === "" ? null : (
        <p className="max-w-2xl text-pretty text-sm">
          <NoteText text={notes.description} />
        </p>
      )}
      {props.length === 0 ? null : open ? (
        <PropsTable name={part.name} props={props} notes={notes.props} />
      ) : (
        <Disclosure label="Props" count={props.length}>
          <PropsTable name={part.name} props={props} notes={notes.props} />
        </Disclosure>
      )}
      <p className="text-muted-foreground text-sm">
        {props.length === 0 ? "Takes" : "Also takes"} every prop of{" "}
        {part.spreads.href === null ? (
          <code className={cn(inlineCode, "text-foreground")}>{part.spreads.label}</code>
        ) : (
          <a href={part.spreads.href} className={textLink}>
            <code className={inlineCode}>{part.spreads.label}</code>
          </a>
        )}
        .
      </p>
    </section>
  )
}

function FunctionReference({ fn }: { fn: ApiFunction }): React.ReactElement {
  const headingId = React.useId()
  return (
    <section
      id={apiEntryId(fn.name)}
      aria-labelledby={headingId}
      className="flex scroll-mt-8 flex-col gap-2"
    >
      <h3 id={headingId} className="font-medium font-mono text-sm">
        {fn.name}
      </h3>
      <pre className="overflow-x-auto rounded-xl border bg-card px-4 py-3 font-mono text-[0.8125rem]">
        {fn.signature}
      </pre>
      <p className="max-w-2xl text-pretty text-sm">
        <NoteText text={fn.description} />
      </p>
    </section>
  )
}

export function ApiReference({
  entries,
}: {
  entries: ReadonlyArray<ApiPart | ApiFunction>
}): React.ReactElement {
  const openPart = entries.find(
    (entry) => entry.kind === "part" && Object.keys(entry.props).length > 0
  )
  return (
    <div className="flex flex-col gap-8">
      {entries.map((entry) =>
        entry.kind === "part" ? (
          <PartReference key={entry.name} part={entry} open={entry === openPart} />
        ) : (
          <FunctionReference key={entry.name} fn={entry} />
        )
      )}
    </div>
  )
}
