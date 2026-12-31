import { chipDocs } from "../../item-docs/chip/chip.docs.ts"
import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { ChipMissing } from "./record-labels.missing.example.tsx"
import { ChipRecordRow } from "./record-labels.record-row.example.tsx"

const sources = import.meta.glob<string>("./record-labels.{record-row,missing}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const recordLabelsLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Chip, ChipMore, ChipName } from "@/components/chip"
import { ListRowFact } from "@/components/list"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"`,
    code: `<ListRowFact>
  <span className="flex min-w-0 items-center gap-related">
    <span className="sr-only">Labels:</span>
    {labels.slice(0, 2).map((label) => (
      <PreviewCard key={label.name}>
        <PreviewCardTrigger>
          <Chip>
            <ChipName>{label.name}</ChipName>
          </Chip>
        </PreviewCardTrigger>
        <PreviewCardContent>…the label and what it marks…</PreviewCardContent>
      </PreviewCard>
    ))}
    <ChipMore
      values={labels.slice(2).map((label) => label.name)}
      noun={{ one: "label", other: "labels" }}
    />
  </span>
</ListRowFact>`,
    description:
      "Put a record's labels in one ListRowFact: two chips, then a ChipMore for the rest. The row link opens the record, which lists every label. On a narrow list, draw the first chip and a ChipMore, as record-labels.tsx does.",
  },
  composition: {
    name: "ListRow",
    item: "list",
    children: [
      {
        name: "ListRowFact",
        item: "list",
        children: [
          {
            name: "PreviewCard",
            item: "preview-card",
            children: [{ ...chipDocs.composition, item: "chip" }],
          },
          { name: "ChipMore", item: "chip", children: [] },
        ],
      },
    ],
  },
  examples: [
    {
      name: "record-labels-record-row",
      title: "Record row",
      description: "Use when a record has more labels than its row shows.",
      Preview: ChipRecordRow,
      source: requireSource(sources, "./record-labels.record-row.example.tsx"),
    },
    {
      name: "record-labels-missing",
      title: "Unavailable and hidden",
      description: "Use when the labels failed to load or the caller may not see them.",
      Preview: ChipMissing,
      source: requireSource(sources, "./record-labels.missing.example.tsx"),
    },
  ],
}
