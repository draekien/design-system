// biome-ignore lint/correctness/noUnresolvedImports: the registry-jsdoc Vite plugin serves this virtual module
import registryJsdoc from "virtual:registry-jsdoc"
import { accessibilityNav } from "../item-docs/accessibility.ts"
import { requireItemDocs } from "../item-docs/docs-index.ts"
import { verdictWord } from "../item-docs/guideline.ts"
import type { ApiPart } from "../item-docs/item-docs.ts"
import { usedIn } from "../lockups/lockups.ts"
import { sectionContent } from "../playground/component-content.ts"
import {
  type ComponentSection,
  componentSections,
  sectionLabel,
} from "../playground/component-sections.ts"
import { componentSpecimens } from "../playground/component-specimens.tsx"
import { measure } from "../playground/contrast-measure.ts"
import { overviewExamples } from "../playground/overview-examples.ts"
import type { RegistryItem } from "../playground/registry-items.ts"
import {
  colorHeads,
  colorName,
  specificationNav,
  tokensOf,
  tokenValue,
  tokenVariable,
  variantTableTitle,
} from "../playground/specification-nav.ts"
import { changes, composition, examples, install, usage } from "./docs.ts"
import { blocks, document, list, table } from "./format.ts"
import { markdownHref } from "./links.ts"

function componentDocs(item: RegistryItem) {
  const docs = requireItemDocs(item.name)
  if (docs.kind !== "component") {
    throw new Error(`${item.name} has no component docs.`)
  }
  return docs
}

export function overview(item: RegistryItem): string {
  const docs = componentDocs(item)
  const specimen = componentSpecimens[item.name]
  if (specimen === undefined) {
    throw new Error(`No specimen for ${item.name}.`)
  }
  const dependents = usedIn(item)
  return document(
    `# ${item.title}`,
    item.description,
    install(item),
    docs.summary === undefined
      ? null
      : list(docs.summary.map(({ term, detail }) => `${term}: ${detail}`)),
    examples(overviewExamples(docs, specimen)),
    dependents.length === 0
      ? null
      : blocks(
          "## Used in",
          list(
            dependents.map(
              (lockup) => `[${lockup.title}](${markdownHref(lockup.page)}): ${lockup.description}`
            )
          )
        ),
    "## Pages",
    list(
      componentSections(item.name).map(
        (name) =>
          `[${sectionLabel[name]}](${markdownHref(`/playground/components/${item.name}/${name}`)})`
      )
    )
  )
}

