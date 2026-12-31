import { Calendar03Icon, File02Icon, Folder01Icon, UserIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet.tsx"
import { Button } from "@/components/button.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { Status, StatusMedia, StatusName } from "@/components/status.tsx"
import type { Guidelines } from "../guideline.ts"
import {
  Due,
  Fact,
  Facts,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
} from "./bullet-parts.specifications.tsx"

export const bulletGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a bullet for one short fact about a record, such as its folder or due date. Use a status for its state and a button for an action.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "State one fact with an icon and a short value.",
        Specimen: () => <Due size="lg" />,
      },
      {
        verdict: "dont",
        caption: "A date and a folder in one label cannot be scanned or opened apart.",
        Specimen: () => <Fact icon={Calendar03Icon} label="Due 15 Nov, in Legal" size="lg" />,
      },
      {
        verdict: "do",
        caption: "Show a record's state with a status.",
        Specimen: () => (
          <Status>
            <StatusMedia fill="half" />
            <StatusName>In review</StatusName>
          </Status>
        ),
      },
      {
        verdict: "dont",
        caption: "A bullet shows no progress, so the state reads as one more detail.",
        Specimen: () => <Fact icon={File02Icon} label="In review" size="lg" />,
      },
      {
        verdict: "do",
        caption: "Draw an action as a button, so it looks pressable.",
        Specimen: () => <Button variant="outline">Export</Button>,
      },
      {
        verdict: "dont",
        caption: "A bullet button looks like a fact, so readers miss the action.",
        Specimen: () => (
          <Fact icon={File02Icon} label="Export" size="lg" render={<button type="button" />} />
        ),
      },
    ],
  },
  {
    id: "value",
    title: "Value",
    body: "Write a value that names itself. When the property's name is the information, use a labeled fact instead.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A count with its noun is clear without a label.",
        Specimen: () => <Fact icon={Folder01Icon} label="4 open records" size="lg" />,
      },
      {
        verdict: "dont",
        caption: "A number beside an icon leaves the reader to guess what it counts.",
        Specimen: () => <Fact icon={Folder01Icon} label="4" size="lg" />,
      },
      {
        verdict: "caution",
        caption: "A long value is cut off, and a plain bullet offers no way to read it.",
        Specimen: () => (
          <Fact
            icon={Folder01Icon}
            label="Legal and compliance shared workspace"
            size="lg"
            className="w-48"
          />
        ),
      },
    ],
  },
  {
    id: "icons",
    title: "Icons",
    body: "Put the property's icon before the value. Put an icon after it only to add meaning, and give that icon a label.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A trailing lock adds a meaning the folder name does not carry.",
        Specimen: () => <RestrictedLink size="lg" />,
      },
      {
        verdict: "dont",
        caption: "A second icon that repeats the first adds width and no meaning.",
        Specimen: () => (
          <Bullet size="lg">
            <BulletMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </BulletMedia>
            <BulletLabel>15 Nov 2026</BulletLabel>
            <BulletMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </BulletMedia>
          </Bullet>
        ),
      },
    ],
  },
  {
    id: "people",
    title: "People",
    body: "Name one person or team with an entity. Use a bullet with an avatar group for a count of people.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name an owner with an entity.",
        Specimen: () => (
          <Entity>
            <EntityMedia>PS</EntityMedia>
            <EntityName>Priya Shah</EntityName>
          </Entity>
        ),
      },
      {
        verdict: "dont",
        caption: "An icon in place of the avatar drops what tells one owner from another.",
        Specimen: () => <Fact icon={UserIcon} label="Priya Shah" size="lg" />,
      },
      {
        verdict: "do",
        caption: "Put the count beside the avatar group.",
        Specimen: () => <Reviewers size="lg" />,
      },
    ],
  },
  {
    id: "size",
    title: "Size",
    body: "Use the default size for metadata under a title and lg in a details list.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give every fact in one list the same size.",
        Specimen: () => (
          <Facts>
            <Due size="lg" />
            <Priority />
          </Facts>
        ),
      },
      {
        verdict: "dont",
        caption: "Mixed sizes make one fact look more important than the other.",
        Specimen: () => (
          <Facts>
            <Due />
            <Priority />
          </Facts>
        ),
      },
    ],
  },
  {
    id: "opening",
    title: "Opening something",
    body: "A bullet that opens something looks the same at rest. Render it as a link or trigger only where readers expect to open the value.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Mark a link that opens a new tab with a trailing arrow.",
        Specimen: NewTabLink,
      },
      {
        verdict: "caution",
        caption: "Only the second of these is a link, and nothing shows which.",
        Specimen: () => (
          <Facts>
            <Due size="lg" />
            <Fact
              icon={Folder01Icon}
              label="Legal"
              size="lg"
              render={<a href="#workspace-legal" />}
            />
          </Facts>
        ),
      },
    ],
  },
]
