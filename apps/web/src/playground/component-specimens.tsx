import { CardDescription, CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import {
  Entity,
  EntityDescription,
  EntityMedia,
  EntityName,
} from "@workspace/registry/components/entity.tsx"
import { Figure } from "@workspace/registry/components/figure.tsx"
import { Meter } from "@workspace/registry/components/meter.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import { RelativeTime } from "@workspace/registry/components/relative-time.tsx"
import type * as React from "react"
import { avatarSources } from "../item-docs/avatar/avatar.docs.ts"
import { AvatarPicture } from "../item-docs/avatar/avatar.picture.example.tsx"
import { buttonSources } from "../item-docs/button/button.docs.ts"
import { ButtonVariants } from "../item-docs/button/button-variants.tsx"
import { cardSources } from "../item-docs/card/card.docs.ts"
import { CardRecord } from "../item-docs/card/card.record.example.tsx"
import { checkboxSources } from "../item-docs/checkbox/checkbox.docs.ts"
import { CheckboxField } from "../item-docs/checkbox/checkbox.field.example.tsx"
import { chipSources } from "../item-docs/chip/chip.docs.ts"
import { ChipLabels } from "../item-docs/chip/chip.labels.example.tsx"
import { inlineItemSources } from "../item-docs/inline-item/inline-item.docs.ts"
import { InlineItemSizes } from "../item-docs/inline-item/inline-item.sizes.example.tsx"
import type { ExampleStates } from "../item-docs/item-docs.ts"
import { consumerSource, requireSource } from "../item-docs/item-docs.ts"
import { kbdSources } from "../item-docs/kbd/kbd.docs.ts"
import { KbdKeys } from "../item-docs/kbd/kbd.keys.example.tsx"
import { labelSources } from "../item-docs/label/label.docs.ts"
import { LabelField } from "../item-docs/label/label.field.example.tsx"
import { menuSources } from "../item-docs/menu/menu.docs.ts"
import { MenuRecordActions } from "../item-docs/menu/menu.record-actions.example.tsx"
import { popoverSources } from "../item-docs/popover/popover.docs.ts"
import { PopoverList } from "../item-docs/popover/popover.list.example.tsx"
import { selectionBarSources } from "../item-docs/selection-bar/selection-bar.docs.ts"
import { SelectionBarHold } from "../item-docs/selection-bar/selection-bar.hold.example.tsx"
import { separatorSources } from "../item-docs/separator/separator.docs.ts"
import { SeparatorGroups } from "../item-docs/separator/separator.groups.example.tsx"
import { spinnerSources } from "../item-docs/spinner/spinner.docs.ts"
import { SpinnerStatus } from "../item-docs/spinner/spinner.status.example.tsx"
import { switchSources } from "../item-docs/switch/switch.docs.ts"
import { SwitchSetting } from "../item-docs/switch/switch.setting.example.tsx"
import { tableSources } from "../item-docs/table/table.docs.ts"
import { TableSortable } from "../item-docs/table/table.sortable.example.tsx"
import { TabsContents } from "../item-docs/tabs/tabs.contents.example.tsx"
import { tabsSources } from "../item-docs/tabs/tabs.docs.ts"
import { toastSources } from "../item-docs/toast/toast.docs.ts"
import { ToastTypes } from "../item-docs/toast/toast-types.tsx"
import { toggleSources } from "../item-docs/toggle/toggle.docs.ts"
import { ToggleToolbar } from "../item-docs/toggle/toggle.toolbar.example.tsx"
import { toggleGroupSources } from "../item-docs/toggle-group/toggle-group.docs.ts"
import { ToggleGroupFormatting } from "../item-docs/toggle-group/toggle-group.formatting.example.tsx"
import { tooltipSources } from "../item-docs/tooltip/tooltip.docs.ts"
import { TooltipShortcutExample } from "../item-docs/tooltip/tooltip.shortcut.example.tsx"
import { ListPreview } from "./list-preview.tsx"

export type ComponentSpecimen = {
  fileName: string
  code: string
  Preview: React.ComponentType<ExampleStates>
  states?: ReadonlyArray<keyof ExampleStates>
  /** Names the specimen on Overview, for one that is not also an example. */
  title?: string
  description?: string
}

const listCode = `import { CardName, CardSubject } from "@/components/card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection"
import { cn } from "@/lib/cn"
import * as React from "react"

const dots = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
}

const records = [
  {
    id: "REC-101",
    name: "Vendor onboarding checklist",
    fill: "none",
    status: "Draft",
    owner: { initials: "MO", name: "Mira Okafor" },
  },
  {
    id: "REC-104",
    name: "Quarterly access review",
    fill: "half",
    status: "In review",
    owner: { initials: "DP", name: "Dev Patel" },
  },
  {
    id: "REC-109",
    name: "Data retention policy",
    fill: "full",
    status: "Approved",
    owner: { initials: "AL", name: "Ana Lim" },
  },
] as const

export function ListExample() {
  const selection = useSelection()
  const list = useList({ selection, selectableValues: records.map((record) => record.id) })
  const hintId = React.useId()
  return (
    <>
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {records.map((record) => (
          <RecordRow key={record.id} list={list} selection={selection} record={record} />
        ))}
      </List>
      <p id={hintId}>↑ ↓ move between rows · X selects the focused row</p>
    </>
  )
}

function RecordRow({
  list,
  selection,
  record,
}: {
  list: ListInstance
  selection: Selection
  record: (typeof records)[number]
}) {
  const row = useListRow(list, record.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowSelect
        label="Select"
        shortcut="X"
        {...useSelectionCheckbox(selection, [record.id])}
      />
      <ListRowLink href={\`/records/\${record.id}\`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowMedia>
            <PreviewCard>
              <PreviewCardTrigger>
                <InlineItem>
                  <InlineItemMedia className="size-2.5 text-current">
                    <span
                      className={cn(
                        "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
                        dots[record.fill]
                      )}
                    />
                  </InlineItemMedia>
                  <InlineItemLabel>{record.status}</InlineItemLabel>
                </InlineItem>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <CardName>{record.status}</CardName>
                </CardSubject>
              </PreviewCardContent>
            </PreviewCard>
          </ListRowMedia>
          <ListRowId narrow="hide">{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact narrow="abbreviate">
          <Entity>
            <EntityMedia>{record.owner.initials}</EntityMedia>
            <EntityName>{record.owner.name}</EntityName>
          </Entity>
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}
`

function EntityPreview() {
  return (
    <div className="text-sm">
      <Entity>
        <EntityMedia>MO</EntityMedia>
        <EntityName>Mira Okafor</EntityName>
        <EntityDescription>Security</EntityDescription>
      </Entity>
    </div>
  )
}

const entityCode = `import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity"

export function EntityExample() {
  return (
    <Entity>
      <EntityMedia>MO</EntityMedia>
      <EntityName>Mira Okafor</EntityName>
      <EntityDescription>Security</EntityDescription>
    </Entity>
  )
}
`

function FigurePreview() {
  return (
    <div className="flex w-40 text-sm">
      <Figure value={12_840.5} format={{ style: "currency", currency: "AUD" }} locale="en-AU" />
    </div>
  )
}

const figureCode = `import { Figure } from "@/components/figure"

export function FigureExample() {
  return <Figure value={12_840.5} format={{ style: "currency", currency: "AUD" }} locale="en-AU" />
}
`

function MeterPreview() {
  return (
    <div className="flex items-center gap-related text-sm">
      Paid
      <Meter value={0.4} max={1} format={{ style: "percent" }} aria-label="Paid" />
    </div>
  )
}

const meterCode = `import { Meter } from "@/components/meter"

export function MeterExample() {
  return (
    <div className="flex items-center gap-related text-sm">
      Paid
      <Meter value={0.4} max={1} format={{ style: "percent" }} aria-label="Paid" />
    </div>
  )
}
`

function RelativeTimePreview() {
  return (
    <div className="text-sm">
      Updated <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />
    </div>
  )
}

const relativeTimeCode = `import { RelativeTime } from "@/components/relative-time"

export function RelativeTimeExample() {
  return (
    <p className="text-sm">
      Updated <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />
    </p>
  )
}
`

function PreviewCardPreview() {
  return (
    <div className="text-sm">
      <PreviewCard>
        <PreviewCardTrigger>
          <Entity>
            <EntityMedia>MO</EntityMedia>
            <EntityName>Mira Okafor</EntityName>
          </Entity>
        </PreviewCardTrigger>
        <PreviewCardContent>
          <CardSubject>
            <CardName>Mira Okafor</CardName>
            <CardDescription>Record owner · Security</CardDescription>
          </CardSubject>
        </PreviewCardContent>
      </PreviewCard>
    </div>
  )
}

const previewCardCode = `import { CardDescription, CardName, CardSubject } from "@/components/card"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"

export function PreviewCardExample() {
  return (
    <PreviewCard>
      <PreviewCardTrigger>
        <Entity>
          <EntityMedia>MO</EntityMedia>
          <EntityName>Mira Okafor</EntityName>
        </Entity>
      </PreviewCardTrigger>
      <PreviewCardContent>
        <CardSubject>
          <CardName>Mira Okafor</CardName>
          <CardDescription>Record owner · Security</CardDescription>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  )
}
`

export const componentSpecimens: Readonly<Record<string, ComponentSpecimen>> = {
  avatar: {
    fileName: "avatar-example.tsx",
    code: consumerSource(requireSource(avatarSources, "./avatar.picture.example.tsx")),
    Preview: AvatarPicture,
  },
  "inline-item": {
    fileName: "inline-item-example.tsx",
    code: consumerSource(requireSource(inlineItemSources, "./inline-item.sizes.example.tsx")),
    Preview: InlineItemSizes,
  },
  card: {
    fileName: "card-example.tsx",
    code: consumerSource(requireSource(cardSources, "./card.record.example.tsx")),
    Preview: CardRecord,
  },
  checkbox: {
    fileName: "checkbox-example.tsx",
    code: consumerSource(requireSource(checkboxSources, "./checkbox.field.example.tsx")),
    Preview: CheckboxField,
  },
  chip: {
    fileName: "chip-example.tsx",
    code: consumerSource(requireSource(chipSources, "./chip.labels.example.tsx")),
    Preview: ChipLabels,
  },
  button: {
    title: "All variants",
    description: "Use to compare every variant side by side.",
    fileName: "button-example.tsx",
    code: consumerSource(requireSource(buttonSources, "./button-variants.tsx")),
    Preview: ButtonVariants,
    states: ["loading", "disabled"],
  },
  label: {
    fileName: "label-example.tsx",
    code: consumerSource(requireSource(labelSources, "./label.field.example.tsx")),
    Preview: LabelField,
  },
  separator: {
    fileName: "separator-example.tsx",
    code: consumerSource(requireSource(separatorSources, "./separator.groups.example.tsx")),
    Preview: SeparatorGroups,
  },
  spinner: {
    fileName: "spinner-example.tsx",
    code: consumerSource(requireSource(spinnerSources, "./spinner.status.example.tsx")),
    Preview: SpinnerStatus,
  },
  switch: {
    fileName: "switch-example.tsx",
    code: consumerSource(requireSource(switchSources, "./switch.setting.example.tsx")),
    Preview: SwitchSetting,
  },
  toggle: {
    fileName: "toggle-example.tsx",
    code: consumerSource(requireSource(toggleSources, "./toggle.toolbar.example.tsx")),
    Preview: ToggleToolbar,
  },
  menu: {
    fileName: "menu-example.tsx",
    code: consumerSource(requireSource(menuSources, "./menu.record-actions.example.tsx")),
    Preview: MenuRecordActions,
  },
  "toggle-group": {
    fileName: "toggle-group-example.tsx",
    code: consumerSource(
      requireSource(toggleGroupSources, "./toggle-group.formatting.example.tsx")
    ),
    Preview: ToggleGroupFormatting,
  },
  toast: {
    title: "Types",
    description: "Use the type that matches what the message reports.",
    fileName: "toast-example.tsx",
    code: consumerSource(requireSource(toastSources, "./toast-types.tsx")),
    Preview: ToastTypes,
  },
  "selection-bar": {
    fileName: "selection-bar-example.tsx",
    code: consumerSource(requireSource(selectionBarSources, "./selection-bar.hold.example.tsx")),
    Preview: SelectionBarHold,
  },
  tooltip: {
    fileName: "tooltip-example.tsx",
    code: consumerSource(requireSource(tooltipSources, "./tooltip.shortcut.example.tsx")),
    Preview: TooltipShortcutExample,
  },
  list: {
    title: "Records",
    description: "Use for records the reader scans to find one.",
    fileName: "list-example.tsx",
    code: listCode,
    Preview: ListPreview,
  },
  table: {
    fileName: "table-example.tsx",
    code: consumerSource(requireSource(tableSources, "./table.sortable.example.tsx")),
    Preview: TableSortable,
  },
  entity: {
    title: "Person",
    description: "Use to name a person with their team.",
    fileName: "entity-example.tsx",
    code: entityCode,
    Preview: EntityPreview,
  },
  figure: {
    title: "Currency",
    description: "Use for an amount of money.",
    fileName: "figure-example.tsx",
    code: figureCode,
    Preview: FigurePreview,
  },
  meter: {
    title: "Percent",
    description: "Use for how much of a whole is done.",
    fileName: "meter-example.tsx",
    code: meterCode,
    Preview: MeterPreview,
  },
  "relative-time": {
    title: "Hours ago",
    description: "Use for when something recently happened.",
    fileName: "relative-time-example.tsx",
    code: relativeTimeCode,
    Preview: RelativeTimePreview,
  },
  tabs: {
    fileName: "tabs-example.tsx",
    code: consumerSource(requireSource(tabsSources, "./tabs.contents.example.tsx")),
    Preview: TabsContents,
  },
  kbd: {
    fileName: "kbd-example.tsx",
    code: consumerSource(requireSource(kbdSources, "./kbd.keys.example.tsx")),
    Preview: KbdKeys,
  },
  popover: {
    fileName: "popover-example.tsx",
    code: consumerSource(requireSource(popoverSources, "./popover.list.example.tsx")),
    Preview: PopoverList,
  },
  "preview-card": {
    title: "Person card",
    description: "Use to show more about a person without leaving.",
    fileName: "preview-card-example.tsx",
    code: previewCardCode,
    Preview: PreviewCardPreview,
  },
}
