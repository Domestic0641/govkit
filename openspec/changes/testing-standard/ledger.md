# Change ledger · change testing-standard · `openspec/changes/testing-standard/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: testing-standard
action: change.propose
route: meaning written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Approve .
base: c3997667f84d321c6e5c30de147ad6b547849e03
summary: change testing-standard begins
idea: coding-and-testing-standards
item: 1. Testing standard and ladder
planning-only: none

## Idea
coding-and-testing-standards at `ideas` commit c3997667f: intent version 1 (idea.md version 1), research entries 1 to 16, sequence version 3 (idea.md version 3).

## Roadmap item
Item 1, Testing standard and ladder, of the sequence version 3 at `ideas` commit c3997667f. Dependency met: action-framework item 9, Fewer mechanical steps, is delivered (change fewer-mechanical-steps, archived). It runs alongside action-framework item 10 (change decision-point-tests), approved in action-framework sequence version 13 ("We can start the testing standard as we continue with item 10"). The item's open questions are settled in the design: three adoption levels with entry criteria in place of four rungs; no shipped reference adapters, each project's guide states how its runner meets each practice; the independent-test rule is satisfied by naming guarding tests in the plan and committing them in their own task before the code. The owner narrowed the item's scope at the proposal stop: no plain scope label ("Approve ."). Inherited constraints: proportional and tool-neutral; numbers stay each project's own; extends spec test-suite-contract; out: whole-project coverage targets, mandated TDD. Predecessor evidence: item 2's change kit-checks-within-limits (archived). The sequence has no review entry beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the plan drafts against the approved proposal and design at bd152b2ce
purpose: check that the approved meaning can be planned as written
authority: none needed
base: 519f6625584fc62778274dc18dfb20bb15b83d9f
summary: the frozen Test obligations section needs a change.propose instruction and a grace period that the approved meaning lacks
subject: proposal and design
coverage: new
rigor: Focused
result: open
execution-approved: held
acceptance-invalidated: none
of: change › proposal and design at bd152b2ce

## Coverage and rigor
Focused, new: first planning of the change. Read the proposal, the design and the spec delta at the approval commit bd152b2ce, the change.propose and change.write cards, `.openspec-kit/bin/lib/readiness.mjs` (check 2), the drafts in `drafts/` (rule, hooks, testing guide), and decision-point-tests' draft edits for overlap. No tasks are written yet: they depend on the two lines below.

## Isolation
none: a self-check of change.write.

## Lines

### meaning-still-holds · who writes the Test obligations section
of: change › proposal and design at bd152b2ce
- **Step and product**: design decisions 4 and 5; spec requirement "Every plan has a Test obligations section".
- **Claim**: decision 4 makes plan readiness refuse a design with no `## Test obligations` section, and says the section is written at change.propose as part of the approved meaning. Readiness check 2 freezes the whole design at the approval commit except its Execution direction section (`readiness.mjs` line 127). But decision 5 puts hooks on three cards only (change.write, review.planning, review.delivery), and no card tells change.propose to write the section. A new change would reach change.write with no section and no way to add one there, so its plan could never pass readiness.
- **Evidence**: `.openspec-kit/bin/lib/readiness.mjs` lines 122 to 132; change.propose step `write-meaning`, "then write the proposal and the design whole" (`framework.md` line 604); design decision 5.
- **Smallest remedy**: a fourth, one-clause hook on change.propose's `write-meaning` list of the design's contents: "a `## Test obligations` section as rule `verification.testing-standard` says" (draft H1 in `drafts/hooks-draft.md`). Alternative: exempt the section from the freeze, as the Execution direction section is, and have change.write write it; this makes the obligations plan detail rather than approved meaning, against decision 4. Recommended: the fourth hook.
- **Affected surface**: design decision 5 (three cards become four) and the proposal's hook count.
- **Result**: open.

### meaning-still-holds · changes approved before the rule
of: change › proposal and design at bd152b2ce
- **Step and product**: design decision 4; spec requirement "Every plan has a Test obligations section", its scenarios.
- **Claim**: the readiness check as specified applies to every plan. Changes approved before the rule (decision-point-tests, kit-upgrade-and-release-bundle and any other active change) have frozen designs with no such section, so any later plan correction of theirs would be refused. The rule's own Large practice 4 asks a tightening check to give changes under way a grace period; the approved meaning gives none.
- **Evidence**: readiness check 2 (above); `./osgk active-changes`; the spec delta's requirement text, which says "every change's design".
- **Smallest remedy**: the check applies only to a change whose approval commit's `framework.md` holds rule `verification.testing-standard`; the spec requirement and the readiness wording (draft H3) say so.
- **Affected surface**: design decision 4 and the spec delta requirement "Every plan has a Test obligations section".
- **Result**: open.

