## 1. Helper

- [x] 1.1 Add `stdio: ['ignore', 'pipe', 'pipe']` to the Paseo runners at `.openspec-kit/lib/session-handoff/paseo.mjs` (startLifecycle and `operation()`), `review.mjs` (startReview) and `profiles.mjs` (profile) (design 1).

## 2. Documentation

- [x] 2.1 Add the design-2 sentence beside the `start --kind` block in `.openspec-kit/standards/review-and-response.md` and in § Owner-approved session launch of `.openspec-kit/standards/harness-workspaces.md`. No other wording changes.

## 3. Tests and evidence

- [x] 3.1 In `tests/session-handoff.test.mjs`, spawn `.openspec-kit/bin/session-handoff.mjs profile --kind plan` with `PASEO_CLI` set to an executable stub that writes `Using workspace ...` to stderr and valid JSON inventory to stdout, with stderr merged into stdout, and assert the output parses as one JSON result without the stub text. The other three runners get the identical one-line change, checked by inspection in review.
- [x] 3.2 Run `node --test tests/session-handoff.test.mjs`, the full `npm test`, and `openspec validate guard-repeated-session-launch --strict`; record results in `evidence.md`.
