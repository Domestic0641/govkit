# Plan Review — adopt-qualified-openspec-upgrade

## Round 1

- **Baseline:** `ed29a2073cbdbfd55a96dbdca7a595f7cd2b1c7b` (published `change/adopt-qualified-openspec-upgrade`).
- **Coverage / rigor:** new; Focused. Stage 1 performed as External Advisory (read-only) in the same conversation; the owner directed that the Temporary Supplemental Planning Instructions apply to this plan.
- **Local checks:** checkpoint matches remote; strict 1.8.0 validation and `isPlanningComplete` pass. H7 resolved: no accepted requirement demands strict 1.8.0 validation of the source specs. H1–H6 need 1.14.1 or Windows access and are deferred to early Execute under A1, with fallback routes recorded in design Open Questions.

### Stage 2 dispositions

All items accepted; class protected-plan correction unless noted; route Change Update → Plan Review.

| Item | Finding | Realization |
|---|---|---|
| F1 | Task 2.1 regeneration inherits user-global config (`runtime exec` passes env through); inventory check was "includes". | Design Decision 3, task 2.1, Evidence 2. |
| F2 | Release bundle hard-codes `integrationRevision`/`openSpec` 1.8; upgrades would not regenerate skills. | Design Decision 7, task 3.1. |
| F3 | Guard in `validatePreparedRuntime` cannot see installed version, runs twice and during install, codes rewritten. | Design Decision 4; `toolkit-installation` delta wording and fail-closed scenario; task 3.2. |
| F4 | Codex qualification would fail under a differing pin; `project-runtime-selection` was not unchanged-compatible. | Owner D1 Option A. Decision 5; two MODIFIED `openspec-runtime-integration` requirements; new `project-runtime-selection` delta; proposal. |
| F5 | Generic-placement requirement says "exact OpenSpec 1.8 runtime". | MODIFIED delta, wording only. |
| F6 | Purpose route deferred without text. | Owner D2: exact text and completion exception in Decision 6. |
| F7 | Prepare ran before contract edit. | Task 1.2, Decision 8. |
| F8 | Proof fixtures, Windows path underspecified. | Evidence 3/4, groups 3–5; archive rehearsal and dual-version validation dropped. |
| S1–S4 | Activity groups, combined tasks, unbounded effects, implicit early path. | Five outcome groups; A1 section in design; task 2.2 smoke. |

### Minimum sufficiency

Baseline unchanged (Item 1 runtime selector, Item 2 specs). Added only: the revision bump, correctly placed guard, truthful Codex claims, concrete proof. Removed: archive rehearsal, structured-output comparison, extra updater test, prescribed internals, dual-version validation. Roadmap Item 3 unchanged.

### Owner decisions

- D1: Option A approved (Pi is the supported harness; `codex` retained as `.agents/skills` output location).
- D2: Purpose text and completion exception approved.
- A1: bounded execution authorization approved; effective only in Change Execute.

### Evidence and acceptance preview

Automated Evidence 1→group 1, 2→group 2, 3→groups 3–4, 4→group 5. Human Acceptance 1 includes the D1 boundary. Nothing inferred as accepted.

## Round 2 (after Change Update `0d4d8909`)

- **Coverage / rigor:** bounded to the Round 1 correction diff `ed29a207..0d4d8909`; context-integrated Stage 1. Limitation: performed in the same context that authored the corrections.
- **Checks:** strict validation passes; `git diff --check` clean; every MODIFIED requirement matches an accepted requirement name and preserves all accepted scenarios (added: "Codex is qualified under a differing pin"); proposal, design Decisions 3–8, A1, Documentation Plan, deltas and the five task groups agree; every checkbox states deliverable, verification and expected result; the ledger excludes review, acceptance, completion, archive and the Purpose write.
- **New defects:** none.
- **Result:** stable. Plan stability grants no execution authority; A1 applies once Change Execute is separately started.
