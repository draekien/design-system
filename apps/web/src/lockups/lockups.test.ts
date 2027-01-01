import { describe, expect, it } from "vitest"
import { requireRegistryItem } from "../playground/registry-items.ts"
import { lockups, recordListLockup, usedIn } from "./lockups.ts"

describe("recordListLockup", () => {
  it("is built from list and every content component", () => {
    expect(recordListLockup.components.map((item) => item.name)).toEqual([
      "list",
      "checkbox",
      "button",
      "tooltip",
      "kbd",
      "card",
      "entity",
      "inline-item",
      "preview-card",
      "relative-time",
    ])
  })
})

describe("usedIn", () => {
  it("names each lockup for every component it is built from", () => {
    for (const lockup of lockups) {
      for (const component of lockup.components) {
        expect(usedIn(component).map(({ name }) => name)).toContain(lockup.name)
      }
    }
  })

  it("names no lockup for an item no lockup is built from", () => {
    expect(usedIn(requireRegistryItem("cn"))).toEqual([])
  })
})
