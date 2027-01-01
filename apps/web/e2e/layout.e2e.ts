// biome-ignore lint/correctness/noUnresolvedImports: @playwright/test re-exports Page as a type from playwright-core, which Biome cannot follow
import { expect, test as it, type Locator, type Page } from "@playwright/test"
import { sectionPresence } from "../src/playground/component-sections.ts"

it("crops a person card's cover to 3:1 and draws its 40px avatar half over the cover's edge", async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 900 })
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

it("moves between the tree's rows with the up and down arrows, Home and End", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground", { waitUntil: "networkidle" })
  const nav = page.getByRole("navigation", { name: "Playground" })

  await nav.getByRole("link", { name: "overview" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(nav.getByRole("link", { name: "getting-started" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(nav.getByRole("link", { name: "changelog" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(nav.getByRole("button", { name: "foundations/" })).toBeFocused()
  await page.keyboard.press("ArrowUp")
  await expect(nav.getByRole("link", { name: "changelog" })).toBeFocused()

  await page.keyboard.press("End")
  await expect(nav.getByRole("button", { name: "experiments/" })).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(nav.getByRole("button", { name: "experiments/" })).toBeFocused()
  await page.keyboard.press("Home")
  await expect(nav.getByRole("link", { name: "overview" })).toBeFocused()
})

it("leaves the arrow keys to scroll the page after a click on a sidebar link", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground", { waitUntil: "networkidle" })
  const link = page
    .getByRole("navigation", { name: "Playground" })
    .getByRole("link", { name: "getting-started" })

  await link.click()
  await expect(page).toHaveURL(/\/playground\/getting-started$/)
  await page.keyboard.press("ArrowDown")

  await expect(link).toBeFocused()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
})

it("leaves the arrow keys to scroll the page after a click on the row the keyboard focused", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/getting-started", { waitUntil: "networkidle" })
  const link = page
    .getByRole("navigation", { name: "Playground" })
    .getByRole("link", { name: "getting-started" })

  await link.focus()
  await link.click()
  await page.keyboard.press("ArrowDown")

  await expect(link).toBeFocused()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
})

it("leaves Alt with the left arrow to the browser on a sidebar row", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/lib/cn", { waitUntil: "networkidle" })
  const nav = page.getByRole("navigation", { name: "Playground" })
  const link = nav.getByRole("link", { name: "cn.ts" })
  const lib = nav.getByRole("button", { name: "lib/" })

  await link.focus()
  await page.keyboard.press("Alt+ArrowLeft")
  await expect(link).toBeFocused()

  await lib.focus()
  await page.keyboard.press("Alt+ArrowLeft")
  await expect(lib).toHaveAttribute("aria-expanded", "true")
})

it("marks a closed folder that holds the current page by weight and in its name", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/rules", { waitUntil: "networkidle" })
  const nav = page.getByRole("navigation", { name: "Playground" })
  const foundations = nav.getByRole("button", { name: "foundations/" })

  await expect(foundations).toHaveAccessibleName("foundations/")
  await foundations.click()

  await expect(foundations).toHaveAttribute("aria-expanded", "false")
  await expect(foundations).toHaveAccessibleName(/contains current page/)
  await expect(foundations).toHaveCSS("font-weight", "600")
  await expect(nav.getByRole("button", { name: "lockups/" })).toHaveCSS("font-weight", "400")
})

it("keeps the folders opened in the navigation drawer open when it is reopened", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground", { waitUntil: "networkidle" })
  const trigger = page.getByRole("button", { name: /^Open navigation/ })
  const drawer = page.getByRole("dialog", { name: "Playground" })
  const lockups = drawer.getByRole("button", { name: "lockups/" })

  await trigger.click()
  await lockups.click()
  await drawer.getByRole("button", { name: "Close" }).click()
  await expect(drawer).toBeHidden()
  await trigger.click()

  await expect(lockups).toHaveAttribute("aria-expanded", "true")
})

it("closes the navigation drawer with its Close button and returns focus to the menu button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/components/list/code", { waitUntil: "networkidle" })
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
  await page.goto("/playground/components/list/code", { waitUntil: "networkidle" })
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

it("draws every checkbox state label inside its own cell", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/playground/components/checkbox", { waitUntil: "networkidle" })
  await page.getByRole("tab", { name: /^States/ }).click()
  const cells = page.getByRole("tabpanel", { name: /^States/ }).getByRole("listitem")

  const overflows = await cells.evaluateAll((items) =>
    items.map((item) => item.scrollWidth - item.clientWidth)
  )

  expect(overflows).toEqual([0, 0, 0, 0, 0, 0, 0])
})

async function openSettled(page: Page, path: string) {
  await page.goto(path, { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
}

function tableOverflow(page: Page) {
  return page
    .locator("[data-slot=table-container]")
    .first()
    .evaluate((container) => container.scrollWidth - container.clientWidth)
}

async function columnEdges(page: Page, state: "loading" | "loaded") {
  await openSettled(page, `/canvas/lockups/comparison-table?state=${state}`)
  return page
    .locator("thead th")
    .evaluateAll((headers) => headers.map((header) => header.getBoundingClientRect().left))
}

for (const width of [768, 1280]) {
  it(`keeps every comparison table column in place when the invoices load, at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })

    expect(await columnEdges(page, "loading")).toEqual(await columnEdges(page, "loaded"))
  })
}

it.describe("on a 768px touch screen", () => {
  it.use({ viewport: { width: 768, height: 900 }, hasTouch: true, isMobile: true })

  it("fits the loaded comparison table without sideways scrolling", async ({ page }) => {
    await openSettled(page, "/canvas/lockups/comparison-table")

    const overflow = await tableOverflow(page)

    expect(overflow).toBe(0)
  })
})

it("starts every meter bar in the comparison table on one edge", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/canvas/lockups/comparison-table")

  const edges = await page
    .getByRole("meter", { name: "Paid" })
    .evaluateAll((meters) =>
      meters.map((meter) => meter.firstElementChild?.getBoundingClientRect().left)
    )

  expect(edges.length).toBeGreaterThan(1)
  expect(new Set(edges).size).toBe(1)
})

for (const name of ["button", "list", "preview-card"]) {
  it(`fits each ${name} API table without sideways scrolling in a wide mono font`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await openSettled(page, `/playground/components/${name}/code`)
    await page.addStyleTag({
      content: '.font-mono, code { font-family: "Courier New" !important }',
    })

    const overflows = await page
      .locator("[data-slot=table-container]", {
        has: page.locator("caption", { hasText: / props$/ }),
      })
      .evaluateAll((containers) =>
        containers.map((container) => container.scrollWidth - container.clientWidth)
      )

    expect(overflows.length).toBeGreaterThan(0)
    expect(Math.max(...overflows)).toBe(0)
  })
}

it("splits a component page into Overview and Code, each with its own path", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const tabs = page.getByRole("tablist", { name: "Button sections" })
  const overview = tabs.getByRole("tab", { name: "Overview" })
  const code = tabs.getByRole("tab", { name: "Code" })
  const api = page.getByRole("heading", { name: "API Reference" })
  const examples = page.getByRole("heading", { level: 2, name: "Examples" })

  await expect(tabs.getByRole("tab")).toHaveText([
    "Overview",
    "Specifications",
    "Guidelines",
    "Accessibility",
    "Code",
    "Changelog",
  ])
  await expect(overview).toHaveAttribute("aria-selected", "true")
  await expect(examples).toBeVisible()
  await expect(api).toHaveCount(0)

  await code.click()

  await expect(page).toHaveURL(/\/playground\/components\/button\/code$/)
  await expect(api).toBeVisible()
  await expect(examples).toHaveCount(0)
  await expect(code).toHaveAttribute("aria-selected", "true")
  await expect(overview).toHaveAttribute("aria-selected", "false")
  await expect(overview).not.toHaveAttribute("aria-current", "page")
  await expect(code).toBeFocused()
  await expect(
    page.getByRole("navigation", { name: "Playground" }).getByRole("link", { name: "button.tsx" })
  ).toHaveAttribute("aria-current", "page")
})

it("moves a component's changes from Overview to the Changelog tab", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const changes = page.getByRole("heading", { level: 2, name: "Changes" })
  const changelog = page
    .getByRole("tablist", { name: "Button sections" })
    .getByRole("tab", { name: "Changelog" })
  await expect(changes).toHaveCount(0)

  await changelog.click()

  await expect(page).toHaveURL(/\/playground\/components\/button\/changelog$/)
  await expect(changes).toBeVisible()
  await expect(changelog).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("navigation", { name: "On this page" })).toHaveCount(0)
})

it("puts each change date above its entries on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/components/button/changelog", { waitUntil: "networkidle" })
  const day = page.getByRole("region", { name: "Changes" }).getByRole("listitem").first()

  const date = await day.locator("time").boundingBox()
  const entry = await day.locator("time + *").boundingBox()

  if (date === null || entry === null) {
    throw new Error("The date or its first entry is not visible.")
  }
  expect(entry.y).toBeGreaterThanOrEqual(date.y + date.height)
  expect(entry.x).toBe(date.x)
})

it("serves a component's Code path directly and no page for an address that is not a tab", async ({
  page,
}) => {
  await page.goto("/playground/components/button/code", { waitUntil: "networkidle" })
  await expect(page.getByRole("heading", { name: "API Reference" })).toBeVisible()

  await page.goto("/playground/components/card/tokens", { waitUntil: "networkidle" })
  const missing = page.getByText("Card has no page at this address.")
  await expect(missing).toBeVisible()
  const title = await page.getByRole("heading", { level: 1 }).boundingBox()
  expect((await missing.boundingBox())?.x).toBe(title?.x)
  await page.getByRole("link", { name: "Go to Overview" }).click()
  await expect(page).toHaveURL(/\/playground\/components\/card$/)
})

for (const width of [1440, 390]) {
  it(`draws the button accessibility tab inside the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/playground/components/button/accessibility", { waitUntil: "networkidle" })

    for (const name of [
      "Use cases",
      "Interaction & style",
      "Keyboard navigation",
      "Labeling elements",
    ]) {
      await expect(page.getByRole("region", { name })).toBeVisible()
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBe(0)
  })
}

for (const width of [1440, 390]) {
  it(`summarises the button and draws all its variants without scrolling at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/playground/components/button", { waitUntil: "networkidle" })

    await expect(page.getByRole("listitem").filter({ hasText: "Five variants:" })).toBeVisible()
    const variants = page.getByRole("list", { name: "Button variants" })
    await expect(variants).toBeVisible()
    const scroll = await variants.evaluate((list) => {
      const frame = list.closest(".overflow-auto")
      if (frame === null) {
        throw new Error("The specimen frame was not found.")
      }
      return [frame.scrollWidth - frame.clientWidth, frame.scrollHeight - frame.clientHeight]
    })
    expect(scroll).toEqual([0, 0])
  })
}

for (const width of [1440, 390]) {
  it(`draws the button guidelines inside the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/playground/components/button/guidelines", { waitUntil: "networkidle" })

    await expect(page.getByRole("heading", { level: 2, name: "Width and touch" })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBe(0)
    const clipped = await page
      .getByRole("figure")
      .evaluateAll((figures) =>
        figures
          .filter((figure) => figure.scrollWidth > figure.clientWidth + 1)
          .map((figure) => figure.textContent)
      )
    expect(clipped).toEqual([])
  })
}

for (const width of [1440, 390]) {
  it(`centres each anatomy stem on its part with no balloon over another at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

    for (const n of [2, 3, 4]) {
      const outline = await page.locator(`[data-anatomy-outline="${n}"]`).boundingBox()
      const stem = await page.locator(`[data-anatomy-stem="${n}"]`).boundingBox()
      if (outline === null || stem === null) {
        throw new Error(`Part ${n} is not drawn.`)
      }
      expect(Math.abs(stem.x + stem.width / 2 - (outline.x + outline.width / 2))).toBeLessThan(0.5)
    }
    const boxes = await page
      .getByRole("button", { name: /^\d, / })
      .evaluateAll((balloons) =>
        balloons.map((balloon) => balloon.getBoundingClientRect().toJSON())
      )
    const overlapping = boxes.filter((a, index) =>
      boxes
        .slice(index + 1)
        .some((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
    )
    expect(boxes).toHaveLength(4)
    expect(overlapping).toEqual([])
  })
}

it("draws the anatomy at twice the gaps and insets its popovers print", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

  const gaps = await page.locator("[data-anatomy-box]").evaluate((button) => {
    const box = button.getBoundingClientRect()
    const [icon, label, addon] = [2, 3, 4].map((n) => {
      const outline = button.querySelector(`[data-anatomy-outline="${n}"]`)
      const part = outline?.parentElement?.getBoundingClientRect()
      if (part === undefined) {
        throw new Error(`Part ${n} is not drawn.`)
      }
      return part
    })
    return [
      icon.left - box.left - 1,
      label.left - icon.right,
      addon.left - label.right,
      box.right - addon.right - 1,
    ].map(Math.round)
  })

  expect(gaps).toEqual([20, 16, 24, 20])
})

it("fills every colour swatch with its token's colour", async ({ page }) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

  const fills = await page
    .locator("[data-swatch] > span")
    .evaluateAll((swatches) => swatches.map((swatch) => getComputedStyle(swatch).backgroundImage))

  expect(fills.length).toBeGreaterThan(0)
  expect(fills).not.toContain("none")
})

it("opens a part's details from its balloon or its list row and returns focus on Escape", async ({
  page,
}) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

  for (const name of ["4, Addon", "4 Addon"]) {
    const trigger = page.getByRole("button", { name })
    await trigger.click()
    await expect(page.getByRole("dialog", { name: "Addon" })).toContainText("12px")
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toHaveCount(0)
    await expect(trigger).toBeFocused()
  }
})

it("keeps every anatomy popover inside a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

  for (const name of ["Container", "Icon", "Label", "Addon"]) {
    await page.getByRole("button", { name: new RegExp(`^\\d ${name}$`) }).click()
    const popover = page.getByRole("dialog", { name })
    await expect(popover).toBeInViewport({ ratio: 1 })
    await page.keyboard.press("Escape")
    await expect(popover).toHaveCount(0)
  }
})

it("sets each colour token on the same baseline as its variant name", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 })
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })

  const tops = await page
    .getByRole("table", { name: "Color", exact: true })
    .getByRole("row", { name: /primary/ })
    .first()
    .locator("code")
    .evaluateAll((codes) =>
      codes.map((code) => {
        const text = document.createRange()
        text.selectNodeContents(code)
        return Math.round(text.getBoundingClientRect().top)
      })
    )

  expect(tops.length).toBeGreaterThan(1)
  expect(new Set(tops).size).toBe(1)
})

it("shows a component's install command once, under the heading and above the tabs", async ({
  page,
}) => {
  for (const path of ["", "/specifications", "/code"]) {
    await page.goto(`/playground/components/button${path}`, { waitUntil: "networkidle" })
    const command = page.getByText("add draekien/design-system/button")
    await expect(command).toHaveCount(1)
    const [heading, install, tabs] = await Promise.all(
      [
        page.getByRole("heading", { level: 1 }),
        command,
        page.getByRole("tablist", { name: "Button sections" }),
      ].map((locator) => locator.boundingBox())
    )
    if (heading === null || install === null || tabs === null) {
      throw new Error(`The header of /button${path} is not drawn.`)
    }
    expect(install.y).toBeGreaterThan(heading.y + heading.height)
    expect(install.y + install.height).toBeLessThan(tabs.y)
  }
})

it("links an inherited props note to the other component's API tables", async ({ page }) => {
  await page.goto("/playground/components/entity/code", { waitUntil: "networkidle" })

  await page.getByRole("link", { name: "Avatar", exact: true }).click()

  await expect(page).toHaveURL(/\/playground\/components\/avatar\/code$/)
  await expect(page.getByRole("heading", { name: "API Reference" })).toBeVisible()
})

it("marks only the rail link of the section in the URL as current", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/playground/components/button/code", { waitUntil: "networkidle" })
  const rail = page.getByRole("navigation", { name: "On this page" })
  const usage = rail.getByRole("link", { name: "Usage" })

  await expect(rail.locator('[aria-current="page"]')).toHaveCount(0)
  await usage.click()

  await expect(usage).toHaveAttribute("aria-current", "page")
  await expect(rail.locator('[aria-current="page"]')).toHaveCount(1)
})

it.describe("on a touch screen", () => {
  it.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  it("draws every component tab at least 44px wide and high", async ({ page }) => {
    await page.goto("/playground/components/button", { waitUntil: "networkidle" })
    for (const tab of await page
      .getByRole("tablist", { name: "Button sections" })
      .getByRole("tab")
      .all()) {
      const box = await tab.boundingBox()
      expect(box?.width).toBeGreaterThanOrEqual(44)
      expect(box?.height).toBeGreaterThanOrEqual(44)
    }
  })
})

for (const path of ["components/button", "hooks/use-list", "lib/cn", "tokens"]) {
  it(`shows no status or accessibility review on /playground/${path}`, async ({ page }) => {
    await page.goto(`/playground/${path}`, { waitUntil: "networkidle" })

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await expect(page.getByText("Accessibility review")).toHaveCount(0)
    await expect(page.getByText("Status", { exact: true })).toHaveCount(0)
  })
}

it("disables select all when the invoices cannot load", async ({ page }) => {
  await openSettled(page, "/canvas/lockups/comparison-table?state=error")

  await expect(page.getByRole("checkbox", { name: "Select all" })).toBeDisabled()
})

for (const state of ["loaded", "loading", "partial"]) {
  it(`draws no pinned cell over another in the ${state} comparison table drawings`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 })
    await openSettled(page, `/playground/lockups/comparison-table?state=${state}`)

    const covered = await page.locator("[data-slot=table-container] tr").evaluateAll((rows) =>
      rows.flatMap((row) => {
        const cells = [...row.children]
          .map((cell) => ({ text: cell.textContent, box: cell.getBoundingClientRect() }))
          .filter((cell) => cell.box.width > 0)
        return cells.flatMap((cell, index) => {
          const next = cells[index + 1]
          return next !== undefined && cell.box.right > next.box.left + 1 ? [next.text] : []
        })
      })
    )

    expect(covered).toEqual([])
  })
}

it("draws no pinned header cell over another when the invoices cannot load", async ({ page }) => {
  await openSettled(page, "/canvas/lockups/comparison-table?state=error")

  const overlaps = await page
    .locator("[data-slot=table-container] thead tr > *")
    .evaluateAll((cells) => {
      const boxes = cells.map((cell) => cell.getBoundingClientRect()).filter((box) => box.width > 0)
      return boxes.filter((box, index) => box.right > (boxes[index + 1]?.left ?? box.right) + 1)
        .length
    })

  expect(overlaps).toBe(0)
})

it("scrolls a wide treegrid from a focused row with → on a line and Shift+→ on an invoice", async ({
  page,
}) => {
  await page.setViewportSize({ width: 560, height: 800 })
  await openSettled(page, "/canvas/lockups/comparison-table")
  const grid = page.getByRole("treegrid", { name: "Invoices" })
  await grid.evaluate((table) => {
    table.style.minWidth = "900px"
  })
  const scrolled = () => grid.evaluate((table) => table.parentElement?.scrollLeft ?? 0)
  const invoice = grid.getByRole("row", { name: /Northwind/ }).first()

  await invoice.focus()
  await page.keyboard.press("Shift+ArrowRight")
  await expect.poll(scrolled).toBeGreaterThan(0)
  await page.keyboard.press("Shift+ArrowLeft")
  await expect.poll(scrolled).toBe(0)

  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowRight")
  await expect.poll(scrolled).toBe(0)
  await page.keyboard.press("ArrowRight")
  await expect.poll(scrolled).toBeGreaterThan(0)
})

it("selects every invoice with Control+A from a focused row", async ({ page }) => {
  await openSettled(page, "/canvas/lockups/comparison-table")
  const grid = page.getByRole("treegrid", { name: "Invoices" })

  await grid
    .getByRole("row", { name: /Northwind/ })
    .first()
    .focus()
  await page.keyboard.press("Control+a")

  await expect(grid.getByRole("checkbox", { name: "Select all" })).toBeChecked()
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe("")
})

it.describe("on a 320px touch screen", () => {
  it.use({ viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true })

  it("keeps every comparison table column in place when the invoices load", async ({ page }) => {
    expect(await columnEdges(page, "loading")).toEqual(await columnEdges(page, "loaded"))
  })

  it("opens the label list when a short label's name is tapped, keeping the label", async ({
    page,
  }) => {
    await openSettled(page, "/canvas/lockups/label-picker")

    const name = page.getByText("Audit", { exact: true })
    const box = await name.boundingBox()
    if (box === null) {
      throw new Error("The Audit chip is not on screen.")
    }

    await page.touchscreen.tap(box.x + box.width - 2, box.y + box.height / 2)

    await expect(page.getByRole("option", { name: "Audit", selected: true })).toBeVisible()
  })

  it("keeps the chip before when a chip's left edge is tapped", async ({ page }) => {
    await openSettled(page, "/canvas/lockups/label-picker")
    const box = await page.locator("[data-slot=chip]").nth(1).boundingBox()
    if (box === null) {
      throw new Error("The second chip is not on screen.")
    }

    await page.touchscreen.tap(box.x + 2, box.y + box.height / 2)

    await expect(page.getByRole("option", { name: "Security", selected: true })).toBeVisible()
  })

  it("loads the label chips at their loaded width", async ({ page }) => {
    const widths = async (state: string, chips: string) => {
      await openSettled(page, `/canvas/lockups/label-picker?state=${state}`)
      return page
        .locator(chips)
        .evaluateAll((parts) => parts.map((part) => Math.round(part.getBoundingClientRect().width)))
    }

    const loaded = await widths("loaded", "[data-slot=chip]")
    const loading = await widths("loading", "[aria-busy=true] span > span > span:not(:last-child)")

    expect(loading).toHaveLength(loaded.length)
    for (const [index, width] of loading.entries()) {
      expect(Math.abs(width - (loaded[index] ?? 0))).toBeLessThanOrEqual(2)
    }
  })

  it("fits the comparison table, amounts included, without sideways scrolling", async ({
    page,
  }) => {
    await openSettled(page, "/canvas/lockups/comparison-table")

    const overflow = await tableOverflow(page)

    expect(overflow).toBe(0)
    const headerText = await page.getByRole("button", { name: "Customer" }).boundingBox()
    const footerText = await page.getByText("4 invoices").boundingBox()
    expect(footerText?.x).toBe(headerText?.x)
  })
})

async function openLabelPicker(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport)
  await openSettled(page, "/canvas/lockups/label-picker")
  const input = page.getByRole("combobox", { name: "Labels" })
  await input.click()
  const list = page.getByRole("listbox")
  await expect(list).toBeVisible()
  const boxes = () =>
    Promise.all([
      input.evaluate((node) => node.parentElement?.parentElement?.getBoundingClientRect().toJSON()),
      list.evaluate((node) => node.closest("[data-side]")?.getBoundingClientRect().toJSON()),
    ])
  return boxes
}

it("keeps the label list on the field's bottom left edge, at most 20rem wide, while labels are picked", async ({
  page,
}) => {
  const boxes = await openLabelPicker(page, { width: 1280, height: 900 })
  const [field, popup] = await boxes()

  expect(popup.left).toBeCloseTo(field.left, 0)
  expect(popup.top - field.bottom).toBeCloseTo(4, 0)
  expect(popup.width).toBeCloseTo(Math.min(field.width, 320), 0)

  await page.getByRole("option", { name: "Compliance" }).click()
  await page.getByRole("option", { name: "Audit" }).hover()

  const [, after] = await boxes()
  expect(after.left).toBeCloseTo(popup.left, 0)
  expect(after.width).toBeCloseTo(popup.width, 0)
})

it("keeps the label field on one row, scrolled to the caret while focused and to its first label after", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/canvas/lockups/label-picker", { waitUntil: "networkidle" })
  const input = page.getByRole("combobox", { name: "Labels" })
  const field = input.locator("xpath=ancestor::*[@role='group'][1]")
  const height = () => field.evaluate((element) => element.getBoundingClientRect().height)
  const scrolled = () => input.locator("xpath=..").evaluate((element) => element.scrollLeft)
  const resting = await height()

  await input.click()
  await page.getByRole("option", { name: "Compliance" }).click()
  await page.getByRole("option", { name: "Procurement" }).click()

  expect(await height()).toBe(resting)
  await expect.poll(scrolled).toBeGreaterThan(0)

  await page.keyboard.press("Tab")

  await expect.poll(scrolled).toBe(0)
})

it("scrolls a chip reached with the arrow keys fully into the field", async ({ page }) => {
  await fillLabelField(page, "/canvas/lockups/label-picker")

  const cut = () =>
    page.evaluate(() => {
      const chip = document.activeElement
      const field = chip?.closest("[role=toolbar]")
      if (chip === null || field === null || field === undefined) {
        throw new Error("No chip has focus.")
      }
      const inner = chip.getBoundingClientRect()
      const outer = field.getBoundingClientRect()
      return Math.max(0, outer.left - inner.left, inner.right - outer.right)
    })
  for (let step = 0; step < 6; step += 1) {
    await page.keyboard.press("ArrowLeft")
    await expect.poll(cut).toBe(0)
  }
})

async function positionsDuring(row: Locator, act: () => Promise<unknown>) {
  const sampled = row.evaluate(async (element) => {
    const positions = new Set<number>()
    for (let frame = 0; frame < 60; frame += 1) {
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)))
      positions.add(Math.round(element.scrollLeft))
    }
    return positions.size
  })
  await act()
  return sampled
}

async function fillLabelField(page: Page, path: string) {
  await page.setViewportSize({ width: 320, height: 700 })
  await openSettled(page, path)
  if (path === "/playground/components/chip") {
    await page.getByRole("tab", { name: "Input" }).click()
  }
  const input = page.getByRole("combobox", { name: "Labels" })
  const row = input.locator("xpath=..")
  await input.click()
  for (const name of ["Compliance", "Procurement", "Incident"]) {
    await page.getByRole("option", { name }).click()
  }
  await page.keyboard.press("Escape")
  const scrolled = () => row.evaluate((element) => element.scrollLeft)
  return { input, row, scrolled }
}

for (const path of ["/canvas/lockups/label-picker", "/playground/components/chip"]) {
  for (const motion of ["no-preference", "reduce"] as const) {
    it(`moves the label field on ${path} ${motion === "reduce" ? "in one jump under reduced motion" : "smoothly"}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: motion })
      const { input, row, scrolled } = await fillLabelField(page, path)
      await input.blur()
      await expect.poll(scrolled).toBe(0)

      const positions = await positionsDuring(row, () => input.focus())

      if (motion === "reduce") {
        expect(positions).toBeLessThanOrEqual(2)
      } else {
        expect(positions).toBeGreaterThan(2)
      }
    })
  }

  it(`holds the label field still on ${path} when a label is removed`, async ({ page }) => {
    const { row, scrolled } = await fillLabelField(page, path)
    await row.evaluate((element) => element.scrollTo({ left: 0, behavior: "instant" }))
    await expect.poll(scrolled).toBe(0)

    const positions = await positionsDuring(row, () =>
      page.getByRole("button", { name: "Remove Security" }).click()
    )

    expect(positions).toBe(1)
  })
}

