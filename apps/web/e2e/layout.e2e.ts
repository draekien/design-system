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

it("opens the folders on the way to a page loaded directly and scrolls its link into view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })
  const nav = page.getByRole("navigation", { name: "Playground" })

  await expect(nav.getByRole("button", { name: "registry/" })).toHaveAttribute(
    "aria-expanded",
    "true"
  )
  await expect(nav.getByRole("button", { name: "lib/" })).toHaveAttribute("aria-expanded", "true")
  await expect(nav.getByRole("link", { name: "cn.ts" })).toHaveAttribute("aria-current", "page")
  await expect(nav.getByRole("link", { name: "cn.ts" })).toBeInViewport()
})

it("skips to the page from the first tab stop and holds at most nine tab stops in the closed sidebar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground", { waitUntil: "networkidle" })

  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused()

  let stops = 0
  await page.keyboard.press("Tab")
  while (await page.evaluate(() => document.activeElement?.closest("main") === null)) {
    stops++
    expect(stops).toBeLessThanOrEqual(9)
    await page.keyboard.press("Tab")
  }

  await page.goto("/playground", { waitUntil: "networkidle" })
  await page.keyboard.press("Tab")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("main")).toBeFocused()
})

it("shows the page's path in a 44px menu button below lg that opens the tree and closes on navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })
  const trigger = page.getByRole("button", { name: "lib/cn.ts" })

  expect((await trigger.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  await trigger.click()
  const drawer = page.getByRole("dialog")
  await expect(drawer.getByRole("link", { name: "cn.ts" })).toHaveAttribute("aria-current", "page")

  await drawer.getByRole("link", { name: "generated-art.ts" }).click()
  await expect(page).toHaveURL(/\/playground\/lib\/generated-art$/)
  await expect(drawer).toBeHidden()
  await expect(page.getByRole("button", { name: "lib/generated-art.ts" })).toBeVisible()
})

it("opens a folder with the right arrow, moves into it with a second, and closes it with the left arrow, which moves a closed folder or a file to its parent folder", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground", { waitUntil: "networkidle" })
  const nav = page.getByRole("navigation", { name: "Playground" })
  const lockups = nav.getByRole("button", { name: "lockups/" })

  await lockups.focus()
  await page.keyboard.press("ArrowRight")
  await expect(lockups).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowRight")
  await expect(nav.getByRole("button", { name: "cards/" })).toBeFocused()

  await page.keyboard.press("ArrowLeft")
  await expect(lockups).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(lockups).toHaveAttribute("aria-expanded", "false")

  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })
  await nav.getByRole("link", { name: "cn.ts" }).focus()
  await page.keyboard.press("ArrowLeft")
  await expect(nav.getByRole("button", { name: "lib/" })).toBeFocused()
})

it("closes the navigation drawer with its Close button and returns focus to the menu button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/components/list", { waitUntil: "networkidle" })
  const trigger = page.getByRole("button", {
    name: "Open navigation, current page registry/components/list.tsx",
  })

  await trigger.click()
  await page
    .getByRole("dialog", { name: "Playground" })
    .getByRole("button", { name: "Close" })
    .click()

  await expect(page.getByRole("dialog")).toBeHidden()
  await expect(trigger).toBeFocused()
})

it("closes the navigation drawer on a tap of the current page's link, and keeps it closed after going back", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })
  const trigger = page.getByRole("button", {
    name: "Open navigation, current page registry/lib/cn.ts",
  })
  const drawer = page.getByRole("dialog", { name: "Playground" })

  await trigger.click()
  await drawer.getByRole("link", { name: "cn.ts" }).click()
  await expect(drawer).toBeHidden()

  await trigger.click()
  await drawer.getByRole("link", { name: "generated-art.ts" }).click()
  await expect(page).toHaveURL(/\/playground\/lib\/generated-art$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/playground\/lib\/cn$/)
  await expect(page.getByRole("dialog")).toBeHidden()
})

it("closes the navigation drawer when the window widens past lg", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })

  await page
    .getByRole("button", { name: "Open navigation, current page registry/lib/cn.ts" })
    .click()
  await expect(page.getByRole("dialog", { name: "Playground" })).toBeVisible()
  await page.setViewportSize({ width: 1440, height: 900 })

  await expect(page.getByRole("dialog")).toBeHidden()
})

it("draws the sticky menu bar above a focused button that scrolls under it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/components/list", { waitUntil: "networkidle" })
  const copy = page.getByRole("button", { name: "Copy", exact: true }).first()
  const menuBox = await page.getByRole("button", { name: /^Open navigation/ }).boundingBox()
  if (menuBox === null) {
    throw new Error("The menu button is not visible.")
  }
  await copy.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")

  const copyOnTop = await copy.evaluate((button, menuTop) => {
    window.scrollBy(0, button.getBoundingClientRect().top - menuTop - 4)
    const box = button.getBoundingClientRect()
    return button.contains(
      document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    )
  }, menuBox.y)

  expect(copyOnTop).toBe(false)
})
