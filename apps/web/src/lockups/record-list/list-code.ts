import type { FixtureState } from "@workspace/fixtures/state.ts"
import type { Dataset, Hidden, RowState } from "../shared/datasets.tsx"
import { capitalise, isPartShown } from "../shared/datasets.tsx"
import { componentModule } from "./component-module.ts"

function indent(lines: ReadonlyArray<string>, depth: number) {
  return lines.map((line) => `${"  ".repeat(depth)}${line}`)
}

const dotFillLines = [
  "const dotFill = {",
  '  none: "border-dashed text-muted-foreground",',
  '  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",',
  '  full: "bg-current",',
  "} as const",
  "",
]

const cnImport = 'import { cn } from "@/lib/cn"'

function importLines(module: string, names: ReadonlyArray<string>) {
  const sorted = [...new Set(names)].sort()
  const single = `import { ${sorted.join(", ")} } from "@/components/${module}"`
  return single.length <= 100
    ? [single]
    : [
        "import {",
        ...indent(
          sorted.map((name) => `${name},`),
          1
        ),
        `} from "@/components/${module}"`,
      ]
}

type RowCode = {
  parts: ReadonlyArray<string>
  contentModules: ReadonlyMap<string, ReadonlyArray<string>>
  row: ReadonlyArray<string>
  loadingRow: ReadonlyArray<string>
}

function rowCode<TItem>(
  dataset: Dataset<TItem>,
  hidden: Hidden,
  wiring: "useList" | "props",
  state: RowState
): RowCode {
  const item = dataset.item
  const facts = dataset.facts.filter((fact) => !hidden.has(fact.part))
  const media =
    dataset.media !== undefined && !hidden.has(dataset.media.part) ? dataset.media : undefined
  const missing = (fact: (typeof facts)[number]) => fact.missing?.[state]
  const withCard = (fact: (typeof facts)[number]) =>
    fact.card !== undefined && isPartShown(hidden, fact.card, fact.part)

  const parts = [
    "ListRow",
    "ListRowSubject",
    "ListRowLink",
    "ListRowName",
    ...(hidden.has("select") ? [] : ["ListRowSelect"]),
    ...(hidden.has("key") ? [] : ["ListRowId"]),
    ...(hidden.has("description") ? [] : ["ListRowDescription"]),
    ...(media === undefined ? [] : ["ListRowMedia"]),
    ...(facts.length > 0 ? ["ListRowFact"] : []),
  ]

  const contentModules = new Map<string, Array<string>>()
  const shown = facts.filter((fact) => missing(fact) === undefined)
  for (const fact of media === undefined ? shown : [media, ...shown]) {
    for (const name of fact.components(withCard(fact))) {
      const module = componentModule[name]
      if (module === undefined) {
        throw new Error(`No registry item exports ${name}; add it to componentModule.`)
      }
      contentModules.set(module, [...(contentModules.get(module) ?? []), name])
    }
  }

  const keyLine = hidden.has("key")
    ? []
    : [`  <ListRowId narrow="${dataset.keyNarrow}">{${item}.id}</ListRowId>`]

  const mediaLines =
    media === undefined
      ? []
      : ["<ListRowMedia>", ...indent(media.code(withCard(media)), 1), "</ListRowMedia>"]

  const factLines = facts.flatMap((fact) => {
    const factMissing = missing(fact)
    return factMissing === undefined
      ? [
          `<ListRowFact narrow="${fact.narrow}">`,
          ...indent(fact.code(withCard(fact)), 1),
          "</ListRowFact>",
        ]
      : [`<ListRowFact narrow="${fact.narrow}" missing="${factMissing}" />`]
  })

  const isWired = wiring === "useList"
  const row = [
    isWired
      ? "<ListRow {...row.rowProps}>"
      : "<ListRow selected={state.selected} peeked={state.peeked}>",
    ...(hidden.has("select")
      ? []
      : isWired
        ? [
            "  <ListRowSelect",
            '    label="Select"',
            '    shortcut="X"',
            `    {...useSelectionCheckbox(selection, [${item}.id])}`,
            "  />",
          ]
        : ['  <ListRowSelect label="Select" shortcut="X" checked={state.selected === true} />']),
    "  <ListRowLink",
    `    render={<Link to="/${dataset.noun}/$id" params={{ id: ${item}.id }} />}`,
    isWired ? "    {...row.linkProps}" : "    aria-expanded={state.peeked === true}",
    "  >",
    "    <ListRowSubject>",
    ...indent(mediaLines, 3),
    ...indent(keyLine, 2),
    `      <ListRowName>{${item}.${dataset.nameField}}</ListRowName>`,
    ...(hidden.has("description")
      ? []
      : [`      <ListRowDescription>{${item}.${dataset.summaryField}}</ListRowDescription>`]),
    "    </ListRowSubject>",
    ...indent(factLines, 2),
    "  </ListRowLink>",
    "</ListRow>",
  ]

  const loadingRow = [
    "<ListRowLoading>",
    ...(hidden.has("select") ? [] : ['  <ListRowSelect label="Select" />']),
    "  <ListRowLink>",
    "    <ListRowSubject>",
    ...(media === undefined ? [] : ["      <ListRowMedia />"]),
    ...(hidden.has("key") ? [] : [`      <ListRowId narrow="${dataset.keyNarrow}" />`]),
    "      <ListRowName />",
    ...(hidden.has("description") ? [] : ["      <ListRowDescription />"]),
    "    </ListRowSubject>",
    ...facts.map((fact) => `    <ListRowFact narrow="${fact.narrow}" />`),
    "  </ListRowLink>",
    "</ListRowLoading>",
  ]

  return { parts, contentModules, row, loadingRow }
}