## Limitations
The drafts are the planner's first drafts. Fable has not yet written the final wording, and no tasks or trace table are written: those depend on the two open lines.

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: revise meaning
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: change ledger entry 2 lines 1 and 2; design.md and the spec delta at bd152b2ce; readiness.mjs check 2
purpose: decide the two open lines change.write raised against the approved meaning
authority: the Owner direction section of this entry
base: 519f6625584fc62778274dc18dfb20bb15b83d9f
summary: both lines accepted: a one-clause change.propose hook and a grace period for changes approved before the rule; reach meaning
of: review 2 lines 1, 2
coverage: bounded
reach: meaning
round: 1

## Lines

### who writes the Test obligations section
of: review 2 line 1
- **Source**: change.write, step `meaning-still-holds`.
- **Assessment**: verified. `readiness.mjs` check 2 freezes design.md at the approval commit except its Execution direction section (line 127), and decision 4 says the Test obligations section is written at change.propose as approved meaning. No card tells change.propose to write it: decision 5 approves hooks on change.write, review.planning and review.delivery only. Without a change.propose instruction, a new change's plan would be refused at readiness with no way to add the section in change.write. The response changes decision 5 (three cards become four, the fourth a single clause in `write-meaning`'s list of the design's contents) and the proposal's hook count. The alternative, exempting the section from the freeze, contradicts decision 4's choice that the obligations are approved meaning, and needs more readiness code.
- **Disposition**: accepted, with the fourth one-clause hook (draft H1) as the recommended realization; the alternative is put to the owner as the option not recommended.
- **Class and reach**: substance; meaning; change.propose.
- **Affected surfaces and authority**: design.md decisions 4 and 5, Files, Risks; proposal.md What Changes and Impact (hook count); `drafts/hooks-draft.md` H1. Authority: the owner's approval at change.propose of the revised meaning.
- **Sequence impact**: none.

### changes approved before the rule
of: review 2 line 2
- **Source**: change.write, step `meaning-still-holds`.
- **Assessment**: verified. The spec delta's requirement "Every plan has a Test obligations section" and decision 4 apply the readiness check to every change. Active changes approved earlier (decision-point-tests, kit-upgrade-and-release-bundle) have frozen designs with no such section, so a later plan correction of theirs would be refused, and they could not add it. The standard's own Large practice 4 asks a tightening check to give changes under way a grace period. The response limits the check to changes whose approval commit's `framework.md` holds rule `verification.testing-standard`; it changes the spec requirement, one scenario added, and decision 4.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose.
- **Affected surfaces and authority**: design.md decision 4; the spec delta requirement "Every plan has a Test obligations section" and its scenarios (rewritten at change.write); `drafts/hooks-draft.md` H3. Authority: the owner's approval at change.propose.
- **Sequence impact**: none.

