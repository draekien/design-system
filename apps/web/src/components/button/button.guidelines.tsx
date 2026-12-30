import {
  ArrowRight02Icon,
  Delete02Icon,
  Download04Icon,
  MoreHorizontalIcon,
  StarIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "@tanstack/react-router"
import { Button, ButtonAddon, ButtonLink, type ButtonProps } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"
import { Spinner } from "@/components/spinner.tsx"
import { Switch } from "@/components/switch.tsx"
import type { GuidelineOption, Guidelines } from "../guideline.ts"
import { asProps, buttonColors } from "./button.specifications.tsx"
import { ButtonConfirm } from "./button-confirm.guidelines.tsx"
import { ButtonHold } from "./button-hold.guidelines.tsx"
import {
  ChipRow,
  Dialog,
  ExportButton,
  ExportIconButton,
  IconButton,
  Loading,
  RecordHeader,
  RecordMenu,
  ReminderCard,
  Row,
  Stack,
} from "./button-parts.guidelines.tsx"

type ButtonRank = (typeof buttonColors)[number]["name"]
type ButtonSize = NonNullable<ButtonProps["size"]>

const variants: Readonly<Record<ButtonRank, Omit<GuidelineOption, "name">>> = {
  primary: {
    use: "For the one action most people came to do.",
    Specimen: () => <Button>Send invoice</Button>,
  },
  secondary: {
    use: "For an action used often beside the primary one.",
    Specimen: () => <Button color="secondary">Save draft</Button>,
  },
  outline: {
    use: "For an action used on some visits, with an edge that shows where it is.",
    Specimen: () => <Button variant="outline">Preview</Button>,
  },
  ghost: {
    use: "For an action in a dialog, or in a bar or dense row where edges add clutter.",
    Specimen: () => <Button variant="ghost">Duplicate</Button>,
  },
  destructive: {
    use: "For an action that deletes, removes or voids something.",
    Specimen: () => <Button color="destructive">Void invoice</Button>,
  },
  "ghost destructive": {
    use: "For deleting, removing or voiding in a dialog, a bar or a row of ghost buttons.",
    Specimen: () => (
      <Button variant="ghost" color="destructive">
        Remove
      </Button>
    ),
  },
  inline: {
    use: "For an action inside a sentence.",
    Specimen: () => <Button variant="inline">Undo</Button>,
  },
  hero: {
    use: "For the one button on a page that asks the reader to start something.",
    Specimen: () => <Button variant="hero">Create workspace</Button>,
  },
}

const sizes: Readonly<Record<ButtonSize, Omit<GuidelineOption, "name">>> = {
  md: {
    use: "For pages, forms and dialogs; the default.",
    Specimen: ExportButton,
  },
  sm: {
    use: "For the header of a panel or card.",
    Specimen: () => <ExportButton size="sm" />,
  },
  icon: {
    use: "For an action drawn as an icon alone, beside md buttons.",
    Specimen: ExportIconButton,
  },
  "icon-sm": {
    use: "For a row's one action.",
    Specimen: () => <IconButton size="icon-sm" label="Show actions" icon={MoreHorizontalIcon} />,
  },
}

const propsByColor = new Map<string, string>(
  buttonColors.map((row) => [row.name, asProps(row.look)])
)

function options(
  record: Readonly<Record<string, Omit<GuidelineOption, "name">>>
): ReadonlyArray<GuidelineOption> {
  return Object.entries(record).map(([name, option]) => ({ name, ...option }))
}

export const buttonGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a button to run an action on the current page. To go to another page, use a link, or ButtonLink where it should look like a button.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use ButtonLink to go to another page, so it opens in a new tab like any link.",
        Specimen: () => (
          <ButtonLink variant="outline" render={<Link to="/playground/lockups/record-list" />}>
            View records
          </ButtonLink>
        ),
      },
      {
        verdict: "dont",
        caption: "A button that navigates is announced as a button and cannot open in a new tab.",
        Specimen: () => <Button variant="outline">View records</Button>,
      },
      {
        verdict: "do",
        caption: "Use a switch for a setting that is on or off and saves on press.",
        Specimen: () => (
          <Row>
            <span>Email reminders</span>
            <Switch aria-label="Email reminders" defaultChecked />
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "A button reading On does not say whether pressing it turns the setting off.",
        Specimen: () => <Button variant="outline">Email reminders: On</Button>,
      },
    ],
  },
  {
    id: "emphasis",
    title: "Emphasis",
    body: "Give a surface one primary, hero or filled destructive button, and step the others down by how often they are used.",
    options: options(variants).map((option) => ({
      ...option,
      name: propsByColor.get(option.name) ?? option.name,
    })),
    examples: [
      {
        verdict: "do",
        caption: "One primary button shows which action to take first.",
        Specimen: () => (
          <Row>
            <Button variant="outline">Preview</Button>
            <Button>Send invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "Two primary buttons leave the reader to rank the actions.",
        Specimen: () => (
          <Row>
            <Button>Preview</Button>
            <Button>Send invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "Use red only for the button that takes something away.",
        Specimen: () => (
          <Row>
            <Button variant="outline">Cancel</Button>
            <Button color="destructive">Void invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "Red on Cancel warns about the button that changes nothing.",
        Specimen: () => (
          <Row>
            <Button color="destructive">Cancel</Button>
            <Button>Save</Button>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "Beside chips, use a ghost button.",
        Specimen: () => <ChipRow variant="ghost" />,
      },
      {
        verdict: "caution",
        caption: "A small outline button beside chips can be read as another chip.",
        Specimen: () => <ChipRow variant="outline" />,
      },
    ],
  },
  {
    id: "label",
    title: "Label",
    body: "Name the action with one verb, at most one noun, and a count where one applies.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The label says what happens and to how many.",
        Specimen: () => <Button color="destructive">Void 2 invoices</Button>,
      },
      {
        verdict: "dont",
        caption: "A sentence is slower to read, and Click here names no action.",
        Specimen: () => <Button color="destructive">Click here to void these</Button>,
      },
      {
        verdict: "do",
        caption: "Answer a question with the verb, in sentence case.",
        Specimen: () => (
          <Dialog title="Discard this draft?" consequence="The 3 lines you added are lost.">
            <Button variant="ghost">Cancel</Button>
            <Button variant="ghost" color="destructive">
              Discard
            </Button>
          </Dialog>
        ),
      },
      {
        verdict: "dont",
        caption: "Yes and No make the reader go back to the question.",
        Specimen: () => (
          <Dialog title="Discard this draft?" consequence="The 3 lines you added are lost.">
            <Button variant="ghost">No</Button>
            <Button variant="ghost" color="destructive">
              Yes
            </Button>
          </Dialog>
        ),
      },
      {
        verdict: "do",
        caption: "End a label on its last word.",
        Specimen: ExportButton,
      },
      {
        verdict: "dont",
        caption: "A label that runs an action never ends in an ellipsis.",
        Specimen: () => <Button variant="outline">Export…</Button>,
      },
      {
        verdict: "do",
        caption: "Name a hold button for its action.",
        Specimen: ButtonHold,
      },
      {
        verdict: "dont",
        caption: "A hold button adds Hold to while held, so the resting label leaves it out.",
        Specimen: () => <Button color="destructive">Hold to delete</Button>,
      },
    ],
  },
  {
    id: "icons",
    title: "Icons and addons",
    body: null,
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A leading icon shows the kind of action; a trailing arrow goes to another page.",
        Specimen: () => (
          <Row>
            <Button variant="outline">
              <HugeiconsIcon icon={Download04Icon} data-icon="inline-start" />
              Export
            </Button>
            <ButtonLink render={<Link to="/playground/lockups/record-list" />}>
              View records
              <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
            </ButtonLink>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "Two icons compete with the label and widen the button.",
        Specimen: () => (
          <Button variant="outline">
            <HugeiconsIcon icon={Download04Icon} data-icon="inline-start" />
            Export
            <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
          </Button>
        ),
      },
      {
        verdict: "do",
        caption: "Put a count that belongs to the action in a ButtonAddon.",
        Specimen: () => (
          <Button variant="outline">
            Star
            <ButtonAddon>
              <HugeiconsIcon icon={StarIcon} />
              <Figure value={12000} />
              <span className="sr-only">stars</span>
            </ButtonAddon>
          </Button>
        ),
      },
      {
        verdict: "dont",
        caption: "A count written into the label reads as part of the action's name.",
        Specimen: () => <Button variant="outline">Star 12000</Button>,
      },
      {
        verdict: "do",
        caption: "Name an icon-only button with aria-label and a tooltip in the same words.",
        Specimen: ExportIconButton,
      },
    ],
  },
  {
    id: "size",
    title: "Size",
    body: null,
    options: options(sizes),
    examples: [
      {
        verdict: "do",
        caption: "Buttons in one group share a height.",
        Specimen: () => (
          <Row>
            <ExportIconButton />
            <Button>Send invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "Mixed heights in one group read as two ranks of control.",
        Specimen: () => (
          <Row touchTargets>
            <Button variant="outline" size="sm">
              Preview
            </Button>
            <Button>Send invoice</Button>
          </Row>
        ),
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: null,
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Beside a primary button, draw the destructive action as a ghost button.",
        Specimen: () => (
          <Row>
            <Button variant="ghost" color="destructive">
              Delete draft
            </Button>
            <Button>Send invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption:
          "Two filled buttons compete, so the reader cannot tell which one the surface is for.",
        Specimen: () => (
          <Row>
            <Button color="destructive">Delete draft</Button>
            <Button>Send invoice</Button>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "In a dialog, make every button a ghost button.",
        Specimen: () => (
          <Dialog title="Void INV-2041?" consequence="The customer is told it is void.">
            <Button variant="ghost">Cancel</Button>
            <Button variant="ghost" color="destructive">
              Void invoice
            </Button>
          </Dialog>
        ),
      },
      {
        verdict: "dont",
        caption: "Do not fill or outline a button inside a dialog.",
        Specimen: () => (
          <Dialog title="Void INV-2041?" consequence="The customer is told it is void.">
            <Button variant="outline">Cancel</Button>
            <Button color="destructive">Void invoice</Button>
          </Dialog>
        ),
      },
      {
        verdict: "do",
        caption: "At the end of a dialog, put Cancel first and the action last.",
        Specimen: () => (
          <Dialog title="Delete draft INV-2039?" consequence="The draft cannot be restored.">
            <Button variant="ghost">Cancel</Button>
            <Button variant="ghost" color="destructive">
              Delete draft
            </Button>
          </Dialog>
        ),
      },
      {
        verdict: "dont",
        caption: "The reader finishes at the last button, so Cancel there is pressed by mistake.",
        Specimen: () => (
          <Dialog title="Delete draft INV-2039?" consequence="The draft cannot be restored.">
            <Button variant="ghost" color="destructive">
              Delete draft
            </Button>
            <Button variant="ghost">Cancel</Button>
          </Dialog>
        ),
      },
      {
        verdict: "do",
        caption: "Show at most two actions in a card or bar, and put the rest in a menu.",
        Specimen: () => <RecordHeader actions={["Share", "Edit"]} more />,
      },
      {
        verdict: "dont",
        caption: "Four actions side by side make the reader compare all four.",
        Specimen: () => <RecordHeader actions={["Share", "Edit", "Pin", "Copy"]} more={false} />,
      },
      {
        verdict: "do",
        caption: "In a menu, put destructive actions last, after a divider.",
        Specimen: () => <RecordMenu items={["Edit", "Duplicate", "Delete"]} divided />,
      },
      {
        verdict: "dont",
        caption: "A destructive action between safe ones is easy to press by mistake.",
        Specimen: () => <RecordMenu items={["Edit", "Delete", "Duplicate"]} divided={false} />,
      },
    ],
  },
  {
    id: "intent",
    title: "Checking intent",
    body: "Check the person's intent once, before an action that cannot be undone, and give an action the same check everywhere.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "An icon-only button takes no hold or confirm, so open a dialog from it.",
        Specimen: () => (
          <Stack>
            <IconButton color="destructive" label="Delete draft" icon={Delete02Icon} />
            <Dialog title="Delete draft INV-2039?" consequence="The draft cannot be restored.">
              <Button variant="ghost">Cancel</Button>
              <Button variant="ghost" color="destructive">
                Delete draft
              </Button>
            </Dialog>
          </Stack>
        ),
      },
      {
        verdict: "dont",
        caption: "An icon-only button that deletes on the first press gives no chance to check.",
        Specimen: () => (
          <Row>
            <IconButton color="destructive" label="Delete draft" icon={Delete02Icon} />
            <span className="text-muted-foreground">Draft INV-2039 deleted</span>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "Hold or confirm when the label says everything the person needs.",
        Specimen: ButtonHold,
      },
      {
        verdict: "do",
        caption: "Confirm asks for a second press before the action runs.",
        Specimen: ButtonConfirm,
      },
      {
        verdict: "do",
        caption:
          "Run an action that can be undone at once, and offer Undo if nothing here reverses it.",
        Specimen: () => (
          <p>
            Invoice INV-2041 archived. <Button variant="inline">Undo</Button>
          </p>
        ),
      },
      {
        verdict: "dont",
        caption: "Asking before an action that can be undone adds a step.",
        Specimen: () => (
          <Dialog title="Archive INV-2041?" consequence="You can restore it later.">
            <Button variant="ghost">Cancel</Button>
            <Button variant="ghost">Archive</Button>
          </Dialog>
        ),
      },
      {
        verdict: "dont",
        caption: "A dialog already checks intent, so a hold button inside it checks twice.",
        Specimen: () => (
          <Dialog title="Delete draft INV-2039?" consequence="The draft cannot be restored.">
            <Button variant="ghost">Cancel</Button>
            <Button variant="ghost" color="destructive">
              Hold to delete
            </Button>
          </Dialog>
        ),
      },
    ],
  },
  {
    id: "running",
    title: "While it runs and after",
    body: null,
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Set loading to keep the label, and announce the work beside the button.",
        Specimen: Loading,
      },
      {
        verdict: "dont",
        caption: "A new label renames the button while it runs, and disabled drops its focus.",
        Specimen: () => (
          <Button disabled>
            <Spinner />
            Saving
          </Button>
        ),
      },
      {
        verdict: "do",
        caption: "State the result where the action started, with what changed and how many.",
        Specimen: () => (
          <Row>
            <Button variant="outline">Send reminders</Button>
            <span className="text-muted-foreground">Reminder sent for 3 invoices</span>
          </Row>
        ),
      },
      {
        verdict: "dont",
        caption: "Done does not say what changed or how many.",
        Specimen: () => (
          <Row>
            <Button variant="outline">Send reminders</Button>
            <span className="text-muted-foreground">Done</span>
          </Row>
        ),
      },
      {
        verdict: "do",
        caption: "Say why a button is unavailable and who can change that.",
        Specimen: () => (
          <Stack>
            <Button color="destructive" disabled>
              Void invoice
            </Button>
            <p className="text-pretty text-center text-muted-foreground">
              Only an admin can void it. Ask Mira Okafor.
            </p>
          </Stack>
        ),
      },
      {
        verdict: "caution",
        caption: "A disabled button with no reason leaves the person unable to continue.",
        Specimen: () => (
          <Button color="destructive" disabled>
            Void invoice
          </Button>
        ),
      },
    ],
  },
  {
    id: "width",
    title: "Width and touch",
    body: "On a touch screen, every button takes a full-height touch area.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Leave a button at the width of its label.",
        Specimen: () => <ReminderCard stretched={false} />,
      },
      {
        verdict: "dont",
        caption: "A stretched button draws more attention than the content it acts on.",
        Specimen: () => <ReminderCard stretched />,
      },
      {
        verdict: "do",
        caption: "Shorten a long label to a verb and a noun.",
        Specimen: () => <Button variant="outline">Download invoices</Button>,
      },
      {
        verdict: "dont",
        caption: "A label never wraps, so a long one is cut off in a narrow space.",
        Specimen: () => (
          <div className="w-32 overflow-clip rounded-lg border p-1">
            <Button variant="outline">Download all of this month's invoices</Button>
          </div>
        ),
      },
      {
        verdict: "do",
        caption: "Use md or icon where a finger is the main pointer.",
        Specimen: ExportButton,
      },
      {
        verdict: "caution",
        caption:
          "The touch areas of sm and icon-sm reach past their edges, so a touch screen needs a wider gap.",
        Specimen: () => (
          <Row touchTargets>
            <ExportButton size="sm" />
            <Button variant="outline" size="sm">
              Share
            </Button>
          </Row>
        ),
      },
    ],
  },
]
