# Design rules

Read before designing, building or changing a component, its composition or its usage docs, and before writing user-facing copy in a component or example.

## Scope

A rule here governs disclosure (what shows, what hides, how hidden data is revealed, how actions are ranked) or composition (assembling records into rows, cards, hover cards and rails; laying out list, detail and side-panel surfaces; grouping and ordering; permission-shaped data; loading, partial and error states; progressive disclosure; the feedback and result of an action; a record's progress toward done; a surface's default order; help at the point of use).

A rule applies at a single surface and the components inside it, never to a journey across several surfaces.

## Encoding a rule

Encode a layout rule through component composition and Base UI capabilities, so the layout the rule forbids cannot be composed from the parts.

Encode a behaviour rule, such as a key binding, as the default of a hook in `registry/hooks`; a component holds no state, effect, or key or pointer handler, except one that draws feedback on the component itself (ADR 0008).

Every part that holds content the consumer supplies is its own exported component that accepts `render`; no part takes another part or an icon through a prop. A string prop is not a part, and a control's own drawing, such as a check mark or a switch's track, is not content.

Every rule applies at every scale: the parts inside one component follow it as the components inside a lockup do, and every specimen, example and page on the docs site follows it as a lockup does. This is this design system's own decision.

Ship a component's usage guidance in its registry item's `docs` field and on the GitHub Pages site.

## Goals

Stories: every story.

A caller brings several goals to a surface, and the goals compete for its space; the surface ranks them by how many visits bring each, and every part takes the rank of the highest goal it serves. Ranking by visits follows the Pareto Principle; the ranks are this design system's own decision.

The surface is fast to scan: a caller finds the value its top goal needs by reading down the rank 1 edge and across to one rank 2 slot, and opens nothing; every lower goal shows its trigger on screen at rest.

A goal fewer visits bring is served at rank 3, 4 or 5, never by adding a rank 2 slot.

A surface's regions take ranks as its parts do: the head is rank 1, the properties summary rank 2, history and breakdown rank 3, and related records rank 5.

The four principles below serve this section; where they conflict, the reading that is faster to scan for the top goal wins.

## Principles

Stories: every story.

Four principles decide any case no rule covers, in this order: Quiet first, then Clear, Precise and Sleek; Goals settles a conflict between them. This is this design system's own decision.

| Principle | Rule | Test |
| --- | --- | --- |
| Quiet | Nothing draws at rest that the caller does not need at rest; a line, border, fill, control or hint the caller needs only sometimes is revealed on hover, focus or selection. This follows Cognitive Load and Selective Attention. | Remove the element at rest: if the caller loses nothing, it stays removed or becomes revealed. |
| Clear | Every value carries its meaning: a figure names its unit, a state shows its word, a control names its action. | A first-time reader names what the value is and its unit or state without a hover card. |
| Precise | Every part sits in the column and on the edge it belongs to. | The part shares a left edge or a baseline with the part above or below it. |
| Sleek | A container is no thicker than its contents need: 4px of padding around controls, 12px around content. | The container's padding and radius match one row of the container table under Radius. |

Clear overrules Quiet: never hide a unit, a state's word or an action's name to draw less, except a row action, which its row reveals on hover or focus.

## Sources

The evidence is [docs/references/ux-references.md](../references/ux-references.md).

Follow Linear first; consult Primer, Carbon, Geist, Stripe Apps and Saga only where Linear has no answer. This follows Jakob's Law.

A law from Laws of UX is a source for why a rule exists, never for its value: Fitts's Law backs a minimum hit area, and the 24px figure keeps its own source or is marked as this design system's own decision. A law never overrides a pattern from Linear or the other references.

Hover cards may hold links, following Linear over Primer; every hover card still has a keyboard route.

Every rule a component encodes cites its source row in the evidence; a rule with no source row is marked as this design system's own decision.

A row marked "Unverified" is not a source.

A rule in Goals and every section after it ends with `Stories:` and the lockup and experiment stories that need it, or states them once under its section's heading when every rule in the section has the same stories; a rule no story needs is not added (ADR 0006).

