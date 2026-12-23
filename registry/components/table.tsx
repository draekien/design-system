import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import * as React from "react"
import { Button, buttonClass } from "@/components/button"
import { Checkbox, type CheckboxProps } from "@/components/checkbox"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/cn"

/** The order of a sorted column. */
export type TableSortDirection = "ascending" | "descending"

const TableGridContext = React.createContext(false)

/** Props for {@link Table}. */
export type TableProps = useRender.ComponentProps<"table">

/**
 * A table for comparing values down a column, in place of shadcn/ui's `Table`.
 *
 * It holds no state: sort with `useSort` from `@/hooks/use-sort`, and wire selection, peek, expanded
 * rows and the keyboard model with `useTreegrid` from `@/hooks/use-treegrid`, which makes it a
 * treegrid whose body rows are one tab stop.
 * The table sorts, groups and loads nothing: render the rows in order, and only the children of
 * expanded rows.
 *
 * Screen readers announce the table by its `TableCaption`. Mark a column's `TableHead` and its
 * `TableCell`s alike with `narrow`, and keep hidden values in peek and on the row's page.
 */
export function Table({ render, className, ...props }: TableProps): React.ReactElement {
  const isGrid = props.role === "treegrid" || props.role === "grid"
  const element = useRender({
    defaultTagName: "table",
    render,
    state: { slot: "table" },
    props: mergeProps<"table">(
      { className: cn("w-full caption-top border-collapse text-sm", className) },
      props
    ),
  })

  return (
    <TableGridContext.Provider value={isGrid}>
      <div data-slot="table-container" className="@container relative w-full overflow-x-auto">
        {element}
      </div>
    </TableGridContext.Provider>
  )
}

/**
 * The table's name; screen readers announce the table by it. Hide it with `sr-only` when a heading
 * beside the table already names it.
 */
export function TableCaption({
  render,
  className,
  ...props
}: useRender.ComponentProps<"caption">): React.ReactElement {
  return useRender({
    defaultTagName: "caption",
    render,
    state: { slot: "table-caption" },
    props: mergeProps<"caption">(
      { className: cn("pb-2 text-left font-medium text-sm", className) },
      props
    ),
  })
}

/** A group of `TableColumn`s, placed after `TableCaption` and before `TableHeader`. */
export function TableColumnGroup({
  render,
  ...props
}: useRender.ComponentProps<"colgroup">): React.ReactElement {
  return useRender({
    defaultTagName: "colgroup",
    render,
    state: { slot: "table-column-group" },
    props,
  })
}

/** One column, or `span` columns, of a `TableColumnGroup`. */
export function TableColumn({
  render,
  ...props
}: useRender.ComponentProps<"col">): React.ReactElement {
  return useRender({ defaultTagName: "col", render, state: { slot: "table-column" }, props })
}

type Section = "head" | "body" | "foot"

const SectionContext = React.createContext<Section>("body")

/** The header rows, holding one `TableHead` per column. */
export function TableHeader({
  render,
  className,
  ...props
}: useRender.ComponentProps<"thead">): React.ReactElement {
  const element = useRender({
    defaultTagName: "thead",
    render,
    state: { slot: "table-header" },
    props: mergeProps<"thead">({ className }, props),
  })
  return <SectionContext.Provider value="head">{element}</SectionContext.Provider>
}

/** The body rows. */
export function TableBody({
  render,
  ...props
}: useRender.ComponentProps<"tbody">): React.ReactElement {
  const element = useRender({
    defaultTagName: "tbody",
    render,
    state: { slot: "table-body" },
    props,
  })
  return <SectionContext.Provider value="body">{element}</SectionContext.Provider>
}

/** Summary rows, such as totals, after the body. */
export function TableFooter({
  render,
  className,
  ...props
}: useRender.ComponentProps<"tfoot">): React.ReactElement {
  const element = useRender({
    defaultTagName: "tfoot",
    render,
    state: { slot: "table-footer" },
    props: mergeProps<"tfoot">({ className: cn("font-medium", className) }, props),
  })
  return <SectionContext.Provider value="foot">{element}</SectionContext.Provider>
}

type RowContextValue =
  | { kind: "static" }
  | { kind: "loading" }
  | { kind: "record" | "group"; nameId: string }

const RowContext = React.createContext<RowContextValue>({ kind: "static" })

const rowClass =
  "group/table-row relative isolate *:first:before:pointer-events-none *:first:before:absolute *:first:before:inset-0 *:first:before:-z-1"

const edgeRowClass =
  "relative isolate *:first:before:pointer-events-none *:first:before:absolute *:first:before:inset-0 *:first:before:-z-1 *:first:before:bg-muted"

