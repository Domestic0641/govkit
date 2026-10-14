# Plan Review

## Round 1 — Preflight (automatic entry from Change Initiate)

- **Baseline:** `5fb6f0fe` (initiate), branch `change/make-governed-execution-incremental`, clean worktree, ordinary preflight ready, strict validation passes, `isPlanningComplete: true`.
- **Complete-plan readiness:** pass. Groups are named for results; each checkbox states its deliverable, check and pass condition; the proof run's effects are listed as bounded authorization A1; review, acceptance and archive are outside the ledger; `skip_specs` is absent and a `change-execution` delta exists.
- **Coverage / rigor:** `new` / Focused. Automatic entry, so Stage 1 is isolated. The plan names no reviewer and the owner has not chosen one, so dispatch waits for the owner's choice.

## Stage 2 — owner feedback before Stage 1

- **Feedback F1 (owner, 2026-10-14):** evidence ledgers grow to thousands of lines. The agent should use discretion to record important evidence, and keep source material as attachments or support.
- **Disposition:** accepted; protected-meaning correction confirmed by the owner ("Ok go"). It extends the approved per-task evidence behaviour and does not change the outcome. Smallest-sufficiency comparison: a rigid one-line limit was rejected because it drops important source material. Keeping the general evidence standard unchanged limits the correction to this change's Execute rule.
- **Route:** Change Update (same context) → Plan Review Preflight. Changed surfaces: `proposal.md` (What Changes, confirmation), `design.md` (decision 6, E4, A1 retention, Evidence 2), `specs/change-execution/spec.md` (progress-record requirement and one scenario), `tasks.md` (1.4, 2.2, 2.3).

## Round 2 — Preflight after the update

- **Coverage / rigor:** still `new` / Focused.
- **Stage 1 route (owner, 2026-10-14):** "Route to external reviewer". Stage 1 is performed by an external advisor under the Plan Review skill's External Advisory section, against this record's published checkpoint. Preflight, Stage 2, stability and all writes stay local.
