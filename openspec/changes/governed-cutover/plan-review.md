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
