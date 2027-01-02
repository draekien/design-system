import type * as React from "react"
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from "@/components/toggle-group.tsx"

type SampleProps = Readonly<{
  variant?: ToggleGroupProps["variant"]
  layout?: ToggleGroupProps["layout"]
  orientation?: ToggleGroupProps["orientation"]
  disabled?: boolean
  on?: boolean
  italicClassName?: string
}>

export function Sample({ on = false, italicClassName, ...props }: SampleProps): React.ReactElement {
  return (
    <ToggleGroup
      multiple
      aria-label="Text formatting"
      defaultValue={on ? ["italic"] : []}
      {...props}
    >
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic" className={italicClassName}>
        Italic
      </ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  )
}

export function Nested({ on = false }: Readonly<{ on?: boolean }>): React.ReactElement {
  return (
    <ToggleGroup multiple aria-label="Text formatting" defaultValue={on ? ["bold"] : []}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroup aria-label="Alignment" defaultValue={on ? ["left"] : []}>
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
    </ToggleGroup>
  )
}

export function Marks(
  props: Readonly<{
    multiple?: boolean
    variant?: ToggleGroupProps["variant"]
    layout?: ToggleGroupProps["layout"]
    on?: ReadonlyArray<string>
  }>
): React.ReactElement {
  const { on = ["bold", "italic"], multiple = true, ...look } = props
  return (
    <ToggleGroup multiple={multiple} aria-label="Text style" defaultValue={on} {...look}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
    </ToggleGroup>
  )
}

export function Alignment(
  props: Readonly<{ multiple?: boolean; on: ReadonlyArray<string> }>
): React.ReactElement {
  return (
    <ToggleGroup multiple={props.multiple ?? false} aria-label="Alignment" defaultValue={props.on}>
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  )
}