function contentImports(contentModules: RowCode["contentModules"]) {
  return [...contentModules.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([module, names]) => importLines(module, names))
}

export function listCode<TItem>(dataset: Dataset<TItem>, hidden: Hidden): string {
  const item = dataset.item
  const { parts, contentModules, row } = rowCode(dataset, hidden, "useList", "loaded")
  const list = capitalise(dataset.noun)
  const modules = new Map(contentModules)
  modules.set("inline-item", [
    ...(modules.get("inline-item") ?? []),
    "InlineItem",
    "InlineItemLabel",
    "InlineItemMedia",
  ])
  const groupParts = [
    "ListGroup",
    "ListGroupAdd",
    "ListGroupCount",
    "ListGroupHeader",
    "ListGroupName",
    "ListGroupRows",
    "ListGroupTrigger",
    ...(hidden.has("select") ? [] : ["ListRowSelect"]),
  ]

  const isSelectable = !hidden.has("select")
  const Item = capitalise(item)
  const selectionProp = isSelectable ? " selection={selection}" : ""
  const selectionParam = isSelectable ? " selection," : ""
  const selectionType = isSelectable ? " selection: Selection;" : ""
  const props = `${list}Props`

  return [
    'import { Link } from "@tanstack/react-router"',
    ...contentImports(modules),
    ...importLines("list", ["List", "ListPeek", ...parts, ...groupParts]),
    'import { useExpansion } from "@/hooks/use-expansion"',
    'import { type ListInstance, useList, useListGroup, useListPeek, useListRow } from "@/hooks/use-list"',
    'import { type Peek, usePeek, usePeekValue } from "@/hooks/use-peek"',
    ...(isSelectable
      ? [
          'import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection"',
        ]
      : []),
    cnImport,
    "",
    ...dotFillLines,
    `export function ${list}({ groups, now, onAdd }: ${props}) {`,
    ...(isSelectable ? ["  const selection = useSelection()"] : []),
    "  const peek = usePeek()",
    "  const expansion = useExpansion({ defaultExpandedValues: groups.map((group) => group.value) })",
    ...(isSelectable
      ? [
          "  const list = useList({",
          "    selection,",
          "    peek,",
          "    expansion,",
          `    selectableValues: groups.flatMap((group) => group.${dataset.noun}.map((${item}) => ${item}.id)),`,
          "  })",
        ]
      : ["  const list = useList({ peek, expansion })"]),
    "",
    "  return (",
    `    <List aria-label="${list}" {...list.getListProps()}>`,
    "      {groups.map((group) => (",
    `        <${Item}Group key={group.value} list={list}${selectionProp} group={group} now={now} onAdd={onAdd} />`,
    "      ))}",
    `      <${Item}Peek list={list} peek={peek} />`,
    "    </List>",
    "  )",
    "}",
    "",
    `function ${Item}Group({ list,${selectionParam} group, now, onAdd }: {`,
    `  list: ListInstance;${selectionType} group: ${props}["groups"][number]; now: ${props}["now"]; onAdd: ${props}["onAdd"]`,
    "}) {",
    `  const values = group.${dataset.noun}.map((${item}) => ${item}.id)`,
    "  const { groupProps, triggerProps } = useListGroup(list, group.value, values)",
    "  return (",
    "    <ListGroup {...groupProps}>",
    "      <ListGroupHeader>",
    ...(isSelectable
      ? [
          "        <ListRowSelect",
          '          label="Select group"',
          '          shortcut="X"',
          "          {...useSelectionCheckbox(selection, values)}",
          "        />",
        ]
      : []),
    "        <ListGroupTrigger {...triggerProps}>",
    "          <ListGroupName>",
    "            <InlineItem>",
    '              <InlineItemMedia className="size-2.5 text-current">',
    "                <span",
    '                  className={cn("size-2.5 rounded-full border-(length:--status-media-ring) border-current", dotFill[group.fill])}',
    "                />",
    "              </InlineItemMedia>",
    "              <InlineItemLabel>{group.name}</InlineItemLabel>",
    "            </InlineItem>",
    "          </ListGroupName>",
    `          <ListGroupCount>{group.${dataset.noun}.length}</ListGroupCount>`,
    "        </ListGroupTrigger>",
    '        <ListGroupAdd label="Add" onClick={() => onAdd(group.value)} />',
    "      </ListGroupHeader>",
    "      <ListGroupRows>",
    `        {group.${dataset.noun}.map((${item}) => (`,
    `          <${Item}Row key={${item}.id} list={list}${selectionProp} ${item}={${item}} now={now} />`,
    "        ))}",
    "      </ListGroupRows>",
    "    </ListGroup>",
    "  )",
    "}",
    "",
    `function ${Item}Row({ list,${selectionParam} ${item}, now }: {`,
    `  list: ListInstance;${selectionType} ${item}: ${props}["groups"][number]["${dataset.noun}"][number]; now: ${props}["now"]`,
    "}) {",
    `  const row = useListRow(list, ${item}.id)`,
    "  return (",
    ...indent(row, 2),
    "  )",
    "}",
    "",
    `function ${Item}Peek({ list, peek }: { list: ListInstance; peek: Peek }) {`,
    "  const peekValue = usePeekValue(peek)",
    "  return (",
    '    <ListPeek aria-label="Peek" {...useListPeek(list)}>',
    "      {peekValue !== null && (",
    `        <Link to="/${dataset.noun}/$id" params={{ id: peekValue }}>`,
    "          Open {peekValue}",
    "        </Link>",
    "      )}",
    "    </ListPeek>",
    "  )",
    "}",
    "",
  ].join("\n")
}

