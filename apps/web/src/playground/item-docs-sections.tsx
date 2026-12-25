// biome-ignore lint/correctness/noUnresolvedImports: the registry-jsdoc Vite plugin serves this virtual module
import registryJsdoc from "virtual:registry-jsdoc"
import { Tabs } from "@base-ui/react/tabs"
import { Switch } from "@workspace/registry/components/switch.tsx"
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
  type ExampleStates,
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
import { TableFrame } from "./table-frame.tsx"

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
        <p className="max-w-lg text-pretty text-sm leading-relaxed">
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

const narrowQuery = "(width < 64rem)"

function subscribeNarrow(onChange: () => void): () => void {
  const query = window.matchMedia(narrowQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function useIsPickerRow(): boolean {
  return React.useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(narrowQuery).matches,
    () => false
  )
}

const stateLabels = { loading: "Loading", disabled: "Disabled" } as const

function ExampleFrame({ example }: { example: DocExample }): React.ReactElement {
  const [tab, setTab] = React.useState<SectionTab>("preview")
  const [on, setOn] = React.useState<ExampleStates>({})
  return (
    <PreviewFrame
      label={`${example.title} example view`}
      tab={tab}
      onTabChange={setTab}
      code={consumerSource(example.source)}
      fileName={`${example.name}.tsx`}
      Preview={example.Preview}
      previewProps={on}
      side={
        example.states === undefined ? null : (
          <fieldset className="absolute top-3 right-3 z-raised flex w-40 flex-col max-sm:top-auto max-sm:bottom-3 gap-run rounded-lg border bg-card p-1 shadow-popover">
            <legend className="sr-only">{example.title} states</legend>
            {example.states.map((state) => (
              // biome-ignore lint/a11y/noLabelWithoutControl: Switch renders the control
              <label
                key={state}
                className="flex min-h-8 items-center justify-between gap-related px-2 text-sm pointer-coarse:min-h-hit-coarse"
              >
                {stateLabels[state]}
                <Switch
                  checked={on[state] === true}
                  onCheckedChange={(checked) => setOn((prev) => ({ ...prev, [state]: checked }))}
                />
              </label>
            ))}
          </fieldset>
        )
      }
      fill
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
        <p className="mt-0.5 max-w-lg text-pretty text-muted-foreground text-sm">
          <NoteText text={example.description} />
        </p>
      </header>
      <ExampleFrame example={example} />
    </section>
  )
}

export function ExampleList({
  examples,
  heading,
  selected,
  onSelect,
}: {
  examples: ReadonlyArray<DocExample>
  heading?: React.ReactNode
  /** The `name` of the example to show; the list keeps its own choice when left out. */
  selected?: string | undefined
  onSelect?: ((name: string) => void) | undefined
}): React.ReactElement {
  const [chosen, setChosen] = React.useState<string | null>(null)
  const [opened, setOpened] = React.useState<ReadonlySet<string>>(new Set())
  const isRow = useIsPickerRow()
  const descriptionId = React.useId()
  const [first] = examples
  if (first === undefined || examples.length === 1) {
    return (
      <div className="flex flex-col gap-8">
        {heading}
        {examples.map((example) => (
          <Example key={example.name} example={example} />
        ))}
      </div>
    )
  }
  const wanted = onSelect === undefined ? chosen : selected
  const shown = examples.find((example) => example.name === wanted) ?? first
  if (!opened.has(shown.name)) {
    setOpened(new Set(opened).add(shown.name))
  }
  return (
    <Tabs.Root
      value={shown.name}
      onValueChange={(name: string) => {
        setChosen(name)
        onSelect?.(name)
      }}
      orientation={isRow ? "horizontal" : "vertical"}
      className="grid gap-x-4 gap-y-2 lg:grid-cols-[10rem_minmax(0,1fr)]"
    >
      {heading === undefined ? null : (
        <div className="self-end lg:col-start-1 lg:row-start-1">{heading}</div>
      )}
      <Tabs.List
        activateOnFocus
        aria-label="Examples"
        className="relative flex flex-wrap content-start gap-0.5 lg:col-start-1 lg:row-start-2 lg:max-h-[75dvh] lg:flex-col lg:self-start lg:flex-nowrap lg:overflow-y-auto"
      >
        {examples.map((example) => (
          <Tabs.Tab
            key={example.name}
            value={example.name}
            className={cn(
              "shrink-0 cursor-pointer rounded-lg px-3 py-2 text-left font-medium text-sm transition-colors hover:bg-muted data-active:bg-state-active pointer-coarse:min-h-hit-coarse",
              focusRing
            )}
          >
            {example.title}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      <p
        id={descriptionId}
        className="max-w-lg self-end text-pretty text-muted-foreground text-sm lg:col-start-2 lg:row-start-1"
      >
        <NoteText text={shown.description} />
      </p>
      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        {examples.map((example) => (
          <Tabs.Panel
            key={example.name}
            value={example.name}
            keepMounted
            aria-describedby={descriptionId}
            className={cn("rounded-xl", focusRing)}
          >
            {opened.has(example.name) ? <ExampleFrame example={example} /> : null}
          </Tabs.Panel>
        ))}
      </div>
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
    <TableFrame cards>
      <Table layout="content">
        <TableCaption className="sr-only">{name} props</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0">Prop</TableHead>
            <TableHead className="w-48">Type</TableHead>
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
    </TableFrame>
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
        <p className="max-w-lg text-pretty text-sm">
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
      <p className="max-w-lg text-pretty text-sm">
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
