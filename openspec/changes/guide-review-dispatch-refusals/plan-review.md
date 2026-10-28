# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `4c6029a0`).
- **Placement:** branch `change/guide-review-dispatch-refusals`, base `main`
  `e6a6fea9`, tip `4c6029a0`, clean.
- **Readiness:** `isPlanningComplete: true`. The schema reports proposal,
  design, the `governed-review` spec delta and tasks. There's no `skip_specs`
  marker. `openspec validate --strict` reports the change valid.
- **Practice archive:** `passed` against `main`, with no paths.
- **Coverage:** `new` (first complete plan).
- **Rigor:** Focused. It changes agent-facing review instructions and the
  review-dispatch guard. There's no security or permission model change.
- **Stage 1 mode:** isolated and read-only, as automatic `new` Focused review
  requires. The reviewer pair comes from Model roles (`plan-reviewer` default
  tier, `ask-on-escalation`).
