import { entityNameLine } from "../../lockups/shared/lockup.styles.ts"
import type { Accessibility } from "../accessibility.ts"
import { MediaRow, Named } from "./entity-parts.specifications.tsx"

function Owner(): React.ReactElement {
  return <Named name="Mira Okafor" initials="MO" />
}

export const entityAccessibility: Accessibility = {
  cases: [
    "Hear who a record names",
    "Hear the detail that follows the name, such as a team",
    "Hear who a row means when only the initials are drawn",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against what is behind it. Measured on the default theme's page background, with no picture or seed.",
      examples: [
        {
          Specimen: Owner,
          text: "Name and initials",
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Text", foreground: "muted-foreground", background: "muted" },
          ],
        },
        {
          Specimen: () => <Named name="Priya Shah" initials="PS" description="Finance" />,
          text: "Description",
          measures: [{ term: "Text", foreground: "muted-foreground", background: "background" }],
        },
      ],
    },
    {
      title: "Keyboard focus",
      body: "An entity takes no focus and has no keys. Where the media is drawn alone, peek or the record's page must show keyboard users the name.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The media and text grow with the text size. A name or description that does not fit truncates, and screen readers still read it in full.",
      examples: [],
    },
  ],
  labelling: {
    body: "The media is hidden from screen readers, including a picture's alt text, so EntityName names the entity. An entity has no role, so its text is read as written. Inside a link, the name and description join the link's name.",
    examples: [
      { role: "text", name: "Mira Okafor", Specimen: Owner },
      {
        role: "text",
        name: "Priya Shah Finance",
        Specimen: () => <Named name="Priya Shah" initials="PS" description="Finance" />,
      },
      {
        role: "link",
        name: "Security team 6 members",
        Specimen: () => (
          <a href="#security" className={entityNameLine}>
            <Named name="Security team" initials="ST" shape="square" description="6 members" />
          </a>
        ),
      },
      {
        role: "link",
        name: "Mira Okafor INV-2041",
        Specimen: () => <MediaRow name="Mira Okafor" initials="MO" record="INV-2041" />,
      },
    ],
  },
}