## Ranking information

Information takes one of five ranks, decided by what the caller came to the surface to decide rather than by what the server returns. This is this design system's own decision. Stories: every story.

| Rank | Holds | Shows | Component |
| --- | --- | --- | --- |
| 1 Subject | what the row is about: media, ID, name, a one-line description | always, at the start of the row or head | text, icon, status, entity |
| 2 Fact | one fact about the subject that the surface exists to compare, in its own table column or at the end of a list row: a state, a person, a figure | always, in its own slot | status, entity, figure, meter, relative time |
| 3 Explain | what a caller reads on some visits: purpose, breakdown, history, older entries | in place, one click away | expanded row, `Collapsible`, `Accordion`, "Show N more" |
| 4 Enrich | more about one named entity or property — a person, a service, an organisation, a stage, a truncated value | an overlay on that entity's or property's own trigger | hover card |
| 5 Elsewhere | everything about one record | the record's own surface; peek previews it read-only without leaving | link, peek |

A surface shows ranks 1 and 2 for every item before it shows rank 3 for any. Stories: list, table, record-card.

A collapsed group, section or row keeps its rank 1 and 2 on screen, as a collapsed catalogue group keeps its counts. Stories: list, table.

Rank 3 never holds content the caller reads on most visits: collapsing that costs a click every visit. Stories: list, table, record-card.

Name a component's parts for the rank they hold, never for a data field; a part takes any data ranked for it. Stories: every story.

A value may draw its media alone, such as a status dot or an entity's initials, only when its word is in the accessible name, a hover card on the media shows the word, and peek or the record's own page reaches it by keyboard, as Linear's status icon opens a card naming the stage. Stories: avatar, list.

A control may draw a symbol alone, such as a filter's operator ∪, only when its word is its accessible name, a tooltip on it shows the word, and the menu it opens lists each symbol beside its word. This is this design system's own decision; Linear draws the word. Stories: chip.

A person, team or organisation named as a value, such as an owner fact, is drawn as an `Entity`: their picture or initials, then their name. Each opens a hover card with their role or member count and their team, and links to their profile unless a row or card link surrounds it. Inside a sentence it is instead drawn as a 20px `Chip` holding a 16px `Avatar`, on the text's baseline. That chip is never a link: hovering or pressing it opens a popover holding their profile card, whose name links to their profile. A person card's own `CardName` and a hover card's heading stay text, because they already draw the avatar. This follows Geist Entity; the sentence chip is this design system's own decision. Stories: entity.

A narrow list or card truncates rank 1 and 2 values first, then abbreviates them, then hides the ones the caller marks hideable; a hidden value stays reachable at rank 3 or 5. A narrow table follows the rules under Tables. Stories: list, record-card.

Peek previews a read-only part of rank 5 without leaving the surface, and holds nothing rank 5 lacks: in a list, a floating card under the peeked row that leaves focus on the row; in a table, beside the table, under the row or in a drawer. Keeping the list in view follows Working Memory. Stories: list, table.

Peek opens with Space on the focused row, so a click on the row opens rank 5. Stories: list, table.

A drawer that shows peek returns focus to the row that opened it. Stories: list.

A description is one line after the name, in rank 1 and in a status or entity; it truncates and hides before the name does. Stories: list, record-card.

A row is selectable only when it draws a selection checkbox. Stories: list, table.

An action in a list row or table row is a ghost icon button, 24px, shown on row hover or focus and always on a touch screen; a toggle or a trigger whose popup is open stays shown. Its tooltip names the action and its key when it has one; a row with more than one action puts them in a menu behind one. This is this design system's own decision. Stories: list, table.

## Grouping and nesting

Stories: list, table.

A group header holds the group's name and its record count, and in a table its column sums; a collapsed group keeps them on screen. This follows Chunking.

A group header stays pinned to the top of the scroll area while its group's rows scroll under it.

An empty group is hidden.

