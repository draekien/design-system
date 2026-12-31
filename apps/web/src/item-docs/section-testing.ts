import { readFileSync } from "node:fs"
import { join } from "node:path"
import { screen } from "@testing-library/react"
import type { LabelledExample } from "./accessibility.ts"
import type { Specification } from "./specification.ts"

const registry = join(import.meta.dirname, "../../../../registry")

/** The text of the registry files at `paths`, such as `components/card.tsx`, joined. */
export function registrySource(...paths: ReadonlyArray<string>): string {
  return paths.map((path) => readFileSync(join(registry, path), "utf8")).join("\n")
}

/** The classes a specification says set its colours, sizes and parts, each once. */
export function sourcedClasses({
  anatomy,
  color,
  measurements,
}: Specification): ReadonlyArray<string> {
  const listed = [
    ...(anatomy?.parts ?? []).flatMap(({ details }) => details.map(({ from }) => from)),
    ...(color ?? []).flatMap(({ container, label, border }) => [container, label, border]),
    ...(measurements?.rows ?? []).flatMap(({ cells }) => cells.map((cell) => cell?.from ?? null)),
  ]
  return [
    ...new Set(
      listed.flatMap((from) => (from === null || from === "inherits" ? [] : from.split(" ")))
    ),
  ]
}

/** The listed classes that `source` does not hold as whole words. */
export function missingClasses(
  classes: ReadonlyArray<string>,
  source: string
): ReadonlyArray<string> {
  const words = new Set(source.split(/[\s"'`]+/))
  return classes.filter((name) => !words.has(name))
}

function squash(text: string): string {
  return text.replace(/\s+/g, "")
}

function readText(): string {
  const page = document.body.cloneNode(true)
  if (page instanceof HTMLElement) {
    for (const hidden of page.querySelectorAll('[aria-hidden="true"]')) {
      hidden.remove()
    }
  }
  return page.textContent ?? ""
}

/** Whether the rendered document gives assistive technology what a labelled example's tag says. */
export function isNamedAsTagged({ role, name }: LabelledExample): boolean {
  if (role === "text") {
    return squash(readText()) === squash(name)
  }
  return (
    screen.queryAllByRole(role, { name: (accessible) => squash(accessible) === squash(name) })
      .length > 0
  )
}
