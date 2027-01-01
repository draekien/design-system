import { Calendar03Icon, File02Icon, Folder01Icon, UserIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@/components/button.tsx"
import { Chip } from "@/components/chip.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { StatusDot } from "../../lockups/shared/status-dot.tsx"
import { Row } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { stateFills } from "./inline-item.specifications.tsx"
import {
  DotRow,
  Due,
  Fact,
  Facts,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
  State,
} from "./inline-item-parts.specifications.tsx"

export const inlineItemGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use an inline item for one short fact about a record, such as its folder, due date or state. Use a chip for a tag or category and a button for an action.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "State one fact with an icon and a short value.",
        Specimen: () => <Due size="md" />,
      },
      {
        verdict: "dont",
        caption: "A date and a folder in one label cannot be scanned or opened apart.",
        Specimen: () => <Fact icon={Calendar03Icon} label="Due 15 Nov, in Legal" size="md" />,
      },
      {
        verdict: "do",
        caption: "Name the state a record has reached beside a dot.",
        Specimen: () => <State fill="half" name="In review" />,
      },
      {
        verdict: "dont",
        caption: "A category has no progress, so the dot suggests a step that does not exist.",
        Specimen: () => <State fill="full" name="Finance" />,
      },
      {
        verdict: "do",
        caption: "Label a category with a chip.",
        Specimen: () => <Chip>Finance</Chip>,
      },
      {
        verdict: "do",
        caption: "Draw an action as a button, so it looks pressable.",
        Specimen: () => <Button variant="outline">Export</Button>,
      },
      {
        verdict: "dont",
        caption: "An inline item button looks like a fact, so readers miss the action.",
        Specimen: () => (
          <Fact icon={File02Icon} label="Export" size="md" render={<button type="button" />} />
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
        Specimen: () => <Fact icon={Folder01Icon} label="4 open records" size="md" />,
      },
      {
        verdict: "dont",
        caption: "A number beside an icon leaves the reader to guess what it counts.",
        Specimen: () => <Fact icon={Folder01Icon} label="4" size="md" />,
      },
      {
        verdict: "caution",
        caption: "A long value is cut off, and a plain item offers no way to read it.",
        Specimen: () => (
          <Fact
            icon={Folder01Icon}
            label="Legal and compliance shared workspace"
            size="md"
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
        Specimen: () => <RestrictedLink size="md" />,
      },
      {
        verdict: "dont",
        caption: "A second icon that repeats the first adds width and no meaning.",
        Specimen: () => (
          <InlineItem size="md">
            <InlineItemMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </InlineItemMedia>
            <InlineItemLabel>15 Nov 2026</InlineItemLabel>
            <InlineItemMedia>
              <HugeiconsIcon icon={Calendar03Icon} />
            </InlineItemMedia>
          </InlineItem>
        ),
      },
    ],
  },
  {
    id: "fill",
    title: "State dot",
    body: "Choose the fill by how far the record has moved. The dot takes no status color, so fill and name carry the state.",
    options: stateFills.map(({ fill, use, name }) => ({
      name: fill,
      use: `${use}.`,
      Specimen: () => <State fill={fill} name={name} />,
    })),
    examples: [
      {
        verdict: "do",
        caption: "Give each step its own fill, in the order the record moves.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <State fill="none" name="Draft" />
            <State fill="half" name="In review" />
            <State fill="full" name="Approved" />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A full dot on an unfinished step makes it look done.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <State fill="full" name="Draft" />
            <State fill="full" name="In review" />
            <State fill="full" name="Approved" />
          </div>
        ),
      },
      {
        verdict: "caution",
        caption:
          "There are three fills, so more than three states share one. Keep the names visible.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <State fill="half" name="Submitted" />
            <State fill="half" name="In review" />
          </div>
        ),
      },
    ],
  },
  {
    id: "name",
    title: "State name",
    body: "Always put InlineItemLabel after a state dot. The dot is hidden from screen readers and means nothing on its own.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Write the state in words the reader already uses.",
        Specimen: () => <State fill="half" name="Awaiting payment" />,
      },
      {
        verdict: "dont",
        caption: "A dot with no name leaves the reader to guess the state.",
        Specimen: () => (
          <Row>
            <span>INV-2041</span>
            <InlineItem>
              <StatusDot fill="half" />
            </InlineItem>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "A step number does not say what the record is waiting for.",
        Specimen: () => <State fill="half" name="Step 2" />,
      },
    ],
  },
  {
    id: "addon",
    title: "Addon",
    body: "Add InlineItemAddon for one short detail, such as a date. It truncates before the label does.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep the detail short enough to read in full.",
        Specimen: () => <State fill="half" name="In review" addon="since 3 Oct" />,
      },
      {
        verdict: "dont",
        caption: "A long sentence is cut off, so the reader misses its end.",
        Specimen: () => (
          <State
            fill="half"
            name="In review"
            addon="waiting on legal sign-off before finance can pay"
            className="w-56"
          />
        ),
      },
    ],
  },
  {
    id: "dot-alone",
    title: "Dot alone",
    body: "In ListRowMedia the row draws the dot alone. Wrap it in a preview card that shows the name, and show the name in peek or on the record's page.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Wrap the item in a preview card, so hovering the dot shows its name.",
        Specimen: () => <DotRow fill="half" state="In review" record="INV-2042" card />,
      },
      {
        verdict: "caution",
        caption: "Half and full dots differ only by fill, so peek or the page must name both.",
        Specimen: () => (
          <div className="flex w-full flex-col gap-related">
            <DotRow fill="half" state="In review" record="INV-2043" card />
            <DotRow fill="full" state="Approved" record="INV-2044" card />
          </div>
        ),
      },
    ],
  },
  {
    id: "people",
    title: "People",
    body: "Name one person or team with an entity. Use an inline item with an avatar group for a count of people.",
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
        Specimen: () => <Fact icon={UserIcon} label="Priya Shah" size="md" />,
      },
      {
        verdict: "do",
        caption: "Put the count beside the avatar group.",
        Specimen: () => <Reviewers size="md" />,
      },
    ],
  },
  {
    id: "size",
    title: "Size",
    body: "Use sm for metadata under a title and md in a details list. Omit size to take the surrounding text's size.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give every fact in one list the same size.",
        Specimen: () => (
          <Facts>
            <Due size="md" />
            <Priority />
          </Facts>
        ),
      },
      {
        verdict: "dont",
        caption: "Mixed sizes make one fact look more important than the other.",
        Specimen: () => (
          <Facts>
            <Due size="sm" />
            <Priority />
          </Facts>
        ),
      },
    ],
  },
  {
    id: "opening",
    title: "Opening something",
    body: "An item that opens something looks the same at rest. Render it as a link or trigger only where readers expect to open the value.",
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
            <Due size="md" />
            <Fact
              icon={Folder01Icon}
              label="Legal"
              size="md"
              render={<a href="#workspace-legal" />}
            />
          </Facts>
        ),
      },
    ],
  },
]
