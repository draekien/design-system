import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import {
  type InvoiceStatus,
  type SampleInvoice,
  type SampleInvoiceLine,
  sampleInvoices,
} from "@workspace/fixtures/invoices.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import {
  Button,
  ButtonLabel,
  ButtonLink,
  ButtonMedia,
} from "@workspace/registry/components/button.tsx"
import { CardDescription, CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import { InlineItem, InlineItemLabel } from "@workspace/registry/components/inline-item.tsx"
import { Meter } from "@workspace/registry/components/meter.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenu,
} from "@workspace/registry/components/selection-bar.tsx"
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
  TableRowMessage,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@workspace/registry/components/table.tsx"
import * as React from "react"
import { flushSync } from "react-dom"
import { Kbd, KbdArrowDown, KbdArrowLeft, KbdArrowRight, KbdArrowUp } from "@/components/kbd.tsx"
import { useHoldAction } from "@/hooks/use-hold-action.ts"
import { useSelectionCheckbox, useSelectionClear } from "@/hooks/use-selection.ts"
import { useSortHeader } from "@/hooks/use-sort.ts"
import {
  type TreegridRowState,
  useTreegridGroupRow,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"
import { cn } from "@/lib/cn.ts"
import {
  type ActionResult,
  type ActionResultHandle,
  ActionResultLine,
} from "../shared/action-result.tsx"
import { ConsequenceDialog } from "../shared/consequence-dialog.tsx"
import { keepUndoable } from "../shared/keep-undoable.ts"
import { linkHit, linkLine, textLink } from "../shared/lockup.styles.ts"
import { type DotFill, StatusDot } from "../shared/status-dot.tsx"
import {
  controlCell,
  expandPin,
  firstColumnInset,
  invoicePin,
  namePin,
  pinOffsets,
  selectPin,
  tableFrame,
  tableSurface,
} from "../shared/table.styles.ts"
import { InvoiceMenuItems } from "./invoice-menu-items.tsx"
import { reminderAddon, reminderNoun } from "./reminder-addon.tsx"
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
import { type TableWiring, useTableWiring } from "./table-wiring.ts"
import { useIsWide } from "./use-is-wide.ts"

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
  isBarBelowTable = false,
}: {
  state: FixtureState
  invoices?: ReadonlyArray<SampleInvoice>
  isBarBelowTable?: boolean
}): React.ReactElement {
  switch (state) {
    case "error":
      return <TableError />
    case "loading":
      return <LoadingInvoices invoices={invoices} />
    case "loaded":
    case "partial":
    case "no-permission":
      return (
        <Invoices key={state} state={state} invoices={invoices} isBarBelowTable={isBarBelowTable} />
      )
  }
}

