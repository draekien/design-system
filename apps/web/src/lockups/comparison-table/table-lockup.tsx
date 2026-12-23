import { Collapsible } from "@base-ui/react/collapsible"
import { Menu } from "@base-ui/react/menu"
import { ArrowLeft01Icon, ArrowRight01Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import {
  type InvoiceStatus,
  type SampleInvoice,
  type SampleInvoiceLine,
  sampleInvoices,
} from "@workspace/fixtures/invoices.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import { Button, ButtonAddon, buttonClass } from "@workspace/registry/components/button.tsx"
import { CardDescription, CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import { Figure } from "@workspace/registry/components/figure.tsx"
import { Meter } from "@workspace/registry/components/meter.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import {
  Status,
  StatusMedia,
  type StatusMediaProps,
  StatusName,
} from "@workspace/registry/components/status.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableCellDetail,
  TableGroupRow,
  TableHead,
  TableHeader,
  type TableHeadProps,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowLoading,
  TableRowSelect,
  TableSortButton,
} from "@workspace/registry/components/table.tsx"
import * as React from "react"
import { flushSync } from "react-dom"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { type ConfirmActionProps, useConfirmAction } from "@/hooks/use-confirm-action.ts"
import { useSortHeader } from "@/hooks/use-sort.ts"
import {
  type TreegridRowState,
  useTreegridGroupRow,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"
import { cn } from "@/lib/cn.ts"
import { type ActionResult, type ActionResultHandle, ActionResultLine } from "../action-result.tsx"
import { ConsequenceDialog } from "../consequence-dialog.tsx"
import { Kbd } from "../kbd.tsx"
import { keepUndoable } from "../keep-undoable.ts"
import { textLink } from "../lockup-styles.ts"
import {
  type Column,
  columnLabel,
  compareLines,
  dueClass,
  formatAmount,
  formatPaid,
  groupLineCount,
  groupSum,
  groupValue,
  invoiceCount,
  isColumn,
  linesOf,
  paidFormat,
  type RowState,
  readDue,
  remindableCount,
  type Sort,
  type StatusGroup,
  shownColumns,
  sorted,
  statusGroups,
  statusLabel,
} from "./table-model.ts"
import type { TablePart } from "./table-parts.ts"
import {
  controlCell,
  firstColumnInset,
  menuDivider,
  menuItem,
  menuSurface,
  tableSurface,
} from "./table-styles.ts"
import { type TableWiring, useTableWiring } from "./table-wiring.ts"

const defaultSort: Sort = { column: "due", direction: "ascending" }

const HiddenPartsContext = React.createContext<ReadonlySet<TablePart>>(new Set())

/** Hides the given parts in every table row rendered inside it. */
export function TableParts({
  hidden,
  children,
}: {
  hidden: ReadonlySet<TablePart>
  children: React.ReactNode
}): React.ReactElement {
  return <HiddenPartsContext.Provider value={hidden}>{children}</HiddenPartsContext.Provider>
}

function useShown() {
  const hidden = React.useContext(HiddenPartsContext)
  return (part: TablePart) => !hidden.has(part)
}

function useColumnSpan(isSelectable: boolean) {
  const hidden = React.useContext(HiddenPartsContext)
  return shownColumns(hidden).length + (isSelectable ? 2 : 1)
}

/** The invoices table lockup in one fixture state. */
export function TableLockup({
  state,
  invoices = sampleInvoices,
}: {
  state: FixtureState
  invoices?: ReadonlyArray<SampleInvoice>
}): React.ReactElement {
  switch (state) {
    case "error":
      return <TableError />
    case "loading":
      return <LoadingInvoices invoices={invoices} />
    case "loaded":
    case "partial":
    case "no-permission":
      return <Invoices key={state} state={state} invoices={invoices} />
  }
}

function Invoices({
  state,
  invoices,
}: {
  state: RowState
  invoices: ReadonlyArray<SampleInvoice>
}) {
  const shown = useShown()
  const hidden = React.useContext(HiddenPartsContext)
  const [chosenSort, setSort] = React.useState<Sort>(defaultSort)
  const sort: Sort = shownColumns(hidden).includes(chosenSort.column)
    ? chosenSort
    : { column: "customer", direction: "ascending" }
  const [expandedValues, setExpandedValues] = React.useState<ReadonlyArray<string>>(() =>
    statusGroups(invoices, defaultSort).map((group) => groupValue(group.status))
  )
  const [selectedValues, setSelectedValues] = React.useState<ReadonlyArray<string>>([])
  const [peekValue, setPeekValue] = React.useState<string | null>(null)
  const [openValue, setOpenValue] = React.useState<string | null>(null)
  const [retriedValues, setRetriedValues] = React.useState<ReadonlyArray<string>>([])
  const [announcement, setAnnouncement] = React.useState("")
  const [result, setResult] = React.useState<ActionResult | null>(null)
  const resultRef = React.useRef<ActionResultHandle | null>(null)
  const latestSelection = React.useRef(selectedValues)
  React.useLayoutEffect(() => {
    latestSelection.current = selectedValues
  }, [selectedValues])
  const sortId = React.useId()
  const hintId = React.useId()
  const inlinePeekId = React.useId()
  const panelPeekId = React.useId()
  const isSelectable = state !== "no-permission" && shown("select")
  const columnSpan = useColumnSpan(isSelectable)
  const groups = statusGroups(invoices, sort)
  const peeked = invoices.find((invoice) => invoice.id === peekValue) ?? null
  const opened = invoices.find((invoice) => invoice.id === openValue) ?? null
  const table = useTableWiring({
    isSelectable,
    sort,
    onSortChange: handleSortChange,
    expandedValues,
    onExpandedValuesChange: handleExpandedValuesChange,
    selectedValues,
    onSelectedValuesChange: handleSelectedValuesChange,
    peekValue,
    onPeekValueChange: handlePeekValueChange,
  })

  function handleSelectedValuesChange(values: ReadonlyArray<string>) {
    setSelectedValues(values)
    setResult(keepUndoable)
  }

  function focusRow(value: string) {
    table.grid.rovingFocus.focus(value)
  }

  function handleBack(value: string) {
    flushSync(() => setOpenValue(null))
    focusRow(value)
  }

  function handleExpandedValuesChange(next: ReadonlyArray<string>) {
    const opening = next.find((value) => !expandedValues.includes(value))
    if (
      opening !== undefined &&
      !opening.startsWith("group:") &&
      linesState(opening) === "partial"
    ) {
      const text = `Lines for ${opening} could not load`
      setAnnouncement((previous) => (previous === text ? `${text}.` : text))
    }
    setExpandedValues(next)
  }

  function handleSortChange(next: { column: string; direction: Sort["direction"] }) {
    if (isColumn(next.column)) {
      setSort({ column: next.column, direction: next.direction })
    }
  }

  function handlePeekValueChange(next: string | null) {
    if (next === null || invoices.some((invoice) => invoice.id === next)) {
      setPeekValue(next)
    }
  }

  function linesState(value: string): RowState {
    return retriedValues.includes(value) ? "loaded" : state
  }

  function handleRetry(value: string) {
    setRetriedValues((previous) => [...previous, value])
    setAnnouncement("")
  }

  function handleOpen(value: string) {
    setOpenValue(value)
  }

  function handleClosePeek() {
    if (peekValue !== null) {
      focusRow(peekValue)
    }
    setPeekValue(null)
  }

  function handleClearSelection() {
    setSelectedValues([])
    const activeValue = table.grid.rovingFocus.getActiveValue()
    if (activeValue !== null) {
      focusRow(activeValue)
    }
  }

  return (
    <>
      {opened !== null && (
        <InvoicePage
          invoice={opened}
          state={linesState(opened.id)}
          onBack={() => handleBack(opened.id)}
          onRetry={() => handleRetry(opened.id)}
        />
      )}
      <div
        hidden={opened !== null}
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] items-start gap-section",
          peeked !== null && "lg:grid-cols-[minmax(0,1fr)_20rem]"
        )}
      >
        <div className={tableSurface}>
          <Table {...table.grid.getTableProps()} aria-describedby={`${sortId} ${hintId}`}>
            <TableCaption className="sr-only">Invoices</TableCaption>
            <TableHeader>
              <InvoiceHeaderRow table={table} isSelectable={isSelectable} />
            </TableHeader>
            <TableBody>
              {groups.map((group) => (
                <React.Fragment key={group.status}>
                  <InvoiceGroupRow table={table} group={group} isSelectable={isSelectable} />
                  {expandedValues.includes(groupValue(group.status))
                    ? group.invoices.map((invoice) => (
                        <React.Fragment key={invoice.id}>
                          <InvoiceRow
                            table={table}
                            invoice={invoice}
                            isSelectable={isSelectable}
                            peekIds={
                              peekValue === invoice.id
                                ? `${inlinePeekId} ${panelPeekId}`
                                : undefined
                            }
                            onOpen={handleOpen}
                          />
                          {shown("child-rows") && expandedValues.includes(invoice.id) ? (
                            <InvoiceChildRows
                              table={table}
                              invoice={invoice}
                              sort={sort}
                              state={linesState(invoice.id)}
                              isSelectable={isSelectable}
                              onRetry={() => {
                                handleRetry(invoice.id)
                                focusRow(invoice.id)
                              }}
                            />
                          ) : null}
                          {peekValue === invoice.id ? (
                            <tr className="lg:hidden">
                              <td
                                id={inlinePeekId}
                                colSpan={columnSpan}
                                className="bg-foreground/4 p-3 text-sm"
                              >
                                <PeekContent
                                  invoice={invoice}
                                  onOpen={handleOpen}
                                  onClose={handleClosePeek}
                                />
                              </td>
                            </tr>
                          ) : null}
                        </React.Fragment>
                      ))
                    : null}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
          <InvoicesFooter
            state={state}
            count={invoices.length}
            sort={sort}
            sortId={sortId}
            hintId={hintId}
            isSelectable={isSelectable}
            result={
              <ActionResultLine
                ref={resultRef}
                result={result}
                onUndo={setResult}
                className="font-medium text-foreground"
              />
            }
          />
          <p role="status" className="sr-only">
            {announcement}
          </p>
        </div>
        {peeked === null ? null : (
          <aside
            id={panelPeekId}
            aria-label="Peek"
            className="hidden rounded-lg border bg-card p-3 text-card-foreground text-sm lg:sticky lg:top-section lg:block"
          >
            <PeekContent invoice={peeked} onOpen={handleOpen} onClose={handleClosePeek} />
          </aside>
        )}
      </div>
      {isSelectable && opened === null ? (
        <SelectionBar
          count={selectedValues.length}
          reminderCount={remindableCount(invoices, selectedValues)}
          onClear={handleClearSelection}
          onResult={(next) => {
            flushSync(() => {
              setResult(next)
              if (latestSelection.current === selectedValues) {
                handleClearSelection()
              }
            })
            if (next.kind === "undoable" || document.activeElement === document.body) {
              resultRef.current?.focus()
            }
          }}
        />
      ) : null}
    </>
  )
}

function handleLoadingSortChange() {}

function LoadingInvoices({ invoices }: { invoices: ReadonlyArray<SampleInvoice> }) {
  const isSelectable = useShown()("select")
  const table = useTableWiring({
    isSelectable: false,
    sort: defaultSort,
    onSortChange: handleLoadingSortChange,
  })
  return (
    <div className={tableSurface}>
      <Table {...table.grid.getTableProps()} aria-busy="true">
        <TableCaption className="sr-only">Invoices, loading</TableCaption>
        <TableHeader>
          <InvoiceHeaderRow table={table} isSelectable={isSelectable} />
        </TableHeader>
        <TableBody>
          {statusGroups(invoices, defaultSort).map((group) => (
            <React.Fragment key={group.status}>
              <LoadingGroupRow />
              {group.invoices.map((invoice) => (
                <LoadingInvoiceRow key={invoice.id} />
              ))}
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
      <p
        role="status"
        className={cn(
          "flex min-h-11 items-center pr-2 text-muted-foreground text-xs",
          firstColumnInset(isSelectable)
        )}
      >
        Loading {invoiceCount(invoices.length)}…
      </p>
    </div>
  )
}

type ColumnHeadProps = Omit<TableHeadProps, "children"> & { column: Column }

function ColumnHead({
  table,
  column,
  ...props
}: ColumnHeadProps & { table: TableWiring | undefined }) {
  return table === undefined ? (
    <TableHead {...props}>{columnLabel[column]}</TableHead>
  ) : (
    <WiredColumnHead table={table} column={column} {...props} />
  )
}

function WiredColumnHead({ table, column, ...props }: ColumnHeadProps & { table: TableWiring }) {
  const header = useSortHeader(table.sort, column)
  const sortButtonProps = useTreegridSortButton(table.grid)
  return (
    <TableHead {...header.headerProps} {...props}>
      <TableSortButton direction={header.direction} {...header.buttonProps} {...sortButtonProps}>
        {columnLabel[column]}
      </TableSortButton>
    </TableHead>
  )
}

function expandLabel(isExpanded: boolean) {
  return isExpanded
    ? { label: "Collapse", shortcut: "ArrowLeft" }
    : { label: "Expand", shortcut: "ArrowRight" }
}

/** The column header row: one header per column, sortable when `table` is passed. */
export function InvoiceHeaderRow({
  table,
  isSelectable,
  anchors,
}: {
  table?: TableWiring
  isSelectable: boolean
  anchors?: { column?: number }
}): React.ReactElement {
  const shown = useShown()
  return (
    <TableRow>
      {isSelectable ? (
        <TableHead className={controlCell}>
          <span className="sr-only">Selected</span>
        </TableHead>
      ) : null}
      <TableHead className={controlCell}>
        <span className="sr-only">Expand</span>
      </TableHead>
      {shown("invoice") ? (
        <ColumnHead table={table} column="invoice" narrow="hide" className="min-w-20" />
      ) : null}
      <ColumnHead table={table} column="customer" className="w-full" />
      {shown("lines") ? (
        <ColumnHead table={table} column="lines" align="end" narrow="hide" className="min-w-20" />
      ) : null}
      <ColumnHead
        table={table}
        column="amount"
        align="end"
        className="min-w-32"
        data-anchor={anchors?.column}
      />
      {shown("paid") ? (
        <ColumnHead table={table} column="paid" align="end" narrow="hide" className="min-w-20" />
      ) : null}
      {shown("due") ? (
        <ColumnHead table={table} column="due" narrow="hide" className="min-w-32 pr-3" />
      ) : null}
    </TableRow>
  )
}

export type GroupAnchors = {
  row?: number
  select?: number
  toggle?: number
  name?: number
  sum?: number
}

const statusFill: Readonly<Record<InvoiceStatus, StatusMediaProps["fill"]>> = {
  draft: "none",
  sent: "half",
  paid: "full",
}

type GroupRowProps = {
  group: StatusGroup
  isSelectable: boolean
  anchors?: GroupAnchors
  className?: string
}

/** A status group's header row: its status and count, and its line and amount sums. */
export function InvoiceGroupRow({
  table,
  ...props
}: GroupRowProps & { table?: TableWiring }): React.ReactElement {
  return table === undefined ? (
    <GroupRowView {...props} />
  ) : (
    <WiredGroupRow table={table} {...props} />
  )
}

function WiredGroupRow({ table, ...props }: GroupRowProps & { table: TableWiring }) {
  const value = groupValue(props.group.status)
  const values = props.group.invoices.map((invoice) => invoice.id)
  const row = useTreegridGroupRow(table.grid, value, values, {
    selectable: props.isSelectable,
  })
  return <GroupRowView {...props} row={row} />
}

function GroupRowView({
  group,
  isSelectable,
  anchors,
  className,
  row,
}: GroupRowProps & {
  row?: TreegridRowState
}): React.ReactElement {
  const shown = useShown()
  return (
    <TableGroupRow {...row?.rowProps} data-anchor={anchors?.row} className={className}>
      {isSelectable ? (
        <TableCell className={controlCell} data-anchor={anchors?.select}>
          <TableRowSelect label="Select group" {...row?.selectProps} />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} data-anchor={anchors?.toggle}>
        <TableRowExpand {...(row?.expandProps ?? expandLabel(false))} />
      </TableCell>
      <TableHead data-anchor={anchors?.name} className="relative w-0">
        <span className="absolute inset-y-0 left-2 flex items-center gap-related whitespace-nowrap">
          <Status className="font-medium">
            <StatusMedia fill={statusFill[group.status]} />
            <StatusName>{statusLabel[group.status]}</StatusName>
          </Status>
          <span className="text-muted-foreground text-xs tabular-nums">
            <span aria-hidden="true">{group.invoices.length}</span>
            <span className="sr-only">{invoiceCount(group.invoices.length)}</span>
          </span>
        </span>
      </TableHead>
      {shown("invoice") ? <TableCell narrow="hide" /> : null}
      {shown("lines") ? (
        <TableCell align="end" narrow="hide">
          {groupLineCount(group)}
          <span className="sr-only"> lines</span>
        </TableCell>
      ) : null}
      <TableCell align="end" data-anchor={anchors?.sum}>
        <span className="sr-only">total </span>
        {formatAmount(groupSum(group))}
      </TableCell>
      {shown("paid") ? <TableCell narrow="hide" /> : null}
      {shown("due") ? <TableCell narrow="hide" /> : null}
    </TableGroupRow>
  )
}

export type InvoiceAnchors = {
  row?: number
  select?: number
  expand?: number
  link?: number
  reads?: number
}

type InvoiceRowProps = {
  invoice: SampleInvoice
  isSelectable: boolean
  peekIds?: string
  cardOpen?: boolean
  cardContainer?: HTMLElement | null
  anchors?: InvoiceAnchors
  className?: string
  onOpen?: (value: string) => void
}

/** One invoice: its ID, customer, line count, amount, paid share and due date. */
export function InvoiceRow({
  table,
  ...props
}: InvoiceRowProps & { table?: TableWiring }): React.ReactElement {
  return table === undefined ? (
    <InvoiceRowView {...props} />
  ) : (
    <WiredInvoiceRow table={table} {...props} />
  )
}

function WiredInvoiceRow({ table, ...props }: InvoiceRowProps & { table: TableWiring }) {
  const { invoice, isSelectable } = props
  const shown = useShown()
  const row = useTreegridRow(table.grid, invoice.id, {
    expandable: shown("child-rows") && linesOf(invoice).length > 0,
    selectable: isSelectable,
  })
  return <InvoiceRowView {...props} row={row} />
}

function InvoiceRowView({
  invoice,
  isSelectable,
  peekIds,
  cardOpen,
  cardContainer,
  anchors,
  className,
  onOpen,
  row,
}: InvoiceRowProps & {
  row?: TreegridRowState
}): React.ReactElement {
  const shown = useShown()
  const lineCount = linesOf(invoice).length
  const isExpandable = shown("child-rows") && lineCount > 0
  const customer = <span className="truncate">{invoice.customer}</span>
  return (
    <TableRow
      {...row?.rowProps}
      level={2}
      aria-controls={peekIds}
      data-anchor={anchors?.row}
      className={className}
    >
      {isSelectable ? (
        <TableCell className={controlCell} data-anchor={anchors?.select}>
          <TableRowSelect label="Select" {...row?.selectProps} />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} data-anchor={anchors?.expand}>
        {isExpandable ? <TableRowExpand {...(row?.expandProps ?? expandLabel(false))} /> : null}
      </TableCell>
      {shown("invoice") ? (
        <TableCell narrow="hide" className="text-muted-foreground text-xs tabular-nums">
          {invoice.id}
        </TableCell>
      ) : null}
      <TableHead data-anchor={anchors?.link}>
        <TableRowLink
          href={`#${invoice.id}`}
          onClick={(event) => {
            if (onOpen !== undefined) {
              event.preventDefault()
              onOpen(invoice.id)
            }
          }}
        >
          {shown("customer-card") ? (
            <PreviewCard open={cardOpen}>
              <PreviewCardTrigger className="justify-start">{customer}</PreviewCardTrigger>
              <PreviewCardContent container={cardContainer}>
                <ContactCard invoice={invoice} />
              </PreviewCardContent>
            </PreviewCard>
          ) : (
            customer
          )}
        </TableRowLink>
        {shown("due") ? <DueDetail invoice={invoice} /> : null}
      </TableHead>
      {shown("lines") ? (
        <TableCell align="end" narrow="hide" data-anchor={anchors?.reads}>
          {lineCount}
        </TableCell>
      ) : null}
      <TableCell align="end">{formatAmount(invoice.amount)}</TableCell>
      {shown("paid") ? (
        <TableCell align="end" narrow="hide">
          <Meter value={invoice.paid} max={1} format={paidFormat} aria-label="Paid" />
        </TableCell>
      ) : null}
      {shown("due") ? (
        <TableCell narrow="hide" className="pr-3">
          <DueText invoice={invoice} />
        </TableCell>
      ) : null}
    </TableRow>
  )
}

function InvoiceChildRows({
  table,
  invoice,
  sort,
  state,
  isSelectable,
  onRetry,
}: {
  table: TableWiring
  invoice: SampleInvoice
  sort: Sort
  state: RowState
  isSelectable: boolean
  onRetry: () => void
}) {
  return state === "partial" ? (
    <LinesErrorRow table={table} invoice={invoice} isSelectable={isSelectable} onRetry={onRetry} />
  ) : (
    sorted(linesOf(invoice), sort, compareLines).map((line) => (
      <LineRow key={line.id} table={table} line={line} isSelectable={isSelectable} />
    ))
  )
}

const childRowClass = "h-9 pointer-coarse:h-11"

/** One line of an invoice, drawn under it in the invoice's columns. */
export function LineRow({
  table,
  ...props
}: {
  table?: TableWiring
  line: SampleInvoiceLine
  isSelectable: boolean
  anchor?: number
}): React.ReactElement {
  return table === undefined ? (
    <LineRowView {...props} />
  ) : (
    <WiredLineRow table={table} {...props} />
  )
}

function WiredLineRow({
  table,
  ...props
}: {
  table: TableWiring
  line: SampleInvoiceLine
  isSelectable: boolean
  anchor?: number
}) {
  const row = useTreegridRow(table.grid, props.line.id, { selectable: false })
  return <LineRowView {...props} row={row} />
}

function LineRowView({
  line,
  isSelectable,
  anchor,
  row,
}: {
  line: SampleInvoiceLine
  isSelectable: boolean
  anchor?: number
  row?: TreegridRowState
}): React.ReactElement {
  const shown = useShown()
  return (
    <TableRow {...row?.rowProps} level={3} data-anchor={anchor} className={childRowClass}>
      {isSelectable ? <TableCell className={controlCell} /> : null}
      <TableCell className={controlCell} />
      {shown("invoice") ? <TableCell narrow="hide" /> : null}
      <TableHead className="text-muted-foreground">
        <span className="block truncate">{line.description}</span>
      </TableHead>
      {shown("lines") ? <TableCell narrow="hide" /> : null}
      <TableCell align="end" className="text-muted-foreground">
        {formatAmount(line.amount)}
      </TableCell>
      {shown("paid") ? <TableCell narrow="hide" /> : null}
      {shown("due") ? <TableCell narrow="hide" /> : null}
    </TableRow>
  )
}

/** Drawn in place of an invoice's lines when they fail to load; its button retries them. */
export function LinesErrorRow({
  table,
  ...props
}: {
  table?: TableWiring
  invoice: SampleInvoice
  isSelectable: boolean
  anchor?: number
  onRetry: () => void
}): React.ReactElement {
  return table === undefined ? (
    <LinesErrorRowView {...props} />
  ) : (
    <WiredLinesErrorRow table={table} {...props} />
  )
}

function WiredLinesErrorRow({
  table,
  ...props
}: {
  table: TableWiring
  invoice: SampleInvoice
  isSelectable: boolean
  anchor?: number
  onRetry: () => void
}) {
  const row = useTreegridRow(table.grid, `${props.invoice.id}:lines-error`, {
    selectable: false,
  })
  return <LinesErrorRowView {...props} row={row} />
}

function LinesErrorRowView({
  invoice,
  isSelectable,
  anchor,
  onRetry,
  row,
}: {
  invoice: SampleInvoice
  isSelectable: boolean
  anchor?: number
  onRetry: () => void
  row?: TreegridRowState
}): React.ReactElement {
  const shown = useShown()
  return (
    <TableRow {...row?.rowProps} level={3} data-anchor={anchor} className={childRowClass}>
      {isSelectable ? <TableCell className={controlCell} /> : null}
      <TableCell className={controlCell} />
      {shown("invoice") ? <TableCell narrow="hide" /> : null}
      <TableHead className="whitespace-normal py-1.5 text-muted-foreground text-xs">
        Lines for {invoice.id} could not load: the billing service did not respond.{" "}
        <TableRowLink
          render={<button type="button" onClick={onRetry} />}
          className="inline-flex min-h-6 items-center font-medium text-foreground underline underline-offset-4 pointer-coarse:min-h-11"
        >
          Retry lines
        </TableRowLink>
      </TableHead>
      {shown("lines") ? <TableCell narrow="hide" /> : null}
      <TableCell align="end" />
      {shown("paid") ? <TableCell narrow="hide" /> : null}
      {shown("due") ? <TableCell narrow="hide" /> : null}
    </TableRow>
  )
}

/** A loading group header: a bar where the status and the sum will be. */
export function LoadingGroupRow(): React.ReactElement {
  const shown = useShown()
  return (
    <TableRowLoading className="h-9 *:first:before:bg-muted/40">
      {shown("select") ? (
        <TableCell className={controlCell}>
          <TableRowSelect label="Select" />
        </TableCell>
      ) : null}
      <TableCell className={controlCell}>
        <TableRowExpand label="Expand" />
      </TableCell>
      <TableHead className="relative w-0 *:absolute *:inset-y-0 *:left-2 *:my-auto">
        Status
      </TableHead>
      {shown("invoice") ? <TableCell narrow="hide" /> : null}
      {shown("lines") ? (
        <TableCell align="end" narrow="hide">
          Lines
        </TableCell>
      ) : null}
      <TableCell align="end">Sum</TableCell>
      {shown("paid") ? <TableCell narrow="hide" /> : null}
      {shown("due") ? <TableCell narrow="hide" /> : null}
    </TableRowLoading>
  )
}

/** A loading invoice: a bar in each column at the width of its values. */
export function LoadingInvoiceRow(): React.ReactElement {
  const shown = useShown()
  return (
    <TableRowLoading>
      {shown("select") ? (
        <TableCell className={controlCell}>
          <TableRowSelect label="Select" />
        </TableCell>
      ) : null}
      <TableCell className={controlCell}>
        <TableRowExpand label="Expand" />
      </TableCell>
      {shown("invoice") ? <TableCell narrow="hide">ID</TableCell> : null}
      <TableHead>Customer</TableHead>
      {shown("lines") ? (
        <TableCell align="end" narrow="hide">
          Lines
        </TableCell>
      ) : null}
      <TableCell align="end">Amount</TableCell>
      {shown("paid") ? (
        <TableCell align="end" narrow="hide">
          Paid
        </TableCell>
      ) : null}
      {shown("due") ? <TableCell narrow="hide">Due</TableCell> : null}
    </TableRowLoading>
  )
}

/** The due reading in the Due column: overdue in medium weight, settled muted. */
export function DueText({ invoice }: { invoice: SampleInvoice }): React.ReactElement {
  const due = readDue(invoice)
  return <span className={dueClass[due.kind]}>{due.text}</span>
}

function DueDetail({ invoice }: { invoice: SampleInvoice }) {
  const due = readDue(invoice)
  switch (due.kind) {
    case "settled":
      return null
    case "overdue":
      return <TableCellDetail className="font-medium text-foreground">{due.text}</TableCellDetail>
    case "upcoming":
      return <TableCellDetail>Due {due.text}</TableCellDetail>
  }
}

/** The customer's billing contact, shown in the customer's hover card. */
function ContactCard({ invoice }: { invoice: SampleInvoice }): React.ReactElement {
  return (
    <CardSubject>
      <CardName>{invoice.contact}</CardName>
      <CardDescription>Billing contact, {invoice.customer}</CardDescription>
    </CardSubject>
  )
}

/** The text under the table: the invoice count, the sort, and the key hints. */
export function InvoicesFooter({
  state,
  count,
  sort,
  sortId,
  hintId,
  isSelectable,
  result,
  anchor,
}: {
  state: RowState
  count: number
  sort: Sort
  sortId?: string
  hintId?: string
  isSelectable: boolean
  result?: React.ReactNode
  anchor?: number
}): React.ReactElement {
  return (
    <div
      data-anchor={anchor}
      className={cn(
        "flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1.5 py-1.5 pr-2 text-muted-foreground text-xs",
        firstColumnInset(isSelectable)
      )}
    >
      <span>
        {invoiceCount(count)}
        {state === "no-permission"
          ? ". Selecting invoices needs the Billing admin role. Ask a workspace admin for it."
          : null}
      </span>
      <span id={sortId}>
        Sorted by {columnLabel[sort.column]}, {sort.direction}
      </span>
      {result}
      <span id={hintId} className="ml-auto pointer-coarse:hidden">
        <span className="whitespace-nowrap">
          <Kbd>↑</Kbd> <Kbd>↓</Kbd> move
        </span>{" "}
        ·{" "}
        <span className="whitespace-nowrap">
          <Kbd>↑</Kbd> from the first row to the headers
        </span>{" "}
        ·{" "}
        <span className="whitespace-nowrap">
          <Kbd>←</Kbd> <Kbd>→</Kbd> lines
        </span>{" "}
        ·{" "}
        <span className="whitespace-nowrap">
          <Kbd>Space</Kbd> peek
        </span>{" "}
        ·{" "}
        {isSelectable ? (
          <>
            <span className="whitespace-nowrap">
              <Kbd>X</Kbd> select
            </span>{" "}
            ·{" "}
          </>
        ) : null}
        <span className="whitespace-nowrap">
          <Kbd>Enter</Kbd> open
        </span>
      </span>
    </div>
  )
}

/** A read-only preview of an invoice's page. */
export function PeekContent({
  invoice,
  onOpen,
  onClose,
}: {
  invoice: SampleInvoice
  onOpen: (value: string) => void
  onClose: () => void
}): React.ReactElement {
  return (
    <div className="flex flex-col items-start gap-section">
      <div className="flex w-full flex-col gap-related">
        <div className="flex items-center justify-between gap-related">
          <p className="text-muted-foreground text-xs tabular-nums">{invoice.id}</p>
          <Button variant="ghost" size="sm" onClick={onClose} className="-me-2">
            Close<span className="sr-only"> peek</span>
          </Button>
        </div>
        <h2 className="text-balance font-semibold">{invoice.customer}</h2>
        <p className="max-w-prose text-pretty text-sm leading-relaxed">{invoice.summary}</p>
      </div>
      <InvoiceFields invoice={invoice} />
      <a
        href={`#${invoice.id}`}
        onClick={(event) => {
          event.preventDefault()
          onOpen(invoice.id)
        }}
        className={cn(textLink, "text-xs")}
      >
        Open {invoice.id}
      </a>
    </div>
  )
}

function InvoiceFields({ invoice }: { invoice: SampleInvoice }) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-related text-xs">
      <dt className="text-muted-foreground">Status</dt>
      <dd>{statusLabel[invoice.status]}</dd>
      <dt className="text-muted-foreground">Amount</dt>
      <dd className="tabular-nums">{formatAmount(invoice.amount)} AUD</dd>
      <dt className="text-muted-foreground">Paid</dt>
      <dd className="tabular-nums">{formatPaid(invoice.paid)}</dd>
      <dt className="text-muted-foreground">Due</dt>
      <dd>
        {readDue(invoice).text} ({invoice.dueAt})
      </dd>
      <dt className="text-muted-foreground">Contact</dt>
      <dd>{invoice.contact}</dd>
    </dl>
  )
}

function InvoicePage({
  invoice,
  state,
  onBack,
  onRetry,
}: {
  invoice: SampleInvoice
  state: RowState
  onBack: () => void
  onRetry: () => void
}) {
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <article
      className={cn(tableSurface, "flex max-w-2xl flex-col items-start gap-section p-3 text-sm")}
    >
      <Button variant="ghost" size="sm" onClick={onBack} className="-ms-1.5">
        <HugeiconsIcon
          icon={ArrowLeft01Icon}
          strokeWidth={1.75}
          aria-hidden="true"
          data-icon="inline-start"
        />
        Show invoices
      </Button>
      <div className="flex flex-col gap-related">
        <p className="text-muted-foreground text-xs tabular-nums">{invoice.id}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-balance font-semibold text-xl tracking-tight outline-none"
        >
          {invoice.customer}
        </h2>
        <p className="max-w-prose text-pretty text-sm leading-relaxed">{invoice.summary}</p>
      </div>
      <InvoiceFields invoice={invoice} />
      <InvoiceLines invoice={invoice} state={state} onRetry={onRetry} />
    </article>
  )
}

function InvoiceLines({
  invoice,
  state,
  onRetry,
}: {
  invoice: SampleInvoice
  state: RowState
  onRetry: () => void
}) {
  const lines = linesOf(invoice)
  const linesRef = React.useRef<HTMLButtonElement>(null)
  const emptyRef = React.useRef<HTMLParagraphElement>(null)

  function handleRetry() {
    flushSync(onRetry)
    const target = linesRef.current ?? emptyRef.current
    target?.focus()
  }

  if (state === "partial") {
    return (
      <p className="text-muted-foreground text-sm">
        Lines could not load: the billing service did not respond.{" "}
        <Button variant="inline" onClick={handleRetry} className="text-foreground">
          Retry lines
        </Button>
      </p>
    )
  }
  if (lines.length === 0) {
    return (
      <p ref={emptyRef} tabIndex={-1} className="text-muted-foreground text-sm outline-none">
        This invoice has no lines.
      </p>
    )
  }
  return (
    <Collapsible.Root className="flex w-full max-w-lg flex-col items-start gap-related">
      <Collapsible.Trigger ref={linesRef} render={<Button variant="ghost" className="-ms-2.5" />}>
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          strokeWidth={1.75}
          aria-hidden="true"
          data-icon="inline-start"
          className="text-muted-foreground group-data-panel-open/button:rotate-90 motion-safe:transition-transform"
        />
        Lines
        <span className="font-normal text-muted-foreground tabular-nums">{lines.length}</span>
      </Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound className="w-full">
        <Table>
          <TableCaption className="sr-only">Lines</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead align="end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lines.map((line) => (
              <TableRow key={line.id} className="h-9">
                <TableCell>{line.description}</TableCell>
                <TableCell align="end">{formatAmount(line.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

function TableError() {
  return (
    <section
      role="alert"
      className={cn(
        tableSurface,
        "flex min-h-56 flex-col items-center justify-center gap-related p-3 text-center"
      )}
    >
      <p className="font-medium">The invoices could not load.</p>
      <p className="max-w-sm text-pretty text-muted-foreground text-sm">
        The request timed out after 10 seconds.
      </p>
      <Link
        to="."
        search={(previous) => ({ ...previous, state: "loaded" })}
        className="inline-flex min-h-9 items-center rounded-sm border bg-background px-4 font-medium text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 pointer-coarse:min-h-11"
      >
        Retry
      </Link>
    </section>
  )
}

function SelectionBar({
  count,
  reminderCount,
  onClear,
  onResult,
}: {
  count: number
  reminderCount: number
  onClear: () => void
  onResult: (result: ActionResult) => void
}) {
  const [isVoidOpen, setIsVoidOpen] = React.useState(false)
  const [remindingCount, setRemindingCount] = React.useState<number | null>(null)
  const remindTimer = React.useRef<number | undefined>(undefined)
  const isWide = useIsWide()
  React.useEffect(() => () => window.clearTimeout(remindTimer.current), [])
  const handleRemind = () => {
    const reminded = reminderCount
    setRemindingCount(reminded)
    remindTimer.current = window.setTimeout(() => {
      setRemindingCount(null)
      onResult({ kind: "final", message: `Reminder sent for ${invoiceCount(reminded)}` })
    }, remindDelay)
  }
  const handleClear = () => {
    window.clearTimeout(remindTimer.current)
    setRemindingCount(null)
    onClear()
  }
  const handleExport = () => onResult({ kind: "final", message: `Exported ${invoiceCount(count)}` })
  const remind = useConfirmAction({
    verb: "send",
    question: `Send ${reminderCount} ${reminderNoun(reminderCount)}?`,
    onConfirm: handleRemind,
  })
  return (
    <>
      <p role="status" className="sr-only">
        {remindingCount !== null ? `Sending a reminder for ${invoiceCount(remindingCount)}` : null}
        {remindingCount === null && count > 0 ? `${invoiceCount(count)} selected` : null}
      </p>
      {count > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-section z-popover flex justify-center px-section">
          <SelectionBarBody
            count={count}
            reminderCount={remindingCount ?? reminderCount}
            isWide={isWide}
            menu={
              <SelectionMenu
                count={count}
                isWide={isWide}
                isDisabled={remindingCount !== null}
                onExport={handleExport}
                onRecordPayment={() =>
                  onResult({
                    kind: "undoable",
                    message: `Recorded payment for ${invoiceCount(count)}`,
                    undone: `Removed the payment from ${invoiceCount(count)}`,
                  })
                }
                onVoid={() => setIsVoidOpen(true)}
              />
            }
            onClear={handleClear}
            isReminding={remindingCount !== null}
            remind={remind}
            onExport={handleExport}
          />
        </div>
      )}
      <ConsequenceDialog
        open={isVoidOpen}
        onOpenChange={setIsVoidOpen}
        title={`Void ${invoiceCount(count)}?`}
        consequence="A voided invoice can no longer be sent or paid. Voiding cannot be undone."
        action={`Void ${invoiceCount(count)}`}
        onConfirmed={() => onResult({ kind: "final", message: `Voided ${invoiceCount(count)}` })}
      />
    </>
  )
}

const remindDelay = 1600

function reminderNoun(count: number): string {
  return count === 1 ? "reminder" : "reminders"
}

/**
 * The bar fixed to the bottom while invoices are selected: the count, the actions and Clear.
 * `reminderCount` is the selected sent invoices, the reminders Send reminder sends.
 */
export function SelectionBarBody({
  count,
  reminderCount,
  isWide,
  menu,
  isReminding = false,
  onClear,
  remind,
  onExport,
}: {
  count: number
  reminderCount: number
  isWide: boolean
  menu: React.ReactNode
  isReminding?: boolean
  onClear: () => void
  remind?: ConfirmActionProps
  onExport?: () => void
}): React.ReactElement {
  return (
    <section
      aria-label="Selected invoices"
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          event.target instanceof Node &&
          event.currentTarget.contains(event.target)
        ) {
          onClear()
        }
      }}
      className="pointer-events-auto relative flex max-w-full items-center gap-run rounded-lg border bg-background p-1 shadow-popover"
    >
      <span className="shrink-0 px-2.5 text-sm tabular-nums">{count} selected</span>
      <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-border" />
      <Button
        variant="ghost"
        loading={isReminding}
        disabled={reminderCount === 0}
        focusableWhenDisabled
        {...remind}
      >
        Send reminder
        <ButtonAddon>
          <HugeiconsIcon icon={Mail01Icon} />
          <Figure value={reminderCount} />
          <span className="sr-only">{reminderNoun(reminderCount)}</span>
        </ButtonAddon>
      </Button>
      {isWide ? (
        <Button variant="ghost" onClick={onExport} disabled={isReminding} focusableWhenDisabled>
          Export
        </Button>
      ) : null}
      {menu}
      <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-border" />
      <Button
        variant="ghost"
        onClick={onClear}
        className="text-muted-foreground hover:text-foreground"
      >
        Clear
        <span className="pointer-coarse:hidden">
          <Kbd>Esc</Kbd>
        </span>
      </Button>
    </section>
  )
}

const wideQuery = "(min-width: 40rem)"

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(wideQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function useIsWide(): boolean {
  return React.useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(wideQuery).matches,
    () => true
  )
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
      <circle cx="3.5" cy="8" r="1.25" fill="currentColor" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <circle cx="12.5" cy="8" r="1.25" fill="currentColor" />
    </svg>
  )
}

function SelectionMenu({
  count,
  isWide,
  isDisabled,
  onExport,
  onRecordPayment,
  onVoid,
}: {
  count: number
  isWide: boolean
  isDisabled: boolean
  onExport: () => void
  onRecordPayment: () => void
  onVoid: () => void
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Menu.Root open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger
          render={
            <Menu.Trigger
              disabled={isDisabled}
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Show actions"
                  focusableWhenDisabled
                />
              }
            >
              <MoreIcon />
            </Menu.Trigger>
          }
        />
        <TooltipContent>Show actions</TooltipContent>
      </Tooltip>
      <Menu.Portal>
        <Menu.Positioner side="top" align="end" sideOffset={8} className="z-popover">
          <Menu.Popup className={menuSurface}>
            {isWide ? null : (
              <Menu.Item className={menuItem} onClick={onExport}>
                Export
              </Menu.Item>
            )}
            <Menu.Item className={menuItem} onClick={onRecordPayment}>
              Record payment
            </Menu.Item>
            <Menu.Separator className={menuDivider} />
            <Menu.Item className={cn(menuItem, "text-destructive")} onClick={onVoid}>
              Void {invoiceCount(count)}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

/** The Show actions button as drawn in a constellation, without a menu attached. */
export function SelectionMenuButtonDrawing(): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      data-slot="button"
      data-variant="ghost"
      className={buttonClass({ variant: "ghost", size: "icon" })}
    >
      <MoreIcon />
    </span>
  )
}

/** The Show actions menu drawn open, for a constellation. */
export function SelectionMenuDrawing({ count }: { count: number }): React.ReactElement {
  return (
    <div aria-hidden="true" className={menuSurface}>
      <div className={menuItem}>Record payment</div>
      <div className={menuDivider} />
      <div className={cn(menuItem, "text-destructive")}>Void {invoiceCount(count)}</div>
    </div>
  )
}
