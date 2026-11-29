import { chipDocs } from "../../components/chip/chip.docs.ts"
import { type ComponentDocs, requireSource } from "../../components/item-docs.ts"
import { previewCardDocs } from "../../components/preview-card/preview-card.docs.ts"
import { ChipMissing } from "./chip-missing.tsx"
import { ChipRecordRow } from "./chip-record-row.tsx"

const sources = import.meta.glob<string>("./chip-{record-row,missing}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const chipLockupDocs: ComponentDocs = {
  kind: "component",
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
      "Put a record's labels in one ListRowFact: two chips, then +N. Each chip's hover card says what its label marks; the row link opens the record, which lists every label. Below 768px, draw the first chip and a ChipMore for the rest, as label-list.tsx does.",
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
      name: "chip-record-row",
      title: "Record row",
      description: "Two labels, then +1 whose hover card draws the third as a chip.",
      Preview: ChipRecordRow,
      source: requireSource(sources, "./chip-record-row.tsx"),
    },
    {
      name: "chip-missing",
      title: "Unavailable and hidden",
      description: "Labels that failed to load, and labels the caller may not see.",
      Preview: ChipMissing,
      source: requireSource(sources, "./chip-missing.tsx"),
    },
  ],
  api: [...chipDocs.api, ...previewCardDocs.api],
}
