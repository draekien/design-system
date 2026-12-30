import { Chip } from "@/components/chip.tsx"
import { Status, StatusMedia, StatusName } from "@/components/status.tsx"
import { Row } from "../button/button-parts.guidelines.tsx"
import type { Guidelines } from "../guideline.ts"
import { statusFills } from "./status.specifications.tsx"
import { DotRow, State } from "./status-parts.specifications.tsx"

export const statusGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a status for the state a record is in, such as its place in an approval. For a tag or category, use a chip.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name the state a record has reached.",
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
    ],
  },
  {
    id: "fill",
    title: "Fill",
    body: "Choose the fill by how far the record has moved. The dot takes no status color, so fill and name carry the state.",
    options: statusFills.map(({ fill, use, name }) => ({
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
    title: "Name",
    body: "Always include StatusName. The dot is hidden from screen readers and means nothing on its own.",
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
            <Status>
              <StatusMedia fill="half" />
            </Status>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "A step number does not say what the record is waiting for.",
        Specimen: () => (
          <Status>
            <StatusMedia fill="half" />
            <StatusName>Step 2</StatusName>
          </Status>
        ),
      },
    ],
  },
  {
    id: "description",
    title: "Description",
    body: "Add StatusDescription for one short detail, such as a date. It truncates before the name does.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep the detail short enough to read in full.",
        Specimen: () => <State fill="half" name="In review" description="since 3 Oct" />,
      },
      {
        verdict: "dont",
        caption: "A long sentence is cut off, so the reader misses its end.",
        Specimen: () => (
          <State
            fill="half"
            name="In review"
            description="waiting on legal sign-off before finance can pay"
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
        caption: "Wrap the status in a preview card, so hovering the dot shows its name.",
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
]