function Invoices({
  state,
  invoices,
  isBarBelowTable,
}: {
  state: RowState
  invoices: ReadonlyArray<SampleInvoice>
  isBarBelowTable: boolean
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
  const invoiceIds = invoices.map((invoice) => invoice.id)
  const table = useTableWiring({
    isSelectable,
    selectableValues: invoiceIds,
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
        <div className={tableFrame}>
          <Table
            {...table.grid.getTableProps()}
            aria-describedby={`${sortId} ${hintId}`}
            className={pinOffsets(isSelectable, shown("invoice"))}
          >
            <TableCaption className="sr-only">Invoices</TableCaption>
            <TableHeader>
              <InvoiceHeaderRow
                table={table}
                isSelectable={isSelectable}
                selectValues={invoiceIds}
              />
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
                                <div className="sticky left-3 w-[calc(100cqw-1.5rem)]">
                                  <PeekContent
                                    invoice={invoice}
                                    onOpen={handleOpen}
                                    onClose={handleClosePeek}
                                  />
                                </div>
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
            onSortChange={setSort}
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
        <InvoiceSelectionBar
          isBelowTable={isBarBelowTable}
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
  const shown = useShown()
  const isSelectable = shown("select")
  const table = useTableWiring({
    isSelectable: false,
    sort: defaultSort,
    onSortChange: handleLoadingSortChange,
  })
  return (
    <div className={tableFrame}>
      <Table
        {...table.grid.getTableProps()}
        aria-busy="true"
        className={pinOffsets(isSelectable, shown("invoice"))}
      >
        <TableCaption className="sr-only">Invoices, loading</TableCaption>
        <TableHeader>
          <InvoiceHeaderRow table={table} isSelectable={isSelectable} isSelectDisabled />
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

function SelectAll({ table, values }: { table: TableWiring; values: ReadonlyArray<string> }) {
  const checkbox = useSelectionCheckbox(table.selection, values)
  const { onKeyDown } = useSelectionClear({ onClear: table.selection.clear })
  return <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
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
  selectValues,
  isSelectDisabled = false,
  anchors,
}: {
  table?: TableWiring
  isSelectable: boolean
  selectValues?: ReadonlyArray<string>
  isSelectDisabled?: boolean
  anchors?: { column?: number }
}): React.ReactElement {
  const shown = useShown()
  return (
    <TableRow>
      {isSelectable ? (
        <TableHead className={controlCell} pinned={selectPin}>
          {table === undefined || selectValues === undefined ? (
            <TableSelectAll label="Select all" disabled={isSelectDisabled} />
          ) : (
            <SelectAll table={table} values={selectValues} />
          )}
        </TableHead>
      ) : null}
      <TableHead className={controlCell} pinned={expandPin}>
        <span className="sr-only">Expand</span>
        <span aria-hidden="true" className="block w-6 pointer-coarse:w-11" />
      </TableHead>
      {shown("invoice") ? (
        <ColumnHead
          table={table}
          column="invoice"
          narrow="hide"
          pinned={invoicePin}
          className="w-20 min-w-20"
        />
      ) : null}
      <ColumnHead table={table} column="customer" pinned={namePin} className="w-full" />
      {shown("lines") ? (
        <ColumnHead table={table} column="lines" align="end" narrow="hide" className="min-w-20" />
      ) : null}
      <ColumnHead
        table={table}
        column="amount"
        align="end"
        className="min-w-32 @max-hide:min-w-0 @max-hide:whitespace-normal"
        data-anchor={anchors?.column}
      />
      {shown("paid") ? (
        <ColumnHead
          table={table}
          column="paid"
          align="end"
          narrow="hide"
          className="min-w-32 @max-abbreviate:min-w-20"
        />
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

const statusFill: Readonly<Record<InvoiceStatus, DotFill>> = {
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
        <TableCell className={controlCell} pinned={selectPin} data-anchor={anchors?.select}>
          <TableRowSelect label="Select group" {...row?.selectProps} />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} pinned={expandPin} data-anchor={anchors?.toggle}>
        <TableRowExpand {...(row?.expandProps ?? expandLabel(false))} />
      </TableCell>
      <TableHead pinned={invoicePin} data-anchor={anchors?.name} className="relative w-0">
        <span className="absolute inset-y-0 left-2 flex items-center gap-related whitespace-nowrap">
          <InlineItem className="font-medium">
            <StatusDot fill={statusFill[group.status]} />
            <InlineItemLabel>{statusLabel[group.status]}</InlineItemLabel>
          </InlineItem>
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
        <TableCell className={controlCell} pinned={selectPin} data-anchor={anchors?.select}>
          <TableRowSelect label="Select" {...row?.selectProps} />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} pinned={expandPin} data-anchor={anchors?.expand}>
        {isExpandable ? <TableRowExpand {...(row?.expandProps ?? expandLabel(false))} /> : null}
      </TableCell>
      {shown("invoice") ? (
        <TableCell
          narrow="hide"
          pinned={invoicePin}
          className="text-muted-foreground text-xs tabular-nums"
        >
          {invoice.id}
        </TableCell>
      ) : null}
      <TableHead pinned={namePin} data-anchor={anchors?.link}>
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

const childRowClass = "h-row-compact pointer-coarse:h-row"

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
      {isSelectable ? <TableCell className={controlCell} pinned={selectPin} /> : null}
      <TableCell className={controlCell} pinned={expandPin} />
      {shown("invoice") ? <TableCell narrow="hide" pinned={invoicePin} /> : null}
      <TableHead pinned={namePin} className="text-muted-foreground">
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
      {isSelectable ? <TableCell className={controlCell} pinned={selectPin} /> : null}
      <TableCell className={controlCell} pinned={expandPin} />
      {shown("invoice") ? <TableCell narrow="hide" pinned={invoicePin} /> : null}
      <TableHead
        pinned={namePin}
        className="whitespace-normal py-1.5 text-muted-foreground text-xs"
      >
        Lines for {invoice.id} could not load: the billing service did not respond.{" "}
        <TableRowLink
          render={<button type="button" onClick={onRetry} />}
          className={cn("inline-flex items-center font-medium text-foreground", linkLine, linkHit)}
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
    <TableRowLoading className="h-row-compact pointer-coarse:h-row [--row-tint:color-mix(in_oklab,var(--muted)_40%,transparent)]">
      {shown("select") ? (
        <TableCell className={controlCell} pinned={selectPin}>
          <TableRowSelect label="Select" />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} pinned={expandPin}>
        <TableRowExpand label="Expand" />
      </TableCell>
      <TableHead
        pinned={invoicePin}
        className="relative w-0 *:absolute *:inset-y-0 *:left-2 *:my-auto"
      >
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
        <TableCell className={controlCell} pinned={selectPin}>
          <TableRowSelect label="Select" />
        </TableCell>
      ) : null}
      <TableCell className={controlCell} pinned={expandPin}>
        <TableRowExpand label="Expand" />
      </TableCell>
      {shown("invoice") ? (
        <TableCell narrow="hide" pinned={invoicePin}>
          ID
        </TableCell>
      ) : null}
      <TableHead pinned={namePin}>Customer</TableHead>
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

const sortDirections = ["ascending", "descending"] as const

/** Sorts by any column, including one a narrow table hides. */
function SortSelect({ sort, onSortChange }: { sort: Sort; onSortChange: (sort: Sort) => void }) {
  const hidden = React.useContext(HiddenPartsContext)
  const options = shownColumns(hidden).flatMap((column) =>
    sortDirections.map((direction) => ({ column, direction }))
  )
  return (
    <label className="hidden w-full min-w-0 flex-wrap items-center gap-related @max-hide:flex">
      Sorted by
      <select
        value={`${sort.column} ${sort.direction}`}
        onChange={(event) => {
          const next = options.find(
            ({ column, direction }) => `${column} ${direction}` === event.target.value
          )
          if (next !== undefined) {
            onSortChange(next)
          }
        }}
        className="min-h-8 min-w-0 max-w-full rounded-sm border border-control-border bg-background px-1 text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid pointer-coarse:min-h-11"
      >
        {options.map(({ column, direction }) => (
          <option key={`${column} ${direction}`} value={`${column} ${direction}`}>
            {columnLabel[column]}, {direction}
          </option>
        ))}
      </select>
    </label>
  )
}

/** The text under the table: the invoice count, the sort, and the key hints. */
export function InvoicesFooter({
  state,
  count,
  sort,
  onSortChange,
  sortId,
  hintId,
  isSelectable,
  result,
  anchor,
}: {
  state: RowState
  count: number
  sort: Sort
  onSortChange?: (sort: Sort) => void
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
      <span id={sortId} className={cn(onSortChange !== undefined && "@max-hide:hidden")}>
        Sorted by {columnLabel[sort.column]}, {sort.direction}
      </span>
      {onSortChange === undefined ? null : <SortSelect sort={sort} onSortChange={onSortChange} />}
      {result}
      <span id={hintId} className="ml-auto pointer-coarse:hidden">
        <span className="whitespace-nowrap">
          <Kbd label="Up arrow">
            <KbdArrowUp />
          </Kbd>{" "}
          <Kbd label="Down arrow">
            <KbdArrowDown />
          </Kbd>{" "}
          move
        </span>{" "}
        ·{" "}
        <span className="whitespace-nowrap">
          <Kbd label="Up arrow">
            <KbdArrowUp />
          </Kbd>{" "}
          from the first row to the headers
        </span>{" "}
        ·{" "}
        <span className="whitespace-nowrap">
          <Kbd label="Left arrow">
            <KbdArrowLeft />
          </Kbd>{" "}
          <Kbd label="Right arrow">
            <KbdArrowRight />
          </Kbd>{" "}
          lines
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
        <ButtonMedia>
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel>Show invoices</ButtonLabel>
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
        <ButtonMedia>
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-muted-foreground group-data-panel-open/button:rotate-90 motion-safe:transition-transform"
          />
        </ButtonMedia>
        <ButtonLabel className="inline-flex gap-related">
          Lines
          <span className="font-normal text-muted-foreground tabular-nums">{lines.length}</span>
        </ButtonLabel>
      </Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound className="w-full">
        <Table density="compact">
          <TableCaption className="sr-only">Lines</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead align="end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lines.map((line) => (
              <TableRow key={line.id}>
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
  const shown = useShown()
  const isSelectable = shown("select")
  const columnSpan = useColumnSpan(isSelectable)
  return (
    <div className={tableFrame}>
      <Table className={pinOffsets(isSelectable, shown("invoice"))}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <InvoiceHeaderRow isSelectable={isSelectable} isSelectDisabled />
        </TableHeader>
        <TableBody>
          <TableRowMessage colSpan={columnSpan}>
            <div role="alert" className="flex min-h-40 flex-col items-start gap-related">
              <p className="font-medium text-foreground">The invoices could not load.</p>
              <p className="max-w-sm whitespace-normal text-pretty">
                The request timed out after 10 seconds. Check your connection, then retry.
              </p>
              <ButtonLink
                variant="outline"
                render={<Link to="." search={(previous) => ({ ...previous, state: "loaded" })} />}
              >
                Retry
              </ButtonLink>
            </div>
          </TableRowMessage>
        </TableBody>
      </Table>
    </div>
  )
}

const belowTableBar = "mt-related h-12"

function InvoiceSelectionBar({
  isBelowTable,
  count,
  reminderCount,
  onClear,
  onResult,
}: {
  isBelowTable: boolean
  count: number
  reminderCount: number
  onClear: () => void
  onResult: (result: ActionResult) => void
}) {
  const [isVoidOpen, setIsVoidOpen] = React.useState(false)
  const [remindingCount, setRemindingCount] = React.useState<number | null>(null)
  const remindTimer = React.useRef<number | undefined>(undefined)
  const isWide = useIsWide()
  const isReminding = remindingCount !== null
  const shownReminders = remindingCount ?? reminderCount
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
    if (remindingCount !== null) {
      onResult({
        kind: "final",
        message: `Reminder not sent for ${invoiceCount(remindingCount)}`,
      })
    }
  }
  const handleExport = () => onResult({ kind: "final", message: `Exported ${invoiceCount(count)}` })
  const remind = useHoldAction({
    verb: "send",
    question: `Send ${reminderCount} ${reminderNoun(reminderCount)}?`,
    onHold: handleRemind,
  })
  const clear = useSelectionClear({ onClear: handleClear })
  return (
    <>
      {count > 0 && !isBelowTable ? <div aria-hidden="true" className="h-24" /> : null}
      {count === 0 && isBelowTable ? <div aria-hidden="true" className={belowTableBar} /> : null}
      <SelectionBar
        className={isBelowTable ? cn("sticky", belowTableBar) : undefined}
        count={count}
        label="Selected invoices"
        announcement={announceSelection(count, remindingCount)}
        pending={isReminding}
        {...clear}
      >
        <SelectionBarActions>
          <SelectionBarAction loading={isReminding} disabled={reminderCount === 0} {...remind}>
            Send reminder
            {reminderAddon(shownReminders)}
          </SelectionBarAction>
          {isWide ? <SelectionBarAction onClick={handleExport}>Export</SelectionBarAction> : null}
        </SelectionBarActions>
        <SelectionBarMenu>
          <InvoiceMenuItems
            count={count}
            onExport={isWide ? undefined : handleExport}
            onRecordPayment={() =>
              onResult({
                kind: "undoable",
                message: `Recorded payment for ${invoiceCount(count)}`,
                undone: `Removed the payment from ${invoiceCount(count)}`,
              })
            }
            onVoid={() => setIsVoidOpen(true)}
          />
        </SelectionBarMenu>
      </SelectionBar>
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

function announceSelection(count: number, remindingCount: number | null): string {
  if (remindingCount !== null) {
    return `Sending a reminder for ${invoiceCount(remindingCount)}`
  }
  return count > 0 ? `${invoiceCount(count)} selected` : ""
}
