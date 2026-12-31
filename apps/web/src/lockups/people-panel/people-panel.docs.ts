import { avatarDocs } from "../../item-docs/avatar/avatar.docs.ts"
import { entityDocs } from "../../item-docs/entity/entity.docs.ts"
import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { AvatarEmpty } from "./people-panel.empty.example.tsx"
import { AvatarPeople } from "./people-panel.people.example.tsx"

const sources = import.meta.glob<string>("./people-panel.{people,empty}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const peoplePanelLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Popover } from "@base-ui/react/popover"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/avatar"
import { Entity, EntityMedia, EntityName } from "@/components/entity"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/preview-card"
import { CardDescription, CardName, CardSubject } from "@/components/card"`,
    code: `<dl>
  <dt>Assignee</dt>
  <dd>
    <PreviewCard>
      <PreviewCardTrigger render={<a href={assignee.profileUrl} />}>
        <Entity>
          <EntityMedia seed="usr_1015">JL</EntityMedia>
          <EntityName>Jonas Lindqvist</EntityName>
        </Entity>
      </PreviewCardTrigger>
      <PreviewCardContent>
        <CardSubject>
          <CardName>Jonas Lindqvist</CardName>
          <CardDescription>Compliance</CardDescription>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  </dd>
  <dt>Watchers</dt>
  <dd>
    <Popover.Root>
      <AvatarGroup size="lg" label="6 watchers" render={<Popover.Trigger openOnHover delay={300} />}>
        {watchers.map((watcher) => (
          <Avatar key={watcher.name} seed={watcher.id}>
            <AvatarFallback>{watcher.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <Popover.Portal>…the watchers as links…</Popover.Portal>
    </Popover.Root>
  </dd>
</dl>`,
    description:
      "Name the assignee and owner with entity; draw a group as a popover trigger whose popup lists everyone.",
  },
  composition: {
    name: "PeoplePanel",
    item: null,
    children: [
      {
        name: "PreviewCard",
        item: "preview-card",
        children: [{ ...entityDocs.composition, item: "entity" }],
      },
      { ...avatarDocs.composition, item: "avatar" },
    ],
  },
  examples: [
    {
      name: "people-panel-people",
      title: "People panel",
      description: "Use when a record names one person per role and groups the rest.",
      Preview: AvatarPeople,
      source: requireSource(sources, "./people-panel.people.example.tsx"),
    },
    {
      name: "people-panel-empty",
      title: "Empty values",
      description: "Use when a role on the record has no one in it.",
      Preview: AvatarEmpty,
      source: requireSource(sources, "./people-panel.empty.example.tsx"),
    },
  ],
}