it("scrolls smoothly when the browser has already jumped to the label input it focuses", async ({
  page,
}) => {
  await page.setViewportSize({ width: 300, height: 700 })
  await openSettled(page, "/canvas/lockups/label-picker")
  const input = page.getByRole("combobox", { name: "Labels" })

  const painted = await input.evaluate(async (field: HTMLInputElement) => {
    const row = field.parentElement
    if (row === null) {
      throw new Error("The label input has no row.")
    }
    row.scrollTo({ left: row.scrollWidth, behavior: "instant" })
    const jumped = row.scrollLeft
    field.focus({ preventScroll: true })
    const positions: Array<number> = []
    for (let frame = 0; frame < 60; frame += 1) {
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)))
      positions.push(row.scrollLeft)
    }
    return { jumped, first: positions[0], last: positions.at(-1) }
  })

  expect(painted.jumped).toBeGreaterThan(0)
  expect(painted.first).toBeLessThan(painted.jumped / 2)
  expect(painted.last).toBe(painted.jumped)
})

it("draws each narrow label field at its specimen's width", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/canvas/lockups/label-picker?view=states")

  const field = page
    .getByText("240px: the row scrolls sideways")
    .locator("xpath=..")
    .getByRole("group")
    .first()
  const sizes = {
    width: await field.evaluate((element) => element.getBoundingClientRect().width),
    scrolls: await field.getByRole("toolbar").evaluate((row) => row.scrollWidth > row.clientWidth),
  }

  expect(sizes).toEqual({ width: 240, scrolls: true })
})