const staticRowClass: Record<Exclude<Section, "body">, string> = {
  head: cn(edgeRowClass, "*:first:before:rounded-t-sm"),
  foot: cn(edgeRowClass, "*:first:before:rounded-b-sm"),
}

const gridRowClass =
  "has-data-[slot=table-row-link]:cursor-pointer data-opens:cursor-pointer outline-none focus-visible:*:first:before:inset-ring-2 focus-visible:*:first:before:inset-ring-ring data-peeked:not-focus-visible:*:first:before:inset-ring data-peeked:not-focus-visible:*:first:before:inset-ring-ring/40"

const gridRecordClass =
  "h-11 hover:*:first:before:bg-state-hover focus-visible:*:first:before:bg-state-hover data-peeked:*:first:before:bg-state-hover aria-selected:*:first:before:bg-state-hover aria-selected:hover:*:first:before:bg-state-active has-[[data-table-row-action]:focus-visible]:*:first:before:bg-state-hover"

/** Props for {@link TableRow} and {@link TableGroupRow}. */
export type TableRowProps = useRender.ComponentProps<"tr"> & {
  /** Set one higher than the parent record's level on its child rows. */
  level?: number | undefined
  /** Draws the row selected and tells screen readers it is; leave it unset on a row that cannot be selected. `useTreegridRow` sets it. */
  selected?: boolean | undefined
  /** Tells screen readers the row is expanded; leave it unset on a row without children. `useTreegridRow` sets it. */
  expanded?: boolean | undefined
  /** Draws the row as the one whose preview is open; `useTreegridRow` sets it. */
  peeked?: boolean | undefined
}

/** One row. In `TableBody` it is a record or a child row, and holds the record's parts. */
export function TableRow(props: TableRowProps): React.ReactElement {
  const section = React.useContext(SectionContext)
  return section === "body" ? <BodyRow kind="record" {...props} /> : <StaticRow {...props} />
}

function StaticRow({
  level: _level,
  selected: _selected,
  expanded: _expanded,
  peeked: _peeked,
  render,
  className,
  ...props
}: TableRowProps) {
  const section = React.useContext(SectionContext)
  return useRender({
    defaultTagName: "tr",
    render,
    state: { slot: "table-row" },
    props: mergeProps<"tr">(
      { className: cn(section === "body" ? rowClass : staticRowClass[section], className) },
      props
    ),
  })
}

function BodyRow({
  kind,
  level = 1,
  selected,
  expanded,
  peeked = false,
  render,
  className,
  ...props
}: TableRowProps & { kind: "record" | "group" }) {
  const isGrid = React.useContext(TableGridContext)
  const nameId = React.useId()
  const context = React.useMemo<RowContextValue>(() => ({ kind, nameId }), [kind, nameId])
  const element = useRender({
    defaultTagName: "tr",
    render,
    state: { slot: kind === "group" ? "table-group-row" : "table-row", peeked },
    props: mergeProps<"tr">(
      {
        "aria-level": isGrid ? level : undefined,
        "aria-labelledby": isGrid ? nameId : undefined,
        "aria-selected": selected,
        "aria-expanded": expanded,
        className: cn(
          rowClass,
          isGrid && gridRowClass,
          kind === "group"
            ? cn(
                "h-9 *:first:before:bg-muted/40 pointer-coarse:h-11",
                isGrid && "hover:*:first:before:bg-muted/70"
              )
            : isGrid && gridRecordClass,
          className
        ),
      },
      props
    ),
  })
  return <RowContext.Provider value={context}>{element}</RowContext.Provider>
}

/**
 * The header row of a group. Keep its counts and sums while the group is collapsed. Enter and Space
 * toggle it; render its rows after it only while it is expanded, and hide a group with no rows.
 */
export function TableGroupRow(props: TableRowProps): React.ReactElement {
  return <BodyRow kind="group" {...props} />
}

/** A placeholder row for loading; compose the same cells as the rows that replace it. */
export function TableRowLoading({
  render,
  className,
  ...props
}: useRender.ComponentProps<"tr">): React.ReactElement {
  const element = useRender({
    defaultTagName: "tr",
    render,
    state: { slot: "table-row-loading" },
    props: mergeProps<"tr">(
      { className: cn(rowClass, "h-11", className), "aria-hidden": true },
      props
    ),
  })
  return <RowContext.Provider value={{ kind: "loading" }}>{element}</RowContext.Provider>
}

/** How a column behaves when the table is narrow. */
export type TableNarrow = "keep" | "abbreviate" | "hide"

