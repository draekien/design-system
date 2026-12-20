import type { FixtureState } from "@workspace/fixtures/state.ts"
import { componentModule } from "./component-module.ts"
import type { Dataset, Hidden, RowState } from "./datasets.tsx"
import { capitalise, isPartShown } from "./datasets.tsx"

function indent(lines: ReadonlyArray<string>, depth: number) {
  return lines.map((line) => `${"  ".repeat(depth)}${line}`)
}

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
  key: boolean,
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

  const row = [
    key ? `<ListRow key={${item}.id} value={${item}.id}>` : `<ListRow value={${item}.id}>`,
    ...(hidden.has("select") ? [] : ['  <ListRowSelect label="Select" shortcut="X" />']),
    `  <ListRowLink render={<Link to="/${dataset.noun}/$id" params={{ id: ${item}.id }} />}>`,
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
  const { parts, contentModules, row } = rowCode(dataset, hidden, true, "loaded")
  const list = capitalise(dataset.noun)
  const modules = new Map(contentModules)
  modules.set("status", [...(modules.get("status") ?? []), "Status", "StatusMedia", "StatusName"])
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

  return [
    'import { Link } from "@tanstack/react-router"',
    'import * as React from "react"',
    ...contentImports(modules),
    ...importLines("list", ["List", "ListPeek", ...parts, ...groupParts]),
    "",
    `export function ${list}({ groups, now, onAdd }: ${list}Props) {`,
    "  const [peekValue, setPeekValue] = React.useState<string | null>(null)",
    "  const [selectedValues, setSelectedValues] = React.useState<ReadonlyArray<string>>([])",
    "  const [expandedValues, setExpandedValues] = React.useState<ReadonlyArray<string>>(() =>",
    "    groups.map((group) => group.value)",
    "  )",
    "",
    "  return (",
    "    <List",
    `      aria-label="${list}"`,
    "      peekValue={peekValue}",
    "      onPeekValueChange={setPeekValue}",
    "      selectedValues={selectedValues}",
    "      onSelectedValuesChange={setSelectedValues}",
    "      expandedValues={expandedValues}",
    "      onExpandedValuesChange={setExpandedValues}",
    "    >",
    "      {groups.map((group) => (",
    "        <ListGroup",
    "          key={group.value}",
    "          value={group.value}",
    `          values={group.${dataset.noun}.map((${item}) => ${item}.id)}`,
    "        >",
    "          <ListGroupHeader>",
    ...(hidden.has("select")
      ? []
      : ['            <ListRowSelect label="Select group" shortcut="X" />']),
    "            <ListGroupTrigger>",
    "              <ListGroupName>",
    "                <Status>",
    "                  <StatusMedia fill={group.fill} />",
    "                  <StatusName>{group.name}</StatusName>",
    "                </Status>",
    "              </ListGroupName>",
    `              <ListGroupCount>{group.${dataset.noun}.length}</ListGroupCount>`,
    "            </ListGroupTrigger>",
    '            <ListGroupAdd label="Add" onClick={() => onAdd(group.value)} />',
    "          </ListGroupHeader>",
    "          <ListGroupRows>",
    `            {group.${dataset.noun}.map((${item}) => (`,
    ...indent(row, 7),
    "            ))}",
    "          </ListGroupRows>",
    "        </ListGroup>",
    "      ))}",
    '      <ListPeek aria-label="Peek">',
    "        {peekValue !== null && (",
    `          <Link to="/${dataset.noun}/$id" params={{ id: peekValue }}>`,
    "            Open {peekValue}",
    "          </Link>",
    "        )}",
    "      </ListPeek>",
    "    </List>",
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
    false,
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
  const list = (name: string, props: ReadonlyArray<string>) =>
    props.length === 0
      ? [`<List aria-label="${label}, ${name}">{row}</List>`]
      : [`<List aria-label="${label}, ${name}" ${props.join(" ")}>`, "  {row}", "</List>"]

  return [
    'import { Link } from "@tanstack/react-router"',
    ...contentImports(contentModules),
    ...importLines("list", ["List", ...parts]),
    "",
    `export function ${capitalise(item)}RowStates({ ${item}, now }: ${capitalise(item)}RowStatesProps) {`,
    "  const row = (",
    ...indent(row, 2),
    "  )",
    "",
    "  return (",
    "    <>",
    ...indent(
      [
        ...list("at rest", []),
        ...list("selected", [`defaultSelectedValues={[${item}.id]}`]),
        ...list("peeked", [`defaultPeekValue={${item}.id}`]),
        ...narrowWidths.flatMap((narrow) => [
          `<div className="${narrow.width}">`,
          ...indent(list(narrow.label, []), 1),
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
