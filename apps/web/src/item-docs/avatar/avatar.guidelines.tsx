import { AvatarGroup } from "@/components/avatar.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { Row } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { AvatarGroupPopover } from "./avatar.group-popover.example.tsx"
import { avatarShapes, avatarSizes } from "./avatar.specifications.tsx"
import { Named, Person, Watchers } from "./avatar-parts.specifications.tsx"

export const avatarGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use an avatar to mark a person or team next to their name, or a group of them that opens their names. To show a name as a value, use an entity.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Draw the name beside the avatar.",
        Specimen: () => <Named initials="MO" name="Mira Okafor" />,
      },
      {
        verdict: "dont",
        caption: "Initials alone leave the reader to guess who is meant.",
        Specimen: () => <Person initials="MO" />,
      },
      {
        verdict: "do",
        caption: "Use an entity when the person also needs a role or team.",
        Specimen: () => (
          <Entity>
            <EntityMedia>MO</EntityMedia>
            <EntityName>Mira Okafor</EntityName>
            <EntityDescription>Security lead</EntityDescription>
          </Entity>
        ),
      },
    ],
  },
  {
    id: "shape",
    title: "Shape",
    body: "The shape says what kind of thing the avatar stands for. Keep it the same everywhere that person or team appears.",
    options: avatarShapes.map(({ shape, use, initials, seed }) => ({
      name: shape,
      use,
      Specimen: () => <Person initials={initials} shape={shape} size="lg" seed={seed} />,
    })),
    examples: [
      {
        verdict: "do",
        caption: "Draw a team as a square and a person as a circle.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Named initials="ST" name="Security team" size="lg" seed="team_1014" shape="square" />
            <Named initials="PS" name="Priya Shah" size="lg" seed="usr_1000" />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A team drawn as a circle reads as one more person.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Named initials="ST" name="Security team" size="lg" seed="team_1014" />
            <Named initials="PS" name="Priya Shah" size="lg" seed="usr_1000" />
          </div>
        ),
      },
    ],
  },
  {
    id: "generated-picture",
    title: "Generated picture",
    body: "Pass seed so people with no picture look different from each other. Use a value that never changes, such as their id.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Seed by id, so two people with the same initials differ.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Named initials="MO" name="Mira Okafor" size="lg" seed="usr_1000" />
            <Named initials="MO" name="Milan Ortiz" size="lg" seed="usr_1014" />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "With no seed, two people with the same initials look identical.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Named initials="MO" name="Mira Okafor" size="lg" />
            <Named initials="MO" name="Milan Ortiz" size="lg" />
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "Seeding by name gives the same person a new picture after a rename.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <Named initials="MO" name="Mira Okafor" size="lg" seed="Mira Okafor" />
            <Named initials="MC" name="Mira Chen, renamed" size="lg" seed="Mira Chen" />
          </div>
        ),
      },
    ],
  },
  {
    id: "size",
    title: "Size",
    body: "Use the default inside a line of metadata and lg where the person is the value, as an entity draws it. In a group, set the size on the group.",
    options: avatarSizes.map(({ size, use }) => ({
      name: size,
      use,
      Specimen: () => <Person initials="MO" size={size} seed="usr_1000" />,
    })),
    examples: [
      {
        verdict: "do",
        caption: "Set size on AvatarGroup to draw every avatar at lg.",
        Specimen: () => <Watchers count={3} size="lg" />,
      },
      {
        verdict: "dont",
        caption: "A size on an avatar inside a group does nothing.",
        Specimen: () => (
          <AvatarGroup>
            <Person initials="MO" size="lg" seed="usr_MO" />
            <Person initials="JL" size="lg" seed="usr_JL" />
            <Person initials="AR" size="lg" seed="usr_AR" />
          </AvatarGroup>
        ),
      },
    ],
  },
  {
    id: "groups",
    title: "Groups",
    body: "Render a group as a trigger that opens the names, and give it a label such as the count. Its avatars are hidden from screen readers.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Open a list of names from the group.",
        Specimen: AvatarGroupPopover,
      },
      {
        verdict: "caution",
        caption: "A group that opens nothing needs the names beside it.",
        Specimen: () => (
          <Row>
            <Watchers count={3} />
            <span>Mira, Jonas and Aisha</span>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "A high max draws a long run of initials that still names nobody.",
        Specimen: () => <Watchers count={8} max={8} />,
      },
    ],
  },
]
