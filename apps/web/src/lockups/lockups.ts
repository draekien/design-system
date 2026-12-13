import { type RegistryItem, requireRegistryItem } from "../playground/registry-items.ts"
import type { Story } from "../playground/rule-notes.tsx"
import type { FileRoutesByTo } from "../routeTree.gen.ts"
import { comparisonTableStory } from "./comparison-table/comparison-table-story.ts"
import { detailsPanelStory } from "./details-panel/details-panel-story.ts"
import { labelPickerStory } from "./label-picker/label-picker-story.ts"
import { metricCardStory } from "./metric-card/metric-card-story.ts"
import { notificationSettingsStory } from "./notification-settings/notification-settings-story.ts"
import { peoplePanelStory } from "./people-panel/people-panel-story.ts"
import { profileCardStory } from "./profile-card/profile-card-story.ts"
import { recordCardStory } from "./record-card/record-card-story.ts"
import { recordLabelsStory } from "./record-labels/record-labels-story.ts"
import { componentModule } from "./record-list/component-module.ts"
import { recordListStory } from "./record-list/record-list-story.ts"
import { summaryCardStory } from "./summary-card/summary-card-story.ts"

export type Lockup = {
  name: string
  title: string
  /** The sidebar label the lockup is listed under, beside lockups with the same group. */
  group: string | null
  description: string
  page: Extract<keyof FileRoutesByTo, `/playground/lockups/${string}`>
  components: ReadonlyArray<RegistryItem>
  story: Story
}

export const recordListLockup: Lockup = {
  name: "record-list",
  title: "Record list",
  group: null,
  description: "For records the user scans to find the ones that need action.",
  page: "/playground/lockups/record-list",
  story: recordListStory,
  components: [...new Set(["list", "checkbox", "button", ...Object.values(componentModule)])].map(
    requireRegistryItem
  ),
}

export const comparisonTableLockup: Lockup = {
  name: "comparison-table",
  title: "Comparison table",
  group: null,
  description: "For records the user compares value by value down a column.",
  page: "/playground/lockups/comparison-table",
  story: comparisonTableStory,
  components: ["table", "checkbox", "status", "meter", "card", "preview-card", "button"].map(
    requireRegistryItem
  ),
}

export const peoplePanelLockup: Lockup = {
  name: "people-panel",
  title: "People panel",
  group: null,
  description: "For the people on a record: who is responsible, and how to reach them.",
  page: "/playground/lockups/people-panel",
  story: peoplePanelStory,
  components: ["avatar", "entity", "card", "preview-card"].map(requireRegistryItem),
}

export const detailsPanelLockup: Lockup = {
  name: "details-panel",
  title: "Details panel",
  group: null,
  description: "For a record's details, read together and changed one at a time in place.",
  page: "/playground/lockups/details-panel",
  story: detailsPanelStory,
  components: ["bullet", "avatar", "card", "preview-card", "chip", "entity"].map(
    requireRegistryItem
  ),
}

export const recordLabelsLockup: Lockup = {
  name: "record-labels",
  title: "Record labels",
  group: null,
  description: "For each record's labels in a list the user narrows by label or person.",
  page: "/playground/lockups/record-labels",
  story: recordLabelsStory,
  components: ["chip", "list", "entity", "card", "preview-card", "button"].map(requireRegistryItem),
}

export const labelPickerLockup: Lockup = {
  name: "label-picker",
  title: "Label picker",
  group: null,
  description: "For a record's Labels field, where the user adds, changes and removes labels.",
  page: "/playground/lockups/label-picker",
  story: labelPickerStory,
  components: ["chip"].map(requireRegistryItem),
}

export const recordCardLockup: Lockup = {
  name: "record-card",
  title: "Record card",
  group: "Cards",
  description: "For records the user compares side by side to pick one.",
  page: "/playground/lockups/record-card",
  story: recordCardStory,
  components: ["card", "status", "entity", "relative-time", "preview-card"].map(
    requireRegistryItem
  ),
}

export const summaryCardLockup: Lockup = {
  name: "summary-card",
  title: "Summary card",
  group: "Cards",
  description: "For one record's key facts, read down one edge.",
  page: "/playground/lockups/summary-card",
  story: summaryCardStory,
  components: ["card", "status", "entity", "preview-card"].map(requireRegistryItem),
}

export const metricCardLockup: Lockup = {
  name: "metric-card",
  title: "Metric card",
  group: "Cards",
  description: "For a business figure and how it changed since last month.",
  page: "/playground/lockups/metric-card",
  story: metricCardStory,
  components: ["card", "figure", "preview-card"].map(requireRegistryItem),
}

export const profileCardLockup: Lockup = {
  name: "profile-card",
  title: "Profile card",
  group: "Cards",
  description: "For one person: who they are, how to reach them and how busy they are.",
  page: "/playground/lockups/profile-card",
  story: profileCardStory,
  components: ["card", "avatar"].map(requireRegistryItem),
}

export const notificationSettingsLockup: Lockup = {
  name: "notification-settings",
  title: "Notification settings",
  group: "Cards",
  description: "For settings about one record that save as soon as they are pressed.",
  page: "/playground/lockups/notification-settings",
  story: notificationSettingsStory,
  components: [
    "card",
    "switch",
    "spinner",
    "toast",
    "chip",
    "avatar",
    "entity",
    "preview-card",
  ].map(requireRegistryItem),
}

export const lockups: ReadonlyArray<Lockup> = [
  peoplePanelLockup,
  detailsPanelLockup,
  recordLabelsLockup,
  labelPickerLockup,
  recordCardLockup,
  summaryCardLockup,
  metricCardLockup,
  profileCardLockup,
  notificationSettingsLockup,
  recordListLockup,
  comparisonTableLockup,
]

/** The lockups in sidebar order, with each run of lockups that share a group gathered under it. */
export const lockupNav: ReadonlyArray<{ group: string | null; lockups: ReadonlyArray<Lockup> }> =
  lockups.reduce<Array<{ group: string | null; lockups: Array<Lockup> }>>((nav, lockup) => {
    const last = nav.at(-1)
    if (lockup.group !== null && last?.group === lockup.group) {
      last.lockups.push(lockup)
    } else {
      nav.push({ group: lockup.group, lockups: [lockup] })
    }
    return nav
  }, [])

export function usedIn(component: RegistryItem): ReadonlyArray<Lockup> {
  return lockups.filter((lockup) => lockup.components.some((part) => part.name === component.name))
}
