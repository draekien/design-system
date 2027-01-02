# lockups

- A lockup lives in `apps/web/src/lockups/<name>`, shows one way to arrange two or more different published components into a common layout, as a shadcn block does, is named for that pattern, and is never a registry item (ADR 0005, ADR 0009).
- A lockup's `description` in `lockups.ts` states the purpose that `docs/contexts/design-rules.md` ranks its content against.
- Add `<name>.rules.ts` only for the rules a lockup follows that are worth showing on its page; a lockup without rules passes `[]`.
- A component needs no lockup; add or extend one when there is a layout to show.
- Name a lockup's main file `<name>.tsx`, and its `rules`, `data`, `styles`, `docs`, `drawing`, `page`, `canvas` and `test` files `<name>.<role>.<ext>`; name a helper module for what it holds.
- `<name>.canvas.tsx` holds what the canvas route renders; `<name>.drawing.tsx` holds the constellation when the canvas file does not.
- Name an example file `<name>.<variant>.example.tsx`.
- Put a file that more than one lockup imports in `shared/`.
- Register a lockup in `lockups.ts` and `../markdown/lockup.ts`, and add its routes under `../routes/playground/lockups` and `../routes/canvas/lockups`.
- Run the impeccable critique, including every row of the Laws of UX tests in `docs/contexts/design-rules.md`, on every lockup after it is built, and fix every issue it reports before the lockup moves to `registry`.