function part({ name, props, spreads }: ApiPart): string {
  const notes = registryJsdoc[name]
  if (notes === undefined) {
    throw new Error(`No registry component exports ${name}.`)
  }
  const rows = Object.entries(props)
  return blocks(
    `### ${name}`,
    notes.description,
    rows.length === 0
      ? null
      : table(
          ["Prop", "Type", "Required", "Default", "Description"],
          rows.map(([prop, { type, required, default: fallback }]) => [
            prop,
            type,
            required ? "yes" : "no",
            fallback,
            notes.props[prop] ?? null,
          ])
        ),
    `${rows.length === 0 ? "Takes" : "Also takes"} every prop of ${
      spreads.href === null ? `\`${spreads.label}\`` : `[\`${spreads.label}\`](${spreads.href})`
    }.`
  )
}

function code(item: RegistryItem): ReadonlyArray<string> {
  const docs = componentDocs(item)
  return [
    usage(docs.usage),
    "## Composition",
    composition(docs.composition),
    ...(docs.alsoComposes ?? []).map((root) => composition(root)),
    "## API Reference",
    ...docs.api.map(part),
  ]
}

function specifications(item: RegistryItem): ReadonlyArray<string | null> {
  const specification = sectionContent[item.name]?.specifications
  if (specification === undefined) {
    throw new Error(`${item.name} has no specification.`)
  }
  const { variants, configurations, anatomy, color, states, measurements } = specification
  const content = {
    variants: (variants ?? []).flatMap(({ by, rows }) => [
      `### ${variantTableTitle(by)}`,
      table(
        [by, "Use"],
        rows.map(({ name, use }) => [name, use])
      ),
    ]),
    configurations: [
      table(
        ["Setting", "Values", "Not available with"],
        (configurations ?? []).map(({ setting, values, unavailable }) => [
          setting,
          values,
          unavailable,
        ])
      ),
    ],
    anatomy: [
      list(
        (anatomy?.parts ?? []).map(
          ({ name, details }) =>
            `${name}: ${details.map(({ label, value }) => `${label} ${value}`).join(", ")}`
        )
      ),
    ],
    color: [
      table(
        [specification.colorColumn ?? "Variant", ...colorHeads(specification)],
        (color ?? []).map(({ name, container, label, border }) => [
          name,
          colorName(container),
          colorName(label),
          colorName(border),
        ])
      ),
    ],
    states: [
      list((states ?? []).map(({ name, change }) => (change ? `${name}: ${change}` : name))),
    ],
    measurements: [
      table(
        [measurements?.heading ?? "Size", ...(measurements?.columns ?? [])],
        (measurements?.rows ?? []).map((row) => [
          row.name,
          ...row.cells.map((cell) => cell?.value ?? null),
        ])
      ),
    ],
    tokens: [
      table(
        ["Token", "Value"],
        Object.entries(tokensOf(item.name) ?? {}).map(([name, token]) => [
          tokenVariable(item.name, name),
          tokenValue(token),
        ])
      ),
    ],
  }
  return specificationNav(item.name, specification).flatMap(({ id, label }) => [
    `## ${label}`,
    ...content[id],
  ])
}

function guidelines(item: RegistryItem): ReadonlyArray<string | null> {
  const topics = sectionContent[item.name]?.guidelines
  if (topics === undefined) {
    throw new Error(`${item.name} has no guidelines.`)
  }
  return topics.flatMap(({ title, body, link, options, examples }) => [
    `## ${title}`,
    link === undefined ? body : `${body} [${link.label}](${markdownHref(link.to)}).`,
    list(options.map(({ name, use }) => `${name}: ${use}`)),
    list(examples.map(({ verdict, caption }) => `${verdictWord[verdict]}: ${caption}`)),
  ])
}

function accessibility(item: RegistryItem): ReadonlyArray<string | null> {
  const written = sectionContent[item.name]?.accessibility
  if (written === undefined) {
    throw new Error(`${item.name} has no accessibility page.`)
  }
  const { cases, topics, keyboard, labelling } = written
  const content = {
    "use-cases": ["Someone using a keyboard or a screen reader can:", list(cases)],
    "interaction-style": topics.flatMap(({ title, body, examples }) => [
      `### ${title}`,
      body,
      list(
        examples.map(({ text, measures }) =>
          [
            ...(text === null ? [] : [text]),
            ...measures.map(
              (pair) => `${measure(pair)} (${pair.foreground} on ${pair.background})`
            ),
          ].join("; ")
        )
      ),
    ]),
    "keyboard-navigation":
      keyboard === undefined
        ? []
        : [
            table(
              ["Keys", "Actions"],
              keyboard.keys.map(({ keys, action }) => [keys, action])
            ),
            ...keyboard.notes,
          ],
    "labelling-elements": [
      labelling.body,
      list(labelling.examples.map(({ role, name }) => `${role} · “${name}”`)),
    ],
  }
  return accessibilityNav(written).flatMap(({ id, label }) => [`## ${label}`, ...content[id]])
}

function changelog(item: RegistryItem): ReadonlyArray<string> {
  return [changes(item)]
}

const sectionBlocks = { specifications, guidelines, accessibility, code, changelog }

export function section(item: RegistryItem, name: ComponentSection): string {
  return document(
    `# ${item.title} ${sectionLabel[name].toLowerCase()}`,
    install(item),
    ...sectionBlocks[name](item)
  )
}
