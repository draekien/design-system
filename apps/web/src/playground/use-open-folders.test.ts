import { act, renderHook } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { type Located, locate, navTree } from "./nav-tree.ts"
import { useOpenFolders } from "./use-open-folders.ts"

function at(path: string): Located | null {
  return locate(navTree, (file) => file.path === path)
}

describe("useOpenFolders", () => {
  it("opens every folder on the way to the active file and no other", () => {
    const { result } = renderHook(() => useOpenFolders(at("registry/lib/cn.ts")))

    expect(result.current.isOpen("registry")).toBe(true)
    expect(result.current.isOpen("registry/lib")).toBe(true)
    expect(result.current.isOpen("registry/components")).toBe(false)
    expect(result.current.isOpen("lockups")).toBe(false)
  })

  it("keeps a folder the user closed closed until navigation lands inside it", () => {
    const { result, rerender } = renderHook(useOpenFolders, {
      initialProps: at("registry/lib/cn.ts"),
    })

    act(() => result.current.setOpen("registry/lib", false))
    rerender(at("registry/lib/cn.ts"))
    expect(result.current.isOpen("registry/lib")).toBe(false)

    rerender(at("foundations/theme"))
    expect(result.current.isOpen("registry/lib")).toBe(false)

    rerender(at("registry/lib/generated-art.ts"))
    expect(result.current.isOpen("registry/lib")).toBe(true)
  })

  it("keeps folders the user opened open after navigating elsewhere", () => {
    const { result, rerender } = renderHook(useOpenFolders, {
      initialProps: at("foundations/theme"),
    })

    act(() => result.current.setOpen("lockups", true))
    rerender(at("registry/components/list.tsx"))

    expect(result.current.isOpen("lockups")).toBe(true)
    expect(result.current.isOpen("registry/components")).toBe(true)
  })

  it("opens nothing on a page the tree does not list", () => {
    const { result } = renderHook(() => useOpenFolders(null))

    expect(result.current.isOpen("registry")).toBe(false)
  })
})
