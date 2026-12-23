import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { flushSync } from "react-dom"
import { Button } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { CanvasFrame } from "./canvas-frame.tsx"
import { ColorToken } from "./color-token.tsx"
import { Segmented } from "./playground-controls.tsx"
import { playgroundSearch } from "./playground-search.ts"
import { focusRing, inlineCode, segmentItem } from "./playground-styles.ts"
import { SeedControls } from "./seed-controls.tsx"
import {
  isColorValue,
  readThemeTokens,
  setThemeToken,
  siteThemeCss,
  type ThemeMode,
  type ThemeToken,
  themeModes,
  tokensByName,
} from "./theme-css.ts"
import {
  countCustomProperties,
  isStaleResetResult,
  type PlaygroundTheme,
  resetPlaygroundTheme,
  restorePlaygroundTheme,
  savePlaygroundTheme,
  usePlaygroundTheme,
  usesDefaultTheme,
} from "./theme-store.ts"

type SaveResult =
  | { kind: "idle" }
  | { kind: "applied"; count: number }
  | { kind: "reset"; previous: PlaygroundTheme; draft: string; isRestoreBlocked: boolean }
  | { kind: "restored"; theme: string }
  | { kind: "empty" }
  | { kind: "blocked" }

const previewSearch = playgroundSearch.parse({})

function storedCss(css: string): string {
  return css.trim() === siteThemeCss ? "" : css.trim()
}

function editorCss(theme: PlaygroundTheme): string {
  return theme.css === "" ? siteThemeCss : theme.css
}

function colorTokenNames(css: string): string[] {
  const names = themeModes.flatMap(({ mode }) =>
    readThemeTokens(css, mode)
      .filter((token) => isColorValue(token.value))
      .map((token) => token.name)
  )
  return [...new Set(names)]
}