it("fades only the edge of the label field that has labels past it", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await openSettled(page, "/canvas/lockups/label-picker")
  const input = page.getByRole("combobox", { name: "Labels" })
  const row = input.locator("xpath=..")
  const fades = () =>
    row.evaluate((element) => {
      const style = getComputedStyle(element)
      return ["--scroll-fade-s", "--scroll-fade-e"].map(
        (edge) => style.getPropertyValue(edge) !== "0px"
      )
    })
  await expect.poll(fades).toEqual([false, true])

  await input.click()
  for (const name of ["Compliance", "Procurement", "Incident"]) {
    await page.getByRole("option", { name }).click()
  }
  await expect.poll(fades).toEqual([true, false])

  await page.keyboard.press("Tab")
  await expect.poll(fades).toEqual([false, true])
})

it("shows every label's remove button at rest", async ({ page }) => {
  await openSettled(page, "/canvas/lockups/label-picker")

  for (const name of ["Security", "Audit", "Identity"]) {
    await expect(page.locator(`[aria-label="Remove ${name}"]`)).toBeVisible()
  }
})

it("keeps the label list and its key hint on screen when neither side of the field fits them", async ({
  page,
}) => {
  const boxes = await openLabelPicker(page, { width: 900, height: 300 })
  const [, popup] = await boxes()

  expect(popup.top).toBeGreaterThanOrEqual(0)
  expect(popup.bottom).toBeLessThanOrEqual(300)
  await expect(page.getByText(/Backspace removes the last label/).last()).toBeInViewport({
    ratio: 1,
  })
})

