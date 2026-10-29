## Context

The helper runs the Paseo CLI through four inline `execFileSync` runners: `paseo.mjs:125` (`startLifecycle`), `paseo.mjs:243` (`operation()`, used by `close-source` and `mark-planner`), `review.mjs:168` and `profiles.mjs:98` (`profile`). None sets `stdio`, so child stderr is inherited by the helper's process and reaches a caller that merges streams.

## Decisions

1. Add `stdio: ['ignore', 'pipe', 'pipe']` to each of the four runners. On failure `execFileSync` attaches captured stderr to the thrown error (already read by `isTitleRejection`); on success it is discarded.
2. Add one sentence, at `review-and-response.md` beside the `start --kind` block (line ~319) and at `harness-workspaces.md` § Owner-approved session launch (line ~393): "Once `start` has returned, never run it again for the same work; if its output cannot be read, inspect it or ask the owner instead of retrying."
3. The scenario is scoped to Paseo stderr; git calls and Node runtime warnings are out of scope.

## Alternatives rejected

- Launch-key runtime guard: disproportionate (see proposal Baselines).
- Instruction only: leaves the mechanical cause in place.

## Risks

A repeat with another cause is still possible; the instruction covers it procedurally.
