import type * as React from "react"

export type PropDoc = {
  type: string
  required: boolean
  default: string | null
}

export const renderProp = {
  type: "ReactElement | ((props, state) => ReactElement)",
  required: false,
  default: null,
} as const satisfies PropDoc

/** The `shortcut` prop every icon-only part takes, in `aria-keyshortcuts` syntax. */
export const shortcutProp = {
  type: "string",
  required: false,
  default: null,
} as const satisfies PropDoc

/** The `label` prop every icon-only part requires: the action its tooltip and screen readers name. */
export const labelProp = {
  type: "string",
  required: true,
  default: null,
} as const satisfies PropDoc

type AllKeys<T> = T extends unknown ? keyof T : never

type PropType<T, K extends PropertyKey> = T extends unknown
  ? K extends keyof T
    ? T[K]
    : never
  : never

type IsOptional<T, K extends PropertyKey> = T extends unknown
  ? K extends keyof T
    ? Record<never, never> extends Pick<T, K>
      ? true
      : false
    : true
  : never

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false

type OwnProps<TPart extends React.ElementType, TBase extends React.ElementType> = {
  [K in AllKeys<React.ComponentProps<TPart>>]: K extends keyof React.ComponentProps<TBase>
    ? Same<PropType<React.ComponentProps<TPart>, K>, React.ComponentProps<TBase>[K]> extends true
      ? never
      : K
    : K
}[AllKeys<React.ComponentProps<TPart>>]

export type ApiTable<TPart extends React.ElementType, TBase extends React.ElementType> = [
  OwnProps<TPart, TBase>,
] extends [never]
  ? Readonly<Record<string, never>>
  : {
      readonly [K in OwnProps<TPart, TBase>]-?: PropDoc & {
        required: true extends IsOptional<React.ComponentProps<TPart>, K> ? false : true
      }
    }

export type ApiPart = {
  kind: "part"
  name: string
  spreads: { label: string; href: string | null }
  props: Readonly<Record<string, PropDoc>>
}

export type ApiFunction = {
  kind: "function"
  name: string
  signature: string
  description: string
}

export type CompositionNode = {
  name: string
  item: string | null
  children: ReadonlyArray<CompositionNode>
}

export type ExampleStates = Readonly<{
  loading?: boolean | undefined
  disabled?: boolean | undefined
}>

export type DocExample = {
  name: string
  title: string
  description: string
  Preview: React.ComponentType<ExampleStates>
  /** The states the reader can switch on beside the preview. */
  states?: ReadonlyArray<keyof ExampleStates>
  source: string
}

type NonEmpty<T> = readonly [T, ...Array<T>]

export type Usage = {
  imports: string
  code: string
  description: string | null
}

export type ComponentDocs = {
  kind: "component"
  /** Facts about the component, drawn as a list above its specimen on Overview. */
  summary?: ReadonlyArray<{ term: string; detail: string }>
  usage: Usage
  composition: CompositionNode
  /** Trees for parts the item exports that are not used inside `composition`. */
  alsoComposes?: ReadonlyArray<CompositionNode>
  examples: NonEmpty<DocExample>
  api: NonEmpty<ApiPart>
}

export type LibDocs = {
  kind: "lib"
  usage: Usage
  examples: NonEmpty<DocExample>
  api: NonEmpty<ApiFunction>
}

export type LockupDocs = {
  kind: "lockup"
  usage: Usage
  composition: CompositionNode
  examples: NonEmpty<DocExample>
}

export type ItemDocs = ComponentDocs | LibDocs

export function apiEntryId(name: string): string {
  return `api-${name}`
}

export function consumerSource(source: string): string {
  return source.replaceAll(/(from "@\/[^"]+)\.tsx?"/g, '$1"')
}

export function requireSource(sources: Readonly<Record<string, string>>, path: string): string {
  const source = sources[path]
  if (source === undefined) {
    throw new Error(`No example file at ${path}.`)
  }
  return source
}