## Route
revise meaning, to change.propose: both lines change approved meaning (decision 5's card count; decision 4's and the spec's scope), which only the owner approves. Coverage bounded: two named decisions and one requirement change; the rest of the meaning stands. change.propose asks one question covering both. No execution is live. No other open lines.

---

# 4 · blocker · change.write / pending

entry: 4
kind: blocker
record: change-ledger
change: testing-standard
action: change.write
route: blocked
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: plan-readiness on the drafted plan, 2026-12-03
purpose: Stop change.write: readiness check 4 asks this item's plan to prove done items that belong to other sequence items
authority: the owner's approval of the meaning correction ("Appprve"), under which change.write runs
base: 519f6625584fc62778274dc18dfb20bb15b83d9f
summary: Sequence item 1 has no done-items line, so readiness asks for all six done items; proposed: done-items lines for items 1 to 4
task: none
step: write-plan
of: none
safety: no
stop: none

## What stopped

The plan's readiness check (`write-plan`, readiness check 4) refuses the plan. `node .openspec-kit/bin/plan-readiness.mjs testing-standard` on the drafted plan reports `not ready (5)`: done items 2, 3, 4, 5 and 6 of idea coding-and-testing-standards are named by no task's Proof or Owner observes. Every other readiness check passes.

The cause is in the idea's sequence (version 3, on `ideas`): item 1, "Testing standard and ladder", has no `done-items:` line. Without one, readiness asks this item's plan to prove every done item of the idea (`.openspec-kit/bin/lib/readiness.mjs`, `doneItems`, lines 38–41). Done items 2 to 6 belong to other items: the code design standard (2, and 3, which needs both standards), the refactoring path (4), the kit's own slow tests (5) and coverage tooling (6, nice-to-have). This plan cannot honestly name them.

## What was tried

Nothing that changes the records. The plan (tasks.md), the spec delta, the drafts and the source trace are written in the worktree and are unaffected. Naming done items 2 to 6 in this plan's proofs was rejected: it would claim proof this change does not produce.

## Best explanation

The sequence was written before readiness read `done-items:` lines for sequence items (task 6.1 of change `kit-breaking-defect-fixes`), and none of its four items has one.

## What would unblock it

A sequence correction through `idea.propose-sequence`, approved by the owner, that adds one `done-items:` line to each item:

- item 1, Testing standard and ladder: `done-items: 1`
- item 2, OSGK's own checks within limits: `done-items: 5`
- item 3, Code design standard: `done-items: 2, 3` (done item 3 needs both standards, so the item that delivers the second one completes it)
- item 4, Refactoring path: `done-items: 4`

Done item 6 (nice-to-have, coverage tooling) is listed by no item; the sequence says so, or the owner names an item for it.

The question for the owner, asked by this planner session (the target's one planner session): "May the sequence give each item the done items it completes, as listed, leaving done item 6 with no item for now?"

## Remaining work

On re-entry, change.write runs from its first step: the readiness check again, the final-wording session on Fable 5.2 medium, the card-weight measurement after it, then the route to plan review. Execution has not started.

---

# 5 · review disposition · review.dispose / pending

entry: 5
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: revise sequence
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: blocker entry 4 (change.write / write-plan); sequence version 3 of idea coding-and-testing-standards on ideas @ 519f66255; readiness.mjs doneItems
purpose: Dispose of the readiness blocker before the plan can pass readiness
authority: the Owner direction section of this entry
base: 519f6625584fc62778274dc18dfb20bb15b83d9f
summary: Blocker accepted: each sequence item gets a done-items line; reach sequence, fidelity, bounded
of: blocker 4
coverage: bounded
reach: sequence
round: 1

## Lines

### Blocker entry 4

of: blocker 4

- **Source**: change.write, step `write-plan`, readiness check 4, blocked route (commit fe63bc9a3).
- **Assessment**: Verified. `node .openspec-kit/bin/plan-readiness.mjs testing-standard` reports only check 4, for done items 2 to 6. Sequence version 3 on `ideas` (519f66255) has no `done-items:` line on any of its four items, and `readiness.mjs` `doneItems` (lines 38–41) then asks for every done item of the intent. Each item's `result:` already says which done item it delivers: item 1 the testing standard (done item 1); item 2 the kit's checks within limits (done item 5); item 3 the code design standard (done item 2) and, with item 1's hooks already in place, planning and review applying both standards (done item 3); item 4 the refactoring path (done item 4). Done item 6 (nice-to-have, coverage tooling) matches no item's result. Adding the lines changes no item's result, scope, order or dependency; it records the allocation the results already imply. Naming done items 2 to 6 in this plan was rejected: it would claim proof this change does not produce. The plan, spec delta, drafts and source trace committed at fe63bc9a3 are unaffected.
- **Disposition**: accepted.
- **Class and reach**: fidelity; sequence; addressed to `idea.propose-sequence`. Realization: item 1 `done-items: 1`; item 2 `done-items: 5`; item 3 `done-items: 2, 3`; item 4 `done-items: 4`; done item 6 named by no item, stated in the sequence as left for later unless the owner names an item for it.
- **Affected surfaces and authority**: `ideas/coding-and-testing-standards/idea.md` (a new sequence version) and its ledger on `ideas`. A sequence correction needs the owner's approval at `idea.propose-sequence`; the planner session asks: "May the sequence give each item the done items it completes, as listed, leaving done item 6 with no item for now?"
- **Sequence impact**: the sequence itself, by one line per item; no item's result, scope, order or dependencies change.

## Route

`revise sequence` to `idea.propose-sequence`, the earliest and only layer reached. Coverage bounded. No execution is live. After the sequence passes, change.write is re-entered from its first step: readiness again, then the final-wording session (Fable 5.2 medium), the card-weight measurement and the route to plan review. No other open lines wait on this change.

---

# 6 · review · change.write / pending

entry: 6
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the plan (specs, tasks, drafts) against the approved proposal and design at 91f4f01f1 and the intent
purpose: change.write self-check before plan review
authority: none needed
base: af99a2013951f2ed35a5fd20c36deadd97527ec7
summary: plan sound after the final wording; nine overlaps the final pen found and two task gaps corrected in place
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
execution-approved: held
acceptance-invalidated: none
of: change › specs and tasks; change › drafts

## Coverage and rigor
Focused, new: first complete plan. Read the proposal and design at the approval commit, the spec delta, tasks.md, the four drafts and the final pen's notes (`evidence/final-wording.md` records each of its 33 points and 12 decisions and what was done). Trial apply of `drafts/framework-edits.md` in a detached worktree: all 16 edits apply, `check-framework.mjs` shows no FAIL, card weight 486,158 designed and 662,883 in full. `plan-readiness` ready; `openspec validate --strict` valid.

## Isolation
none: a self-check of change.write.

## Lines

### review-plan-fidelity · the rule against its spec delta
of: change › drafts (rule-draft.md)
- **Claim**: the final wording omitted parts the spec delta requires: that the standard is guidance; the reviews' finding for an unnamed large test; that large tests stay out of the change lane; "a test or lane" over budget; the floor "if that is higher"; the change lane and its budget; and it said the completion step refuses any test that breaks the sizes, wider than the kit does.
- **Evidence**: spec delta requirements "The contract is guidance that the project enforces" and "The testing guide defines which test-suite limits a project declares"; `evidence/final-wording.md`, points 1 to 6 and 21.
- **Remedy applied**: Policy, Start 2, Start 5 and Start 7 now say each; the lane definition the final pen added is dropped.
- **Result**: corrected.

### review-plan-fidelity · the rule against the accepted spec and the design
of: change › drafts (rule-draft.md, hooks-draft.md)
- **Claim**: Growing 4 lacked "widening an exemption" and "the reason" (accepted spec, "Test-suite limits only go down"); Growing's entry said "agents or projects", the design says "agents"; Start 2 restated cleanup that `verification.proportionate-tests` owns; Growing 2's "a path no category maps runs its whole category" had no referent; Growing 6 and H5 did not say who sets the slow threshold or what a review records when changed lines are not measured; H2 did not say which level applies when the guide states none.
- **Evidence**: `evidence/final-wording.md`, points 8, 12, 20, 22 and decisions 6, 7, 10.
- **Remedy applied**: each worded as the design and specs say; no practice added or moved.
- **Result**: corrected.

### review-plan-fidelity · the guide and the tasks
of: change › drafts (testing-guide-draft.md); change › tasks
- **Claim**: the guide did not mark the lowest runtime as not yet met, although `docs/testing.md` says the repository does not meet it, and its failure-reporting link pointed to the wrong section; task 4.1 lacked that follow-up; no task carried the design's check of dagster-etl's K9 and K10; the Tests section still showed the pre-wording card weight.
- **Evidence**: `docs/testing.md`, "Lowest supported runtime" and "How the entry points run"; design, non-goals (K9, K10); `evidence/final-wording.md`, points 25, 27.
- **Remedy applied**: guide Start 5 and 7 corrected; task 4.1 adds the lowest-runtime follow-up and the K9/K10 check with the two items' text; the Tests section gives the re-measured figures.
- **Result**: corrected.

### meaning-still-holds · yes
of: change › proposal and design at 91f4f01f1
- The meaning holds. Points the final pen raised that stay as they are, with reasons, are in `evidence/final-wording.md` ("Left as they are"); none changes the approved meaning. Plan review may judge the accepted spec's Purpose, which still names `docs/testing.md`, and the remaining "contract" wording outside the replaced guide section (points 9 to 11, 26, 29).
- **Result**: pass.

## Limitations
The card weight was measured in a trial apply, not in the worktree; execution measures it again (task 2.1). The final pen's 33 points were checked against the texts they name, not re-derived independently.
