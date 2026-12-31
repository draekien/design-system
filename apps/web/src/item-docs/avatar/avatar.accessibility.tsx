import type { Accessibility } from "../accessibility.ts"
import { AvatarGroupPopover } from "./avatar.group-popover.example.tsx"
import { Named, Person, Watchers } from "./avatar-parts.specifications.tsx"

function MiraOkafor(): React.ReactElement {
  return <Named initials="MO" name="Mira Okafor" />
}

export const avatarAccessibility: Accessibility = {
  cases: [
    "Hear who is meant from the name beside an avatar, without hearing initials",
    "Find a group of avatars by its label",
    "Open and close the list of names behind a group",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Initials need 4.5:1 against their fill. On a generated gradient they clear that at every hue, in both themes.",
      examples: [
        {
          Specimen: () => <Person initials="MO" size="lg" />,
          text: "Initials on the default fill",
          measures: [{ term: "Label", foreground: "muted-foreground", background: "muted" }],
        },
      ],
    },
    {
      title: "Forced colors",
      body: "The fill, gradient and group ring disappear, so no circle or square sets one avatar apart. The name beside it still says who it is.",
      examples: [],
    },
    {
      title: "Focus and target size",
      body: "Focus draws a 2px outline around a group rendered as a button or link. That group is at least 24px high and wide, and 44px on a touch screen.",
      examples: [
        {
          Specimen: AvatarGroupPopover,
          text: "Group as a button",
          measures: [],
        },
      ],
    },
    {
      title: "Reduced motion",
      body: "A group still spreads on hover, focus or open, but without animating.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The avatar and its initials grow with the text size.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a group rendered as a button or link" },
      { keys: "Space or Enter", action: "Open the group's list of names" },
      { keys: "Esc", action: "Close the list" },
    ],
    notes: [
      "An avatar, and a group that is not a button or link, takes no focus.",
      "Opening the list comes from the popover or other trigger you render the group as.",
    ],
  },
  labelling: {
    body: "Avatars are hidden from screen readers, so write the name beside one or on the control around it. Give a group that is a button or link a label, such as the number of people.",
    examples: [
      { role: "text", name: "Mira Okafor", Specimen: MiraOkafor },
      {
        role: "link",
        name: "Priya Shah",
        Specimen: () => (
          <a href="#priya-shah" className="group inline-flex min-h-6 items-center gap-related">
            <Person initials="PS" />
            <span className="border-transparent border-b group-hover:border-current">
              Priya Shah
            </span>
          </a>
        ),
      },
      { role: "button", name: "5 watchers", Specimen: AvatarGroupPopover },
      {
        role: "button",
        name: "8 reviewers",
        Specimen: () => (
          <Watchers count={8} label="8 reviewers" render={<button type="button" />} />
        ),
      },
    ],
  },
}
