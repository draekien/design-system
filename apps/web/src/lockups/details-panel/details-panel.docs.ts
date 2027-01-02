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
    imports: `import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/menu"`,
    code: `<dl>
  <dt>Priority</dt>
  <dd>
    <Menu>
      <InlineItem size="md" render={<MenuTrigger aria-label={\`Change priority, now \${priority}\`} />}>
        <InlineItemMedia>
          <FlagIcon />
        </InlineItemMedia>
        <InlineItemLabel>{priority}</InlineItemLabel>
      </InlineItem>
      <MenuContent>
        <MenuRadioGroup aria-label="Priority" value={priority} onValueChange={setPriority}>
          {priorities.map((option) => (
            <MenuRadioItem key={option} value={option} closeOnClick>
              {option}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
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
      { name: "Menu", item: "menu", children: [] },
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
