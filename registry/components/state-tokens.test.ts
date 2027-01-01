import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const migrated = ["list", "table", "card", "chip", "inline-item", "toast", "tabs"]

describe("hover and selected states", () => {
  it.each(migrated)(
    "%s draws them with the state tokens, so data-harmony can tint them",
    (name) => {
      const source = readFileSync(join(import.meta.dirname, `${name}.tsx`), "utf8")

      expect(source.match(/:bg-foreground\/(4|7)\b/g) ?? []).toEqual([])
    }
  )
})
