---
name: design-system
description: Ranked, data-dense record components on Base UI, distributed as a shadcn registry.
colors:
  signal-orange: "oklch(0.6895 0.181 45.98)"
  signal-ring: "oklch(0.64 0.2 40)"
  alert-red: "oklch(0.49 0.208 27.5)"
  ink: "oklch(0.145 0 0)"
  paper: "oklch(0.985 0 0)"
  sheet: "oklch(1 0 0)"
  quiet-grey: "oklch(0.967 0.001 286.375)"
  button-grey: "oklch(0.925 0.003 286)"
  slate-ink: "oklch(0.21 0.006 285.885)"
  muted-ink: "oklch(0.49 0.012 286)"
  hairline: "oklch(0.925 0.003 286)"
  control-edge: "oklch(0.62 0.012 286)"
  info: "oklch(0.945 0.03 250)"
  info-foreground: "oklch(0.48 0.11 255)"
  success: "oklch(0.95 0.045 155)"
  success-foreground: "oklch(0.46 0.09 155)"
  warning: "oklch(0.955 0.055 88)"
  warning-foreground: "oklch(0.49 0.095 68)"
  error: "oklch(0.945 0.03 18)"
  error-foreground: "oklch(0.5 0.14 22)"
  streak-white: "oklch(1 0 0 / 28%)"
  lit-sheen: "oklch(1 0 0 / 9%)"
  lit-edge-top: "oklch(1 0 0 / 22%)"
  lit-edge-bottom: "oklch(0 0 0 / 5%)"
  press-shadow: "oklch(0 0 0 / 20%)"
  state-hover: "oklch(0.145 0 0 / 4%)"
  state-active: "oklch(0.145 0 0 / 7%)"
  art-avatar-start: "oklch(0.86 0.11 var(--art-hue-1))"
  art-avatar-mid: "oklch(0.77 0.11 var(--art-hue-2))"
  art-avatar-end: "oklch(0.68 0.11 var(--art-hue-3))"
  art-surface: "oklch(0.96 0.05 var(--art-hue-1))"
  art-tone-1: "oklch(0.86 0.11 var(--art-hue-1))"
  art-tone-2: "oklch(0.76 0.11 var(--art-hue-2))"
  art-tone-3: "oklch(0.66 0.11 var(--art-hue-3))"
typography:
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
  hint:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.27
  micro:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  hint: "4px"
  checkbox: "5px"
  sm: "6px"
  lg: "10px"
  2xl: "18px"
  panel: "34px"
  full: "9999px"
spacing:
  run: "0px"
  related: "8px"
  section: "24px"
  page: "48px"
  hit-min: "24px"
  hit-coarse: "44px"
  hit-outset: "10px"
  hit-coarse-gap: "20px"
  row: "44px"
  row-compact: "36px"
  row-spacious: "52px"
  row-inset: "8px"
  list-id-min: "64px"
  list-id-max: "96px"
  list-name-min: "96px"
  list-name-max: "320px"
  list-fact-min: "32px"
  list-fact-max: "192px"
  peek: "352px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  button-secondary:
    backgroundColor: "{colors.button-grey}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  button-destructive:
    backgroundColor: "{colors.alert-red}"
    textColor: "{colors.page}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  button-ghost-destructive:
    backgroundColor: "transparent"
    textColor: "{colors.alert-red}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  list-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 {spacing.row-inset}"
    height: "{spacing.row}"
  list-group-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 {spacing.row-inset}"
    height: "{spacing.row}"
  list-peek:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "12px"
    width: "{spacing.peek}"
  table-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "{spacing.row}"
  table-group-row:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "36px"
  table-head:
    backgroundColor: "{colors.quiet-grey}"
    rounded: "{rounded.sm}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
    height: "36px"
  preview-card:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
    width: "240px"
  avatar:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    size: "20px"
  avatar-lg:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    size: "24px"
  avatar-square:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.sm}"
    size: "20px"
  entity-media:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.muted-ink}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    size: "24px"
  list-row-media-icon:
    textColor: "{colors.muted-ink}"
    size: "{spacing.hit-min}"
  card:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "12px"
  card-media:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.muted-ink}"
    rounded: "0px"
  card-action:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    size: "{spacing.hit-min}"
  card-metric-figure:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 8px"
    height: "{spacing.hit-min}"
  switch:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    size: "28px 16px"
  switch-checked:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.sheet}"
  tab-item:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  tab-item-open:
    backgroundColor: "{colors.button-grey}"
    textColor: "{colors.ink}"
  toast:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "12px"
    width: "{spacing.peek}"
  toast-action:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "{spacing.hit-min}"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
---

# Design System: design-system

## Overview

**Creative North Star: "Rules Between Components"**

The system is defined by the relationships between components, not by the components alone. It states how data is ranked, which parts fit into which slots, which components may render on which surface, which components may sit next to each other, how much space separates one component type from another, and how a nested radius follows from its container. Each component encodes the relationships it takes part in, so callers can assemble new surfaces freely and every assembly stays consistent with every other.

| Relationship | Example rule | Where it is encoded today |
| --- | --- | --- |
| Purpose | A surface has one purpose; every part takes its rank from how much that purpose needs it | `docs/contexts/design-rules.md` |
| Rank | Ranks 1 and 2 show for every record before rank 3 shows for any | `docs/contexts/design-rules.md` |
| Fit | A row holds one `ListRowSubject` and at most eight `ListRowFact`s, each holding one status, entity, figure, meter or relative time | `ListRow` parts |
| Placement | A table where the caller compares down a column, a list where they scan for one record | `docs/contexts/design-rules.md` |
| Nesting | Groups do not nest; records nest one level deep | `docs/contexts/design-rules.md`, `List` |
| Adjacency | A selection bar holds at most two actions, then a ⋯ menu | `docs/contexts/design-rules.md` |
| Spacing between types | Row after row 0, a dot and its word 8px, two stacked lists 24px, the sections of a docs page 48px | `docs/contexts/design-rules.md`; the `--spacing-run`, `--spacing-related`, `--spacing-section` and `--spacing-page` tokens |
| Nested radius | A container of controls takes its controls' 6px plus its padding; a container of content takes 10px and its media runs to its edges | `docs/contexts/design-rules.md`; the `--radius-sm` and `--radius-lg` tokens; list rows, table header and footer fills, and the card around a table use `--radius-sm` and `--radius-lg` |

Every surface is fast to scan: a caller finds the value its purpose needs by reading down the rank 1 edge and across to one rank 2 slot, and opens nothing.

Four principles decide any case no rule covers, in this order, and the reading that is faster to scan for the purpose settles a conflict between them:

| Principle | Rule | Test |
| --- | --- | --- |
| Quiet | Nothing draws at rest that the caller does not need at rest; what they need only sometimes is revealed on hover, focus or selection; a button's lit surface is the one exception | Remove the element at rest: if the caller loses nothing, it stays removed or becomes revealed |
| Clear | Every value carries its meaning: a figure names its unit, a state shows its word, a control names its action | A first-time reader names the value and its unit or state without a hover card |
| Precise | Every part sits in the column and on the edge it belongs to | The part shares a left edge or a baseline with the part above or below it |
| Sleek | A container is no thicker than its contents need: 4px of padding around controls, 12px around content | Its padding and radius match one row of the container table in Shapes |

Clear overrules Quiet: a unit, a state's word or an action's name is never hidden to draw less.

The palette is monochrome with a single accent, Signal Orange by default, that marks only what can be acted on and the bar of the open tab, and four status colours for messages and verdicts. Density is high: 44px rows, 10–14px type, no line between rows and no decorative fills but the lit surface of a button or the open tab, so a list of hundreds of records stays scannable. Depth is flat apart from that lit surface; only layers that float above the page (hover cards, menus, the list peek card, the table peek panel and toasts) cast a shadow.

