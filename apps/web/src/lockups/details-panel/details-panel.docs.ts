import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { DetailsExample } from "./details-panel.details.example.tsx"
import { DetailsReadonly } from "./details-panel.readonly.example.tsx"

const sources = import.meta.glob<string>("./details-panel.{details,readonly}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const detailsPanelLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Menu } from "@base-ui/react/menu"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"`,
    code: `<dl>
  <dt>Priority</dt>
  <dd>
    <Menu.Root>
      <InlineItem size="md" render={<Menu.Trigger aria-label={\`Change priority, now \${priority}\`} />}>
        <InlineItemMedia>
          <FlagIcon />
        </InlineItemMedia>
        <InlineItemLabel>{priority}</InlineItemLabel>
      </InlineItem>
      <Menu.Portal>…the priorities, the current one ticked…</Menu.Portal>
    </Menu.Root>
  </dd>
</dl>`,
    description:
      "Name each fact's property beside its inline item; render the item as the trigger of what it opens. A caller who cannot change a value sees an item that opens nothing and a note naming who can.",
  },
  composition: {
    name: "DetailsPanel",
    item: null,
    children: [
      {
        name: "InlineItem",
        item: "inline-item",
        children: [
          { name: "InlineItemMedia", item: null, children: [] },
          { name: "AvatarGroup", item: "avatar", children: [] },
          { name: "InlineItemLabel", item: null, children: [] },
        ],
      },
      { name: "PreviewCard", item: "preview-card", children: [] },
    ],
  },
  examples: [
    {
      name: "details-panel-details",
      title: "Details panel",
      description:
        "Use when a fact opens more about itself, links elsewhere or only states a value.",
      Preview: DetailsExample,
      source: requireSource(sources, "./details-panel.details.example.tsx"),
    },
    {
      name: "details-panel-readonly",
      title: "Read only",
      description: "Use when the caller may read a fact but not change it.",
      Preview: DetailsReadonly,
      source: requireSource(sources, "./details-panel.readonly.example.tsx"),
    },
  ],
}
