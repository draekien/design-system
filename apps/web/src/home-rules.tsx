import { useHydrated } from "@tanstack/react-router"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import * as React from "react"
import { ButtonLink } from "@/components/button.tsx"
import { InlineItem, InlineItemLabel } from "@/components/inline-item.tsx"
import { cn } from "@/lib/cn.ts"
import { DocsLink } from "./agent-actions.tsx"
import { ListLockup } from "./lockups/record-list/record-list.tsx"
import { groupItems, recordsDataset } from "./lockups/shared/datasets.tsx"
import { StatusDot } from "./lockups/shared/status-dot.tsx"
import { installSectionId } from "./site.ts"

const rules = [
  "Without rules, every record shows every field",
  "Lead with what drives the decision",
  "Show each status as a shape and a word",
  "Show actions when you select a row",
  "Colour only the main action in each row",
  "Hide other details until asked",
  "Preview a record without leaving the list",
] as const

const lastStep = rules.length - 1

const listStep = lastStep - 1

const pillClass = {
  "in-review": "bg-warning text-warning-foreground",
  approved: "bg-success text-success-foreground",
  draft: "bg-info text-info-foreground",
} as const

const peekedValue = sampleRecords[0] === undefined ? null : recordsDataset.value(sampleRecords[0])

const move = { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const

const shortViewport = "(max-height: 39.99rem), (max-width: 63.99rem) and (max-height: 43.99rem)"

function subscribeToHeight(onChange: () => void) {
  const query = window.matchMedia(shortViewport)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function readIsShort() {
  return window.matchMedia(shortViewport).matches
}

export function HomeRules(): React.ReactElement {
  const section = React.useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const hydrated = useHydrated()
  const isShort = React.useSyncExternalStore(subscribeToHeight, readIsShort, () => false)
  const isReduced = hydrated && prefersReduced === true
  const isStatic = isReduced || isShort
  const [step, setStep] = React.useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const shown = step ?? (isStatic ? lastStep : 0)
  const [peekValue, setPeekValue] = React.useState<string | null>(null)

  const [peekStep, setPeekStep] = React.useState<number | null>(null)

  if (peekStep !== shown) {
    setPeekStep(shown)
    setPeekValue(shown === lastStep ? peekedValue : null)
  }

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!isStatic) {
      setStep(Math.max(0, Math.min(lastStep, Math.floor(progress * rules.length))))
    }
  })

  function handleSelect(index: number) {
    setStep(index)
    setPeekValue(index === lastStep ? peekedValue : null)
    const element = section.current
    if (element === null || isStatic) {
      return
    }
    const travel = element.offsetHeight - window.innerHeight
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((index + 0.5) / rules.length) * travel })
  }

  return (
    <section ref={section} aria-label="Rules in action" className={cn(!isStatic && "h-[490svh]")}>
      <div
        className={cn(
          "mx-auto grid w-full max-w-7xl content-center items-center gap-section px-5 py-section sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-page lg:px-16",
          !isStatic && "sticky top-0 h-svh"
        )}
      >
        <div>
          <h1 className="text-balance font-semibold text-4xl leading-[1.02] tracking-[-0.035em] [font-stretch:108%] sm:text-6xl">
            <span className="whitespace-nowrap">Rule-driven</span> UI for{" "}
            <span className="whitespace-nowrap">data-dense</span> interfaces.
          </h1>
          <p className="mt-section text-pretty text-muted-foreground leading-relaxed max-lg:hidden [@media(max-height:50rem)]:hidden">
            Show what matters, when it matters. Use the styled components, the headless hooks, or
            both. Built on Base UI, installed with shadcn.
          </p>
          <div className="mt-section flex flex-wrap gap-related">
            <ButtonLink variant="hero" size="lg" href={`#${installSectionId}`}>
              Install with shadcn
            </ButtonLink>
            <DocsLink />
          </div>
          <ol className="mt-section flex flex-col">
            {rules.map((rule, index) => (
              <li
                key={rule}
                className={cn(
                  "border-b",
                  index !== shown && !isStatic && "max-lg:not-focus-within:sr-only"
                )}
              >
                <button
                  type="button"
                  aria-current={index === shown ? "step" : undefined}
                  onClick={() => handleSelect(index)}
                  className="focus-ring relative flex min-h-11 w-full items-center py-2 text-left text-muted-foreground text-sm transition-colors lg:pointer-fine:min-h-9 hover:text-foreground aria-[current=step]:text-foreground"
                >
                  {rule}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary transition-transform duration-500 ease-out motion-reduce:transition-none",
                      index === shown ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          className={cn(
            "h-[24rem] min-w-0 rounded-lg border bg-background p-3 sm:h-[26rem]",
            shown >= listStep ? "overflow-y-auto" : "overflow-hidden"
          )}
        >
          {shown >= listStep ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <ListLockup
                peekValue={peekValue}
                onPeekValueChange={setPeekValue}
                dataset={recordsDataset}
                state="loaded"
                items={sampleRecords}
              />
            </motion.div>
          ) : (
            <Unruled step={shown} isReduced={isReduced} />
          )}
        </div>
      </div>
    </section>
  )
}

function Unruled({ step, isReduced }: { step: number; isReduced: boolean }): React.ReactElement {
  const transition = isReduced ? { duration: 0 } : move
  const isCards = step === 0
  const isGrouped = step >= 2
  const ordered = groupItems(recordsDataset, sampleRecords).flatMap(({ items, ...group }) =>
    items.map((record, index) => ({ record, group, count: items.length, index }))
  )
  const entries = isCards
    ? sampleRecords.flatMap((record) => ordered.filter((entry) => entry.record === record))
    : ordered

  return (
    <ul
      aria-hidden="true"
      className={cn(isCards ? "grid grid-cols-2 gap-related" : "flex flex-col")}
    >
      {entries.map(({ record, group, count, index }) => {
        const isSelected = step >= 3 && record.id === ordered[0]?.record.id
        const showsActions = step < 3 || isSelected
        return (
          <React.Fragment key={record.id}>
            {isGrouped && index === 0 ? (
              <motion.li
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={transition}
                className="flex h-10 items-center gap-related px-3 text-sm"
              >
                <InlineItem>
                  <StatusDot fill={group.fill} />
                  <InlineItemLabel>{group.name}</InlineItemLabel>
                </InlineItem>
                <span className="text-muted-foreground text-xs">{count}</span>
              </motion.li>
            ) : null}
            <motion.li
              layout="position"
              transition={transition}
              className={cn(
                "text-sm",
                isCards
                  ? "flex flex-col items-start gap-1 overflow-hidden rounded-lg border bg-card p-3 text-xs"
                  : "flex h-11 items-center gap-related rounded-sm px-3",
                isSelected && "bg-state-active"
              )}
            >
              {isGrouped ? (
                <InlineItem>
                  <StatusDot fill={group.fill} />
                </InlineItem>
              ) : null}
              <motion.span
                layout="position"
                transition={transition}
                className="text-muted-foreground text-xs tabular-nums"
              >
                {record.id}
              </motion.span>
              <motion.span
                layout="position"
                transition={transition}
                className={cn(
                  "truncate",
                  isCards ? "max-w-full font-bold text-sm" : "min-w-0 flex-1 font-medium"
                )}
              >
                {record.title}
              </motion.span>
              {isCards ? (
                <span className="line-clamp-2 text-muted-foreground max-sm:hidden">
                  {record.summary}
                </span>
              ) : null}
              {isGrouped ? null : (
                <motion.span
                  layout="position"
                  transition={transition}
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 font-bold text-[0.625rem] uppercase",
                    pillClass[record.status]
                  )}
                >
                  {group.name}
                </motion.span>
              )}
              <motion.span
                layout="position"
                transition={transition}
                className={cn(
                  "shrink-0 text-xs",
                  !isCards && "max-sm:hidden",
                  !isCards && showsActions && "hidden"
                )}
              >
                {record.owner}
              </motion.span>
              {isCards ? (
                <span className="text-muted-foreground max-sm:hidden">
                  {record.team} · {record.updatedAt}
                </span>
              ) : null}
              {showsActions ? (
                <motion.span
                  layout="position"
                  transition={transition}
                  className="flex shrink-0 flex-wrap gap-1"
                >
                  {["Approve", "Edit", "Delete"].map((action, position) => (
                    <span
                      key={action}
                      className={cn(
                        "rounded-sm px-2 py-1 font-semibold text-xs",
                        step >= 4 && position > 0
                          ? "text-foreground"
                          : "bg-primary text-primary-foreground",
                        !isCards && position > 0 && "max-sm:hidden"
                      )}
                    >
                      {action}
                    </span>
                  ))}
                </motion.span>
              ) : null}
            </motion.li>
          </React.Fragment>
        )
      })}
    </ul>
  )
}
