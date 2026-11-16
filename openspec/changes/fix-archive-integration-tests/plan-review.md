# Plan Review: fix-archive-integration-tests

## Round 1 (first plan, coverage new, isolated Stage 1)

- Reviewed commit: `a96b8f172` (base `3cbdd96e6`).
- Stage 1: isolated reviewer session `a65b157c-ac31-4c16-a0d8-8cc0ccb0277a`,
  `claude-bridge/claude-opus-5-5`, medium reasoning (owner choice).
- Scope packet: `/tmp/fpt/3a-review-packet.md`; confirmed meaning
  `/tmp/fpt/3a-plan.md`.

### Stage 2 dispositions

Every finding was checked against the code at `a96b8f172`. All are accepted
as corrections within the confirmed protected meaning. The outcome, the four
files, the limits, the 90 s target, the decisions, the fallback and the
acceptance all stay the same. The corrections fix the plan's facts, name the
proof commands, and spell out details the confirmed meaning already implied.
Route: Change Update in this session, expected coverage `bounded`, then
Plan Review Preflight.

| Item | Verified | Disposition | Correction |
| --- | --- | --- | --- |
| F1 premise and speed lever (high) | Yes: rehearsal `fixture()` is one `git init` repository with no remote; the transaction file runs no Git | Accept, bounded | Correct the design Context; give each file its own speed lever; treat the Decision 6 fallback as an expected path. Decision 5 (transaction unchanged unless a test is over 10 s) already matched the approved meaning |
| F2 limit proof and target miss (high) | Yes: `evaluateTimings` only reports; a run fails only above 2× the budget | Accept, bounded | Limit proof is no over-budget line for these files in `./osgk-test --integration`. The 10/60 s limits are hard. About 90 s is a target: a miss is reported with the measurements at Human Acceptance and does not stop delivery |
| F3 proof commands (high) | Yes: plain `./osgk-test` runs only `FAST_TEST_FILES`, and file arguments are refused | Accept, bounded | Name `./osgk-test --integration`, `node scripts/pre-integration-check.mjs`, and `node --import ./tests/support/git-isolation.mjs --test <file>` for a file run alone |
| F4 clone rule and second checkouts (medium-high) | Yes: `RE_CLONE`; clones in both files | Accept, bounded | No `git clone` in test files or `tests/support/`; the template provides extra checkouts built with `init` plus `fetch` |
| F5 copied absolute paths (medium) | Yes: `url.<remote>.insteadOf` is a key; linked worktrees exist | Accept, bounded | The template holds no linked worktrees; tests add worktrees after copying. After a copy, rename the `insteadOf` section and rewrite remote URLs. A check shows the copy cannot reach the template's remote |
| F6 fallback files (medium) | Yes | Accept, bounded | Tasks 4.1 and 5.1 cover the four files and any file split from them |
| F7 AE-7 comparison (low) | Accepted on reading | Accept, bounded | The claims table compares AE-7 with integration-check AE-3 and with the rehearsal test at lines 920-947 |

Minimum sufficiency: no work added beyond the confirmed outcome. The
template keeps its approved shape and drops linked worktrees, which makes it
simpler. No complexity retained without a reason.

## Round 2 (Change Update return, coverage bounded, context-integrated Stage 1)

- Baseline `a96b8f172`; result `c195cdd30` (`update:`). Changed paths:
  `design.md`, `proposal.md`, `tasks.md` only; `skip_specs: true` kept
  (still no accepted behaviour contract changed).
- Preflight confirmed bounded coverage: the result corrects F1-F7 in place.
  It does not replace the plan or its framing.
- Stage 1 (presiding session): each F1-F7 correction is present in the
  design and in the tasks that implement it. The named commands exist
  (`./osgk-test --integration`, `scripts/pre-integration-check.mjs`,
  `scripts/test-rules.mjs --check`). Unaffected decisions are unchanged. No
  new defect was found.
- Stage 2: no item needs disposition. `openspec validate --strict` passes;
  the staged whitespace check against the merge base is clean.
- Acceptance preview. Automated Evidence: the three entry-point runs, no
  over-budget line for the returned files, `test-rules --check` with
  `TEST_LIMITS` unchanged, strict validation. Human Acceptance: the owner
  accepts the deleted-claim table and sees the time result against the 90 s
  target.
- Result: **stable**. The execution authority is the owner's "Ok approve"
  (2026-11-16) to the confirmed meaning (`proposal.md`, Origin).

## Round 3 (owner-directed correction after strategy review)

- Authority: owner "Approve all" to the Fable 5.2 strategy review decisions
  (session `4dd1b55d`), then "Approve both" (2026-11-16) to publishing the
  roadmap correction (`origin/main` `d2d3a5673`) and updating this plan. The
  earlier build (`ce5262a`) was stopped by the owner and is not on this branch.
- Correction applied by Change Update from base `4ce6fe22d`:
  1. new first task 0.1 and Decision 0: time each file once, per test,
     inside this change, into `evidence/profile.md`;
  2. Decisions 2-3 replaced with per-file levers chosen from the profile
     (in-process calls such as `cleanupBranches`, a cheaper Git stand-in,
     fewer `openspec`/CLI calls in the rehearsal);
  3. template only for `default-branch-integration` and `branch-cleanup`;
     rehearsal fixture template dropped; no linked worktrees (copies would
     need `git worktree repair`);
  4. baseline rationale now rests on the task 0.1 measured set-up share;
  5. target in both units: about 100 s summed file time (rehearsal ~40,
     cleanup ~20, integration ~25, transaction ~15 as guidance) and about
     40 s lane wall-clock.
- Kept: AE-7 deletion with the `rehearse()` check (Decision 4), split-file
  fallback (Decision 6), no `TEST_LIMITS` entry, deleted-claim table,
  Documentation Plan, Plan Review reviewer Opus 5.5 at medium reasoning.
- `skip_specs: true` kept: still no accepted behaviour contract changes.
- Awaiting Plan Review Preflight.
