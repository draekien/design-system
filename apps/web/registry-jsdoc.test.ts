import { describe, expect, it } from "vitest"
import { readJsdoc } from "./registry-jsdoc.ts"

const source = `
/** Props for {@link Chip}. */
export type ChipProps = React.ComponentProps<"span"> & {
  /** Read by screen readers
   * in place of the icon. */
  label: string
  shape?: "pill" | "badge"
}

/** Has no role of its own; wrap it in a list. */
export function Chip({ label, shape }: ChipProps) {
  return null
}

// A line comment is not a note.
export function ChipName({ children }: {
  /** Truncates when the chip is narrower. */
  children: string
}) {
  return null
}

/** Not exported, so not a part. */
function ChipPopup() {
  return null
}
`

describe("readJsdoc", () => {
  it("reads each exported part's JSDoc and its props' JSDoc, joined to one line", () => {
    expect(readJsdoc("chip.tsx", source)).toEqual({
      Chip: {
        description: "Has no role of its own; wrap it in a list.",
        props: { label: "Read by screen readers in place of the icon." },
      },
      ChipName: { description: "", props: { children: "Truncates when the chip is narrower." } },
    })
  })

  it("reads only the props type's own members, not members of a nested object type", () => {
    const nested = `
export type MeterProps = {
  /** The number a screen reader reads. */
  value: number
  format?: {
    /** The format's currency, not a prop. */
    value: string
  }
}

export function Meter({ value }: MeterProps) {
  return null
}
`
    expect(readJsdoc("meter.tsx", nested).Meter.props).toEqual({
      value: "The number a screen reader reads.",
    })
  })

  it("reads props inside Readonly and inside a local type alias", () => {
    const wrapped = `
type CellOptions = {
  /** Set on a numeric column. */
  align?: "start" | "end"
}

export type TableCellProps = Readonly<{
  /** Required on a body cell. */
  value: string
}> & CellOptions

export function TableCell({ value }: TableCellProps) {
  return null
}
`
    expect(readJsdoc("table.tsx", wrapped).TableCell.props).toEqual({
      value: "Required on a body cell.",
      align: "Set on a numeric column.",
    })
  })
})