const narrowWidths = [
  { label: "768px and wider", width: "w-[52rem]" },
  { label: "640–768px", width: "w-[44rem]" },
  { label: "narrower than 640px", width: "w-[34rem]" },
] as const

export function listStatesCode<TItem>(
  dataset: Dataset<TItem>,
  hidden: Hidden,
  state: FixtureState
): string {
  const { parts, contentModules, row, loadingRow } = rowCode(
    dataset,
    hidden,
    "props",
    state === "loading" || state === "error" ? "loaded" : state
  )
  const noun = capitalise(dataset.noun)
  const item = dataset.item

  if (state === "loading") {
    return [
      ...importLines("list", [
        "List",
        ...parts.filter((part) => part !== "ListRow"),
        "ListRowLoading",
      ]),
      "",
      `export function ${noun}Loading() {`,
      "  return (",
      `    <List aria-label="${noun}, loading" aria-busy="true">`,
      ...indent(loadingRow, 3),
      "    </List>",
      "  )",
      "}",
      "",
    ].join("\n")
  }

  const label = `${capitalise(item)} row`
  const list = (name: string, state: string) => [
    `<List aria-label="${label}, ${name}">{row(${state})}</List>`,
  ]

  return [
    'import { Link } from "@tanstack/react-router"',
    ...contentImports(contentModules),
    ...importLines("list", ["List", ...parts]),
    ...(contentModules.has("inline-item") ? [cnImport, "", ...dotFillLines] : [""]),
    `export function ${capitalise(item)}RowStates({ ${item}, now }: ${capitalise(item)}RowStatesProps) {`,
    "  const row = (state: { selected?: boolean; peeked?: boolean } = {}) => (",
    ...indent(row, 2),
    "  )",
    "",
    "  return (",
    "    <>",
    ...indent(
      [
        ...list("at rest", ""),
        ...list("selected", "{ selected: true }"),
        ...list("peeked", "{ peeked: true }"),
        ...narrowWidths.flatMap((narrow) => [
          `<div className="${narrow.width}">`,
          ...indent(list(narrow.label, ""), 1),
          "</div>",
        ]),
      ],
      3
    ),
    "    </>",
    "  )",
    "}",
    "",
  ].join("\n")
}
