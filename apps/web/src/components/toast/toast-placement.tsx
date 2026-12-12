import * as React from "react"
import { Toast, type ToastPosition, ToastProvider, useToastManager } from "@/components/toast.tsx"

const buttonClass =
  "h-hit-min cursor-pointer rounded-sm px-2 font-medium text-xs ring-1 ring-border ring-inset hover:bg-foreground/7 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 aria-pressed:bg-foreground/7"

const positions: ReadonlyArray<readonly [ToastPosition, string]> = [
  ["top-start", "the top left"],
  ["top-center", "the top centre"],
  ["top-end", "the top right"],
  ["bottom-start", "the bottom left"],
  ["bottom-center", "the bottom centre"],
  ["bottom-end", "the bottom right"],
]

function PositionButtons({
  position,
  onPositionChange,
}: {
  position: ToastPosition
  onPositionChange: (position: ToastPosition) => void
}): React.ReactElement {
  const manager = useToastManager()
  return (
    <div className="flex flex-wrap gap-related">
      {positions.map(([option, place]) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === position}
          className={buttonClass}
          onClick={() => {
            onPositionChange(option)
            manager.add({ type: "info", title: `Toasts now show at ${place}` })
          }}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function ToastPlacement(): React.ReactElement {
  const [position, setPosition] = React.useState<ToastPosition>("top-end")
  return (
    <ToastProvider>
      <PositionButtons position={position} onPositionChange={setPosition} />
      <Toast position={position} aria-label="Position example notifications" />
    </ToastProvider>
  )
}
