import { type RegistryItem, requireRegistryItem } from "../playground/registry-items.ts"
import type { FileRoutesByTo } from "../routeTree.gen.ts"
import { componentModule } from "./record-list/component-module.ts"

export type Lockup = {
  name: string
  title: string
  /** The sidebar folder the lockup is listed in, beside lockups with the same group; null lists it directly under `lockups/`. */
  group: string | null
  description: string
  page: Extract<keyof FileRoutesByTo, `/playground/lockups/${string}`>
  components: ReadonlyArray<RegistryItem>
}

export const recordListLockup: Lockup = {
  name: "record-list",
  title: "Record list",
  group: null,
  description: "For records the user scans to find the ones that need action.",
  page: "/playground/lockups/record-list",
  components: [
    ...new Set(["list", "checkbox", "button", "tooltip", "kbd", ...Object.values(componentModule)]),
  ].map(requireRegistryItem),
}

export const comparisonTableLockup: Lockup = {
  name: "comparison-table",
  title: "Comparison table",
  group: null,
  description: "For records the user compares value by value down a column.",
  page: "/playground/lockups/comparison-table",
  components: [
    "table",
    "checkbox",
    "inline-item",
    "meter",
    "card",
    "preview-card",
    "button",
    "figure",
    "tooltip",
    "selection-bar",
    "kbd",
  ].map(requireRegistryItem),
}

export const peoplePanelLockup: Lockup = {
  name: "people-panel",
  title: "People panel",
  group: null,
  description: "For the people on a record: who is responsible, and how to reach them.",
  page: "/playground/lockups/people-panel",
  components: ["popover", "avatar", "entity", "card", "preview-card"].map(requireRegistryItem),
}

export const detailsPanelLockup: Lockup = {
  name: "details-panel",
  title: "Details panel",
  group: null,
  description: "For a record's details, read together and changed one at a time in place.",
  page: "/playground/lockups/details-panel",
  components: [
    "popover",
    "inline-item",
    "avatar",
    "card",
    "preview-card",
    "chip",
    "entity",
    "tooltip",
    "menu",
  ].map(requireRegistryItem),
}

export const recordLabelsLockup: Lockup = {
  name: "record-labels",
  title: "Record labels",
  group: null,
  description: "For each record's labels in a list the user narrows by label or person.",
  page: "/playground/lockups/record-labels",
  components: [
    "popover",
    "chip",
    "list",
    "entity",
    "card",
    "preview-card",
    "button",
    "toggle-group",
  ].map(requireRegistryItem),
}

export const labelPickerLockup: Lockup = {
  name: "label-picker",
  title: "Label picker",
  group: null,
  description: "For a record's Labels field, where the user reads, adds and removes labels.",
  page: "/playground/lockups/label-picker",
  components: ["chip"].map(requireRegistryItem),
}

export const tabbedPageLockup: Lockup = {
  name: "tabbed-page",
  title: "Tabbed page",
  group: null,
  description: "For a page about one subject, split into views the user opens one at a time.",
  page: "/playground/lockups/tabbed-page",
  components: ["tabs", "button", "relative-time"].map(requireRegistryItem),
}

export const recordCardLockup: Lockup = {
  name: "record-card",
  title: "Record card",
  group: "Cards",
  description: "For records the user compares side by side to pick one.",
  page: "/playground/lockups/record-card",
  components: [
    "card",
    "inline-item",
    "entity",
    "relative-time",
    "preview-card",
    "tooltip",
    "menu",
    "separator",
  ].map(requireRegistryItem),
}

export const summaryCardLockup: Lockup = {
  name: "summary-card",
  title: "Summary card",
  group: "Cards",
  description: "For one record's key facts, read down one edge.",
  page: "/playground/lockups/summary-card",
  components: ["card", "inline-item", "entity", "preview-card"].map(requireRegistryItem),
}

export const metricCardLockup: Lockup = {
  name: "metric-card",
  title: "Metric card",
  group: "Cards",
  description: "For a business figure and how it changed since last month.",
  page: "/playground/lockups/metric-card",
  components: ["card", "figure", "preview-card"].map(requireRegistryItem),
}

export const profileCardLockup: Lockup = {
  name: "profile-card",
  title: "Profile card",
  group: "Cards",
  description: "For one person: who they are, how to reach them and how busy they are.",
  page: "/playground/lockups/profile-card",
  components: ["card", "avatar", "tooltip"].map(requireRegistryItem),
}

export const notificationSettingsLockup: Lockup = {
  name: "notification-settings",
  title: "Notification settings",
  group: "Cards",
  description: "For seeing which settings about one record are on, and changing them with a press.",
  page: "/playground/lockups/notification-settings",
  components: ["popover", "card", "switch", "spinner", "toast", "chip", "avatar", "tooltip"].map(
    requireRegistryItem
  ),
}

export const lockups: ReadonlyArray<Lockup> = [
  peoplePanelLockup,
  detailsPanelLockup,
  recordLabelsLockup,
  labelPickerLockup,
  tabbedPageLockup,
  recordCardLockup,
  summaryCardLockup,
  metricCardLockup,
  profileCardLockup,
  notificationSettingsLockup,
  recordListLockup,
  comparisonTableLockup,
]

export function usedIn(component: RegistryItem): ReadonlyArray<Lockup> {
  return lockups.filter((lockup) => lockup.components.some((part) => part.name === component.name))
}
