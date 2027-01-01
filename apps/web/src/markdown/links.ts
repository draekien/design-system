import { type RegistryItem, requireRegistryItem } from "../playground/registry-items.ts"

// biome-ignore lint/suspicious/noUndeclaredEnvVars: Vite defines BASE_URL from `base`
export const siteBase = import.meta.env.BASE_URL.replace(/\/$/, "")

export function markdownHref(page: string): string {
  return `${siteBase}${page}/index.md`
}

const itemFolder: Readonly<Partial<Record<RegistryItem["type"], string>>> = {
  "registry:ui": "components",
  "registry:hook": "hooks",
  "registry:lib": "lib",
}

export function itemHref(name: string, { changes = false } = {}): string {
  const folder = itemFolder[requireRegistryItem(name).type]
  if (folder === undefined) {
    return markdownHref("/playground/tokens")
  }
  const section = changes && folder === "components" ? "/changelog" : ""
  return markdownHref(`/playground/${folder}/${name}${section}`)
}
