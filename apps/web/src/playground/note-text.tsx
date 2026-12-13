import type * as React from "react"
import { inlineCode } from "./playground-styles.ts"

export function NoteText({ text }: { text: string }): React.ReactElement {
  return (
    <>
      {text.split("`").map((part, index) =>
        index % 2 === 1 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a fixed string never reorder
          <code key={index} className={inlineCode}>
            {part}
          </code>
        ) : (
          part
        )
      )}
    </>
  )
}
