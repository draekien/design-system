import * as React from "react"
import { Button, type ButtonProps } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"

type Report = React.Dispatch<React.SetStateAction<string>>

type States = Pick<ButtonProps, "loading" | "disabled">

type SizedLook =
  | { variant?: "filled"; color?: "primary" | "secondary" | "destructive" }
  | { variant: "outline"; color?: "neutral" }
  | { variant: "ghost"; color?: "neutral" | "destructive" }

type Look = (SizedLook & { size?: "sm" }) | { variant: "inline" }

type Action = Readonly<{
  look: SizedLook
  verb: string
  name: string
  result: string
}>

const groups: ReadonlyArray<Readonly<{ title: string; actions: ReadonlyArray<Action> }>> = [
  {
    title: "Filled",
    actions: [
      { look: {}, verb: "publish", name: "rates", result: "Rates published" },
      { look: { color: "secondary" }, verb: "close", name: "March", result: "March closed" },
      {
        look: { color: "destructive" },
        verb: "delete",
        name: "INV-2039",
        result: "INV-2039 deleted",
      },
    ],
  },
  {
    title: "Outline",
    actions: [
      {
        look: { variant: "outline" },
        verb: "archive",
        name: "Finance",
        result: "Finance archived",
      },
    ],
  },
  {
    title: "Ghost",
    actions: [
      { look: { variant: "ghost" }, verb: "revoke", name: "link", result: "Link revoked" },
      {
        look: { variant: "ghost", color: "destructive" },
        verb: "remove",
        name: "Priya",
        result: "Priya removed",
      },
    ],
  },
]

export function ButtonConfirm({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-section">
      {groups.map(({ title, actions }) => (
        <Group key={title} title={title}>
          {(report) =>
            actions.map(({ look, verb, name, result }) => (
              <Row key={name}>
                <ConfirmButton
                  loading={loading}
                  disabled={disabled}
                  look={look}
                  verb={verb}
                  name={name}
                  result={result}
                  report={report}
                />
                <ConfirmButton
                  loading={loading}
                  disabled={disabled}
                  look={{ ...look, size: "sm" }}
                  verb={verb}
                  name={name}
                  result={result}
                  report={report}
                />
              </Row>
            ))
          }
        </Group>
      ))}
      <Group title="Inline">
        {(report) => (
          <ConfirmButton
            loading={loading}
            disabled={disabled}
            look={{ variant: "inline" }}
            verb="discard"
            name="draft"
            result="Draft discarded"
            report={report}
          />
        )}
      </Group>
    </div>
  )
}

function ConfirmButton({
  look,
  verb,
  name,
  result,
  report,
  loading,
  disabled,
}: States &
  Readonly<{
    look: Look
    verb: string
    name: string
    result: string
    report: Report
  }>): React.ReactElement {
  const [isDone, setIsDone] = React.useState(false)

  React.useEffect(() => {
    if (!isDone) {
      return
    }
    const timer = window.setTimeout(() => {
      setIsDone(false)
      report((shown) => (shown === result ? "" : shown))
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [isDone, result, report])

  const label = `${verb.charAt(0).toUpperCase()}${verb.slice(1)} ${name}`
  const confirm = useConfirmAction({
    verb,
    question: `${label}?`,
    onConfirm: () => {
      setIsDone(true)
      report(result)
    },
  })

  return (
    <Button
      {...look}
      loading={loading}
      disabled={disabled === true || isDone}
      focusableWhenDisabled
      {...confirm}
    >
      {label}
    </Button>
  )
}

function Group({
  title,
  children,
}: Readonly<{
  title: string
  children: (report: Report) => React.ReactNode
}>): React.ReactElement {
  const [result, setResult] = React.useState("")

  return (
    <fieldset className="flex w-full min-w-0 flex-col items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      <legend className="mx-auto mb-2 text-label text-muted-foreground">{title}</legend>
      {children(setResult)}
      <p role="status" className="min-h-lh text-body text-muted-foreground">
        {result}
      </p>
    </fieldset>
  )
}

function Row({ children }: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] items-center justify-items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      {children}
    </div>
  )
}
