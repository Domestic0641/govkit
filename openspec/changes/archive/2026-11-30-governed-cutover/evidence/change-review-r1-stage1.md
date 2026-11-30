['selection', 'attempts', 'sessionId', 'cleanup', 'postCheck', 'limitation', 'intake', 'workspaceId', 'label', 'requested', 'observed', 'review', 'validation', 'implementation', 'status', 'reason']
# Change Review Stage 1: governed-cutover

- **Target:** `change/governed-cutover@4e795235cbce9cd455e90aca50ea3506bfc8bc07`, baseline `c7e3d45e41b760a9541f401e62778c64994e03aa`.
- **Method:** read-only reading of the change folder, the delivery diff, the worktree files and v1's `.openspec-kit/lib/integrate.mjs`. Nothing was executed.
- **Feedback Items:** none were supplied, so every item below is a Stage 1 Review Finding.
- **Permission:** every finding is advisory. None supplies or preserves authority to change scope, edit files, or run the swap, completion or cutover commands. Each suggested remedy is a suggestion for Stage 2 only.

## Summary

The delivery is largely what the plan describes, and the rehearsal evidence (group 8) is coherent with the code. Eleven findings follow.

- Findings 1 and 2 leave the post-cutover tree different from the approved outcome.
- Findings 3 and 4 are an unreviewed change to v2's guards and to behaviour the specs state.
- Findings 5 and 6 are failure paths in the two one-shot commands.
- Findings 7 to 11 are smaller.

Any correction to `openspec-kit2/`, `swap/files/`, the swap lists or `scripts/cutover-swap.mjs` requires a rerun of group 8 and a rewrite of `swap/expect.json`. Findings 1 to 4, and 8 if the method page is edited, would trigger that.

## Review Finding 1: the swap does not delete `openspec/specs/experiment-readiness/`

- **Claim:** The plan retires 24 capabilities, four of them by the swap, including `experiment-readiness` (proposal "Retired by the swap"; design D2 step 1 and D6; plan-review Round 3). The delivered swap removes only three.
- **Affected surface:** `scripts/cutover-swap.mjs:23`, `swap/removed-paths.txt`, `tests/cutover-swap.test.mjs`, the post-cutover `openspec/specs/`.
- **Evidence:**
  - `V1_SPEC_FOLDERS` lists only `governed-work`, `change-initiation` and `plan-review`.
  - `removed-paths.txt` has no `openspec/specs/` path, and no delta exists under `specs/experiment-readiness/`.
  - `openspec/specs/experiment-readiness/spec.md` exists in the worktree.
  - Evidence 4.2 says "the three v1 spec folders". Plan-review Round 3 lists the plan corrections, not the script, and no task covers it.
- **Effect:** After the cutover the spec remains accepted. Task 6.4 found it mismatched (the walkthrough `docs/experiment-readiness.md` is deleted). It restates workflow rules, which the new `governance-framework` spec forbids.
- **Confidence:** high. I did not run the swap.
- **Suggested remedy:** add the fourth folder to the swap, add a test assertion, then rerun group 8.

## Review Finding 2: `docs/release-readiness.md` and `docs/toolkit-setup.md` survive the swap

- **Claim:** The Documentation Plan row for `docs/` says "v1-only pages removed". Evidence 6.2(a) lists both pages as removed. Nothing removes them.
- **Affected surface:** `swap/removed-paths.txt`, the post-cutover `docs/`.
- **Evidence:**
  - Both files exist in `docs/`.
  - `.openspec-kit/distribution.txt` does not cover `docs/`, and `removed-paths.txt` does not list them.
  - The swap's staged copy only overwrites or adds files.
  - The staged `docs/README.md` and `documentation-map.md` no longer mention them.
- **Effect:** Two unindexed pages describing v1's release and updater stay on `main` as if current. They contradict the staged index, which says the v1 release procedure is read at `v1-final`.
- **Confidence:** high.
- **Suggested remedy:** add both paths to the swap's removal input, then rerun group 8. Check for other root-level v1 leftovers the test sort did not cover, since it sorted only `tests/` and `scripts/`.

## Review Finding 3: the entry-file exception differs from the spec, the design and the staged README

- **Claim:** The spec `kit-self-governance`, design D4 and the staged `README.md` all say the one exception is the change's completion commit. The code implements a different rule.
- **Affected surface:** `openspec-kit2/bin/lib/entry-files.mjs` (`checkEntryFiles`), `specs/kit-self-governance/spec.md`, design D4, `swap/files/README.md`, `openspec-kit2/docs/changing-the-kit.md`.
- **Evidence:**
  - The code accepts a differing file whenever the tree holds any `openspec/changes/archive/` folder the default branch lacks and the file equals what the running kit renders.
  - Evidence 3.2 records this as a "small departure from the design's wording", decided by the executor.
  - The spec delta, design and staged README were not updated. Only the method page describes the real rule. No Change Update or owner decision is recorded.
