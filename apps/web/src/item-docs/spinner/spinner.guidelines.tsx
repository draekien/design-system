import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { Spinner } from "@/components/spinner.tsx"
import type { Guidelines } from "../guideline.ts"
import { Reminders, Working } from "./spinner-parts.guidelines.tsx"

export const spinnerGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a spinner while work of unknown length runs and there is nothing to show for it yet. A button and a switch draw their own waiting state. Records loading into a list, table or card draw placeholders, not a spinner.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Show it beside the words for work the person started or is waiting on.",
        Specimen: () => <Working>Saving invoice INV-2041</Working>,
      },
      {
        verdict: "dont",
        caption: "A ring alone does not say what the person is waiting for.",
        Specimen: () => <Spinner />,
      },
      {
        verdict: "do",
        caption: "Set loading on a button that runs the work.",
        Specimen: () => <Button loading>Send invoice</Button>,
      },
      {
        verdict: "dont",
        caption: "A spinner inside a button widens it and moves its label.",
        Specimen: () => (
          <Button>
            <ButtonMedia>
              <Spinner />
            </ButtonMedia>
            <ButtonLabel>Send invoice</ButtonLabel>
          </Button>
        ),
      },
      {
        verdict: "do",
        caption: "Set pending on a switch while its change saves.",
        Specimen: () => <Reminders doubled={false} />,
      },
      {
        verdict: "dont",
        caption: "A second spinner beside a pending switch reports one save twice.",
        Specimen: () => <Reminders doubled />,
      },
    ],
  },
  {
    id: "words",
    title: "Words",
    body: "Name the work and the record it changes. When it ends, say what changed in the same place.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Say what is being worked on, so the wait has a subject.",
        Specimen: () => <Working>Sending 3 reminders</Working>,
      },
      {
        verdict: "dont",
        caption: "Please wait could be about anything on the page.",
        Specimen: () => <Working>Please wait</Working>,
      },
      {
        verdict: "do",
        caption: "Replace the spinner and its words with the result.",
        Specimen: () => <p>Reminder sent for 3 invoices</p>,
      },
      {
        verdict: "dont",
        caption: "A spinner left beside the result reads as work still running.",
        Specimen: () => <Working>Reminder sent for 3 invoices</Working>,
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: "A spinner is a block with no margin, so lay it out with its words in a flex row.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Put it before the words, centered on them, with a small gap.",
        Specimen: () => <Working>Exporting invoices</Working>,
      },
      {
        verdict: "dont",
        caption: "Set in running text it takes a line of its own and splits the sentence.",
        Specimen: () => (
          <div className="text-center">
            Exporting
            <Spinner className="mx-auto" />
            invoices
          </div>
        ),
      },
    ],
  },
  {
    id: "size-and-color",
    title: "Size and color",
    body: "Set only the size and the color. The ring stays 2px wide at any size.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep it near the height of the text beside it.",
        Specimen: () => <Working className="text-muted-foreground">Saving draft</Working>,
      },
      {
        verdict: "dont",
        caption: "A large ring draws more attention than the work it reports.",
        Specimen: () => (
          <Working className="text-muted-foreground" spinner="size-14">
            Saving draft
          </Working>
        ),
      },
      {
        verdict: "do",
        caption: "Let it take the color of its words.",
        Specimen: () => <Working>Importing contacts</Working>,
      },
      {
        verdict: "dont",
        caption: "An accent ring draws the eye as something to press would.",
        Specimen: () => <Working spinner="text-primary">Importing contacts</Working>,
      },
    ],
  },
]
