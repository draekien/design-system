import { chipDocs } from "../../components/chip/chip.docs.ts"
import { type ComponentDocs, requireSource } from "../../components/item-docs.ts"
import { LabelPickerEmpty } from "./label-picker-empty.tsx"
import { LabelPickerReadOnly } from "./label-picker-read-only.tsx"

const sources = import.meta.glob<string>("./label-picker-{empty,read-only}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const labelPickerDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Combobox } from "@base-ui/react/combobox"
import { Chip, ChipAction, ChipName } from "@/components/chip"`,
    code: `<Combobox.Root
  items={labels}
  multiple
  autoHighlight
  value={value}
  itemToStringLabel={(label) => label.name}
  isItemEqualToValue={(item, selected) => item.name === selected.name}
  onValueChange={(next, details) => {
    if (details.reason !== "escape-key") {
      setValue(next)
    }
  }}
  onOpenChange={(open, details) => {
    if (!open && details.reason === "none" && details.event instanceof KeyboardEvent) {
      details.cancel()
    }
  }}
>
  <label htmlFor={inputId}>Labels</label>
  <Combobox.InputGroup className="group/field …">
    <Combobox.Chips className="contents">
      {value.map((label) => (
        <Combobox.Chip
          key={label.name}
          render={<Chip shape="square" />}
          aria-description="Press Backspace or Delete to remove"
        >
          <ChipName>{label.name}</ChipName>
          <Combobox.ChipRemove render={<ChipAction label={\`Remove \${label.name}\`} />} />
        </Combobox.Chip>
      ))}
      <Combobox.Input id={inputId} placeholder="Add label…" aria-describedby={hintId} />
    </Combobox.Chips>
  </Combobox.InputGroup>
  …Combobox.Portal with the list…
</Combobox.Root>
<p id={hintId}>Backspace removes the last label. Left arrow moves to the labels.</p>`,
    description:
      "Render each Combobox.Chip as a square Chip and each Combobox.ChipRemove as a ChipAction named Remove and the label; ignore the escape-key change, or Escape on a closed list clears every label. Backspace in the empty input removes the last label; say so under the field while it has focus.",
  },
  composition: {
    name: "Combobox.Root",
    item: null,
    children: [
      {
        name: "Combobox.InputGroup",
        item: null,
        children: [
          {
            name: "Combobox.Chip",
            item: "chip",
            children: [
              { name: "ChipName", item: "chip", children: [] },
              { name: "ChipAction", item: "chip", children: [] },
            ],
          },
          { name: "Combobox.Input", item: null, children: [] },
        ],
      },
      { name: "Combobox.Popup", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "label-picker-empty",
      title: "No labels",
      description: "A record with no labels draws only Add label… inside the field's edge.",
      Preview: LabelPickerEmpty,
      source: requireSource(sources, "./label-picker-empty.tsx"),
    },
    {
      name: "label-picker-read-only",
      title: "Read only",
      description:
        "A caller who may not edit the record sees its labels as chips, with no input or remove button.",
      Preview: LabelPickerReadOnly,
      source: requireSource(sources, "./label-picker-read-only.tsx"),
    },
  ],
  api: chipDocs.api,
}
