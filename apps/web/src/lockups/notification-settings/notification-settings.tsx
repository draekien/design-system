import { Field } from "@base-ui/react/field"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Card, CardId, CardMissing, CardName, CardSubject } from "@/components/card.tsx"
import { Switch } from "@/components/switch.tsx"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"
import { cn } from "@/lib/cn.ts"
import { retryClass } from "../shared/card.styles.ts"
import { EntityChip } from "../shared/entity-people.tsx"
import { ownerProfile } from "../shared/profile-people.ts"
import { Bar, RetryLink } from "../shared/wireframe-parts.tsx"
import { failedReason, failedTitle, lockedReason } from "./notification-settings.data.ts"

const record = sampleRecords[0]

type Setting = Readonly<{ id: string; label: string; on: boolean; locked: boolean }>

const settings: ReadonlyArray<Setting> = [
  { id: "assigned", label: "It's assigned to me", on: true, locked: false },
  { id: "comments", label: "Someone comments", on: false, locked: false },
  { id: "status", label: "Its status changes", on: true, locked: false },
  { id: "deleted", label: "It's deleted", on: false, locked: true },
]

const saveMs = 600

const noteId = "notification-settings-note"

const missingSetting = "status"

type SettingRowState =
  | Readonly<{ kind: "loading" }>
  | Readonly<{ kind: "missing"; text: string }>
  | Readonly<{
      kind: "switch"
      checked: boolean
      pending?: boolean
      disabled?: boolean
      readOnly?: boolean
    }>

type SettingsAnchors = Readonly<{
  card: number
  subject: number
  group?: number
  label?: number
  control?: number
  reason?: number
  note?: number
  missing?: number
  alert?: number
}>

type RowAnchors = Pick<SettingsAnchors, "label" | "control" | "reason" | "missing">

function rowAnchors(
  setting: Setting,
  index: number,
  anchors: SettingsAnchors | undefined
): RowAnchors | undefined {
  if (anchors === undefined) {
    return undefined
  }
  if (index === 0) {
    return { label: anchors.label, control: anchors.control }
  }
  if (setting.id === missingSetting) {
    return { missing: anchors.missing }
  }
  return setting.locked ? { reason: anchors.reason } : undefined
}

const labelClass = "flex min-h-row items-center justify-between gap-related"

const lineClass = "text-muted-foreground text-xs leading-5"

/** One setting: its label on the left, its switch at the right end, and its reason under it. */
export function SettingRow({
  label,
  state,
  reason,
  onCheckedChange,
  anchors,
}: {
  label: string
  state: SettingRowState
  reason?: string
  onCheckedChange?: (checked: boolean) => void
  anchors?: RowAnchors
}): React.ReactElement {
  const labelText = <span data-anchor={anchors?.label}>{label}</span>
  return (
    <Field.Root disabled={state.kind === "switch" && state.disabled} className="flex flex-col">
      {state.kind === "switch" ? (
        <Field.Label
          className={cn(
            labelClass,
            state.readOnly ? "cursor-default" : "cursor-pointer data-disabled:cursor-not-allowed",
            state.pending && "cursor-progress"
          )}
        >
          {labelText}
          <span data-anchor={anchors?.control} className="flex">
            <Switch
              checked={state.checked}
              pending={state.pending}
              readOnly={state.readOnly}
              onCheckedChange={onCheckedChange}
            />
          </span>
        </Field.Label>
      ) : (
        <fieldset
          aria-label={`${label}: ${state.kind === "missing" ? state.text : "Loading"}`}
          className="min-w-0"
        >
          <div className={labelClass}>
            {labelText}
            {state.kind === "missing" ? (
              <span data-anchor={anchors?.missing} className="text-label">
                <CardMissing>{state.text}</CardMissing>
              </span>
            ) : (
              <span data-anchor={anchors?.control} className="flex">
                <Bar className="h-4 w-[--spacing(13.25)]" />
              </span>
            )}
          </div>
        </fieldset>
      )}
      {reason === undefined ? null : (
        <Field.Description data-anchor={anchors?.reason} className={cn(lineClass, "pb-1")}>
          {reason}
        </Field.Description>
      )}
    </Field.Root>
  )
}

