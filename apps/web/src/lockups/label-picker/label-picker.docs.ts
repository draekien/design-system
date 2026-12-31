import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { LabelPickerEmpty } from "./label-picker.empty.example.tsx"
import { LabelPickerReadOnly } from "./label-picker.read-only.example.tsx"

const sources = import.meta.glob<string>("./label-picker.{empty,read-only}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const labelPickerDocs: LockupDocs = {
  kind: "lockup",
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
  open={open}
  onOpenChange={(next, details) => {
    if (!next && details.reason === "none" && details.event instanceof KeyboardEvent) {
      details.cancel()
    } else {
      setOpen(next)
    }
  }}
>
  <label htmlFor={inputId} onClick={() => setOpen(true)}>Labels</label>
  <Combobox.InputGroup className="…">
    <Combobox.Chips className="…">
      {value.map((label) => (
        <Combobox.Chip
          key={label.name}
          render={<Chip shape="badge" />}
          aria-description="Press Backspace or Delete to remove"
          onKeyDown={(event) => {
            if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
              setOpen(true)
            }
          }}
        >
          <ChipName onClick={() => setOpen(true)}>{label.name}</ChipName>
          <Combobox.ChipRemove
            render={<ChipAction label={\`Remove \${label.name}\`} />}
          />
        </Combobox.Chip>
      ))}
      <Combobox.Input
        id={inputId}
        aria-describedby={hintId}
      />
    </Combobox.Chips>
  </Combobox.InputGroup>
  …Combobox.Portal with the list, its Positioner anchored to the InputGroup…
</Combobox.Root>
<p id={hintId} className="sr-only">Backspace removes the last label. Left arrow moves to the labels.</p>`,
    description:
      "Name each Combobox.ChipRemove Remove and the label. Ignore the escape-key change, or Escape clears every label. Anchor the list to the InputGroup, and say at its foot that Backspace removes the last label.",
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
      description: "Use when the record has no labels yet.",
      Preview: LabelPickerEmpty,
      source: requireSource(sources, "./label-picker.empty.example.tsx"),
    },
    {
      name: "label-picker-read-only",
      title: "Read only",
      description: "Use when the caller may read the labels but not edit them.",
      Preview: LabelPickerReadOnly,
      source: requireSource(sources, "./label-picker.read-only.example.tsx"),
    },
  ],
}