for (const width of [320, 390]) {
  it.describe(`on a ${width}px touch screen's API Reference`, () => {
    it.use({ viewport: { width, height: 800 }, hasTouch: true, isMobile: true })

    it("draws every prop's description on screen without sideways scrolling", async ({ page }) => {
      await openSettled(page, "/playground/components/button/code")
      const table = page.locator("#api [data-slot=table-container]").first()

      const overflow = await table.evaluate(
        (container) => container.scrollWidth - container.clientWidth
      )
      const description = await table.getByText("Set while the action runs").boundingBox()

      expect(overflow).toBe(0)
      expect((description?.x ?? 0) + (description?.width ?? width)).toBeLessThanOrEqual(width)
    })
  })
}

it("keeps a comparison table's pinned columns at its edges while it scrolls sideways", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openSettled(page, "/playground/components/table")
  await page.getByRole("tab", { name: /^Pinned columns/ }).click()
  const table = page.getByRole("tabpanel").getByRole("table")
  await expect(table).toHaveCount(1)
  const container = table.locator("xpath=..")
  const edges = async () => {
    const box = await container.boundingBox()
    const name = await table.getByRole("columnheader", { name: "Customer" }).boundingBox()
    const open = await table.getByRole("columnheader", { name: "Open" }).boundingBox()
    if (box === null || name === null || open === null) {
      throw new Error("The table or a pinned header is not on screen.")
    }
    return [name.x - box.x, box.x + box.width - (open.x + open.width)].map(Math.round)
  }

  expect(
    await container.evaluate((element) => element.scrollWidth - element.clientWidth)
  ).toBeGreaterThan(0)
  await container.evaluate((element) => element.scrollTo({ left: 150, behavior: "instant" }))

  expect(await edges()).toEqual([0, 0])
})

it("draws the three densities at 36, 44 and 52px", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/playground/components/table")
  await page.getByRole("tab", { name: /^Density/ }).click()
  const rows = page.getByRole("tabpanel").getByRole("row", { name: /Harbour Print/ })
  const heights = await Promise.all(
    [0, 1, 2].map(async (index) => (await rows.nth(index).boundingBox())?.height)
  )

  expect(heights).toEqual([36, 44, 52])
})

it("clears the selection on Esc from the select-all checkbox", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/canvas/lockups/comparison-table")
  const selectAll = page.getByRole("checkbox", { name: "Select all" })
  await selectAll.focus()
  await page.keyboard.press("Space")
  await expect(selectAll).toBeChecked()

  expect(await selectAll.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe(
    "solid"
  )
  await page.keyboard.press("Escape")
  await page.keyboard.press("Escape")

  await expect(selectAll).not.toBeChecked()
})

it("sorts a narrow table by a column it hides", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openSettled(page, "/canvas/lockups/comparison-table")
  await page.getByRole("button", { name: "Customer" }).click()
  await page.getByLabel("Sorted by").selectOption("due ascending")

  await expect(page.getByLabel("Sorted by")).toHaveValue("due ascending")
})

it("holds each pinned lockup cell beside the one before it", async ({ page }) => {
  await page.setViewportSize({ width: 690, height: 900 })
  await openSettled(page, "/canvas/lockups/comparison-table")
  const container = page.locator('[data-slot="table-container"]')
  const lefts = () =>
    page
      .getByRole("row", { name: /Bluegum Health/ })
      .first()
      .locator("th, td")
      .evaluateAll((cells) =>
        cells
          .slice(0, 3)
          .concat(cells.filter((cell) => cell.tagName === "TH"))
          .map((cell) => Math.round(cell.getBoundingClientRect().left))
      )
  const before = await lefts()
  expect(before.length).toBeGreaterThan(2)
  await container.evaluate((element) => element.scrollTo({ left: 100, behavior: "instant" }))

  expect(await lefts()).toEqual(before)
})

it("draws the playground's select-all checkbox enabled and its pins side by side", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/canvas/lockups/comparison-table?view=states")
  const row = page
    .getByRole("table", { name: /at rest/ })
    .or(page.getByRole("treegrid", { name: /at rest/ }))
  const lefts = await row
    .locator("tbody tr th, tbody tr td")
    .evaluateAll((cells) =>
      cells.slice(0, 4).map((cell) => getComputedStyle(cell).insetInlineStart)
    )

  expect(new Set(lefts).size).toBe(4)
  await expect(
    page.locator('[data-slot="table-select-all"] [role="checkbox"][data-disabled]:visible')
  ).toHaveCount(1)
})

it("draws each group's name, uncovered, in the first data column", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await openSettled(page, "/canvas/lockups/comparison-table")
  const header = await page.getByRole("columnheader", { name: "Invoice" }).boundingBox()
  const name = page.getByRole("row", { name: /Sent/ }).getByText("Sent", { exact: true })
  const box = await name.boundingBox()

  expect(
    await name.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect()
      return element.contains(document.elementFromPoint(x + width / 2, y + height / 2))
    })
  ).toBe(true)
  expect((box?.x ?? 0) - (header?.x ?? 0)).toBeLessThan(40)
})

function touchAreas(page: Page) {
  return page.locator("[data-slot=button]").evaluateAll((buttons) =>
    buttons.flatMap((button) => {
      const box = button.getBoundingClientRect()
      if (box.height !== 24) {
        return []
      }
      const after = getComputedStyle(button, "::after")
      const grown = after.content !== "none" && after.position === "absolute"
      const width = grown ? Number.parseFloat(after.width) : box.width
      const height = grown ? Number.parseFloat(after.height) : box.height
      const left = box.left + box.width / 2 - width / 2
      const top = box.top + box.height / 2 - height / 2
      return [{ width, height, left, top }]
    })
  )
}

