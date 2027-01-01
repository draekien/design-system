---
id: 0009
title: Define a lockup as a common layout
status: accepted
date: 2027-01-01
deciders: [william-pei]
tags: [composition, process]
supersedes: 0006-start-every-surface-from-a-user-story
superseded-by:
---

# 0009 — Define a lockup as a common layout

## Context

ADR 0006 required a typed user story before any lockup, experiment or design rule: who the user is, their situation, their goals ranked by visits, the primary action and what they never need. Agents read each field as a limit on what the built screen may hold. A lockup is meant to show one way the components can be arranged into a common layout, as a shadcn block does, not to specify a screen for one user. `docs/contexts/design-rules.md` still needs something to rank content against.

## Decision

We will define a lockup as a common layout of published components, with a one-line `description` stating its purpose, and we will remove user stories. The design rules rank content against that purpose, and against the purpose a component's docs page states where no lockup applies. A component ships without a lockup unless there is a layout to show, and a lockup has a rules file only for rules worth showing on its page.

## Consequences

No interview precedes a lockup, and rules no longer carry a `serves` value that the type check verifies. Nothing checks that a rule is needed, or that a component is shown composed with others. The ranking of goals by visit frequency is lost: a surface with several competing uses is ranked from one sentence, on the judgement of whoever builds it. The developer's answers recorded in the deleted story files remain only in git history.

## Alternatives considered

- Shrink each story to a purpose and a primary action: rejected because a separate typed file for two strings repeats the lockup's `description`.
- Keep the stories and reword the guidance to call them illustrative: rejected because agents would still read the persona, visit frequencies and `neverNeeds` fields.
- Drop purpose and fix ranks by slot alone: rejected because default order and what a narrow surface hides would then have no stated basis.
- Require every component to appear in a lockup: rejected because lockups would be built to pass a test.

## Amendments