- **Effect:** A spec that will be accepted at archive states behaviour the code does not have. The exception is also wider than stated: it holds for every commit after archive, not one commit.
- **Confidence:** high.
- **Suggested remedy:** Stage 2 decides whether the delivered rule is acceptable. If so, the spec, design and README wording need the planner's correction. If not, see Finding 4's alternative.

## Review Finding 4: v2's checked-tree guards now exempt all of `AGENTS.md`, `osgk` and the extension file

- **Claim:** An unplanned weakening of two product guards was added so that regeneration could happen after the integration check.
- **Affected surface:** `openspec-kit2/bin/lib/integrate.mjs:22,192` (the `scope` stop), `openspec-kit2/bin/lib/complete-steps.mjs:261-266` (`checkedRecord`).
- **Evidence:**
  - `isLedger` now returns true for the three entry paths, so both "differs from the checked tree outside the ledger" guards skip them.
  - `AGENTS.md` is exempt as a whole file. `--entry-files` compares only its rule block, so project-owned text outside the block is covered by neither.
  - `record-completion` regenerates the files after `links-and-integration-check`, so the regenerated bytes are checked by nothing before integration.
  - Evidence 3.2 flags the gap for review.
  - The name `isLedger` and the stop message "outside the ledger" no longer say what the code does.
- **Effect:** This applies in every project that installs the kit, not only here. It is not in the proposal, design or tasks.
- **Confidence:** high on the code. Not executed.
- **Suggested remedy:** a simpler complete alternative is to regenerate the entry files before the integration check, for example at or right after `archive-change`. The checked tree then holds them and no exemption is needed. Otherwise narrow the exemption to the rule block and rename the predicate. Either route is a plan-level decision.

## Review Finding 5: `cutover-complete.mjs` can stop after the merge is published and before the tag is pushed

- **Claim:** A `partial` result from v1's `integrate` stops the command with `main` already published and `v1-final` unpushed.
- **Affected surface:** `scripts/cutover-complete.mjs` step 6, `scripts/cutover-finish.mjs`, design D1.
- **Evidence:**
  - The script stops unless `it.status === 'integrated' && it.publication === 'verified'`.
  - v1's `integrate` sets `status = 'partial'` after a verified publication when cleanup is `stopped` or `partial`, or when the caller snapshot changed (`.openspec-kit/lib/integrate.mjs:216-219`).
  - In that case the script records `stopped`, never runs `git push origin refs/tags/v1-final`, and leaves `result.merge` unset.
  - `cutover-finish.mjs` then refuses, because `prior.status !== 'done'`.
  - The worktree is already swapped, so no v1 session can take another turn. No recovery is written down.
  - The fixture's stop cases all occur before publication. The published route ran only against a stub, and evidence 1.4 shows the real one cannot run in the rehearsal.
- **Effect:** It would break the spec requirement that the tag "SHALL be published with that integration".
- **Confidence:** high on the code path. Likelihood unknown: the rehearsal's cleanup returned `assessed`, which would pass.
- **Suggested remedy:** treat a verified publication as published. Push the tag, record the cleanup state, and let `finish` proceed or report. Also write the manual recovery for a stop at each step after the swap commit.

## Review Finding 6: `cutover-finish.mjs` may miss sessions whose folder Paseo reports with `~`

- **Claim:** The other-session refusal can fail open.
- **Affected surface:** `scripts/cutover-finish.mjs` (`inside`).
- **Evidence:**
  - `inside` calls `realpathSync(a.cwd)` and returns false on error.
  - The kit's own readers expand a leading `~/` first (`session-adapter.mjs` `commonDirOf`, `cleanup-list.mjs:46`), which implies Paseo can report such paths.
  - The main checkout is under the home directory.
  - The test uses a fake `paseo`. Rehearsal 8.3 had no session in the clone, so detection was never exercised on real output.
- **Effect:** A v1 session open in the main checkout, most likely a planner, would be fast-forwarded underneath itself. Design D3 step 1.1 exists to prevent that.
- **Confidence:** medium. I could not observe the real `paseo ls -g --json` output.
- **Suggested remedy:** expand `~` as the adapter does, and treat an unresolvable folder as a refusal.

## Review Finding 7: the governing-kit warning is silent in the primary checkout

- **Claim:** The spec requires a warning that the code does not print in the primary checkout itself.
- **Affected surface:** `openspec-kit2/bin/lib/kit-warning.mjs`, spec `kit-self-governance` ("An unsafe governing checkout is reported").
- **Evidence:**
  - The spec and its scenario require the warning whenever the primary checkout is off the default branch or has uncommitted kit edits.
  - The code returns null when the kit is the invoking checkout's own.
  - It also skips the branch test when `origin/HEAD` is unset.
- **Effect:** A session in the primary checkout with a hand-edited kit runs that kit with no warning.
- **Confidence:** high on the code. Whether this is an intended reading is for Stage 2.
- **Suggested remedy:** align the spec wording or the code.