const narrowClass: Readonly<Record<TableNarrow, string>> = {
  keep: "",
  abbreviate:
    "@max-abbreviate:**:data-[abbreviation=long]:sr-only @max-abbreviate:**:data-[abbreviation=short]:inline",
  hide: "@max-abbreviate:**:data-[abbreviation=long]:sr-only @max-abbreviate:**:data-[abbreviation=short]:inline @max-hide:hidden",
}

/** Props for {@link TableHead} and {@link TableCell}. */
type CellOptions = {
  /** Set `"end"` on a numeric column. */
  align?: "start" | "end"
  /** Set on a column's `TableHead` and `TableCell`s alike. */
  narrow?: TableNarrow
}

function Bar({ className }: { className: string }) {
  return (
    <span
      className={cn("block h-2 rounded-sm bg-foreground/8 motion-safe:animate-pulse", className)}
    />
  )
}

function cellClass({ align = "start", narrow = "keep" }: CellOptions): string {
  return cn(
    "whitespace-nowrap px-2 align-middle",
    align === "end" && "text-right tabular-nums",
    narrowClass[narrow]
  )
}

/** Props for {@link TableHead}. */
export type TableHeadProps = Omit<useRender.ComponentProps<"th">, "align"> & CellOptions

/**
 * A header cell. In `TableHeader`, put a `TableSortButton` in it to sort by its column. In a body or
 * footer row it names the row; screen readers read a row by it, so hold the row's `TableRowLink` or
 * the group's name.
 */
export function TableHead({
  align,
  narrow,
  render,
  className,
  children,
  ...props
}: TableHeadProps): React.ReactElement {
  const section = React.useContext(SectionContext)
  const row = React.useContext(RowContext)
  const isColumnHeader = section === "head"

  return useRender({
    defaultTagName: "th",
    render,
    state: { slot: "table-head", align: align === "end" ? "end" : undefined },
    props: mergeProps<"th">(
      {
        scope: isColumnHeader ? "col" : "row",
        id: row.kind === "record" || row.kind === "group" ? row.nameId : undefined,
        className: cn(
          "text-left",
          cellClass({ align, narrow }),
          isColumnHeader
            ? "h-9 font-medium text-muted-foreground text-xs"
            : "font-normal has-data-[slot=table-row-link]:w-full has-data-[slot=table-row-link]:max-w-0",
          !isColumnHeader && row.kind === "loading" && "w-full max-w-0",
          className
        ),
        children:
          row.kind === "loading" && children !== undefined && children !== null ? (
            <Bar className="w-32 max-w-full" />
          ) : (
            children
          ),
      },
      props
    ),
  })
}

/** Props for {@link TableSortButton}. */
export type TableSortButtonProps = useRender.ComponentProps<"button"> & {
  /** The order while this column is the sorted one; `null` or unset while it is not. */
  direction?: TableSortDirection | null | undefined
}

/**
 * The button in a column's `TableHead` that sorts by the column, with an arrow showing the order.
 * Spread `useSortHeader(sort, column).buttonProps` on it to sort on a press, and
 * `useTreegridSortButton(grid)` to move between headers with ← →. In a table `useTreegrid` wires it
 * is not a tab stop while the table has rows: ↑ from the first row reaches it, so name that key in a
 * hint below the table.
 */
export function TableSortButton({
  direction = null,
  render,
  className,
  children,
  ...props
}: TableSortButtonProps): React.ReactElement {
  return useRender({
    defaultTagName: "button",
    render,
    state: { slot: "table-sort-button" },
    props: mergeProps<"button">(
      {
        type: "button",
        className: cn(
          "group/sort inline-flex min-h-6 cursor-pointer items-center gap-related rounded-sm font-medium outline-hidden hover:text-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ring [[data-align=end]_&]:flex-row-reverse pointer-coarse:min-h-11",
          direction !== null && "text-foreground",
          className
        ),
        children: (
          <>
            {children}
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className={cn(
                "size-3.5 shrink-0",
                direction === null &&
                  "invisible group-hover/sort:visible group-focus-visible/sort:visible pointer-coarse:visible",
                direction === "descending" && "rotate-180"
              )}
            >
              <path
                d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        ),
      },
      props
    ),
  })
}

/** Props for {@link TableCell}. */
export type TableCellProps = Omit<useRender.ComponentProps<"td">, "align"> & CellOptions

function isRowControl(children: React.ReactNode): boolean {
  return (
    React.isValidElement(children) &&
    (children.type === TableRowSelect || children.type === TableRowExpand)
  )
}

