import type * as React from "react"
import { ownerProfile, unreachableProfile } from "../shared/profile-people.ts"
import { ProfileCard } from "./profile-card.tsx"

export function ProfileCardNoCover(): React.ReactElement {
  return (
    <ul className="flex flex-wrap items-start gap-related">
      <li className="w-72 max-w-full">
        <ProfileCard state="loaded" profile={{ ...ownerProfile, cover: null }} />
      </li>
      <li className="w-72 max-w-full">
        <ProfileCard state="loaded" profile={unreachableProfile} />
      </li>
    </ul>
  )
}
