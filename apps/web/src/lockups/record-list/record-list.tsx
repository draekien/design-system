import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import {
  Button,
  ButtonLabel,
  ButtonLink,
  ButtonMedia,
} from "@workspace/registry/components/button.tsx"
import { InlineItem, InlineItemLabel } from "@workspace/registry/components/inline-item.tsx"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupCount,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListPeek,
  ListRow,
  ListRowDescription,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowLoading,
  ListRowMedia,
  ListRowName,
  ListRowSelect,
  ListRowSubject,
} from "@workspace/registry/components/list.tsx"
import * as React from "react"
import { flushSync } from "react-dom"
import { Kbd, KbdArrowDown, KbdArrowLeft, KbdArrowRight, KbdArrowUp } from "@/components/kbd.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import {
  type ListGroupTriggerStateProps,
  type ListInstance,
  type ListRowLinkStateProps,
  useList,
  useListGroup,
  useListPeek,
  useListRow,
} from "@/hooks/use-list.ts"
import { type Peek, usePeek, usePeekValue } from "@/hooks/use-peek.ts"
import {
  type Selection,
  type SelectionCheckboxProps,
  useSelectedValues,
  useSelection,
  useSelectionCheckbox,
} from "@/hooks/use-selection.ts"
import { cn } from "@/lib/cn.ts"
import {
  capitalise,
  type Dataset,
  factProps,
  groupItems,
  type Hidden,
  hasCard,
  type ItemGroup,
  listSurface,
  type RowState,
  shownFacts,
} from "../shared/datasets.tsx"
import { textLink } from "../shared/lockup.styles.ts"
import { StatusDot } from "../shared/status-dot.tsx"

export type ListState = Exclude<FixtureState, "error">

const nothingHidden: Hidden = new Set()

export function ListLockup<TItem>({
  dataset,
  state,
  items,
  hidden = nothingHidden,
  peekValue,
  onPeekValueChange,
}: {
  dataset: Dataset<TItem>
  state: ListState
  items: ReadonlyArray<TItem>
  hidden?: Hidden
  peekValue?: string | null
  onPeekValueChange?: (value: string | null) => void
}) {
  const selection = useSelection()
  const peek = usePeek({ peekValue, onPeekValueChange })
  const expansion = useExpansion({
    defaultExpandedValues: dataset.groups.map((group) => group.value),
  })
  const [added, setAdded] = React.useState<ReadonlyArray<TItem>>([])
  const allItems = [...added, ...items]
  const list = useList({
    selection,
    peek,
    expansion,
    selectableValues: hidden.has("select") ? undefined : allItems.map(dataset.value),
  })
  const [openValue, setOpenValue] = React.useState<string | null>(null)
  const hintId = React.useId()
  const peekId = React.useId()
  const groups = groupItems(dataset, allItems)
  const opened = allItems.find((item) => dataset.value(item) === openValue) ?? null

  function handleOpen(value: string) {
    peek.close()
    setOpenValue(value)
  }

  function handleBack(value: string) {
    flushSync(() => setOpenValue(null))
    list.rovingFocus.focus(value)
  }

  function handleAdd(group: string) {
    const draft = dataset.draft(group, allItems)
    flushSync(() => {
      setAdded((previous) => [draft, ...previous])
      list.setExpanded(group, true)
    })
    list.rovingFocus.focus(dataset.value(draft))
  }

  return (
    <>
      {opened !== null && state !== "loading" && (
        <ItemPage
          dataset={dataset}
          item={opened}
          state={state}
          onBack={() => handleBack(dataset.value(opened))}
        />
      )}
      <div hidden={opened !== null}>
        {state === "loading" ? (
          <List aria-label={`${capitalise(dataset.noun)}, loading`} aria-busy="true">
            {groupItems(dataset, items).map((group) => (
              <React.Fragment key={group.value}>
                <LoadingGroupHeader group={group} hidden={hidden} />
                {group.items.map((item) => (
                  <ListRowLoading key={dataset.value(item)}>
                    <RowParts dataset={dataset} item={item} state="loaded" hidden={hidden} />
                  </ListRowLoading>
                ))}
              </React.Fragment>
            ))}
          </List>
        ) : (
          <List
            aria-label={capitalise(dataset.noun)}
            aria-describedby={hintId}
            {...list.getListProps()}
          >
            {groups.map((group) => (
              <LockupGroup
                key={group.value}
                list={list}
                selection={selection}
                dataset={dataset}
                group={group}
                state={state}
                hidden={hidden}
                peekId={peekId}
                onAdd={() => handleAdd(group.value)}
                onOpen={handleOpen}
              />
            ))}
            <LockupPeek
              list={list}
              peek={peek}
              id={peekId}
              dataset={dataset}
              items={allItems}
              state={state}
              onOpen={handleOpen}
            />
          </List>
        )}
        <SelectionFooter
          selection={selection}
          dataset={dataset}
          state={state}
          count={allItems.length}
          hintId={hintId}
          isSelectable={!hidden.has("select")}
        />
      </div>
    </>
  )
}