**Key Characteristics:**
- Quiet, Clear, Precise and Sleek, in that order, decide what the rules do not.
- Components declare which components they contain, sit beside and sit inside.
- One accent, derived from a seed colour (Signal Orange by default), used only on actionable elements, the open tab's bar and the focus ring.
- 44px rows with 24×24px hit areas that grow to 44×44px on a coarse pointer.
- State shown by shape and word, never by colour alone; a shape drawn alone discloses its word.
- Rows separated by nothing; a hover, focus or peek tint marks a row. A list and a table draw no surface of their own; shadows only on floating layers.
- Revealed controls appear on hover, focus and selection, and are always visible on a coarse pointer.
- Chrome is thin: a bar or menu adds 4px around its controls, so a bar of 32px buttons is 42px high.

## Colors

Monochrome neutrals with a faint cool cast, plus one accent derived from a seed colour (the default seed is Signal Orange) and four pastel status colours.

### Seed
A consumer sets `--seed` to any CSS colour, and `--primary`, `--ring`, `--primary-foreground` and the neutrals derive from it at runtime with CSS relative colour (`registry/tokens/derive.ts`, generated into `registry/styles/seed.gen.css`). With no `--seed` set, the seed is Signal Orange (`{colors.signal-orange}`), so the default theme is unchanged.
- **Light primary:** the seed's lightness clamps to 0.4–0.72; hues in the yellow range rotate toward amber and gain chroma.
- **Dark primary:** the seed's lightness clamps to 0.65–0.8 and chroma to at most 0.2.
- **Ring and primary foreground:** the ring derives from primary. The primary foreground is Ink or Paper chosen with `contrast-color()`, falling back to a lightness threshold at L 0.565 where it is unsupported.
- **Mood:** `data-mood` sets how much of the seed's hue the neutrals carry: `neutral` (zinc, chroma 0), `tinted` (the seed's hue at chroma 0.012) and `vivid` (chroma 0.03), each scaled per token.
- **Harmony:** `data-harmony` on any element sets the tint of the two state colours (`--state-hover`, `--state-active`) and of the secondary button's fill (`--secondary`) for that element and its descendants. `analogous-next` and `analogous-previous` turn the seed's hue +30° and −30° at a fixed lightness, giving a final chroma of 0.02 or less; `monochrome`, and no attribute, keeps the foreground overlay. Light mode tints with oklch(0.5 C h±30) at 6% (hover) and 10% (active), where C is the seed's chroma up to 0.2; dark mode with oklch(0.8 C h±30), C up to 0.12, at 5.5% and 9.5%. A seed with no chroma gives no tint. Under `analogous-next` and `analogous-previous`, `--secondary` also turns the seed's hue +30° or −30° at its own lightness (0.925 light, 0.37 dark), with the seed's chroma up to 0.02; under `monochrome` it stays neutral. `registry/tokens/derive.ts` generates these into `registry/styles/seed.gen.css`.
- **Theme presets:** `data-theme` sets a preset's seed. The 13 presets are ember (the default), ocean, forest, iris, rose, slate, stone, sage, heather, catppuccin, nord, tokyo-night and rose-pine, shipped as the separate `theme-presets` registry item (`registry/styles/theme-presets.gen.css`).

### Primary
The values below are the default seed's results.
- **Signal Orange** (`{colors.signal-orange}`): the default seed. It fills the primary button, the checked selection checkbox and text selection (at 25%). It marks what can be acted on and nothing else.
- **Signal Ring** (`{colors.signal-ring}`): the focus ring, the 2px ring inside a focused table row, and the 1px ring at 40% around a peeked row or a focused list row, and the bar of the open tab; dark mode uses Signal Orange.

### Neutral
- **Ink** (`{colors.ink}`): primary text, rank 1 and 2 values, and the text on Signal Orange.
- **Paper** (`{colors.paper}`): the page background.
- **Sheet** (`{colors.sheet}`): cards and popovers that sit above Paper.
- **Quiet Grey** (`{colors.quiet-grey}`): muted fills: skeletons, initials circles.
- **Button Grey** (`{colors.button-grey}`, oklch(0.37 0.013 285.805) in dark mode; `--secondary`): the secondary button's fill.
- **Slate Ink** (`{colors.slate-ink}`): text on Quiet Grey and Button Grey.
- **Muted Ink** (`{colors.muted-ink}`): secondary text, column headers, timestamps and hints.
- **Hairline** (`{colors.hairline}`): card and popover borders and input strokes; never a line between rows.
- **Control Edge** (`{colors.control-edge}`, oklch(0.552 0.012 286) in dark mode): the 3:1 edge and dividers of a control with no fill, such as a filter chip.
- **State Hover** (`{colors.state-hover}`, Tailwind `bg-state-hover`): the foreground at 4% alpha. It tints a hovered or selected row and a focused row link. With no `data-harmony` it renders the same as `bg-foreground/4`.
- **State Active** (`{colors.state-active}`, Tailwind `bg-state-active`): the foreground at 7% alpha. It tints a hovered selected row and a hovered icon button. With no `data-harmony` it renders the same as `bg-foreground/7`.
- **Alert Red** (`{colors.alert-red}`): destructive actions and invalid inputs only.
- **Streak White** (`{colors.streak-white}`, the same in dark mode): the hero button's streak, blended soft-light over Signal Orange, and the sheen on a shiny generated picture; never a fill or text.
- **Lit Sheen** (`{colors.lit-sheen}`, oklch(1 0 0 / 5%) in dark mode): the top of a lit button's gradient; never text.
- **Lit Edge Top, Lit Edge Bottom** (`{colors.lit-edge-top}`, `{colors.lit-edge-bottom}`; oklch(1 0 0 / 10%) and oklch(0 0 0 / 10%) in dark mode): the 1px light and dark edges of a lit button.

### Status
Four pastel fills, each with a `-foreground` for the text, symbol and edge on it. The foreground is at least 4.5:1 on its fill, on Paper and on Sheet in both themes. Dark mode swaps to a fill at lightness 0.29 to 0.30 and a foreground at 0.83 to 0.87. They do not follow `--seed`, a preset, a mood or a harmony.
- **Info** (`{colors.info}`, `{colors.info-foreground}`): information that asks nothing of the reader.
- **Success** (`{colors.success}`, `{colors.success-foreground}`): something worked, or a recommended example.
- **Warning** (`{colors.warning}`, `{colors.warning-foreground}`): something needs care.
- **Error** (`{colors.error}`, `{colors.error-foreground}`): something failed, or an example to avoid. A destructive action or an invalid input stays Alert Red.

### Generated art
A person with no picture gets one generated from a seed string, such as their id. `artPalette(seed)` and `artCover(seed)` in `registry/lib/generated-art.ts` return a tier and the style `--art-hue-1`, `--art-hue-2` and `--art-hue-3`; spread it on an element marked `data-art`, and the art colours below draw in those hues at chroma 0.11. Most seeds draw one hue; 1 in 8 draw two, the third hue turned 60°; 1 in 256 draw three, 60° apart. No hue lands on a yellow from 75° to 115°: a hue there moves 41° past it. Outside `data-art` the art colours fall back to zinc greys. `registry/tokens/derive.ts` (`art` recipe) generates the rules into `registry/styles/seed.gen.css`.
- **Art Avatar Start, Mid, End** (`{colors.art-avatar-start}`, `{colors.art-avatar-mid}`, `{colors.art-avatar-end}`; dark mode lightness 0.5, 0.42, 0.34): the stops of a generated avatar's 135° gradient. Initials on it in black or white clear 4.5:1 at every hue.
- **Art Surface** (`{colors.art-surface}`, oklch(0.22 0.05 h) in dark mode): a generated cover's background.
- **Art Tone 1, 2, 3** (`{colors.art-tone-1}` to `{colors.art-tone-3}`; dark mode lightness 0.33, 0.42, 0.52): a cover's shapes from least to most emphasis; light mode gets darker with emphasis, dark mode lighter. A cover draws one of four patterns: hills, contours, dots or waves.

