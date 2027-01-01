import * as React from "react"
import { Kbd, KbdGroup } from "@/components/kbd.tsx"
import { useKeyPress } from "@/hooks/use-key-press.ts"

export function KbdPress(): React.ReactElement {
  const [count, setCount] = React.useState(0)
  const comment = useKeyPress({
    hold: ["Control"],
    keys: ["K", "C"],
    onMatch: () => {
      setCount((current) => current + 1)
      comment.celebrate()
    },
  })

  return (
    <div className="flex flex-col items-center gap-related text-body">
      <KbdGroup {...comment.groupProps}>
        <Kbd {...comment.keyProps("Control")}>Ctrl</Kbd>
        <Kbd {...comment.keyProps("K")}>K</Kbd>
        <Kbd {...comment.keyProps("C")}>C</Kbd>
      </KbdGroup>
      <span role="status">
        Commented out {count} {count === 1 ? "time" : "times"}
      </span>
    </div>
  )
}