function LockupGroup<TItem>({
  list,
  selection,
  dataset,
  group,
  state,
  hidden,
  peekId,
  onAdd,
  onOpen,
}: {
  list: ListInstance
  selection: Selection
  dataset: Dataset<TItem>
  group: ItemGroup<TItem>
  state: RowState
  hidden: Hidden
  peekId: string
  onAdd: () => void
  onOpen: (value: string) => void
}): React.ReactElement {
  const values = group.items.map((item) => dataset.value(item))
  const { groupProps, triggerProps } = useListGroup(list, group.value, values)
  return (
    <ListGroup {...groupProps}>
      <GroupHeader
        group={group}
        hidden={hidden}
        selectProps={useSelectionCheckbox(selection, values)}
        triggerProps={triggerProps}
        onAdd={onAdd}
      />
      <ListGroupRows>
        {group.items.map((item) => (
          <LockupRow
            key={dataset.value(item)}
            list={list}
            selection={selection}
            dataset={dataset}
            item={item}
            state={state}
            hidden={hidden}
            peekId={peekId}
            onOpen={onOpen}
          />
        ))}
      </ListGroupRows>
    </ListGroup>
  )
}

function LockupRow<TItem>({
  list,
  selection,
  dataset,
  item,
  state,
  hidden,
  peekId,
  onOpen,
}: {
  list: ListInstance
  selection: Selection
  dataset: Dataset<TItem>
  item: TItem
  state: RowState
  hidden: Hidden
  peekId: string
  onOpen: (value: string) => void
}): React.ReactElement {
  const value = dataset.value(item)
  const row = useListRow(list, value)
  return (
    <ListRow {...row.rowProps}>
      <RowParts
        dataset={dataset}
        item={item}
        state={state}
        hidden={hidden}
        selectProps={useSelectionCheckbox(selection, [value])}
        linkProps={row.linkProps}
        peekId={row.rowProps.peeked ? peekId : undefined}
        onOpen={onOpen}
      />
    </ListRow>
  )
}

function LockupPeek<TItem>({
  list,
  peek,
  id,
  dataset,
  items,
  state,
  onOpen,
}: {
  list: ListInstance
  peek: Peek
  id: string
  dataset: Dataset<TItem>
  items: ReadonlyArray<TItem>
  state: RowState
  onOpen: (value: string) => void
}): React.ReactElement {
  const peekValue = usePeekValue(peek)
  const peeked = items.find((item) => dataset.value(item) === peekValue) ?? null
  return (
    <ListPeek id={id} aria-label="Peek" {...useListPeek(list)}>
      {peeked !== null && (
        <PeekContent dataset={dataset} item={peeked} state={state} onOpen={onOpen} />
      )}
    </ListPeek>
  )
}

function SelectionFooter<TItem>({
  selection,
  ...props
}: {
  selection: Selection
  dataset: Dataset<TItem>
  state: ListState
  count: number
  hintId: string
  isSelectable: boolean
}): React.ReactElement {
  return (
    <ListFooter
      {...props}
      selectedCount={useSelectedValues(selection).length}
      onClearSelection={selection.clear}
    />
  )
}

export function GroupHeader({
  group,
  hidden,
  anchors,
  className,
  revealClassName,
  selectProps,
  triggerProps,
  onAdd,
}: {
  group: ItemGroup<unknown>
  hidden: Hidden
  anchors?: RowAnchors
  className?: string
  revealClassName?: string
  selectProps?: SelectionCheckboxProps
  triggerProps?: Partial<ListGroupTriggerStateProps>
  onAdd?: () => void
}) {
  return (
    <ListGroupHeader data-anchor={anchors?.get("group-header")} className={className}>
      {!hidden.has("select") && (
        <ListRowSelect
          label="Select group"
          shortcut="X"
          className={revealClassName}
          data-anchor={anchors?.get("group-select")}
          {...selectProps}
        />
      )}
      <ListGroupTrigger data-anchor={anchors?.get("group-trigger")} {...triggerProps}>
        <GroupName group={group} anchor={anchors?.get("group-name")} />
        <ListGroupCount data-anchor={anchors?.get("group-count")}>
          {group.items.length}
        </ListGroupCount>
      </ListGroupTrigger>
      <ListGroupAdd
        label="Add"
        className={revealClassName}
        data-anchor={anchors?.get("group-add")}
        onClick={onAdd}
      />
    </ListGroupHeader>
  )
}