### Named Rules
**The Act-Only Accent Rule.** Neutrals may carry the accent's hue at chroma 0.04 or less, and a secondary button's fill, or a hovered or selected state, may carry a hue within 30° of the accent at chroma 0.04 or less; full chroma appears only on something the caller can act on, on the open tab's bar, on the focus ring, or on a status mark. A person's picture, a photo or one generated from a seed, is exempt and may carry any hue at chroma 0.11 or less. A status, a count or a heading is never drawn in the accent. With the default seed the accent is Signal Orange.

**The Status Colour Rule.** Info, success, warning and error mark the state of a message or verdict, always beside its symbol and word. They never mark what can be acted on.

**The No-Colour-Alone Rule.** A state is carried by a shape and a word (the status's filled, half or hollow dot and its name), so it reads in greyscale and to colour-blind callers. The word is drawn beside the shape or disclosed by it: a dot drawn alone keeps its word in the accessible name, shows it in a preview card on hover, and peek or the record's page reaches it by keyboard.

## Typography

**Body Font:** Mona Sans Variable (with ui-sans-serif, system-ui)

**Character:** one variable sans for everything; hierarchy comes from weight, size and the width axis, not from a second family.

### Hierarchy
- **Display** (600, 1.5rem): the figure on a metric card; nothing else.
- **Title** (600, 0.875rem): section headings.
- **Body** (400–500, 0.875rem): row values; a row's name is 500.
- **Label** (500, 0.75rem): buttons, column headers, footers and key hints.
- **Hint** (500, 0.6875rem): a key shortcut or a similar cue beside a control's name; never running text.
- **Micro** (500, 0.625rem): initials inside a person mark and the smallest button's label; never running text.

### Named Rules
**The Tabular Figures Rule.** Every number compared down a column (amounts, percentages, counts, widths) uses tabular figures, so digits align.

## Layout

A list row is a flex row 44px high with an 8px inset; rows do not share columns. The checkbox (24px), the media (24px) and the ID (at least `{spacing.list-id-min}`, at most `{spacing.list-id-max}`) start each row in that order and line up down the list. The name (`{spacing.list-name-min}` to `{spacing.list-name-max}`) and the description follow; the description takes the rest of the row and truncates first. The facts sit at the end of the row, right-aligned, each between `{spacing.list-fact-min}` and `{spacing.list-fact-max}` and `{spacing.related}` apart, so they do not line up down the list; the fact the purpose looks for is last, on the right edge. Tables are CSS grids whose columns align with the header. Columns respond to the list's width, not the viewport's: below the `abbreviate` container width (48rem) a column shows its short form, and below the `hide` container width (40rem) a column marked to hide disappears. Columns that hold rank 3 values hide first; the record's name truncates before it wraps. Interactive targets are at least 24×24px, and 44×44px on a coarse pointer. A 24px control in a dense slot keeps its size on a coarse pointer and grows its hit area 10px past each edge (`{spacing.hit-outset}`) instead; controls in a run then sit 20px apart (`{spacing.hit-coarse-gap}`), so their hit areas do not overlap.

Cards respond to their own width, not the viewport's: below the `card-abbreviate` container width (16rem) a fact marked to abbreviate shows its short form, and below `card-hide` (13rem) a fact marked to hide disappears. Cards in a grid are `{spacing.related}` (8px) apart.

The selection bar stays one row at every width and responds to the viewport's width: below `hide` (40rem) Clear draws as a cross and the bar sits `{spacing.related}` from the screen edges instead of `{spacing.section}`, and below `bar-abbreviate` (24rem) the count draws as a number that screen readers still read as "3 selected".

The container sets the gap between its children by how the two neighbours relate: `{spacing.run}` between the same component in a run (row after row, with no line between them), `{spacing.related}` between parts of one record or control (a status dot and its word), `{spacing.section}` between separate sections (two stacked lists), `{spacing.page}` between the sections of a docs page. A component never sets margin on itself.

## Elevation & Depth

Surfaces are flat, the lit button excepted (see Buttons), and separated by Hairline borders and Paper/Sheet contrast. Shadows appear only on layers that float above the page.

### Shadow Vocabulary
- **Raised** (`--z-index-raised`, 1): a control inside a card sits on this layer, above the card's full-card link, so a click on it does not follow the link. No shadow.
- **Popover** (`--shadow-popover`: `0 1px 2px rgb(0 0 0 / 0.05), 0 10px 28px -8px rgb(0 0 0 / 0.18)`): hover cards, menus, the list peek card and the table peek panel, which also sit on the `--z-index-popover` layer (50). A toast takes the same shadow on the `--z-index-toast` layer (60), above every popover.
- **Tooltip** (`--z-index-tooltip`, 70): a tooltip sits above every popover and toast, so the tooltip on a toast's close button or a control inside a hover card stays visible. A tooltip has no shadow, because its Ink fill already separates it from the page; a rich tooltip takes the popover shadow on the same layer.

### Named Rules
**The Flat-At-Rest Rule.** Nothing on the page casts a shadow at rest; a shadow means the layer floats and will close. A lit button's inset edges cast no shadow.

## Shapes

A leaf control (button, input) takes `{rounded.sm}` (`--radius-sm`, 6px). The selection checkbox is the one exception: at 16px square it takes `{rounded.checkbox}` (`--radius-checkbox`, 5px). A container of controls takes its controls' radius plus its padding; a container of content takes `{rounded.lg}` (10px) whatever its padding, and media in it runs to its edges:

| Container holds | Padding | Radius |
| --- | --- | --- |
| only controls: a selection bar, a menu | 4px | `{rounded.lg}` (10px) |
| content: a card, a peek card or panel, a hover card, a dialog | 12px | `{rounded.lg}` (10px) |

A divider between controls in a bar is 16px tall with 4px on each side; a divider in a menu runs its full width with 4px above and below. A list row's tint is a leaf shape and takes `{rounded.sm}`. A table row is square; the header fill's top corners and the footer fill's bottom corners take `{rounded.sm}`. A card that holds a table has no padding, takes `{rounded.lg}` and clips the header and footer fills to its corners.

Every radius derives from `--radius`, so `--radius: 0` makes every radius 0 and turns off nesting. Circles are reserved for status dots and initials.

### Named Rules
**The One Container Radius Rule.** A container of content takes `{rounded.lg}` whatever its padding, and its media runs to its edges, so no corner nests inside it; a container of controls takes its controls' radius plus its padding, which is also `{rounded.lg}`.

**Not yet in code.** The selection checkbox casts a `shadow-xs` at rest; removing it is a follow-up lockup change.

## Components

### Buttons
- **Shape:** `{rounded.sm}` with a 1px edge at every size. md, the default, is 32px high with 12px side padding and a 14px medium label; sm is 24px with 8px padding and a 12px label; lg is 40px with 20px padding and a semibold semi-expanded label. A button holding only `ButtonMedia` is square at its size. Each grows to 44px, or a 44px hit area, on a coarse pointer.
- **Icons:** 16px (14px at sm), 8px from the label; the side padding trims beside a leading or trailing `ButtonMedia`, by 2px at sm and md and 4px at lg, so the icon looks centred in its space.
- **Ranks:** `variant` sets the shape and `color` the meaning. Filled primary and hero fill Signal Orange with an orange edge so the fill reads on the page (3.51:1); filled secondary fills Button Grey and has no visible edge (its 1px border is transparent); outline draws a Control Edge on no fill; ghost has no edge or fill; filled destructive fills Alert Red with a Page label, and its fill mixes 15% towards the foreground on hover and 30% while held or while its menu is open, and while pressed under reduced motion; ghost destructive is a ghost button with an Alert Red label; inline is square-cornered text over a 1px bottom border, in its own colour at 30% and full on hover, with a 24px hit area that takes the size of the sentence around it. A surface has one primary, hero or filled destructive button.
- **Lit surface:** at rest, filled, outline and hero draw a 1px Lit Edge Top and a 1px Lit Edge Bottom inside their border and cast no shadow; hero and filled primary and secondary also draw a gradient from Lit Sheen at the top to transparent at 55%. A filled destructive button draws the edges only, so its label keeps its contrast. Ghost and inline have no lit surface.
- **Addon:** `ButtonAddon` sits 12px before or after the label (8px at sm) and trims the side padding as an icon does: its icons at 55% of the text colour, full on hover, 4px apart from a regular-weight value; a `Figure` in it shows its compact form, and screen readers hear the full value.
- **Hover / Pressed / Focus:** a layer of the text colour at 4% on hover and `--state-pressed-opacity` (7%, 12% in the dark theme; 7% in both on ghost destructive) while its menu is open; a destructive button uses the foreground colour for that layer, at the strengths under Ranks. A press is drawn as below, and releasing off the button runs nothing. Focus draws a 2px Signal Ring 2px outside. Disabled draws at 50% opacity.
- **Press:** `Button`, `ButtonLink` and a closed tab, through the shared `press-feedback` item, draw an inset shadow in `--color-press-shadow` from the top edge, deepened by up to 2px at the left or right edge and 1.5px at the top or bottom edge nearest the pointer; a press in the middle 35% of an axis, or by Space or Enter, deepens no edge on it. The button does not move. A flat disk grows from the point over `--transition-duration-disk` (250ms, `--ease-out`) and fades after release: 24% white under a dark label and 24% black under a light one on filled primary, filled destructive and hero, the text colour at 8% on filled secondary, outline and ghost, and at 12% on ghost destructive. The press returns if a held pointer comes back, except on a hold button. A hold button draws no disk; a disabled, loading or `inline` button draws nothing. Under reduced motion the shadow draws with the `--state-pressed-opacity` layer (7% on ghost destructive, 30% on filled destructive) and no disk. An element styled with `buttonClass` draws that layer only.
- **Streak:** on a fine pointer, a hero button draws a 12° streak in `--color-streak` (white at 28%, soft-light) that enters from its right edge and stops where the label or a lone icon starts over `--transition-duration-streak` (700ms) when the pointer enters, stays there while the pointer rests on it, and moves back out to the right when the pointer leaves, over the same duration or less if it had not finished entering, turning round from where it is if the pointer returns; it does not enter while the button is disabled or loading, moves back out if the button becomes either while hovered, and is not drawn moving under reduced motion.
- **Loading:** a 2px bar runs along the bottom edge, 6px in from each side, in the label's colour over a 25% track; a segment 40% of the track wide crosses it from left to right, starting and ending off the track, every `--transition-duration-progress` (1.4s, `--ease-in-out`). Under reduced motion the segment holds still in the middle of the track. On `inline` the bottom border turns into the bar: the bar is 1px, spans the button and takes the border's place, over a 15% track. On `sm` the bar is 4px in from each side and 1px above the bottom. A ghost button, which has no fill or edge, also holds the `bg-state-active` tint while it loads. The label is drawn as at rest. The button keeps its width and focus, sets `aria-busy` and ignores presses.
- **Hold:** a button given `useHoldAction` shows the tooltip Press and hold on hover and keyboard focus. While held by pointer, Space or Enter it reads Hold to and the verb and fills at 14% (25% on a filled destructive button) of its text colour from left to right over `--transition-duration-hold` (1.2s), acts when full, and drains over 150ms if released early, dragged off or cancelled with Esc. A press released early keeps the held label for 2 seconds and announces it. A `ButtonAddon` stays beside the held label. Reduced motion keeps the fill, which shows the hold's progress. A screen-reader click asks to confirm instead.
- **Confirm:** a button given `useConfirmAction` asks on its first press: its label reads Confirm and the verb, with any `ButtonAddon` beside it, and it keeps its variant and color: a filled destructive button mixes its fill 30% towards the foreground, and a ghost or outline button takes the `bg-state-active` tint; a second press acts, but a double-click or a held Enter does not. Esc or moving focus stops the asking, and so do 4 seconds when a pointer armed it; screen readers hear the question. A hold or confirm button is as wide as its longest label, so it never changes width. An icon-only button takes neither.

### Toggle
- **Style:** `Button`'s `outline` (default) or `ghost` look at `Button`'s `sm` and `md` sizes, with its parts, hover layer, press and focus ring. Use a `Switch` for a setting that saves as soon as it is pressed.
- **On:** a layer of the text colour at `--state-pressed-opacity` (7%, 12% in the dark theme) and an inset shadow in `--color-press-shadow`. `outline` turns its edge Ink; `ghost` draws no edge. With forced colours on, the fill is `Highlight`.
- **Name:** the same on and off; the icon may change. A toggle holding only `ToggleMedia` is square and takes an `aria-label` and a tooltip.

### Toggle group
- **Style:** `Toggle` items under one `variant`, `size` and `layout`, which nested groups inherit. One item is on at a time, or several with `multiple`.
- **Separated:** 8px between items (20px for `sm` on a coarse pointer), wrapping when the run is wider than its container, and a `Separator` on each side of a nested group that has a neighbour on the same line.
- **Joined:** items touch and share a 1px edge, only the ends of a run are rounded, and a nested group is its own block 8px away, with a `Separator` between in `ghost`. It does not wrap. `sm` items are at least 44px high and wide on a coarse pointer.
- **Keyboard:** each group is one tab stop; the arrow keys move inside it.

### Links
- **Line:** a 1px bottom border, never `text-decoration`, in the text colour at 30% and full on hover, as the `inline` button draws it; `ButtonLink variant="inline"` draws it. A link with no line at rest (a card name, a person name, a header link) keeps a transparent border and draws it in full on hover. A navigation item, a row link and an inline item show hover with their tint or text colour, and draw no line. A `Chip` is never a link.
- **Size:** as high as its text, with a 24px hit area, 44px on a coarse pointer.

### List row
- **Shape:** 44px high with no line under it; its tint takes `{rounded.sm}`.
- **States:** hover and selection tint the row with Ink at 4%, a selected row under the pointer at 7%; a row with keyboard focus or open peek takes Ink at 4% and a 1px inset Signal Ring at 40%.
- **Revealed controls:** the selection checkbox and peek button are invisible at rest and appear on row hover, focus or selection; on a coarse pointer they are always visible and 44×44px.
- **Action:** the row's one action is a 24px ghost icon button in Muted Ink that ends the row, `{spacing.related}` after the peek button, and 44×44px on a coarse pointer like the revealed controls. It appears with the revealed controls and keeps the row's tint while it has keyboard focus; a toggle, or a trigger whose menu, popover or dialog is open, stays shown in Ink. Its tooltip names the action. A loading row keeps an empty 24px slot for it.
- **Layout:** the checkbox (24px), media (24px) and ID (`{spacing.list-id-min}` to `{spacing.list-id-max}`) start each row in that order and line up down the list; the name (`{spacing.list-name-min}` to `{spacing.list-name-max}`) and description follow, the description filling the rest and truncating first; the facts sit at the end, right-aligned, each `{spacing.list-fact-min}` to `{spacing.list-fact-max}` wide and `{spacing.related}` apart, the fact the purpose looks for last on the right edge.

### List group header
- **Shape:** 44px high (`min-h-11`), `px-2`, tint at `{rounded.sm}`, pinned with `sticky top-0` on the raised layer (`z-raised`) and drawn on the page background; rows under it are not indented. A list header carries no sums; a table header keeps them.
- **States:** hover tints the header with Ink at 4%; keyboard focus on its trigger takes Ink at 4% and a 1px inset Signal Ring at 40%, as a row does.
- **Layout:** the group checkbox (24px, lined up with the rows' checkboxes), a chevron in a 24px slot centred on the rows' media that rotates 90° when expanded, the group name, starting where the rows' ID does, in 14px medium weight with a status dot, a muted tabular count, then a 24px add (+) button as the last item.
- **Revealed controls:** the checkbox is invisible at rest and appears on hover, focus, a coarse pointer or while mixed or checked; mixed draws a dash. The add button appears on hover, focus or a coarse pointer, is 44×44px on a coarse pointer, and its tooltip reads "Add".

### List peek
- **Shape:** a floating card (a Base UI Popover rendered as Card) under the peeked row, aligned to its end, `{spacing.peek}` (22rem) wide and capped to the available width and height; `{colors.sheet}` fill, `--shadow-popover`, `{rounded.lg}`, on the `--z-index-popover` layer.
- **Behaviour:** focus stays on the row; nothing is drawn while peek is closed. A table keeps its own peek beside or under the table.

### Table
- **Shape:** no line under the header or between rows, and no surface of its own. A body row's tint is square; the header row draws a Quiet Grey fill rounded at its top corners with `{rounded.sm}`, and the footer row one rounded at its bottom corners. Each cell draws its share of the row's fill and focus ring, so a pinned cell keeps them. The table fills its container, which scrolls sideways when the columns do not fit.
- **Record row:** 44px high by default, 36px compact and 52px spacious; a coarse pointer never draws one under 44px. Hover and selection tint it with Ink at 4%, a selected row under the pointer at 7%; a row with keyboard focus takes Ink at 4% and a 2px inset Signal Ring, and a row with open peek takes Ink at 4% and a 1px inset Signal Ring at 40%, so the focused row stays distinct while peek is open. A click anywhere on the row follows its `TableRowLink`, except on its checkbox, chevron or other controls and while text is selected; Enter on the focused row does too.
- **Group row:** 36px high on Quiet Grey at 40%, square, 44px on a coarse pointer; hover deepens the fill to 70%, and keyboard focus draws a 2px inset Signal Ring, as a record row does. Its name starts in the first data column, not under a column it does not belong to, and its sums stay in their columns.
- **Row header:** a row header that holds the row's `TableRowLink` is the record's name: it takes the spare width and truncates. Any other row header, such as a label or a prop name, fits its content.
- **Column header:** 36px high, 12px medium Muted Ink; a sortable header is a button with up and down chevrons, drawn on hover, focus and a coarse pointer until the column is sorted, then an arrow, always drawn, turned over when descending, and the sorted header takes Ink; the sorted column carries `aria-sort`. The button is 24px high, 44px on a coarse pointer.
- **Row action:** the row's one action is a 24px ghost icon button in Muted Ink in the row's last, content-width cell, under a header only screen readers read, and 44×44px on a coarse pointer. It appears on row hover or focus and always on a coarse pointer, and keeps the row's tint while it has keyboard focus; a toggle, or a trigger whose menu, popover or dialog is open, stays shown in Ink. Its tooltip names the action.
- **Meter cell:** a column that holds a share, such as Paid %, draws a `Meter` with its percentage, not the figure alone.
- **Caption:** above the table, 14px medium; it names the table for screen readers and may be hidden when a heading beside the table does.
- **Footer:** Quiet Grey fill, its bottom corners at `{rounded.sm}`, medium weight, no line above it.
- **Revealed controls:** the selection checkbox and the expand chevron are 24×24px, 44×44px on a coarse pointer; the checkbox is invisible at rest and shows on row hover, focus or selection, and is always visible on a coarse pointer. The header's select-all checkbox is always visible.
- **Narrow:** below the `abbreviate` container width (48rem) a column marked `abbreviate` or `hide` shows its short form; below the `hide` container width (40rem) a column marked `hide` disappears and the `TableCellDetail` line, 12px Muted Ink, appears under the cell's value to carry it. A comparison table keeps its other columns and scrolls sideways; a pinned column stays at its start or end edge on `--table-surface`, the colour behind the table. A content table below the `stack` container width (28rem) draws each row as a card with a Hairline border, `{rounded.lg}` and 12px padding, each value under its column's name in 12px Muted Ink.
- **Alignment:** text is left-aligned and numbers right-aligned in tabular figures; nothing is centred, including the empty and error rows. A code or figure compared character by character may use the monospace font.
- **Loading:** a loading row is as high as a record row and draws a pulsing Quiet Grey bar in place of each cell's content; no pulse under reduced motion.

### List and table surface
- **List:** no surface; its rows sit on the page.
- **Table in a card:** Sheet with one Hairline border, no padding and `{rounded.lg}` (10px), clipping the header and footer fills to its corners; no shadow.

### Selection bar
- **Shape:** Sheet with one Hairline border, 4px padding around its controls and `{rounded.lg}` (10px); the popover shadow, since it floats.
- **Size:** 32px controls, so the bar is 42px high; 44px controls on a coarse pointer.
- **Contents:** the count, at most two ghost actions, a ⋯ menu, then Clear with its Esc key, on one row, with a 16px divider after the count and before Clear. A coarse pointer shows no key.
- **Narrow:** below 40rem Clear is a cross icon button with a Clear tooltip; below 24rem the count is a bare number and the divider before Clear is gone.
- **Overflow:** actions that do not fit scroll; the menu and Clear stay on screen.
- **Running:** while an action runs, the other actions and the menu stay focusable and ignore presses; Clear stays enabled.
- **Menu:** the ⋯ menu takes the same 4px padding and `{rounded.lg}`; its items are 32px high with `{rounded.sm}`, and a disabled item draws at 50% opacity.

### Preview card (hover card)
- **Corner Style:** `{rounded.lg}` (10px), the radius of every container of content.
- **Background:** a Card (Sheet, the 1px inset Hairline ring, 12px padding) with the popover shadow.
- **Content:** the card's own parts: `CardSubject` (the name in 14px medium and the description, which do not truncate here), `CardFacts` as bullets or labelled, and `CardFooter`; links are the only thing in it that acts.
- **Size:** 240px wide.
- **Motion:** opens over `--transition-duration-quick` (150ms) with `--ease-out`, from `--preview-card-enter-scale` (97%), and fades out instantly; no motion under reduced motion.

### List row media
- **Default:** a 24×24px slot that draws only the dot of a status or the circle of an entity; the name and description beside it are read by screen readers only.
- **Icon:** one 16px Muted Ink icon centred in the 24×24px slot, with no fill behind it; its required `label` names it for screen readers.

### Avatar
- **Size:** 20px by default; 24px at size `lg`.
- **Shape:** a circle for a person; a square with `{rounded.sm}` for a team.
- **Fallback:** initials in the micro type (10px medium, uppercase) in Muted Ink on Quiet Grey, shown until the picture loads; a picture fills the avatar.
- **Generated picture:** with `seed`, the initials sit in Ink (Paper in dark mode) on a 135° gradient from Art Avatar Start through Mid to End in the seed's hues, at 6.50:1 or more light and 5.24:1 or more dark at every hue; a shiny seed adds a fixed band of Streak White in soft-light from 5% to 25% of the diagonal, clear of the initials (across them it would drop dark mode to 4.27:1), drawn only while there is no picture. The picture covers the gradient once it loads.
- **Screen readers:** the avatar is hidden from them; the name beside it or the control around it names who it is.
- **Group:** `AvatarGroup` draws 3 avatars, then a +N avatar counting the rest, never +1; each overlaps the one before by half its width (`--avatar-overlap`, 0.5).
- **Ring:** each avatar in a group has a 2px ring in the background colour.
- **Spread:** on hover, focus or open, the group's avatars after the first move 4px apart, animating `margin-inline-start` over `--transition-duration-quick` (150ms) with `--ease-out`; no animation under reduced motion.
- **Trigger:** a group is the trigger of a popover that reaches the names it hides; as a button or link it takes `{rounded.sm}` and a focus ring, and is 44px high on a coarse pointer.

### Inline item
- **Size:** `sm` draws a 12px label, 14px icons and 20px avatars, for metadata under a title; `md` draws a 14px label, 16px icons and 24px avatars, for a details list; with no size it takes the surrounding text's size.
- **Order:** media, the label and the addon are drawn in the order they are written; icons are Muted Ink, the label inherits its colour, and the addon is Muted Ink and truncates before the label.
- **State:** a state is a 10px dot with a `--status-media-ring` (1.5px) border in the media, filled, half-filled or hollow by state, then the state's name, then an optional addon.
- **Height:** a sized item, button or link is at least 24px (`--spacing-hit-min`); 44px (`--spacing-hit-coarse`) on a coarse pointer when it is a button or link.
- **Tint:** a button or link tints Ink at 4% on hover and 7% while its popup is open, on a `{rounded.sm}` layer that extends 4px past each side, so its first icon lines up with an item that opens nothing; a hover card trigger draws no tint.
- **Focus:** a 2px Ink outline on the same extended layer.
- **Screen readers:** media that adds meaning, such as restricted or opens in a new tab, carries that word through `InlineItemMedia`'s `label`; all other media is hidden from them.

### Chip
- **Style:** one value of a property that holds several, such as a record's label: its word in 12px regular Ink in a 24px (`{spacing.hit-min}`) pill with one 1px Hairline border, `{rounded.full}` and 8px side padding (4px on the left when it starts with an Avatar), or `{rounded.sm}` (6px) corners with `shape="badge"`; no fill and no colour. The word truncates when the chip is narrower than it.
- **Parts:** `ChipMedia` before the word is one 14px Muted Ink icon, or a 16px Avatar for a person showing only the first initial, since two letters at 10px do not fit in 16px, hidden from screen readers. `ChipAction` after the word is a 22px icon button, an × by default, round in a pill chip and `{rounded.sm}` (6px) in a badge one, Muted Ink that turns Ink on a 7% Ink tint on hover, a 2px focus ring inset, and a 24px hit area (44px on a coarse pointer); it names its action in a tooltip, such as "Remove Security", and the chip drops its right padding. Parts sit 4px apart. On a touch screen, a wrapped run of chips holding a `ChipAction` sits 20px apart between rows, so no two 44px hit areas overlap; a disabled `ChipAction` takes no hover change and draws at 50% opacity. A chip on a row at rest never holds a `ChipAction`, and a chip rendered as a button never does.
- **Run:** chips sit `gap-related` (8px) apart; a run draws at most two, then `ChipMore`, a chip holding +N in tabular figures whose hover card draws the rest as chips under a heading such as "2 more labels"; those chips have no hover cards of their own. Screen readers hear the count and the values in words, such as "2 more labels: Audit, Compliance", and the property's name before the run.
- **States:** a chip that shows a value has no hover, focus or pressed style of its own (its `ChipAction` does) and takes no motion; inside a `PreviewCardTrigger` it opens a hover card after 300ms, and the chip does not change. Rendered as a `PopoverTrigger`, as a person in a sentence is, it keeps its focus ring and opens its popover on press or 300ms after hover; the caller gives it an Ink tint at 7% on hover and while the popover is open, a 24px hit area (44px on a coarse pointer). A toggle chip is the one chip with states of its own.
- **Toggle:** a badge chip (`shape="badge"`) rendered as a Base UI `Toggle`, for a choice that is on or off, such as muting a record's notifications. Pressed, its edge, word and `ChipMedia` icon are Ink; not pressed, its edge is Control Edge (3:1) and its word and icon Muted Ink. The icon changes with the state, an eye and a struck-through eye, so the state is never colour alone, and the chip keeps its width. Hover tints it with Ink at 7% and turns its word Ink; focus draws a 2px ring 2px outside; it has a 24px hit area, 44px on a coarse pointer, and no motion. A run of them sits in a `ToggleGroup` with `multiple`, one tab stop whose arrow keys move between chips, named by a visible title such as "Properties"; disabled, it draws at 50% opacity with no hover change.
- **Filter:** a badge chip with `role="group"` holding the property's name in Muted Ink, then a `ChipSegment` for the operator and one for the value, then a `ChipAction` that clears it. The chip's edge and a 1px divider before each part turn Control Edge, and the parts touch. A segment is a 22px button with 6px side padding, Muted Ink that turns Ink on a 7% Ink tint on hover and while its menu is open, a 2px focus ring inset and a 24px hit area; on a coarse pointer each segment and the `ChipAction` are at least 44px wide. The operator draws a 14px stroke symbol (∪ includes any of, ∩ includes all of, ∉ does not include) named in words in its accessible name and a tooltip, and its menu lists each symbol beside its word. The value segment holds the value in Ink, or a count such as "2 labels" after one value.

### Switch
- **Style:** one setting that saves as soon as it is pressed: a 28×16px pill track with a 10px thumb 2px inside it, and the word On or Off in 12px Muted Ink 8px before the track, hidden from screen readers, which hear `aria-checked`. Off, the track has no fill and a 1px Muted Ink edge, and the thumb is Muted Ink (6:1 or more in both themes). On, the track fills Signal Orange with a Signal Ring edge, and the thumb takes `--card`: white in light mode (2.97:1, an exception the On word covers) and Slate Ink in dark mode. It has a 24px hit area, 44px on a coarse pointer.
- **Motion:** the thumb's leading edge moves over `--transition-duration-quick` (150ms) with `--ease-out` and its trailing edge follows after `--transition-delay-trail` (60ms), so the thumb stretches to a pill and back; the track's colours fade over 150ms. On hover or focus the edge facing the next position moves out 1px with its corners, and the trailing half stays round. Under reduced motion the thumb jumps with no stretch, pull or delay, and only colours fade.
- **States:** `pending` draws a Spinner in the thumb's place, in the thumb colour, white or Slate Ink on the orange track as the thumb is, sets `aria-busy` and ignores presses; the track stays orange because the value already changed. A press while pending is ignored, not queued. A failed save sets the value back, on or off, and states the error in a toast; the switch draws no error edge, so the track keeps its On or Off colours. Disabled draws at 50% opacity with a Muted Ink fill when on and one line under the label saying why; read-only keeps full opacity with that fill and draws a 14px Muted Ink lock before the word, on or off. Neither takes hover or motion.
- **Placement:** at the right end of a settings row, in `CardAside`, or after a record's title; never in a table.

### Tabs
- **Style:** views of one subject, one open at a time, in a row or a column with no gap between tabs. A tab is 32px high with `{rounded.sm}` corners and 12px sides (10px beside a leading icon), 14px medium Muted Ink text in `TabLabel` and a 16px icon in `TabMedia`; a tab with only an icon is a 32px square with the icon centred, its name in a tooltip. A count, in `TabAddon`, follows the text by 12px in regular weight and sits at the right edge of a column. A tab is 44px high on a coarse pointer.
- **Open tab:** Ink text on a filled secondary button's lit surface in Button Grey, and a 3px Signal Ring bar 4px from the fill, its two corners nearest the fill rounded: below the fill in a row, left of it in a column. The fill carries the state too, so the bar is never the only mark. A Hairline track runs under the bar along the whole list; `track={false}` removes it.
- **Motion:** the fill and bar slide together to the tab that opens over `--transition-duration-slide` (300ms) with `--ease-spring` (a spring with 4.5% overshoot), by `translate` alone. They draw in place on first paint and move at once under reduced motion.
- **States:** hover turns a closed tab's text Ink and lays Ink at 4% under it; a press draws as a secondary button's does. The open tab and a disabled tab draw neither. A tab opens when the pointer is released on it, and as arrow keys reach it unless `activateOnFocus={false}`. Focus draws a 2px Signal Ring inside the tab, so a scrolling row does not cut it. Disabled draws the text and icon at 50% opacity and keeps the focus ring at full strength.
- **Overflow:** a row wider than its space scrolls sideways and fades over 32px at the edge that hides tabs; a column wraps long text. A row first draws scrolled to its open tab, in browsers with `scroll-initial-target`. On a surface other than the page, `--tabs-surface` names the fade's colour.
- **Links:** a tab can be a link, passed through `render`, so a path or a query string holds the open view. It looks the same and keeps the tab role.

### Spinner
- **Style:** work in progress as two 2px rings in the current text colour: a still full ring at 25% and, over it, a ring with a quarter gap that turns once per second (`--animate-spin`, linear). 16px by default; the caller sets size and colour, never the ring width. It sets no margin and is a block, so it never sits on a text baseline.
- **Meaning:** hidden from screen readers; the word for the work sits beside it in a status region that stays mounted, or the region the work changes sets `aria-busy`. Under reduced motion the ring stops turning and both rings stay drawn, so the word carries the state.
- **Placement:** beside the word for the work it shows, or in a switch's thumb while its save runs; never alone.

### Toast
- **Style:** a message about something that already happened, drawn as a Popover surface: `{colors.sheet}` fill, the 1px inset Hairline ring, `--shadow-popover`, 12px padding and `{rounded.lg}` (10px), `{spacing.peek}` (22rem) wide and capped to the screen width less 32px, on the `--z-index-toast` layer (60, `z-toast`). Parts sit on a grid: the type's mark, then the title in 14px medium, a Close button, the description in 12px Muted Ink under the title, and an optional action under that.
- **Type:** info, success, warning and error each draw a 16px stroke mark (a circle with an i, a circle with a check, a triangle with a bang, a circle with a cross), all in Muted Ink. The type shows as shape only, never colour: no type draws Alert Red or Signal Orange. A toast with no type draws info. The mark is hidden from screen readers; the title carries the meaning.
- **Stack:** the toasts are one stack in a corner or at the centre of an edge, 16px from the screen edges (`Toast`'s `position`, bottom-end by default). The newest is in front, with up to two behind it, each scaled down 5% and 10px apart and hidden beyond the third; hovering or focusing the stack spreads it out to full height with `{spacing.related}` (8px) between toasts, and F6 moves focus to it. Swiping toward the nearest edge dismisses one.
- **Action:** a 24px button in the label type on Ink at 4%, `{rounded.sm}`, 8px side padding, under the description; hover tints it with Ink at 7%; 44px on a coarse pointer through a hit area 10px past each edge.
- **Close:** a 24px Muted Ink icon button at the top right, `{rounded.sm}`, hover tints it with Ink at 7%; its tooltip, after 300ms on the tooltip layer, names it "Close" and its key, Esc, which closes a toast while focus is in the stack. It follows the action in Tab order.
- **Error:** an error toast stays open (`timeout: 0`) and holds a "Try again" action; the other types close after 5 seconds. A toast with an action keeps `priority` low, so screen readers hear it.
- **Motion:** a toast enters from its edge, fades and shifts over `--transition-duration-quick` (150ms) with `--ease-out`; under reduced motion only opacity fades.

### Tooltip
- **Style:** an Ink fill with Paper text at 12px, `{rounded.sm}` (6px), 2px by 6px padding, 4px above the control it names, on the `--z-index-tooltip` layer (70). It opens 300ms after the pointer enters the control, or at once when the control takes keyboard focus, closes when either leaves, and has no motion.
- **Content:** the action in words, such as "Peek", then its key, when it has one, drawn as Keycaps in the tooltip's own colours (Paper text on Paper at 15%, with an 18% Paper bottom edge), `{spacing.related}` after the words, with no separator. A key is written in `aria-keyshortcuts` syntax: arrow keys draw the arrow symbol, Escape reads Esc and Control reads Ctrl. Alternative keys are separated by a slash in Paper at 70%. The words clear 18.96:1 on the fill.
- **Naming:** every icon-only control has one. The control's `aria-label` holds the same words and its `aria-keyshortcuts` the same key, because touch and screen-reader users never see the tooltip.
- **Closed:** a disabled control opens no tooltip, and a control whose menu, popover or dialog is open keeps its tooltip closed.
- **Rich:** for a title, supporting text and at most one link or action, `RichTooltip` draws a `{colors.sheet}` surface with the 1px inset Hairline ring, `--shadow-popover`, `{rounded.lg}`, 12px padding, 15rem wide and capped to the available width, 4px above its trigger on the `--z-index-tooltip` layer, with no motion. The title is 14px medium, everything else 12px with the description in Muted Ink, the parts `{spacing.related}` apart. Its trigger has no action of its own, since a press or tap opens it; it also opens 300ms after hover and, with `useRichTooltip`, on keyboard focus. Tab moves into it and Esc closes it; while keyboard focus opened it, neither a press nor the pointer leaving closes it. An icon-only trigger's `aria-label` matches the title. A link or action inside a surface opened by hover and focus is this design system's own decision.
- **Truncated label:** a truncated menu item label shows in full in a tooltip beside the item (`side="inline-end"`), or below it when neither side has room, at most 16rem wide and wrapping; `useTruncatedTooltip` keeps it closed when the label fits. A submenu trigger shows it only on keyboard focus while its submenu is closed. This is this design system's own decision.

### Menu
- **Surface:** `{colors.sheet}` fill, the 1px inset Hairline ring, `--shadow-popover`, `{rounded.lg}` (10px) and 4px padding on the `--z-index-popover` layer, 4px below the start of its trigger; above it and end-aligned when the trigger is in a bar at the bottom of the screen.
- **Size:** 12rem to 20rem wide and at most 24rem high, less where the screen has less room, then it scrolls. The content fades out over up to 40px at an edge with more beyond it, and the scrollbar does not fade. A group's header stays at the top, full width, while its items scroll, and fades with them at the top edge. A browser without scroll-driven animations draws no fade.
- **Items:** one line each, 32px high (44px on a coarse pointer), 8px side padding, `{rounded.sm}`, 14px Ink; 8px between an icon, the label and what follows. A label or header too long for the width ends in an ellipsis, and an addon takes at most half the item before it does. The highlighted item, and a submenu's trigger while it is open, take a Quiet Grey fill; keyboard focus adds a 2px inset ring. Disabled draws at 50% opacity, except its addon's text, which may say why. A destructive item's icon and label are the destructive colour.
- **Opening:** a menu opens at its top. One with a checked radio item opens scrolled to centre it, with that item highlighted, ahead of any items above it. This is this design system's own decision.
- **Marks:** a checked item has a 16px tick at its end, after any count or key, and an unchecked one keeps the space; a submenu trigger has a chevron at its end; a count or a reason is 12px Muted Ink. A key shortcut is one box for all its keys, 18px high and at least 18px wide, Ink at 6% fill, no border, 4px side padding and a 4px corner (`--radius-hint`), its text in the 11px hint type in Muted Ink and `⌘ ⇧ ⌥ ⌃ ⌫ ↵` drawn as 9px icons. A coarse pointer shows no key.
- **Groups:** a header in the 12px label type in Muted Ink; `Separator` lines run the full width of the surface with 4px above and below.
- **Submenu:** the same surface beside its trigger, its first item level with it. The pointer can cross other items on the way into it without closing it; pausing or moving very slowly over one switches to it. With no room beside, it opens below its trigger, indented 12px.
- **Motion:** a menu and a submenu unfurl from their trigger over `--transition-duration-quick` (150ms) with `--ease-out`, and close back over the same time with `ease-in`. The edges of the surface move and the items stay where they are. The height grows from nothing and, unless the menu is centred on its trigger, the width grows from `--menu-unfurl-width` (40%). The surface and items fade in over 75ms and out over the whole close; no motion under reduced motion. A submenu opens on hover with no delay. While one is open, a sibling submenu does not unfurl: it moves from the first one's position over `--transition-duration-slide` with `--ease-spring`, and the first disappears at once. A submenu with no room beside its item opens below or above it, indented. Opening on hover with no delay, the slide between submenus and the menu staying open on a tick are this design system's own decisions.

### Popover
- **Surface:** `{colors.sheet}` fill, the 1px inset Hairline ring, `--shadow-popover`, `{rounded.lg}` (10px) and 12px padding, 15rem wide and capped to the available width and height, scrolling when its content is taller, 4px below the start of its trigger on the `--z-index-popover` layer. A popover holding a card drops its own padding and ring, which the card draws.
- **Content:** an optional title in 14px medium, an optional description in 12px Muted Ink, then the content at 12px, the parts `{spacing.related}` apart.
- **Opening:** on press, without taking over the page; also 300ms after hover where its trigger does nothing else when pressed.
- **Motion:** opens over `--transition-duration-quick` (150ms) with `--ease-out`, from `--preview-card-enter-scale` (97%), and closes instantly; no motion under reduced motion.

### Separator
- **Line:** a 1px Hairline, across its container or 16px tall and centred in its row.
- **Spacing:** no margin; the container's gap sets it. A `Menu` divides its items with it; the selection bar's menu keeps `SelectionBarMenuSeparator`.

### Label
- **Text:** 14px medium, in the colour of the text around it.
- **Layout:** a row as wide as its contents, at least 24px high and 44px on a coarse pointer, with `{spacing.related}` between a control and its words; a control sits on the first line of words that wrap.
- **Disabled:** a not-allowed cursor when it is disabled or holds a disabled control; the control dims itself.

### Keycap
- **Surface:** a `<kbd>` 20px high and at least 20px wide, Quiet Grey fill, no border, 5px side padding and an 8px squircle corner (`calc(var(--radius) * 0.8)`, round where `corner-shape` is unsupported). A 2px inset bottom edge in `--color-keycap-edge` (14% black, 18% white in dark) and a 3px inset in `--color-keycap-shade` give it depth; it casts no shadow. Text is the 12px label in Ink.
- **Combination:** `KbdGroup` draws one cap split into segments by a 1px gap the page shows through, with no plus sign. A group of groups draws no cap and spaces them `{spacing.related}`.
- **Symbols:** ⌘ ⇧ ⌥ ⌃ ↵ ↑ ↓ ← → are Hugeicons cropped to their bounds in a box as high as a capital letter, with a 1.25px stroke.
- **States:** a held key fills with `--color-keycap-pressed` and takes a 1px inset `--color-press-shadow`; a lone cap, or the whole group once the shortcut is complete, moves 2px down over `--transition-duration-quick`. On success a `--color-keycap-sheen` band crosses the cap once over `--transition-duration-streak`, blended with `overlay` so the letters keep their contrast. Reduced motion keeps the fill and drops the movement and sweep. Forced colours draw a 1px outline.

### Entity
- **Style:** an Avatar at size `lg` (24px), initials or a picture, then the name, then an optional one-line description in Muted Ink that truncates before the name; media alone at narrow widths.

### Card
- **Style:** Sheet with one Hairline border, 12px padding and `{rounded.lg}` (10px); no shadow. The hairline is a 1px inset ring, not a border, so it takes no width. The name is 16px semibold (`text-base`), two steps above the 12px ID (medium, tabular, Muted Ink) and description. When it holds a `CardLink`, hover tints it with Ink at 4% and the link's hit area covers the card.
- **Parts and ranks:** `CardSubject` (rank 1: an optional picture, the ID, the name in at most two lines, a one-line description), `CardFacts` (rank 2: in a row in the same order on every card; as `md` inline items one per line, a 16px Muted Ink icon then a value that names itself; or labelled one per 24px line when the label is the information), `CardDescription`'s `more` (rank 3: the word more after the description, underlined at 25% Ink, which opens the content in place under it and reads less while open), a hover card on a fact (rank 4), `CardLink` (rank 5) and `CardFooter` last (one muted 12px line, 24px high, no divider). Every action, a button or a link, goes in `CardAside`, never the footer.
- **Picture:** `CardMedia` runs to the card's top and side edges inside its 1px ring, with top corners at `{rounded.lg}` minus the 1px ring (9px), square bottom corners and a 1px border-token line under it, cropped to 16:9. With no picture, a hidden one or one that fails to load, the 16:9 box is Quiet Grey with an icon and "No picture", "Hidden" or "Unavailable" in Muted Ink. Summary and metric cards have no picture. A person card puts a 40px `Avatar` after `CardMedia`: the picture crops to a 3:1 cover, the avatar sits half over its bottom edge with a 2px ring in the card colour, tinted with the card while it is hovered or focused; in forced colours the avatar is a Canvas circle with a 2px CanvasText outline, and a missing cover draws a cover generated from the person's seed (below); while loading, with no seed, hidden or failing to load, it is an empty Quiet Grey banner with no icon or words.
- **Generated cover:** `CardMedia kind="generated"` draws the seed's Hills, Contours, Dots or Waves on Art Surface in Art Tone 1–3, cropped to fill its box. While a mouse or pen is over the card, the hills ridges shift toward it (far 12, middle 7, near 3 units across; 6, 4, 2 down) over `--transition-duration-quick` with `--ease-out`; each contour line after the summit darkens in turn, 0.6 × quick (90ms) apart, over `--transition-duration-streak`; dots within 48 units of the pointer grow up to 1.8× plus 2 units, redrawn on each pointer move with no transition; waves drift one wavelength at a constant speed over 2 × streak (1.4s); a shiny seed adds one Streak White pass in soft-light over streak. The summit line stays marked at rest, and contour and wave lines keep 1px and 1.5px at every card width. Nothing moves for touch, on a device whose primary pointer is coarse, or under reduced motion. This motion is the design system's own decision; no source in the UX references covers it.
- **Aside:** `CardAside` takes the top right beside the card's first part, or beside the ID under a picture, or beside the avatar on a person card. Its always-shown items take at most a third of the content width (`--card-aside-max`, 33cqw); the part beside it keeps at least half. Its actions slide in over `--transition-duration-quick` (150ms) with `--ease-out` on hover, focus or while a menu is open, and show always on a coarse pointer; the aside reserves their width, so nothing reflows.
- **Action:** `CardAction` is 24px in the label type, Muted Ink, `{rounded.sm}`; hover tints it with Ink at 7%, and the tint stays while its menu or popover is open. At most two, then a ⋮ menu; menus and hover cards open 4px below their trigger, start-aligned.
- **Metric:** the figure leads at the top left in the display type (24px, 600) with tabular figures, its change in `CardAside`; a figure longer than 12 characters switches to compact notation, and a change from zero shows a muted dash.
- **Icons:** `CardMedia` takes an `icon` from any icon library; inline SVG is the default.

### Missing fact
- **Style:** the word "Unavailable" or "Hidden" in Muted Ink in place of a rank 2 value; the reason is stated once outside the list. Where the property's name is not on screen, as in a card's row of facts, the word follows the name: "Owner unavailable".

## Do's and Don'ts

### Do:
- **Do** take every colour, radius, spacing, type, shadow, motion, layer and breakpoint value from a token; tokens are authored in `registry/tokens` and generated into `registry/styles/tokens.gen.css`, `theme.gen.css`, `seed.gen.css` and `theme-presets.gen.css`.
- **Do** give a container of content `{rounded.lg}` and run its media to its edges.
- **Do** pad a container of controls by 4px with `{rounded.lg}`, and a container of content by 12px with `{rounded.lg}`.
- **Do** name a figure's unit in its column header, such as Amount (AUD).
- **Do** let the container set the gap between its children from `--spacing-run`, `--spacing-related`, `--spacing-section` or `--spacing-page`.
- **Do** keep row actions hidden until hover, focus or selection, and always visible on a coarse pointer.
- **Do** give every hit area at least 24×24px, and 44×44px on a coarse pointer.
- **Do** use tabular figures for any number compared down a column.

### Don't:
- **Don't** draw a line, border, fill or hint at rest that the caller does not need at rest; the button's lit surface is the one exception.
- **Don't** draw the accent (Signal Orange by default) at full chroma on anything the caller cannot act on, except the open tab's bar.
- **Don't** show a state by colour alone, or draw a shape alone that does not disclose its word.
- **Don't** put a shadow on a surface that sits in the page flow; a lit button's inset edges are not a cast shadow.
- **Don't** add a second typeface; use Mona Sans weights and widths. The monospace font in a `mono` table cell is the one exception.
- **Don't** give a component margin or a hard-coded radius; both come from its container.
- **Don't** write an untokenised value such as `text-[0.625rem]`, `z-50` or `duration-150` in a published component; add a token instead.
