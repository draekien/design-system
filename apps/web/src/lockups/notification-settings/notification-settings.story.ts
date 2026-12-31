import type { Story } from "../../playground/rule-notes.tsx"

export const notificationSettingsStory = {
  who: "Anyone changing a setting that takes effect at once, such as a team member choosing their notifications, an admin turning on an integration, or a record owner turning on reminders",
  situation:
    "Opened one record, such as Quarterly access review, to choose whether its changes notify them, or opened their notification settings to choose which record events email them",
  goals: [
    {
      goal: "See which settings are on",
      visits: "most",
      basis: "Developer's answer, 2026-12-12",
    },
    {
      goal: "Know what a setting does before turning it on",
      visits: "some",
      basis: "Developer's answer, 2026-12-12",
    },
    {
      goal: "Turn one setting on or off",
      visits: "some",
      basis: "Developer's answer, 2026-12-12",
    },
    {
      goal: "Know why a setting cannot change",
      visits: "few",
      basis: "Developer's answer, 2026-12-12; ux-references.md Geist Button",
    },
    {
      goal: "Know when a change did not save",
      visits: "few",
      basis: "Developer's answer, 2026-12-12; design-rules.md Peak-End Rule row",
    },
  ],
  primaryAction: {
    action: "Turn a setting on or off",
    basis: "Developer's answer, 2026-12-12",
  },
  neverNeeds: [
    "A Save button",
    "On or Off text inside the switch",
    "A confirm dialog before a setting changes",
    "A toast after every successful save",
  ],
} as const satisfies Story
