import { Collapsible } from "@base-ui/react/collapsible"
import { Drawer } from "@base-ui/react/drawer"
import { ArrowRight01Icon, SidebarLeftIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link, useMatchRoute } from "@tanstack/react-router"
import * as React from "react"
import { Button } from "@/components/button.tsx"
import { createKeyDownHandler } from "@/hooks/use-key-bindings.ts"
import { rovingFocusKeys } from "@/hooks/use-roving-focus.ts"
import { cn } from "@/lib/cn.ts"
import { Mark } from "../mark.tsx"
import { siteName } from "../site.ts"
import {
  type Located,
  locate,
  type NavFile,
  type NavFolder,
  type NavNode,
  navTree,
} from "./nav-tree.ts"
import { focusRing } from "./playground-styles.ts"
import { SiteThemeStatus } from "./site-theme.tsx"
import { type OpenFolders, useOpenFolders } from "./use-open-folders.ts"

const row = cn(
  "flex min-h-8 w-full items-center gap-1.5 rounded-md px-2 text-start font-mono font-normal text-label transition-colors hover:bg-state-hover pointer-coarse:min-h-hit-coarse",
  focusRing
)

const rowSelector = "a, button"

function isBrowserShortcut(event: React.KeyboardEvent): boolean {
  return event.altKey || event.ctrlKey || event.metaKey
}

function focusParentFolder(from: HTMLElement): void {
  const trigger = from.closest("ul")?.parentElement?.previousElementSibling
  if (trigger instanceof HTMLElement && trigger.hasAttribute("aria-expanded")) {
    trigger.focus()
  }
}

function revealOnMount(node: HTMLAnchorElement | null): void {
  node?.scrollIntoView({ block: "nearest" })
}

function Leaf({ file, active }: { file: NavFile; active: boolean }): React.ReactElement {
  const dot = file.name.includes(".") ? file.name.lastIndexOf(".") : file.name.length
  return (
    <Link
      {...file.link}
      activeOptions={{ exact: file.exact }}
      ref={active ? revealOnMount : undefined}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" && !isBrowserShortcut(event)) {
          event.preventDefault()
          focusParentFolder(event.currentTarget)
        }
      }}
      className={cn(
        row,
        "ps-7 text-muted-foreground hover:text-foreground data-[status=active]:bg-state-active data-[status=active]:font-medium data-[status=active]:text-foreground"
      )}
    >
      <span className="truncate">
        {file.name.slice(0, dot)}
        <span className="font-normal text-muted-foreground">{file.name.slice(dot)}</span>
      </span>
    </Link>
  )
}

function focusRow(
  event: React.KeyboardEvent<HTMLElement>,
  pick: (current: number, count: number) => number
): void {
  const rows = [...event.currentTarget.querySelectorAll<HTMLElement>(rowSelector)]
  const current = event.target instanceof HTMLElement ? rows.indexOf(event.target) : -1
  rows[pick(current, rows.length)]?.focus()
}

const onTreeKeyDown = createKeyDownHandler([
  { keys: rovingFocusKeys.next, run: (event) => focusRow(event, (current) => current + 1) },
  { keys: rovingFocusKeys.previous, run: (event) => focusRow(event, (current) => current - 1) },
  { keys: rovingFocusKeys.first, run: (event) => focusRow(event, () => 0) },
  { keys: rovingFocusKeys.last, run: (event) => focusRow(event, (_, count) => count - 1) },
])

function onFolderKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  open: boolean,
  setOpen: (open: boolean) => void
): void {
  if (isBrowserShortcut(event)) {
    return
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault()
    if (open) {
      setOpen(false)
    } else {
      focusParentFolder(event.currentTarget)
    }
  } else if (event.key === "ArrowRight") {
    event.preventDefault()
    if (open) {
      event.currentTarget.nextElementSibling?.querySelector<HTMLElement>(rowSelector)?.focus()
    } else {
      setOpen(true)
    }
  }
}