Groups do not nest, and records nest one level deep: a record's child records are rank 3, collapsed by default, and drawn under it in its columns.

A parent row's child count is a rank 2 fact in its own column; the expand control is the chevron alone.

Sorting orders records within their group and child records within their parent; it never moves a record out of either.

← collapses an expanded group or parent and moves focus from a child row to its parent; → expands a collapsed one and moves focus from an expanded one to its first row.

→ and ← scroll a wide treegrid sideways on a row where they neither expand, collapse nor move focus; Shift+→ and Shift+← scroll it from any row.

## Selecting records

A group's checkbox selects every selectable record in the group, and shows mixed while only some are. Stories: list, table.

A parent's checkbox selects the parent only. Stories: table.

X and Shift+Space toggle selection on the focused row; Esc clears the selection once peek is closed. Stories: list, table.

Holding Space or Enter holds a hold button, as holding the pointer does; Esc cancels a hold or stops a hold or confirm button asking, and is not passed on. This is this design system's own decision. Stories: pending-changes.

While any record is selected, a selection bar fixed to the bottom of the viewport shows the count, at most two actions, a ⋯ menu holding the rest with destructive actions last after a divider, and Clear. Limiting the actions follows Hick's Law; the limit of two follows Geist Entity and Stripe Accordion. Stories: table.

Ctrl+A, or ⌘+A, selects every selectable record, including those in collapsed groups.

## Tables

Use a table when the caller compares values down a column, and a list when the caller scans for one record. Stories: list, table.

Every table column has a header naming it; a sortable header is a button, and one column is sorted at a time. Stories: table.

A fact draws in the same type, weight and alignment in every row, so the caller reads it as one group; numbers use tabular figures. In a table each fact is a column and numeric columns right-align. In a list only the checkbox, ID and media line up down the list; the facts sit at the end of the row, each as wide as its value between a minimum and a maximum, with the fact the story's top goal looks for last, on the row's right edge. Drawing a fact alike follows the Law of Similarity. The one exception is a state the story's top goal looks for, such as Overdue, which takes medium weight so it stands out; this follows the Von Restorff Effect. Stories: list, table.

A list or table opens with the sort, grouping and filter its story's top goal needs, so the caller changes no setting to reach it, as an invoice list opens with the earliest due date first. This follows Tesler's Law; the default for each surface is this design system's own decision. Stories: list, table.

A record with work left shows its progress as a figure with its unit in a rank 2 slot, such as Paid 60%, never as a bar alone. This follows the Goal-Gradient Effect and the Zeigarnik Effect. Stories: table.

A narrow table keeps every column and scrolls sideways, with the columns the caller pins, such as the name, held at its start or end; a column the caller marks hideable hides together with its header, and its value stays reachable at rank 3 or 5. This is this design system's own decision. Stories: table.

Under 28rem, a table whose rows are each read on their own draws each row as a card, with each value under its column's name; a table whose rows are compared keeps its columns. This is this design system's own decision. Stories: table.

A column of running text is at least 16rem wide until its row is a card, so a line of it stays readable. This is this design system's own decision. Stories: table.

A table's rows are compact, default or spacious, 36, 44 or 52px high, and never under 44px on a touch screen. This is this design system's own decision. Stories: table.

A selectable table's header checkbox selects every selectable record, and shows mixed while only some are. This is this design system's own decision. Stories: table.

No text in a table or in the states that replace it is centred: text is left-aligned and numbers right-aligned. This is this design system's own decision. Stories: table.

## Radius

Stories: every story.

A leaf control (button, input) takes `--radius-sm` (6px). A container of controls takes its controls' radius plus its padding. A container of content takes `--radius-lg` (10px) whatever its padding, and media in it runs to its edges, so no corner nests inside it. This is this design system's own decision.

The selection checkbox is the one leaf control below `--radius-sm`: it takes `--radius-checkbox` (5px) with a squircle corner where the browser supports `corner-shape`, and a round corner elsewhere. This is this design system's own decision.

