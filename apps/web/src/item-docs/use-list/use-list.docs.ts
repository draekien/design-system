import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseListRecords } from "./use-list.records.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useListDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useList, useListRow } from "@/hooks/use-list"
import { usePeek } from "@/hooks/use-peek"
import { useSelection, useSelectionCheckbox } from "@/hooks/use-selection"`,
    code: `const selection = useSelection()
const peek = usePeek()
const list = useList({
  selection,
  peek,
  selectableValues: records.map((record) => record.id),
})

<List aria-label="Records" {...list.getListProps()}>
  {records.map((record) => (
    <RecordRow key={record.id} list={list} selection={selection} record={record} />
  ))}
</List>

function RecordRow({ list, selection, record }) {
  const row = useListRow(list, record.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowSelect label="Select" {...useSelectionCheckbox(selection, [record.id])} />
      <ListRowLink href={record.href} {...row.linkProps}>…</ListRowLink>
    </ListRow>
  )
}`,
    description: `Render each row in its own component, so a change renders again only the rows it touches. Leave a state out of useList to leave its keys out. Pass keys to replace one, such as keys: { select: ["X"] }, or [] to turn it off.`,
  },
  examples: [
    {
      name: "use-list-records",
      title: "Records",
      description: `Selection, peek and the keyboard model on a flat list, with the peeked record's preview in ListPeek.`,
      Preview: UseListRecords,
      source: requireSource(sources, "./use-list.records.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useList",
      signature: `useList({ selection?, peek?, expansion?, selectableValues?, keys? }): ListInstance`,
      description: `Makes a list one tab stop and binds the design rules' keys to the selection, peek and expansion you pass, coordinating them: Esc closes peek before it clears the selection, and collapsing a group closes peek on a row inside it. On a focused row or group header, Control+A or Meta+A selects every one of selectableValues and never deselects. It never renders again when they change.`,
    },
    {
      kind: "function",
      name: "getListProps",
      signature: `list.getListProps(): { ref, data-roving-container, onFocus, onKeyDown }`,
      description: `Props for List: Tab from a row's action moves into an open peek.`,
    },
    {
      kind: "function",
      name: "setExpanded",
      signature: `list.setExpanded(value: string, expanded: boolean): void`,
      description: `Expands or collapses a group; collapsing it closes peek on a row inside it.`,
    },
    {
      kind: "function",
      name: "useListRow",
      signature: `useListRow(list: ListInstance, value: string): { rowProps, linkProps, peekTriggerProps }`,
      description: `Props for ListRow, ListRowLink and ListRowPeek; a press on ListRowPeek focuses the row, then toggles its peek. Renders again only when the row's selection, peek or tab stop changes.`,
    },
    {
      kind: "function",
      name: "useListGroup",
      signature: `useListGroup(list: ListInstance, value: string, values: ReadonlyArray<string>): { groupProps, triggerProps }`,
      description: `Props for ListGroup and ListGroupTrigger; values are the group's rows, which X on the header selects together. Without an expansion every group is expanded.`,
    },
    {
      kind: "function",
      name: "useListPeek",
      signature: `useListPeek(list: ListInstance): { open, anchor, onOpenChange, ref }`,
      description: `Props for ListPeek: it sits under the peeked row and closes on a press outside the list.`,
    },
  ],
}