/** A data cell. */
export function TableCell({
  align,
  narrow,
  render,
  className,
  children,
  ...props
}: TableCellProps): React.ReactElement {
  const row = React.useContext(RowContext)
  const isGrid = React.useContext(TableGridContext)
  return useRender({
    defaultTagName: "td",
    render,
    state: { slot: "table-cell" },
    props: mergeProps<"td">(
      {
        role: isGrid ? "gridcell" : undefined,
        className: cn(cellClass({ align, narrow }), className),
        children:
          row.kind === "loading" &&
          children !== undefined &&
          children !== null &&
          !isRowControl(children) ? (
            <Bar className={cn("w-16", align === "end" && "ml-auto")} />
          ) : (
            children
          ),
      },
      props
    ),
  })
}

/** A line under a cell's value, drawn only on a narrow table; put a hidden column's value here. */
export function TableCellDetail({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "table-cell-detail" },
    props: mergeProps<"span">(
      { className: cn("block truncate text-muted-foreground text-xs @hide:hidden", className) },
      props
    ),
  })
}

function useBodyRowPart(part: string) {
  const row = React.useContext(RowContext)
  if (row.kind === "static") {
    throw new Error(
      `${part} must be rendered inside a TableRow in a TableBody, a TableGroupRow or a TableRowLoading.`
    )
  }
  return row
}

const controlClass = "flex size-6 shrink-0 items-center justify-center pointer-coarse:size-11"

/** Props for {@link TableRowSelect}. */
export type TableRowSelectProps = CheckboxProps & ControlLabelProps

type ControlLabelProps = Readonly<{
  /** The action in words, such as "Select"; screen readers hear it followed by the row's name, and its tooltip shows it. */
  label: string
  /** The key that does the same on the focused row, in `aria-keyshortcuts` syntax, such as "X"; its tooltip shows it. */
  shortcut?: string | undefined
}>

/**
 * The row's selection checkbox; a row without one cannot be selected. Spread
 * `useTreegridRow`'s `selectProps` on it. Screen readers hear its `label`, such as "Select" or
 * "Select group", and the row's name. It shows on row hover, on focus and while checked. In a
 * table `useTreegrid` wires it is not a tab stop: X or Shift+Space on the focused row toggles it.
 */
export function TableRowSelect({
  label,
  shortcut,
  className,
  ...props
}: TableRowSelectProps): React.ReactElement {
  const row = useBodyRowPart("TableRowSelect")
  const isGrid = React.useContext(TableGridContext)
  const labelId = React.useId()

  if (row.kind === "loading") {
    return <span data-slot="table-row-select" className={controlClass} />
  }

  return (
    <span
      data-slot="table-row-select"
      className={cn(
        controlClass,
        isGrid
          ? "invisible has-data-checked:visible has-data-indeterminate:visible pointer-coarse:visible group-hover/table-row:visible group-focus-visible/table-row:visible"
          : "opacity-0 has-focus-visible:opacity-100 has-data-checked:opacity-100 has-data-indeterminate:opacity-100 pointer-coarse:opacity-100 group-hover/table-row:opacity-100"
      )}
    >
      <span id={labelId} className="sr-only">
        {label}
      </span>
      <Tooltip>
        <TooltipTrigger
          render={
            <Checkbox
              {...(isGrid ? { tabIndex: -1 } : {})}
              aria-keyshortcuts={shortcut}
              aria-labelledby={`${labelId} ${row.nameId}`}
              className={className}
              {...props}
            />
          }
        />
        <TooltipContent shortcut={shortcut}>{label}</TooltipContent>
      </Tooltip>
    </span>
  )
}

/** Props for {@link TableRowExpand}. */
export type TableRowExpandProps = Omit<useRender.ComponentProps<"button">, "children" | "type"> &
  ControlLabelProps

/**
 * The chevron that shows or hides the row's children; render it only on a row that has children,
 * and spread `useTreegridRow`'s `expandProps` on it, which hold the `label` and `shortcut` for the
 * row's state, such as "Collapse" and "ArrowLeft" while it is expanded. Without `useTreegrid`, pass
 * them yourself. It points down while the row is expanded; screen readers hear the label, described
 * by the row's name. In
 * a table `useTreegrid` wires it is not a tab stop: → and ← on the focused row expand and collapse it.
 */
