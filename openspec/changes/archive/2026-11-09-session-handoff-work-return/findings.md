# Change Review findings

## Round 1 — delivery `f185353e` (baseline `afd01c23`)

- **Provenance:** automatic (Execute's return to this planner, approval "Ok proceed as recommended").
- **Coverage:** `new` (first complete delivery); isolated read-only Stage 1, session `abceea65-eb47-4ad7-a996-53ef3f288469` (pi-reviewer, Opus 5.5 low), `review-collected`, validation clean.
- **Stage 2 checks (this session):** `node --test tests/session-handoff.test.mjs` 117 pass, 0 fail; `openspec validate --strict` valid; `.osgk/integration-check.yaml` unchanged since base.

| ID | Finding | Verified | Disposition |
| --- | --- | --- | --- |
| CR1 | The cwd fix found by E5 (`paseo.mjs:495`) has no regression test | yes | Implementation correction (E1 scope): add a unit test where `return` runs in a linked worktree whose path differs from the primary root and delivers to the planner there |
| CR2 | An unreadable `--packet-file` on `return` gives a raw `ENOENT` reason, not D4's `refused` + `problems` (`bin/session-handoff.mjs:139`) | yes | Implementation correction: a `return-packet-unreadable` problem, refused before any Paseo command, with a test |
| CR3 | `harness-workspaces.md:649` "never gets a second planner" overstates the guarantee; concurrent approved returns are not serialized | yes | Documentation correction within D6: qualify the sentence (only `planner-not-found` with approval starts a planner; concurrent approved returns are not serialized) |
| CR4 | Generated `governance-actions.html` is outside the Documentation Plan; the two test totals are unexplained | yes | Evidence correction: record the HTML as the expected consequence of 3.4, and state the scope of `./osgk-test` vs the integration check |
| CR5 (Preflight) | The pre-integration record has no checked tree id, so `matchesCheckpoint` cannot confirm it | yes | Evidence correction: rerun `./osgk integration-check run` on the corrected delivery and record its status line and tree id |

Not plan changes; no protected meaning affected. Routed to Change Execute under the plan's existing execution authority. The corrected delivery returns here as a `bounded` round 2.

## Round 2 — delivery `32d3ad6f` (bounded, context-integrated)

- **Provenance:** automatic return from executor `cc7a1004`; corrections CR1–CR5 only, no plan change.
- **Checks (this session):** diff `a5344894..32d3ad6f` touches only the bin read guard, the standard sentence, one test file and `evidence.md`; session-handoff tests 119 pass, 0 fail; strict validation valid; `matchesCheckpoint(c9d603fd…, tree of 32d3ad6f)` → `true` (pre-integration record `pass`); `.osgk/integration-check.yaml` unchanged.
- **CR1–CR5:** each resolved as dispositioned. No new findings. **Stable.**

### Acceptance readiness

- Automated Evidence: E1 passed, E2 passed (no existing assertion changed), E3 passed, E4 passed for the preserve claim with the change-claim live check **waived** by the owner, and E5 live integration passed (one defect found and fixed, now guarded by the CR1 test).
- Outcome: a work-labelled worker can return a packet to its originating planner. The planner is keyed by work id, with the change route's safeguards, and an approved fresh planner starts only when none exists.
- Human Acceptance: **passed**. The owner accepted the delivery and approved completion on 2026-11-09 ("Approve and complete").