A table row is square. A list row's tint is a leaf shape and takes `--radius-sm`. A card that clips a table with no padding is the one container whose corners its content follows.

Every radius derives from `--radius`, so `--radius: 0` makes every radius 0 and turns off nesting.

Circles (`rounded-full`) are exempt: status dots, initials and chips, which are pills unless `shape="badge"` gives them `--radius-sm`. A chip's `ChipAction` follows its shape. This is this design system's own decision.

A container's radius is a token:

| Container holds | Padding | Radius |
| --- | --- | --- |
| only controls, such as a selection bar or a menu | 4px | `--radius-lg` (10px) |
| content, such as a card, peek panel, hover card or dialog | 12px | `--radius-lg` (10px) |

A divider between controls in a bar is 16px tall with 4px on each side; a divider between items in a menu runs the menu's full width with 4px above and below.

## Spacing between components

Stories: every story.

The container sets the gap between its children by how the two neighbours relate. This follows the Law of Proximity; the values are this design system's own decision.

| Token | Neighbours | Value |
| --- | --- | --- |
| `--spacing-run` (`gap-run`) | the same component in a run, such as row after row | 0 |
| `--spacing-related` (`gap-related`) | parts of one record or one control, such as a status dot and its word | 0.5rem |
| `--spacing-section` (`gap-section`) | separate sections, such as two stacked lists | 1.5rem |
| `--spacing-page` (`gap-page`) | sections of a docs page, such as Story and Lockup | 3rem |

A button's addon is the one exception: it sits 12px before or after the label (`gap-related` and `ms-1` or `me-1`; 8px at size sm) and its icon 4px before its value (`gap-1`), so the addon reads as a second group inside the control and its icon and value as one figure. This is this design system's own decision. Stories: comparison-table.

## Cards

A card draws all its parts, `CardAside` included, inside one border, so the caller reads them as one record. This follows the Law of Common Region. Stories: record-card, summary-card, metric-card, popover-card.

A card draws facts about one entity, such as a person's team and open records, as bullets: an icon, then a value that names itself, such as 4 open records, with the property's name read by screen readers. It draws facts whose label is the information, such as two months' figures, labelled. This is this design system's own decision. Stories: popover-card, summary-card, metric-card.

A record card shows a picture only when its callers recognise records by their pictures. The picture goes in `CardMedia`, the first part of `CardSubject`. A summary card and a metric card have no picture. This is this design system's own decision. Stories: record-card.

`CardMedia` runs to the card's top and side edges inside its border, and the card's corner rounds its top corners. It is cropped to 16:9, or to 3:1 as the cover of a person card. Every card in a grid row then starts its ID at the same height. The 16:9 and 3:1 ratios are this design system's own decisions. Stories: record-card, profile-card.

A card whose subject is one person leads `CardSubject` with a 40px `Avatar`, before the name and their role. Under a cover, the avatar sits half over the cover's bottom edge with a 2px ring in the card colour, and a missing cover draws a cover generated from the person's seed, or an empty banner when there is no seed, because the avatar names the person. This is this design system's own decision. Stories: profile-card.

A card in a run of cards with pictures draws an empty 16:9 box when it has no picture to show. The box shows an image icon and one word: No picture when the record has none, Hidden when the caller may not see it, and Unavailable when it fails to load. A picture's alt text is empty unless the picture shows something the name does not. A person card's empty cover shows neither icon nor word, because the avatar names the person. The empty box is this design system's own decision. Stories: record-card, profile-card.

The top right of a card holds `CardAside`: a change, a status word, an icon or actions. `CardAside` sits beside the card's first part, which narrows to make room. The two never overlap. Every later part spans the card's full width. When the card has a picture, the picture keeps the full width and `CardAside` sits below it, beside the ID, or beside the avatar on a person card. This is this design system's own decision. Stories: record-card, metric-card, popover-card, profile-card.

