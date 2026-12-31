import * as React from "react"
import { Button } from "@/components/button.tsx"
import { Toast, type ToastPosition, ToastProvider, useToastManager } from "@/components/toast.tsx"

const positions: ReadonlyArray<readonly [ToastPosition, string]> = [
  ["top-start", "the top left"],
  ["top-center", "the top center"],
  ["top-end", "the top right"],
  ["bottom-start", "the bottom left"],
  ["bottom-center", "the bottom center"],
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
    <div className="flex flex-wrap gap-related pointer-coarse:gap-hit-coarse-gap">
      {positions.map(([option, place]) => (
        <Button
          key={option}
          variant="outline"
          size="sm"
          aria-pressed={option === position}
          className="aria-pressed:bg-state-active"
          onClick={() => {
            onPositionChange(option)
            manager.add({ type: "info", title: `Toasts now show at ${place}` })
          }}
        >
          {option}
        </Button>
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
