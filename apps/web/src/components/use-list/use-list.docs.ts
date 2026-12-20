import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseListRecords } from "./use-list-records.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useListDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useList } from "@/hooks/use-list"`,
    code: `const list = useList()

<List aria-label="Records" {...list.getListProps()}>
  <ListRow {...list.getRowProps(record.id)}>
    <ListRowSelect label="Select" {...list.selection.getCheckboxProps([record.id])} />
    <ListRowLink href={record.href} {...list.getRowLinkProps(record.id)}>…</ListRowLink>
  </ListRow>
</List>`,
    description: `listKeys holds the design rules' keys. Pass keys to replace one, such as keys: { select: ["X"] }, or [] to turn it off. Leave a getter off a part to leave its behaviour out.`,
  },
  examples: [
    {
      name: "use-list-records",
      title: "Records",
      description: `Selection, peek and the keyboard model on a flat list, with the peeked record's preview in ListPeek.`,
      Preview: UseListRecords,
      source: requireSource(sources, "./use-list-records.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useList",
      signature: `useList({ selectedValues?, defaultSelectedValues?, onSelectedValuesChange?, peekValue?, defaultPeekValue?, onPeekValueChange?, expandedValues?, defaultExpandedValues?, onExpandedValuesChange?, keys? }): ListInstance`,
      description: `Holds a list's selection, peek and expanded groups as selection, peek and expansion, makes it one tab stop through rovingFocus, and coordinates them: Esc closes peek before it clears the selection, and collapsing a group closes peek on a row inside it.`,
    },
    {
      kind: "function",
      name: "getListProps",
      signature: `list.getListProps(): { ref, data-roving-container, onFocus, onKeyDown }`,
      description: `Props for List: Tab from a row's action moves into an open peek.`,
    },
    {
      kind: "function",
      name: "getRowProps",
      signature: `list.getRowProps(value: string): { selected, peeked }`,
      description: `Props for ListRow.`,
    },
    {
      kind: "function",
      name: "getRowLinkProps",
      signature: `list.getRowLinkProps(value: string): { tabIndex, aria-expanded, aria-keyshortcuts, onFocus, onKeyDown, … }`,
      description: `Props for ListRowLink, the row's focus target, with the list's keys.`,
    },
    {
      kind: "function",
      name: "getPeekTriggerProps",
      signature: `list.getPeekTriggerProps(value: string): { aria-expanded, onClick }`,
      description: `Props for ListRowPeek: a press focuses the row, then toggles its peek.`,
    },
    {
      kind: "function",
      name: "getGroupProps",
      signature: `list.getGroupProps(value: string): { expanded }`,
      description: `Props for ListGroup.`,
    },
    {
      kind: "function",
      name: "getGroupTriggerProps",
      signature: `list.getGroupTriggerProps(value: string, values: ReadonlyArray<string>): { tabIndex, aria-expanded, onClick, onKeyDown, … }`,
      description: `Props for ListGroupTrigger; values are the group's rows, which X on the header selects together.`,
    },
    {
      kind: "function",
      name: "getPeekProps",
      signature: `list.getPeekProps(): { open, anchor, onOpenChange, ref }`,
      description: `Props for ListPeek: it sits under the peeked row and closes on a press outside the list.`,
    },
  ],
}
