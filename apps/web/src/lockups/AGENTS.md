# lockups

- A lockup lives in `apps/web/src/lockups/<name>`, combines two or more different published components into one UI or UX pattern, is named for that pattern, and is never a registry item (ADR 0005).
- Name a lockup's main file `<name>.tsx`, and its `rules`, `story`, `data`, `styles`, `docs`, `drawing`, `page`, `canvas` and `test` files `<name>.<role>.<ext>`; name a helper module for what it holds.
- `<name>.canvas.tsx` holds what the canvas route renders; `<name>.drawing.tsx` holds the constellation when the canvas file does not.
- Name an example file `<name>.<variant>.example.tsx`.
- Put a file that more than one lockup imports in `shared/`.
- Register a lockup in `lockups.ts` and `../markdown/lockup.ts`, and add its routes under `../routes/playground/lockups` and `../routes/canvas/lockups`.
- A registry component serves the stories of the lockups built from it; a component no lockup lists fails `apps/web/src/lockups/lockups.test.ts`.
- Run the impeccable critique, including every row of the Laws of UX tests in `docs/contexts/design-rules.md`, on every lockup after it is built, and fix every issue it reports before the lockup moves to `registry`.
