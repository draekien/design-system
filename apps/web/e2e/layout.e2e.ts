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
