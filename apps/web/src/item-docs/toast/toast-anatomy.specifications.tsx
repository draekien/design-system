import * as React from "react"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { type ToastOptions, ToastStage } from "./toast-parts.specifications.tsx"

const drawn: ReadonlyArray<ToastOptions> = [
  {
    type: "error",
    title: "Couldn't archive REC-104",
    description: "The connection dropped.",
    actionProps: { children: "Try again" },
  },
]

const parts = [
  { n: 2, side: "up", selector: "[data-slot=toast-mark]" },
  { n: 3, side: "up", selector: "h2" },
  { n: 4, side: "down", selector: "p" },
  { n: 5, side: "down", selector: "button:not([data-slot])" },
  { n: 6, side: "up", selector: "[data-slot=toast-close]" },
] as const

type Box = { left: number; top: number; width: number; height: number }

export function ToastAnatomy(): React.ReactElement {
  const [boxes, setBoxes] = React.useState<ReadonlyArray<Box | null>>([])

  const handleDraw = React.useCallback((stage: HTMLElement) => {
    const root = stage.querySelector("[data-slot=toast]")
    if (root === null) {
      return
    }
    const origin = root.getBoundingClientRect()
    setBoxes(
      parts.map(({ selector }) => {
        const rect = root.querySelector(selector)?.getBoundingClientRect()
        return rect === undefined
          ? null
          : {
              left: rect.left - origin.left,
              top: rect.top - origin.top,
              width: rect.width,
              height: rect.height,
            }
      })
    )
  }, [])

  return (
    <AnatomyContainer n={1}>
      <div data-anatomy-box className="relative w-72 rounded-lg border border-transparent">
        <ToastStage toasts={drawn} onDraw={handleDraw} />
        {parts.map(({ n, side }, index) => (
          <div key={n} className="absolute" style={boxes[index] ?? undefined}>
            <AnatomyPart n={n} side={side} className="flex size-full sm:h-full">
              <span />
            </AnatomyPart>
          </div>
        ))}
      </div>
    </AnatomyContainer>
  )
}
