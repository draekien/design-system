async (page) => {
  const url = "http://localhost:3000/playground/components/button"
  const windowMs = 2000
  async function prepare() {}
  async function act() {}

  await page.goto(url)
  await page.waitForLoadState("networkidle")
  await prepare()
  const client = await page.context().newCDPSession(page)
  const events = []
  client.on("Tracing.dataCollected", (data) => events.push(...data.value))
  const done = new Promise((resolve) => client.once("Tracing.tracingComplete", resolve))
  await client.send("Tracing.start", {
    categories: "devtools.timeline,disabled-by-default-devtools.timeline",
    transferMode: "ReportEvents",
  })
  await act()
  await page.waitForTimeout(windowMs)
  await client.send("Tracing.end")
  await done
  const count = (name) => events.filter((event) => event.name === name).length
  return JSON.stringify({
    windowMs,
    Paint: count("Paint"),
    PrePaint: count("PrePaint"),
    Layout: count("Layout"),
    UpdateLayoutTree: count("UpdateLayoutTree"),
    FunctionCall: count("FunctionCall"),
  })
}
