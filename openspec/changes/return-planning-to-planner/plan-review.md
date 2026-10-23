# Plan Review

## Round 1 — automatic entry from Change Initiate

- **Entry provenance:** automatic, from Change Initiate's `initiate:`
  checkpoint `a9d457e84df6d804cf43d3d66583780c09a8daa8` on
  `change/return-planning-to-planner`, base `main`
  `74e199188af8b5742f9e0a2ed1d76c42c84b92ee`, clean worktree.
- **Complete-plan readiness:** passed. Status reports
  `isPlanningComplete: true`; proposal, design, five capability deltas and
  `tasks.md` (16 open tasks) exist; `openspec validate --strict` passed.
- **Practice archive:** `specs-invalid`. Paths:
  `openspec/specs/{change-execution,change-review,governed-work,plan-review}/spec.md`.
  Detail: seven merged requirements over the 500-character body limit
  (governed-work 372, 417, 418; plan-review 101, 102; change-execution 77;
  change-review 35). `main`'s specs have no such issues, so all seven come
  from this change's MODIFIED blocks.
- **Stage 2 disposition (PR1-1, plan defect, blocking-now):** the archive
  would fail strict validation. Correction within protected meaning, routed
  to Change Update in this session; expected coverage `bounded`. Edit: shorten
  each body to 500 characters or less by moving detail into scenarios; the
  requirement meaning is unchanged. No owner question.
- **Change Update result:** the seven bodies were shortened; four scenarios
  were added that carry the moved detail ("Helper addresses a session it did
  not start", "Close the change's planner", "Correction size decides the
  session", "The planner takes the escalation"). `openspec validate --strict`
  passed.