`CardAside` holds at most two actions, then a ⋮ menu with the rest. Destructive actions go last in the menu, after a divider. The actions appear while the pointer is over the card, focus is inside it or its menu is open, and always show on a touch screen. As they appear, the always-shown items slide toward the card's middle over 150ms; they slide back as the actions hide. Reduced motion turns the slide off. `CardAside` reserves the width of both, so the part beside it never reflows. Applying the selection bar's two-action limit to the card, and ⋮ in place of ⋯, is this design system's own decision. Stories: record-card, popover-card.

A card's actions, its buttons and links, go in `CardAside`, never in `CardFooter`. `CardFooter` holds one muted line about the record, such as when it last changed. This is this design system's own decision. Stories: record-card, popover-card.

Text and icons that always show in `CardAside` take at most a third of the card's content width. The part beside `CardAside` keeps at least half. In a card 18rem or wider, actions are never cut off. 8px separates the always-shown items from the actions. Each action is 24px. On a touch screen its hit area grows to 44px around it without moving it, and actions sit 20px apart so their hit areas do not overlap. The limits and the 20px spacing are this design system's own decision. Stories: record-card, metric-card.

Text in `CardAside` truncates to one line and shows in full in a hover card. An icon shown alone names its meaning to screen readers and in a hover card. An icon button names its action in a tooltip. Menus and hover cards open 4px below their trigger, aligned to its start edge, or to its end edge when the window has no room. The placement is this design system's own decision. Stories: record-card, metric-card, popover-card.

A metric card leads with its figure at the top left, in the 24px semibold display type. Its change against the previous period sits in `CardAside`. The title and description follow below. This is this design system's own decision. Stories: metric-card.

Cards in a grid are 8px apart (`gap-related`). Bordered cards with no gap would draw doubled borders. This is this design system's own decision. Stories: record-card, metric-card.

A metric figure longer than 12 characters switches to compact notation, such as A$12B. Screen readers still read the full figure. The 12-character limit is this design system's own decision. Stories: metric-card.

When the previous figure is zero, the change has no percentage. Its slot draws a muted dash. The dash's hover card shows both periods' figures and says that a change from zero has no percentage. The dash is this design system's own decision. Stories: metric-card.

## Triggers

A trigger is a button or menu item that runs an action.

A trigger's label never ends in an ellipsis. This is this design system's own decision. Stories: every story.

A trigger's resting label is one verb and at most one noun or proper noun, with a count where one applies, such as Change role, Void 2 invoices or Remove Mira Okafor. This is this design system's own decision. Stories: every story.

A hold trigger shows the tooltip Press and hold on hover and keyboard focus, and its resting label never says Hold to. While held, and for about 2 seconds after a press released early, it reads Hold to and the verb, such as Hold to void. This is this design system's own decision. Stories: pending-changes.

A confirm trigger reads Confirm and the verb after the first press, such as Confirm commit. It returns to its resting label when focus leaves it, or 4 seconds after an unconfirmed pointer press. This is this design system's own decision. Stories: pending-changes.

An action that cannot be undone checks the person's intent before it runs. An action that can be undone runs on the first press, and offers Undo when no control on the same surface reverses it. This is this design system's own decision. Stories: pending-changes.

Check with a hold or a confirm when the label and the surface say everything the person needs, and give an action the same one everywhere its trigger has a text label. Check with a dialog when the person needs a consequence stated or has a choice to make. This is this design system's own decision. Stories: pending-changes.

An icon-only trigger takes neither a hold nor a confirm: where a text-labelled trigger would take one, it opens a popover or a dialog. This is this design system's own decision. Stories: pending-changes.

Never stack one check on another: when a dialog or a popover checks intent, its buttons, and the control that opens it, take neither a hold nor a confirm. This is this design system's own decision. Stories: pending-changes.

## Surfaces

Stories: every story.

A filled, outline or hero button has a lit surface at rest: a 1px light edge at the top and a 1px dark edge at the bottom inside its border, and on a hero button and a primary or secondary filled button a faint light gradient. It casts no shadow. A ghost or inline button has no lit surface, whatever its colour. This is this design system's own decision.