it.describe("with small buttons on a touch screen", () => {
  it.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 844 } })

  it("gives every sm and icon-sm button a hit area of at least 44 by 44px", async ({ page }) => {
    await page.goto("/playground/components/button/guidelines", { waitUntil: "networkidle" })

    const areas = await touchAreas(page)

    expect(areas.length).toBeGreaterThan(0)
    expect(areas.filter(({ width, height }) => width < 44 || height < 44)).toEqual([])
  })

  for (const path of [
    "/playground/components/button/guidelines",
    "/playground/components/toast",
    "/playground/hooks/use-expansion",
    "/playground/hooks/use-peek",
    "/playground/hooks/use-store",
  ]) {
    it(`keeps small buttons' hit areas apart on ${path}`, async ({ page }) => {
      await page.goto(path, { waitUntil: "networkidle" })

      const areas = await touchAreas(page)
      const overlapping = areas.filter((a, index) =>
        areas
          .slice(index + 1)
          .some(
            (b) =>
              Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left) > 0.5 &&
              Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top) > 0.5
          )
      )

      expect(areas.length).toBeGreaterThan(0)
      expect(overlapping).toEqual([])
    })
  }
})

function fills(page: Page) {
  return page.locator("body").evaluate((body) => {
    const read = (variant: string) => {
      const button = [...body.querySelectorAll<HTMLElement>(`[data-slot=button]${variant}`)].find(
        (candidate) => candidate.offsetWidth > 0
      )
      if (button === undefined) {
        throw new Error(`No ${variant} button is shown.`)
      }
      const style = getComputedStyle(button)
      const canvas = document.createElement("canvas").getContext("2d")
      if (canvas === null) {
        throw new Error("No canvas to read a colour with.")
      }
      const rgba = (colour: string) => {
        canvas.clearRect(0, 0, 1, 1)
        canvas.fillStyle = colour
        canvas.fillRect(0, 0, 1, 1)
        return [...canvas.getImageData(0, 0, 1, 1).data]
      }
      return { fill: rgba(style.backgroundColor), edge: rgba(style.borderTopColor) }
    }
    return { secondary: read("[data-color=secondary]"), outline: read("[data-variant=outline]") }
  })
}

it("keeps a consumer's secondary fill under a monochrome harmony", async ({ page }) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
  await page.addStyleTag({
    content: ":root { --secondary: rgb(255, 0, 0); } * { transition: none !important; }",
  })
  await page.evaluate(() => {
    document.body.setAttribute("data-harmony", "monochrome")
  })

  const fill = await page
    .locator("[data-slot=button][data-variant=filled][data-color=secondary]:visible")
    .first()
    .evaluate((button) => getComputedStyle(button).backgroundColor)

  expect(fill).toBe("rgb(255, 0, 0)")
})

it("sets every attribute value in the tokens intro as code", async ({ page }) => {
  await page.goto("/playground/tokens", { waitUntil: "networkidle" })

  const prose = await page
    .locator("header")
    .first()
    .locator("p")
    .evaluateAll((paragraphs) =>
      paragraphs.map((paragraph) =>
        [...paragraph.childNodes]
          .filter((node) => node.nodeName !== "CODE")
          .map((node) => node.textContent)
          .join("")
      )
    )

  expect(prose.length).toBeGreaterThan(0)
  expect(prose.join(" ")).not.toContain('"')
})

for (const scheme of ["light", "dark"]) {
  it(`fills a secondary button and edges an outline one in ${scheme}`, async ({ page }) => {
    await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
    await page.evaluate((name) => {
      document.documentElement.classList.toggle("dark", name === "dark")
    }, scheme)
    await page.addStyleTag({ content: "* { transition: none !important; }" })
    const under = async (harmony: string) => {
      await page.evaluate((name) => {
        document.documentElement.setAttribute("data-harmony", name)
      }, harmony)
      return fills(page)
    }
    const spread = (colour: number[]) =>
      Math.max(...colour.slice(0, 3)) - Math.min(...colour.slice(0, 3))

    const plain = await under("monochrome")
    const next = await under("analogous-next")
    const previous = await under("analogous-previous")

    expect(plain.secondary.edge[3]).toBe(0)
    expect(plain.outline.edge[3]).toBe(255)
    expect(plain.outline.fill[3]).toBe(0)
    expect(plain.secondary.fill[3]).toBe(255)
    expect(spread(plain.secondary.fill)).toBeLessThan(12)
    expect(spread(next.secondary.fill)).toBeGreaterThan(spread(plain.secondary.fill))
    expect(spread(previous.secondary.fill)).toBeGreaterThan(spread(plain.secondary.fill))
    expect(next.secondary.fill).not.toEqual(previous.secondary.fill)
  })
}

it("grows a held button's fill to the button's outer edge", async ({ page }) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
  const button = page.locator("[data-slot=button][data-holding]").first()
  const fill = button.locator("[data-slot=hold-button-fill]")
  await button.scrollIntoViewIfNeeded()

  await expect.poll(async () => fill.boundingBox()).toEqual(await button.boundingBox())
})

it("keeps a held inline button's fill inside its box", async ({ page }) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
  const button = page.locator("[data-slot=button][data-holding]").first()
  const fill = button.locator("[data-slot=hold-button-fill]")
  await button.scrollIntoViewIfNeeded()
  await button.evaluate((element) => {
    element.setAttribute("data-variant", "inline")
    element.classList.add("border-0")
  })

  await expect.poll(async () => fill.boundingBox()).toEqual(await button.boundingBox())
})

for (const scheme of ["light", "dark"]) {
  it(`gives a vivid monochrome panel inside a harmony its own secondary fill in ${scheme}`, async ({
    page,
  }) => {
    await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
    const [alone, nested] = await page.evaluate((name) => {
      document.documentElement.classList.toggle("dark", name === "dark")
      const host = document.createElement("div")
      host.innerHTML =
        '<div data-mood="vivid"><i style="background: var(--secondary)"></i></div>' +
        '<div data-harmony="analogous-next"><div data-mood="vivid" data-harmony="monochrome"><i style="background: var(--secondary)"></i></div></div>'
      document.body.append(host)
      return [...host.querySelectorAll("i")].map(
        (swatch) => getComputedStyle(swatch).backgroundColor
      )
    }, scheme)

    expect(nested).toBe(alone)
  })
}

it("lights the surface of a bordered or filled button", async ({ page }) => {
  await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
  const read = ([variant, color]: ReadonlyArray<string>) =>
    page
      .locator(`[data-slot=button][data-variant=${variant}][data-color=${color}]:visible`)
      .first()
      .evaluate((button) => {
        const style = getComputedStyle(button)
        return {
          edged: style.boxShadow.includes("inset"),
          sheen: style.backgroundImage.startsWith("linear-gradient"),
        }
      })

  for (const look of [
    ["filled", "primary"],
    ["filled", "secondary"],
    ["hero", "primary"],
  ]) {
    expect(await read(look), look.join(" ")).toEqual({ edged: true, sheen: true })
  }
  for (const look of [
    ["outline", "neutral"],
    ["filled", "destructive"],
  ]) {
    expect(await read(look), look.join(" ")).toEqual({ edged: true, sheen: false })
  }
  for (const look of [
    ["ghost", "neutral"],
    ["ghost", "destructive"],
    ["inline", "neutral"],
  ]) {
    expect(await read(look), look.join(" ")).toEqual({ edged: false, sheen: false })
  }
  await expect(
    page.locator("[data-slot=button][data-variant=filled][data-color=secondary]:visible").first()
  ).toHaveCSS("background-origin", "border-box")
})

