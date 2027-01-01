import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/registry/components/table.tsx"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import type { Specification } from "../item-docs/specification.ts"
import { Anatomy } from "./anatomy.tsx"
import { ColorSwatch } from "./color-token.tsx"
import { NoteText } from "./note-text.tsx"
import { PageSection } from "./playground-controls.tsx"
import {
  colorHeads,
  colorName,
  colorOf,
  type SpecificationSectionId,
  specificationNav,
  tokensOf,
  tokenValue,
  tokenVariable,
  variantTableId,
  variantTableTitle,
} from "./specification-nav.ts"
import { TableFrame } from "./table-frame.tsx"

type Row = { key: string; cells: ReadonlyArray<React.ReactNode> }

const cell = "whitespace-normal py-2.5 align-middle"

export function DocTable({
  caption,
  columns,
  rows,
  compared = false,
  numeric = false,
  widths,
}: {
  caption: string
  columns: ReadonlyArray<string>
  rows: ReadonlyArray<Row>
  compared?: boolean
  numeric?: boolean
  widths?: ReadonlyArray<string | undefined>
}): React.ReactElement {
  const align = (index: number) => (numeric && index > 0 ? "end" : "start")
  return (
    <TableFrame cards={!compared}>
      <Table layout={compared ? "comparison" : "content"}>
        <TableCaption className="sr-only">{caption}</TableCaption>
        <TableHeader>
          <TableRow>
            {columns.map((column, index) => (
              <TableHead
                key={column}
                align={align(index)}
                className={widths?.[index]}
                pinned={index === 0 ? { side: "start", offset: 0 } : undefined}
              >
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              {row.cells.map((content, index) =>
                index === 0 ? (
                  <TableHead
                    // biome-ignore lint/suspicious/noArrayIndexKey: the columns never reorder
                    key={index}
                    pinned={{ side: "start", offset: 0 }}
                    className={cn(cell, "font-medium", compared && "whitespace-nowrap")}
                  >
                    {content}
                  </TableHead>
                ) : (
                  <TableCell
                    // biome-ignore lint/suspicious/noArrayIndexKey: the columns never reorder
                    key={index}
                    align={align(index)}
                    label={compared ? undefined : columns[index]}
                    className={cell}
                  >
                    {content}
                  </TableCell>
                )
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  )
}

function Code({
  children,
  className,
}: {
  children: string
  className?: string
}): React.ReactElement {
  return <code className={cn("font-mono text-xs", className)}>{children}</code>
}

const absent = <span className="text-muted-foreground">—</span>

function colorToken(className: string | null): React.ReactNode {
  if (className === null || className === "inherits") {
    return colorName(className)
  }
  const { token, opacity } = colorOf(className)
  const value =
    opacity === undefined
      ? `var(--${token})`
      : `color-mix(in oklab, var(--${token}) ${opacity}%, transparent)`
  return (
    <span className="inline-flex items-baseline gap-related">
      <span data-swatch={token} className="flex self-center">
        <ColorSwatch value={value} className="size-3 rounded-full" />
      </span>
      <Code className="whitespace-nowrap">{colorName(className)}</Code>
    </span>
  )
}

function contentFor(
  item: string,
  specification: Specification
): Readonly<Partial<Record<SpecificationSectionId, React.ReactNode>>> {
  const { variants, configurations, anatomy, color, states, measurements } = specification
  const colorColumn = specification.colorColumn ?? "Variant"
  const tokens = tokensOf(item)
  const sections: Partial<Record<SpecificationSectionId, React.ReactNode>> = {}

  if (variants !== undefined) {
    sections.variants = (
      <div className="flex flex-col gap-section">
        {variants.map(({ by, rows }) => (
          <div key={by} id={variantTableId(by)} className="flex scroll-mt-8 flex-col gap-2">
            <h3 className="font-medium text-sm">{variantTableTitle(by)}</h3>
            <DocTable
              caption={variantTableTitle(by)}
              widths={["w-44", "w-80"]}
              columns={[by, "Specimen", "Use"]}
              rows={rows.map(({ name, use, Specimen }) => ({
                key: name,
                cells: [
                  name.includes("=") ? (
                    <Code key="name" className="whitespace-normal">
                      {name}
                    </Code>
                  ) : (
                    name
                  ),
                  <div
                    key="specimen"
                    className="flex flex-wrap items-center gap-related pointer-coarse:gap-hit-coarse-gap"
                  >
                    <Specimen />
                  </div>,
                  use,
                ],
              }))}
            />
          </div>
        ))}
      </div>
    )
  }
  if (configurations !== undefined) {
    sections.configurations = (
      <DocTable
        caption="Configurations"
        columns={["Setting", "Values", "Not available with"]}
        rows={configurations.map(({ setting, values, unavailable }) => ({
          key: setting,
          cells: [
            setting,
            <NoteText key="values" text={values} />,
            unavailable === null ? absent : <NoteText key="not" text={unavailable} />,
          ],
        }))}
      />
    )
  }
  if (anatomy !== undefined) {
    sections.anatomy = <Anatomy anatomy={anatomy} />
  }
  if (color !== undefined) {
    sections.color = (
      <DocTable
        caption="Color"
        compared
        columns={[colorColumn, ...colorHeads(specification)]}
        rows={color.map((row) => ({
          key: row.name,
          cells: [
            <Code key="name" className="whitespace-normal">
              {row.name}
            </Code>,
            colorToken(row.container),
            colorToken(row.label),
            colorToken(row.border),
          ],
        }))}
      />
    )
  }
  if (states !== undefined) {
    sections.states = (
      <ul
        className={cn(
          "grid gap-related",
          specification.wideStates === true
            ? "grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))]"
            : "grid-cols-[repeat(auto-fill,minmax(11rem,1fr))]"
        )}
      >
        {states.map(({ name, change, Specimen }) => (
          <li
            key={name}
            className="flex flex-col gap-1 rounded-lg border bg-card p-3 [--tabs-surface:var(--card)]"
          >
            <div inert className="flex min-h-14 items-center justify-center">
              <Specimen />
            </div>
            <h3 className="font-medium text-sm">{name}</h3>
            {change === null ? null : (
              <p className="text-pretty text-muted-foreground text-xs">
                <NoteText text={change} />
              </p>
            )}
          </li>
        ))}
      </ul>
    )
  }
  if (measurements !== undefined) {
    sections.measurements = (
      <DocTable
        caption="Measurements"
        compared
        numeric
        columns={[measurements.heading ?? "Size", ...measurements.columns]}
        rows={measurements.rows.map((row) => ({
          key: row.name,
          cells: [
            <Code key="name">{row.name}</Code>,
            ...row.cells.map((value) => value?.value ?? absent),
          ],
        }))}
      />
    )
  }
  if (tokens !== undefined) {
    sections.tokens = (
      <DocTable
        caption="Tokens"
        columns={["Token", "Value"]}
        rows={Object.entries(tokens).map(([name, token]) => ({
          key: name,
          cells: [<Code key="name">{tokenVariable(item, name)}</Code>, tokenValue(token)],
        }))}
      />
    )
  }
  return sections
}

export function SpecificationSections({
  item,
  specification,
}: {
  item: string
  specification: Specification
}): React.ReactElement {
  const content = contentFor(item, specification)
  return (
    <>
      {specificationNav(item, specification).map(({ id, label }) => (
        <PageSection key={id} id={id} title={label}>
          {content[id]}
        </PageSection>
      ))}
    </>
  )
}
