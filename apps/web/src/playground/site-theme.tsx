import { Link, useHydrated } from "@tanstack/react-router"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import { linkHit, linkLine } from "../lockups/shared/lockup.styles.ts"
import { focusRing } from "./playground-styles.ts"
import { themeOverrideCss } from "./theme-css.ts"
import {
  applyTheme,
  isStaleResetResult,
  type PlaygroundTheme,
  resetPlaygroundTheme,
  restorePlaygroundTheme,
  themeOverrideStorageKey,
  themeOverrideStyleId,
  usePlaygroundTheme,
  usesDefaultTheme,
} from "./theme-store.ts"

function drawOverride(css: string) {
  const existing = document.getElementById(themeOverrideStyleId)
  const style = existing ?? document.head.appendChild(document.createElement("style"))
  style.id = themeOverrideStyleId
  style.textContent = css
  try {
    if (css === "") {
      window.localStorage.removeItem(themeOverrideStorageKey)
    } else {
      window.localStorage.setItem(themeOverrideStorageKey, css)
    }
  } catch {}
}

/**
 * Draws the stored playground theme on every page of the site once hydrated, and follows each
 * change to it; `themeModeScript` draws it before first paint.
 */
export function SiteTheme(): null {
  const theme = usePlaygroundTheme()
  const hydrated = useHydrated()
  const overrideCss = React.useMemo(() => themeOverrideCss(theme.css), [theme.css])
  const drawn = React.useRef<boolean>(false)

  React.useEffect(() => {
    if (hydrated) {
      drawOverride(overrideCss)
    }
  }, [hydrated, overrideCss])

  React.useEffect(() => {
    if (!hydrated) {
      return
    }
    const root = document.documentElement
    if (!drawn.current) {
      drawn.current = true
      applyTheme(root, theme)
      return
    }
    root.setAttribute("data-theme-switching", "")
    applyTheme(root, theme)
    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => root.removeAttribute("data-theme-switching"))
    })
    return () => {
      window.cancelAnimationFrame(frame)
      root.removeAttribute("data-theme-switching")
    }
  }, [hydrated, theme])

  return null
}

const statusControl = cn(
  "inline-flex min-h-6 items-center whitespace-nowrap rounded-sm hover:text-foreground pointer-coarse:min-h-hit-coarse",
  focusRing
)

const statusLink = cn("min-h-0 pointer-coarse:min-h-0", linkLine, linkHit)

type ResetResult =
  | { kind: "idle" }
  | { kind: "reset"; previous: PlaygroundTheme; isRestoreBlocked: boolean }
  | { kind: "restored"; theme: string }
  | { kind: "blocked" }

/**
 * Names the visitor's theme while it differs from the default, with a link to edit it and a reset.
 * After a reset it says so, takes focus, so the reset control vanishing does not lose focus, and
 * offers Undo. It sets `data-message` on itself while it shows a message, for a parent to lay out.
 */
export function SiteThemeStatus({ className }: { className?: string }): React.ReactElement | null {
  const theme = usePlaygroundTheme()
  const [result, setResult] = React.useState<ResetResult>({ kind: "idle" })
  const messageRef = React.useRef<HTMLParagraphElement>(null)
  const resetRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (result.kind === "reset" && !result.isRestoreBlocked) {
      messageRef.current?.focus()
    }
    if (result.kind === "restored") {
      resetRef.current?.focus()
    }
  }, [result])

  if (
    (result.kind === "reset" || result.kind === "restored") &&
    isStaleResetResult(result, theme)
  ) {
    setResult({ kind: "idle" })
  }

  const isDefault = usesDefaultTheme(theme)
  if (isDefault && result.kind !== "reset") {
    return null
  }
  const message = statusMessage(result)

  return (
    <div
      data-message={message === null ? undefined : ""}
      className={cn(
        "flex min-h-6 flex-wrap items-center gap-x-3 text-muted-foreground text-xs",
        className
      )}
    >
      <p
        ref={messageRef}
        role="status"
        tabIndex={-1}
        className={cn(
          "rounded-sm empty:-me-3",
          focusRing,
          result.kind === "blocked" && "text-destructive"
        )}
      >
        {message}
      </p>
      {isDefault && result.kind === "reset" ? (
        <>
          <button
            type="button"
            onClick={() => {
              const restored = restorePlaygroundTheme(result.previous, theme.mode)
              setResult(
                restored === null
                  ? { ...result, isRestoreBlocked: true }
                  : { kind: "restored", theme: restored }
              )
            }}
            className={cn(statusControl, statusLink)}
          >
            Undo
          </button>
          <span role="status" className="text-destructive empty:-ms-3">
            {result.isRestoreBlocked ? "Not restored: this browser blocks storage." : null}
          </span>
        </>
      ) : (
        <>
          <Link
            to="/playground/theme"
            className={cn(statusControl, statusLink, "data-[status=active]:hidden")}
          >
            Edit theme
          </Link>
          <button
            ref={resetRef}
            type="button"
            onClick={() =>
              setResult(
                resetPlaygroundTheme(theme.mode)
                  ? { kind: "reset", previous: theme, isRestoreBlocked: false }
                  : { kind: "blocked" }
              )
            }
            className={statusControl}
          >
            Reset theme
          </button>
        </>
      )}
    </div>
  )
}

function statusMessage(result: ResetResult): string | null {
  switch (result.kind) {
    case "idle":
      return null
    case "reset":
      return `Theme reset, ${result.previous.mode} mode kept.`
    case "restored":
      return "Theme restored."
    case "blocked":
      return "Not reset: this browser blocks storage."
  }
}
