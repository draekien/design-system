import handler, { createServerEntry } from "@tanstack/react-start/server-entry"
import { siteBase } from "./markdown/links.ts"

export default createServerEntry({
  async fetch(request, opts) {
    const path = new URL(request.url).pathname.slice(siteBase.length).replace(/\/$/, "")
    if (path === "/llms.txt" || path.endsWith("/index.md")) {
      const { renderAgentFile } = await import("./markdown/index.ts")
      const file = renderAgentFile(path)
      if (file !== null) {
        return new Response(file, { headers: { "content-type": "text/plain; charset=utf-8" } })
      }
    }
    return handler.fetch(request, opts)
  },
})
