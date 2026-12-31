import { LinkSquare02Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ListRow, ListRowAction, ListRowFact } from "@/components/list.tsx"
import { Spinner } from "@/components/spinner.tsx"
import type { Guidelines } from "../guideline.ts"
import { invoices, revealed } from "./list-data.specifications.tsx"
import { Group } from "./list-groups.specifications.tsx"
import {
  CopyAction,
  Frame,
  Money,
  Peek,
  RecordLink,
  Select,
  State,
} from "./list-parts.specifications.tsx"
import {
  ActionRow,
  ByState,
  ComparedList,
  ComparedTable,
  DatedRow,
  EditAction,
  EveryField,
  HiddenFacts,
  Invoices,
  LoadingRows,
  MixedOrder,
  OneStatePicture,
} from "./list-specimens.guidelines.tsx"

export const listGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a list when people scan records to find one and open it. Use a table when they compare values down a column.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use a list to find one record by its name and a fact or two.",
        Specimen: Invoices,
      },
      {
        verdict: "do",
        caption: "Use a table to compare figures, each under a header.",
        Specimen: ComparedTable,
      },
      {
        verdict: "dont",
        caption: "Facts in a list have no header or shared column, so figures are hard to compare.",
        Specimen: ComparedList,
      },
    ],
  },
  {
    id: "row-content",
    title: "What a row holds",
    body: "Give each row its name and at most eight facts, one value in each. Put the fact people look for first at the end of the row.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give every row the same facts in the same order.",
        Specimen: Invoices,
      },
      {
        verdict: "dont",
        caption: "A changed order makes people read each row to find the amount.",
        Specimen: MixedOrder,
      },
      {
        verdict: "do",
        caption: "Draw a state before the name, and show its word on hover.",
        Specimen: OneStatePicture,
      },
      {
        verdict: "dont",
        caption: "Facts that do not help find the record squeeze the name.",
        Specimen: EveryField,
      },
    ],
  },
  {
    id: "narrow",
    title: "Narrow lists",
    body: "Mark the values a narrow list can shorten or drop. A dropped value must also be in peek or on the record's page.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Hide a secondary date so the name keeps its room.",
        Specimen: () => <DatedRow narrow="hide" />,
      },
      {
        verdict: "dont",
        caption: "Keeping every value cuts off the name people scan for.",
        Specimen: () => <DatedRow narrow="keep" />,
      },
    ],
  },
  {
    id: "controls",
    title: "Selection, peek and actions",
    body: "Controls appear on row hover or focus, and always on a touch screen. Draw a checkbox only where something can be done with the selection.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Offer one action, so the row stays quick to scan.",
        Specimen: () => (
          <ActionRow name="Harbour Print and Co" className="max-w-72">
            <CopyAction />
          </ActionRow>
        ),
      },
      {
        verdict: "dont",
        caption: "Two actions take width from the name; put them in a menu.",
        Specimen: () => (
          <ActionRow name="Harbour Print and Co" className="max-w-72">
            <EditAction />
            <CopyAction />
          </ActionRow>
        ),
      },
      {
        verdict: "do",
        caption: "Put several actions in a menu behind one button.",
        Specimen: () => (
          <ActionRow>
            <ListRowAction label="Show actions">
              <HugeiconsIcon icon={MoreHorizontalIcon} />
            </ListRowAction>
          </ActionRow>
        ),
      },
      {
        verdict: "do",
        caption: "Keep the click for opening the record, and give preview its own button.",
        Specimen: () => (
          <Frame>
            <ListRow className={revealed}>
              <Select />
              <RecordLink name="Harbour Print" />
              <Peek />
            </ListRow>
          </Frame>
        ),
      },
      {
        verdict: "caution",
        caption: "A link drawn as the action must go somewhere the row's own click does not.",
        Specimen: () => (
          <ActionRow>
            <ListRowAction label="Open payment" render={<a href="#payment" />}>
              <HugeiconsIcon icon={LinkSquare02Icon} />
            </ListRowAction>
          </ActionRow>
        ),
      },
    ],
  },
  {
    id: "groups",
    title: "Groups",
    body: "Group rows that share one value, such as their state. Groups do not nest.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep the count on the header, so a collapsed group still says its size.",
        Specimen: () => <ByState />,
      },
      {
        verdict: "dont",
        caption: "An empty group takes a row and offers nothing to open.",
        Specimen: () => <ByState empty />,
      },
      {
        verdict: "do",
        caption: "Name the state once on the header instead of on every row.",
        Specimen: () => (
          <Frame label="Overdue invoices">
            <Group
              name="Overdue"
              fill="half"
              records={[
                ["INV-2041", "Harbour Print"],
                ["INV-2042", "Northside"],
              ]}
            />
          </Frame>
        ),
      },
      {
        verdict: "dont",
        caption: "A state repeated down every row adds words and tells the rows apart less.",
        Specimen: () => (
          <Frame label="Overdue invoices">
            {invoices.map((invoice) => (
              <ListRow key={invoice.id}>
                <RecordLink code={invoice.id} name={invoice.name}>
                  <ListRowFact>
                    <State name="Overdue" fill="half" />
                  </ListRowFact>
                </RecordLink>
              </ListRow>
            ))}
          </Frame>
        ),
      },
    ],
  },
  {
    id: "loading-missing",
    title: "Loading and missing values",
    body: "Draw loading rows from the same parts as loaded rows, and set aria-busy on the List. Say why a value is missing once, outside the list.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Placeholder rows keep the layout still when the records arrive.",
        Specimen: LoadingRows,
      },
      {
        verdict: "dont",
        caption: "A lone spinner leaves the layout to jump when the records arrive.",
        Specimen: () => <Spinner />,
      },
      {
        verdict: "do",
        caption: "Name the reason and who can grant access.",
        Specimen: HiddenFacts,
      },
      {
        verdict: "dont",
        caption: "A zero in place of a hidden amount reads as a real figure.",
        Specimen: () => (
          <Frame>
            {invoices.map((invoice) => (
              <ListRow key={invoice.id}>
                <RecordLink name={invoice.name}>
                  <ListRowFact>
                    <Money value={0} />
                  </ListRowFact>
                </RecordLink>
              </ListRow>
            ))}
          </Frame>
        ),
      },
    ],
  },
]