function FolderRow({
  folder,
  located,
  folders,
}: {
  folder: NavFolder
  located: Located | null
  folders: OpenFolders
}): React.ReactElement {
  const open = folders.isOpen(folder.path)
  const setOpen = (next: boolean) => folders.setOpen(folder.path, next)
  const holdsCurrent = located?.folderPaths.has(folder.path) === true
  const hidesCurrent = holdsCurrent && !open
  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger
        className={cn(
          row,
          "group hover:text-foreground",
          holdsCurrent ? "text-foreground" : "text-muted-foreground",
          hidesCurrent && "font-semibold"
        )}
        onKeyDown={(event) => onFolderKeyDown(event, open, setOpen)}
      >
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          strokeWidth={1.75}
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground group-data-panel-open:rotate-90 motion-safe:transition-transform"
        />
        {folder.name}/
        {hidesCurrent ? <span className="sr-only">, contains current page</span> : null}
      </Collapsible.Trigger>
      <Collapsible.Panel className="ps-5">
        <NavList nodes={folder.children} located={located} folders={folders} />
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

function NavList({
  nodes,
  located,
  folders,
}: {
  nodes: ReadonlyArray<NavNode>
  located: Located | null
  folders: OpenFolders
}): React.ReactElement {
  return (
    <ul className="flex flex-col">
      {nodes.map((node) => (
        <li key={node.path}>
          {node.kind === "file" ? (
            <Leaf file={node} active={node.path === located?.file.path} />
          ) : (
            <FolderRow folder={node} located={located} folders={folders} />
          )}
        </li>
      ))}
    </ul>
  )
}

function NavTree({
  located,
  folders,
}: {
  located: Located | null
  folders: OpenFolders
}): React.ReactElement {
  const focusedByKeyboard = React.useRef<boolean>(false)
  return (
    <nav
      aria-label="Playground"
      onFocus={(event) => {
        focusedByKeyboard.current = event.target.matches(":focus-visible")
      }}
      onPointerDown={() => {
        focusedByKeyboard.current = false
      }}
      onKeyDown={(event) => {
        if (focusedByKeyboard.current) {
          onTreeKeyDown(event)
        }
      }}
    >
      <NavList nodes={navTree} located={located} folders={folders} />
    </nav>
  )
}

function Wordmark(): React.ReactElement {
  return (
    <Link
      to="/"
      className={cn(
        "-m-1.5 flex items-center justify-center gap-2.5 rounded-md p-1.5 pointer-coarse:min-h-hit-coarse pointer-coarse:min-w-hit-coarse",
        focusRing
      )}
    >
      <Mark className="h-3.5 w-auto text-primary" />
      <span className="font-medium text-sm tracking-tight max-lg:sr-only" translate="no">
        <span aria-hidden="true" className="text-muted-foreground">
          {"{{"}
        </span>
        {siteName}
        <span aria-hidden="true" className="text-muted-foreground">
          {"}}"}
        </span>
      </span>
    </Link>
  )
}

const largeQuery = "(min-width: 64rem)"

/** The playground sidebar: a file tree in a sticky aside from the lg breakpoint, and below it a button showing the current page's path that opens the tree in a drawer. */
export function PlaygroundNav(): React.ReactElement {
  const matchRoute = useMatchRoute()
  const located = locate(
    navTree,
    (file) => matchRoute({ ...file.link, fuzzy: !file.exact }) !== false
  )
  const folders = useOpenFolders(located)
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  React.useEffect(() => {
    if (!drawerOpen) {
      return
    }
    const query = window.matchMedia(largeQuery)
    const closeWhenLarge = () => {
      if (query.matches) {
        setDrawerOpen(false)
      }
    }
    query.addEventListener("change", closeWhenLarge)
    return () => query.removeEventListener("change", closeWhenLarge)
  }, [drawerOpen])

  return (
    <>
      <aside className="sticky top-0 flex h-svh flex-col border-r max-lg:hidden">
        <div className="flex h-14 shrink-0 items-center px-5">
          <Wordmark />
        </div>
        <SiteThemeStatus className="px-5 pt-1 pb-2" />
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pt-2 pb-6">
          <NavTree located={located} folders={folders} />
        </div>
      </aside>
      <div className="sticky top-0 z-raised flex items-center gap-3 border-b bg-background px-4 py-1.5 lg:hidden">
        <Wordmark />
        <Drawer.Root open={drawerOpen} onOpenChange={setDrawerOpen} swipeDirection="left">
          <Drawer.Trigger
            className={cn(
              "flex min-h-hit-coarse min-w-0 flex-1 items-center gap-2 rounded-md border bg-card px-3 font-mono text-label text-muted-foreground transition-colors hover:bg-state-hover",
              focusRing
            )}
          >
            <HugeiconsIcon
              icon={SidebarLeftIcon}
              strokeWidth={1.75}
              aria-hidden="true"
              className="size-4 shrink-0"
            />
            <span className="truncate text-foreground">
              <span className="sr-only">Open navigation, current page </span>
              {located?.file.path ?? "Pages"}
            </span>
          </Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop className="fixed inset-0 z-popover bg-foreground/20 transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
            <Drawer.Viewport className="fixed inset-0 z-popover">
              <Drawer.Popup
                onClick={(event) => {
                  if (event.target instanceof Element && event.target.closest("a") !== null) {
                    setDrawerOpen(false)
                  }
                }}
                className="h-full w-72 translate-x-(--drawer-swipe-movement-x) overflow-y-auto border-r bg-background px-3 py-4 shadow-popover outline-hidden transition-transform duration-200 ease-out data-ending-style:-translate-x-full data-starting-style:-translate-x-full data-swiping:transition-none"
              >
                <Drawer.Content className="flex flex-col gap-2">
                  <div className="flex items-center justify-between ps-2">
                    <Drawer.Title className="text-title">Playground</Drawer.Title>
                    <Drawer.Close render={<Button variant="ghost" />}>Close</Drawer.Close>
                  </div>
                  <SiteThemeStatus className="px-2" />
                  <NavTree located={located} folders={folders} />
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </>
  )
}
