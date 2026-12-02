import type * as React from "react"

export function NoteText({ text }: { text: string }): React.ReactElement {
  return (
    <>
      {text.split("`").map((part, index) =>
        index % 2 === 1 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a fixed string never reorder
          <code key={index} className="font-mono text-[0.875em]">
            {part}
          </code>
        ) : (
          part
        )
      )}
    </>
  )
}
