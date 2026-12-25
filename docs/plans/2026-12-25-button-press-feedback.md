---
title: Button lit surface and press feedback
date: 2026-12-25
status: done
---

# Button lit surface and press feedback

Follows [ADR 0008](../adr/0008-ship-behaviour-as-headless-hooks-the-consumer-wires.md) and the Pressing rules in [design-rules.md](../contexts/design-rules.md).

## Goal

`Button` and `ButtonLink` look more premium at rest and show where they were pressed. Today a press draws a 7% tint of the text colour over the whole button and nothing else moves.

## Behaviour

| Look | Lit surface | Inset shadow | Disk |
| --- | --- | --- | --- |
| `primary`, `secondary`, `hero` | edges and gradient | yes | yes |
| `outline`, `destructive` | edges | yes | yes |
| `ghost` | none | yes | yes |
| `inline` | none | no | no |
| hold button | by variant | yes | no |
| confirm button | by the look it draws | yes, on both presses | yes, on both presses |
| disabled, loading | by variant | no | no |

- The `hero` streak is unchanged and the press effect draws over it.
- The 4% hover tint and the 7% tint while a popup is open are unchanged.
- The disk replaces the 7% tint on a press, except under reduced motion.
- Releasing runs the action as today. Leaving the button or a cancelled pointer ends the effect and runs nothing.

## Changed after the first build

The owner removed the tilt on 2026-12-25 after trying it; the inset shadow now carries the pointer direction.

## Values

Chosen on a prototype in light mode.

| Value | Setting |
| --- | --- |
| Extra shadow at the nearest edge | up to 2px left or right, 1.5px top or bottom |
| Dead zone | middle 35% of the width and of the height, per axis |
| Disk growth, fade | 250ms, 250ms, both `--ease-out` |
| Disk on `primary`, `hero` | white at 24% under a dark label, black under a light one |
| Disk on `secondary`, `outline`, `ghost` | near-black at 8% |
| Disk on `destructive` | Alert Red at 12% |
| Inset shadow | `0 1px 2px`, black at 20%, plus the pointer layer at 3px blur |
| Top edge, bottom edge | white at 22%, black at 5% |
| Gradient | white at 9% to transparent at 55% of the height |

## Build

- Colours and durations are tokens in `registry/tokens`, with the `--ease-out` curve. The shadow geometry and disk opacities are written in `button.css`, as the shimmer's geometry is.
- The handlers set the shadow's direction on the button's element and add the disk to a clipping layer inside it. The button keeps no `overflow: hidden`, which would cut off the 44px touch area of `sm` and `icon-sm`.
- The inset shadow changes without a transition, so a press does not repaint on every frame.
- `ButtonLink` gets the same handlers. An element styled with `buttonClass` gets the lit surface and no press effect.
- Caller `onPointerDown`, `onKeyDown` and related handlers still run.
- `button.changelog.json`, `tokens.changelog.json`, the item's `docs`, the button docs pages, `DESIGN.md` and `.impeccable/design.json` change in the same change.
- `DESIGN.md` says surfaces are flat and that nothing draws a hint at rest the caller does not need. The lit surface is a stated exception there.

## Settled during the build

- Dark mode: sheen white 5%, top edge white 10%, bottom edge black 10%, inset shadow black 40%; the disk colour is the same in both modes.
- A confirm button draws the lit surface of the look it arms with, with no separate token.

## Done when

- A press near an edge deepens the shadow on that edge, a press in the dead zone and a key press deepen no edge, and each is covered by a test.
- A hold button draws no disk; a disabled, loading or inline button draws no effect.
- The button's `transform` never changes.
- A trace of one press shows no `Layout` or `Paint` on each frame. Measured: 2 `Layout` events per press, from adding and removing the disk element, against 0 before; `Paint` 10 to 11 against 12 before.
- `pnpm check`, `pnpm typecheck`, `pnpm test` and `test:layout` pass, and the impeccable critique of the button specimen reports nothing.
