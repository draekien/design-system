---
paths:
  - "apps/*/src/**/*.gen.*"
  - "apps/*/src/**/*.g.*"
  - "registry/**/*.gen.*"
  - "registry/**/*.g.*"
---

# Generated files

- Never edit by hand. Rerun the generator; if the generator is unknown, ask which one.
- `pnpm build` regenerates the token files in `registry/styles` from `registry/tokens`.