## Pressing

Stories: every story.

A button pressed with a pointer draws an inset shadow from its top edge, deepened on the edges nearest the point pressed. A press in the middle 35% of its width or height deepens neither edge on that axis, and a press with Space or Enter deepens no edge. The button does not move or tilt. This is this design system's own decision.

While pressed, a button also draws a disk of one flat colour, which grows from the point pressed until it covers the button and fades after release. The disk contrasts with the label: white under a dark label, black under a light one. A hold button draws no disk, so its fill is the only thing that grows across it. An inline, disabled or loading button has no press effect. This is this design system's own decision.

The press effect ends when the pointer leaves the button, and starts again if the pointer comes back while still held, except on a hold button, whose hold has ended. Under reduced motion a button grows no disk; it keeps the inset shadow and the pressed tint. This is this design system's own decision.

## Keycaps

Stories: list, table.

A key the caller can press is drawn as a `Kbd`, whose neutral fill and 2px bottom edge show at rest, the second exception to Quiet after a button's lit surface. Its squircle corner takes 8px, above a leaf control's `--radius-sm`, because a squircle at 6px reads as square. It casts no shadow. This is this design system's own decision.

Keys pressed together are one `KbdGroup`: one cap split into a segment for each key, 1px apart, with no plus sign. A `KbdGroup` of groups draws no cap and spaces them `gap-related`. This is this design system's own decision.

A cap presses down while its key is held, and its group sweeps once when the caller's action succeeds. This is this design system's own decision.

## Links

Stories: every story.

A link's line is a 1px bottom border, never `text-decoration`: in the text colour at 30% at rest and full on hover, as an inline button draws it. A link with no line at rest, such as a card's name or a person's name, draws the line in full on hover. A navigation item, a row link and a bullet show hover with their tint or text colour, and draw no line. This is this design system's own decision.

A link with a line is as high as its text, so the line sits under the words; its hit area is 24px, and 44px on a coarse pointer. This is this design system's own decision.

## Loading, results and help

While data loads, every rank 1 and 2 slot draws a placeholder at its loaded size, so no part moves when the data arrives; a control shows its pending state from the moment it is pressed. This follows the Doherty Threshold. Stories: list, table, record-card, metric-card.

An action ends by stating its result on the surface it started from, naming what changed and how many, such as Reminder sent for 3 invoices; a failed action states its error as the error rule under Rules adopted without a component yet says. When a failure leaves nothing on that surface, such as a save that sets a control back, an error toast in the corner the app sets states it. This follows the Peak-End Rule. Stories: table, bullet, popover-card, notification-settings.

Help sits on the control it explains: an icon-only control's tooltip names its action, and its key when it has one, and no surface depends on a separate guide to reach its primary action. This follows the Paradox of the Active User. Stories: list, table, bullet, record-card, popover-card.

A control, group or field draws no supporting text. Add one line only when it states what the caller cannot see on the surface and needs before acting: why a control is unavailable or data is withheld, and who can change that; a result that cannot be undone; or a format or limit the name cannot hold. Never write supporting text that repeats a name or heading, describes what does not change, or explains what the surface already shows. This follows Quiet; the cases allowed are this design system's own decision. Stories: every story.

## Rules adopted without a component yet

Every error or refusal states what went wrong, then how the caller fixes it; apologise only when the product itself failed. Stories: every story.

Draw surfaces in neutrals that may carry the accent's hue at chroma 0.04 or less, plus one full-chroma accent; the accent marks only what can be acted on, and a secondary button's fill, or a hovered or selected state, may carry a hue within 30° of the accent at chroma 0.04 or less. A person's picture, a photo or one generated from a seed, is exempt and may carry any hue at chroma 0.11 or less. This follows the Von Restorff Effect. Stories: every story.

Four status colours, info, success, warning and error, mark the state of a message or verdict, always beside its symbol and word. They never mark what can be acted on. This is this design system's own decision. Stories: every story.

