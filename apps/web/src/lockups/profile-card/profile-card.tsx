import { File02Icon, Mail01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import type * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar.tsx"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardLink,
  CardMedia,
  CardMissing,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"
import { Bar, ErrorMessage, RetryLink } from "../../experiments/wireframe-parts.tsx"
import { retryClass } from "../record-card/card-styles.ts"
import { Note } from "../record-card/record-card.tsx"
import {
  assigneeProfile,
  ownerProfile,
  type ProfilePerson,
  shinyProfile,
  unreachableProfile,
  worstProfile,
} from "./profile-people.ts"

/** The centre parts of a profile card that a constellation connector ends on, by part number. */
type ProfileCardAnchors = Readonly<{
  card: number
  subject: number
  cover: number
  avatar: number
  name: number
  role: number
  facts: number
  fact: number
  openRecords: number
  aside: number
  email: number
}>

const countFormat = new Intl.NumberFormat("en")

function openRecordsValue(state: FixtureState, profile: ProfilePerson): React.ReactNode {
  switch (state) {
    case "loading":
      return <Bar className="w-24" />
    case "partial":
      return <CardMissing>Open records unavailable</CardMissing>
    case "no-permission":
      return <CardMissing>Open records hidden</CardMissing>
    case "loaded":
    case "error":
      return (
        <>
          <span className="tabular-nums">{countFormat.format(profile.openRecords)}</span> open{" "}
          {profile.openRecords === 1 ? "record" : "records"}
        </>
      )
  }
}

/** One person: their cover, their avatar on its edge, their name linking to their profile and their role, then their team and open records. Email is revealed on hover or focus. */
export function ProfileCard({
  state,
  profile = ownerProfile,
  showActions = false,
  anchors,
}: {
  state: FixtureState
  profile?: ProfilePerson
  showActions?: boolean
  anchors?: ProfileCardAnchors
}): React.ReactElement {
  const { person } = profile
  if (state === "error") {
    return <ErrorMessage subject={`${person.name}'s profile`} />
  }
  const loading = state === "loading"
  const label = `Email ${person.name}`
  return (
    <Card
      data-anchor={anchors?.card}
      render={<section aria-busy={loading} aria-label={person.name} />}
    >
      <CardAside
        data-anchor={anchors?.aside}
        actions={
          loading ? null : (
            <Tooltip>
              <TooltipTrigger
                render={
                  <CardAction
                    aria-label={label}
                    data-anchor={anchors?.email}
                    {...(showActions && { "data-popup-open": "" })}
                    onClick={() => {
                      window.location.href = `mailto:${profile.email}`
                    }}
                  >
                    <HugeiconsIcon
                      icon={Mail01Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </CardAction>
                }
              />
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          )
        }
      />
      <CardSubject data-anchor={anchors?.subject}>
        {loading ? (
          <CardMedia kind="missing" reason="No picture" data-anchor={anchors?.cover} />
        ) : profile.cover === null ? (
          <CardMedia kind="generated" seed={person.id} data-anchor={anchors?.cover} />
        ) : (
          <CardMedia kind="picture" src={profile.cover} data-anchor={anchors?.cover} />
        )}
        <Avatar seed={loading ? undefined : person.id} data-anchor={anchors?.avatar}>
          {loading || profile.photo === null ? null : <AvatarImage src={profile.photo} alt="" />}
          <AvatarFallback>{loading ? null : person.initials}</AvatarFallback>
        </Avatar>
        <CardName data-anchor={anchors?.name}>
          {loading ? (
            <span className="flex h-6 items-center">
              <Bar className="w-40" />
            </span>
          ) : anchors === undefined ? (
            <CardLink href={person.profileUrl}>{person.name}</CardLink>
          ) : (
            person.name
          )}
        </CardName>
        <CardDescription data-anchor={anchors?.role}>
          {loading ? (
            <span className="flex h-4 items-center">
              <Bar className="w-24" />
            </span>
          ) : (
            person.summary
          )}
        </CardDescription>
      </CardSubject>
      <CardFacts layout="bullets" data-anchor={anchors?.facts}>
        <CardFact
          label="Team"
          icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}
          data-anchor={anchors?.fact}
        >
          {loading ? <Bar className="w-28" /> : `${profile.team} team`}
        </CardFact>
        <CardFact
          label="Open records"
          icon={<HugeiconsIcon icon={File02Icon} strokeWidth={1.75} />}
          data-anchor={anchors?.openRecords}
        >
          {openRecordsValue(state, profile)}
        </CardFact>
      </CardFacts>
    </Card>
  )
}

const rowClass =
  "grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] items-start gap-related"

/** The reason a fact is missing, stated once above the cards it applies to. */
function ProfileNote({ state }: { state: FixtureState }) {
  switch (state) {
    case "partial":
      return (
        <Note>
          Open records could not load. <RetryLink className={retryClass} />
        </Note>
      )
    case "no-permission":
      return <Note>Open records are hidden: only a person's own team can see them.</Note>
    case "loaded":
    case "loading":
    case "error":
      return null
  }
}

/** The profile card lockup: the owner and the assignee of one record, side by side. */
export function ProfileCardLockup({ state }: { state: FixtureState }): React.ReactElement {
  if (state === "error") {
    return <ErrorMessage subject="Quarterly access review's people" />
  }
  return (
    <div className="flex flex-col gap-related">
      <ProfileNote state={state} />
      <ul aria-label="Quarterly access review people" className={cn(rowClass, "max-w-2xl")}>
        {[ownerProfile, assigneeProfile].map((profile) => (
          <li key={profile.person.name} className="grid">
            <ProfileCard state={state} profile={profile} />
          </li>
        ))}
      </ul>
    </div>
  )
}

const stateCells = [
  {
    caption: "Worst case: long name, role and team, no cover, no photo, a two-hue seed",
    profile: worstProfile,
    showActions: false,
  },
  {
    caption: "Cover fails to load, no photo, a one-hue seed",
    profile: unreachableProfile,
    showActions: false,
  },
  {
    caption: "No cover, no photo, a rare three-hue seed",
    profile: shinyProfile,
    showActions: false,
  },
  {
    caption: "Email shown, as on hover, focus or a coarse pointer",
    profile: ownerProfile,
    showActions: true,
  },
] as const

/** The States view: a worst-case person, a cover that fails to load, a three-hue seed and the narrowest width, in the given state. */
export function ProfileCardStates({ state }: { state: FixtureState }): React.ReactElement {
  return (
    <section className="flex flex-col gap-section">
      <ProfileNote state={state} />
      {stateCells.map((cell) => (
        <div key={cell.caption} className="flex flex-col gap-related">
          <h2 className="font-medium text-sm">{cell.caption}</h2>
          <div className="w-72 max-w-full">
            <ProfileCard state={state} profile={cell.profile} showActions={cell.showActions} />
          </div>
        </div>
      ))}
      <div className="flex flex-col gap-related">
        <h2 className="font-medium text-sm">Narrow</h2>
        <div className="w-60">
          <ProfileCard state={state} />
        </div>
      </div>
    </section>
  )
}
