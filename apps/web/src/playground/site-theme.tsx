import { Link, useHydrated } from "@tanstack/react-router"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import { focusRing } from "./playground-styles.ts"
import { themeOverrideCss } from "./theme-css.ts"
import {
  applyTheme,
  type PlaygroundTheme,
  resetPlaygroundTheme,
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

type ResetResult =
  | { kind: "idle" }
  | { kind: "reset"; mode: PlaygroundTheme["mode"] }
  | { kind: "blocked" }

/**
 * Names the visitor's theme while it differs from the default, with a link to edit it and a reset.
 * After a reset it says so and takes focus, so the reset control vanishing does not lose focus.
 */
export function SiteThemeStatus({ className }: { className?: string }): React.ReactElement | null {
  const theme = usePlaygroundTheme()
  const [result, setResult] = React.useState<ResetResult>({ kind: "idle" })
  const messageRef = React.useRef<HTMLParagraphElement>(null)

  React.useEffect(() => {
    if (result.kind === "reset") {
      messageRef.current?.focus()
    }
  }, [result])

  if (!usesDefaultTheme(theme)) {
    return (
      <p
        className={cn(
          "flex flex-wrap items-center gap-x-3 text-muted-foreground text-xs",
          className
        )}
      >
        <Link
          to="/playground/theme"
          className={cn(statusControl, "underline underline-offset-4 data-[status=active]:hidden")}
        >
          Edit theme
        </Link>
        <button
          type="button"
          onClick={() =>
            setResult(
              resetPlaygroundTheme(theme.mode)
                ? { kind: "reset", mode: theme.mode }
                : { kind: "blocked" }
            )
          }
          className={statusControl}
        >
          Reset theme
        </button>
        <span role="status" className="text-destructive">
          {result.kind === "blocked" ? "Not reset: this browser blocks storage." : null}
        </span>
      </p>
    )
  }

  if (result.kind !== "reset") {
    return null
  }

  return (
    <p
      ref={messageRef}
      role="status"
      tabIndex={-1}
      onBlur={() => {
        if (document.hasFocus()) {
          setResult({ kind: "idle" })
        }
      }}
      className={cn(
        "flex min-h-6 items-center text-muted-foreground text-xs",
        focusRing,
        className
      )}
    >
      Theme reset, {result.mode} mode kept.
    </p>
  )
}