function SettingsFrame({
  loading = false,
  anchors,
  className,
  children,
}: {
  loading?: boolean
  anchors?: Pick<SettingsAnchors, "card" | "subject">
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Card
      data-anchor={anchors?.card}
      className={cn("w-full max-w-md", className)}
      render={<section aria-busy={loading} aria-label={`Notifications for ${record.title}`} />}
    >
      <CardSubject data-anchor={anchors?.subject}>
        <CardId>{record.id}</CardId>
        <CardName>{record.title}</CardName>
      </CardSubject>
      {children}
    </Card>
  )
}

/** The settings card: the record it belongs to, then its settings under one heading. */
export function SettingsCard({
  loading = false,
  note,
  anchors,
  className,
  children,
}: {
  loading?: boolean
  note?: React.ReactNode
  anchors?: Pick<SettingsAnchors, "card" | "subject" | "group">
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <SettingsFrame loading={loading} anchors={anchors} className={className}>
      <fieldset
        data-anchor={anchors?.group}
        aria-describedby={note === undefined ? undefined : noteId}
        className="flex min-w-0 flex-col text-body"
      >
        <legend className="text-label text-muted-foreground">Email me when</legend>
        {children}
      </fieldset>
      {note}
    </SettingsFrame>
  )
}

function rowState(
  setting: Setting,
  state: FixtureState,
  checked: boolean,
  pending: boolean
): SettingRowState {
  const base = { kind: "switch", checked, pending, disabled: setting.locked } as const
  switch (state) {
    case "loading":
      return { kind: "loading" }
    case "partial":
      return setting.id === missingSetting ? { kind: "missing", text: "Unavailable" } : base
    case "no-permission":
      return setting.locked ? base : { ...base, readOnly: true }
    case "loaded":
    case "error":
      return base
  }
}

function Note({
  anchor,
  children,
}: {
  anchor?: number
  children: React.ReactNode
}): React.ReactElement {
  return (
    <p id={noteId} data-anchor={anchor} className={lineClass}>
      {children}
    </p>
  )
}

function OwnerNote({ anchor }: { anchor?: number }): React.ReactElement {
  return (
    <Note anchor={anchor}>
      Only <EntityChip profile={ownerProfile} />, the record's owner, can change these.
    </Note>
  )
}

function settingsNote(state: FixtureState, anchor: number | undefined): React.ReactNode {
  switch (state) {
    case "partial":
      return (
        <Note anchor={anchor}>
          Couldn't load whether status changes email you. <RetryLink className={retryClass} />
        </Note>
      )
    case "no-permission":
      return <OwnerNote anchor={anchor} />
    case "loaded":
    case "loading":
    case "error":
      return undefined
  }
}

const failsOnce = "comments"

function useSave(): Readonly<{
  values: Readonly<Record<string, boolean>>
  saving: ReadonlySet<string>
  announcement: string
  save: (setting: Setting, checked: boolean) => void
}> {
  const toasts = useToastManager()
  const [values, setValues] = React.useState<Readonly<Record<string, boolean>>>(() =>
    Object.fromEntries(settings.map(({ id, on }) => [id, on]))
  )
  const [saving, setSaving] = React.useState<ReadonlySet<string>>(new Set())
  const [announcement, setAnnouncement] = React.useState("")
  const failed = React.useRef(new Set<string>())
  const timers = React.useRef(new Set<number>())

  React.useEffect(() => {
    const pending = timers.current
    return () => {
      for (const timer of pending) window.clearTimeout(timer)
    }
  }, [])

  function save(setting: Setting, checked: boolean) {
    const fails = setting.id === failsOnce && !failed.current.has(setting.id)
    const toastId = `save-${setting.id}`
    toasts.close(toastId)
    setValues((previous) => ({ ...previous, [setting.id]: checked }))
    setSaving((previous) => new Set(previous).add(setting.id))
    setAnnouncement(`${setting.label}: saving`)
    const timer = window.setTimeout(() => {
      timers.current.delete(timer)
      setSaving((previous) => {
        const next = new Set(previous)
        next.delete(setting.id)
        return next
      })
      if (fails) {
        failed.current.add(setting.id)
        setValues((previous) => ({ ...previous, [setting.id]: !checked }))
        setAnnouncement("")
        toasts.add({
          id: toastId,
          type: "error",
          title: failedTitle(record.id, setting.label, checked),
          description: failedReason,
          timeout: 0,
          actionProps: {
            children: "Try again",
            onClick: () => save(setting, checked),
          },
        })
        return
      }
      setAnnouncement(`${setting.label}: ${checked ? "on" : "off"}, saved`)
    }, saveMs)
    timers.current.add(timer)
  }

  return { values, saving, announcement, save }
}

