import { bulletDocs } from "../../components/bullet/bullet.docs.ts"
import { type LockupDocs, requireSource } from "../../components/item-docs.ts"
import { BulletDetails } from "./details-panel-details.tsx"
import { BulletReadonly } from "./details-panel-readonly.tsx"

const sources = import.meta.glob<string>("./details-panel-{details,readonly}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const detailsPanelLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Menu } from "@base-ui/react/menu"
import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet"`,
    code: `<dl>
  <dt>Priority</dt>
  <dd>
    <Menu.Root>
      <Bullet size="lg" render={<Menu.Trigger aria-label={\`Change priority, now \${priority}\`} />}>
        <BulletMedia>
          <FlagIcon />
        </BulletMedia>
        <BulletLabel>{priority}</BulletLabel>
      </Bullet>
      <Menu.Portal>…the priorities, the current one ticked…</Menu.Portal>
    </Menu.Root>
  </dd>
</dl>`,
    description:
      "Name each fact's property beside its bullet; render the bullet as the trigger of what it opens. A caller who cannot change a value sees a bullet that opens nothing and a note naming who can.",
  },
  composition: {
    name: "DetailsPanel",
    item: null,
    children: [
      { ...bulletDocs.composition, item: "bullet" },
      { name: "PreviewCard", item: "preview-card", children: [] },
    ],
  },
  examples: [
    {
      name: "details-panel-details",
      title: "Details panel",
      description:
        "Use when a fact opens more about itself, links elsewhere or only states a value.",
      Preview: BulletDetails,
      source: requireSource(sources, "./details-panel-details.tsx"),
    },
    {
      name: "details-panel-readonly",
      title: "Read only",
      description: "Use when the caller may read a fact but not change it.",
      Preview: BulletReadonly,
      source: requireSource(sources, "./details-panel-readonly.tsx"),
    },
  ],
}
