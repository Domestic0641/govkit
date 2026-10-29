# Evidence and Acceptance Plan

- **Acceptance:** each scenario in `specs/governed-work/spec.md` maps to a stubbed-`run` test in `tests/session-handoff.test.mjs` (tasks 3.1–3.2); full suite and strict validation pass (3.3).
- **Live check:** Paseo label syntax confirmed against the installed CLI (task 1.1). No live duplicate launch is required.
- **Agent-behaviour surfaces:** `harness-workspaces.md` gains a refusal-handling instruction; mechanical proof is the helper refusal itself (tests), so no live agent run is planned.
- **Testing guidance:** a few cheap unit tests in the existing file; no new guide.

# Documentation Plan

- `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch — task 2.1.
- Helper usage text — task 1.4.

# Plan readiness

Complete: proposal, design, one governed-work delta (3 added requirements), tasks (10). Accepted-owner reconciliation: governed-work launch requirements (6227–6524) unchanged-compatible, new requirements add a pre-launch refusal; governed-review "Review launches share the lifecycle launch safeguards" (2285) unchanged-compatible, since the new check runs inside the shared `launchSession`. `skip_specs` not set. Strict validation passes.
