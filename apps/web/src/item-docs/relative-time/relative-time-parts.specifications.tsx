import type * as React from "react"
import { RelativeTime } from "@/components/relative-time.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import { moments, now } from "./relative-time-data.ts"

export function Moment({
  at = "twoHours",
  className,
}: {
  at?: keyof typeof moments
  className?: string
}): React.ReactElement {
  return <RelativeTime dateTime={moments[at]} now={now} className={className} />
}

export function RelativeTimeAnatomy(): React.ReactElement {
  return (
    <AnatomyPart n={1} side="up">
      <Moment className="sm:text-3xl" />
    </AnatomyPart>
  )
}
