# Change ledger · change retire-conversion-trace · `openspec/changes/retire-conversion-trace/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: retire-conversion-trace
action: change.propose
route: meaning written
date: 2026-12-03
session: 07331fe9-e263-4b6e-bd28-c9da62a6e6e9
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Approve
base: f02683bc31f9f5843c7cc4e335cdd4feab398d17
summary: change retire-conversion-trace begins
idea: action-framework
item: 18. Retire the conversion trace system
planning-only: none

## Idea
`action-framework`, records read at `ideas` commit f02683bc3: intent version 3 (done items 2 and 5 for this item), research entry 44, sequence version 19.

## Roadmap item
Item 18, "Retire the conversion trace system", of sequence version 19 at `ideas` commit f02683bc3 (its fields from version 18). Inherited: the intent's limits (no change to an action boundary, an owner stop or review isolation; a saving that lowers quality does not ship); the item's Out (splitting `framework.md`, any card rewrite); done items 2 and 5; decisions: git history is the record, a cost budget with a 1.5x stop. Depends on change testing-standard (delivered, merged at e214ba479). Corrected at the meaning stop with the owner's approval: `bin/lib/trace-table.mjs` stays (it is the closing-disposition check, not the conversion trace); both open questions settled (Kit source fields stay, reworded; `docs/framework-history.md` does not exist). Predecessor evidence: follow-up `2026-12-02-retire-cutover-trace-tables`; research entry 44; idea ledger entries 31 and 32. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: retire-conversion-trace
action: change.write
route: plan written
date: 2026-12-03
session: 07331fe9-e263-4b6e-bd28-c9da62a6e6e9
source: the approved proposal and design at 6bb5013cc; the drafted specs, tasks and drafts/framework-edits.md; a scratch copy with every edit applied
purpose: check the written plan against the list A sound plan, and whether the approved meaning still holds
authority: Approve
base: eabd5cfaf6c7bf8d4217131c72eda69c49164d49
summary: the plan carries the approved meaning; two local proof defects corrected; the meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
execution-approved: yes
acceptance-invalidated: none
of: change › specs v1; change › tasks v1; change › drafts v1

## Coverage and rigor
New coverage: the first plan of the change. Focused rigor: the change only removes maintenance-only files and checks that no session reads and that are never installed, so the risk is narrow, and a scratch copy can prove every claim directly. A removal that is not complete, or one that reaches the live closing-disposition trace table, would be the credible failures. Both were checked by applying the whole plan in a scratch clone at 6bb5013cc under `~/.cache/osgk-work/`, outside the repository.
reviewed commit: 6bb5013cc (the approval commit), with the plan as drafted in the worktree

## Isolation
None: a self-check of change.write. The independent review is review.planning's.

## Lines

### plan-documentation · the documentation decision and drafts/framework-edits.md
of: change › drafts v1
- **Step and product**: plan-documentation, at 6bb5013cc plus the drafted `drafts/framework-edits.md` (91 edits).
- **Reference**: design decisions 4 to 7; rules docs.one-owner and docs.quality.
- **Result**: pass. The history note has one home, the kit README's "Where the rest went". Every other document either drops its pointer or names the commit. `./osgk apply-edits retire-conversion-trace --check` reports all 91 edits applicable, and in the scratch copy they applied as 72 replacements and 19 removals.

### write-plan · specs and tasks
of: change › specs v1; change › tasks v1
- **Step and product**: write-plan: the delta `specs/distribution-boundary/spec.md`, and `tasks.md` with tasks 1.1, 2.1, 2.2, 3.1 and D.1 and the Tests section.
- **Reference**: proposal and design at 6bb5013cc; idea action-framework intent version 3, done items 2 and 5; `docs/testing.md`, "Test-run budget".
- **Result**: corrected, two defects found and fixed in place, one attempt each.
  - **First defect.** Task 2.2's proof said that a second `--check` would report every edit as already applied. In the scratch copy, the 19 removals are refused instead ("the old text is not in the file"), as the apply-edits contract says. The proof now names that exact result.
  - **Second defect.** The tasks were written with proofs in nested bullets, which plan-readiness does not read: check 3 found no `Proof:`, and check 4 found no done item named. Each task is now a single line with one `Proof:`, keeping the same content. `./osgk plan-readiness retire-conversion-trace` then reports ready, with 1 delta rehearsed.
  - **Proofs confirmed in the scratch copy:**
    - The framework check passes, and the release-bundle test passes (14 of 14).
    - `check-all.mjs trace` exits 2 with "no checker named".
    - Both JSON files parse.
    - The task 3.1 search finds only the history note's line.
    - `grep -c` counts 63 lines that name the commit.
    - The framework.md diff holds only the removed "Original and placement" lines and changed lines naming e214ba479.
  - **Not run in the scratch copy:** check-execute and the `--changed` run.

### review-plan-fidelity · the list "A sound plan"
of: change › specs v1; change › tasks v1; change › drafts v1
- **Step and product**: review-plan-fidelity: items (a) to (e), after rereading the proposal, the design, the delta, tasks.md and the drafts.
- **Reference**: proposal and design at 6bb5013cc; intent version 3; rule work.task-size.
- **Result**: pass.
  - **(a) Each design decision has its task:**
    - decision 1: task 2.1;
    - decisions 2 and 3: task 1.1;
    - decisions 4 and 5: task 2.2;
    - decisions 6 and 7: task 2.2 and D.1;
    - decision 8: nothing to do;
    - decision 9: the delta.
  - **(a) Two choices the design left open, settled within it:**
    - The design gave the count of Kit source pointers as 60, and its Self-check said the plan recounts. The recount is 59.
    - The four facts' notes that name `trace/table/facts.md` get decision 4's treatment. This follows from the design's goal and from its Tests line, which allows only reworded Kit source notes naming the commit.
    - The `tests/osgk-release-bundle.test.mjs` names fall under decision 2 ("no test of them remains").
  - **(b) Coherent:**
    - The proposal's Impact lists `check-limits.json`, which the plan changes.
    - The release-bundle test is a test file under decision 2 and the owner's "no test relating to the trace left". The design's file list does not name it.
  - **(c) Done items:** done items 2 and 5 are named in the proofs of tasks 2.2 and 3.1.
  - **(d) Tasks:**
    - Each task is bounded and ordered by its dependencies, and each proof can be observed.
    - The run budget is stated: about 9 minutes in total, and the one `--changed` run is under 10 minutes.
    - The proofs use no `Proof after:` and no path outside the repository.
  - **(e) Drafts:** the edits file is complete and applies.

### meaning-still-holds · does the approved meaning still hold
of: change › tasks v1
- **Step and product**: meaning-still-holds, given what planning found.
- **Reference**: proposal and design at 6bb5013cc.
- **Result**: pass, the answer is yes.
  - **The design's file list.** Planning found one file it does not list, `tests/osgk-release-bundle.test.mjs`, whose maintenance-path pattern names `trace/` and `reference/`. Removing the two names is what decision 2 and the owner's answer ("no test relating to the trace left") ask, so the meaning is unchanged.
  - **The full check run.** The design's "full check run" is realised by one `check-all.mjs --changed` run. That run selects every group, because `check-all.mjs` itself changes, so it is the targeted run that budget rule 1 names.
  - **Nothing undermines the design.**

## Limitations
- `check-execute` (about 60 s) and the full `--changed` run were not run in the scratch copy. Their edits are line removals checked by reading the diff.
- The line numbers cited in task 1.1 are those at e214ba479. An overlapping change that merges first may move them, and task 2.2 stops on any edit that no longer applies.
