import { CardDescription, CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import {
  Entity,
  EntityDescription,
  EntityMedia,
  EntityName,
} from "@workspace/registry/components/entity.tsx"
import { Figure } from "@workspace/registry/components/figure.tsx"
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
} from "@workspace/registry/components/list.tsx"
import { Meter } from "@workspace/registry/components/meter.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import { RelativeTime } from "@workspace/registry/components/relative-time.tsx"
import {
  Status,
  StatusDescription,
  StatusMedia,
  StatusName,
} from "@workspace/registry/components/status.tsx"
import { useList } from "@workspace/registry/hooks/use-list.ts"
import * as React from "react"
import { avatarSources } from "../components/avatar/avatar.docs.ts"
import { AvatarPicture } from "../components/avatar/avatar-picture.tsx"
import { bulletSources } from "../components/bullet/bullet.docs.ts"
import { BulletSizes } from "../components/bullet/bullet-sizes.tsx"
import { buttonSources } from "../components/button/button.docs.ts"
import { ButtonPair } from "../components/button/button-pair.tsx"
import { cardSources } from "../components/card/card.docs.ts"
import { CardRecord } from "../components/card/card-record.tsx"
import { checkboxSources } from "../components/checkbox/checkbox.docs.ts"
import { CheckboxField } from "../components/checkbox/checkbox-field.tsx"
import { chipSources } from "../components/chip/chip.docs.ts"
import { ChipLabels } from "../components/chip/chip-labels.tsx"
import { consumerSource, requireSource } from "../components/item-docs.ts"
import { spinnerSources } from "../components/spinner/spinner.docs.ts"
import { SpinnerStatus } from "../components/spinner/spinner-status.tsx"
import { switchSources } from "../components/switch/switch.docs.ts"
import { SwitchSetting } from "../components/switch/switch-setting.tsx"
import { tableSources } from "../components/table/table.docs.ts"
import { TableSortable } from "../components/table/table-sortable.tsx"
import { toastSources } from "../components/toast/toast.docs.ts"
import { ToastTypes } from "../components/toast/toast-types.tsx"
import { tooltipSources } from "../components/tooltip/tooltip.docs.ts"
import { TooltipShortcutExample } from "../components/tooltip/tooltip-shortcut.tsx"

export type ComponentSpecimen = {
  fileName: string
  code: string
  Preview: () => React.ReactElement
}