export function TableRowExpand({
  label,
  shortcut,
  render,
  disabled,
  className,
  ...props
}: TableRowExpandProps): React.ReactElement {
  const row = useBodyRowPart("TableRowExpand")
  const isGrid = React.useContext(TableGridContext)

  if (row.kind === "loading") {
    return <span data-slot="table-row-expand" className={controlClass} />
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={render}
        disabled={disabled}
        {...mergeProps<"button">(
          {
            tabIndex: isGrid ? -1 : undefined,
            "aria-label": label,
            "aria-keyshortcuts": shortcut,
            "aria-describedby": row.nameId,
            className: cn(
              controlClass,
              "cursor-pointer rounded-sm text-muted-foreground transition-colors hover:bg-state-active hover:text-foreground",
              className
            ),
          },
          props
        )}
        data-slot="table-row-expand"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 group-aria-expanded/table-row:rotate-90 motion-safe:transition-transform"
        >
          <path
            d="M6 3.5 10.5 8 6 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </TooltipTrigger>
      <TooltipContent shortcut={shortcut}>{label}</TooltipContent>
    </Tooltip>
  )
}

const actionMarker = { "data-table-row-action": "", "data-slot": "button", "data-variant": "ghost" }

const actionClass = cn(
  buttonClass({ variant: "ghost", size: "icon-sm" }),
  "text-muted-foreground opacity-0 hover:text-foreground focus-visible:opacity-100 aria-expanded:text-foreground aria-expanded:opacity-100 aria-pressed:text-foreground pointer-coarse:size-11 pointer-coarse:opacity-100 pointer-coarse:after:hidden group-hover/table-row:opacity-100 group-focus-visible/table-row:opacity-100 [&[aria-pressed]]:opacity-100"
)

/** Props for {@link TableRowAction}. */
export type TableRowActionProps = Omit<useRender.ComponentProps<"button">, "render" | "disabled"> &
  ControlLabelProps &
  (
    | { render?: undefined; disabled?: boolean | undefined }
    | {
        /** Set `disabled` on this element, not on the action. */
        render: useRender.ComponentProps<"button">["render"]
        disabled?: never
      }
  )

/**
 * The row's one action, a ghost icon button holding the icon you pass as children; put it in the
 * row's last `TableCell`, under a `TableHead` whose name only screen readers read. Render it as the
 * `render` of a menu, popover or dialog trigger, or pass a link through its own `render`; put more
 * than one action in a menu. In a table `useTreegrid` wires it is not a tab stop: Tab on the
 * focused row moves to it. Screen readers hear its label followed by the row's name.
 */
export function TableRowAction({
  label,
  shortcut,
  render,
  disabled,
  className,
  children,
  ref,
  ...props
}: TableRowActionProps): React.ReactElement {
  const row = useBodyRowPart("TableRowAction")
  const isGrid = React.useContext(TableGridContext)
  const labelId = React.useId()

  if (row.kind === "group") {
    throw new Error("TableRowAction must be rendered inside a TableRow or TableRowLoading.")
  }
  if (row.kind === "loading") {
    return <span className={controlClass} />
  }

  return (
    <Tooltip disabled={props["aria-expanded"] === true}>
      <TooltipTrigger
        render={render ?? <Button variant="ghost" size="icon-sm" aria-label={label} />}
        disabled={disabled}
        ref={ref}
        {...mergeProps<"button">(
          {
            "aria-labelledby": `${labelId} ${row.nameId}`,
            "aria-keyshortcuts": shortcut,
            className: cn(actionClass, className),
          },
          props,
          isGrid ? { tabIndex: -1 } : {}
        )}
        {...actionMarker}
      >
        <span id={labelId} className="sr-only">
          {label}
        </span>
        {children}
      </TooltipTrigger>
      <TooltipContent shortcut={shortcut}>{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * The link to the row's own page, holding the row's name. Pass your router's link through
 * `render`. In a table `useTreegrid` wires it is not a tab stop: the row is, Enter on the focused row
 * follows the link, and so does a click anywhere on the row except on its controls.
 */
export function TableRowLink({
  render,
  className,
  children,
  ...props
}: useRender.ComponentProps<"a">): React.ReactElement {
  const row = useBodyRowPart("TableRowLink")
  const isGrid = React.useContext(TableGridContext)
  const isLoading = row.kind === "loading"
  return useRender({
    defaultTagName: "a",
    render: isLoading ? <span /> : render,
    state: { slot: "table-row-link" },
    props: isLoading
      ? { className: "block", children: <Bar className="w-32 max-w-full" /> }
      : mergeProps<"a">(
          {
            tabIndex: isGrid ? -1 : undefined,
            className: cn(
              "block truncate font-medium",
              isGrid
                ? "outline-none"
                : "rounded-sm outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              className
            ),
            children,
          },
          props
        ),
  })
}
