# Plan ledger: remove-legacy-folder

---

entry: 1
kind: approval
record: plan-ledger
plan: remove-legacy-folder
action: planning
route: plan written
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: Appprove
base: 47cfcb765
summary: Delete the old kit's copy from the project
approved: meaning
checked: 2026-12-12T14:26:43.594Z
recorded: 2026-12-12T14:26:50.263Z

## Approved
The Meaning part of plans/remove-legacy-folder/plan.md as checked (fingerprint 9a776b6c9457).
## Shown to the owner
### How it will be built



### The ratings

- Risk: low: Reverting one commit restores every file, the check and the first clone show anything missed, and nothing that runs reads the copy.
- Openness: low: One obvious answer: delete the copy and correct the four sentences that point at it.
- Reach: low: One part which nothing uses: no command, check or test reads it, so removing it adds no reach.

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- no-released-text-describes-the-keys-of-c-20261209 · No released text describes the keys of `check` in `govkit.yaml`: the default settings file points to `govkit/design.md`, which does not name them, and `govkit/docs/` is not released (open when the Meaning was checked)
- a-project-s-govkit-yaml-accepts-rules-fo-20261209 · A project's govkit.yaml accepts rules for an action that does not exist, so a typo in an action's name is never reported (open when the Meaning was checked)
- the-skill-md-error-table-row-for-check-r-20261208 · The SKILL.md error-table row for `check-refused` does not list the "neither finished nor parked" and "called finished" refusals, and the `unreadable-spec` row omits headings, repeated titles and scenarios outside a requirement (open when the Meaning was checked)
- release-when-the-kit-s-check-fails-name-20261208 · release: when the kit's check fails, name the failing tests instead of printing only the end of the log (open when the Meaning was checked)
- windows-change-approval-does-not-recogni-20261207 · Windows change approval does not recognise govkit changes (open when the Meaning was checked)
- project-check-runs-without-installed-dep-20261207 · Project check runs without installed dependencies; say so (open when the Meaning was checked)
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups filed by the move are labelled 'seen in direct work' (open when the Meaning was checked)
- a-project-updated-to-a-release-that-know-20261207 · A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys (open when the Meaning was checked)
- a-change-to-the-move-helper-landed-while-20261207 · A change to the move helper landed while another project's move was in flight and changed what that move needs; improvements the owner approved were left out while the report said all were done (open when the Meaning was checked)
- when-the-fifth-project-has-moved-from-th-20261206 · When the fifth project has moved from the old kit, remove the move skill's folder, its tests and the requirement that describes the move (open when the Meaning was checked)
- the-project-settings-reader-has-no-test-20261206 · The project settings reader has no test of its own (open when the Meaning was checked)
- the-move-s-survey-could-list-every-place-20261206 · The move's survey could list every place that names a path under `openspec/`, `roadmaps/` or `improvements/`, and names of the old kit in capitals (open when the Meaning was checked)
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move from the old kit carries a project's old model choices into its govkit settings (open when the Meaning was checked)
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs now import each other (open when the Meaning was checked)
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it already did when a later step fails (after the branch commit, the records or some renames), unlike `apply` (open when the Meaning was checked)
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent, not only a change with one (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: remove-legacy-folder
action: execute
route: delivered
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: none needed
base: e74cf90a0
summary: The old kit's copy is deleted (199 files) and the four sentences that pointed at it are gone from AGENTS.md and README.md.
task: 1
outcome: done
worker: tasks-20261212142700 · deepseek/deepseek-flash

## Done
- `legacy/`: deleted with `git rm -r legacy`, all 199 tracked files. The folder is gone from the worktree and nothing is left under it.
- `AGENTS.md`, "In all work": the bullet "**`legacy/` is material, not rules.** …" is removed whole, so neither the paragraph that called the copy material rather than rules nor the sentence forbidding edits to it remains (1.2).
- `AGENTS.md`, "What is where": the bullet giving `legacy/framework.md` as the old kit's normative text and `legacy/bin/` as its commands is removed (1.3).
- `AGENTS.md`, "What is where", closing bullet: the sentence about which parts of the old kit were removed now reads "The old kit's docs, scripts, other tests and skills are gone; nothing of the old kit is left in the project." It no longer names a folder that is not there (1.4).
- `README.md`: the "## The old kit" section (heading plus its two-line body) is removed; the file now ends with the kit-folder list (1.5).
- Diff: 199 deletions, 2 modified files, 2 insertions and 25 deletions in the two edited files. Nothing committed.
- Documentation: not applicable: no document's reader or point changes beyond the removals above; the task names no document to write.

## Proof observed
- `git ls-files | grep -c '^legacy/'` printed `0` (grep exit 1) — passed.
- `grep -rn 'legacy/' AGENTS.md README.md` printed nothing (exit 1) — passed.
Both were run after the last edit, once.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
- The audit inventories still cite the old kit's paths, which no longer exist · why: `govkit/audit/questions.md` and `govkit/audit/rules-evidence.md` name `legacy/framework.md`, `legacy/bin/…` and `legacy/schema/…` as where each fact was read, and those paths cannot be followed now · seen: grepping the repository outside `legacy/` for `legacy/` · for: distribution

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: remove-legacy-folder
action: delivery-review
route: findings
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: none needed
base: 644de297a
summary: The old kit's copy is deleted and the four sentences that pointed at it are gone from AGENTS.md and README.md, all within the item; the delivery is right, but task 1's proof commands exit 1 when they succeed and its step names no file, so the check records a failed proof and 197 unattributed deletions.
reviewer: independent · deepseek/deepseek-flash

## Proofs run
- task 1 · `git ls-files | grep -c '^legacy/'` · exit 1 · 0 s
    0
- task 1 · `grep -rn 'legacy/' AGENTS.md README.md` · exit 1 · 0 s
    (no output)

## Mechanical check
- Reused: the code is unchanged since the check at 644de297a; not run again: the proofs of task 1 and the project's check (--fresh runs everything again).
- Size: 201 files changed, +2 -44065 lines
- Changed, and no step or Read line names it: legacy/bin/action.mjs, legacy/bin/active-change-paths.mjs, legacy/bin/active-changes.mjs, legacy/bin/agents-block.mjs, legacy/bin/apply-edits.mjs, legacy/bin/branch-cleanup.mjs, legacy/bin/chain-reader.mjs, legacy/bin/check-actions.mjs, legacy/bin/check-all-portable.txt, legacy/bin/check-all.mjs, legacy/bin/check-complete.mjs, legacy/bin/check-execute.mjs, legacy/bin/check-framework.mjs, legacy/bin/check-interface.mjs, legacy/bin/check-lib/delivered-fixture.mjs, legacy/bin/check-lib/fake-paseo.mjs, legacy/bin/check-lib/openspec-memo.mjs, legacy/bin/check-lib/scratch.mjs, legacy/bin/check-lib/session-record.mjs, legacy/bin/check-limits.json, legacy/bin/check-map.json, legacy/bin/check-measure.mjs, legacy/bin/check-records.mjs, legacy/bin/check-server.mjs, legacy/bin/check-session.mjs, legacy/bin/checkpoint-publish.mjs, legacy/bin/cleanup.mjs, legacy/bin/execution-stop.mjs, legacy/bin/follow-up.mjs, legacy/bin/framework-server.mjs, legacy/bin/git-changes.mjs, legacy/bin/github-repository-policy.mjs, legacy/bin/given.mjs, legacy/bin/idea-state.mjs, legacy/bin/install.mjs, legacy/bin/integrate-paths.mjs, legacy/bin/integrate.mjs, legacy/bin/integration-check.mjs, legacy/bin/ledger-query.mjs, legacy/bin/lib/action-admission.mjs, legacy/bin/lib/action-start.mjs, legacy/bin/lib/adapters.mjs, legacy/bin/lib/admission.mjs, legacy/bin/lib/apply-edits.mjs, legacy/bin/lib/branch-cleanup.mjs, legacy/bin/lib/budget.mjs, legacy/bin/lib/chain.mjs, legacy/bin/lib/change-place.mjs, legacy/bin/lib/change-start.mjs, legacy/bin/lib/check-background.mjs, legacy/bin/lib/cleanup-list.mjs, legacy/bin/lib/complete-route.mjs, legacy/bin/lib/complete-steps.mjs, legacy/bin/lib/complete.mjs, legacy/bin/lib/completion-default.mjs, legacy/bin/lib/contract.mjs, legacy/bin/lib/delivery.mjs, legacy/bin/lib/dispatch.mjs, legacy/bin/lib/dispose.mjs, legacy/bin/lib/entry-files.mjs, legacy/bin/lib/entry-table.mjs, legacy/bin/lib/execute.mjs, legacy/bin/lib/execution-direction.mjs, legacy/bin/lib/execution-stop.mjs, legacy/bin/lib/follow-ups.mjs, legacy/bin/lib/framework.mjs, legacy/bin/lib/git-changes.mjs, legacy/bin/lib/git-store.mjs, legacy/bin/lib/github-repository-policy.mjs, legacy/bin/lib/given.mjs, legacy/bin/lib/integrate-paths.mjs, legacy/bin/lib/integrate.mjs, legacy/bin/lib/integrated-tree.mjs, legacy/bin/lib/integration-check.mjs, legacy/bin/lib/kit-warning.mjs, legacy/bin/lib/kit.mjs, legacy/bin/lib/label.mjs, legacy/bin/lib/ledger.mjs, legacy/bin/lib/link-inventory.mjs, legacy/bin/lib/measure.mjs, legacy/bin/lib/model-roles.mjs, legacy/bin/lib/openspec.mjs, legacy/bin/lib/output-check.mjs, legacy/bin/lib/practice-store.mjs, legacy/bin/lib/project.mjs, legacy/bin/lib/publish.mjs, legacy/bin/lib/readiness.mjs, legacy/bin/lib/records.mjs, legacy/bin/lib/rehearsal.mjs, legacy/bin/lib/render.mjs, legacy/bin/lib/research-units.mjs, legacy/bin/lib/review-delivery.mjs, legacy/bin/lib/route.mjs, legacy/bin/lib/session-adapter.mjs, legacy/bin/lib/session-ops.mjs, legacy/bin/lib/sources.mjs, legacy/bin/lib/state.mjs, legacy/bin/lib/suggest.mjs, legacy/bin/lib/target-lock.mjs, legacy/bin/lib/trace-table.mjs, legacy/bin/lib/view.mjs, legacy/bin/lib/whitespace.mjs, legacy/bin/lib/yaml.mjs, legacy/bin/lib/zoom.mjs, legacy/bin/link-inventory.mjs, legacy/bin/measure.mjs, legacy/bin/model-roles.mjs, legacy/bin/openspec-archive-rehearsal.mjs, legacy/bin/openspec-archive.mjs, legacy/bin/openspec-preflight.mjs, legacy/bin/openspec-show.mjs, legacy/bin/osgk.mjs, legacy/bin/plan-readiness.mjs, legacy/bin/project-context.mjs, legacy/bin/record.mjs, legacy/bin/render.mjs, legacy/bin/review-baseline.mjs, legacy/bin/reviewer-dispatch.mjs, legacy/bin/rule.mjs, legacy/bin/sequence-status.mjs, legacy/bin/server/worker-edges.mjs, legacy/bin/session-label.mjs, legacy/bin/session.mjs, legacy/bin/target-creation-check.mjs, legacy/bin/test-env.mjs, legacy/bin/worktree.mjs, legacy/config/model-roles.yaml, legacy/config/prices.yaml, legacy/config/session-admission.yaml, legacy/docs/artifacts.md, legacy/docs/card-weight.md, legacy/docs/changing-the-kit.md, legacy/docs/context-transitions.md, legacy/docs/cutover-adapter.md, legacy/docs/domain-packs.md, legacy/docs/framework-history.md, legacy/docs/harness-adapters.md, legacy/docs/infrastructure-requirements.md, legacy/docs/kit-map.md, legacy/docs/placement-model.md, legacy/docs/principles.md, legacy/docs/review-design.md, legacy/docs/roadmap-as-idea.md, legacy/docs/roadmap-model.md, legacy/docs/rule-mechanics.md, legacy/docs/test-environment.md, legacy/framework.md, legacy/install-manifest.txt, legacy/pi/session-store.js, legacy/pi/test-guard.js, legacy/runtime.md, legacy/schema/action-schema.md, legacy/templates/change-ledger/acceptance.md, legacy/templates/change-ledger/blocker.md, legacy/templates/change-ledger/completion.md, legacy/templates/change-ledger/evidence.md, legacy/templates/change-ledger/origin.md, legacy/templates/change-ledger/review-disposition.md, legacy/templates/change-ledger/review.md, legacy/templates/change/design.md, legacy/templates/change/tasks.md, legacy/templates/examples/change-ledger-run.md, legacy/templates/examples/change-ledger/acceptance.md, legacy/templates/examples/change-ledger/completion.md, legacy/templates/examples/change-ledger/evidence.md, legacy/templates/examples/change-ledger/origin.md, legacy/templates/examples/change-ledger/review-disposition.md, legacy/templates/examples/change-ledger/review.md, legacy/templates/examples/completion-run.md, legacy/templates/examples/correction-run.md, legacy/templates/examples/execution-run.md, legacy/templates/examples/idea-ledger-run.md, legacy/templates/examples/idea-ledger/disposition.md, legacy/templates/examples/idea-ledger/review.md, legacy/templates/examples/idea-ledger/sequencing-decision.md, legacy/templates/examples/idea-run.md, legacy/templates/examples/idea/intent.md, legacy/templates/examples/idea/sequence.md, legacy/templates/examples/research-run.md, legacy/templates/examples/research/plan.md, legacy/templates/examples/research/report.md, legacy/templates/examples/timeline.md, legacy/templates/follow-ups/follow-up.md, legacy/templates/idea-ledger/blocker.md, legacy/templates/idea-ledger/disposition.md, legacy/templates/idea-ledger/review-disposition.md, legacy/templates/idea-ledger/review.md, legacy/templates/idea-ledger/sequencing-decision.md, legacy/templates/idea/intent.md, legacy/templates/idea/sequence.md, legacy/templates/project/testing-guide.md, legacy/templates/research/plan.md, legacy/templates/research/report.md, legacy/vendor/LICENSE-marked.md, legacy/vendor/LICENSE-mermaid, legacy/vendor/marked.min.js, legacy/vendor/mermaid.min.js
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 269.3 s
    Time: 269.3 s in the run, against 360 s at growing; 891 tests
    Test files over 150 s: none
- Proof lines: task 1 abeb4f3ad8a7
- Checked on: code dcce4061bd41decc3ec857502d78bbb688e35bb0 · default branch 47cfcb7650098f27c77d6f22efb70058689e7102 · project check passed
flags: proof failed, task 1; unplanned file (197)

## What was read and what the check flagged?
I read the mechanical check, the plan (`plans/remove-legacy-folder/plan.md`), the ledger's approval entry (entry 1) and evidence entry 2, the list of changed files with the task each is credited to, and the diff `e74cf90a0..644de297a` for `AGENTS.md` and `README.md`, with the two files as they stood at `e74cf90a0`.

The check flagged two things:
- `proof failed, task 1`: both of task 1's proof commands print what the task says they should (a single `0`, and no output) but exit 1, because `grep -c` exits 1 when it counts no match and `grep -r` exits 1 when it finds nothing. The check judges a proof by its exit status, so it recorded the proof as failed although its output is the one the task asks for.
- `unplanned file (197)`: the 199 files deleted under `legacy/` are named only in prose, by step 1.1, which carries "(no file)". The remaining two, `legacy/README.md` and `legacy/vendor/README.md`, are listed as task 1's because step 1.5 names the bare name `README.md`, which the check matches against any changed file with that name.

The project check passed in 269.3 s against 360 s at growing, 891 tests, no test file over 150 s. No test was run for this review.

## Is each task delivered as planned?
Task 1 has five steps, and the diff shows each one done:
- 1.1: `legacy/` is gone from the tree; the diff is 199 deletions under it, and the worktree holds nothing under `legacy/`.
- 1.2: the "`legacy/` is material, not rules." bullet is removed whole from "In all work", so both the paragraph calling the copy material and the sentence forbidding edits to it are gone.
- 1.3: the "What is where" bullet giving `legacy/framework.md` as the old kit's normative text and `legacy/bin/` as its commands is removed.
- 1.4: the closing "What is where" sentence now reads "The old kit's docs, scripts, other tests and skills are gone; nothing of the old kit is left in the project." It still carries the trailing line wrap, and it no longer names a folder that is not there.
- 1.5: the "## The old kit" section is removed from `README.md`, heading and its two-line body, and the file now ends with the "Where things are" list.

The proof's output matches what task 1 claims: `git ls-files | grep -c '^legacy/'` printed `0`, and `grep -rn 'legacy/' AGENTS.md README.md` printed nothing. As the check shows, though, both commands exit 1, so the check records the proof as failed rather than passed; that is a finding below. The result itself is as planned.

One plan wording slip: the plan's `README.md` part says "the section that introduces the old kit, and the one sentence in 'What is where' that names the copy", but `README.md` at `e74cf90a0` named the copy only in the "## The old kit" section and had no such sentence in "Where things are". The delivered change is the one the item asks for; only the plan's description was off. It is a note below.

## Did anything unplanned change?
No. Outside the change's own record, the diff holds exactly `AGENTS.md`, `README.md` and the 199 files under `legacy/`, all three of which are in the plan's Parts affected; `plans/remove-legacy-folder/ledger.md` is the change's own ledger and is left out of the check's file list. The worktree is clean.

The 197 files the check lists as unplanned are all deletions under `legacy/`, which the plan's `legacy/` part and step 1.1's text (`git rm -r legacy` deletes all 199 files) name; they are unnamed only because the step carries "(no file)". The two attributed to task 1 by bare name (`legacy/README.md`, `legacy/vendor/README.md`) are also `legacy/` deletions. So every changed file is inside its task, and none is a surprise.

## Was every action taken covered by an approval?
None taken. The evidence's "Actions that needed a yes" says none; task 1's "Actions:" line says none; the plan's "Actions that need a yes" says none, with the merge and push left to the project's publishing setting at completion. The approval entry (entry 1) holds the owner's yes to the Meaning and names no other action, and the ledger has no later owner-answer entry. Nothing the evidence or the diff shows falls on the always-need-a-yes list, so there is nothing uncovered.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Against the item: the copy is gone and no agent can read it; `AGENTS.md` and `README.md` no longer describe it or point at it; nothing else changed; nothing on the item's "Not included" list was touched. History was not rewritten (the change is one commit on its branch). The move skill, its helper and its test are still there (`.agents/skills/move-from-old-kit/SKILL.md`, `move.mjs`, `tests/govkit/move-from-old-kit.test.mjs`), and `capabilities/distribution.md` is unchanged, so R5 stands. The `legacy` remote name in `AGENTS.md`'s opening line is the git remote, not the folder, so it is not a leftover pointer.
2. Against the plan: the tasks and Parts affected stay inside the item. The only slips are wording, noted above: the `README.md` part's non-existent "What is where" sentence, and step 1.1's missing file name, which is what the check flags. Neither adds scope.
3. Against the ratings and the parts: every changed file is in `legacy/`, `AGENTS.md` or `README.md`; nothing that runs reads the copy, and the project check passes over the tree without it, so risk, openness and reach are as rated (low, low, low). No requirement is made untrue: no requirement names the copy, and the capability text is untouched. `govkit/text-limits.txt` has no entry for `AGENTS.md` or `README.md`, so no size limit moved.

## Were the planned tests and documents made?
Not applicable: the plan names no test and no document. Its "Kit text proof" is not applicable because no kit text changes, which holds — the sentences sit outside the block the kit manages, and `govkit/text-limits.txt` has no entry for either file. Task 1 names no document to write, and the evidence says so. The project's check, which is the proof of record, passed.

Scenarios: nothing to show. The item changes no requirement of `distribution` ("No requirement changes"), and the plan proposes no Delivered text, so there is no scenario of a changed requirement and no `To check:` line.

## What could be improved
- The delivery check credits a changed file to a task when any step or Read line names a path with the same file name, so step 1.5's `README.md` covered `legacy/README.md` and `legacy/vendor/README.md` · why: an unplanned edit to a same-named file elsewhere in the tree would be credited to a task and never listed as unplanned · seen: this delivery's changed-files list, where both are marked "task 1", and `govkit/bin/lib/deliver.mjs`'s `bare.has(basename(f))` · for: review

- The hand packet's delivery-review template asks for a heading, "Is each scenario shown by evidence?", that the delivery-review record template and `govkit record submit` do not accept, so a reviewer who answers every heading the packet gives is told the draft is wrong · why: the packet and the record template disagree on this entry's sections, and the reviewer has to guess which one binds · seen: this hand-over's `packet.3.md` set against `govkit record submit remove-legacy-folder delivery-review` · for: review

The audit inventories and `govkit/needs.md` still citing `legacy/` paths is already offered in evidence entry 2, so I do not offer it again.

## Findings
- [corrected] The proof of task 1 cannot pass: both commands exit 1 when they succeed, so the check records "proof failed, task 1" and the evidence's "passed" rests on the worker's reading of the output rather than on the check · evidence: mechanical check `flags: proof failed, task 1`; `git ls-files | grep -c '^legacy/'` prints `0` and exits 1, `grep -rn 'legacy/' AGENTS.md README.md` prints nothing and exits 1 · touches: tasks · why: The proof line now exits 0 when it holds: test -z on the tracked list, and a negated grep on the two files.
- [accepted] Step 1.1 names no file, so the check cannot attribute the 199 `legacy/` deletions and flags 197 as unplanned; the plan should name `legacy/` as that step's file · evidence: mechanical check `flags: unplanned file (197)` and `plan.md` step 1.1 "(no file)" · touches: tasks · why: accepted, not corrected: the plan check refuses a step path that is not in the repository at HEAD, and refuses a folder, so a step that deletes a folder cannot name its file; the 197 unplanned deletions are inherent to deleting a folder and the delivery review read them.
- [note] The plan's `README.md` part describes "one sentence in 'What is where' that names the copy", which `README.md` at `e74cf90a0` did not have; the copy was named only in the "## The old kit" section that was removed · evidence: `git show e74cf90a0:README.md` and the plan's Parts affected

---

entry: 4
kind: evidence
record: plan-ledger
plan: remove-legacy-folder
action: execute
route: delivered
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: none needed
base: 873d015e9
summary: Task 1's corrected proof runs on the delivered tree and both commands exit 0; no file needed changing because the copy was already deleted and the four sentences were already gone.
task: 1
outcome: done
worker: tasks-20261212143601 · deepseek/deepseek-flash

## Done
Not applicable: this entry corrects no file. The unit was handed back after the delivery review found that task 1's proof could never pass — both original commands exit 1 when the claim holds, so the check recorded "proof failed, task 1" against an evidence entry whose "passed" rested on reading the output. The plan's proof line was corrected to `test -z "$(git ls-files | grep '^legacy/')"` and `! grep -rn 'legacy/' AGENTS.md README.md`, and this worker re-ran that corrected proof on the tree at `873d015e9`, which already holds the whole delivery of evidence entry 2: `legacy/` is absent from the worktree, its 199 files are deleted against `main`, and neither `AGENTS.md` nor `README.md` names the copy. Nothing was edited, so the diff of this round is empty and the worktree is clean.

## Proof observed
- `test -z "$(git ls-files | grep '^legacy/')"` printed nothing and exited 0 — no file under `legacy/` is tracked — passed.
- `! grep -rn 'legacy/' AGENTS.md README.md` printed nothing and exited 0 — neither file names the copy — passed.
Both were run once, on the tree as delivered; no other test file and not the suite. These are the only proofs to run again for this correction; task 1's steps 1.1–1.5 are unchanged and were delivered and read in evidence entry 2, and the project check already passed over this tree in the delivery review (269.3 s, 891 tests, no test file over 150 s).

## Differs from the task
The unit changed nothing in the worktree: the delivery the task asks for was already on the branch from evidence entry 2, and the only thing found wanting was the proof's form, which the plan's correction fixed. So this entry is the "new entry with outcome done" a corrected delivery gives a corrected task, and it names only task 1's proof to run again. The packet's delivery-review note about the plan's `README.md` part wording (the "one sentence in 'What is where'" that did not exist) is left as it stands; it touches the plan's description, not the delivery, and the delivered removals are the ones the item asks for.

## Actions that needed a yes
none

## What could be improved
none new: the audit inventories and `govkit/needs.md` still citing paths under `legacy/` were offered in evidence entry 2, and the two items the delivery review offered were filed by it, so none is offered twice here.

## Findings
none

---

entry: 5
kind: delivery-review
record: plan-ledger
plan: remove-legacy-folder
action: delivery-review
route: passed
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: none needed
base: dad011cb9
summary: The delivery matches the item: the old kit's copy is gone (199 files) and neither the rules file nor the introduction names it; both proofs exit 0 and the project's check passes.
reviewer: same context · deepseek-flash


## What was corrected
Finding 3.1: the proof line of task 1 exited 1 when it held, so the check read success as failure. It now reads `test -z "$(git ls-files | grep '^legacy/')"` and a negated `grep`, and both exit 0 on the delivered tree.
Finding 3.2 was settled as accepted, not corrected: the plan check refuses a step path that is not in the repository at the head of the change and refuses a folder, so a step that deletes a folder cannot name its file.
The delivery itself changed: no file. Task 1 was handed again only to run the corrected proof; its result says nothing needed changing.

## Checked against
The findings 3.1 and 3.2 above, the plan at `873d015e9` and its Parts affected, the diff of `47cfcb765..dad011cb9` against `AGENTS.md` and `README.md`, and the mechanical check at `dad011cb9`, which reuses the proofs and the project's check run at `644de297a` because no code changed since.

## Findings
- [note] The plan's `README.md` part promised "one sentence in 'What is where' that names the copy", which `README.md` never had; the copy was named only in the section that was removed · evidence: `git diff 47cfcb765 -- README.md`, and research note 203's file list · the delivery is right; only the plan's description of it was loose.

---

entry: 6
kind: completion
record: plan-ledger
plan: remove-legacy-folder
action: completion
route: accepted
date: 2026-12-12
session: 01a26a99-ae52-71bd-b4af-de1112027910
authority: Appprove
base: d95eb2e8f
summary: accepted on the owner's yes given at the plan: remove-legacy-folder
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- the-hand-packet-s-delivery-review-templa-20261212 · offered · for review · The hand packet's delivery-review template asks for a heading, "Is each scenario shown by evidence?", that the delivery-review record template and `govkit record submit` do not accept, so a reviewer who answers every heading the packet gives is told the draft is wrong
- the-delivery-check-credits-a-changed-fil-20261212 · offered · for review · The delivery check credits a changed file to a task when any step or Read line names a path with the same file name, so step 1.5's `README.md` covered `legacy/README.md` and `legacy/vendor/README.md`
- the-audit-inventories-still-cite-the-old-20261212 · offered · for distribution · The audit inventories still cite the old kit's paths, which no longer exist

## Not accepted
none

## Integrated
- Merged: d95eb2e8f (change/remove-legacy-folder) into main
- Requirements: no change
- Items delivered: old-kit-folder-removed
