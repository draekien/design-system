# Writing for each reader

Read before writing copy in a component or lockup, any text on the docs site, a rule or story, a JSDoc comment, a registry `description` or `docs` field, or a changelog entry.

## Readers

| Reader | Reads | Needs |
| --- | --- | --- |
| End user of a built screen | copy inside components and lockups: labels, messages, tooltips, `sr-only` text | the word to act on |
| Design system user | the home page, the Rules page, lockup and experiment pages | the decision each rule makes and the goal it serves |
| Component consumer | component and lib pages, registry `description` and `docs`, changelogs, JSDoc in the editor | how to install, wire and not misuse a part |
| Maintainer and agents | `source`, `basis` and `detail` fields, `DESIGN.md`, tokens, `.impeccable/review/` ledgers | why each decision was made, and the full spec |

## Every reader

- Never write a sentence that describes what the reader can already see in the specimen, preview or code beside it.
- Never print provenance on the site: `source`, `basis` and `detail` stay in source files.
- Never name a token in site prose, such as Ink or Muted Ink; the token belongs in code and `DESIGN.md`.
- A section heading takes no description; when it needs one, the heading is wrong.

## End user

- A message states what failed, then why when it is known; the control that recovers sits beside it and the message never names that control.
- A label names the action, such as `Remove Security`; `docs/contexts/design-rules.md` "Triggers" states a trigger label's form.

## Design system user

- A rule's `rule` field is one sentence stating the decision, with no measurement; the measurement is drawn in the constellation or the States view.
- A rule's full spec goes in its `detail` field, which the site never prints.
- A story prints Who, Situation, Primary action, Never needs and the goals with their visits; never the `basis`.
- A lockup page groups its rules under the goal each serves.
- A lockup combines two or more different components into one UI or UX pattern and is named for the pattern, such as People panel; one component placed in several contexts is a set of examples on its component page.

## Component consumer

- A registry `description` is one sentence of at most 25 words saying what the item is for.
- An example's description is one sentence of at most 20 words saying when to use it.
- Usage is at most 50 words.
- A part or prop takes a JSDoc comment only for what its type and its specimen cannot show: what a screen reader hears, wiring the consumer must add, a misuse to avoid, or behaviour with no visible result; the site's API table reads that comment.
- A registry `docs` field holds the component page link, the tokens prerequisite and the wiring a consumer must add; the terminal shows no specimen.

## Maintainer and agents

- A rule's `source` names the reference or design rule it follows, or says it is this design system's own decision.
- A story goal's `basis` names the developer's answer, a reference or a rule (ADR 0006).
- Measurements live in `DESIGN.md` and the tokens, never in site prose.
