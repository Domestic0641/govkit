# Plan Review: governed-cutover

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` commit `fdca34032`),
  base `main@206cf7970`, branch `change/governed-cutover`, worktree
  `~/.paseo/worktrees/2zzjpg1o/governed-cutover`.
- **Readiness:** `openspec validate --strict` valid;
  `isPlanningComplete: true`; spec deltas present (no `skip_specs`).
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  governed-cutover --target-ref main --json` returned `archive-blocked`:
  `archive_spec_validation_failed` for `change-initiation` ("the spec holds
  content the merge cannot safely account for"). Then each of the 18
  capabilities was archived alone in a throwaway copy with the real
  OpenSpec 1.14.1. `governed-work`, `change-initiation` and `plan-review`
  failed the same way; the other 15 passed.
- **Coverage / rigor:** `new` / Deep (a whole-kit replacement, rule text that
  agents read, and an exception to v1's completion order). Stage 1 is
  isolated, read-only, Fable 5.2 low. Before dispatch it was held for the
  owner's launch yes, and then for the correction below, so that the reviewer
  reads the corrected plan.

### Stage 2 (presiding planner), before Stage 1

| # | Finding | Assessment | Disposition |
| --- | --- | --- | --- |
| P1 | Practice archive `archive-blocked`: three retired specs hold text outside requirement blocks | Valid plan defect | Corrected: no delta for those three; the swap script deletes their folders (design D2, D6) |
| P2 | The proposal lacks the Evidence and Acceptance Plan with labelled sections that the accepted `change-initiation` spec requires ("Automated evidence sections use stable numbered headings"; "Human acceptance sections name the owner observation or decision") | Valid plan defect | Corrected: section added (Automated Evidence 1 to 6, Human Acceptance 1 to 3) |
| P3 | Owner waiver, 2026-11-30: "I authorize this change to edit roadmap files . As a waiver ." | Owner direction removing the separate roadmap lane | Applied: the packets are dispositioned with their roadmap links in this checkpoint; the change archives the four roadmaps after strategy approval (task 7.6); the way back is one revert (design D7). Recorded as **waived**, not passed: v1's rule against roadmap bytes in a change |

All three corrections keep the confirmed outcome. The waiver removes the
separate lane and the second revert that the confirmed meaning carried.

## Round 1, after Change Update

- **Checkpoint:** `update:` commit `450d4a166`; strict validation valid.
- **Practice archive:** `archive-warning`; the archive completes (18
  requirements added, 1,027 removed). There are 12 warnings, one per
  retired spec ("capability retired; deleted the main spec … declared by
  retire_capabilities"), for exactly the 12 specs retired by delta, and no
  other warning.
- **Owner waiver (2026-11-30, "Approve both"):** the archive warning is
  accepted for these 12 retirement warnings only, in Plan Review and Change
  Complete. It lapses if any other warning appears or if the set of retired
  specs changes. Recorded as **waived**, not passed.
- **Stage 1 launch:** owner yes ("Approve both"): one isolated read-only
  session, Fable 5.2 low, cost cap $3, coverage `new` (the plan has had no
  Stage 1 yet).

### Stage 1 (isolated, `pi-reviewer` claude-bridge/claude-fable-5-2 low, at `c7ee34376`)

Seven findings, read from the code and files; nothing executed. A second
start of the same review was made by mistake by the planner and stopped
after about 15 seconds, at $0.00 reported; it produced no result. The full
result was recovered from the first reviewer's Pi session log.

### Stage 2 (presiding planner)

| # | Finding | Assessment | Disposition |
| --- | --- | --- | --- |
| 1 | v1 sessions in the change worktree stop at the swap commit, not at D3 | Valid (`.openspec-kit/pi/package/extensions/index.ts:20-31`) | Owner decision ("Approve"): post-swap steps run as single commands (`cutover-complete.mjs`, `cutover-finish.mjs`); the planner closes before the swap; a fresh v2 session in the main checkout follows (D1, D3, task 4.3) |
| 2 | The wrapper rule runs v1's kit when the primary is v1; group 8's layout is inconsistent; the trailer skip is permanent product code and no "last step" exists | Valid | Corrected: v2-kit test (D4); staged check calls the kit by path; D14 real layout; entry-file check skipped against a v1 default branch and satisfied by a completion commit that regenerates the files (task 3.2, spec `kit-self-governance`) |
| 3 | Several "kept" specs describe v1 behaviour | Valid | Owner decision ("Approve"): retire `project-runtime-selection`, `private-release-acquisition`, `release-readiness`; edit 5 (`live-behaviour-checks` needed no edit on reading); task 6.4 reads behaviour (D6) |
| 4 | No Documentation Plan; coverage gaps; producer rewrite unstated; the five decisions unlisted | Valid | Corrected: Documentation Plan section; drafts end with the producer's rewrite; link-check method stated; the five decisions listed in Context |
| 5 | The way back is rehearsed only on a clone, not after cutover | Valid | Corrected: written procedure in D7 and the method page; task 8.4 rehearses it after `cutover-finish.mjs` |
| 6 | After-archive steps have no record; the tag is unverifiable; C7b marked done before merge | Valid | Corrected: the tag is made and published by the completion command; results recorded in the action-framework idea's research report; C7b "delivered … at its merge" |
| 7 | Smaller gaps | Valid | Corrected: hashes keyed to `--staged` and group 8 rerun on input change; leftover-folder refusal; mid-change rule moved to `framework.md` (requirement removed from `kit-self-governance`); warning attributed to `osgk.mjs`; two manifest checks (task 3.3); cleanup recorded (D14) |

## Round 1, after Change Update

- **Owner waiver extended?** The round 1 waiver covered 12 retirement
  warnings; the owner's finding 3 decision makes them 15. Recorded here
  pending the owner's confirmation that the waiver covers the 15.

## Round 2

- **Entry / base:** after Change Update `5aa92dd0f`; base `main@206cf7970`; clean.
- **Coverage / rigor:** `bounded` / Verification, context-integrated (the
  round 1 corrections), in the presiding session.
- **Checked:** each correction against its finding; stale counts and
  wording (none left); links in the change folder (0 broken); strict
  validation valid.
- **Practice archive** (on `5aa92dd0f`): `archive-warning`; 19 added, 8
  modified, 1,056 removed; 15 warnings, all retirement warnings for the 15
  specs retired by delta.
- **Newly exposed defect (one batch):** D1 said v1's `integrate` publishes
  the tag; it pushes only the branch. Corrected: the completion command
  pushes `v1-final` itself, and Human Acceptance 2 states that the owner's
  yes covers that push.
- **Result:** no open finding after that correction, subject to the owner
  extending the archive waiver from 12 to the 15 retirement warnings.
- **Owner waiver extended (2026-11-30, "Agree"):** the archive-warning
  waiver now covers the 15 retirement warnings of the specs retired by
  delta, in Plan Review and Change Complete. It lapses on any other warning
  or any further change to the set of retired specs. Recorded as
  **waived**, not passed.
- **Acceptance preview:** Automated Evidence 1 is met now (waived warnings
  only); 2 to 6 are produced by task groups 1, 3, 4, 5, 6, 7 and 8 as each
  names; Human Acceptance 1 to 3 are owner stops at task 7.5, at completion
  and cutover, and after real use. None is inferred.
- **Stable.** Execution launch: owner yes ("Agree"), one executor session,
  Sonnet 5.5 medium, cost cap $20.

## Round 3 (task 6.4 escalation)

- **Entry / base:** escalation from Change Execute at `19750f3bf` (22 of 30
  tasks done); base `main@206cf7970`.
- **Finding:** task 6.4's behaviour read found 31 mismatches and 7 unclear
  readings in the 5 edited and 3 unchanged specs (`evidence/6-4-edited.md`,
  `evidence/6-4-unchanged.md`). Valid.
- **Owner decision (2026-11-30, "Approve"):** retire by delta
  `default-branch-integration`, `project-integration-check`,
  `line-ending-tolerance`, `evidence-driven-exploration` and
  `live-behaviour-checks`; retire `experiment-readiness` (the practice
  archive refused it for text outside requirement blocks, so the swap deletes
  it, as with the first three); edit `test-suite-contract` and
  `repository-test-limits`, with two of the latter's findings fixed in staged
  tooling (new task 6.5). The archive-warning waiver extends to these
  retirement warnings (approved as up to 21).
- **Corrected:** `gen-removed-deltas.mjs`, `gen-edited-deltas.mjs`,
  proposal, design D2/D6/Risks, tasks 6.4 (rerun on 2 specs), 6.5 (new) and
  7.6 (`trace/lib/ledger.mjs:8` added to the repoint list).
- **Coverage / rigor:** `bounded` / Verification in the presiding session:
  strict validation valid; stale counts checked (none left).
- **Practice archive:** `archive-warning`; 18 added, 5 modified, 1,127
  removed; 20 warnings, all retirement warnings for the 20 specs retired by
  delta.
- **Owner waiver extended (2026-11-30, "Approve"):** the archive-warning
  waiver now covers these 20 retirement warnings, in Plan Review and Change
  Complete. It lapses on any other warning or any further change to the set
  of retired specs. Recorded as **waived**, not passed.
- **Stable.** Execution resumes at tasks 6.5 and 6.4; tasks 6.3
  (meaning-change disposition) and 7.4 are the planner's next.
