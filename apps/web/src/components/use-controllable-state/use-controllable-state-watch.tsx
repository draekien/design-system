import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { useControllableState } from "@/hooks/use-controllable-state.ts"

function WatchButton({
  watching,
  defaultWatching = false,
  onWatchingChange,
}: {
  watching?: boolean
  defaultWatching?: boolean
  onWatchingChange?: (watching: boolean) => void
}): React.ReactElement {
  const [isWatching, setWatching] = useControllableState({
    value: watching,
    defaultValue: defaultWatching,
    onChange: onWatchingChange,
  })
  return (
    <Button
      variant="outline"
      size="sm"
      aria-pressed={isWatching}
      onClick={() => setWatching(!isWatching)}
    >
      Watch
    </Button>
  )
}

export function UseControllableStateWatch(): React.ReactElement {
  return <WatchButton />
}
