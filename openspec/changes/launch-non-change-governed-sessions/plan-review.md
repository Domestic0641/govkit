# Plan Review

## Round 1 — Preflight (automatic entry from Change Initiate)

- **Entry provenance:** automatic, from Change Initiate checkpoint `bcfad7bb`.
- **Branch / base:** `change/launch-non-change-governed-sessions`, base `main@f5fed02a`; clean worktree.
- **Complete-plan readiness:** passed; `isPlanningComplete: true`; strict validation passed; `skip_specs` absent with `governed-work` deltas present.
- **Practice archive:** `specs-invalid` on `openspec/specs/governed-work/spec.md`: after merge, the two MODIFIED requirements exceeded 500 characters (strict warning).

### Finding PR1-1 — merged requirement text too long

- **Source:** practice archive.
- **Disposition:** accepted; plan defect within protected meaning.
- **Correction class:** bounded; routed to Change Update in this session.
- **Correction:** shortened "Covered lifecycle handoffs…" without changing meaning; moved the `--workspace` and cwd-check rule with its two scenarios from "Agents use the helper first…" into a new ADDED requirement "Direct launches name the workspace and verify the cwd". Same obligations, same scenarios.
- **Coverage note:** no substantive Stage 1 had run, so the corrected checkpoint is still reviewed as coverage `new`.

## Round 1 — Stage 1 (isolated) and Stage 2

- **Coverage / rigor:** new / Focused; automatic isolated Stage 1.
- **Reviewer:** Paseo session `b688599a-4b9f-47f5-afac-8999bea1ab47`, `pi-reviewer` `claude-bridge/claude-opus-5-5` / medium (plan-reviewer role default); observed pair matched; contained post-check `completed`.
- **Reviewed checkpoint:** `c9703b83`.

### Review Finding 1 — `operations-and-handoffs.md` still says roadmap/improvement launches stay manual

- **Stage 2 check:** confirmed at `operations-and-handoffs.md` "Hand off exact state…" ¶2; Harness opening sentence and step 4 are change-only.
- **Disposition:** accepted; bounded correction needed for the same confirmed result (B/documentation). Adds one sentence in one more standard to the edit list; no new kind of effect.
- **Correction:** D5 extended; Impact, Documentation Plan and task 2.2 added.

### Review Finding 2 — D2 guessed the default branch

- **Stage 2 check:** confirmed `targets.mjs` uses `origin/HEAD` only. This repository resolves `origin/HEAD` → `origin/main`.
- **Disposition:** accepted; within meaning ("must be on the default branch").
- **Correction:** D2 uses `origin/HEAD` only with `default-branch-unknown`, reuses `inspectCheckout` for branch and commit; risk bullet, refusal test and scenario updated.

### Review Finding 3 — approval source and launch report not reconciled

- **Stage 2 check:** confirmed both accepted requirements are written for change-lifecycle launches.
- **Disposition:** accepted; within meaning. Approval sources are limited to the existing explicit-request and offer-yes sources (no widening). Continuing the source session follows the confirmed "no source session is closed".
- **Correction:** design D6; MODIFIED "A launched handoff ends with a short launch report" (side-launch scenario); ADDED "Non-change launches need an explicit owner request or offer yes"; reconciliation list and live check updated.

### Review Finding 4 — live launch check unbounded

- **Disposition:** accepted; within the confirmed live-run envelope.
- **Correction:** stop and archive immediately after `launched`; record the session's steps; permitted pre-stop reads named (Governance, read-only discovery, one read-only GitHub duplicate lookup); one retry for an ordinary setup slip. Full packet delivery retained because it is needed to prove delivery and detach end to end.

### Route

All four corrections are bounded and stay in this session (Change Update → Plan Review round 2, context-integrated).

## Round 2 — bounded, context-integrated

- **Checkpoint reviewed:** `8e00893d`; practice archive `passed`; strict validation passed; `isPlanningComplete: true`.
- **Coverage / rigor:** bounded / Verification.
- **Check:** each Round 1 correction is present in design, spec delta, tasks and Documentation Plan, and is consistent with the others; the accepted-owner reconciliation covers every affected requirement; the effect envelope is the one the owner confirmed, plus one standard sentence (Finding 1).
- **Editorial fix:** D2 step numbering (5 → 4); no meaning change.
- **Result:** stable.

### Acceptance preview

- **Automated Evidence:** unit tests in `tests/session-handoff.test.mjs` (placement from a change worktree, wrong-cwd refusal, target/branch/workspace refusals, packet content, planner selection); full test suite; `openspec validate --strict`.
- **Live Evidence:** one real helper launch landing in `wks_c3e2c66ed8e08174`, stopped and archived at once; one direct-launch and side-launch behaviour check on the `live-check` model.
- **Human Acceptance:** the owner accepts at Change Review; nothing is inferred.

### Execution authority

The owner's confirmation ("I approve. Please initiate this as a standalone change. And I agree with A, B, and C.") covered Change Execute starting automatically after a stable Plan Review.

## Round 3 — owner-approved correction from Change Review (bounded, context-integrated)

- **Source:** owner question during Change Review round 2 acceptance: hosted projects commonly need OSGK improvement sessions. Stage 2 found the delivered standard does not describe launching into another governed project.
- **Owner confirmation:** "ok go" to the stated addition: D7 paragraph, one spec scenario, and a cross-project live test with one temporary dagster-etl session, stopped and archived, no dagster-etl file changes.
- **Correction:** design D7, effect envelope, evidence row, Documentation Plan; spec scenario "Launch from another governed project"; tasks 5.1–5.3; proposal origin and non-goal.
- **Minimum sufficiency:** documentation only (no code: `deriveTarget` already uses the process cwd); one live test proves the real path. Owner-named workspaces remain excluded.
- **Check:** strict validation and practice archive below; coherence across artifacts verified in this session.
- **Result:** stable; strict validation valid, practice archive `passed`. Execution authority: the owner's "ok go".