for (const motion of ["no-preference", "reduce"] as const) {
  it(`shades the pressed edge nearest the pointer with motion ${motion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: motion })
    await page.goto("/playground/components/button", { waitUntil: "networkidle" })
    const button = page
      .locator("[data-slot=button][data-variant=filled][data-color=primary]:visible")
      .first()
    await button.scrollIntoViewIfNeeded()
    const bounds = await button.boundingBox()
    if (bounds === null) {
      throw new Error("The primary button is not on screen.")
    }

    await page.mouse.move(bounds.x + bounds.width - 2, bounds.y + bounds.height / 2)
    await page.mouse.down()

    await expect(button).toHaveCSS("box-shadow", /-[\d.]+px 0px 3px 0px inset/)
    await expect(button).toHaveCSS("transform", "none")
    const disk = button.locator("[data-slot=press-disk]")
    if (motion === "reduce") {
      await expect(disk).toBeHidden()
    } else {
      await expect(disk).toBeVisible()
    }

    await page.mouse.up()
    await expect(button).not.toHaveCSS("box-shadow", /0px 3px 0px inset/)
  })
}

it("stays on the guidelines when a specimen link is clicked", async ({ page }) => {
  await page.goto("/playground/components/button/guidelines", { waitUntil: "networkidle" })
  const links = page.getByRole("link", { name: "View records" })
  const count = await links.count()
  expect(count).toBeGreaterThan(0)
  for (let index = 0; index < count; index++) {
    await links.nth(index).click()
    await page.waitForTimeout(300)
    await expect(page).toHaveURL(/\/button\/guidelines/)
  }
})

for (const [theme, ink] of [
  ["ember", 1],
  ["iris", 0],
] as const) {
  it(`draws a press disk that contrasts with the label under ${theme}`, async ({ page }) => {
    await page.goto("/playground/components/button", { waitUntil: "networkidle" })
    await page.evaluate((name) => {
      document.documentElement.classList.remove("dark")
      document.documentElement.dataset.theme = name
    }, theme)
    const button = page
      .locator("[data-slot=button][data-variant=filled][data-color=primary]:visible")
      .first()
    await button.hover()
    await page.mouse.down()

    await expect(button.locator("[data-slot=press-disk]")).toHaveCSS(
      "background-color",
      new RegExp(`^oklch\\(${ink} 0 `)
    )
  })
}

it("tints a button pressed with Enter under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const button = page
    .locator("[data-slot=button][data-variant=filled][data-color=secondary]:visible")
    .first()
  await button.focus()
  await page.keyboard.down("Enter")

  await expect
    .poll(() => button.evaluate((el) => getComputedStyle(el, "::before").opacity))
    .toBe("0.07")
})

it("deepens a filled destructive button's fill on hover and while it is pressed", async ({
  page,
}) => {
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const button = page
    .locator("[data-slot=button][data-variant=filled][data-color=destructive]:visible")
    .first()
  const layer = () => button.evaluate((el) => getComputedStyle(el, "::before").opacity)

  await expect.poll(layer).toBe("0")
  await button.hover()
  await expect.poll(layer).toBe("0.15")
  await page.mouse.down()
  await expect(button).toHaveAttribute("data-pressed", "")
  await expect.poll(layer).toBe("0.15")
})

for (const scheme of ["light", "dark"]) {
  it(`keeps every destructive label at 4.5:1 in the states view in ${scheme}`, async ({ page }) => {
    await page.goto("/playground/components/button/specifications", { waitUntil: "networkidle" })
    await page.evaluate((name) => {
      document.documentElement.classList.toggle("dark", name === "dark")
    }, scheme)
    await page.addStyleTag({ content: "* { transition: none !important; }" })

    const failing = await page
      .locator("[data-slot=button][data-color=destructive]:visible")
      .evaluateAll((buttons) => {
        const context = new OffscreenCanvas(1, 1).getContext("2d")
        if (context === null) {
          throw new Error("No canvas to read a colour with.")
        }
        const paint = (colour: string, alpha: number) => {
          context.globalAlpha = alpha
          context.fillStyle = colour
          context.fillRect(0, 0, 1, 1)
        }
        const luminance = () => {
          const [r = 0, g = 0, b = 0] = [...context.getImageData(0, 0, 1, 1).data]
            .slice(0, 3)
            .map((v) => v / 255)
            .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const under = (element: Element | null) => {
          const chain: string[] = []
          for (let node = element; node !== null; node = node.parentElement) {
            chain.unshift(getComputedStyle(node).backgroundColor)
          }
          paint(getComputedStyle(document.body).backgroundColor, 1)
          for (const colour of chain) {
            paint(colour, 1)
          }
        }
        return buttons
          .filter(
            (button) => !button.hasAttribute("data-disabled") || button.hasAttribute("data-loading")
          )
          .flatMap((button) => {
            const layer = getComputedStyle(button, "::before")
            const fill = button.querySelector("[data-slot=hold-button-fill]")
            const held =
              button.hasAttribute("data-holding") && fill !== null ? getComputedStyle(fill) : null
            const paintBehind = () => {
              under(button)
              paint(layer.backgroundColor, Number(layer.opacity))
              if (held !== null) {
                paint(held.backgroundColor, Number(held.opacity))
              }
            }
            paintBehind()
            const behind = luminance()
            const label = button.querySelector("[data-slot=button-content]") ?? button
            paintBehind()
            paint(getComputedStyle(label).color, 1)
            const ink = luminance()
            const ratio = (Math.max(ink, behind) + 0.05) / (Math.min(ink, behind) + 0.05)
            const state = [...button.attributes].map((attribute) => attribute.name).join(" ")
            return ratio < 4.5 ? [`${ratio.toFixed(2)} ${state}`] : []
          })
      })

    expect(failing).toEqual([])
  })
}

it("keeps the props table's Type column readable at 1280px", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/playground/components/button/code", { waitUntil: "networkidle" })
  const width = await page
    .getByRole("columnheader", { name: "Type" })
    .first()
    .evaluate((cell) => cell.getBoundingClientRect().width)

  expect(width).toBeGreaterThanOrEqual(120)
})

it("keeps a filled destructive fill deepened on hover while its tooltip is open", async ({
  page,
}) => {
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const button = page
    .locator("[data-slot=button][data-variant=filled][data-color=destructive]:visible")
    .first()
  await button.hover()
  await button.evaluate((el) => el.setAttribute("data-popup-open", ""))

  await expect
    .poll(() => button.evaluate((el) => getComputedStyle(el, "::before").opacity))
    .toBe("0.15")
})

it("stays at a section anchor when a component tab loads", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 })
  await page.goto("/playground/components/button/specifications#color", {
    waitUntil: "networkidle",
  })
  await page.waitForTimeout(500)

  await expect(page.locator("#color")).toBeInViewport()
})

it("keeps the section tabs on one row and the current one in view at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto("/playground/components/button/code", { waitUntil: "networkidle" })
  const tabs = page.getByRole("tablist", { name: "Button sections" }).getByRole("tab")

  const tops = await tabs.evaluateAll((links) =>
    links.map((link) => Math.round(link.getBoundingClientRect().top))
  )
  expect(new Set(tops).size).toBe(1)
  await expect(tabs.filter({ hasText: "Code" })).toBeInViewport({ ratio: 0.95 })
})

it("names the accessibility tab's addon example as its tag says", async ({ page }) => {
  await page.goto("/playground/components/button/accessibility", { waitUntil: "networkidle" })

  await expect(page.getByRole("button", { name: "Star 128,400 stars", exact: true })).toBeVisible()
})

it("draws a destructive selection menu item in red and a disabled one at half opacity", async ({
  page,
}) => {
  await page.goto("/canvas/lockups/comparison-table", { waitUntil: "networkidle" })
  await page.getByRole("checkbox", { name: "Select all" }).click()
  await page.getByRole("button", { name: "Show actions" }).click()
  const neutral = page.getByRole("menuitem", { name: "Record payment" })
  const destructive = page.getByRole("menuitem", { name: /^Void/ })
  const colorOf = (element: Element) => getComputedStyle(element).color

  expect(await destructive.evaluate(colorOf)).not.toBe(await neutral.evaluate(colorOf))
  await neutral.evaluate((element) => element.setAttribute("data-disabled", ""))

  await expect(neutral).toHaveCSS("opacity", "0.5")
})

for (const name of Object.keys(sectionPresence)) {
  for (const width of [1440, 390]) {
    it(`draws every ${name} content tab inside the page at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })

      for (const tab of sectionPresence[name] ?? []) {
        await page.goto(`/playground/components/${name}/${tab}`, { waitUntil: "networkidle" })
        await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible()
        const faults = await page.evaluate(() => {
          const root = document.documentElement
          const balloons = Array.from(
            document.querySelectorAll("button[data-part][tabindex='-1']"),
            (balloon) => balloon.getBoundingClientRect()
          )
          return {
            overflow: root.scrollWidth - root.clientWidth,
            clipped: Array.from(document.querySelectorAll("figure"))
              .filter((figure) => figure.scrollWidth > figure.clientWidth + 1)
              .map((figure) => figure.textContent),
            emptySwatches: Array.from(document.querySelectorAll("[data-swatch] > span")).filter(
              (swatch) => getComputedStyle(swatch).backgroundImage === "none"
            ).length,
            overlappingBalloons: balloons.filter((a, index) =>
              balloons
                .slice(index + 1)
                .some(
                  (b) =>
                    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
                )
            ).length,
          }
        })
        expect(faults, tab).toEqual({
          overflow: 0,
          clipped: [],
          emptySwatches: 0,
          overlappingBalloons: 0,
        })
      }
    })
  }
}

const unlinedAtRest = [
  {
    path: "/playground/components/avatar/accessibility",
    link: "Priya Shah",
    text: "Priya Shah",
    within: "main",
  },
  {
    path: "/playground/components/entity/guidelines",
    link: "Priya Shah",
    text: "Priya Shah",
    within: "main",
  },
  {
    path: "/playground/components/entity/accessibility",
    link: "Security team 6 members",
    text: "Security team",
    within: "main",
  },
  {
    path: "/playground/lockups/people-panel",
    link: "Jonas Lindqvist",
    text: "Jonas Lindqvist",
    within: "#examples",
  },
  {
    path: "/playground/components/preview-card/specifications",
    link: "Open",
    text: "Open",
    within: "main",
  },
] as const