Syntax highlighting in a code block is the one exception to monochrome. Stories: none; it governs the docs site's Code views, the one rule kept without a story.

Every mouse interaction has a keyboard route; every hit area is at least 24×24px. The minimum follows Fitts's Law; the 24px figure is from the Primer designer checklist. Stories: every story.

## Laws of UX tests

Stories: every story.

Each row checks one law from Laws of UX against the rule it backs: the micro test on a component's own parts, the macro test on the lockup or page that shows it. A row whose rule the surface has no part for passes as not applicable.

| Law | Rule it backs | Micro test | Macro test |
| --- | --- | --- | --- |
| Pareto Principle | Goals | Every part that serves the story's goal with `visits: "most"` is rank 1 or 2. | That goal is answered by reading the rank 1 edge and one rank 2 slot, opening nothing. |
| Cognitive Load, Selective Attention | Principles: Quiet | Remove each part drawn at rest: if the story loses nothing, the part fails. | At rest the page draws nothing the story's `neverNeeds` names. |
| Jakob's Law | Sources | Every key, hover and menu behaviour cites a source row, Linear before the others, or is marked as this design system's own decision. | Every key the page answers to matches the cited row, such as Space for peek and X for selection. |
| Law of Proximity | Spacing between components | Every gap between the component's parts is `gap-run` or `gap-related`, as the spacing table assigns, or the button addon exception beneath it. | Separate sections are `gap-section` apart, and every part of a record sits inside that record's row or card. |
| Chunking | Grouping and nesting: the group header | A group header holds the group's name and record count, and in a table its column sums. | Collapse every group: each still shows its name and count, and in a table its sums. |
| Hick's Law | Selecting records: the selection bar | A bar or `CardAside` shows at most two actions, then a menu. | No bar, row or card on the page shows more than two actions outside a menu; a segmented group or select that picks one value counts as one control. |
| Fitts's Law | Rules adopted without a component yet: hit areas | Every control's hit area is at least 24×24px. | At the narrowest width with a coarse pointer, no two hit areas overlap. |
| Von Restorff Effect | Rules adopted without a component yet: one accent colour | The accent colour appears at full chroma only on a part that can be acted on, or on the focus ring; a status colour appears only beside its symbol and word. | Every element in a screenshot of the page with chroma above 0.04 can be acted on, is a person's picture, or is a status mark beside its symbol and word. |
| Doherty Threshold | Loading, results and help: loading | Render the component in its `loading` fixture state: every rank 1 and 2 slot has a placeholder, and a pressed control shows its pending state. | Switch the lockup from `loading` to `loaded`: no part moves. |
| Peak-End Rule | Loading, results and help: results | Run each action: success names what changed and how many; failure follows the error rule. | After each action its result shows on the surface it started from. |
| Paradox of the Active User | Loading, results and help: help | Every icon-only control has a tooltip naming its action, and its key when it has one. | The story's primary action completes with no link to a separate guide. |
| Tesler's Law | Tables: default order | With no sort, grouping or filter set, the component orders records as the story's top goal needs. | Open the lockup with no search params: the records the top goal needs come first. |
| Goal-Gradient Effect, Zeigarnik Effect | Tables: progress | A progress part draws a figure with its unit, never a bar alone. | Every record with work left shows its progress in its own column, or at rank 3 or 5 where a narrow table hides that column. |
| Law of Similarity | Tables: a fact draws the same in every row | A fact part draws every value in the same type, weight and alignment, except a state the story's top goal looks for, which takes medium weight. | Down each table column, values share one edge: the left for text, the right for numbers. Down a list, the checkbox, ID, media and last fact each share one edge. |
| Law of Common Region | Cards: one border | Every part of the card, `CardAside` included, sits inside its border. | In a grid, no part of one card sits outside its own border. |
| Working Memory | Ranking information: peek | Peek opens without removing the list from view, or in a drawer that returns focus to its row. | With peek open at the page's widest width, the row that opened it stays visible. |
