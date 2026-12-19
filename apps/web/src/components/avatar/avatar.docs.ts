import type { Avatar as BaseAvatar } from "@base-ui/react/avatar"
import type { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/avatar.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { AvatarGroupPopover } from "./avatar-group-popover.tsx"
import { AvatarPicture } from "./avatar-picture.tsx"
import { AvatarSeed } from "./avatar-seed.tsx"

export const avatarSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const reference = "https://base-ui.com/react/components/avatar#api-reference"

const size = {
  type: '"default" | "lg"',
  required: false,
  default: '"default"',
} as const

export const avatarDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar"`,
    code: `<Avatar size="lg" seed={person.id}>
  <AvatarImage src={person.pictureUrl} alt="" />
  <AvatarFallback>MO</AvatarFallback>
</Avatar>`,
    description:
      "The avatar is hidden from screen readers: draw the name beside it, or name the control around it. To draw a name, use entity. Pass seed so a person with no picture still gets one.",
  },
  composition: {
    name: "AvatarGroup",
    item: null,
    children: [
      {
        name: "Avatar",
        item: null,
        children: [
          { name: "AvatarImage", item: null, children: [] },
          { name: "AvatarFallback", item: null, children: [] },
        ],
      },
    ],
  },
  examples: [
    {
      name: "avatar-picture",
      title: "Picture and initials",
      description: "Use when a person or team needs a picture, with initials until it loads.",
      Preview: AvatarPicture,
      source: requireSource(avatarSources, "./avatar-picture.tsx"),
    },
    {
      name: "avatar-seed",
      title: "Generated picture",
      description:
        "Use when people may have no picture, so each one still looks different from the next.",
      Preview: AvatarSeed,
      source: requireSource(avatarSources, "./avatar-seed.tsx"),
    },
    {
      name: "avatar-group-popover",
      title: "Group",
      description: "Use when a group of people must open a list of their names.",
      Preview: AvatarGroupPopover,
      source: requireSource(avatarSources, "./avatar-group-popover.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Avatar",
      spreads: { label: "Base UI Avatar.Root", href: reference },
      props: {
        size,
        shape: {
          type: '"circle" | "square"',
          required: false,
          default: '"circle"',
        },
        seed: {
          type: "string",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof Avatar, typeof BaseAvatar.Root>,
    },
    {
      kind: "part",
      name: "AvatarImage",
      spreads: { label: "Base UI Avatar.Image", href: reference },
      props: {} satisfies ApiTable<typeof AvatarImage, typeof BaseAvatar.Image>,
    },
    {
      kind: "part",
      name: "AvatarFallback",
      spreads: { label: "Base UI Avatar.Fallback", href: reference },
      props: {} satisfies ApiTable<typeof AvatarFallback, typeof BaseAvatar.Fallback>,
    },
    {
      kind: "part",
      name: "AvatarGroup",
      spreads: { label: "<span>", href: null },
      props: {
        max: {
          type: "number",
          required: false,
          default: "3",
        },
        size: { ...size },
        label: {
          type: "string",
          required: false,
          default: null,
        },
        render: {
          type: "ReactElement | ((props, state) => ReactElement)",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof AvatarGroup, "span">,
    },
  ],
}
