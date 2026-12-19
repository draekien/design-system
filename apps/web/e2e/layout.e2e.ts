import { expect, test as it } from "@playwright/test"

it("crops a person card's cover to 3:1 and draws its 40px avatar half over the cover's edge", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 900 })
  await page.goto("/canvas/lockups/profile-card", { waitUntil: "networkidle" })
  const card = page.getByRole("region", { name: "Mira Okafor" })

  const cover = await card.getByRole("presentation").boundingBox()
  const avatar = await card.locator("[data-slot=avatar]").boundingBox()

  if (cover === null || avatar === null) {
    throw new Error("The cover or the avatar is not visible.")
  }
  expect(cover.width / cover.height).toBeCloseTo(3, 1)
  expect(avatar.width).toBe(40)
  expect(avatar.height).toBe(40)
  expect(cover.y + cover.height - avatar.y).toBe(20)
})

it("draws a name in a sentence as a 20px chip, its avatar inset 2px, whose name shares the text's baseline", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/playground/components/entity", { waitUntil: "networkidle" })
  await page.getByRole("tab", { name: "In a sentence" }).click()
  const sentence = page.locator("p", { hasText: "the record's owner, can change its priority" })

  const measured = await sentence.evaluate((paragraph) => {
    const baselineAfter = (parent: Element, before: Node | null) => {
      const probe = document.createElement("span")
      probe.style.display = "inline-block"
      probe.style.height = "0"
      parent.insertBefore(probe, before)
      const y = probe.getBoundingClientRect().bottom
      probe.remove()
      return y
    }
    const chips = [...paragraph.querySelectorAll("[data-slot=chip]")]
    const firstName = chips[0]?.querySelector("[data-slot=chip-name]")
    if (firstName === null || firstName === undefined) {
      throw new Error("The sentence has no chip name.")
    }
    return {
      chipHeights: chips.map((chip) => chip.getBoundingClientRect().height),
      avatarInsets: chips.map(
        (chip) =>
          (chip.querySelector("[data-slot=avatar]")?.getBoundingClientRect().left ?? Number.NaN) -
          chip.getBoundingClientRect().left
      ),
      paragraphHeight: paragraph.getBoundingClientRect().height,
      textBaseline: baselineAfter(paragraph, paragraph.childNodes[1] ?? null),
      nameBaseline: baselineAfter(firstName, null),
    }
  })

  expect(measured.chipHeights).toEqual([20, 20])
  expect(measured.avatarInsets).toEqual([2, 2])
  expect(measured.paragraphHeight % 20).toBe(0)
  expect(Math.abs(measured.textBaseline - measured.nameBaseline)).toBeLessThanOrEqual(0.5)
})

it("fills the example preview with the record cards, each at least 18rem wide", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/playground/lockups/record-card", { waitUntil: "networkidle" })
  await page.getByRole("tab", { name: /^Pictures/ }).click()
  const cards = page
    .getByRole("tabpanel")
    .getByRole("list", { name: "Records" })
    .getByRole("listitem")

  const widths = await cards.evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().width)
  )

  expect(widths.length).toBeGreaterThan(0)
  expect(Math.min(...widths)).toBeGreaterThanOrEqual(288)
})
