import { Alert02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?raw suffix to the file as a string
import tokenCss from "@workspace/registry/styles/tokens.gen.css?raw"
import type * as React from "react"
import { contrastRatio, type Oklch, readThemes } from "@/tokens/contrast.ts"
import {
  type Accessibility,
  type AccessibilityExample,
  type AccessibilitySectionId,
  type AccessibilityTopic,
  accessibilityNav,
  type ContrastPair,
  type LabelledExample,
} from "../components/accessibility.ts"
import { PageSection } from "./playground-controls.tsx"
import { textLink } from "./playground-styles.ts"
import { DocTable } from "./specification-sections.tsx"

const themes = readThemes(tokenCss)
const issues = "https://github.com/draekien/design-system/issues"

function colourOf(theme: keyof typeof themes, token: string): Oklch {
  const colour = themes[theme][token]
  if (colour == null) {
    throw new Error(`--${token} is not an opaque colour in the ${theme} theme.`)
  }
  return colour
}

function measure({ term, foreground, background }: ContrastPair): string {
  const ratios = (["light", "dark"] as const).map((theme) => {
    const value = contrastRatio(colourOf(theme, foreground), colourOf(theme, background))
    return `${value.toFixed(2)}:1 ${theme}`
  })
  return `${term} ${ratios.join(", ")}`
}

function Examples({
  examples,
}: {
  examples: ReadonlyArray<AccessibilityExample>
}): React.ReactElement | null {
  if (examples.length === 0) {
    return null
  }
  return (
    <ul className="flex flex-col items-start gap-section rounded-lg border bg-background p-3 text-body sm:flex-row sm:flex-wrap">
      {examples.map(({ Specimen, text, measures }) => (
        <li
          key={text ?? measures.map((pair) => pair.foreground).join()}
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

function Warning({ text, issue }: { text: string; issue: number }): React.ReactElement {
  return (
    <p className="flex max-w-2xl gap-related rounded-md bg-error px-3 py-2 text-error-foreground text-sm">
      <HugeiconsIcon
        icon={Alert02Icon}
        size={16}
        strokeWidth={2}
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      />
      <span className="text-pretty">
        <strong className="font-semibold">Known issue:</strong> {text}{" "}
        <a href={`${issues}/${issue}`} className={textLink}>
          Issue #{issue}
        </a>{" "}
        tracks the fix.
      </span>
    </p>
  )
}

function Body({ children }: { children: string }): React.ReactElement {
  return <p className="max-w-2xl text-pretty text-muted-foreground text-sm">{children}</p>
}

function Topic({ title, body, examples, warning }: AccessibilityTopic): React.ReactElement {
  return (
    <div className="flex flex-col gap-related">
      <h3 className="font-semibold text-sm">{title}</h3>
      <Body>{body}</Body>
      <Examples examples={examples} />
      {warning === null ? null : <Warning {...warning} />}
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
        <ul className="flex max-w-2xl list-disc flex-col gap-related pl-5 text-pretty text-muted-foreground text-sm">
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
    "keyboard-navigation": (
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
        <ul className="flex flex-col items-start gap-section rounded-lg border bg-background p-3 text-body sm:flex-row sm:flex-wrap">
          {labelling.examples.map((example) => (
            <Labelled key={example.name} {...example} />
          ))}
        </ul>
      </>
    ),
  }
  return (
    <>
      {accessibilityNav.map(({ id, label }) => (
        <PageSection key={id} id={id} title={label}>
          {content[id]}
        </PageSection>
      ))}
    </>
  )
}
