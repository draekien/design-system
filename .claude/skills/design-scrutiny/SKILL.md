---
name: design-scrutiny
description: Scrutinizes every detail of a registry component or lockup design and splits a design too large to settle at once into smaller designs. Use when designing a registry component or lockup, or changing or reviewing its visual treatment, states or composition, after `/impeccable shape`'s brief is confirmed, or when the user says "obsess over the design", "go over every detail", "review this component's design".
argument-hint: "[create|review] [component-or-lockup]"
---

# Design scrutiny

A design is settled only when every detail has a decision with evidence behind it. The default failure is a design that is decided at rest and undecided everywhere else: the state combinations nobody drew, the edge nobody measured against the page, the motion on a control the user cannot change, the consumer whose layout moved. This skill orders the work that finds those gaps. `AGENTS.md`, `docs/contexts/design-rules.md` and `DESIGN.md` hold the rules; this skill does not restate them.

The mode is `create` for a new or changed component or lockup, and `review` for an existing one. `create` runs on the brief `/impeccable shape` confirmed: shape decides what to build and its direction, and the ledger decides every detail the brief leaves open. Both modes run the size check first, then fill the **detail ledger**.

## Size check

Run it before any detail work, and again whenever a ledger row adds a part, a token, a rule edit or a consumer. A design is too large when any of these holds:

- it would need more than one decision summary, because `AGENTS.md` caps a summary at eight rows;
- it changes the visual treatment of more than one existing registry item; a consumer that only swaps in a new item without restyling it does not count;
- it holds a behaviour that spans parts or components, such as a delay one row passes to the next, which needs state in every consumer;
- it adds a token, a design rule or a new item, and also restyles an existing item;
- one ledger row cannot be decided until another design ships.

Split along dependencies, so each smaller design ships and is critiqued on its own:

| Order | Smaller design |
| --- | --- |
| 1 | the tokens and rule edits the rest needs |
| 2 | the leaf component alone |
| 3 | each consumer that renders it, adopting it with props unchanged |
| 4 | behaviour across components |
| 5 | the lockup |

Show the split to the user as a numbered list, one line per smaller design with what it decides. The first smaller design continues in the current branch. Open each of the others as a GitHub issue, in that order, naming the smaller design it depends on; each runs through this skill when its issue is taken up. Defer any design in row 4 until a story goal names the need: cross-component behaviour costs state in every consumer and is the first thing cut for maintenance.

Done when no design in scope meets any of the five conditions above.

## Detail ledger

Copy [assets/detail-ledger.md](assets/detail-ledger.md) to `.impeccable/review/<name>-ledger.md`, and add that folder to `.gitignore` if it is missing. Fill every row. Each cell holds a decision and its evidence: a measured value, a rule or ADR, a source in `docs/references/ux-references.md`, or the user's answer. A row the design has no part for holds "n/a" and the reason. A blank cell or "TBD" means the design is not settled.

Fill the rows in the ledger's order: parts first, because every later row is a question about a part.

### State matrix

List every state the component's primitives and props expose, from the primitive's documentation for the pinned version. For a lockup, list every fixture state in `packages/fixtures` and every state of its components. Cross the axes: value states × whether the user can act (enabled, disabled, read-only) × validity × interaction (rest, hover, focus-visible, pressed). Each reachable combination gets a row with the treatment of every part that changes. Strike combinations that cannot occur, and say why. Then add the environment axes as columns on every row: light and dark theme, fine and coarse pointer, motion and reduced motion.

A combination the user cannot act on takes no hover change and no motion. Motion tells the user something changed because of their input; on a part they cannot change it says nothing true.

### Measured edges

Measure every pair the eye uses to find an interactive part, in both themes, and write the ratio: its edge against the page, its fill against the page, its content against its fill, the focus ring against the page. A non-text control needs 3:1 (WCAG 1.4.11). Measure the fill on its own: a fill below 3:1 against the page needs an edge in a colour that clears it, even when the content on the fill passes. Compute ratios from the token values in `registry/tokens`, never from a screenshot.

### Motion

For each transition, write the property, the duration token, the easing and the trigger, plus what reduced motion keeps. Then remove one effect at a time and keep only those whose removal loses information. A press effect, a bounce or a delay between siblings usually fails that test.

### Browser support

For every CSS property MDN does not mark as baseline, animated or not, write the fallback each browser draws, then render the specimen with the property removed to confirm the fallback is acceptable on its own. Read MDN at the moment of use; support changes between releases.

### Consumers

List every registry item and lockup that renders the component (search `registry` and `apps/web/src/lockups` for its import). For each, write whether its props change and where `className` lands before and after; wrapping a primitive inside a consumer moves the consumer's `className` to the primitive unless the consumer says otherwise, and that move goes in the consumer's changelog. Compare sibling consumers with each other: a tooltip, label or reveal rule present in one and missing in another is a defect of this design.

### Options before choices

Where a row has more than one viable answer that changes how the component looks or moves, build each option in one prototype page in `.impeccable/review/` and let the user choose between the rendered options. Give the prototype a control that slows motion down, so the user can judge each transition at a speed they can see.

Done when every ledger row holds a decision with evidence or "n/a" with a reason, and every option the user chose is recorded in its row.

## Review mode

Fill the ledger from the shipped code and its docs page instead of from a plan. For each row, cite the file and line the decision comes from. A row the code decides by accident, such as a hover colour that also applies while disabled, is a finding. Report the findings ranked by what the end user would notice first, then propose the fix for each as a ledger row.

Done when every row cites code, is a finding, or holds "n/a" with the reason.

## Gotchas

- `cn` runs tailwind-merge, which drops a class it reads as conflicting with a later one. After composing a long class list with `cn`, assert in a scratch test that the output equals the joined input.
- A mark drawn with `stroke-dasharray` needs `pathLength="1"` on the path, so the dash values do not depend on the path's real length.
- A non-round corner shape at a small size can read as a different radius from its neighbours. Compare it at 100% zoom beside the components it sits next to, not alone.

## Hand-off

Each row of the decision summary `AGENTS.md` requires is a ledger decision that has more than one viable answer, or that `AGENTS.md` reserves for the user. Rows settled by a rule, an ADR or a measured value stay out of the summary. After the build, the States view renders one specimen per reachable row of the state matrix, and the impeccable critique also checks the built component against the ledger: pass it the path `.impeccable/review/<name>-ledger.md`, because the critique does not open the ledger unprompted.

Done when the decision summary has at most eight rows, each traceable to a ledger row, and the user has approved it.
