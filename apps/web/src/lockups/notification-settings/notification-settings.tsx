import { Field } from "@base-ui/react/field"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Card, CardId, CardMissing, CardName, CardSubject } from "@/components/card.tsx"
import { Switch } from "@/components/switch.tsx"
import { cn } from "@/lib/cn.ts"
import { Bar, RetryLink } from "../../experiments/wireframe-parts.tsx"
import { retryClass } from "../record-card/card-styles.ts"
import { Note } from "../record-card/record-card.tsx"
import { failedError, lockedReason } from "./notification-settings-data.ts"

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

type SettingRowState =
  | Readonly<{ kind: "loading" }>
  | Readonly<{ kind: "missing"; text: string }>
  | Readonly<{
      kind: "switch"
      checked: boolean
      pending?: boolean
      error?: string
      disabled?: boolean
      readOnly?: boolean
    }>

type SettingsAnchors = Readonly<{
  card: number
  subject: number
  group: number
  label: number
  control: number
  reason: number
}>

function rowAnchors(
  setting: Setting,
  index: number,
  anchors: SettingsAnchors | undefined
): Pick<SettingsAnchors, "label" | "control"> | Pick<SettingsAnchors, "reason"> | undefined {
  if (anchors === undefined) {
    return undefined
  }
  if (index === 0) {
    return { label: anchors.label, control: anchors.control }
  }
  return setting.locked ? { reason: anchors.reason } : undefined
}

const labelClass = "flex min-h-row items-center justify-between gap-related"

const lineClass = "-mt-1 pb-1 text-label"