export function ThemePage(): React.ReactElement {
  const theme = usePlaygroundTheme()
  const saved = editorCss(theme)
  const [draft, setDraft] = React.useState(saved)
  const [syncedFrom, setSyncedFrom] = React.useState(saved)
  const [result, setResult] = React.useState<SaveResult>({ kind: "idle" })
  const cssId = React.useId()
  const statusId = React.useId()
  const tokensId = React.useId()
  const seedId = React.useId()
  const messageRef = React.useRef<HTMLParagraphElement>(null)

  if (saved !== syncedFrom) {
    setSyncedFrom(saved)
    setDraft(saved)
  }

  if (
    (result.kind === "reset" || result.kind === "restored") &&
    isStaleResetResult(result, theme)
  ) {
    setResult({ kind: "idle" })
  }

  const tokens: Readonly<Record<ThemeMode, ReadonlyMap<string, ThemeToken>>> = {
    light: tokensByName(draft, "light"),
    dark: tokensByName(draft, "dark"),
  }

  function save(next: PlaygroundTheme, success: SaveResult) {
    setResult(savePlaygroundTheme(next) ? success : { kind: "blocked" })
  }

  function changeToken(mode: ThemeMode, name: string, value: string) {
    const css = setThemeToken(draft, mode, name, value)
    setDraft(css)
    save({ ...theme, css: storedCss(css) }, { kind: "idle" })
  }

  function showMode(mode: ThemeMode) {
    if (theme.mode !== mode) {
      save({ ...theme, mode }, result.kind === "reset" ? result : { kind: "idle" })
    }
  }

  function handleReset() {
    setDraft(siteThemeCss)
    setResult(
      resetPlaygroundTheme(theme.mode)
        ? { kind: "reset", previous: theme, draft, isRestoreBlocked: false }
        : { kind: "blocked" }
    )
  }

  function handleUndoReset(reset: Extract<SaveResult, { kind: "reset" }>) {
    const restored = restorePlaygroundTheme(reset.previous, theme.mode)
    if (restored === null) {
      setResult({ ...reset, isRestoreBlocked: true })
      return
    }
    flushSync(() => {
      setSyncedFrom(editorCss(reset.previous))
      setDraft(reset.draft)
      setResult({ kind: "restored", theme: restored })
    })
    messageRef.current?.focus()
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const count = countCustomProperties(draft)
    if (count === 0) {
      setResult({ kind: "empty" })
      return
    }
    save({ ...theme, css: storedCss(draft) }, { kind: "applied", count })
  }

  return (
    <div className="mx-auto grid max-w-[100rem] grid-cols-[minmax(0,1fr)] gap-8 px-5 py-8 sm:px-8 lg:py-10 2xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] 2xl:gap-x-10">
      <div className="max-w-2xl">
        <h1 className="font-semibold text-3xl tracking-[-0.03em] [font-stretch:108%]">Theme</h1>
        <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
          Pick a seed colour, a mood and a hover tint, pick a colour for any token, or paste the CSS
          variables from your app's{" "}
          <code className={cn(inlineCode, "text-foreground")}>globals.css</code>, to see every
          component in your theme. This whole site uses it until you reset it. It is stored in this
          browser.
        </p>

        <section aria-labelledby={seedId} className="mt-7 flex flex-col gap-2">
          <h2 id={seedId} className="font-medium text-sm">
            Theme from a seed
          </h2>
          <SeedControls
            accent={theme.accent}
            mood={theme.mood}
            onAccentChange={(accent) => save({ ...theme, accent }, { kind: "idle" })}
            onMoodChange={(mood) => save({ ...theme, mood }, { kind: "idle" })}
            harmony={theme.harmony}
            onHarmonyChange={(harmony) => save({ ...theme, harmony }, { kind: "idle" })}
          />
        </section>

        <section aria-labelledby={tokensId} className="mt-7 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h2 id={tokensId} className="font-medium text-sm">
              Colour tokens
            </h2>
            <span className="text-muted-foreground text-xs">
              {usesDefaultTheme(theme) ? "Using the default theme" : "Using your theme"}
            </span>
          </div>
          <p className="text-pretty text-muted-foreground text-xs">
            Values are the default theme's. A value you change replaces the one the seed, mood and
            hover tint derive.
          </p>
          <table className="w-full table-fixed border-separate border-spacing-0 rounded-xl border bg-card">
            <thead>
              <tr className="text-left text-muted-foreground text-xs">
                <th scope="col" className="w-[34%] border-b px-3 py-2 font-medium">
                  Token
                </th>
                {themeModes.map(({ mode, label }) => (
                  <th key={mode} scope="col" className="border-b px-3 py-2 font-medium">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {colorTokenNames(draft).map((name) => (
                <tr key={name}>
                  <th
                    scope="row"
                    className="truncate px-3 py-0.5 text-left font-mono font-normal text-xs"
                  >
                    {name.slice(2)}
                  </th>
                  {themeModes.map(({ mode, label }) => {
                    const token = tokens[mode].get(name)
                    return (
                      <td key={mode} className="px-1.5 py-0.5">
                        {token === undefined || !isColorValue(token.value) ? (
                          <span className="px-1.5 text-muted-foreground text-xs">Not set</span>
                        ) : (
                          <ColorToken
                            name={name}
                            value={token.value}
                            label={label}
                            onOpen={() => showMode(mode)}
                            onValueChange={(value) => changeToken(mode, name, value)}
                          />
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <form
          onSubmit={handleSubmit}
          aria-describedby={statusId}
          className="mt-8 flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={cssId} className="font-medium text-sm">
                CSS variables
              </label>
              <span className="text-muted-foreground text-xs">
                {draft === saved ? "Applied" : "Not applied yet"}
              </span>
            </div>
            <textarea
              id={cssId}
              name="css"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value)
                if (result.kind === "reset") {
                  setResult({ kind: "idle" })
                }
              }}
              spellCheck={false}
              aria-invalid={result.kind === "empty" ? true : undefined}
              className={cn(
                "h-80 w-full resize-y rounded-xl border bg-card p-4 font-mono text-[0.8125rem] leading-relaxed aria-invalid:border-destructive",
                focusRing
              )}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={draft === saved} focusableWhenDisabled>
              Apply theme
            </Button>
            <Button
              variant="outline"
              focusableWhenDisabled
              onClick={handleReset}
              disabled={usesDefaultTheme(theme) && draft === siteThemeCss}
            >
              Reset theme
            </Button>
            <Segmented label="Mode" className="ml-auto">
              {themeModes.map(({ mode, label }) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={theme.mode === mode}
                  onClick={() => showMode(mode)}
                  className={segmentItem}
                >
                  <HugeiconsIcon
                    icon={mode === "light" ? Sun03Icon : Moon02Icon}
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {label}
                </button>
              ))}
            </Segmented>
          </div>

          <div className="flex min-h-hit-min flex-wrap items-center gap-x-3 text-sm">
            <p
              ref={messageRef}
              id={statusId}
              role="status"
              tabIndex={-1}
              className={cn("rounded-sm text-pretty", focusRing)}
            >
              <SaveMessage result={result} />
            </p>
            {result.kind === "reset" ? (
              <Button variant="inline" onClick={() => handleUndoReset(result)}>
                Undo
              </Button>
            ) : null}
          </div>
        </form>
      </div>

      <section
        aria-label="Preview"
        className="flex min-w-0 flex-col gap-2 2xl:sticky 2xl:top-6 2xl:self-start"
      >
        <h2 className="font-medium text-muted-foreground text-xs">Preview · List</h2>
        <div className="flex h-[30rem] overflow-hidden rounded-xl border bg-muted/50 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-3">
          <CanvasFrame
            to="/canvas/lockups/record-list"
            view="lockup"
            title="List preview"
            search={previewSearch}
            className="h-full w-full rounded-lg border"
          />
        </div>
      </section>
    </div>
  )
}

function SaveMessage({ result }: { result: SaveResult }) {
  switch (result.kind) {
    case "idle":
      return null
    case "applied":
      return <span>Applied {result.count} variables to this site.</span>
    case "reset":
      return result.isRestoreBlocked ? (
        <span className="text-destructive">Not restored: this browser blocks storage.</span>
      ) : (
        <span>Theme reset, {result.previous.mode} mode kept.</span>
      )
    case "restored":
      return <span>Theme restored.</span>
    case "empty":
      return (
        <span className="text-destructive">
          No CSS variables found. Paste the <code className="font-mono">:root</code> and{" "}
          <code className="font-mono">.dark</code> blocks from your globals.css, for example{" "}
          <code className="font-mono">--primary: oklch(0.6 0.2 40);</code>
        </span>
      )
    case "blocked":
      return (
        <span className="text-destructive">
          This browser blocked local storage, so the theme was not saved. Allow site data for this
          site, then apply again.
        </span>
      )
  }
}
