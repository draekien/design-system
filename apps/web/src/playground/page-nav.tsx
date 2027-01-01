import { Link } from "@tanstack/react-router"
import type * as React from "react"
import { TabContent } from "@/components/tabs.tsx"
import { cn } from "@/lib/cn.ts"
import { focusRing } from "./playground-styles.ts"

export type PageNavSection = {
  id: string
  label: string
  children?: ReadonlyArray<{ id: string; label: string }>
}

const navLink = cn(
  "flex min-h-8 items-center rounded-md px-2 text-muted-foreground text-sm transition-colors hover:bg-muted hover:text-foreground",
  focusRing
)

function NavLink({
  id,
  className,
  children,
}: {
  id: string
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Link
      to="."
      search={true}
      hash={id}
      resetScroll={false}
      activeOptions={{ includeHash: true }}
      className={cn(navLink, className)}
    >
      {children}
    </Link>
  )
}

export function PageNav({
  sections,
}: {
  sections: ReadonlyArray<PageNavSection>
}): React.ReactElement {
  return (
    <nav aria-label="On this page" className="flex flex-col gap-2.5 max-xl:hidden">
      <h2 className="font-medium text-muted-foreground text-xs">On this page</h2>
      <ul className="flex flex-col gap-0.5">
        {sections.map((section) => (
          <li key={section.id}>
            <NavLink id={section.id}>{section.label}</NavLink>
            {section.children === undefined || section.children.length === 0 ? null : (
              <ul className="ml-2 flex flex-col gap-0.5 border-l pl-2">
                {section.children.map((child) => (
                  <li key={child.id}>
                    <NavLink id={child.id} className="min-h-7 font-mono text-[0.8125rem]">
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function PageFrame({
  header,
  children,
}: {
  header: React.ReactNode
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="mx-auto grid max-w-[100rem] grid-cols-[minmax(0,1fr)] gap-8 px-5 py-8 sm:px-8 lg:py-10 xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-x-10">
      <header className="xl:col-start-1 xl:row-start-1">{header}</header>
      {children}
    </div>
  )
}

const bodyClass = "flex min-w-0 flex-col gap-page xl:col-start-1 xl:row-start-2"

export function PageBody({
  rail,
  tab,
  children,
}: {
  rail?: React.ReactNode
  /** The value of the page's tab that this body is the content of. */
  tab?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <>
      {tab === undefined ? (
        <div className={bodyClass}>{children}</div>
      ) : (
        <TabContent value={tab} className={cn(bodyClass, "scroll-mt-8 max-lg:scroll-mt-16")}>
          {children}
        </TabContent>
      )}
      {rail === undefined ? null : (
        <div className="max-xl:has-[>nav:only-child]:hidden xl:sticky xl:top-8 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:-m-1 xl:max-h-[calc(100dvh-4rem)] xl:self-start xl:overflow-y-auto xl:p-1">
          {rail}
        </div>
      )}
    </>
  )
}

export function PageWithNav({
  header,
  rail,
  children,
}: {
  header: React.ReactNode
  rail: React.ReactNode
  children: React.ReactNode
}): React.ReactElement {
  return (
    <PageFrame header={header}>
      <PageBody rail={rail}>{children}</PageBody>
    </PageFrame>
  )
}