/** One setting: its label on the left, its switch at the right end, and its reason or error under it. */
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
  anchors?: Partial<Pick<SettingsAnchors, "label" | "control" | "reason">>
}): React.ReactElement {
  const error = state.kind === "switch" ? state.error : undefined
  const labelText = <span data-anchor={anchors?.label}>{label}</span>
  return (
    <Field.Root
      disabled={state.kind === "switch" && state.disabled}
      invalid={error !== undefined}
      className="flex flex-col"
    >
      {state.kind === "switch" ? (
        <Field.Label className={labelClass}>
          {labelText}
          <span data-anchor={anchors?.control} className="flex">
            <Switch
              checked={state.checked}
              pending={state.pending}
              readOnly={state.readOnly}
              aria-invalid={error === undefined ? undefined : true}
              onCheckedChange={onCheckedChange}
            />
          </span>
        </Field.Label>
      ) : (
        <fieldset
          aria-label={state.kind === "missing" ? `${label}: ${state.text}` : label}
          className="min-w-0"
        >
          <div className={labelClass}>
            {labelText}
            {state.kind === "missing" ? (
              <span className="text-label">
                <CardMissing>{state.text}</CardMissing>
              </span>
            ) : (
              <Bar className="h-4 w-13" />
            )}
          </div>
        </fieldset>
      )}
      {reason === undefined ? null : (
        <Field.Description
          data-anchor={anchors?.reason}
          className={cn(lineClass, "text-muted-foreground")}
        >
          {reason}
        </Field.Description>
      )}
      {error === undefined ? null : (
        <Field.Error match className={cn(lineClass, "text-destructive")}>
          {error}
        </Field.Error>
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

function rowState(setting: Setting, state: FixtureState): SettingRowState {
  switch (state) {
    case "loading":
      return { kind: "loading" }
    case "partial":
      return setting.id === "status"
        ? { kind: "missing", text: "Unavailable" }
        : { kind: "switch", checked: setting.on, disabled: setting.locked }
    case "no-permission":
      return setting.locked
        ? { kind: "switch", checked: setting.on, disabled: true }
        : { kind: "switch", checked: setting.on, readOnly: true }
    case "loaded":
    case "error":
      return { kind: "switch", checked: setting.on, disabled: setting.locked }
  }
}

function settingsNote(state: FixtureState): React.ReactNode {
  switch (state) {
    case "partial":
      return (
        <Note id={noteId}>
          Couldn't load whether status changes email you. <RetryLink className={retryClass} />
        </Note>
      )
    case "no-permission":
      return <Note id={noteId}>Only {record.owner}, the record's owner, can change these.</Note>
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
  errors: Readonly<Record<string, string>>
  announcement: string
  save: (setting: Setting, checked: boolean) => void
}> {
  const [values, setValues] = React.useState<Readonly<Record<string, boolean>>>(() =>
    Object.fromEntries(settings.map(({ id, on }) => [id, on]))
  )
  const [saving, setSaving] = React.useState<ReadonlySet<string>>(new Set())
  const [errors, setErrors] = React.useState<Readonly<Record<string, string>>>({})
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
    setValues((previous) => ({ ...previous, [setting.id]: checked }))
    setErrors(({ [setting.id]: _, ...rest }) => rest)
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
        setErrors((previous) => ({ ...previous, [setting.id]: failedError }))
        setAnnouncement(`${setting.label}: ${failedError}`)
        return
      }
      setAnnouncement((previous) =>
        previous.endsWith(failedError) && !previous.startsWith(setting.label)
          ? previous
          : `${setting.label}: saved`
      )
    }, saveMs)
    timers.current.add(timer)
  }

  return { values, saving, errors, announcement, save }
}

/** The notification settings lockup: which events about one record email the caller, each saved as soon as it is pressed. */
export function NotificationSettingsLockup({
  state,
  anchors,
}: {
  state: FixtureState
  anchors?: SettingsAnchors
}): React.ReactElement {
  return <SettingsLockup key={state} state={state} anchors={anchors} />
}

function SettingsLockup({
  state,
  anchors,
}: {
  state: FixtureState
  anchors?: SettingsAnchors
}): React.ReactElement {
  const { values, saving, errors, announcement, save } = useSave()
  if (state === "error") {
    return (
      <SettingsFrame anchors={anchors}>
        <p role="alert" className="text-body">
          Couldn't load notification settings: the request timed out.{" "}
          <RetryLink className={retryClass} />
        </p>
      </SettingsFrame>
    )
  }
  return (
    <SettingsCard loading={state === "loading"} note={settingsNote(state)} anchors={anchors}>
      {settings.map((setting, index) => {
        const base = rowState(setting, state)
        return (
          <SettingRow
            key={setting.id}
            label={setting.label}
            state={
              base.kind === "switch"
                ? {
                    ...base,
                    checked: values[setting.id] ?? setting.on,
                    pending: saving.has(setting.id),
                    error: errors[setting.id],
                  }
                : base
            }
            reason={setting.locked ? lockedReason : undefined}
            onCheckedChange={(checked) => save(setting, checked)}
            anchors={rowAnchors(setting, index, anchors)}
          />
        )
      })}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </SettingsCard>
  )
}

type Specimen = Readonly<{
  caption: string
  width?: string
  rows: ReadonlyArray<Readonly<{ label: string; state: SettingRowState; reason?: string }>>
}>

const specimens: ReadonlyArray<Specimen> = [
  {
    caption: "Saving",
    rows: [{ label: "Someone comments", state: { kind: "switch", checked: true, pending: true } }],
  },
  {
    caption: "Not saved",
    rows: [
      { label: "Someone comments", state: { kind: "switch", checked: false, error: failedError } },
    ],
  },
  {
    caption: "Not saved, back on",
    rows: [
      {
        label: "It's assigned to me",
        state: { kind: "switch", checked: true, error: failedError },
      },
    ],
  },
  {
    caption: "Read-only",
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

/** The States view: a setting saving, failed saves, read-only and locked settings, and the narrowest card. */
export function NotificationSettingsStates(): React.ReactElement {
  return (
    <section className="flex flex-col gap-section">
      {specimens.map((specimen) => (
        <figure key={specimen.caption} className="flex flex-col gap-related">
          <figcaption>
            <h2 className="text-label text-muted-foreground">{specimen.caption}</h2>
          </figcaption>
          <SettingsCard className={specimen.width}>
            {specimen.rows.map((row) => (
              <SettingRow key={row.label} label={row.label} state={row.state} reason={row.reason} />
            ))}
          </SettingsCard>
        </figure>
      ))}
    </section>
  )
}
