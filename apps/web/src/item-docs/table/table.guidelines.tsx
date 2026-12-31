import type { Guidelines } from "../guideline.ts"
import {
  FieldTable,
  HiddenColumnTable,
  InvoiceTable,
  MixedHeights,
  OverPinnedTable,
  ScrolledTable,
  SelectableTable,
} from "./table-parts.guidelines.tsx"

export const tableGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a table when the reader compares values down a column. Use a list when the reader scans for one record.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give each fact a column, so the reader can compare it across records.",
        Specimen: () => <InvoiceTable count={3} />,
      },
      {
        verdict: "dont",
        caption: "One record's fields have no column to compare down.",
        Specimen: FieldTable,
      },
    ],
  },
  {
    id: "layout",
    title: "Layout",
    body: "A narrow comparison table keeps its columns and scrolls sideways. A narrow content table draws each row as a card.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use content when each row is read on its own.",
        Specimen: () => <InvoiceTable layout="content" />,
      },
      {
        verdict: "dont",
        caption: "A card cell with no label leaves the reader to guess what the value is.",
        Specimen: () => <InvoiceTable layout="content" labelled={false} />,
      },
      {
        verdict: "do",
        caption: "Keep comparison when the reader compares rows, so each column stays whole.",
        Specimen: () => <InvoiceTable count={4} />,
      },
      {
        verdict: "caution",
        caption: "Cards take each column apart, so comparing four amounts takes more scrolling.",
        Specimen: () => <InvoiceTable layout="content" count={4} />,
      },
    ],
  },
  {
    id: "density",
    title: "Density",
    body: "Pick one density for a table. A touch screen never draws a row under 44px.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use compact for a long list, so more records are in view.",
        Specimen: () => <InvoiceTable density="compact" count={4} />,
      },
      {
        verdict: "dont",
        caption: "Mixed row heights make some records look more important than others.",
        Specimen: MixedHeights,
      },
      {
        verdict: "do",
        caption: "Use spacious for records read one at a time.",
        Specimen: () => <InvoiceTable density="spacious" />,
      },
    ],
  },
  {
    id: "columns",
    title: "Columns",
    body: null,
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Right-align numbers, so their digits line up.",
        Specimen: () => <InvoiceTable count={4} />,
      },
      {
        verdict: "dont",
        caption: "Left-aligned amounts make the reader count digits to find the largest.",
        Specimen: () => <InvoiceTable count={4} amountAlign="start" />,
      },
      {
        verdict: "do",
        caption: "When a narrow table hides a column, keep its value in a detail line.",
        Specimen: () => <HiddenColumnTable detail />,
      },
      {
        verdict: "dont",
        caption: "A hidden column with no detail line takes the due date off the screen.",
        Specimen: () => <HiddenColumnTable detail={false} />,
      },
    ],
  },
  {
    id: "pinned",
    title: "Pinned columns",
    body: "Pinned columns stay in view while a comparison table scrolls sideways. Pin few, narrow columns.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Pin the name and the action, so each scrolled row still says which it is.",
        Specimen: () => <ScrolledTable pinned />,
      },
      {
        verdict: "dont",
        caption: "With nothing pinned, the reader scrolls back to learn whose row this is.",
        Specimen: () => <ScrolledTable pinned={false} />,
      },
      {
        verdict: "caution",
        caption: "Two wide pinned columns leave little room for the others on a phone.",
        Specimen: OverPinnedTable,
      },
    ],
  },
  {
    id: "selection",
    title: "Selection",
    body: "The header checkbox selects every selectable row and shows mixed while only some are.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Put select all in the header of a selectable table.",
        Specimen: () => <SelectableTable />,
      },
      {
        verdict: "dont",
        caption: "Without select all, selecting every invoice takes one click for each.",
        Specimen: () => <SelectableTable selectAll={false} />,
      },
      {
        verdict: "do",
        caption: "A narrow content table hides select all, so offer it outside the table.",
        Specimen: () => (
          <div className="w-full min-w-0 max-w-72">
            <SelectableTable layout="content" outside />
          </div>
        ),
      },
      {
        verdict: "caution",
        caption:
          "With only the header checkbox, a card view has no click or touch way to select every row.",
        Specimen: () => (
          <div className="w-full min-w-0 max-w-72">
            <SelectableTable layout="content" />
          </div>
        ),
      },
    ],
  },
]