for (const { path, link, text, within } of unlinedAtRest) {
  it(`draws the line under the ${link} link only on hover, on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(path, { waitUntil: "networkidle" })
    const anchor = page.locator(within).getByRole("link", { name: link, exact: true }).first()
    const lined = anchor.getByText(text, { exact: true })
    const line = () =>
      lined.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          decoration: style.textDecorationLine,
          width: style.borderBottomWidth,
          drawn: style.borderBottomColor === style.color,
        }
      })

    await expect.poll(line).toEqual({ decoration: "none", width: "1px", drawn: false })
    await anchor.hover()
    await expect.poll(line).toEqual({ decoration: "none", width: "1px", drawn: true })
  })
}

it("opens a profile card with generated art from a name in a sentence", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/canvas/lockups/details-panel?state=no-permission", { waitUntil: "networkidle" })

  await page.getByRole("button", { name: "Mira Okafor" }).hover()

  const popup = page.getByRole("dialog", { name: "Mira Okafor" })
  await expect(popup.getByRole("link", { name: "Mira Okafor" })).toBeVisible()
  await expect(popup.locator("img")).toHaveCount(0)
})

it("tints a chip in a sentence on hover and while its popover is open", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/canvas/lockups/details-panel?state=no-permission", { waitUntil: "networkidle" })
  const chip = page.getByRole("button", { name: "Mira Okafor", exact: true })
  const fill = () => chip.evaluate((element) => getComputedStyle(element).backgroundColor)
  const rest = await fill()

  await chip.hover()
  await expect.poll(fill).not.toBe(rest)

  const popup = page.getByRole("dialog", { name: "Mira Okafor" })
  await popup.getByRole("link", { name: "Mira Okafor" }).hover()
  await expect(popup).toBeVisible()
  await expect.poll(fill).not.toBe(rest)

  await page.keyboard.press("Escape")
  await expect(popup).toBeHidden()
  await page.mouse.move(0, 0)
  await expect.poll(fill).toBe(rest)
})

it("draws a chip's name in Ink inside a muted sentence", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/canvas/lockups/details-panel?state=no-permission", { waitUntil: "networkidle" })
  const chip = page.getByRole("button", { name: "Mira Okafor", exact: true })

  const colors = await chip.evaluate((element) => ({
    name: getComputedStyle(element).color,
    ink: getComputedStyle(document.body).color,
  }))

  expect(colors.name).toBe(colors.ink)
})

it.describe("on a 320px touch screen's Entity guidelines", () => {
  it.use({ viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true })

  it("keeps the 44px hit areas of two chips in a sentence apart", async ({ page }) => {
    await page.goto("/playground/components/entity/guidelines", { waitUntil: "networkidle" })
    const boxes = await Promise.all(
      ["Mira Okafor", "Security team"].map((name) =>
        page.getByRole("button", { name, exact: true }).boundingBox()
      )
    )
    const [first, second] = boxes
    if (!first || !second) {
      throw new Error("A chip is not visible.")
    }

    expect(second.y - first.y).toBeGreaterThanOrEqual(44)
  })
})

it("draws tabs 32px high with a 3px bar 4px from the fill, in a row and in a column", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/canvas/lockups/tabbed-page", { waitUntil: "networkidle" })
  const measure = (name: string) =>
    page.getByRole("tablist", { name, exact: true }).evaluate((list) => {
      const box = (selector: string) => {
        const element = list.querySelector(selector)
        if (element === null) {
          throw new Error(`The list has no ${selector}.`)
        }
        return element.getBoundingClientRect()
      }
      const tab = box("[data-slot=tab-item]")
      const fill = box("[data-slot=tabs-fill]")
      const bar = box("[data-slot=tabs-bar]")
      return {
        list: list.getBoundingClientRect().height,
        tab: tab.height,
        below: [bar.top - fill.bottom, bar.height],
        beside: [fill.left - bar.right, bar.width],
      }
    })

  const row = await measure("Button")
  const column = await measure("Examples")

  expect(row).toMatchObject({ list: 39, tab: 32, below: [4, 3] })
  expect(column).toMatchObject({ tab: 32, beside: [4, 3] })
})

async function cutOff(tab: Locator) {
  return await tab.evaluate((element) => {
    const row = element.closest("[role=tablist]")?.getBoundingClientRect()
    const box = element.getBoundingClientRect()
    return row === undefined ? null : Math.max(row.left - box.left, box.right - row.right)
  })
}

async function twoFrames(page: Page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  )
}

for (const motion of ["no-preference", "reduce"] as const) {
  it(`moves the open tab's fill and bar by translate alone with motion ${motion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: motion })
    await page.goto("/canvas/lockups/tabbed-page", { waitUntil: "networkidle" })
    const list = page.getByRole("tablist", { name: "Button", exact: true })
    await list.evaluate((element) => {
      element.addEventListener("transitionrun", (event) => {
        if (
          event instanceof TransitionEvent &&
          event.target instanceof HTMLElement &&
          event.target.dataset.slot === "tabs-clip"
        ) {
          element.dataset.moved = [
            ...new Set([...(element.dataset.moved?.split(" ") ?? []), event.propertyName]),
          ].join(" ")
        }
      })
    })

    await list.getByRole("tab", { name: "Guidelines" }).click()
    await expect(page.getByRole("tabpanel", { name: "Guidelines" })).toBeVisible()

    if (motion === "reduce") {
      await twoFrames(page)
      await expect(list).not.toHaveAttribute("data-moved")
    } else {
      await expect(list).toHaveAttribute("data-moved", "translate")
    }
  })
}

it("fades only the edge of a tab row that hides tabs", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const row = page.locator("[data-slot=tab-group]").first()
  const fades = () =>
    row.evaluate((element) =>
      ["::before", "::after"].map((edge) => Number(getComputedStyle(element, edge).opacity))
    )

  await row.evaluate((element) => element.scrollTo({ left: 0 }))
  await expect.poll(fades).toEqual([0, 1])
  await row.evaluate((element) => element.scrollTo({ left: element.scrollWidth }))
  await expect.poll(fades).toEqual([1, 0])
})

it("opens a tab when the pointer is released on it, and none when released off it", async ({
  page,
}) => {
  await page.goto("/canvas/lockups/tabbed-page", { waitUntil: "networkidle" })
  const overview = page.getByRole("tab", { name: "Overview" })
  const guidelines = page.getByRole("tab", { name: "Guidelines" })

  await guidelines.hover()
  await page.mouse.down()
  await expect(overview).toHaveAttribute("aria-selected", "true")
  await page.mouse.move(5, 500)
  await page.mouse.up()
  await expect(overview).toHaveAttribute("aria-selected", "true")

  await guidelines.hover()
  await page.mouse.down()
  await page.mouse.up()
  await expect(guidelines).toHaveAttribute("aria-selected", "true")
})

it("draws every balloon of the tabs anatomy above what surrounds it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/playground/components/tabs/specifications", { waitUntil: "networkidle" })
  const balloons = page.locator("[data-part][id*=balloon]")
  await expect(balloons).toHaveCount(3)
  for (const balloon of await balloons.all()) {
    await balloon.click({ trial: true })
  }
})

it("moves no part of a tabbed page when its content loads", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  const boxes = async (state: string) => {
    await page.goto(`/canvas/lockups/tabbed-page?state=${state}`, { waitUntil: "networkidle" })
    return await page
      .locator("[data-slot=tab-item], [data-slot=tab-content]")
      .evaluateAll((parts) =>
        parts.map((part) => {
          const { x, y, width, height } = part.getBoundingClientRect()
          return [x, y, width, height].map(Math.round)
        })
      )
  }

  const loading = await boxes("loading")
  const loaded = await boxes("loaded")

  expect(loading).toEqual(loaded)
})

it("shows the whole open tab after Retry adds its count at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto("/canvas/lockups/tabbed-page?state=partial", { waitUntil: "networkidle" })
  await page.getByRole("link", { name: "Retry" }).click()
  const tab = page.getByRole("tab", { name: /^Changelog 4/, selected: true })
  await expect(tab).toBeVisible()

  await expect.poll(() => cutOff(tab)).toBeLessThanOrEqual(1)
  await expect(page.getByRole("tabpanel", { name: /^Changelog/ })).toBeFocused()
})

it("shows the last example's open tab in a row when the browser has no scroll-initial-target", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.route("**/*.css", async (route) => {
    const response = await route.fetch()
    const css = (await response.text()).replaceAll("scroll-initial-target:nearest", "")
    await route.fulfill({ response, body: css })
  })
  await page.goto("/playground/components/button?example=button-link", { waitUntil: "networkidle" })

  const tab = page.getByRole("tab", { name: "Link", exact: true, selected: true })
  await expect(tab).toBeVisible()
  await expect(tab).toHaveCSS("scroll-initial-target", "none")
  await expect.poll(() => cutOff(tab)).toBeLessThanOrEqual(1)
})

