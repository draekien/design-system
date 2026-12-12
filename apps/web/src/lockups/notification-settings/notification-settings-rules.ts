import type { Rule, StoryGoal } from "../../playground/rule-notes.tsx"
import type { notificationSettingsStory } from "./notification-settings-story.ts"

export const notificationSettingsRules: ReadonlyArray<
  Rule<StoryGoal<typeof notificationSettingsStory>>
> = [
  {
    rule: "Each setting shows On or Off beside its switch, so the reader sees which are on without reading colour.",
    detail:
      "Each setting's switch draws On or Off in Muted Ink before its track, and an on track fills Signal Orange, so the value reads in greyscale.",
    source:
      "Design rules: Clear principle (a state shows its word); DESIGN.md: a state is never colour alone",
    serves: "See which settings are on",
  },
  {
    rule: "The settings sit in one card under the record they belong to, under one heading the labels finish.",
    detail:
      "The card's subject is the record's ID and name; under it the heading Email me when names the group, and each label finishes the sentence, such as Someone comments, so no label repeats the heading's words.",
    source:
      "Design rules: Spacing between components (parts of one record); Law of Common Region test",
    serves: "Know what a setting does before turning it on",
  },
  {
    rule: "A setting's label says what turning it on does, and the whole label toggles its switch.",
    detail:
      "Each setting is one row at least 44px high: the label on the left and the switch at the right end; pressing anywhere on the label toggles the switch, and the label is the switch's accessible name.",
    source: "Design rules: a control names its action; Fitts's Law test",
    serves: "Turn one setting on or off",
  },
  {
    rule: "A setting saves as soon as it is pressed, with no Save button and no confirm dialog.",
    detail:
      "Pressing a switch changes its value at once and saves it; while the save runs the thumb turns into a spinner and further presses are ignored, and a polite live region says saving, then the new value and saved, such as on, saved; the switch announces its own name and value.",
    source:
      "notification-settings-story.ts neverNeeds; Design rules: Loading, results and help (Doherty Threshold)",
    serves: "Turn one setting on or off",
  },
  {
    rule: "When a save fails, the switch goes back and a toast says what failed, why, and offers Try again.",
    detail:
      "A failed save sets the switch back to its saved value with no mark of its own; an error toast in the bottom-end corner names the record, the setting and the value that did not save, such as Couldn't turn on emails for REC-104 when someone comments, says why, and offers Try again, which saves the same value again. The toast stays until it is closed or Try again is pressed, and screen readers hear it after what they are reading. In the lockup, the first save of Someone comments fails.",
    source:
      "Design rules: an action states its result, and a failure that leaves nothing on the surface states it in a toast; an error states what went wrong, then how to fix it",
    serves: "Know when a change did not save",
  },
  {
    rule: "A setting the reader cannot change is dimmed, with one line under it saying why.",
    detail:
      "A setting the workspace admin turned off draws its switch at 50% opacity with no hover or motion, and one line in Muted Ink under the label says who turned it off; the line is the switch's description.",
    source:
      "notification-settings-story.ts; Design rules: supporting text states why a control is unavailable and who can change that",
    serves: "Know why a setting cannot change",
  },
  {
    rule: "When the reader may only view the settings, every switch is read-only with a lock, and one line names who can change them.",
    detail:
      "A reader who may not change the record's settings sees every switch read-only at full opacity with a lock before its On or Off, and one line under the settings, which describes the whole group, names the record's owner as the person who can; a setting the admin turned off keeps its own reason.",
    source: "DESIGN.md: Missing fact (the reason a fact is missing is stated once)",
    serves: "Know why a setting cannot change",
  },
  {
    rule: "When a setting fails to load, its slot says Unavailable and the rest stay usable.",
    detail:
      "A setting whose value fails to load says Unavailable where its switch would be; one line under the settings says which failed and offers Retry, and the other settings stay usable.",
    source:
      "Design rules: an error states what went wrong, then how to fix it; DESIGN.md: Missing fact",
    serves: "all",
  },
  {
    rule: "While the settings load, each label shows and a placeholder holds its switch's place.",
    detail:
      "While the values load, every label shows and a placeholder bar the width of a switch and its word holds each switch's place, so nothing moves when they arrive.",
    source: "Design rules: Loading, results and help (Doherty Threshold)",
    serves: "all",
  },
  {
    rule: "When the settings fail to load, the message says what failed and offers Retry.",
    source: "Design rules: an error states what went wrong, then how to fix it",
    serves: "all",
  },
]
