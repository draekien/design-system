import type * as React from "react"
import {
  type Accessibility,
  type AccessibilityExample,
  type AccessibilitySectionId,
  type AccessibilityTopic,
  accessibilityNav,
  type LabelledExample,
} from "../components/accessibility.ts"
import { measure } from "./contrast-measure.ts"
import { PageSection } from "./playground-controls.tsx"
import { DocTable } from "./specification-sections.tsx"

function Examples({
  examples,
}: {
  examples: ReadonlyArray<AccessibilityExample>
}): React.ReactElement | null {
  if (examples.length === 0) {
    return null
  }
  return (
    <ul className="grid justify-items-start gap-section rounded-lg border bg-background p-3 text-body sm:grid-cols-2">
      {examples.map(({ Specimen, text, measures }) => (
        <li
          key={text ?? measures.map((pair) => `${pair.foreground} ${pair.background}`).join()}
          className="flex flex-col items-start gap-related"
        >
          <Specimen />
          <span className="flex flex-col text-muted-foreground text-xs tabular-nums">
            {text === null ? null : <span>{text}</span>}
            {measures.map((pair) => (
              <span key={pair.term}>{measure(pair)}</span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  )
}

function Body({ children }: { children: string }): React.ReactElement {
  return <p className="max-w-lg text-pretty text-muted-foreground text-sm">{children}</p>
}

function Topic({ title, body, examples }: AccessibilityTopic): React.ReactElement {
  return (
    <div className="flex flex-col gap-related">
      <h3 className="font-semibold text-sm">{title}</h3>
      <Body>{body}</Body>
      <Examples examples={examples} />
    </div>
  )
}

function Labelled({ role, name, Specimen }: LabelledExample): React.ReactElement {
  return (
    <li className="flex flex-col items-start gap-related">
      <Specimen />
      <span className="rounded-sm border border-dashed px-1.5 py-0.5 text-muted-foreground text-xs">
        {role} · “{name}”
      </span>
    </li>
  )
}

export function AccessibilitySections({
  accessibility,
}: {
  accessibility: Accessibility
}): React.ReactElement {
  const { cases, topics, keyboard, labelling } = accessibility
  const content: Readonly<Record<AccessibilitySectionId, React.ReactNode>> = {
    "use-cases": (
      <>
        <Body>Someone using a keyboard or a screen reader can:</Body>
        <ul className="flex max-w-lg list-disc flex-col gap-related pl-5 text-pretty text-muted-foreground text-sm">
          {cases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </>
    ),
    "interaction-style": (
      <div className="flex flex-col gap-section">
        {topics.map((topic) => (
          <Topic key={topic.title} {...topic} />
        ))}
      </div>
    ),
    "keyboard-navigation":
      keyboard === undefined ? null : (
        <>
          <DocTable
            caption="Keyboard navigation"
            columns={["Keys", "Actions"]}
            rows={keyboard.keys.map(({ keys, action }) => ({
              key: action,
              cells: [keys, action],
            }))}
          />
          {keyboard.notes.map((note) => (
            <Body key={note}>{note}</Body>
          ))}
        </>
      ),
    "labelling-elements": (
      <>
        <Body>{labelling.body}</Body>
        <ul className="grid justify-items-start gap-section rounded-lg border bg-background p-3 text-body sm:grid-cols-2">
          {labelling.examples.map((example) => (
            <Labelled key={example.name} {...example} />
          ))}
        </ul>
      </>
    ),
  }
  return (
    <>
      {accessibilityNav(accessibility).map(({ id, label }) => (
        <PageSection key={id} id={id} title={label}>
          {content[id]}
        </PageSection>
      ))}
    </>
  )
}