it("draws the fill beside every tab of a vertical list taller than its space", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 300 })
  await page.goto("/playground/components/table", { waitUntil: "networkidle" })
  const last = page.getByRole("tablist", { name: "Examples" }).getByRole("tab").last()

  await last.click()

  const below = await last.evaluate((tab) => {
    const fill = tab.parentElement?.querySelector("[data-slot=tabs-fill]")
    return tab.getBoundingClientRect().bottom - (fill?.getBoundingClientRect().bottom ?? 0)
  })
  expect(below).toBeLessThanOrEqual(1)
})

it("fades the left edge, where tabs are hidden, in a right-to-left page", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto("/canvas/lockups/tabbed-page", { waitUntil: "networkidle" })
  await page.evaluate(() => {
    document.documentElement.dir = "rtl"
  })
  const list = page.getByRole("tablist").first()
  const fades = () =>
    list.evaluate((row) =>
      ["::before", "::after"].map((edge) => {
        const { opacity, left, backgroundImage } = getComputedStyle(row, edge)
        return [Number(opacity), left, backgroundImage.includes("to left") ? "left" : "right"]
      })
    )

  await expect.poll(fades).toEqual([
    [0, "auto", "left"],
    [1, "0px", "right"],
  ])
})

it("brings the open tab into view when Back opens it at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto("/playground/components/button/changelog", { waitUntil: "networkidle" })
  const tabs = page.getByRole("tablist", { name: "Button sections" })
  await tabs.evaluate((row) => row.scrollTo({ left: 0 }))
  await tabs.getByRole("tab", { name: "Overview" }).click()
  await expect(tabs.getByRole("tab", { name: "Overview", selected: true })).toBeVisible()

  await page.goBack()

  const open = tabs.getByRole("tab", { name: "Changelog", selected: true })
  await expect(open).toBeVisible()
  await expect.poll(() => cutOff(open)).toBeLessThanOrEqual(1)
})

it("centres the icon of an icon-only tab in a column", async ({ page }) => {
  await page.goto("/playground/components/tabs", { waitUntil: "networkidle" })
  const tab = page.getByRole("tab", { name: "Settings" })
  const offset = () =>
    tab.evaluate((element) => {
      const box = element.getBoundingClientRect()
      const icon = element.querySelector("svg")?.getBoundingClientRect() ?? new DOMRect()
      return Math.abs(box.left + box.width / 2 - (icon.left + icon.width / 2))
    })
  await tab.evaluate((element) => {
    element.closest("[data-slot=tab-group]")?.setAttribute("data-orientation", "vertical")
  })

  expect(await offset()).toBeLessThanOrEqual(0.5)
})

it("draws a disabled tab in the system's disabled color in forced colors", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" })
  await page.goto("/canvas/lockups/tabbed-page?view=states", { waitUntil: "networkidle" })

  const colors = await page
    .locator("[data-slot=tab-item][data-disabled]")
    .first()
    .evaluate((tab) => {
      const sample = document.createElement("span")
      sample.style.color = "GrayText"
      document.body.append(sample)
      return [getComputedStyle(tab).color, getComputedStyle(sample).color]
    })

  expect(colors[0]).toBe(colors[1])
})

it("shows the top of a page's view below the sticky header when Tab reaches it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto("/playground/components/button/accessibility", { waitUntil: "networkidle" })
  await page.getByRole("tab", { name: "Accessibility" }).focus()

  await page.keyboard.press("Tab")

  const view = page.getByRole("tabpanel", { name: "Accessibility" })
  await expect(view).toBeFocused()
  const isTopUncovered = await view.evaluate((element) => {
    const box = element.getBoundingClientRect()
    return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + 1))
  })
  expect(isTopUncovered).toBe(true)
})

it("keeps the open tab in the query string by click, arrow key and reload", async ({ page }) => {
  const problems: string[] = []
  page.on("console", (message) => {
    if (message.type() === "error") {
      problems.push(message.text())
    }
  })
  await page.goto("/playground/components/tabs?example=tabs-links", { waitUntil: "networkidle" })
  const tabs = page.getByRole("tablist", { name: "Invoice INV-204" })
  const open = tabs.getByRole("tab", { selected: true })

  await tabs.getByRole("tab", { name: "Payments" }).click()
  await expect(page).toHaveURL(/example=tabs-links.*view=payments/)
  await expect(open).toHaveText("Payments")

  await page.keyboard.press("ArrowRight")
  await expect(page).toHaveURL(/view=history/)
  await expect(open).toHaveText("History")
  await expect(open).toBeFocused()

  await page.reload({ waitUntil: "networkidle" })
  await expect(open).toHaveText("History")
  await expect(page.getByText("Approved by Ada Osei")).toBeVisible()
  expect(problems).toEqual([])
})

it("opens a linked tab in a new browser tab and keeps the open one", async ({ page, context }) => {
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const tabs = page.getByRole("tablist", { name: "Button sections" })

  const [opened] = await Promise.all([
    context.waitForEvent("page"),
    tabs.getByRole("tab", { name: "Code" }).click({ modifiers: ["ControlOrMeta"] }),
  ])

  await expect(opened).toHaveURL(/\/button\/code$/)
  await expect(page).toHaveURL(/\/button$/)
  await expect(tabs.getByRole("tab", { selected: true })).toHaveText("Overview")
})

it("leaves no press disk on a tab pressed while it is open", async ({ page }) => {
  await page.goto("/canvas/lockups/tabbed-page", { waitUntil: "networkidle" })
  const overview = page.getByRole("tab", { name: "Overview" })

  await overview.click()
  await page.getByRole("tab", { name: "Guidelines" }).click()

  await expect(overview.locator("[data-slot=press-disk]")).toHaveCount(0)
})

it("keeps a disabled tab's focus ring at full strength", async ({ page }) => {
  await page.goto("/canvas/lockups/tabbed-page?view=states", { waitUntil: "networkidle" })
  const disabled = page.locator("[data-slot=tab-item][data-disabled]").first()

  await disabled.focus()

  await expect(disabled).toHaveCSS("opacity", "1")
  await expect(disabled).toHaveCSS("outline-width", "2px")
})

it("draws the open tabs' fill in place on load at 390px, without sliding", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    addEventListener(
      "transitionrun",
      (event) => {
        if (event.target instanceof HTMLElement && event.target.dataset.slot === "tabs-clip") {
          document.documentElement.dataset.slid = ""
        }
      },
      true
    )
  })
  await page.goto("/playground/components/button", { waitUntil: "networkidle" })
  const row = page.getByRole("tablist", { name: "Button sections" })

  await expect(row.locator("[data-slot=tabs-indicator]")).toBeVisible()
  await expect(page.getByRole("tablist").first()).toHaveAttribute("data-orientation", "horizontal")
  await twoFrames(page)

  await expect(page.locator("html")).not.toHaveAttribute("data-slid")
})

for (const [path, open] of [
  ["/playground/components/button?example=button-link", "Link"],
  ["/canvas/lockups/tabbed-page?state=partial", "Changelog"],
] as const) {
  it(`draws the tab open on arrival in view at 360px, on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto(path, { waitUntil: "networkidle" })

    const tab = page.getByRole("tab", { name: open, exact: true, selected: true })
    await expect(tab).toBeVisible()

    expect(await cutOff(tab)).toBeLessThanOrEqual(1)
  })
}

it.describe("an inline item on a coarse pointer", () => {
  it.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  it("keeps a link or button at least 44px high", async ({ page }) => {
    await page.goto("/playground/components/inline-item", { waitUntil: "networkidle" })
    const link = page.getByRole("link", { name: /Data retention policy/ }).first()

    expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  })
})

it("lets a class replace a sized inline item's alignment", async ({ page }) => {
  await page.goto("/playground/components/inline-item", { waitUntil: "networkidle" })
  const link = page.getByRole("link", { name: /Data retention policy/ }).first()
  await link.evaluate((element) => element.classList.add("justify-center"))

  await expect(link).toHaveCSS("justify-content", "center")
})

it("sizes only a sized inline item's own media", async ({ page }) => {
  await page.goto("/playground/components/inline-item", { waitUntil: "networkidle" })
  const link = page.getByRole("link", { name: /Data retention policy/ }).first()
  const width = await link.evaluate((element) => {
    const nested = document.createElement("span")
    const media = document.createElement("span")
    media.dataset.slot = "inline-item-media"
    media.className = "flex size-2.5"
    nested.append(media)
    element.append(nested)
    return media.getBoundingClientRect().width
  })

  expect(width).toBe(10)
})

it("positions the focus ring of a focusable inline item that is not sized", async ({ page }) => {
  await page.goto("/playground/components/inline-item", { waitUntil: "networkidle" })
  const link = page.getByRole("link", { name: /Data retention policy/ }).first()
  const position = await link.evaluate((element) => {
    const item = document.createElement("span")
    item.className = element.className
    item.tabIndex = 0
    element.after(item)
    return getComputedStyle(item).position
  })

  expect(position).toBe("relative")
})
