import type { Guidelines } from "../guideline.ts"
import { OpenPopover, WatcherNames, Watchers } from "./popover-open.specifications.tsx"

export const popoverGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a popover for content or controls about one value or control that the reader asks for by pressing it. For short help, use a rich tooltip; for a hover card holding only links, use a preview card.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Open from the count, so the list answers who it counts.",
        Specimen: () => (
          <OpenPopover trigger="2 watchers">
            <Watchers />
          </OpenPopover>
        ),
      },
      {
        verdict: "dont",
        caption: "A label such as More does not say what the popover holds.",
        Specimen: () => (
          <OpenPopover trigger="More">
            <Watchers />
          </OpenPopover>
        ),
      },
    ],
  },
  {
    id: "title",
    title: "Title",
    body: "Name the surface with a title. Where the content names itself, such as a card, give the surface an aria-label instead.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "State what the list is and how long it is.",
        Specimen: () => (
          <OpenPopover trigger="2 watchers">
            <Watchers />
          </OpenPopover>
        ),
      },
      {
        verdict: "dont",
        caption: "Text with no title or aria-label leaves the dialog unnamed.",
        Specimen: () => (
          <OpenPopover trigger="2 watchers">
            <p>Told when the record changes.</p>
            <WatcherNames />
          </OpenPopover>
        ),
      },
    ],
  },
]