export function LoadingGroupHeader({
  group,
  hidden,
  anchor,
}: {
  group: ItemGroup<unknown>
  hidden: Hidden
  anchor?: number
}) {
  return (
    <ListRowLoading data-anchor={anchor}>
      {!hidden.has("select") && <ListRowSelect label="Select" />}
      <ListGroupTrigger>
        <GroupName group={group} />
        <ListGroupCount>{group.items.length}</ListGroupCount>
      </ListGroupTrigger>
    </ListRowLoading>
  )
}

function GroupName({ group, anchor }: { group: ItemGroup<unknown>; anchor?: number }) {
  return (
    <ListGroupName data-anchor={anchor}>
      <InlineItem>
        <StatusDot fill={group.fill} />
        <InlineItemLabel>{group.name}</InlineItemLabel>
      </InlineItem>
    </ListGroupName>
  )
}

export function RowParts<TItem>({
  dataset,
  item,
  state,
  hidden,
  peekId,
  selectClassName,
  selectProps,
  linkProps,
  cardOpen,
  cardContainer,
  anchors,
  onOpen,
}: {
  dataset: Dataset<TItem>
  item: TItem
  state: RowState
  hidden: Hidden
  peekId?: string | undefined
  selectProps?: SelectionCheckboxProps
  linkProps?: Partial<ListRowLinkStateProps>
  selectClassName?: string
  cardOpen?: boolean
  cardContainer?: HTMLElement | null
  anchors?: RowAnchors
  onOpen?: (value: string) => void
}) {
  const value = dataset.value(item)
  const context = { state, cardOpen, cardContainer }
  return (
    <>
      {!hidden.has("select") && (
        <ListRowSelect
          label="Select"
          shortcut="X"
          className={selectClassName}
          data-anchor={anchors?.get("select")}
          {...selectProps}
        />
      )}
      <ListRowLink
        {...linkProps}
        href={`#${value}`}
        data-anchor={anchors?.get("link")}
        aria-controls={peekId}
        onClick={(event) => {
          if (onOpen !== undefined) {
            event.preventDefault()
            onOpen(value)
          }
        }}
      >
        <ListRowSubject data-anchor={anchors?.get("subject")}>
          {dataset.media !== undefined && !hidden.has(dataset.media.part) && (
            <ListRowMedia data-anchor={anchors?.get(dataset.media.part)}>
              {dataset.media.render(item, {
                ...context,
                withCard: hasCard(dataset.media, hidden),
              })}
            </ListRowMedia>
          )}
          {!hidden.has("key") && (
            <ListRowId narrow={dataset.keyNarrow} data-anchor={anchors?.get("key")}>
              {dataset.key(item)}
            </ListRowId>
          )}
          <ListRowName data-anchor={anchors?.get("name")}>{dataset.name(item)}</ListRowName>
          {!hidden.has("description") && (
            <ListRowDescription data-anchor={anchors?.get("description")}>
              {dataset.summary(item)}
            </ListRowDescription>
          )}
        </ListRowSubject>
        {shownFacts(dataset, hidden).map((fact) => (
          <ListRowFact
            key={fact.part}
            narrow={fact.narrow}
            data-anchor={anchors?.get(fact.part)}
            {...factProps(fact, item, { ...context, withCard: hasCard(fact, hidden) })}
          />
        ))}
      </ListRowLink>
    </>
  )
}

export function ListFooter<TItem>({
  dataset,
  state,
  count,
  hintId,
  selectedCount,
  isSelectable,
  anchor,
  onClearSelection,
}: {
  dataset: Dataset<TItem>
  state: ListState
  count: number
  hintId: string
  selectedCount: number
  isSelectable: boolean
  anchor?: number
  onClearSelection: () => void
}) {
  const hasSelection = selectedCount > 0

  return (
    <div
      data-anchor={anchor}
      className={cn(
        "flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1.5 pr-2 text-muted-foreground text-xs",
        isSelectable ? "pl-9 pointer-coarse:pl-14" : "pl-3"
      )}
    >
      <FooterMessage dataset={dataset} state={state} count={count} />
      <span className={hasSelection ? "flex items-center gap-2 text-foreground" : "sr-only"}>
        <span role="status">{hasSelection ? `${selectedCount} selected` : null}</span>
        {hasSelection && (
          <Button variant="inline" onClick={onClearSelection}>
            Clear selection
          </Button>
        )}
      </span>
      <span
        id={hintId}
        className={cn("ml-auto pointer-coarse:hidden", state === "loading" && "invisible")}
      >
        <Kbd>Space</Kbd> peek <Separator />{" "}
        <Kbd label="Up arrow">
          <KbdArrowUp />
        </Kbd>{" "}
        <Kbd label="Down arrow">
          <KbdArrowDown />
        </Kbd>{" "}
        move <Separator />{" "}
        <Kbd label="Left arrow">
          <KbdArrowLeft />
        </Kbd>{" "}
        <Kbd label="Right arrow">
          <KbdArrowRight />
        </Kbd>{" "}
        group <Separator />{" "}
        {isSelectable ? (
          <>
            <Kbd>X</Kbd> select <Separator />{" "}
          </>
        ) : null}
        <Kbd>Enter</Kbd> open
      </span>
    </div>
  )
}