const listRecords = [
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

function ListPreview() {
  const list = useList()
  const hintId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {listRecords.map((record) => (
          <ListRow key={record.id} {...list.getRowProps(record.id)}>
            <ListRowSelect
              label="Select"
              shortcut="X"
              {...list.selection.getCheckboxProps([record.id])}
            />
            <ListRowLink href={`#${record.id}`} {...list.getRowLinkProps(record.id)}>
              <ListRowSubject>
                <ListRowMedia>
                  <PreviewCard>
                    <PreviewCardTrigger>
                      <Status>
                        <StatusMedia fill={record.fill} />
                        <StatusName>{record.status}</StatusName>
                      </Status>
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
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · X selects the focused row
      </p>
    </div>
  )
}

const listCode = `import { CardName, CardSubject } from "@/components/card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"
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
import { Status, StatusMedia, StatusName } from "@/components/status"
import { useList } from "@/hooks/use-list"
import * as React from "react"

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
  const list = useList()
  const hintId = React.useId()
  return (
    <>
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {records.map((record) => (
          <ListRow key={record.id} {...list.getRowProps(record.id)}>
            <ListRowSelect
              label="Select"
              shortcut="X"
              {...list.selection.getCheckboxProps([record.id])}
            />
            <ListRowLink href={\`/records/\${record.id}\`} {...list.getRowLinkProps(record.id)}>
              <ListRowSubject>
                <ListRowMedia>
                  <PreviewCard>
                    <PreviewCardTrigger>
                      <Status>
                        <StatusMedia fill={record.fill} />
                        <StatusName>{record.status}</StatusName>
                      </Status>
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
        ))}
      </List>
      <p id={hintId}>↑ ↓ move between rows · X selects the focused row</p>
    </>
  )
}
`

function StatusPreview() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm">
      <Status>
        <StatusMedia fill="none" />
        <StatusName>Draft</StatusName>
      </Status>
      <Status>
        <StatusMedia fill="half" />
        <StatusName>In review</StatusName>
        <StatusDescription>since 3 Oct</StatusDescription>
      </Status>
      <Status>
        <StatusMedia fill="full" />
        <StatusName>Approved</StatusName>
      </Status>
    </div>
  )
}

const statusCode = `import { Status, StatusDescription, StatusMedia, StatusName } from "@/components/status"

export function StatusExample() {
  return (
    <>
      <Status>
        <StatusMedia fill="none" />
        <StatusName>Draft</StatusName>
      </Status>
      <Status>
        <StatusMedia fill="half" />
        <StatusName>In review</StatusName>
        <StatusDescription>since 3 Oct</StatusDescription>
      </Status>
      <Status>
        <StatusMedia fill="full" />
        <StatusName>Approved</StatusName>
      </Status>
    </>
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
    <div className="text-sm">
      <Meter value={0.4} max={1} format={{ style: "percent" }} aria-label="Paid" />
    </div>
  )
}

const meterCode = `import { Meter } from "@/components/meter"

export function MeterExample() {
  return <Meter value={0.4} max={1} format={{ style: "percent" }} aria-label="Paid" />
}
`

function RelativeTimePreview() {
  return (
    <div className="text-sm">
      <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />
    </div>
  )
}

const relativeTimeCode = `import { RelativeTime } from "@/components/relative-time"

export function RelativeTimeExample() {
  return <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />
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
    code: consumerSource(requireSource(avatarSources, "./avatar-picture.tsx")),
    Preview: AvatarPicture,
  },
  bullet: {
    fileName: "bullet-example.tsx",
    code: consumerSource(requireSource(bulletSources, "./bullet-sizes.tsx")),
    Preview: BulletSizes,
  },
  card: {
    fileName: "card-example.tsx",
    code: consumerSource(requireSource(cardSources, "./card-record.tsx")),
    Preview: CardRecord,
  },
  checkbox: {
    fileName: "checkbox-example.tsx",
    code: consumerSource(requireSource(checkboxSources, "./checkbox-field.tsx")),
    Preview: CheckboxField,
  },
  chip: {
    fileName: "chip-example.tsx",
    code: consumerSource(requireSource(chipSources, "./chip-labels.tsx")),
    Preview: ChipLabels,
  },
  button: {
    fileName: "button-example.tsx",
    code: consumerSource(requireSource(buttonSources, "./button-pair.tsx")),
    Preview: ButtonPair,
  },
  spinner: {
    fileName: "spinner-example.tsx",
    code: consumerSource(requireSource(spinnerSources, "./spinner-status.tsx")),
    Preview: SpinnerStatus,
  },
  switch: {
    fileName: "switch-example.tsx",
    code: consumerSource(requireSource(switchSources, "./switch-setting.tsx")),
    Preview: SwitchSetting,
  },
  toast: {
    fileName: "toast-example.tsx",
    code: consumerSource(requireSource(toastSources, "./toast-types.tsx")),
    Preview: ToastTypes,
  },
  tooltip: {
    fileName: "tooltip-example.tsx",
    code: consumerSource(requireSource(tooltipSources, "./tooltip-shortcut.tsx")),
    Preview: TooltipShortcutExample,
  },
  list: {
    fileName: "list-example.tsx",
    code: listCode,
    Preview: ListPreview,
  },
  table: {
    fileName: "table-example.tsx",
    code: consumerSource(requireSource(tableSources, "./table-sortable.tsx")),
    Preview: TableSortable,
  },
  status: { fileName: "status-example.tsx", code: statusCode, Preview: StatusPreview },
  entity: { fileName: "entity-example.tsx", code: entityCode, Preview: EntityPreview },
  figure: { fileName: "figure-example.tsx", code: figureCode, Preview: FigurePreview },
  meter: { fileName: "meter-example.tsx", code: meterCode, Preview: MeterPreview },
  "relative-time": {
    fileName: "relative-time-example.tsx",
    code: relativeTimeCode,
    Preview: RelativeTimePreview,
  },
  "preview-card": {
    fileName: "preview-card-example.tsx",
    code: previewCardCode,
    Preview: PreviewCardPreview,
  },
}
