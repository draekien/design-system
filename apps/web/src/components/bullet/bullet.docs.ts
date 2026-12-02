import type { Bullet, BulletLabel, BulletMedia } from "@/components/bullet.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { BulletAsTrigger } from "./bullet-as-trigger.tsx"
import { BulletSizes } from "./bullet-sizes.tsx"

export const bulletSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const bulletDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet"`,
    code: `<Bullet size="lg" render={<a href={workspace.url} />}>
  <BulletMedia>
    <FolderIcon />
  </BulletMedia>
  <BulletLabel>Legal</BulletLabel>
  <BulletMedia label=", restricted">
    <LockIcon />
  </BulletMedia>
</Bullet>`,
    description:
      "Write the parts in the order they are drawn. Label an icon that adds meaning. Render the bullet as a trigger or link to open something.",
  },
  composition: {
    name: "Bullet",
    item: null,
    children: [
      { name: "BulletMedia", item: null, children: [] },
      { name: "AvatarGroup", item: "avatar", children: [] },
      { name: "BulletLabel", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "bullet-sizes",
      title: "Sizes",
      description: "Use default under a title and lg in a details list.",
      Preview: BulletSizes,
      source: requireSource(bulletSources, "./bullet-sizes.tsx"),
    },
    {
      name: "bullet-as-trigger",
      title: "Trigger",
      description: "Use when a fact opens a picker to change its value.",
      Preview: BulletAsTrigger,
      source: requireSource(bulletSources, "./bullet-as-trigger.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Bullet",
      spreads: { label: "<span>", href: null },
      props: {
        size: {
          type: '"default" | "lg"',
          required: false,
          default: '"default"',
        },
        render: {
          type: "ReactElement | ((props, state) => ReactElement)",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof Bullet, "span">,
    },
    {
      kind: "part",
      name: "BulletMedia",
      spreads: { label: "<span>", href: null },
      props: {
        label: {
          type: "string",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof BulletMedia, "span">,
    },
    {
      kind: "part",
      name: "BulletLabel",
      spreads: { label: "<span>", href: null },
      props: {} satisfies ApiTable<typeof BulletLabel, "span">,
    },
  ],
}