function Separator() {
  return <span aria-hidden="true">·</span>
}

function FooterMessage<TItem>({
  dataset,
  state,
  count,
}: {
  dataset: Dataset<TItem>
  state: ListState
  count: number
}) {
  switch (state) {
    case "loaded":
      return (
        <span>
          {count} {dataset.noun}
        </span>
      )
    case "loading":
      return (
        <span>
          Loading {count} {dataset.noun}…
        </span>
      )
    case "partial":
      return (
        <span className="flex flex-wrap items-center gap-x-3">
          {dataset.partialMessage}
          <Link
            to="."
            search={(previous) => ({ ...previous, state: "loaded" })}
            className={cn(textLink, "text-foreground")}
          >
            {dataset.partialRetry}
          </Link>
        </span>
      )
    case "no-permission":
      return <span>{dataset.noPermissionMessage}</span>
  }
}

export function PeekContent<TItem>({
  dataset,
  item,
  state,
  onOpen,
}: {
  dataset: Dataset<TItem>
  item: TItem
  state: RowState
  onOpen: (value: string) => void
}) {
  const value = dataset.value(item)
  return (
    <div className="flex flex-col items-start gap-section">
      <div className="flex flex-col gap-related">
        <p className="text-muted-foreground text-xs tabular-nums">{dataset.key(item)}</p>
        <h2 className="text-balance font-semibold">{dataset.name(item)}</h2>
      </div>
      <ItemFields dataset={dataset} item={item} state={state} />
      <a
        href={`#${value}`}
        onClick={(event) => {
          event.preventDefault()
          onOpen(value)
        }}
        className={cn(textLink, "text-xs")}
      >
        Open {dataset.key(item)}
      </a>
    </div>
  )
}

function ItemPage<TItem>({
  dataset,
  item,
  state,
  onBack,
}: {
  dataset: Dataset<TItem>
  item: TItem
  state: RowState
  onBack: () => void
}) {
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <article className={cn(listSurface, "flex max-w-2xl flex-col items-start gap-section text-sm")}>
      <Button variant="ghost" size="sm" onClick={onBack} className="-ms-1.5">
        <ButtonMedia>
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel>Show {dataset.noun}</ButtonLabel>
      </Button>
      <div className="flex flex-col gap-related">
        <p className="text-muted-foreground text-xs tabular-nums">{dataset.key(item)}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-balance font-semibold text-xl tracking-tight outline-none"
        >
          {dataset.name(item)}
        </h2>
      </div>
      <ItemFields dataset={dataset} item={item} state={state} />
    </article>
  )
}

function ItemFields<TItem>({
  dataset,
  item,
  state,
}: {
  dataset: Dataset<TItem>
  item: TItem
  state: RowState
}) {
  return (
    <div className="flex flex-col gap-section">
      <p className="max-w-prose text-pretty text-sm leading-relaxed">{dataset.summary(item)}</p>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-related text-xs">
        {dataset.fields(item, state).map((field) => (
          <React.Fragment key={field.label}>
            <dt className="text-muted-foreground">{field.label}</dt>
            <dd className="tabular-nums">{field.value}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  )
}

export function ErrorMessage<TItem>({
  dataset,
  anchors,
}: {
  dataset: Dataset<TItem>
  anchors?: { message: number; retry: number }
}) {
  return (
    <section
      role="alert"
      data-anchor={anchors?.message}
      className={cn(
        listSurface,
        "flex min-h-56 flex-col items-center justify-center px-6 text-center"
      )}
    >
      <p className="font-medium">The {dataset.noun} could not load.</p>
      <p className="mt-1 max-w-sm text-pretty text-muted-foreground text-sm">
        The request timed out after 10 seconds.
      </p>
      <ButtonLink
        variant="outline"
        data-anchor={anchors?.retry}
        className="mt-5"
        render={<Link to="." search={(previous) => ({ ...previous, state: "loaded" })} />}
      >
        Retry
      </ButtonLink>
    </section>
  )
}

export type RowAnchors = ReadonlyMap<string, number>
