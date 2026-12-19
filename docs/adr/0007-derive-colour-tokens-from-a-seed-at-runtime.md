---
id: 0007
title: Derive colour tokens from a seed colour at runtime with CSS relative colour
status: accepted
date: 2026-12-19
deciders: [william-pei]
tags: [tokens, distribution]
supersedes:
superseded-by:
---

# 0007 — Derive colour tokens from a seed colour at runtime with CSS relative colour

## Context

ADR 0004 generates every colour token as a fixed oklch value in `:root` and `.dark`. A consumer who wants a different accent must override `--primary`, `--ring` and `--primary-foreground` in both themes, and pick a text colour that passes contrast on the new accent. An application that lets its own users pick a theme must do this in JavaScript at runtime.

The owner asked for a theme generated from one starting colour, at least three variations of it, oklch throughout, and `contrast-color()` for text on the accent. The owner also required the theme to change at runtime, from CSS the consumer writes, with a set of named presets to choose from.

On 2026-12-19 these were verified in Chromium, Firefox and WebKit: relative colour `oklch(from var(--seed) l c h)`, `clamp()` and `min()` inside its channels, and `oklch(from contrast-color(var(--primary)) …)`. `contrast-color()` became Baseline in April 2026 and returns only white or black. A custom property resolves `var()` on the element that declares it, so a rule declared on `:root` does not follow a `--seed` set on a descendant.

## Decision

We will publish one input custom property, `--seed`, and derive `--primary`, `--ring`, `--primary-foreground` and the neutral surface tokens from it with CSS relative colour, inside an `@supports (color: oklch(from red l c h))` block that follows the static values ADR 0004 generates. Each derived token carries its recipe in the DTCG file as `$extensions["me.wpei.derive"]`, and a Terrazzo plugin in `registry/tokens/seed-theme.ts` writes the rules to `registry/styles/seed.gen.css` and to the `tokens` item's `css` field. The rules are declared on `:root`, `[data-theme]` and `[data-mood]` (and `.dark` variants), so a `--seed` or `data-mood` set on any element re-derives the tokens beneath it. `data-mood` takes `neutral`, `tinted` or `vivid` and sets the chroma of the seed hue in the neutrals. Named presets are `[data-theme="<name>"]` blocks that set only `--seed`, published as the separate `theme-presets` registry item.

## Consequences

- A consumer changes the whole accent and its contrast with one declaration, such as `:root { --seed: oklch(0.6 0.15 240); }`, and changes it at runtime by setting an attribute or a style.
- With no override, the derived values equal the static values: the default `--seed` is today's light `--primary`, and the light ring and foreground formulas reproduce today's values.
- Browsers without relative colour draw the static values ADR 0004 generates, so they ignore `--seed`.
- Browsers without `contrast-color()` take the text colour on the accent from a lightness threshold at L 0.565, which matches `contrast-color()` for every preset.
- The derived selectors keep the specificity of the static blocks (`:root`, `.dark`), so a consumer's later `:root { --primary: … }` still overrides the derived value.
- The formulas live in TypeScript and the recipes in the token files; a change to a formula needs a rebuild, and `generated.test.ts` fails when the committed output differs.
- Every derived token is re-declared on every `[data-theme]` and `[data-mood]` element, which adds style recalculation on those subtrees.

## Alternatives considered

- **Generate one static theme per seed at build time**: rejected because a consumer's users could not pick a colour at runtime; every theme would need a build.
- **A JavaScript function that computes tokens from a seed**: rejected because it adds a runtime dependency to every consumer and draws the default theme only after the script runs.
- **Declare the derived rules on `html:root`**: rejected because its specificity (0,1,1) overrode a consumer's later `:root { --primary: … }`.
- **Presets in the `tokens` item**: rejected because a consumer who wants only their own seed would install 13 unused rule blocks.

## Amendments