/** The notification settings lockup: which events about one record email the caller, each saved as soon as it is pressed. */
export function NotificationSettingsLockup({
  state,
  anchors,
}: {
  state: FixtureState
  anchors?: SettingsAnchors
}): React.ReactElement {
  return (
    <ToastProvider key={state}>
      <SettingsLockup state={state} anchors={anchors} />
      <Toast />
    </ToastProvider>
  )
}

function SettingsLockup({
  state,
  anchors,
}: {
  state: FixtureState
  anchors?: SettingsAnchors
}): React.ReactElement {
  const { values, saving, announcement, save } = useSave()
  if (state === "error") {
    return (
      <SettingsFrame anchors={anchors}>
        <p role="alert" data-anchor={anchors?.alert} className="text-body">
          Couldn't load notification settings: the request timed out.{" "}
          <RetryLink className={retryClass} />
        </p>
      </SettingsFrame>
    )
  }
  return (
    <SettingsCard
      loading={state === "loading"}
      note={settingsNote(state, anchors?.note)}
      anchors={anchors}
    >
      {settings.map((setting, index) => (
        <SettingRow
          key={setting.id}
          label={setting.label}
          state={rowState(setting, state, values[setting.id] ?? setting.on, saving.has(setting.id))}
          reason={setting.locked ? lockedReason : undefined}
          onCheckedChange={(checked) => save(setting, checked)}
          anchors={rowAnchors(setting, index, anchors)}
        />
      ))}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </SettingsCard>
  )
}

type Specimen = Readonly<{
  caption: string
  width?: string
  note?: React.ReactNode
  rows: ReadonlyArray<Readonly<{ label: string; state: SettingRowState; reason?: string }>>
}>

const specimens: ReadonlyArray<Specimen> = [
  {
    caption: "Saving",
    rows: [{ label: "Someone comments", state: { kind: "switch", checked: true, pending: true } }],
  },
  {
    caption: "Read-only",
    note: <OwnerNote />,
    rows: [
      { label: "It's assigned to me", state: { kind: "switch", checked: true, readOnly: true } },
      { label: "Someone comments", state: { kind: "switch", checked: false, readOnly: true } },
    ],
  },
  {
    caption: "Disabled, with its reason",
    rows: [
      {
        label: "It's deleted",
        state: { kind: "switch", checked: false, disabled: true },
        reason: lockedReason,
      },
    ],
  },
  {
    caption: "288px: the narrowest card",
    width: "max-w-72",
    rows: settings.map((setting) => ({
      label: setting.label,
      state: { kind: "switch", checked: setting.on, disabled: setting.locked },
      reason: setting.locked ? lockedReason : undefined,
    })),
  },
]

function NotSavedSpecimen(): React.ReactElement {
  const toasts = useToastManager()
  const added = React.useRef<boolean>(false)
  React.useEffect(() => {
    if (added.current) {
      return
    }
    added.current = true
    toasts.add({
      id: "save-comments",
      type: "error",
      title: failedTitle(record.id, "Someone comments", true),
      description: failedReason,
      timeout: 0,
      actionProps: { children: "Try again" },
    })
  }, [toasts])
  return (
    <SettingsCard>
      <SettingRow label="Someone comments" state={{ kind: "switch", checked: false }} />
    </SettingsCard>
  )
}

/** The States view: a setting saving, one that did not save, read-only and locked settings, and the narrowest card. */
export function NotificationSettingsStates(): React.ReactElement {
  return (
    <section className="flex flex-col gap-section">
      <figure className="flex flex-col gap-related">
        <figcaption>
          <h2 className="text-label text-muted-foreground">
            Not saved: set back to off, with its error toast in the corner
          </h2>
        </figcaption>
        <ToastProvider>
          <NotSavedSpecimen />
          <Toast />
        </ToastProvider>
      </figure>
      {specimens.map((specimen) => (
        <figure key={specimen.caption} className="flex flex-col gap-related">
          <figcaption>
            <h2 className="text-label text-muted-foreground">{specimen.caption}</h2>
          </figcaption>
          <SettingsCard className={specimen.width} note={specimen.note}>
            {specimen.rows.map((row) => (
              <SettingRow key={row.label} label={row.label} state={row.state} reason={row.reason} />
            ))}
          </SettingsCard>
        </figure>
      ))}
    </section>
  )
}