## Review Finding 8: the way-back procedure is not the one rehearsed

- **Claim:** The written procedure omits the flag that the rehearsal needed.
- **Affected surface:** `openspec-kit2/docs/changing-the-kit.md` ("Undoing the cutover", step 3), design D7 step 4.
- **Evidence:**
  - Evidence 8.4 records that `./osgk runtime prepare` refused without `--approve`.
  - The same entry says the way-back text "should say so" and marks it as a decision for the planner.
  - Neither text was changed, and no disposition is recorded.
- **Confidence:** high.
- **Suggested remedy:** state the approved form of the command in both places. The method page is inside the hashed kit tree, so editing it requires a group 8 rerun.

## Review Finding 9: the completion instruction names an `--expect` path that will not exist

- **Claim:** The worker's instruction gives a path that the archive will have moved.
- **Affected surface:** `tasks.md` "Workflow follow-up", design D1, the usage comment in `scripts/cutover-complete.mjs`.
- **Evidence:**
  - All three say `--expect swap/expect.json`.
  - Evidence 8.1 establishes that the file must be passed at `openspec/changes/archive/<date>-governed-cutover/swap/expect.json`. The date is the real archive's date.
  - The script auto-detects `--staged` but not `--expect`.
- **Effect:** A wrong path fails before any change, so this is safe. But it is the worker's single last command.
- **Confidence:** high.
- **Suggested remedy:** correct the instruction, or auto-detect `--expect` as `--staged` is.

## Review Finding 10: the record of Human Acceptance 1 is thin

- **Claim:** The evidence does not show that the owner's quoted words covered the whole strategy.
- **Affected surface:** `evidence.md` section 7.5.
- **Evidence:**
  - The only quoted approval is "Okay, approve".
  - The record attaches it first to adding the light-worker step.
  - It then says "the same message approves the strategy drafts as they stand".
  - The question the owner answered is not recorded.
- **Confidence:** low. I cannot see the planner session. This is an evidence gap, not a claim that approval was not given.
- **Suggested remedy:** record what was put to the owner, or have the owner confirm.

## Review Finding 11: small inaccuracies

- `openspec-kit2/framework.md` `build.kit-fixes`, Kit source: it says "roadmap item K". The origin is item C7b.
- `evidence.md` header: it still says the archive waiver "covers exactly the 15". Later sections and the plan review say 20.
- `openspec-kit2/bin/check-framework.mjs`: `MAINTENANCE` holds two overlapping `bin/check-` patterns. The helper `kitDirEarly` duplicates `kitDir`, which is defined a few lines later.
- `openspec-kit2/docs/changing-the-kit.md`, "Which copy governs": it is unconditional. The planner accepted adding the condition (the primary holds a v2 kit) elsewhere, in disposition (a)3.
- **Confidence:** high. None of these changes behaviour.

## Checked and found consistent

- Tasks 2.1 and 2.2, and the installer refusals, match the code.
- The wrapper and extension resolution match D4.
- The staged pre-integration check and CI order match task 6.5.
- `swap/expect.json` lists exactly the 19 staged files and the files named in the substitutions.
- The reflog shows one commit after the rehearsed kit fix `df2dd53e0`: the group 8 evidence commit.
- Plan-review rounds record the owner's decisions for the spec retirements and waivers.
- The proposal's spec counts match the deltas, except for Finding 1.

## Limitations

- **Nothing was run.** No tests, checks, `openspec validate`, practice archive, swap or rehearsal. All pass and fail claims in `evidence.md` are taken as recorded.
- **No Git commands.** I could not confirm that commit `4e795235` touches only the change folder, so `swap/expect.json` may or may not still match the tip. I could not recompute any hash in it.
- **Partial reading of the diff.** Of about 12,000 lines I read the kit code, the three scripts, the framework and trace changes, the spec deltas for the added and rewritten capabilities, and the staged `AGENTS.md`, `README.md`, `docs/README.md`, CI file and pre-integration check. Not read in full:
  - `tests/cutover-swap.test.mjs`;
  - the `check-session.mjs` additions;
  - the staged `docs/testing.md`, kit README, trace page, release scripts and staged tests;
  - the host-file drafts;
  - `swap/test-sort.md`;
  - the 6.4 tables;
  - the REMOVED spec deltas and their generators.
- **Strategy conversion not independently reviewed.** I did not read `strategy/` (intent, sequence, closing notes, `sweep.md`, `review.md`) or the moved roadmap files against their sources. The n-of-m counts are the earlier reviewer's.
- **Documentation review partial.** Producer same-context rewrites and session reports (6.2, 6.3) are outside the repository and unverified. Link resolution from final paths was not re-checked.
- **Real-run paths unobservable.** The published `./osgk integrate` route with the real swapped tip, GitHub policy, and the real `paseo ls -g --json` output could not be observed. Findings 5 and 6 rest on code reading.
- **Owner statements unverified.** Quotes for the waivers, approvals and Human Acceptance 1 could not be checked against the planner session.
