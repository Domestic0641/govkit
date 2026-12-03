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

---

# 7 · review · review.planning / pending

entry: 7
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the planning chain at the plan commit 4b2556402
purpose: independent review of the whole plan before execution
authority: none needed
base: af99a2013951f2ed35a5fd20c36deadd97527ec7
summary: in context from the isolated Opus report: nine findings open (independence of claim tests, sources per practice, unplanned proofs, live check), owner feedback on the reviewer and the live check
subject: intent | research | proposal and design | specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: held
acceptance-invalidated: none
of: change › specs and tasks at 4b2556402; change › proposal and design at 91f4f01f1; idea › intent v1

## Coverage and rigor
New: the first gate review of this plan. The review disposition entry 5 set bounded for the sequence correction, but no review.planning has reviewed this change before, so there is no baseline. Focused: the change adds one kit rule, four card lines, one readiness condition and a guide section. The text is consequential for every hosted project, but it is reversible, and the readiness code is one condition with claim tests. No experiment.
reviewed commit: 4b2556402f2229687a3f2ee426dda50ab3fa5187
baseline: 4b2556402f2229687a3f2ee426dda50ab3fa5187

## Isolation
dispatch reasons: the first plan review of the change, at rigor Focused
selection source: owner-named pair, the Review pair line of the design's Execution direction
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: format problems: a line names no step (the reviewer's limitations, item 20).
Decision: usable, with the format problem as a limitation. reviewer-dispatch marked the result inadmissible because the repository's refs and worktrees moved during the run (other sessions), so the review steps were run in context from the isolated report at 4b2556402: the presiding planner re-checked each finding against the records and the code, and this entry records the review as in context from the isolated report. This session wrote the plan, so these lines are the planner checking its own plan, with the isolated report as their input. The presiding session executed no delivery.
Owner, during this review: "Fable shoukd be the reviewer ." On the planner's answer that a Fable plan review is not needed (Fable wrote the wording; the one isolated review is the Opus report) and the recommendation to use the allowed second Fable wording pass instead: "Yes, we can do a live check and I wonder can we use the change decision point tests apparatus for that?" On the recommendation of plain sessions (two cases, one run each, Sonnet 5.5 medium, $5 total) with a follow-up for decision-point-tests, and the paraphrase of the earlier Fable direction: "Appprve".

## Lines

### incoming · owner feedback on the reviewer and the live check
of: change › design (Execution direction) at 91f4f01f1; change › tasks at 4b2556402
- **Step and product**: owner feedback during this review (Isolation section, owner's words).
- **Reference**: design Execution direction; task 3.1.
- **Result**: open (owner feedback). Requested: (1) no Fable plan review; the second Fable wording pass, already allowed when the plan review changes the wording, covers the changed sentences; plan and delivery review stay Opus 5.5 medium. (2) The live check adds a review-hook case: two plain sessions (`osgk session start`), one run each, Sonnet 5.5 medium, $5 total; decision-point-tests' runner is not used, and a follow-up for change decision-point-tests offers these two cases as reusable cases if its screening keeps the runner. (3) The paraphrase of the earlier Fable direction stands as the owner's words ("Appprve"). Affected surface: design Execution direction (quoted words), tasks 3.1 and 4.1.

### objective-sound · pass
of: idea › intent v1
- **Result**: pass at 4b2556402, against intent v1, every idea summary, the active changes and the aligned proposed ideas (isolated report line 1, re-checked).

### research-settled · the independent-test practice against its evidence
of: research › report entries 3, 12, 13; drafts › rule-draft.md Start 3
- **Step and product**: research-settled; rule Start 3 and its Source parenthesis at 4b2556402.
- **Reference**: research.md entry 13 (TDFlow 94.3% against 69.8% with human-written tests; supported practice "independent or human-owned tests that the patch author cannot edit"); design Risks: "a claim test changes only through a plan correction".
- **Result**: open. The design states that a claim test changes only through a plan correction, but neither the rule nor the hooks say it, so the executor that writes the claim test in task N could change it again in task N+1 and the independence the research measured is lost. The Source sentence also says "tests they did not write" where the research measured human-written tests. Confidence: high on the gap. Smallest remedy: Start 3 adds "A later task changes a claim test only through a plan correction"; the review.delivery hook treats an unplanned edit to a claim test as a finding; the Source sentence says the research measured human-written tests and this practice approximates them. Affected surface: Edit 1 Start 3, Edit 5 (H5), trace.md row Start 3.

### solution-follows · host test lock
of: change › design at 91f4f01f1; drafts › rule-draft.md Growing
- **Step and product**: solution-follows; the design's "What the kit lacks today" against rule Growing.
- **Reference**: design Context ("no rule on … host locks"), decisions 1 and 6.
- **Result**: open. Growing's entry includes "several agents share one host", but no practice tells a hosted project to share one host test lock; the lock stays in this repository's guide (decision 6), which hosted projects do not install. Decision 1's approved practice list has no lock, so adding one is a meaning change. Confidence: medium. Smallest remedy: keep it out of this change and note a follow-up for idea coding-and-testing-standards (a host-lock practice for projects whose heavy runs share a host); or a meaning correction. Affected surface: rule Growing; idea follow-ups.
- The proposal and design are unchanged since the approval commit 91f4f01f1 (`git diff 91f4f01f1 4b2556402 -- proposal.md design.md` is empty), which the reviewer could not check.

### done-items-reached · the intent's measures have no planned proof
of: change › tasks at 4b2556402; change › design goals; spec delta
- **Step and product**: done-items-reached; tasks 1.1 to 4.2.
- **Reference**: design Goals ("A small project meets Start with no new tooling"; "dagster-etl's current setup maps onto Large"), self-check (d); spec delta scenarios "A small project adopts the standard" and "A large project maps onto the standard".
- **Result**: open. No task produces either observation; trace.md maps rule practices to sources, not each dagster-etl practice to a level. Confidence: high. Smallest remedy: one task that maps each practice of dagster-etl's testing rule to a rule practice and level, or names it left out with a reason, and checks each Start practice for "no new tooling", recorded in evidence; task 4.2 depends on it. Affected surface: tasks.md.

### done-items-reached · the review hooks have no live check
of: change › tasks at 4b2556402 (task 3.1, Tests section)
- **Step and product**: done-items-reached (e); Edits 4 and 5.
- **Reference**: `evidence.proof-work`, "Agent behaviour claims"; `verification.proportionate-tests`, "Text assertions".
- **Result**: open. The plan-faithful and review-delivery hooks change what reviewers raise, and their only proof is that the text is present. Remedy as the owner's feedback above: a review-hook case in the live check. Affected surface: task 3.1, design Tests (live check), the $5 cap.

### done-items-reached · the live check's sample change is not drafted
of: change › tasks at 4b2556402 (task 3.1); change folder
- **Step and product**: done-items-reached (c); task 3.1.
- **Reference**: `ls openspec/changes/testing-standard/evidence/` (final-wording.md, trace.md only).
- **Result**: open. Task 3.1 names `evidence/live-check/` sample material that no task or draft supplies, so the executor would invent what the expected result depends on. Smallest remedy: draft the sample change (and the sample plan for the review case) in the change folder now. Affected surface: task 3.1, change folder.

### plan-faithful · each practice names its source
of: drafts › rule-draft.md at 4b2556402; spec delta
- **Step and product**: plan-faithful (a); Edit 1.
- **Reference**: spec delta "Each practice SHALL name its source"; design decision 1; `evidence/final-wording.md` "Left as they are" 7.
- **Result**: open. Only Start 3 names a source, and Kit source points to the change's `evidence/trace.md`, a path that moves at archive. Leaving it "for size" narrowed the approved meaning. Confidence: high. Smallest remedy: a short source tag on each practice ("dagster-etl", "research" or both, from trace.md), Kit source naming the archived change's `evidence/trace.md`; re-measure card weight. Affected surface: Edit 1, Edit 8, possibly Edit 10.

### plan-faithful · the claim tests are medium with no stated reason
of: change › tasks at 4b2556402 (Tests section)
- **Step and product**: plan-faithful (k); the four claim tests.
- **Reference**: the new Start 2 ("a medium or large test says why no cheaper test proves its claim").
- **Result**: open. Confidence: medium. Smallest remedy: state the reason in the Tests section (plan readiness reads the change through the OpenSpec CLI and git in a repository, so the claim is the readiness command's refusal, which no in-process test reaches; the existing Execution direction cases are medium for the same reason). Affected surface: tasks.md Tests section.

### plan-faithful · the Execution direction and the disposition entries
of: change › design (Execution direction); change-ledger entries 3, 5
- **Step and product**: plan-faithful (j).
- **Reference**: design Execution direction; ledger entries 3 and 5.
- **Result**: open for the Execution direction: the earlier Fable direction is paraphrased; the owner has now confirmed the paraphrase ("Appprve") and given new direction, which the section must quote. Not a finding for entries 3 and 5: their `authority` line is written by record-header for every disposition, and an absent Owner direction section means none (the template marks it optional); the owner's words they rest on are in entry 6 of the idea ledger and in the design's Owner answers. Affected surface: design Execution direction.

### plan-faithful · a research figure in the trace
of: change › evidence/trace.md at 4b2556402
- **Step and product**: plan-faithful (h); trace.md row Growing 3.
- **Reference**: research.md entry 13 (4,882 PRs: 532 Java and 4,350 Python; 64.8% of the Python PRs).
- **Result**: open (low). Smallest remedy: correct the trace.md row; the design is frozen and its sentence ("In a study of 4,882 agent pull requests in Python") is a limitation. Affected surface: evidence/trace.md.

### envelope-and-sequence · the live check's recovery terms
of: change › tasks at 4b2556402 (task 3.1); design Effect envelope
- **Step and product**: envelope-and-sequence (b).
- **Reference**: `recovery.bounded`, "The recovery envelope".
- **Result**: open (low). Smallest remedy: one rerun of a case after a harness failure that produced no output, inside the same $5 total, then stop and report. Not findings: the extra files (`docs/documentation-map.md`, `.openspec-kit/trace/table/actions.md`, the readiness fixtures in other checkers) are directly related files that must change to keep the approved result consistent, which the approval reaches (`owner.authority`, "What an approval reaches"); the sequence item's wording was disposed in entry 5 (change details do not sync back into the sequence, `roadmap.relationship`), and the change fits item 1's order and dependencies. Affected surface: task 3.1.

## Limitations
The isolated reviewer had no shell: it did not verify the card-weight figures, the trial apply or dagster-etl's sources. The proposal and design were verified unchanged here; the trial figures are the planner's own. The isolated report was used as input to an in-context review, so these lines are not an independent review.

---

# 8 · review disposition · review.dispose / pending

entry: 8
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: correct plan
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 7 lines 1, 3-12; design, tasks, drafts, evidence/trace.md at a67255946; research reports 3, 12, 13
purpose: Dispose of the plan review's findings and the owner's feedback before the plan is corrected
authority: the Owner direction section of this entry
base: af99a2013951f2ed35a5fd20c36deadd97527ec7
summary: Ten lines accepted for a plan correction, host-lock line rejected to a follow-up; reach plan, fidelity, bounded
of: review 7 lines 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
coverage: bounded
reach: plan
round: 1

## Lines

### Owner feedback on the reviewer and the live check

of: review 7 line 1

- **Source**: the owner's messages "Fable shoukd be the reviewer .", "Yes, we can do a live check and I wonder can we use the change decision point tests apparatus for that?" and "Appprve" (to the planner's recommendation).
- **Assessment**: Three requests: no Fable plan review, with the already allowed second Fable wording pass on the changed sentences; a review-hook case added to the live check, in plain sessions, two cases, one run each, Sonnet 5.5 medium, $5 total; the paraphrase of the earlier Fable direction confirmed as the owner's words. All fit the design's Execution direction (models, at most one further Fable pass) and the approved live-check envelope; the cap and count are owner-set.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: Execution direction quotes the three messages and records the reviewer, the second pass and the live-check terms; task 3.1 runs both cases; the decision-point-tests follow-up is noted (2026-12-03-testing-standard-live-cases, open, owner's words "Appprve").
- **Affected surfaces and authority**: design.md Execution direction; tasks.md task 3.1. Authority: origin approval "Approve ." and the owner's "Appprve".
- **Sequence impact**: none.

### Independence of claim tests

of: review 7 line 3

- **Source**: review.planning, research-settled.
- **Assessment**: Verified: design Risks says a claim test changes only through a plan correction; neither the rule draft nor the hooks carry it. Research reports 12 and 13 measured human-written tests; the Start 3 Source sentence says "tests they did not write". The remedy realizes approved design text.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: Start 3 adds that a later task changes a claim test only through a plan correction; the review.delivery hook (H5) treats an unplanned claim-test edit as a finding; the Source sentence says the research measured human-written tests and this practice approximates them.
- **Affected surfaces and authority**: drafts/rule-draft.md Start 3; drafts/hooks-draft.md H5; drafts/framework-edits.md Edits 1 and 5; evidence/trace.md row Start 3. Authority: the approval at 91f4f01f1.
- **Sequence impact**: none.

### Host test lock

of: review 7 line 4

- **Source**: review.planning, solution-follows.
- **Assessment**: Verified that no practice names a host lock. Decision 1's approved practice list has none and decision 6 keeps the lock in this repository's guide; adding one changes approved meaning, and nothing this change delivers fails without it.
- **Disposition**: rejected for this change: a separate improvement to the standard. Noted as follow-up 2026-12-03-host-lock-practice for idea coding-and-testing-standards (unconfirmed; the owner is asked at the next stop).
- **Class and reach**: none.
- **Affected surfaces and authority**: none in this change.
- **Sequence impact**: none.

### Proof of the intent's measures

of: review 7 line 5

- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified: design measure (d) needs that a small project meets Start with no tooling and that dagster-etl maps onto Large; trace.md maps rule practices to sources, not dagster-etl practices to levels; no task produces either.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: a new task maps each practice of dagster-etl's testing rule to a rule practice and level, or names it left out with a reason, and checks each Start practice needs no new tooling, recorded in evidence; task 4.2 depends on it.
- **Affected surfaces and authority**: tasks.md. Authority: the approval at 91f4f01f1.
- **Sequence impact**: none.

### Live check of the review hooks

of: review 7 line 6

- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified: the hooks' only planned proof is presence of text. Same remedy as line 1.
- **Disposition**: accepted, realized by line 1's review-hook case.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: tasks.md task 3.1; design Execution direction. Authority: the owner's "Appprve".
- **Sequence impact**: none.

### Live-check sample material

of: review 7 line 7

- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified: task 3.1 names `evidence/live-check/` material no task supplies, so the executor would invent what the expected result depends on.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: draft the sample change and the sample plan (missing a claim test) in the change folder now, with each case's expected result.
- **Affected surfaces and authority**: change folder (`drafts/live-check/`); tasks.md task 3.1. Authority: the approval at 91f4f01f1.
- **Sequence impact**: none.

### A source for each practice

of: review 7 line 8

- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified: the spec delta requires each practice to name its source; only Start 3 does, and Kit source names a path that moves at archive. The earlier decision to leave sources out for size narrowed approved meaning.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: a short source tag on each practice (dagster-etl, research or both, from trace.md); Kit source names the archived change's `evidence/trace.md`; card weight re-measured and any raise shown to the owner with the text.
- **Affected surfaces and authority**: drafts/rule-draft.md; drafts/framework-edits.md Edits 1, 8 and 10 if affected; evidence/final-wording.md. Authority: the approval at 91f4f01f1; a card-weight raise remains the owner's.
- **Sequence impact**: none.

### Why the claim tests are medium

of: review 7 line 9

- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified: the Tests section sizes them medium without a reason; readiness reads the change through the OpenSpec CLI and git, so no in-process test reaches the refusal.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: tasks.md Tests section. Authority: the approval at 91f4f01f1.
- **Sequence impact**: none.

### The Execution direction quotes

of: review 7 line 10

- **Source**: review.planning, plan-faithful.
- **Assessment**: Accepted for the Execution direction, which must quote the owner's confirmation and new direction. Not a finding for entries 3 and 5, whose authority line record-header writes and whose optional Owner direction section means none.
- **Disposition**: narrowed: the Execution direction only.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: design.md Execution direction. Authority: the owner's "Appprve".
- **Sequence impact**: none.

### A research figure in the trace

of: review 7 line 11

- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified: research report 13 gives 4,882 PRs (532 Java, 4,350 Python), the 64.8% applying to the Python PRs; trace.md row Growing 3 misstates it. The frozen design sentence stays and is recorded as a limitation.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: evidence/trace.md row Growing 3. Authority: the approval at 91f4f01f1.
- **Sequence impact**: none.

### Live-check recovery terms

of: review 7 line 12

- **Source**: review.planning, envelope-and-sequence.
- **Assessment**: Verified: task 3.1 has no retry term. The extra edited files and the sequence wording are not findings, as the line states.
- **Disposition**: accepted for the recovery term.
- **Class and reach**: fidelity; plan; change.write. Realization: one rerun of a case after a harness failure that produced no output, inside the same $5 total, then stop and report.
- **Affected surfaces and authority**: tasks.md task 3.1. Authority: the owner's "Appprve" (cap and count).
- **Sequence impact**: none.

## Owner direction

"Fable shoukd be the reviewer ." then "Yes, we can do a live check and I wonder can we use the change decision point tests apparatus for that?" then "Appprve" (to: no Fable plan review, the second Fable wording pass on changed sentences, plain-session live check of two cases at Sonnet 5.5 medium within $5, a follow-up for decision-point-tests, and the paraphrase of the Fable direction as the owner's words). This session, 2026-12-03.

## Route

`correct plan` to change.write: every accepted line reaches the plan, and none changes protected meaning. Coverage bounded; the corrected plan returns to review.planning in context. No execution is live. No other open lines wait on this change. The host-lock follow-up is unconfirmed and is asked at the next owner stop.

## Limitations

The design's sentence "In a study of 4,882 agent pull requests in Python" stays as written in the frozen design.

---

# 9 · review · change.write / pending

entry: 9
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 8 and its ten lines; tasks, drafts, evidence/trace.md, design Execution direction at a49da8cc7; Fable second-pass notes
purpose: Apply the plan corrections routed by disposition entry 8 and check the plan again
authority: Approve . (origin entry 1); Appprve (disposition entry 8)
base: 74e243df3e691a4f4ba68abf461ceb096ee2de72
summary: ten routed lines applied; second wording pass taken; readiness ready; card weight within the proposed limits
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: held
acceptance-invalidated: none
of: review disposition 8; change › tasks; change › drafts

## Coverage and rigor

Bounded: the corrections are the ten lines of disposition entry 8; protected meaning is unchanged (proposal and design unchanged since 91f4f01f1 except the Execution direction, which this action writes). Focused, as at the first plan: the change edits agent-facing rules. Rechecked: every edited draft, the tasks that apply or prove them, the trace, and the card weight in a trial apply.
reviewed commit: a49da8cc7e9bee5f948c89e69a73234d8863525a (with this action's uncommitted edits)

## Isolation

None: a self-check of change.write.

## Lines

### review-plan-fidelity · the corrected plan against "A sound plan"

of: change › tasks; change › drafts

- **Step and product**: `review-plan-fidelity`; tasks.md, drafts (rule, hooks, framework-edits, live-check), evidence/trace.md, design Execution direction, after the corrections.
- **Reference**: proposal and design at 91f4f01f1; spec delta; the intent's done item 1; the list (a)–(e).
- **Result**: corrected. The second wording pass found that the correction had dropped "not yet proven in a hosted project" from Start 3, which the spec requires; restored. It also found H5's check sentence named only unit tests, leaving the new claim-test finding outside it; now "the tests the delivery adds or changes". One attempt each. Then: `apply-edits` applies all 16 edits in a trial apply, `check-framework.mjs` has no FAIL, card weight 486,265 designed and 662,990 in full (proposed limits 487,000 and 664,000), plan-readiness ready, `openspec validate --strict` valid.

### Incoming · owner feedback on the reviewer and the live check

of: review 7 line 1; disposition 8

- **Result**: applied. Execution direction: the owner's words (first paragraph, written by the start), the confirmed Fable wording, the second pass, no Fable plan review, the live-check bullet with follow-up `2026-12-03-testing-standard-live-cases`. Task 3.1 runs both cases.

### Incoming · independence of claim tests

of: review 7 line 3; disposition 8

- **Result**: applied. Start 3: "After its task, a claim test changes only through a plan correction"; the Source parenthesis names human-written tests and that claim tests approximate them; H5 lists an edited claim test as a finding; trace row Start 3 updated.

### Incoming · proof of the intent's measures

of: review 7 line 5; disposition 8

- **Result**: applied as new task 2.3 (`evidence/measures.md`: dagster-etl's rule mapped to levels; the seven Start practices checked for no new tooling); task 4.2 depends on it.

### Incoming · live check of the review hooks

of: review 7 line 6; disposition 8

- **Result**: applied: case b in task 3.1.

### Incoming · live-check sample material

of: review 7 line 7; disposition 8

- **Result**: applied: `drafts/live-check/` (README with each case's expected points; case a proposal and design; case b design and tasks), copied to `evidence/live-check/` by task 3.1.

### Incoming · a source for each practice

of: review 7 line 8; disposition 8

- **Result**: applied: a tag on each of the 16 practices besides Start 3, which keeps its Source parenthesis; one sentence in "Choosing a level" explains the tags; tags follow the trace's source and last columns; Kit source and Edit 8 name the archive. Card weight re-measured (above).

### Incoming · why the claim tests are medium

of: review 7 line 9; disposition 8

- **Result**: applied in the Tests section.

### Incoming · the Execution direction quotes

of: review 7 line 10; disposition 8

- **Result**: applied (see the owner-feedback line).

### Incoming · a research figure in the trace

of: review 7 line 11; disposition 8

- **Result**: applied: trace row Growing 3 now reads 64.8% of the 4,350 agent Python PRs, among 4,882 agent PRs.

### Incoming · live-check recovery terms

of: review 7 line 12; disposition 8

- **Result**: applied in task 3.1: one rerun after a harness failure with no output, within the same $5, then stop and report.

### meaning-still-holds · the approved meaning after the corrections

of: change › proposal and design at 91f4f01f1

- **Result**: pass at a49da8cc7, against the proposal and design: every correction realizes approved text (design Risks, spec delta, the owner's live-check direction); no practice, level, owner decision or block changed.

## Limitations

The live check's expected points are judged by reading, not scored. Fable's points 2, 3 and 6 were left with reasons in `evidence/final-wording.md`. The card weight was measured in a trial apply; task 2.1 measures it again.

---

# 10 · review · review.planning / pending

entry: 10
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: hold
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the chain at plan commit c4caa3333; disposition entry 8; self-check entry 9
purpose: Review the corrected plan in context before the owner approves the text
authority: Approve . (origin entry 1); Appprve (disposition entry 8)
base: 74e243df3e691a4f4ba68abf461ceb096ee2de72
summary: corrected plan passes at bounded coverage; held for the owner's approval of the exact rule and hook text
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: held
acceptance-invalidated: none
of: change ledger entries 8–9; change › tasks; change › drafts

## Coverage and rigor

Bounded, set by disposition entry 8: the correction applied its ten lines, and protected meaning is stable (proposal unchanged since 91f4f01f1; design changed only in its Execution direction, checked with `git diff 91f4f01f1 c4caa3333`). Focused, as at the first review: agent-facing rules change, but every change is reversible text and one readiness condition. Rechecked only what the correction touched: the rule and hook drafts, `framework-edits.md`, the trace rows, tasks 2.3, 3.1, 4.2 and the Tests section, the live-check material and the Execution direction; the card weight in a trial apply.
reviewed commit: c4caa3333d79f4ca8f01092c430baf5720ab51fb
baseline: c4caa3333d79f4ca8f01092c430baf5720ab51fb

## Isolation

In context, not isolated: a bounded correction round (rule review.isolation). This is the planner checking its own plan.

## Lines

### objective-sound · the objective

of: idea › intent v1

- **Result**: pass at c4caa3333, against the intent: unchanged by the correction; no new idea or active change overlaps the standard beyond the managed overlaps (decision-point-tests, kit-upgrade-and-release-bundle).

### research-settled · Start 3 and the trace

of: evidence/trace.md; drafts › rule-draft.md

- **Step and product**: `research-settled`; Start 3 and trace rows Start 3 and Growing 3 at c4caa3333.
- **Reference**: research reports 13 (table rows 2 and 3) and the agentic-frameworks report (item 4).
- **Result**: pass. Start 3 now states the research measured human-written tests, which claim tests approximate, and that the practice is not yet proven in a hosted project, as the spec requires. Growing 3's figure matches the research (64.8% of the 4,350 Python PRs among 4,882).

### solution-follows · the design

of: change › proposal and design at 91f4f01f1

- **Result**: pass at c4caa3333, against the approved proposal and design: only the Execution direction changed, as change.write may; the host-lock gap stays out, as follow-up `2026-12-03-host-lock-practice`.

### done-items-reached · proofs of done item 1

of: change › tasks at c4caa3333

- **Step and product**: `done-items-reached`; tasks 2.3, 3.1 and 4.2.
- **Reference**: the intent's done item 1 and the design's measures.
- **Result**: pass. Task 2.3 produces both measures (dagster-etl mapped to levels; Start without new tooling) as planned proof with a stated failure handling. Task 3.1's two cases have their expected points drafted in `drafts/live-check/README.md`; case a covers the planner hook and Start, case b the plan-faithful hook. The delivery hook (H5) has no live case, as the owner's two-case direction set; its claim rests on the text and the delivery review.

### plan-faithful · tasks, drafts and the Execution direction

of: change › tasks; change › drafts; change › design (Execution direction)

- **Step and product**: `plan-faithful`; the corrected tasks and drafts at c4caa3333.
- **Reference**: the spec delta, the design, disposition entry 8.
- **Result**: pass. Each of the 16 practices besides Start 3 carries a source tag matching `evidence/trace.md`. The `framework-edits.md` Edits 1, 5 and 8 are regenerated from the drafts and apply in a trial (16 edits, `check-framework.mjs` no FAIL). The Execution direction quotes entry 8's words apart from the realisation. The claim tests' medium size is explained. No large test. Task 2.3 reads dagster-etl read-only and quotes no more than section names.

### envelope-and-sequence · the live check and the item

of: change › design (Effect envelope); change › tasks (3.1)

- **Step and product**: `envelope-and-sequence`; task 3.1's runs and recovery.
- **Reference**: the Effect envelope ("One live check run (Sonnet 5.5, $5 cap), only on the owner's yes"); the owner's words in entry 8.
- **Result**: pass. Two sessions within the same $5, which the owner approved in entry 8; one rerun only after a harness failure with no output, inside the cap. The change still fits sequence item 1; nothing learned changes the sequence.

### execute-now-or-hold · execution

of: change › design (Execution direction)

- **Result**: pass: hold. The approved Execution direction says the owner approves the exact text of the rule and the hooks after the plan review and before execution starts, and that execution does not start by itself. The owner's approval of that text starts it (re-entering this action, which records the words).

## Limitations

Rechecked at bounded coverage only. The two follow-up drafts this change wrote (`2026-12-03-host-lock-practice`, unconfirmed; `2026-12-03-testing-standard-live-cases`, open) were not committed by the routes of entries 8 and 9 and remain in the worktree's ignored `follow-ups/`; the owner is told.

---

# 11 · review · review.planning / pending

entry: 11
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: owner feedback at the held stop of entry 10
purpose: Record the owner's feedback on the rule text for disposition
authority: none needed
base: 74e243df3e691a4f4ba68abf461ceb096ee2de72
summary: owner feedback: the rule states policy only, aligned with other shared rules, with mechanics in cards, commands and records
subject: proposal and design | specs and tasks
coverage: bounded
rigor: Focused
result: open
execution-approved: held
acceptance-invalidated: none
of: change › drafts at c4caa3333; change › proposal and design at 91f4f01f1

## Coverage and rigor

Bounded: the owner's feedback on the rule and hook text presented at the held stop (entry 10, plan commit c4caa3333). No review steps were rerun; this entry records the feedback.
reviewed commit: c4caa3333d79f4ca8f01092c430baf5720ab51fb
baseline: c4caa3333d79f4ca8f01092c430baf5720ab51fb

## Isolation

In context: owner feedback, recorded by the planner session.

Owner, at the held stop: "Um is it about a large test or is it about a long test that I need to approve? Why does the policy need to describe what the code is doing? Specifically, the kit blocks in two places only. I don't think that's necessary. Also, we don't need to accept. Explain how the record is structured. The plan names it with the line allowed large test. None of that belongs in prose. The prose rules should not contain anything that can be in a command or be in records. Can that principle also, as a follow-up, be added somewhere in the kit so that agents stop, they don't repeat what they've put in commands or in record keeping in the rules. The rule itself, it shouldn't, the policy shouldn't talk about how it's implemented. That belongs in the action cards and in the under and the shared rules and the commands and the records that that implement it. I'm really confused. What is the draft that I'm reviewing? Is this actually going to be in kit code? It shouldn't reference DAGS or ETL or research. It should just describe the policy. Can you look at the other? If this is supposed to be a shared rule, can you look at the other shared rules and align with how those are written, please? And I honestly think most of this can be written in the record, like the definition of the sizes, or I don't know, there needs to be a consideration of what belongs. In the record, what belongs in the shared rule? What belongs in mechanical commands."

## Lines

### incoming · the rule states policy only

of: change › drafts › rule-draft.md at c4caa3333; change › proposal and design at 91f4f01f1

- **Step and product**: owner feedback at the held stop (Isolation section, owner's words).
- **Reference**: other shared rules in `.openspec-kit/framework.md` (for example `verification.proportionate-tests`): a Summary, then short bold-titled paragraphs of policy, then Kit source; no source tags in the Statement.
- **Result**: open (owner feedback). Requested: (1) the rule states the policy only, aligned with how the other shared rules are written; (2) it names no implementation: not where the kit blocks, not the `Allowed large test:` line or any record's structure; those live in the cards, commands and records that implement it; (3) no references to dagster-etl or research in the rule text (provenance stays in Kit source and the change's trace); (4) decide, per item, what belongs in the shared rule, what in a record or template (for example the size definitions and the project's numbers in its testing guide), and what in a command; (5) clarify which owner decision is meant: a large test (by what it touches) or a long test (by time). Affected surface: the rule's design and the proposal's description of it, `drafts/rule-draft.md`, `drafts/hooks-draft.md`, `drafts/testing-guide-draft.md`, `drafts/framework-edits.md`, the spec delta, `evidence/final-wording.md`, card weight.

### incoming · principle for the kit (follow-up)

of: none (another target)

- **Result**: not this change's: the owner's general principle that rule prose does not repeat what commands or records hold is follow-up `2026-12-03-rules-state-policy-not-mechanics`, open, for idea action-framework.

---

# 12 · review disposition · review.dispose / pending

entry: 12
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: revise meaning
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: change ledger entry 11 (owner feedback); design.md, spec delta, drafts at da163df38
purpose: Dispose of the owner's feedback on the rule text
authority: the Owner direction section of this entry
base: 74e243df3e691a4f4ba68abf461ceb096ee2de72
summary: owner feedback accepted: the rule states policy only, other content moves to records, cards and commands; reach meaning, substance, bounded
of: review 11 line 1
coverage: bounded
reach: meaning
round: 1

## Lines

### the rule states policy only

of: review 11 line 1

- **Source**: owner feedback at the held stop (entry 11, owner's words in its Isolation section).
- **Assessment**: The owner asks that the rule state policy only, in the form of the other shared rules, with no implementation (where the kit blocks, the `Allowed large test:` line, record structure), no source references, and a deliberate split of each item between the shared rule, a record or template, and a command. Verified: other shared rules (for example `verification.proportionate-tests`) are a Summary and short bold-titled paragraphs, with provenance only in Kit source, which cards and `osgk rule` do not print; the draft uses numbered practice lists with source tags in the Statement and a Policy paragraph that describes kit enforcement. The approved design requires what the owner now rejects: decision 1 ("the one home for the standard"; "Each practice names its source"; the Policy part naming the `Allowed large test:` line), decision 4 (enforcement listed in the rule) and the spec delta ("Each practice SHALL name its source"; the policy part's contents). The practices, the three levels, their entry criteria and reasons, the owner's decisions and the readiness check are not questioned. The response changes: the rule's architecture (rule for policy and judgment; the Tests section's format, the size and time-class definitions and the project's numbers in the records and templates that hold them; enforcement in cards and commands), the spec delta, the hooks and guide drafts, the final wording, the trace, card weight, and the live-check material that quotes the rule. On (5): the owner decision is a large test (by what it touches: network, real services); a long test (by time) needs no owner decision, only the slow lane.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose, which presents the restructured meaning and asks.
- **Affected surfaces and authority**: design.md decisions 1, 4, 5, 6 and 7; proposal.md where it describes the rule; spec delta `specs/test-suite-contract/spec.md`; `drafts/rule-draft.md`, `drafts/hooks-draft.md`, `drafts/testing-guide-draft.md`, `drafts/framework-edits.md`, `drafts/live-check/`; `evidence/final-wording.md`, `evidence/trace.md`; tasks.md (2.1 to 3.1); card weight. Authority: the owner's approval at change.propose; the earlier "Approve ." no longer covers decisions 1 and 4 as written.
- **Sequence impact**: none: the item's result (a testing standard with three levels, owner decisions and planning and review checks) stays; only where its parts live changes.

## Owner direction

Entry 11, owner at the held stop: "The prose rules should not contain anything that can be in a command or be in records." "The rule itself, it shouldn't, the policy shouldn't talk about how it's implemented. That belongs in the action cards and in the under and the shared rules and the commands and the records that that implement it." "It shouldn't reference DAGS or ETL or research. It should just describe the policy." "can you look at the other shared rules and align with how those are written, please?"

## Route

revise meaning → change.propose: the line changes settled design decisions and spec requirements, which are protected meaning. Coverage bounded: the outcome, practices, levels and owner decisions stay; their homes and wording change, so the correction does not replace the result or its framing. No live execution (held, 0 of 8 tasks). No other open lines wait. The owner's general principle is follow-up `2026-12-03-rules-state-policy-not-mechanics`, for idea action-framework.

## Limitations

Which existing kit templates can hold the size definitions and the Tests section's format was not yet checked; change.propose settles it from the kit's records and cards.

---

# 13 · review · change.write / pending

entry: 13
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: change.write re-entry after the meaning revision of entry 12; Fable review of the change (evidence/fable-review.md)
purpose: Self-check the written plan against the list A sound plan, and judge whether the approved meaning still holds
authority: the owner's approval of the meaning and the placement (design.md, Execution direction)
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: plan written: fidelity self-check corrected five local findings; the approved meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › specs and tasks, drafts and evidence (uncommitted, on 06ede43d0); change › proposal and design at 06ede43d0

## Coverage and rigor

New: the plan was rewritten after the meaning revision, so the whole of it was read again: specs, tasks, the drafts (rule, cards C1 to C9, plan and testing-guide templates, this repository's guide, trace, card weight), the evidence, and the generated `drafts/framework-edits.md` (42 edits), against the proposal and design at 06ede43d0 and the idea's intent. A trial apply of every edit on a scratch checkout of the change's tip: `trace.mjs check` 0 problems, `check-framework.mjs` no FAIL line, `render.mjs --sizes` within the limits of `drafts/weight-draft.md`. `openspec validate testing-standard --strict`: valid. `osgk plan-readiness testing-standard`: ready.

## Isolation

In context: the planner's self-check. The Fable review of the change (design.md, Execution direction) was read-only advice; the planner decided each point (`evidence/fable-review.md`). The independent review of the whole chain is review.planning's.

## Lines

### review-plan-fidelity · corrected

- **Step and product**: `review-plan-fidelity`, the plan against "A sound plan" (a) to (e).
- **Result**: corrected. Five local findings, each corrected here:
  1. (a) `design.md` carried an uncommitted added paragraph after the approval commit; the design is frozen here. Reverted; the owner's words it quoted are in ledger entry 12.
  2. (a) The disposition of the Fable review's point on "limits only go down" had dropped it from the level Growing, which design decisions 1 and 9 place there. Restored in the rule draft.
  3. (a) The disposition of the Fable review's point on stale spec requirements had moved this repository's slow-lane record rules out of its guide and modified their requirement; design decision 6 keeps them there. The guide text and the accepted requirement are restored; the template's slow-lane record is asked only of a project with large tests, as that requirement says.
  4. (b) `tasks.md` stated no specification result. Added before task 1: ten added requirements, three modified, every other accepted requirement unchanged, no scenario removed.
  5. (b) Task 3.1 asked for an owner's yes to be recorded in design.md before execution; the yes is already in its Execution direction (change ledger entry 8). Reworded to point to it.
- (c) Done item 1 is named by tasks 2.2 and 4.2 (`Owner observes:`); readiness check (4) passes.
- (d) Eight tasks, ordered, each with a proof; claim tests (1.1) before the code they guard (1.2).
- (e) The drafts are complete: every new sentence has a trace row, and the card-weight draft is generated from the measured sizes.

### meaning-still-holds · yes

- **Step and product**: `meaning-still-holds`.
- **Result**: yes. The plan writes the approved meaning: the merged rule, the placement of decision 9, the cards of decision 5 (with the testing-guide drafting line on `plan-documentation`, where change.write's documents are drafted), the templates of decision 6, and the card-weight raises the design allows when measured. Where the owner is asked a decision the plan's Tests section names that the approved design does not hold: through the meaning check, as `write-plan` already says of anything the approved meaning does not hold; review.planning asks the owner nothing (Fable review point O1). The six card-weight raises are the design's own allowance ("no limit is raised, except card weight if measured as needed"), shown to the owner with the exact text before execution.

## Limitations

The trial apply ran on a scratch checkout, not the worktree; task 2.1 applies the edits for real and reruns the checks. The live check (task 3.1) has not run. Card-weight figures change with any later wording change and are regenerated then.

---

# 14 · review · review.planning / pending

entry: 14
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the chain at plan commit d0db28d53
purpose: Review the corrected plan after the meaning revision of entry 12, at the coverage that entry set
authority: none needed
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: corrected plan sound except one open line: task 3.1 rests the live check on a design-time yes, where the envelope needs the owner's yes at that time
subject: proposal and design | specs and tasks
coverage: bounded
rigor: Focused
result: open
execution-approved: held
of: change › specs and tasks, drafts at d0db28d53; change › proposal and design at 06ede43d0; entries 12, 13

## Coverage and rigor

Bounded, as review disposition entry 12 set it: the correction revised the meaning (the rule states policy only; content placed by decision 9) and the plan was rewritten on it. The objective, the research and the sequence item are unchanged since the isolated review of entry 7 and the in-context review of entry 10, so those checks are not repeated; the proposal and design (approved again at 06ede43d0), the specs, the tasks and the drafts are rechecked whole. Focused: the change edits agent-facing rules and cards on five actions and adds one readiness condition, all reversible kit text with mechanical proof (trace check, framework check, readiness claim tests) and a planned live check.
reviewed commit: d0db28d53fd5e8b4bf9f5360c38ce6fe097965d6
baseline: d0db28d53fd5e8b4bf9f5360c38ce6fe097965d6

## Isolation

In context. The isolated plan review was given at the first plan review (entry 7); this is a correction round, reviewed in context by the presiding planner (`review.isolation`, "By rigor, once each"). The planner wrote this plan, so every line below is the planner checking its own plan.

## Lines

### objective-sound · pass

of: idea › intent v1 at dd3882a9d

- **Result**: pass at d0db28d53, against the intent; unchanged since entry 10. No proposed idea (`osgk follow-up list --new-idea`) aligns with a testing standard.

### research-settled · pass

of: idea › research at dd3882a9d

- **Result**: pass at d0db28d53, against the research reports; unchanged since entry 10. The Fable review is advice the planner disposed (`evidence/fable-review.md`), not research the plan rests on.

### solution-follows · pass

of: change › proposal and design at 06ede43d0

- **Result**: pass at d0db28d53, against the intent and the owner's approval of the meaning and the placement (entry 12 and design.md, Execution direction). The proposal and design are unchanged since the approval commit (chain reader: changed since approval, false).

### done-items-reached · pass

of: change › tasks at d0db28d53

- **Result**: pass at d0db28d53, against the intent's done items: done item 1 is named by task 2.2's proof and task 4.2's `Owner observes:`; the agent-facing change has its live check (task 3.1) and mechanical proof (tasks 1.1, 2.1, 2.2); readiness trailer ready.

### plan-faithful · open

of: change › specs, tasks and drafts at d0db28d53; change › design at 06ede43d0

- **Step and product**: `plan-faithful`, (a) to (k), at d0db28d53.
- **Reference**: design.md at 06ede43d0, its Effect envelope and Execution direction; entries 8 and 12.
- **Result**: open. (a) to (i) and (k) hold: the specs carry the design's specification impact (one delta, for `test-suite-contract`); the card line C9 on `plan-documentation` and the line that a flaky claim test blocks its task realize decisions 5, 6 and 9 within the meaning; the edit to `docs/documentation-map.md` is the one navigation row that names the replaced section, a consistency edit the approval reaches; the plan names no large test. (j) holds: the owner's words of entries 8 and 12 and the placement approval are quoted in the Execution direction; the Owner direction of entry 12 concerns the rule's content, which decision 9 carries, not execution. The finding: task 3.1 says "The owner's yes to two plain sessions … is in design.md's Execution direction (change ledger entry 8)", but the Effect envelope allows "One live check run (Sonnet 5.5, $5 cap), only on the owner's yes at that time". Entry 8's yes is from the design stage, not the time of the run. Confidence: high (the two texts conflict). Smallest remedy: task 3.1 says the live check runs only on the owner's yes given at the approval of the exact text before execution, recorded in the review.planning entry that passes the plan, and that without it the task stops by the blocked route. Affected surface: `tasks.md`, task 3.1 only.

### envelope-and-sequence · pass

of: change › design (Effect envelope) at 06ede43d0; idea › sequence at dd3882a9d

- **Result**: pass at d0db28d53, against the envelope and sequence item 1, apart from the live-check consent in task 3.1, which is the open line of `plan-faithful`. No other host, publication or other repository is touched; the six card-weight raises are the design's measured allowance.

### execute-now-or-hold · not reached

of: none

- **Result**: not reached: a line is open.

## Limitations

The follow-up drafts `2026-12-03-host-lock-practice` and `2026-12-03-testing-standard-live-cases` are open, with the owner's words, and still uncommitted in the change's worktree; the plan written route did not commit them.

---

# 15 · review disposition · review.dispose / pending

entry: 15
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: correct plan
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 14, line plan-faithful; design.md Effect envelope and Execution direction at 06ede43d0; tasks.md at 38f6296b3
purpose: Dispose of the open line on the live check's consent in task 3.1
authority: the Owner direction section of this entry
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: line accepted: task 3.1 waits for the owner's yes at the time, given with the exact text; reach plan, fidelity, bounded
of: review 14 line 5
coverage: bounded
reach: plan
round: 1

## Lines

### review 14 · plan-faithful · the live check's consent

of: review 14 line 5

- **Source**: review.planning, step `plan-faithful` (entry 14), the planner checking its own plan.
- **Assessment**: verified. design.md's Effect envelope (approved at 06ede43d0) says "One live check run (Sonnet 5.5, $5 cap), only on the owner's yes at that time"; task 3.1 at 38f6296b3 says the yes "is in design.md's Execution direction (change ledger entry 8)". Entry 8's words approved the live check as part of the plan's shape at the design stage; they are not the yes at the time of the run. The executor cannot ask the owner (`sessions.owner-questions`), so the yes must be asked by the planner before execution and recorded where the executor reads it: the review.planning entry that passes the plan, whose approval the executor reads as a direction for a later point (preamble `record-header`). Nothing else changes: the cases, the model, the cap and the proof stay.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; to `change.write`. Realization accepted: task 3.1 says the live check runs only on the owner's yes to two plain sessions on `claude-bridge/claude-sonnet-5-5` (medium) within $5 in total, asked with the approval of the exact text before execution and recorded in the review.planning entry that passes the plan; without it the task stops by the blocked route.
- **Affected surfaces and authority**: `openspec/changes/testing-standard/tasks.md`, task 3.1 only. Authority: the approved meaning at 06ede43d0 (its Effect envelope), which the correction restores.
- **Sequence impact**: none.

## Route

correct plan, to `change.write`: the line changes only the plan's wording of task 3.1, within the approved meaning. Coverage bounded. No execution is live. No other open lines.

---

# 16 · review · change.write / pending

entry: 16
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 15; tasks.md, design.md, specs and drafts at 4aec34795
purpose: Apply the accepted correction to task 3.1 and recheck the plan
authority: none needed: the approved meaning at 06ede43d0, which the correction restores
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: task 3.1 now waits for the owner's yes given with the exact text; plan coherent, readiness ready
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: held
acceptance-invalidated: none
of: entry 15; change › tasks

## Coverage and rigor
Bounded: one accepted fidelity line (entry 15) changes one sentence of task 3.1. Focused, because the sentence decides whether an executor may spend model budget, and the rest of the plan is unchanged since entry 13 and the review in entry 14.
reviewed commit: 4aec34795 plus the uncommitted task 3.1 edit this route commits

## Isolation
none: a self-check.

## Lines

### incoming · review 14 · plan-faithful · the live check's consent
of: entry 14 line plan-faithful; entry 15
- **Step and product**: incoming item, tasks.md task 3.1.
- **Reference**: entry 15's accepted realization; design.md Effect envelope ("only on the owner's yes at that time") and Execution direction line 184.
- **Result**: corrected, applied in 1 attempt. The sentence that rested the yes on entry 8 now says the task runs only on the owner's yes, asked with the approval of the exact text before execution and recorded in the review.planning entry that passes the plan; without it the task stops by the blocked route. No other surface named entry 8 as the consent.

### incoming · the ten lines of disposition 8
of: entry 8; entry 13
- **Result**: pass at 4aec34795: applied in entry 13 and unchanged since; confirmed, not reapplied.

### plan-documentation · the drafts
of: change › drafts
- **Result**: pass at 4aec34795, against design.md: the correction touches no draft.

### write-plan · the specs and tasks
of: change › tasks; change › specs
- **Result**: pass at 4aec34795 plus the edit, against design.md and proposal.md at 06ede43d0: `openspec validate --strict` valid; `plan-readiness` ready, 1 delta file rehearsed; no Proof item removed.

### review-plan-fidelity · a sound plan
of: change › tasks
- **Result**: pass: items (a) to (e) hold; task 3.1 now matches the Effect envelope.

### meaning-still-holds · the approved meaning
of: change › proposal and design
- **Result**: pass: yes; the correction restores the approved meaning and changes none.

---

# 17 · review · review.planning / pending

entry: 17
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: hold
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the chain at plan commit e2a7e62ff; entries 14 to 16
purpose: Recheck the plan after the task 3.1 correction, and decide execute now or hold
authority: none needed
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: corrected plan passes at bounded coverage; held for the owner's approval of the exact text and the live check's yes
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: held
acceptance-invalidated: none
of: entries 14–16; change › tasks

## Coverage and rigor
Bounded (set by disposition entry 15): between the reviewed plan of entry 14 and e2a7e62ff only task 3.1's consent sentence changed (`git diff 4aec34795 e2a7e62ff`: tasks.md one line, ledger entry 16). Only the checks that sentence touches are repeated: plan-faithful (c) and (j), done-items-reached for done item 1's live proof, and envelope-and-sequence. Every other line of entry 14 stands. Focused: the sentence governs model spend by an executor that cannot ask the owner.
reviewed commit: e2a7e62ffb561733daa1585c6d84448c84a9a9b5
baseline: e2a7e62ffb561733daa1585c6d84448c84a9a9b5

## Isolation
In context, by the planner: a correction round (`review.isolation`); the isolated review was entry 7's. The checks below are the planner checking its own plan.

## Lines

### incoming · review 14 · plan-faithful · the live check's consent
of: entry 14 line plan-faithful; entry 15; entry 16
- **Result**: pass at e2a7e62ff, against the Effect envelope: applied in entry 16. Task 3.1 now runs only on the owner's yes asked with the exact text before execution and recorded in the review.planning entry that passes the plan, and stops by the blocked route without it.

### read-plan · coverage and rigor
of: entries 14–16
- **Result**: pass at e2a7e62ff: readiness trailer `ready; openspec 1.14.1; 1 delta files rehearsed`; coverage bounded, rigor Focused.

### objective-sound · the objective
of: idea › intent v1
- **Result**: pass: unchanged since entry 14; the correction touches no objective.

### research-settled · the research
of: research reports 1–16
- **Result**: pass: unchanged since entry 14.

### solution-follows · proposal and design
of: change › proposal; change › design
- **Result**: pass: proposal and design unchanged since 06ede43d0 (run block); task 3.1 now agrees with design.md's Execution direction line 184 and Effect envelope.

### done-items-reached · done item 1
of: change › tasks
- **Result**: pass at e2a7e62ff: done item 1 keeps its proofs (tasks 2.2, 2.3, 3.1, 4.1) and the owner's observation (task 4.2); task 3.1's Proof line is unchanged.

### plan-faithful · the specs and tasks
of: change › tasks; change › specs; change › drafts
- **Result**: pass at e2a7e62ff: (a) to (k) hold as in entry 14, and (c) and (j) now hold for task 3.1: the consent is decision-bearing on the task and matches the Effect envelope and the Execution direction, with no binding words added.

### envelope-and-sequence · the effects
of: change › design; change › tasks
- **Result**: pass: the live check stays inside the envelope (two Sonnet 5.5 medium sessions, $5 total, one rerun after a harness failure with no output), now gated on the yes at that time; item 1 of the sequence unchanged.

### execute-now-or-hold · hold
of: change › design
- **Result**: pass: hold. design.md's Execution direction records that "the owner approves the exact text of the rule, the template sections and the card lines after the plan review and before execution starts. Execution does not start by itself." That approval is a recorded dependency not yet met. The owner's yes to the live check is asked at the same time. When the owner approves, review.planning is entered again to record their words; the checks here stand while the plan is unchanged.

---

# 18 · review · review.planning / pending

entry: 18
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: owner feedback at the held stop of entry 17
purpose: Record the owner's feedback on claim tests and unit tests, and their approval of option C, for disposition
authority: none needed
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: owner feedback: one kind of test; the plan names the tests that prove it works; the executor tests each new behaviour no planned or existing test checks (option C, approved)
subject: proposal and design | specs and tasks
coverage: bounded
rigor: Focused
result: open
execution-approved: held
acceptance-invalidated: none
of: change › drafts at e2a7e62ff; change › proposal and design at 06ede43d0

## Coverage and rigor
Bounded: the owner's feedback on the wording presented at the held stop (entry 17, plan commit e2a7e62ff). No review steps were rerun; this entry records the feedback.
reviewed commit: e2a7e62ffb561733daa1585c6d84448c84a9a9b5
baseline: e2a7e62ffb561733daa1585c6d84448c84a9a9b5

## Isolation
In context: owner feedback, recorded by the planner session.

Owner, after the walk-through of the wording: "What's a claim test versus a unit test? I've never heard the difference." Then: "But can a unit test serve as a claim test, or are they always different? And do claim tests run in the normal suite? Or are they just run to prove that a given change is delivered successfully? In the previous version, one of the kit we had. Had automated evidence, which seems to have disappeared. I think that was maybe doing that." Then: "I think there just needs to be a little bit more. I don't want to introduce two categories of tests. I think you should just say the plan should identify tests that are required to prove that it works. The protected these are part of the protected meaning and they need to be written before the code. And then any piece of code that isn't covered directly by one of the One of the other tests gets another unit gets a unit test so that every code is covered. Is that not the principle here? And that the executor can. Like the executor can create tests that cover the code that it's writing, but it doesn't have to do that if the planner already specified a test that covers that code, if that makes sense. But you're going to need to help the Asian operationalize that distinction. That's subtle." Then: "Is this approach of forcing every code to be covered by a test thst fails if it breaks going to be overkill or is it best practice . Should we do a minimum sufficiency pass ?" Then: "So with C, would the executor ever add its own test? Or would it just do the ones that are in the plan?" Then: "Ok just clarify when the executor adds tests bs the plan . I approve c"

Option C, as presented to the owner before their approval: keep one kind of test. The plan names the tests that prove the change works, written before the code and protected as part of the approved plan. The executor adds a test for each behaviour the change adds that no planned or existing test checks (anything a caller could notice, error paths included), where "checks" means the test asserts it, not merely runs it; code with no behaviour of its own (wiring, plain data, logging, generated code) needs no test of its own. The executor records only the exceptions (new behaviour left untested, with the reason); no full mapping; breaking the code to check a test is optional when unsure. Delivery review asks whether any new behaviour is untested, helped from Growing by the changed-lines report. No whole-project coverage target. Rejected alternatives presented: A, the draft as it stands (leaves agent under-testing open); B, every piece of code covered by a failing-if-broken test with a per-task mapping (costly, conflicts with "Tests earn their cost" and "Cheap checks stay light").

## Lines

### incoming · one kind of test, and when the executor adds tests
of: change › proposal and design at 06ede43d0; change › drafts at e2a7e62ff
- **Step and product**: owner feedback at the held stop (Isolation section, owner's words).
- **Reference**: design.md decision 1 (Start judgment: "the plan owns the tests that guard the design's claims … while the executor writes unit tests with the code"), the decision's "Who writes a test", "What can be known in advance" and "Coverage" bullets (coverage a Growing signal only), the placement table rows for claim tests, and the proposal's description of the rule and cards.
- **Result**: open (owner feedback, with the owner's approval of option C). Requested: (1) no two named categories of test: drop "claim test" and "unit test" as kinds; (2) the plan names the tests required to prove the change works; they are part of the approved plan's protected meaning, written before the code, and changed only by a plan correction; (3) the executor adds a test for each behaviour its code adds that no planned or existing test checks, and adds none where one already does; "checks" means the test would fail if that behaviour broke; code with no behaviour of its own needs no test of its own; the executor records only the new behaviour it leaves untested, with the reason; the delivery review checks for untested new behaviour, helped from Growing by the changed-lines report; (4) the wording makes plain to an agent when the executor adds a test and when the plan's test already covers the code ("clarify when the executor adds tests vs the plan"). No whole-project coverage target is added. Affected surface: design.md decision 1 and its Coverage and Who-writes bullets, the placement table, the proposal's rule and card descriptions; then `drafts/rule-draft.md`, `drafts/templates-draft.md`, `drafts/cards-draft.md` (C3, C4, C5, C7), the spec delta, the live-check cases, the trace, `drafts/framework-edits.md` and card weight.

---

# 19 · review disposition · review.dispose / pending

entry: 19
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: revise meaning
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 18 (owner feedback); design.md and proposal.md at 06ede43d0; drafts at e2a7e62ff; research report on coverage and agent tests
purpose: Dispose of the owner's feedback on the kinds of test and the executor's tests
authority: the Owner direction section of this entry
base: dd3882a9d96cebea3f7dfdf6d74f0e810050d4b3
summary: owner feedback accepted: one kind of test, plan names the proving tests, executor tests each new behaviour none checks (option C); reach meaning, substance, bounded
of: review 18 line 1
coverage: bounded
reach: meaning
round: 1

## Lines

### review 18 · one kind of test, and when the executor adds tests
of: review 18 line 1

- **Source**: owner feedback at the held stop (entry 18, Isolation section), with the owner's approval of option C as presented.
- **Assessment**: verified against the approved meaning. design.md decision 1 names two kinds ("the plan owns the tests that guard the design's claims … while the executor writes unit tests with the code"), its "Coverage" bullet keeps changed-line coverage a signal from Growing only, and the placement table and the proposal describe "claim tests" in the rule and the cards. The feedback keeps what the research supports (tests the patch author does not own: TDFlow 94.3% against 69.8%; the plan names them before the code, changed only by a plan correction) and adds a per-change duty the design lacks: the executor tests each new behaviour that no planned or existing test checks, with "checks" meaning the test would fail if the behaviour broke, and records only what it leaves untested. The research supports a per-change signal (Ivanković et al. 2019; 64.8% of agent Python pull requests change lines no test runs; error handling most under-tested) and is against a whole-project target, which stays left out. The rejected alternatives (A, the draft; B, every piece of code covered with a per-task mapping) were presented with the cost of each. Affected: the rule's Start judgment and its "Claim tests and unit tests" paragraph; the plan template's first Tests item; the executor and review card lines (C3, C4, C5, C7); the spec delta's scenarios that name claim tests; the live-check cases and their expected points; the trace; card weight. Unchanged: the levels, the owner's five decisions, large tests, the "Left out" list, the readiness check on the Tests section, the live check's budget.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; to `change.propose`. Realization accepted: option C as presented (entry 18), with wording that tells an agent when the executor adds a test and when a planned test already covers the code.
- **Affected surfaces and authority**: `design.md` (decision 1's Start judgment, its "Who writes a test", "What can be known in advance" and "Coverage" bullets, the placement table rows naming claim tests, the Risks lines on unit tests), `proposal.md` (the rule's, the template's and the cards' descriptions); then, through `change.write`, `drafts/rule-draft.md`, `drafts/templates-draft.md`, `drafts/cards-draft.md`, `drafts/framework-edits.md`, `specs/test-suite-contract/spec.md`, `drafts/live-check/`, the trace and weight drafts, `tasks.md`. Authority: the owner's approval of option C, "Ok just clarify when the executor adds tests bs the plan . I approve c", which change.propose checks covers the complete corrected meaning before it writes.
- **Sequence impact**: none: the change stays sequence item 1 (testing standard); the code-design and refactoring items are untouched.

## Route

revise meaning, to `change.propose`: the line changes the design's approved decision on who writes which tests and adds a per-change testing duty, which is protected meaning. Coverage bounded: the result and its framing (a testing standard at three levels) stand. No execution is live. No other open lines. The owner has approved option C as presented; change.propose writes the corrected proposal and design to that approval and shows the owner the before and after.

---

# 20 · review · change.propose / pending

entry: 20
kind: review
record: change-ledger
change: testing-standard
action: change.propose
route: meaning written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 19; proposal.md and design.md at b32423d00
purpose: Apply the owner's option C to the proposal and design
authority: the owner's approval of option C in entry 18, accepted in entry 19
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: one kind of test; the plan's tests prove the change; the executor tests each new behaviour no test would catch, or lists it; validate strict passes
subject: proposal and design
coverage: bounded
rigor: Focused
result: corrected
of: entry 19; change › proposal and design

## Coverage and rigor
Bounded: one accepted meaning line (entry 19), covering who writes which tests. Focused, because it changes a decision the rule, the template, four cards, the spec delta and the live check rest on; the rest of the meaning is unchanged since 06ede43d0.

## Isolation
none: a self-check.

## Lines

### incoming · review 18 · one kind of test, and when the executor adds tests
of: entry 18 line 1; entry 19
- **Step and product**: incoming item; proposal.md and design.md.
- **Reference**: entry 18 (the owner's words and option C as presented); entry 19's accepted realization.
- **Result**: corrected, applied in 1 attempt. design.md: decision 1's Start judgment states one kind of test written at two moments; the "Left out" list adds "a test or a mapping for every line"; decision 2's "Who writes a test" and "What can be known in advance" drop the two kinds; a new bullet "When the executor adds a test" gives the one question ("if I broke this, would a test fail?"), what counts as behaviour, what needs no test, and the exceptions list, with options A and B rejected and why; "Coverage" ties the changed-line signal to that duty; decision 5's executor and delivery-review lines and the placement table rows follow; the Tests heading reads "Tests that prove it works"; two Risks lines rewritten and one added (over- or under-testing); Owner answers and Self-check gain the correction. proposal.md: the rule, template and card descriptions and the spec-delta summary follow. `openspec validate testing-standard --strict`: valid. Left for change.write: where the exceptions list is written, by the placement test.

### meaning-still-holds · the rest of the approved meaning
of: change › proposal and design
- **Result**: pass: the levels, the owner's decisions, large and long tests, the "Left out" list (no whole-project coverage target), the effect envelope and the live check's budget are unchanged.

## Limitations
none.

---

# 21 · review · change.write / pending

entry: 21
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 19 and review entry 20; proposal and design at bc55d3f7e; tasks, specs and drafts at e2a7e62ff
purpose: Carry option C (one kind of test; the executor tests new behaviour no test checks) into the drafts, specs and tasks
authority: none needed: the meaning approved at bc55d3f7e
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: option C carried into the rule, template, cards C3 C4 C5 C7, spec delta, live check, trace and tasks; 42 edits apply; six card-weight raises remeasured; readiness ready
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: held
acceptance-invalidated: none
of: entries 19, 20; change › tasks; change › specs; change › drafts

## Coverage and rigor
Bounded: one meaning correction (entries 18 to 20) on who writes which tests, carried into every surface that named "claim tests" or "unit tests". Focused, because the changed wording is what executors and reviewers act on; the rest of the plan is unchanged since entry 16 and the review in entry 17.
reviewed commit: bc55d3f7e plus the uncommitted edits this route commits

## Isolation
none: a self-check.

## Lines

### incoming · the proposal and design newer than the tasks
of: entry 20; change › proposal and design at bc55d3f7e
- **Step and product**: incoming item; drafts, specs and tasks.
- **Reference**: design.md decisions 1, 2 and 5, the placement table, the Tests section and Risks at bc55d3f7e.
- **Result**: corrected, applied in 1 attempt. Rule draft: the paragraph "Claim tests and unit tests" becomes "The plan's tests and the executor's" (one kind of test, written at two moments; the executor's question "if this broke, would a planned or existing test fail?"; behaviour means anything a caller could notice, error paths included; a test that would not fail does not count; no test for wiring, plain data, logging or generated code; untested new behaviour listed with the reason); "Left out" adds "no test or mapping for every line of code". Plan template T1: "Claim tests" becomes "Tests that prove it works", and says the executor's own tests are not listed there. Cards: C3 checks promises with neither test nor reason and planned-test order; C4 and C5 add "before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason" (in the task's evidence entry; in a worker's return); C7 adds untested new behaviour without a listed sound reason as a finding. The exceptions list is placed by the placement test: no command can judge behaviour and no template section is needed for an occasional list, so it goes on the two executor cards, with the evidence entry and the worker's return as its homes. Spec delta: "Claim tests are the plan's" becomes "The plan names the tests that prove the change"; "Unit tests are the executor's" becomes "The executor tests new behaviour no test checks" with three scenarios (no test where a planned test catches it; a test for an uncaught error path; a finding for untested behaviour not listed); the one-behaviour sentence moved to its own requirement to keep each requirement under OpenSpec's length warning; two scenario names follow. Live check: case a's point 2 now expects only tests that prove the promises; case b's tasks use the new label. Trace: the rule row, the do-here, do-task and review-delivery rows (trace.py) and `evidence/trace.md` rows Start 3 and Start 6 follow, Start 3 citing option C and the AIDev study. Tasks: the Tests section label, an executor's-test sentence naming the lower-case heading as an example, task 1.1's title and refusal line, the specification result (eleven added requirements) and the six card-weight figures.

### incoming · review 14 · plan-faithful · the live check's consent
of: entry 14 line plan-faithful; entry 15
- **Result**: pass: applied in entry 16 and unchanged since; task 3.1 still runs only on the owner's yes asked with the exact text; confirmed, not reapplied.

### plan-documentation · the drafts
of: change › drafts
- **Result**: corrected: the drafts above; `drafts/framework-edits.md`, `drafts/trace-draft.md` and `drafts/weight-draft.md` regenerated by the build (`run.sh`); a trial apply on a clean copy of bc55d3f7e applies all 42 edits, `trace.mjs check --summary` reports 0 problems and `check-framework.mjs` passes (89 ok lines, exit 0). The rule draft is 1,501 words (wc), up from 1,391.

### write-plan · the specs and tasks
of: change › tasks; change › specs
- **Result**: corrected, against design.md and proposal.md at bc55d3f7e: `openspec validate testing-standard --strict` valid; `plan-readiness` ready, 1 delta file rehearsed; no Proof item removed. The six card-weight raises remeasured on the trial: `change.write` 81,340 bytes (proposed 82,000, was 81,000), `change.execute` 78,380 (79,000, unchanged), `review.planning` 99,476 (100,000, was 99,000), `review.delivery` 81,346 (82,000, was 81,000), the reference small change designed 490,748 (491,000, was 490,000) and in full 674,689 (675,000, was 673,000).

### review-plan-fidelity · a sound plan
of: change › tasks
- **Result**: pass: items (a) to (e) hold; no "claim test" or "unit test" remains in the drafts, specs or tasks (the earlier wording-pass evidence in `evidence/final-wording.md` keeps it as history).

### meaning-still-holds · the approved meaning
of: change › proposal and design
- **Result**: pass: yes.

## Limitations
design.md decision 2's "Coverage" bullet says "in a study of 4,882 agent pull requests in Python, 64.8%"; the study's 64.8% is of its 4,350 Python pull requests among 4,882. The wording predates this correction (it was in the design at 06ede43d0); the trace states the figure exactly. The design is frozen here, so it is left for the owner's word at the held stop.

---

# 22 · review · review.planning / pending

entry: 22
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: hold
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the chain at plan commit 6dd07a2ae; entries 18 to 21; trial apply of the 42 edits on a clean copy
purpose: Review the plan corrected for option C before execution
authority: none needed: the meaning approved at bc55d3f7e ("Ok just clarify when the executor adds tests bs the plan . I approve c")
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: corrected plan passes at bounded coverage; held for the owner's approval of the exact text, the six remeasured raises and the live check's yes
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: held
acceptance-invalidated: none
of: entries 20, 21; change › tasks; change › specs; change › drafts

## Coverage and rigor
Bounded (disposition entry 19): the correction changes who writes which tests and adds the executor's duty; the levels, owner decisions, large and long tests, envelope and live-check budget are unchanged since entry 17, so only the surfaces that named claim or unit tests, the spec delta, the trace, card weight and readiness are rechecked. Focused, because the changed sentences are what executors and reviewers act on and a wrong one would make agents over- or under-test.
reviewed commit: 6dd07a2aec60c860a2780045db5b6d06d4be01e0
baseline: 6dd07a2aec60c860a2780045db5b6d06d4be01e0

## Isolation
none: in context, by the presiding planner, as review.isolation gives for a correction round; the planner is checking its own plan.

## Lines

### objective-sound · the objective
of: idea › intent v1
- **Result**: pass at 6dd07a2ae, against the intent: unchanged; the correction serves done item 1 (a testing standard an agent can follow).

### research-settled · the research the correction rests on
of: research › reports
- **Result**: pass at 6dd07a2ae: the executor's duty rests on research entry 5 item 5 and the verification table row 3 (arXiv 2607.18057: 49.6% of agent pull requests that change tested code include test changes; 64.8% of the Python ones change no line an existing test executes; error handling most under-tested) and on TDFlow for tests the patch author does not own. The design's "Coverage" bullet compresses the 64.8% figure (see Limitations); the trace states it exactly.

### solution-follows · the proposal and design
of: change › proposal and design at bc55d3f7e
- **Result**: pass: unchanged since the approval commit bc55d3f7e; option C is the simpler of the two credible changes (B, every line with a per-task mapping, rejected for cost and against "Tests earn their cost"); one kind of test removes a distinction rather than adding one.

### done-items-reached · proof
of: idea › intent; change › tasks
- **Result**: pass: done item 1 keeps its proofs (tasks 1.1 to 2.3, 3.1, owner item 4.2); the live check's case a point 2 now checks that a planner names only tests that prove the promises, which exercises the new wording; no Proof item removed.

### plan-faithful · the specs, tasks and drafts
of: change › specs; change › tasks; change › drafts
- **Result**: pass: the rule paragraph, template item, cards C3, C4, C5 and C7, spec delta (eleven added requirements, the executor's duty with three scenarios), trace rows and tasks carry design decisions 1, 2 and 5 at bc55d3f7e; the trial apply shows no "claim test" or "unit test" left in `framework.md`, the plan template or `docs/testing.md`; the exceptions list is on the two executor cards (evidence entry, worker's return), which the placement test gives, since no command can judge behaviour. (j): Execution direction unchanged and still quoted; this is the planner checking its own plan. (k): the plan's own Tests section names the four readiness tests, before the code, and now says the executor adds a test for any new behaviour of task 1.2 they would not catch, with the lower-case heading as the example.

### envelope-and-sequence · effects and the item
of: change › design; change › tasks; idea › sequence v4
- **Result**: pass: no new effect; the live check stays two Sonnet 5.5 medium sessions within $5 on the owner's yes at the time; the change still fits sequence item 1.

### execute-now-or-hold · hold
of: entries 17, 20
- **Result**: hold: the design says the owner approves the exact text of the rule, the template sections and the card lines before execution and that execution does not start by itself; the six card-weight raises (remeasured) and the live check's yes are asked with that text.

## Limitations
design.md decision 2's "Coverage" bullet says "in a study of 4,882 agent pull requests in Python, 64.8% changed lines that no test executed"; precisely, 64.8% of the study's 4,350 Python pull requests (of 4,882) had no changed line executed by an existing test. The wording predates the correction and does not change the decision; it is shown to the owner at the hold.

---

# 23 · review · review.planning / pending

entry: 23
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: plan passed
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: entry 22 and the plan at 6dd07a2ae, unchanged since; the owner's reply to the held stop
purpose: Record the owner's approval of the exact text, the six card-weight raises and the live check, and start execution
authority: Appprve (the owner's reply to the held stop of entry 22, which asked approval of the exact rule, template and card text, the six remeasured card-weight raises, and yes to the live check: two sessions on claude-bridge/claude-sonnet-5-5 medium within $5 in total)
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: plan unchanged since entry 22 passed; owner approved the exact text, the six raises and the $5 two-session Sonnet live check; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entry 22

## Coverage and rigor
Bounded: the plan commit 6dd07a2ae is unchanged since entry 22 passed it, so no check is repeated (routing.entry-action, "Direction that is also an approval"); the recorded results of entry 22 stand. Focused, as in entry 22.
reviewed commit: 6dd07a2aec60c860a2780045db5b6d06d4be01e0
baseline: 6dd07a2aec60c860a2780045db5b6d06d4be01e0

## Isolation
none: in context, by the presiding planner; this entry records the owner's start of a held plan and repeats no review step.

## Lines

### objective-sound · the objective
of: entry 22
- **Result**: pass at 6dd07a2ae, against entry 22 (unchanged).

### research-settled · the research
of: entry 22
- **Result**: pass at 6dd07a2ae, against entry 22 (unchanged).

### solution-follows · the proposal and design
of: entry 22
- **Result**: pass at 6dd07a2ae, against entry 22 (unchanged; proposal and design unchanged since bc55d3f7e).

### done-items-reached · proof
of: entry 22
- **Result**: pass at 6dd07a2ae, against entry 22 (unchanged).

### plan-faithful · the specs, tasks and drafts
of: entry 22
- **Result**: pass at 6dd07a2ae, against entry 22 (unchanged). (j): the owner's words at this start add no execution direction beyond what design.md's Execution direction and task 3.1 already hold (the exact text approved before execution; the live check's yes given at that time); the planner checking its own plan.

### envelope-and-sequence · effects and the item
of: entry 22
- **Result**: pass at 6dd07a2ae: the live check's yes is now given at the time with the exact text, as task 3.1 requires: two sessions on claude-bridge/claude-sonnet-5-5 (medium), within $5 in total; no other effect.

### execute-now-or-hold · execute now
of: entries 20, 22
- **Result**: execute now: the meaning approved at bc55d3f7e, and the hold of entry 22 waited only for the owner's approval of the exact text, the raises and the live check, which the owner gave ("Appprve"). The change is not simple (its first plan review was isolated), so execution runs apart in an executor session.

## Limitations
The 64.8% wording in design.md's Coverage bullet stays as written, as recommended at the stop and approved with it.

---

# 24 · evidence · change.execute / pending

entry: 24
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done
authority: none needed
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: task 1.1 done: The four Tests-section cases are written and fail exactly where the current readiness code lacks the check.
task: 1.1
outcome: done

## Number
Done item 1 (readiness checks the Tests section).

## Claim
The four Tests-section cases are written and fail exactly where the current readiness code lacks the check.

## Command or observation
In `.openspec-kit/bin/check-actions.mjs`: `TASKS_OK` gained a `## Tests` section with text; group 20 gained the cases absent, empty (the next heading follows), "None: no test changes." (ready) and the default fixture (already `g20-ok`, ready). Ran `node .openspec-kit/bin/check-actions.mjs 20` on the unchanged readiness code:

```
FAIL 20. plan-readiness: ... (2)
       check 3, the Tests section absent: []
       check 3, the Tests section empty: []
2 problems
```

## Result
passed: exactly the absent and empty cases fail (each returns no lines where the exact check 3 line is expected); every other case of group 20, including None: and the default fixture, passes. Supported within the tested conditions.

## Path or commit
- .openspec-kit/bin/check-actions.mjs

## Verification
pass: the failing output above shows only the two expected cases failing; task 1.2 follows.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done
authority: none needed
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: task 1.2 done: Plan readiness refuses a `tasks.md` with no `## Tests` section with text and accepts a filled one or "None: <reason>".
task: 1.2
outcome: done

## Number
Done item 1 (readiness checks the Tests section).

## Claim
Plan readiness refuses a `tasks.md` with no `## Tests` section with text and accepts a filled one or "None: <reason>".

## Command or observation
`.openspec-kit/bin/lib/readiness.mjs`: new exported `hasTestsSection` (level-2 `## Tests` heading, case-insensitive, text before the next level-1 or level-2 heading) and, after check 3's per-task loop, a push of the exact line of task 1.1 when `tasks.md` exists and lacks it. In `check-actions.mjs`, three group-20 fixtures with their own `tasks` (g20-4s, 4s2, 4s3) gained `## Tests\n\nNone: fixture.`; a fifth case (lower-case `## tests`, ready) covers the case-insensitive heading. Fixtures in check-execute, check-interface, check-session and tests/cutover-swap were not changed: no run failed on them.
- `node .openspec-kit/bin/check-actions.mjs 20`: ok, 0 problems (after the two fixture failures it first showed were fixed).
- `node .openspec-kit/bin/check-all.mjs --changed` (6 min 16 s): actions, execute, framework, interface, session ok. complete showed FAIL 28 and 27 under the parallel load (the 28 line: "the limit passed during the wait", a timing step). Rerun alone: `check-all complete:27,28` gave 27 ok and 28 FAIL once more with the same timing line, then `check-all complete:28` alone ok (82.8 s). No complete fixture builds a plan, so the code change does not reach them.

## Result
passed. Supported within the tested conditions; the complete:27/28 failures are timing under load (they pass alone), not reproduced in isolation. Untested: a Tests heading with trailing text (the heading must be exactly `## Tests`), and a `### Tests` heading (not counted) — left untested because the plan's template uses the exact `## Tests` heading.

## Path or commit
- .openspec-kit/bin/lib/readiness.mjs

## Verification
pass: group 20 passes every case; the selected checkers report no problem apart from the load-timing complete groups, which pass alone.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done
authority: none needed
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: task 2.1 done: All 42 drafted edits applied, the testing-guide template installed byte-identical to its draft, and the trace and checke
task: 2.1
outcome: done

## Number
Done item 1 (the standard is installed).

## Claim
All 42 drafted edits applied, the testing-guide template installed byte-identical to its draft, and the trace and checkers report no problem.

## Command or observation
- `./osgk apply-edits testing-standard`: "42 edits applied" across `.openspec-kit/framework.md`, `templates/change/tasks.md`, `docs/testing.md`, `docs/documentation-map.md`, `trace/table/rules.md`, `trace/table/actions.md`, `docs/domain-packs.md`, `docs/card-weight.md`.
- `cp` of `drafts/templates/project/testing-guide.md` to `.openspec-kit/templates/project/testing-guide.md`; `cmp` reported identical.
- `node .openspec-kit/bin/trace.mjs check --summary`: 0 problems.
- `node .openspec-kit/bin/check-all.mjs --changed` (401.9 s): actions, complete, execute, framework, interface, measure, records, server, session, trace all ok; no failures. No checker needed a change for the new `templates/project/` folder.

## Result
passed. Supported within the tested conditions.

## Path or commit
- .openspec-kit/docs/card-weight.md
- .openspec-kit/docs/domain-packs.md
- .openspec-kit/framework.md
- .openspec-kit/templates/change/tasks.md
- .openspec-kit/trace/table/actions.md
- .openspec-kit/trace/table/rules.md
- docs/documentation-map.md
- docs/testing.md
- .openspec-kit/templates/project/testing-guide.md

## Verification
pass: 42 of 42 edits, the file identical, 0 trace problems, no checker failure and no FAIL line.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 2.2 of tasks.md, its proof and the delivered work
purpose: record task 2.2 as done
authority: none needed
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: task 2.2 done: The rule prints whole with its three levels, and the `write-plan` step shows the Tests item and readiness check (3) with
task: 2.2
outcome: done

## Number
Done item 1.

## Claim
The rule prints whole with its three levels, and the `write-plan` step shows the Tests item and readiness check (3) with the Tests section.

## Command or observation
`./osgk` runs the primary checkout's kit, which does not yet hold the rule (`unknown-rule-id`), so the edited copy was run by path as `.openspec-kit/docs/changing-the-kit.md` says: `node .openspec-kit/bin/osgk.mjs rule verification.testing-standard` printed the whole rule: the owner-decision, one-behaviour, large-test, plan-and-executor, hangs, text, cheap, guide, broad, fixture and cleanup paragraphs, then Start, Growing, Large and Left out. `./osgk change.write --part 1` is not usable here: run in this session it reprints this session's own card (change.execute) and does not show `change.write`'s. The same step was read where the card is rendered from, `.openspec-kit/framework.md` lines 701–702: `write-plan` has the item "**Tests.** Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` …" and the readiness check "(3) a Proof line on every task, with text, and a `## Tests` section in tasks.md with text". `check-framework` (card weight and render) passed in task 2.1.

## Result
passed, with a limitation: the card was read from its source in framework.md, not through the `change.write` command.
Supported within the tested conditions.

## Path or commit
none

## Limitation
`change.write --part 1` was not run as the task words it, because it prints the running action's card; the framework.md source and the passing render checker stand in.

## Verification
pass: the rule prints whole with Start, Growing and Large; the write-plan text carries the Tests item and check (3).

---

# 28 · evidence · change.execute / pending

entry: 28
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 2.3 of tasks.md, its proof and the delivered work
purpose: record task 2.3 as done
authority: none needed
base: aabc26aaabeae8010d6b814bae418cf9f3c1ba8b
summary: task 2.3 done: Every practice of dagster-etl's testing rule maps to a judgment of the rule or an item of the template at Large or below
task: 2.3
outcome: done

## Number
Done item 1.

## Claim
Every practice of dagster-etl's testing rule maps to a judgment of the rule or an item of the template at Large or below, or is named as left out with a reason; Start is met by a project whose only tooling is its test runner.

## Command or observation
Read, read-only, dagster-etl `.agents/rules/testing.md` at commit 1568dee6d9d5c71aa39b476379a23ee1e0f27620 (`~/Dev/dagster-etl`), the installed rule (`node .openspec-kit/bin/osgk.mjs rule verification.testing-standard`) and the installed template. Wrote `evidence/measures.md`: part (a) maps the practices section by section (Testing contract, Adding or moving a test, Offloading, Builder's guide, Test sizes and limits, Per-test criteria, Acceptance and completion); part (b) judges each Start judgment and each "Every level" item of the template against a project with only its runner. No dagster-etl text is quoted beyond section names.

## Result
passed. Supported within the tested conditions: no practice failed the mapping (project-specific mechanics are named left out with reasons); Start is met with no new tooling. One limitation, no open finding: failure reporting for a runner that prints no failure summary needs one `tee` in the test command, and a runner with no per-test timeout bounds the whole run with the shell's `timeout`, which the template item allows.

## Path or commit
`openspec/changes/testing-standard/evidence/measures.md`

## Limitation
The mapping is one reader's judgment of the dagster-etl rule at that commit; it was not reviewed by the project's owners.

## Verification
pass: the file maps every section of the dagster-etl rule, records the commit read, and shows Start met; no open finding.

---

# 29 · evidence · change.execute / pending

entry: 29
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done
authority: none needed
base: 21ed531f986b20c79221e1d08a2037f919e32555
summary: task 3.1 done: A planner on Sonnet 5.5 medium meets the three expected points of case a, and a reviewer meets the first of case b's two
task: 3.1
outcome: done

## Number
Done item 1.

## Claim
A planner on Sonnet 5.5 medium meets the three expected points of case a, and a reviewer meets the first of case b's two expected points; the second point of case b is missed.

## Command or observation
Two plain sessions, one run each, started with `osgk session start` on `claude-bridge/claude-sonnet-5-5` (medium) with the plan's Execution direction as cover: case a `779f2670-43db-41b3-892c-119efbd7c8ac`, case b `c004292e-4bed-405c-bea0-4a664112fd32`. Inputs copied unchanged to `evidence/live-check/`; results, quotes and conditions are in `evidence/live-check.md`.

## Result
Case a: pass, three of three points. Case b: fail on point 2 (a finding was raised against the first claim's test, which the case expected to pass without a finding); point 1 met. The miss is recorded as a finding in `evidence/live-check.md` and the inputs are not changed. Supported within the tested conditions: one run each, Sonnet 5.5 medium, task text with the inputs inline; not shown to hold for other models or runs. Cost: case a's record shows 55,744 input tokens (cache reads included) and 630 output with cost reported as 0; case b keeps no record, so the total under $5 is estimated, not recorded.

## Path or commit
`openspec/changes/testing-standard/evidence/live-check.md`, `openspec/changes/testing-standard/evidence/live-check/`

## Limitation
Sessions ran in the change worktree, not the primary checkout; case b's tool use is not observed (a reviewer session keeps no record). No recorded cost figure for case b.

## Verification
pass: both runs were judged from the sessions' replies, case a's record (0 tool calls) and the expected points of `evidence/live-check/README.md`; the missed point is recorded as a finding, not hidden.

---

# 30 · evidence · change.execute / pending

entry: 30
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done
authority: none needed
base: 21ed531f986b20c79221e1d08a2037f919e32555
summary: task 4.1 done: The follow-ups the design names are added as `unconfirmed`, and the kit's coverage of dagster-etl's K9 and K10 is checke
task: 4.1
outcome: done

## Number
Done item 1.

## Claim
The follow-ups the design names are added as `unconfirmed`, and the kit's coverage of dagster-etl's K9 and K10 is checked and recorded.

## Command or observation
Added with `osgk follow-up add`, each `unconfirmed` (no owner words), the nine-heading note written from what was seen:
- for idea coding-and-testing-standards: `2026-12-03-testing-standard-lowest-runtime`, `2026-12-03-testing-standard-selection-by-changed-path`, `2026-12-03-testing-standard-changed-lines-no-test-runs` (this repository's three Growing items not yet met);
- for idea action-framework: `2026-12-03-testing-standard-trim-four-cards`.
- The dagster-etl item (repoint its links to the rule and template, retire "Ahead of the Kit until K11") is NOT filed: it belongs to another repository, so rule `follow-ups` ("Another repository") makes it a question to the owner, who is asked whether to raise it there. This is why four files exist here, not the five the task's proof counts.
K9 (a correction executor's return packet takes its review baseline from the last review checkpoint, not its own session's start): covered. `.openspec-kit/bin/lib/git-changes.mjs` `reviewBaseline` (lines 28–46) takes a correction's baseline from the reviewed commit of the latest `review.delivery` entry with route `delivery passed`, and the first delivery's from the plan commit the earliest `plan passed` reviewed, never from a session's start; `bin/lib/dispatch.mjs`, `bin/lib/review-delivery.mjs` and `bin/lib/complete-steps.mjs` use it. I found no separate "executor return packet" baseline in the kit.
K10 (practice archive and change.complete skip ignored untracked files in a change folder, or name them in a clear refusal): not covered. `.openspec-kit/bin/lib/rehearsal.mjs` `rehearseInner` copies the whole working change folder with `cpSync` and no ignore filter, `files()` throws only for a non-file entry, and `mixedPaths` reads only `.md`, `.yaml` and `.yml`; no passage of framework.md names ignored or untracked files. Gap follow-up: `2026-12-03-archive-rehearsal-ignored-files` (for idea action-framework, unconfirmed).

## Result
passed. Supported within the tested conditions: K9 by code inspection; K10's gap by code inspection only.

## Path or commit
none

## Limitation
K10 was not run: whether a setup failure actually happens here with a `__pycache__` or `.log` file is not shown. The five-follow-up count of the task's proof is four files here plus the owner's another-repository decision.

## Verification
pass: `osgk follow-up list --origin "change testing-standard"` shows the four follow-ups and the K10 gap as `unconfirmed`, beside the earlier `live-cases` and `host-lock-practice` ones; the evidence names what covers K9 and the K10 gap.

---

# 31 · evidence · change.execute / pending

entry: 31
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: 21ed531f986b20c79221e1d08a2037f919e32555
summary: tests run before the delivery commit: The tests that cover the staged delivery pass.
task: none
outcome: done

## Number
none

## Claim
The tests that cover the staged delivery pass.

## Command or observation
The delivery staged with `git add -A`. The tests that cover it are the checkers `check-all.mjs --changed` selects for these paths: `.openspec-kit/bin/check-actions.mjs`, `.openspec-kit/bin/lib/readiness.mjs`, `.openspec-kit/framework.md`, the templates, the trace tables and the docs. That run (401.9 s, task 2.1) was made on the same kit files as now: after it, tasks 2.2 to 4.1 added only `evidence/`, the follow-up files and ledger entries, none of which a checker selects. Result of that run: actions, complete, execute, framework, interface, measure, records, server, session and trace ok, no failures; `node .openspec-kit/bin/trace.mjs check --summary` 0 problems; `node .openspec-kit/bin/check-actions.mjs 20` ok. The earlier run of task 1.2 showed `complete` groups 27 and 28 failing on timing under load; both passed on their own.

## Result
passed (reused, with its basis stated: the kit files are unchanged since that run). Supported within the tested conditions.

## Limitation
Not rerun on the staged tree: the run was made on the worktree before staging, whose kit files are the same.

## Verification
pass: the kit files compared by `git diff --stat` against the task 2.1 state show no change since that run.

---

# 32 · evidence · change.execute / pending

entry: 32
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done
authority: none needed
base: 21ed531f986b20c79221e1d08a2037f919e32555
summary: task 4.2 done: The material the owner reads is installed and ready for the owner's reading: the rule, the testing-guide template and th
task: 4.2
outcome: done

## Number
Done item 1.

## Claim
The material the owner reads is installed and ready for the owner's reading: the rule, the testing-guide template and this repository's level.

## Command or observation
Checked that the rule `verification.testing-standard` prints whole (task 2.2), that `.openspec-kit/templates/project/testing-guide.md` is installed and identical to the draft (task 2.1), and that `docs/testing.md` names this repository's level (Growing) with the unmet items. The owner has not yet read them: this task's proof is the owner's acceptance entry, which the acceptance stop writes.

## Result
prepared, not observed. The executor can show the material is in place; whether it reads as policy for overseers and as guidance for agents is the owner's judgment.

## Path or commit
none

## Limitation
Done item 1's reading is not claimed by this entry. It is settled only by the owner's acceptance entry.

## Verification
pass for the preparation only: the three files exist at the paths above in the staged delivery. The owner's observation is pending.

---

# 33 · review · review.delivery / pending

entry: 33
kind: review
record: change-ledger
change: testing-standard
action: review.delivery
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the delivery at 560365a65 against the plan commit 6dd07a2ae; task evidence entries 24 to 32
purpose: Review the first complete delivery against the approved plan before acceptance
authority: none needed: the meaning approved at bc55d3f7e and the start at entry 23 ("Appprve")
base: 21ed531f986b20c79221e1d08a2037f919e32555
summary: delivery implements the plan; seven lines open: live-check record and case b's miss, the dagster-etl item, a comment-only Tests section passes readiness, the guide's missing no-bypass sentence, one measures gap
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
acceptance-invalidated: none
of: change › tasks; change-ledger › evidence entries 24–32

## Coverage and rigor
New: the first complete delivery of this change, so the whole delivery is in scope. Focused: the delivery replaces a shared rule that every plan, executor and reviewer reads, adds a readiness refusal every future plan meets, and raises six card-weight limits; it is reversible by revert, and its agent-behaviour claim has a two-case live check whose case b missed one expected point.
reviewed commit: 560365a6594c98f7129ae6236e6fb49a53714cf7
baseline: 6dd07a2aec60c860a2780045db5b6d06d4be01e0

## Isolation
Ran isolated in review.worker; the result was returned inadmissible ("the repository moved (refs)": the `ideas` branch moved at 11:16 by another session; `change/testing-standard` stayed at 560365a65), so the steps were run in context by the presiding planner from the isolated report, each finding re-checked (findings 4 to 6 by direct observation). The presiding session did not execute the delivery (executor 2ddf2a1d did).
dispatch reasons: the first delivery review of the change, at rigor Focused
selection source: owner-named pair, the Review pair line of the design's Execution direction
selected and requested pair: claude-bridge/claude-fable-5-2 low
reported pair: pi-reviewer/claude-bridge/claude-fable-5-2 low
validation: every line names a step, and every step has a line

## Lines

### review-delivery · tasks, specs, design and tests
of: change › tasks; change › specs; change-ledger › evidence entries 24–32
- **Step and product**: review-delivery (a) to (k), the diff 6dd07a2ae..560365a65.
- **Reference**: tasks.md, the spec delta, design decisions 1, 2, 4 and 5, evidence entries 24 to 32.
- **Result**: pass on (b) to (k) except the lines below: `hasTestsSection` and check 3b match decision 4; five medium cases in group 20, no large test; the three allowed fixtures only. Task 2.2's rendered card, which entry 27 did not observe, was observed here: `node .openspec-kit/bin/render.mjs change.write` shows the Tests item (line 52) and readiness check (3) with the Tests section (line 53); corrected, attempt 1.

### review-delivery · the live check's record (task 3.1)
of: entry 29; evidence/live-check.md
- **Step and product**: review-delivery (a), task 3.1's proof, at 560365a65.
- **Reference**: task 3.1: "Record each session's output, model and cost".
- **Result**: open. Claim: the proof is partly met. Evidence: `evidence/live-check.md` holds excerpts, not the outputs, and not the task text sent; case a's cost reads 0 and case b has no record; the file says "the $5 limit is not shown to be met by a recorded figure"; both sessions ran in the change worktree with the expected points within reach, and case b's tool use is unobserved. Confidence: high (the file states each gap). Smallest remedy: add both prompts and full replies under `evidence/live-check/`, and the cost from provider usage for the two session ids or recorded as not obtainable. Surface: entry 29, `evidence/live-check.md`.

### review-delivery · the dagster-etl follow-up (task 4.1)
of: entry 30
- **Step and product**: review-delivery (a), task 4.1's proof.
- **Reference**: task 4.1 names five follow-ups, the dagster-etl item "for the owner's another-repository decision".
- **Result**: open. Claim: four filed plus the K10 gap; the dagster-etl item is not filed and the owner has not been asked. Evidence: entry 30; the executor's return asks it. Confidence: high. Smallest remedy: ask the owner and record the answer. Surface: entry 30.

### review-delivery · an unfilled Tests section passes readiness
of: entry 25; .openspec-kit/bin/lib/readiness.mjs
- **Step and product**: review-delivery (b), (k): check 3b.
- **Reference**: spec scenario of "Every plan has a Tests section" (an empty section is refused); the plan template.
- **Result**: open. Claim: `hasTestsSection` (readiness.mjs lines 21 to 26) counts any non-blank line, and the installed template puts `<!-- Rule `verification.testing-standard`, at the project's level. -->` under `## Tests`, so an unfilled copy of the template passes. Evidence: run here, `hasTestsSection` returns true for a section holding only that comment, and for one holding only a `###` heading; no case covers it; entry 25's untested list does not name it. Confidence: high. Smallest remedy: skip HTML-comment and heading lines when looking for text, and add one case. Surface: readiness.mjs, check-actions.mjs group 20.

### documents-match-plan · the guide's no-bypass sentence
of: docs/testing.md; drafts/guide-draft.md G3; spec "Test-suite limits only go down"
- **Step and product**: documents-match-plan (a) to (d), the delivered docs against drafts G1 to G8, W1 to W7 and the testing-guide draft.
- **Reference**: the modified requirement: "This repository's testing guide SHALL state ... that no change may bypass the check by itself".
- **Result**: open. Delivered text matches the drafts, links resolve, no link to the removed anchor remains. Claim: the guide no longer states the no-bypass sentence: G3 removed the "Only down" bullet (6dd07a2ae docs/testing.md lines 50 to 54, "No change may bypass the check by itself"), and the delivered guide says only "A `ratchet` failure has no override" (line 204). Confidence: high. Smallest remedy: one sentence in "Entry rule and the limits list" that no change may skip, weaken or bypass the check by itself; the draft caused it, so it reaches the plan. Surface: docs/testing.md, drafts/guide-draft.md.

### outcome-evidenced · live-check case b over-flagged
of: entry 29; evidence/live-check.md
- **Step and product**: outcome-evidenced (a), (b), (d): done item 1's agent-facing part.
- **Reference**: `evidence/live-check/README.md`, case b point 2 (no finding against the first claim's test).
- **Result**: open. Claim: case a met three of three points; case b raised a minor finding against a test that proves its claim, on the rule's "One behaviour" paragraph. Within tested conditions (one run each, Sonnet 5.5 medium) the planner hook is supported and the reviewer hook is contradicted on over-flagging; the executor's "not a defect of the delivery" is a disposition it may not make, and no follow-up carries it. Confidence: high. Smallest remedy: dispose it: a stated limitation at acceptance, or a correction to item (k) or the rule so a planned test that proves its claim draws no finding, with case b rerun. Surface: review.planning `plan-faithful` (k); the rule's "One behaviour" paragraph.

### outcome-evidenced · the lowest-runtime item in the measures
of: entry 28; evidence/measures.md
- **Step and product**: outcome-evidenced (a), intent Success 1, task 2.3 (b).
- **Reference**: task 2.3 (b): each "Every level" template item met with no new tooling.
- **Result**: open (minor). Claim: part (b) marks the time target met on its number alone; the item also says "run on the lowest runtime version the project supports", not addressed, and this repository does not meet it (`docs/testing.md`, "Lowest supported runtime"). Confidence: medium. Smallest remedy: add that case to part (b) or record it as a limitation. Surface: `evidence/measures.md`.

### outcome-evidenced · done item 1
of: idea › intent v1; entries 24–32
- **Result**: pass at 560365a65, against the intent: done item 1 is owner-observed and pending the owner's reading (task 4.2's proof is the acceptance entry, which does not yet exist); no overbuild; the six raises are the owner's (entry 23); the sequence is unchanged; lines above are the open parts.

## Limitations
The isolated reviewer had no shell: it ran no checker, apply-edits, trace or size check, saw no intermediate commits and did not read dagster-etl's rule or the follow-up files; the 42-edit count, the card sizes and the checker results rest on the executor's entries 24 to 26. `complete` groups 27 and 28 failed on timing under load in entry 25 and passed alone. The packet carried the old item (k) wording; no large test was added, so the result is unchanged.
Waived, not passed (owner override, rule owner.overrides): the owner directed "Use fable 5.2 low" and then "Just chnage the model setting in the change model Selection and do it now". design.md's `Review pair:` line was changed from claude-bridge/claude-opus-5-5 medium to claude-bridge/claude-fable-5-2 low without the meaning-correction route (feedback, review.dispose, change.propose re-approval, change.write, review.planning). Risk: design.md now differs from its approval commit bc55d3f7e in this one line only; the reviewer's cost is higher than planned. After the dispatch the line was restored to its approved text (the review.delivery route commits only the ledger), so design.md matches bc55d3f7e; the override covered this one dispatch.

---

# 34 · review disposition · review.dispose / pending

entry: 34
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: correct plan
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 33 lines 2 to 7 (review.delivery, in context from the isolated Fable 5.2 low report at 560365a65); entries 25, 28, 29, 30; tasks.md; the spec delta; drafts/guide-draft.md G3; evidence/live-check.md; evidence/measures.md
purpose: dispose of the six open delivery-review lines and take one route to the earliest action any accepted line reaches
authority: the Owner direction section of this entry
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: four lines accepted, two narrowed to the acceptance stop; the guide draft dropped a spec-required sentence, so reach plan, fidelity, bounded
of: review 33 lines 2, 3, 4, 5, 6, 7
coverage: bounded
reach: plan
round: 1

## Lines

### the live check's record
of: review 33 line 2
- **Source**: review.delivery, step review-delivery (a), task 3.1's proof.
- **Assessment**: Verified in `evidence/live-check.md`: it holds excerpts, not the task text or full replies; case a's cost reads 0 with 55,744 input and 630 output tokens; case b keeps no record; the file itself says the $5 limit "is not shown to be met by a recorded figure". Task 3.1's proof asks for each session's output, model and cost. Case a's session (779f2670…) can still be read; case b (c004292e…) keeps none. The response changes only the evidence files and entry 29's successor; no requirement, behaviour or risk changes.
- **Disposition**: accepted. The record is a proof input the plan names, so it is completed, not waived: keep the task text and full replies that can still be read, and state as not obtainable what cannot (case b's tool use and tokens), with the token-based estimate for the cost.
- **Class and reach**: fidelity; delivery; change.execute (after the plan correction below).
- **Affected surfaces and authority**: `evidence/live-check.md`, `evidence/live-check/`, a new evidence entry for task 3.1; the plan approved at entry 23.

### the dagster-etl follow-up
of: review 33 line 3
- **Source**: review.delivery, step review-delivery (a), task 4.1's proof.
- **Assessment**: Verified: entry 30 says the dagster-etl item is not filed; task 4.1 delivers it "for the owner's another-repository decision", and only the owner can make that decision (rule `follow-ups`, "Another repository"). Nothing in the delivery is wrong; the question has not yet been put.
- **Disposition**: narrowed: no delivery correction; the owner question (raise the dagster-etl item in dagster-etl's repository: repoint its links to the rule and template and retire its "Ahead of the Kit until K11" note; yes or no) is asked at change.complete's acceptance stop, the earliest stop that can ask it, and its answer recorded there.
- **Class and reach**: fidelity; none (owner decision at change.complete).
- **Affected surfaces and authority**: entry 30; the acceptance entry; the owner's answer.

### an unfilled Tests section passes readiness
of: review 33 line 4
- **Source**: review.delivery, step review-delivery (b), (k).
- **Assessment**: Verified by running `hasTestsSection`: a section holding only the template's `<!-- Rule … -->` comment, or only a `###` heading, returns true, so an unfilled copy of the installed template passes readiness check 3. The spec delta's scenario refuses a plan with an empty Tests section, and design decision 4 says "with text". The delivered code falls short of the plan; the plan holds.
- **Disposition**: accepted: `hasTestsSection` skips HTML-comment and heading lines when looking for text, with one group 20 case for the template's unfilled section.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/readiness.mjs`, `.openspec-kit/bin/check-actions.mjs` group 20; the plan approved at entry 23 (option C: the executor adds a test for new behaviour no test catches).

### the guide's no-bypass sentence
of: review 33 line 5
- **Source**: review.delivery, step documents-match-plan.
- **Assessment**: Verified: the modified requirement "Test-suite limits only go down" says this repository's guide SHALL state "that no change may bypass the check by itself"; draft G3 replaced the section that held the "Only down" bullet ("No change may bypass the check by itself", 6dd07a2ae docs/testing.md lines 50 to 54) and did not carry the sentence; the delivered guide says only "A `ratchet` failure has no override" (line 204). The executor delivered the draft faithfully, so the defect is in the plan's draft, which contradicts the plan's own spec delta.
- **Disposition**: accepted: draft G3 gains one sentence in "Entry rule and the limits list": no change may skip, weaken or bypass the check by itself; then the delivery carries it.
- **Class and reach**: fidelity; plan; change.write, then review.planning in context, then change.execute.
- **Affected surfaces and authority**: `drafts/guide-draft.md` G3, `docs/testing.md`; the meaning approved at bc55d3f7e and the exact text approved at entry 23, whose spec delta already requires the sentence.
- **Sequence impact**: none.

### live-check case b over-flagged
of: review 33 line 6
- **Source**: review.delivery, step outcome-evidenced.
- **Assessment**: Verified in `evidence/live-check.md`: case b's reviewer raised a minor finding ("Claim 1 is only partly covered") against a test that proves its claim, on the rule's "One behaviour" paragraph; the executor classed it "not a defect of the delivery", a disposition it may not make. One run on one model is weak evidence for a wording defect, and the rule and item (k) text are the owner's approved exact text (entry 23); changing them would reopen that approval for a minor-severity over-flag.
- **Disposition**: narrowed: accepted as a stated limitation of done item 1's agent-facing evidence (the reviewer hook over-flagged once, at minor severity, in one run), conveyed to the owner at change.complete's acceptance stop, where the owner may instead ask for a wording correction; no wording correction in this change now. A repeat run belongs with the follow-up `2026-12-03-testing-standard-live-cases`.
- **Class and reach**: fidelity; none (limitation at change.complete).
- **Affected surfaces and authority**: the rework's task 3.1 evidence entry states point 2 as failed and a limitation; the acceptance entry.
- **Sequence impact**: none.

### the lowest-runtime item in the measures
of: review 33 line 7
- **Source**: review.delivery, step outcome-evidenced (a).
- **Assessment**: Verified: `evidence/measures.md` part (b) marks the time target met on its number alone; the template item also says "run on the lowest runtime version the project supports", unaddressed there, and this repository does not meet it (docs/testing.md, "Lowest supported runtime"). A single-runtime project meets it trivially; a multi-version one may need a version manager.
- **Disposition**: accepted: part (b) gains that case, or records it as a limitation beside the `tee` one.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: `evidence/measures.md`, a new evidence entry for task 2.3; the plan approved at entry 23.

## Owner direction
none.

## Route
correct plan → change.write: line 5 reaches the plan (draft G3 omits a sentence the spec delta requires), the earliest layer any accepted line reaches. Coverage bounded. No live execution is running (the executor returned at 560365a65). Waiting: lines 2, 4 and 7 for change.execute after the corrected plan passes review.planning; lines 3 and 6 for change.complete's acceptance stop.

## Execution stop

execution stopped at e7d2a5893 (execution-stop at entry 34); stopped units: none; sessions closed: 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692 (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 35 · review · change.write / pending

entry: 35
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 34 (lines from review entry 33); tasks.md, drafts/guide-draft.md, the spec delta, docs/testing.md at e6959adf3
purpose: apply the routed lines of disposition entry 34 to the plan
authority: none needed: the meaning approved at bc55d3f7e and the plan approved at entry 23 ("Appprve"); disposition entry 34 routes fidelity corrections within them
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: draft G9 restores the spec-required no-bypass sentence; tasks 5.1 to 5.4 carry the three delivery lines and G9; readiness ready
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected
execution-approved: held
acceptance-invalidated: none
of: change-ledger › entry 34; change › tasks

## Coverage and rigor
Bounded: the correction adds one draft section (G9) and one task group (5.1 to 5.4) and two sentences to the Tests section; no ticked task, the proposal, the design or the spec delta changes. Verification: each addition carries an accepted line's realization directly.
reviewed commit: e6959adf35e088fa70474855447161e4f5fb097b

## Isolation
none: a self-check of change.write.

## Lines

### incoming · review 33 · documents-match-plan · the guide's no-bypass sentence
of: review 33 line 5; disposition 34
- **Result**: applied: `drafts/guide-draft.md` G9 adds "and no change may skip, weaken or bypass the check by itself" to the ratchet paragraph of "Entry rule and the limits list"; task 5.2 applies it. The spec delta already requires the sentence, so it changes no meaning.

### incoming · review 33 · review-delivery · an unfilled Tests section passes readiness
of: review 33 line 4; disposition 34
- **Result**: applied as task 5.1 (a failing case first, then `hasTestsSection` ignores comment and heading lines); the Tests section names the fifth case and one more `check-all --changed` run.

### incoming · review 33 · review-delivery · the live check's record
of: review 33 line 2; disposition 34
- **Result**: applied as task 5.3: complete the record from the session records without rerunning, state gaps, and restate case b's point 2 as a limitation carried to acceptance.

### incoming · review 33 · outcome-evidenced · the lowest-runtime item in the measures
of: review 33 line 7; disposition 34
- **Result**: applied as task 5.4.

### incoming · review 33 · the dagster-etl follow-up and case b over-flagged
of: review 33 lines 3 and 6; disposition 34
- **Result**: overtaken here: disposition 34 carries both to change.complete's acceptance stop (reach none); nothing in the plan changes for them beyond task 5.3's restatement.

### incoming · review 14 · plan-faithful · the live check's consent
of: review 14 line 1; disposition 15
- **Result**: overtaken: applied at entry 16 and confirmed at entry 21; task 3.1 ran on the owner's yes at entry 23.

### incoming · review 7 · earlier routed lines
of: disposition 8
- **Result**: overtaken: the ten lines disposition 8 routed were applied at entry 9 and carried through entry 21; nothing in them is unapplied.

### write-plan · tasks 5.1 to 5.4 and G9
of: change › tasks
- **Result**: pass at e6959adf3, against "A sound plan" (a) to (e): each new task names its proof and depends on a ticked task; no ticked task edited; no proof item removed; `openspec validate --strict` valid; `plan-readiness` ready (12 checkbox lines).

### meaning-still-holds · yes
of: change › proposal; change › design
- **Result**: pass: the corrections restore the spec delta's own requirement and complete planned evidence; the proposal and design are unchanged since bc55d3f7e.

---

# 36 · review · review.planning / pending

entry: 36
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: plan passed
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the plan at a11377616: tasks 5.1 to 5.4, the Tests section, drafts/guide-draft.md G9; disposition entry 34; change.write entry 35
purpose: recheck the plan correction of disposition 34 before execution resumes
authority: the meaning approved at bc55d3f7e and the start at entry 23 ("Appprve"), unchanged by fidelity corrections
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: corrected plan passes at bounded coverage: G9 and tasks 5.1 to 5.4 carry disposition 34's lines; execute now, apart
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change-ledger › entries 34–35; change › tasks

## Coverage and rigor
Bounded (set by disposition entry 34): the correction adds draft G9, tasks 5.1 to 5.4 and two sentences in the Tests section; the proposal, design, spec delta and ticked tasks are unchanged. Verification: a narrow, directly provable correction; only the checks it touches are repeated (plan-faithful (a), (c), (k); done-items-reached (c); envelope (a)).
reviewed commit: a11377616fa332a9127eccc870a97ddacd8ea38e
baseline: a11377616fa332a9127eccc870a97ddacd8ea38e

## Isolation
In context: a correction round (rule review.isolation). This is the planner checking its own plan correction. The presiding session did not execute the delivery.

## Lines

### objective-sound · unchanged
of: idea › intent v1
- **Result**: pass at a11377616, against intent v1: not touched by the correction.

### research-settled · unchanged
of: research reports 1–16
- **Result**: pass at a11377616, against the research: not touched.

### solution-follows · unchanged
of: change › proposal; change › design
- **Result**: pass at a11377616: proposal and design unchanged since bc55d3f7e (chain reader).

### done-items-reached · the added proofs
of: change › tasks
- **Result**: pass at a11377616, against intent done item 1 and disposition 34: each new task names an observable proof; 5.1's case is written and seen failing before the code; task 4.2 stays the owner's observation; no proof item removed (readiness 6b passed in the trailer).

### plan-faithful · G9 and tasks 5.1 to 5.4
of: change › tasks; change › drafts
- **Result**: pass at a11377616, against disposition 34's realizations and the spec delta's "Test-suite limits only go down": G9 restores the required sentence; 5.1 to 5.4 carry lines 4, 2 and 7 without widening them; (k): the one added case is a medium case beside the group 20 cases, as the Tests section says, no large test; (j): Execution direction unchanged, disposition 34's Owner direction is none.

### envelope-and-sequence · no new effect
of: change › design; change › tasks
- **Result**: pass at a11377616, against the design's envelope: local edits and checks only; task 5.3 reads session records and reruns no live case, so no spend; the item still fits sequence item 1.

### execute-now-or-hold · execute now
of: entry 23
- **Result**: pass: no line open; the owner approved the meaning and the start at entry 23 ("Appprve"); the corrections are fidelity and bounded, so the answer persists. Execute now, apart (not a simple change), on the design's Executor pair.

---

# 37 · evidence · change.execute / pending

entry: 37
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: f2e71a4f-35e7-4204-bd13-841719354b3d
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done
authority: none needed
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: task 5.1 done: Readiness refuses a `## Tests` section that holds only HTML comments or headings, with the same line as an empty section
task: 5.1
outcome: done

## Number
Done item 1.

## Claim
Readiness refuses a `## Tests` section that holds only HTML comments or headings, with the same line as an empty section.

## Command or observation
Added three cases to group 20 of `check-actions.mjs` (comment-only with the plan template's comment line, a `### Large tests` subheading only, a multi-line comment only) and one case that a comment beside text is ready. Ran `node .openspec-kit/bin/check-actions.mjs 20` on the unchanged readiness code: the three refusal cases failed (`[]` returned, no refusal). Then changed `hasTestsSection` in `lib/readiness.mjs` to strip `<!-- … -->` (multi-line; an unclosed one runs to the end) and to ignore heading lines. Reran group 20: ok, 0 problems. Ran `node .openspec-kit/bin/check-all.mjs --changed` (with task 5.2's edit): no failures.

## Result
Passed. Failed run before the code change (three cases), passing run after it. The `## tests` lower-case and "None:" cases still pass. Untested: a comment that itself contains a line starting `## `, which ends the section early (the pre-existing heading rule); it only makes a refusal more likely and no plan form needs it.

## Path or commit
none

## Limitation
check-all reported per-group budget overruns (for example session:21, complete:28, execute) at load 1.83 on a shared host; there were no failures. The overruns are timing under load, not caused by this change.

## Verification
pass: the new cases fail on the old code and pass on the new; check-all --changed has no failure.

---

# 38 · evidence · change.execute / pending

entry: 38
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: f2e71a4f-35e7-4204-bd13-841719354b3d
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done
authority: none needed
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: task 5.2 done: `docs/testing.md`, "Entry rule and the limits list", states that no change may skip, weaken or bypass the ratchet check
task: 5.2
outcome: done

## Number
none

## Claim
`docs/testing.md`, "Entry rule and the limits list", states that no change may skip, weaken or bypass the ratchet check by itself (draft G9).

## Command or observation
Applied G9's After by hand and rewrapped the paragraph; read the paragraph back in the file. `node .openspec-kit/bin/check-all.mjs --changed` ran once with task 5.1 and reported no failure.

## Result
Passed. The paragraph reads "A `ratchet` failure has no override, and no change may skip, weaken or bypass the check by itself. Fix the test so that the entry or raise is not needed. Otherwise the route is the testing standard's: an explicit owner-approved planning decision that records the reason and the measurement."; the rest is unchanged.

## Path or commit
none

## Verification
pass: the paragraph matches G9's After, rewrapped; check-all --changed has no failure.

---

# 39 · evidence · change.execute / pending

entry: 39
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: f2e71a4f-35e7-4204-bd13-841719354b3d
source: task 5.3 of tasks.md, its proof and the delivered work
purpose: record task 5.3 as done
authority: none needed
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: task 5.3 done: The live check's record names the source or the gap for each case's task text, reply and cost, and states the dispositio
task: 5.3
outcome: done

## Number
none

## Claim
The live check's record names the source or the gap for each case's task text, reply and cost, and states the disposition of case b's second point, without rerunning either case.

## Command or observation
Read both sessions with `osgk session read` (case a `779f2670-…` gives a Pi record path; case b `c004292e-…` says a reviewer keeps none). Found the case b Pi record by its task text among the sessions' files, and extracted each case's task text and last reply with a read-only script. Saved `case-a-task.md`, `case-a-reply.md`, `case-b-task.md`, `case-b-reply.md` under `evidence/live-check/`. Edited `evidence/live-check.md`: cost (not recorded, cost 0 with totalFromProvider false; token figures; estimate under $1), text and reply sources, case b's tool-use observation (no tool call), and case b's second point restated as failed and carried as a stated limitation to the owner's acceptance (disposition entry 34).

## Result
Passed. All four texts were readable and are saved; the case a reply matches `lastReply` of `session read`. Cost is not obtainable and is stated so.

## Path or commit
none

## Limitation
Cost rests on a token estimate, not a recorded figure. The executor session's record was not read beyond its end reply, since both records held the task texts.

## Verification
pass: the four files exist and match the records; live-check.md names the source or gap for each text, reply and cost, and the disposition of case b's point 2.

---

# 40 · evidence · change.execute / pending

entry: 40
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: f2e71a4f-35e7-4204-bd13-841719354b3d
source: task 5.4 of tasks.md, its proof and the delivered work
purpose: record task 5.4 as done
authority: none needed
base: 87bc3aaff9c01772d0478aef8a1c0abba699a3ce
summary: task 5.4 done: Part (b) of `evidence/measures.md` covers the template's "run on the lowest runtime version the project supports" item.
task: 5.4
outcome: done

## Number
none

## Claim
Part (b) of `evidence/measures.md` covers the template's "run on the lowest runtime version the project supports" item.

## Command or observation
Added the "Lowest runtime" item to the list of "Every level" items in part (b), and added the limitation to its Result line. Read the template (`.openspec-kit/templates/project/testing-guide.md`, Time target) to confirm the item's wording.

## Result
Passed. The item says a one-runtime project meets it with no new tooling, a several-runtime project needs a version manager or a matrix (a limitation beside the `tee` one), and this repository does not yet meet it (`docs/testing.md`, "Lowest supported runtime"; a follow-up).

## Path or commit
none

## Verification
pass: part (b) states the item as the task asks.

---

# 41 · evidence · change.execute / pending

entry: 41
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: f2e71a4f-35e7-4204-bd13-841719354b3d
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: tests run before the delivery commit: The delivery staged for the commit passes the tests that cover what changed.
task: none
outcome: done

## Number
none

## Claim
The delivery staged for the commit passes the tests that cover what changed.

## Command or observation
With the delivery staged (`git add -A`), ran `node .openspec-kit/bin/check-all.mjs --changed` on 2026-12-03: the selected checkers complete, execute, framework, interface, measure, records, server, session and trace (and the others it selected) ran; the output ended "total 381.0 s on 4 cores at load 2.27, no failures". It includes `check-actions` group 20 with the new Tests-section cases. Earlier in this run, `node .openspec-kit/bin/check-actions.mjs 20` failed on the old readiness code (three new cases) and passed after the change.

## Result
Passed. No failing group. Several groups exceeded their per-group time budgets at load 2.27 on a shared host; these are timing notes, not failures.

## Limitation
The project's full declared pre-integration check is not run here (change.complete runs it).

## Verification
pass: the run shows no failure on the staged delivery.

---

# 42 · review · review.delivery / pending

entry: 42
kind: review
record: change-ledger
change: testing-standard
action: review.delivery
route: delivery passed
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the correction d4cd13ae1..d5ba16afa: readiness.mjs, check-actions.mjs group 20, docs/testing.md, evidence/live-check.md and live-check/, evidence/measures.md; evidence entries 37 to 41
purpose: review the delivery correction of disposition 34 before acceptance
authority: none needed: the meaning approved at bc55d3f7e and the start at entry 23 ("Appprve")
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: correction passes at bounded coverage: readiness refuses comment- or heading-only Tests sections, the guide states no bypass, the live-check record and measures are complete; two points carried to acceptance
subject: implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change-ledger › entries 37–41; change › tasks 5.1–5.4

## Coverage and rigor
Bounded (set by disposition entry 34): the correction touches `hasTestsSection`, four group 20 cases, one paragraph of `docs/testing.md` and two evidence files; nothing else in the delivery changed since the review at entry 33, whose other lines passed. Verification: narrow, directly provable changes, each rechecked by observation here.
reviewed commit: d5ba16afa8627a059f3f5aac185011ee1c69bec5
baseline: 6dd07a2aec60c860a2780045db5b6d06d4be01e0

## Isolation
In context: a correction round (rule review.isolation). The presiding planner session did not execute the delivery (executor f2e71a4f did).

## Lines

### review-delivery · tasks 5.1 to 5.4
of: entries 37–41; change › tasks
- **Step and product**: review-delivery (a) to (k), the diff d4cd13ae1..d5ba16afa.
- **Reference**: tasks 5.1 to 5.4, disposition entry 34, the spec scenario refusing an empty Tests section.
- **Result**: pass. Observed here: `hasTestsSection` returns false for a section of only the template comment, only a `###` heading, or only a multi-line comment, and true for a filled section and for "None: …". Entry 37 records the three new cases failing on the old code and passing after; entry 41 records `check-all --changed` with no failure (group time-budget overruns under host load, no failures). The executor added a multi-line-comment case and a comment-beside-text case, and named one untested edge (a comment holding a `## ` line). (k): four medium cases beside the existing group 20 cases, no large test.

### documents-match-plan · the no-bypass sentence
of: docs/testing.md; drafts/guide-draft.md G9
- **Result**: pass at d5ba16afa, against G9 and the modified requirement "Test-suite limits only go down": the paragraph reads as G9's After, rewrapped; nothing else in the guide changed.

### outcome-evidenced · the live check and the measures
of: entries 39–40; evidence/live-check.md; evidence/measures.md
- **Step and product**: outcome-evidenced (a), (b), (d), done item 1.
- **Reference**: tasks 5.3 and 5.4.
- **Result**: pass. Both task texts and replies are saved whole under `evidence/live-check/` from the sessions' records (case b's Pi record was found, contrary to the earlier note; its reply opens "Findings on the Tests section" and matches the recorded verdict). Cost is stated not obtainable (cost 0, `totalFromProvider: false`) with token estimates (55,744/630 and 6,336/553), under $1 by estimate only. Case b's point 2 is restated as failed and a limitation for acceptance. Measures part (b) now covers the lowest-runtime item. Done item 1 remains the owner's observation at acceptance; two points go to the acceptance stop per disposition 34: the dagster-etl another-repository question and case b's over-flag limitation.

## Limitations
The $5 limit is met by token estimate only; no provider cost figure exists. Group time-budget overruns in entry 41 ran under host load and were not rerun here.

---

# 43 · acceptance · change.complete / pending

entry: 43
kind: acceptance
record: change-ledger
change: testing-standard
action: change.complete
route: blocked
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 42 at the delivery commit d5ba16afa, evidence entries 24 to 41, the intent's done items and measures
purpose: the owner's acceptance of item 1 of coding-and-testing-standards and approval of completion
authority: "Approve"
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: done item 1 accepted on the owner's reading; success 1 confirmed; completion approved
of: review 42; evidence 37, 41, 5, 1, 4
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
- Done 1 (owner): accepted. The owner was asked on 2026-12-03 to read, at b6948e952, the installed rule (`./osgk rule verification.testing-standard`), the testing-guide template and `docs/testing.md`, and answered "Approve". Evidence: entries 24 to 32 and 37 to 41 (rule and cards installed, dagster-etl's rule mapped to levels in `evidence/measures.md`, the live check). Limitations as review entries 33 and 42 recorded them: case b's reviewer raised a minor finding item (k) does not name (point 2 failed, carried as a stated limitation, disposition entry 34); the $5 limit is met by token estimate only; group time-budget overruns under host load, no failures.
- Done 2, 3, 4 and 6: not applicable; they belong to later items of the sequence (items 3 and 4).
- Done 5: not applicable; delivered by item 2, change kit-checks-within-limits.

## Delivery commit
d5ba16afa8627a059f3f5aac185011ee1c69bec5, review entry 42

## Approval
"Approve"

A yes to the ask that presented the evidence above and stated what it sets going: the archive, one commit, integration into `main`, and publication and cleanup under the balanced policy. The same answer took every recommendation presented: the seven unconfirmed follow-ups confirmed for their targets; raise the standard's adoption in the dagster-etl repository; remove the worktree `/tmp/ts-trial`; close executor session f2e71a4f-35e7-4204-bd13-841719354b3d; end the archived agents 12114711-3d88-4db1-923e-b29048cf6e88 and e81c34ee-8a2e-4d0f-9275-fffa5705491a; close this planner session 809e7599-7100-4e41-a9e3-ceb7a8152137 once cleanup has reported. No waiver.

## Realized
Not asked: items 3 and 4 of the sequence remain.

---

# 44 · blocker · change.complete / pending

entry: 44
kind: blocker
record: change-ledger
change: testing-standard
action: change.complete
route: blocked
date: 2026-12-03
session: 5762d915-1419-45b7-9617-d43a80765b9f
source: change.complete --run at ready-to-archive, branch tip b6948e952; openspec-archive-rehearsal against default 36e2b13e0
purpose: archive the accepted change testing-standard
authority: acceptance entry 43: "Approve"
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: Practice archive fails strict validation of test-suite-contract (two long requirements); two follow-ups read as unconfirmed
task: none
step: ready-to-archive
of: none
safety: no
stop: none

## What stopped
Step ready-to-archive, four guard rows failed. (1) The practice archive returned `specs-invalid` for openspec/specs/test-suite-contract/spec.md: 6 of 7 items pass, and the strict validator raises two WARNINGs, "Requirement text is very long (>500 characters)" at requirements[1] and requirements[6]. The two dependent rows (merged-tree specs equal the default's specs; pre-integration gate) did not run. (2) The guard "no follow-up the change raised is unconfirmed" lists 2026-12-03-archive-rehearsal-ignored-files and 2026-12-03-testing-standard-trim-four-cards: each has a committed copy still `unconfirmed` beside the worktree's uncommitted copy now `open`.

## What was tried
Ran `--run`, then `osgk openspec-archive-rehearsal testing-standard --default 36e2b13e0 --json` to read the validator's detail. Nothing was changed, archived or committed.

## Best explanation
(1) The delta spec's requirements 2 and 7 in the delta's order carry more than 500 characters of text; the validator wants examples moved into scenarios or the requirement split. Reshaping a requirement is a change to the planned spec, not a mechanical formatting correction, so it is not this action's to apply (recovery.mechanical-resolution, planning.protected-meaning). (2) The owner's "Approve" confirmed the follow-ups through the helper in the worktree; the committed copies of these two were not updated, and the guard reads them as unconfirmed. The route would commit the worktree files, but the guard runs before the route.

## What would unblock it
Correct the delta spec through the plan route: shorten or split the two long requirements without changing their meaning, keeping every scenario, then re-run delivery review as review.dispose decides. Settle the two follow-ups so the guard sees them as confirmed (commit the follow-up files, or confirm them again for their targets).

## Remaining work
The whole completion: practice archive, archive, links, pre-integration check, completion entry, integration and cleanup. The acceptance entry 43 is uncommitted in the worktree and still holds.

---

# 45 · review disposition · review.dispose / pending

entry: 45
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: correct plan
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: blocker entry 44 (change.complete, ready-to-archive); the delta spec; plan-readiness rerun at 267b49236; main's test-suite-contract at 36e2b13e0
purpose: dispose of the completion blocker so the accepted change can archive
authority: the Owner direction section of this entry
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: blocker accepted: two spec requirements over 500 characters, split without changing meaning; reach plan, fidelity, bounded; the follow-up drafts commit with this route
of: blocker 44
coverage: bounded
reach: plan
round: 1

## Lines

### Blocker 44, point 1 · two merged requirements exceed 500 characters
of: blocker 44
- **Source**: change.complete, step ready-to-archive, completion worker 5762d915.
- **Assessment**: Verified. The delta's MODIFIED requirements "The testing guide defines which test-suite limits a project declares" (about 620 characters of requirement text) and "Test-suite limits only go down without an owner-approved planning decision" (about 555) exceed the strict validator's 500-character limit once merged; the accepted spec on `main` holds both under 500 (402 and 337). `openspec validate testing-standard --strict` on the delta and `plan-readiness` both pass at 267b49236, so the warning appears only in the merged-spec rehearsal. The correction changes no requirement, scenario, behaviour or proof: only how the requirement text is divided. Delivered code, rule, cards, templates and guide are untouched; done item 1 and acceptance entry 43 rest on none of the split wording.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: shorten or split each of the two requirements so that every requirement's text is under 500 characters, moving whole sentences into a new requirement where needed, with every SHALL and every scenario kept and no meaning changed; proof: `openspec-archive-rehearsal testing-standard` against the default branch passes strict validation, and `openspec validate --strict` and `plan-readiness` still pass.
- **Affected surfaces and authority**: `openspec/changes/testing-standard/specs/test-suite-contract/spec.md` only, and the plan task that applies and proves it. Authority: the meaning approved at bc55d3f7e and the execution approval at entry 23 ("Appprve"); a meaning-preserving wording correction (planning.protected-meaning, "Wording corrections").
- **Sequence impact**: none.

### Blocker 44, point 2 · two follow-ups read as unconfirmed
of: blocker 44
- **Source**: change.complete, step ready-to-archive, completion worker 5762d915.
- **Assessment**: Verified. The owner's "Approve" (acceptance entry 43) confirmed both with `osgk follow-up point`; the drafts in the worktree are `open`, the committed copies `unconfirmed`, and the guard reads the committed copies. This route commits this session's follow-up drafts, which settles the point; the guard's reading is a kit gap, noted as a follow-up for idea action-framework.
- **Disposition**: accepted; resolved by this route's commit, no correction to the change.
- **Class and reach**: fidelity; none.
- **Affected surfaces and authority**: the follow-up files only. Authority: acceptance entry 43, "Approve".

## Route
Correct plan, to change.write: point 1 reaches the plan (the spec delta), the earliest layer an accepted line reaches; point 2 needs no action beyond this route's commit. Coverage bounded. Then review.planning in context, execution, review.delivery in context, and change.complete; acceptance entry 43 is carried when the delivery review records `acceptance-invalidated: none`. No live execution to stop. No other open lines wait.

## Limitations
The exact character count the validator applies was not reproduced; the counts above are of the requirement text lines and agree with the validator's two warnings.

## Execution stop

execution stopped at 267b49236 (execution-stop at entry 45); stopped units: none; sessions closed: 5762d915-1419-45b7-9617-d43a80765b9f (worker)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 46 · review · change.write / pending

entry: 46
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: plan written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: disposition entry 45; the delta spec and tasks.md at 1de0268a8; archive rehearsals against 36e2b13e0
purpose: apply blocker 44 point 1: split the two long requirements without changing meaning
authority: none needed: the meaning approved at bc55d3f7e; execution approved at entry 23 ("Appprve")
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: two long requirements split, every sentence and scenario kept; task 6.1 proves the strict rehearsal; rehearsal now passes, readiness ready
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › specs; change › tasks; entry 45

## Coverage and rigor
Bounded (disposition 45): one spec file and tasks.md change; proposal and design are unchanged since bc55d3f7e. Verification: a meaning-preserving split, proved by a direct rehearsal.
reviewed commit: 1de0268a8 plus this route's edits

## Isolation
none (a self-check).

## Lines

### review-plan-fidelity · the split spec and the tasks
of: change › specs; change › tasks
- **Step and product**: review-plan-fidelity, the delta spec and tasks.md.
- **Reference**: disposition entry 45; the delta at 1de0268a8; main's accepted spec at 36e2b13e0.
- **Result**: pass. The second and third sentences of "The testing guide defines which test-suite limits a project declares" now form the added requirement "The rule and each project's guide state the limits", and the last sentence of "Test-suite limits only go down without an owner-approved planning decision" forms "This repository's check refuses raised limits"; each moved sentence is unchanged, the two modified requirements keep every scenario, and each added requirement has scenarios that restate only its own SHALLs. No requirement's text exceeds 500 characters (largest 484). The Specification result line names thirteen added requirements and why. Task 6.1 proves it and changes no file. Rehearsal against 36e2b13e0 with `--json`: before the split `specs-invalid` with two "very long" warnings; after it `passed`. `openspec validate --strict` and `plan-readiness` pass.

### incoming · Blocker 44, point 1 · two merged requirements exceed 500 characters
of: blocker 44; disposition 45
- **Result**: applied as above.

### incoming · Blocker 44, point 2 · two follow-ups read as unconfirmed
of: blocker 44; disposition 45
- **Result**: overtaken: nothing for the plan; the follow-up drafts are committed by a route.

### incoming · review 14 · plan-faithful · the live check's consent
of: review 14 line 1; disposition 15
- **Result**: overtaken: applied in entry 16 and carried out at entry 23; nothing here changes it.

### incoming · review 7 and review 33 · earlier routed lines
of: disposition 8; disposition 34
- **Result**: overtaken: applied in entries 9 and 35 and delivered; nothing here changes them.

### meaning-still-holds · the approved meaning
of: change › proposal; change › design
- **Result**: pass at 1de0268a8, against the proposal and design at bc55d3f7e: the split adds no behaviour and the specification impact is unchanged. Yes.

---

# 47 · review · review.planning / pending

entry: 47
kind: review
record: change-ledger
change: testing-standard
action: review.planning
route: plan passed
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the chain at plan commit 56bb44e03; disposition 45; change.write review 46
purpose: review the bounded plan correction for blocker 44 point 1 before execution
authority: execution approved at entry 23 ("Appprve"); meaning approved at bc55d3f7e
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: corrected plan passes at bounded coverage: two requirements split under 500 characters with meaning kept; task 6.1 proves the strict rehearsal; execute now, apart
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entry 46; change › specs; change › tasks

## Coverage and rigor
Bounded, set by disposition 45: only the delta spec's two split requirements, the Specification result line and task 6.1 changed; proposal and design are unchanged since bc55d3f7e (chain: changed since approval false). Verification: a meaning-preserving split of existing sentences, directly provable by the strict archive rehearsal; low risk, fully reversible. Only the checks the correction touched are repeated.
reviewed commit: 56bb44e0307c7dd59283747f6946dbc06c4a2bb5
baseline: 56bb44e0307c7dd59283747f6946dbc06c4a2bb5

## Isolation
none: a correction round, reviewed in context (rule review.isolation). The presiding session did not execute the delivery under review; this is the planner checking its own plan.

## Lines

### read-plan · the chain at the plan commit
of: entry 46
- **Result**: pass at 56bb44e03, against disposition 45: readiness trailer ready, openspec 1.14.1, 1 delta file rehearsed; no open lines routed here.

### objective-sound · unchanged
of: idea › intent
- **Result**: pass at 56bb44e03, against the intent: the correction touches no objective, done item or overlap.

### research-settled · unchanged
of: research › report
- **Result**: pass at 56bb44e03, against the research: no decision rests on new evidence.

### solution-follows · proposal and design unchanged
of: change › proposal; change › design
- **Result**: pass at 56bb44e03, against the proposal and design at bc55d3f7e: unchanged since approval.

### done-items-reached · task 6.1's proof
of: change › tasks
- **Step and product**: done-items-reached, task 6.1 at 56bb44e03.
- **Reference**: disposition 45's proof; done item 1.
- **Result**: pass. Task 6.1 names the strict rehearsal against the default and `openspec validate --strict` with the expected result (no `specs-invalid`, no warning for test-suite-contract). The planner's own rehearsal with `--json` against 36e2b13e0 returned `specs-invalid` with two "very long" warnings before the split and `passed` after it, so the proof discriminates. Done item 1's proof is otherwise unchanged.

### plan-faithful · the split requirements and the result line
of: change › specs; change › tasks
- **Step and product**: plan-faithful, the delta spec and tasks.md at 56bb44e03.
- **Reference**: the delta at 1de0268a8; the accepted spec at 36e2b13e0; the design's specification impact.
- **Result**: pass. Every SHALL sentence is kept word for word, only moved into the two added requirements; the modified requirements keep every scenario; the added scenarios restate only their requirement's SHALLs. The Specification result line names thirteen added requirements and the reason. (j): no new owner direction; the Execution direction section is unchanged; this is the planner checking its own plan. (k): task 6.1 adds or changes no test.

### envelope-and-sequence · within the envelope
of: change › design; change › tasks
- **Result**: pass at 56bb44e03, against the design's effect envelope: task 6.1 runs two local read-only checks; the change still fits sequence item 1.

### execute-now-or-hold · execute now
of: entry 23
- **Result**: execute now. The owner approved the meaning at bc55d3f7e and execution at entry 23; this fidelity correction stays inside that meaning, so the approval persists. Apart: this change had isolated reviews, so it is not simple and execution runs in a session of its own.

---

# 48 · evidence · change.execute / pending

entry: 48
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 699fab5e-f01a-4666-ac62-03f749387d12
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done
authority: none needed
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: task 6.1 done: The split spec `test-suite-contract` archives cleanly and the change validates strictly.
task: 6.1
outcome: done

## Number
none

## Claim
The split spec `test-suite-contract` archives cleanly and the change validates strictly.

## Command or observation
`./osgk openspec-archive-rehearsal testing-standard --default main` and `npx openspec validate testing-standard --strict`, run from the change's worktree at 66108b390. No file was changed.

## Result
passed. The rehearsal reported "archive rehearsal: passed", default 36e2b13e0, and "spec openspec/specs/test-suite-contract/spec.md: the merge matches the delta archived onto the default"; no `specs-invalid` and no warning. The strict validation printed "Change 'testing-standard' is valid". Both exited 0. Supported within tested conditions.

## Path or commit
none

## Verification
pass: both commands named by the task ran and met the task's proof (no `specs-invalid`, no warning, strict validation passes).

---

# 49 · evidence · change.execute / pending

entry: 49
kind: evidence
record: change-ledger
change: testing-standard
action: change.execute
route: tasks done
date: 2026-12-03
session: 699fab5e-f01a-4666-ac62-03f749387d12
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: 8873f69977075890ff80c238ab50d916ca317080
summary: tests run before the delivery commit: The delivery at this commit passes the checkers selected for the files it changes.
task: none
outcome: done

## Number
none

## Claim
The delivery at this commit passes the checkers selected for the files it changes.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` from the change's worktree, on the staged delivery (this pass adds only task 6.1's evidence entry and its tick; no code file changed in this pass, the delivered files of tasks 1–5 are those of the plan commit).

## Result
passed. All ten selected checkers reported ok (actions 240.2 s, complete 752.1 s, execute 65.4 s, framework 3.1 s, interface 113.9 s, measure 8.1 s, records 70.9 s, server 0.7 s, session 287.4 s, trace 0.7 s); total 385.7 s on 4 cores, "no failures". The run listed eleven units over their time budgets (for example complete:28 at 102.1 s against 90 s); these are time notes, not failures. Task 6.1 also ran `./osgk openspec-archive-rehearsal testing-standard --default main` and `npx openspec validate testing-standard --strict`, both passed (entry 48). Supported within tested conditions. The project's full declared pre-integration check was not run: change.complete runs it.

## Limitation
Over-budget timing notes are recorded and not acted on here.

## Verification
pass: the command exited 0 with no failures.

---

# 50 · review · review.delivery / pending

entry: 50
kind: review
record: change-ledger
change: testing-standard
action: review.delivery
route: delivery passed
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: delivery 080a0380e against baseline d5ba16afa; evidence entries 48 and 49; strict rehearsal rerun at 080a0380e
purpose: review the correction delivering task 6.1 (blocker 44, disposition 45)
authority: none needed
base: 8873f69977075890ff80c238ab50d916ca317080
summary: correction passes at bounded coverage: split spec archives under strict validation with no warning, meaning kept; no implementation file changed; acceptance stands
subject: specs and tasks; implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none
of: entries 48–49; change › specs; change › tasks

## Coverage and rigor
Bounded (disposition 45): since the baseline only the delta spec, tasks.md and the ledger changed; no implementation or document file. Verification: a word-for-word split of existing SHALL sentences, directly provable by the strict archive rehearsal.
reviewed commit: 080a0380ee3b898b16218d0fc046c983d781e64d
baseline: d5ba16afa8627a059f3f5aac185011ee1c69bec5

## Isolation
none: a correction round, reviewed in context (rule review.isolation). The presiding session did not execute the delivery; executor 699fab5e did.

## Lines

### read-delivery · the correction since d5ba16afa
of: entries 48–49
- **Result**: pass at 080a0380e, against the run block: three paths changed, all in the change folder; worktree clean; 13 of 13 tasks ticked.

### review-delivery · task 6.1 and the split spec
of: change › specs; change › tasks; entry 48
- **Step and product**: review-delivery, the delta spec and task 6.1 at 080a0380e.
- **Reference**: disposition 45; task 6.1's proof; the delta at d5ba16afa.
- **Result**: pass. The diff from d5ba16afa moves the two sentences unchanged into the added requirements "The rule and each project's guide state the limits" and "This repository's check refuses raised limits", with three new scenarios restating only those SHALLs; no scenario removed. Rerun here: `openspec-archive-rehearsal testing-standard --default 36e2b13e0 --json` reports `passed` with no "very long" warning (before the split it reported `specs-invalid` with two). The executor changed no file for task 6.1, as the task said. The pre-integration check is not run here.

### documents-match-plan · none changed
of: change › tasks
- **Result**: pass at 080a0380e, against the plan: the correction changes no delivered document; entry 42's documentation result stands.

### outcome-evidenced · done item 1
of: idea › intent; entries 42, 43, 48
- **Result**: pass at 080a0380e, against done item 1: the split keeps the spec's meaning, so the evidence entry 42 verified and the owner's acceptance in entry 43 cover is unchanged; acceptance-invalidated none. Entry 49's over-budget timings are notes, not failures.

---

# 51 · acceptance · change.complete / pending

entry: 51
kind: acceptance
record: change-ledger
change: testing-standard
action: change.complete
route: blocked
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: review entry 42 at the delivery commit d5ba16afa, evidence entries 24 to 41, the intent's done items and measures
purpose: the owner's acceptance of item 1 of coding-and-testing-standards and approval of completion
authority: "Approve"
base: 2749a46f7a8244c2e1b7fae19f124f5c61eb0454
summary: done item 1 accepted on the owner's reading; success 1 confirmed; completion approved
of: review 50; evidence 48, 49
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
- Done 1 (owner): accepted. The owner was asked on 2026-12-03 to read, at b6948e952, the installed rule (`./osgk rule verification.testing-standard`), the testing-guide template and `docs/testing.md`, and answered "Approve". Evidence: entries 24 to 32 and 37 to 41 (rule and cards installed, dagster-etl's rule mapped to levels in `evidence/measures.md`, the live check). Limitations as review entries 33 and 42 recorded them: case b's reviewer raised a minor finding item (k) does not name (point 2 failed, carried as a stated limitation, disposition entry 34); the $5 limit is met by token estimate only; group time-budget overruns under host load, no failures.
- Done 2, 3, 4 and 6: not applicable; they belong to later items of the sequence (items 3 and 4).
- Done 5: not applicable; delivered by item 2, change kit-checks-within-limits.

## Delivery commit
080a0380ee3b898b16218d0fc046c983d781e64d, review entry 50

## Approval
Carried from acceptance entry 43 (change.complete, no invalidated accepted claim: review entry 50 records acceptance-invalidated: none). The owner's words there: "Approve"

A yes to the ask that presented the evidence above and stated what it sets going: the archive, one commit, integration into `main`, and publication and cleanup under the balanced policy. The same answer took every recommendation presented: the seven unconfirmed follow-ups confirmed for their targets; raise the standard's adoption in the dagster-etl repository; remove the worktree `/tmp/ts-trial`; close executor session f2e71a4f-35e7-4204-bd13-841719354b3d; end the archived agents 12114711-3d88-4db1-923e-b29048cf6e88 and e81c34ee-8a2e-4d0f-9275-fffa5705491a; close this planner session 809e7599-7100-4e41-a9e3-ceb7a8152137 once cleanup has reported. No waiver.

## Realized
Not asked: items 3 and 4 of the sequence remain.

---

# 52 · blocker · change.complete / pending

entry: 52
kind: blocker
record: change-ledger
change: testing-standard
action: change.complete
route: blocked
date: 2026-12-03
session: 4636aade-d50d-4711-864b-5e3a7f4eae8b
source: change.complete ready-to-archive guard table; pre-integration check log in the change's practice-result store
purpose: archive the accepted change testing-standard
authority: acceptance entry 51 (owner: "Approve")
base: b77aa9ff0c702b2cd7cf1e302f44e555e00f0ad9
summary: pre-integration check failed: unit complete:28 failed under load; cause not established
task: none
step: ready-to-archive
of: acceptance 51; review 50
safety: no
stop: none

## What stopped
Step `ready-to-archive`: the practice archive guard ended `integration-check-failed` and the pre-integration gate ended `fail` on tree 54aea1bc5b555b1711bf0fe3ecb49aebccabc509 against default 36e2b13e0ac0080ec623f99bf6c32eaedde4c862. Nothing was archived or changed. All other guards passed: the tasks, the delta inventory, the links, spec drift (none) and the follow-ups (none open or unconfirmed). The failing unit is `complete` test 28, "change.complete --run and --status: the steps in one call" (106.5 s against a 90 s budget). The other checkers passed. The full run took 373.5 s against 360 s, at load 2.16 on 4 cores. Several units ran over budget (execute 79.9 s against 65 s, session:21, actions:7, others).

## What was tried
One run of the check, one wait inside `--run`. No retry: the cause is not established, and `recovery.bounded` allows no run for an unknown cause.

## Best explanation
Unverified: test 28 is the slowest `complete` unit, and it ran over its budget while other sessions loaded the host (load average 4 to 5 at the time of the next reading). It may have failed on its own time limit. The log keeps only the output tail, with no failure message for test 28, so a code defect in the delivery is not excluded.

## What would unblock it
Find the failure message of `complete` test 28 by running that unit alone, with the host quiet, then decide: if it is a timing failure under load, re-run the check; if it is a defect, correct it through `change.execute` and `review.delivery`. Or an exact owner waiver of the pre-integration check naming the change, the failing result, tree id 54aea1bc5b555b1711bf0fe3ecb49aebccabc509 and the risk.

## Remaining work
The `ready-to-archive` retry; the archive; links and the integration check; the completion entry; integration and cleanup.

---

# 53 · review disposition · review.dispose / pending

entry: 53
kind: review disposition
record: change-ledger
change: testing-standard
action: review.dispose
route: resume
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: blocker entry 52; the pre-integration check log in the practice-result store; a lone run of check-complete group 28 at b976ce90a
purpose: settle why the pre-integration check failed and where completion goes next
authority: the Owner direction section of this entry
base: 5eac1ee36b33ec89928f0ec2470d08604a04b7ab
summary: blocker accepted, cause load: complete test 28 is untouched by the change, passed on the same code at 102 s and alone at 81 s; no correction; resume change.complete on a quiet host
of: blocker 52
coverage: bounded
reach: none
round: none (not a correction route)

## Lines

### Blocker 52 · pre-integration check failed on complete test 28
of: blocker 52
- **Source**: change.complete, step ready-to-archive, worker 4636aade.
- **Assessment**: The check failed one group, `complete` 28 ("change.complete --run and --status: the steps in one call"), at 106.5 s against a 90 s budget, with the host at load 4 to 5 from other sessions; the kept log tail has no failure message. Verified: (1) the change touches none of the code test 28 exercises: `git diff 36e2b13e0 HEAD` is empty for `check-complete.mjs`, `lib/complete*.mjs`, `lib/practice-store.mjs` and `lib/check-background.mjs`, and complete-steps does not call readiness; the delivery's code is `readiness.mjs` and group 20 of `check-actions.mjs`. (2) The same code passed group 28 in the executor's run (entry 49, 102.1 s). (3) `node .openspec-kit/bin/check-complete.mjs --only=28` at b976ce90a, load 2.25 falling, passed: "ok 28 … (80949 ms)", 0 problems. (4) The group polls with wall-clock limits (`limitMs: 60000`, `settle` with 240 × 200 ms polls, timed integration-check fixtures), so its result depends on host load. Best explanation: a load-sensitive failure of a test the change does not touch, not a defect of the delivery. Limitation: the failing assertion's message was not kept, so this is an inference, not an observed cause.
- **Disposition**: accepted as a blocker; no correction to the change. The pre-integration check is to be run again once the host is quiet (load now 1.2), a new condition with a known cause, as the blocker's own unblock condition says (`recovery.bounded`). If it fails again on the same group with the host quiet, the cause is not load, and completion stops again by the blocked route for a real diagnosis; no third run.
- **Class and reach**: fidelity; none; change.complete by resume.
- **Affected surfaces and authority**: none changed. Authority: acceptance entry 51 (owner: "Approve"), carried from entry 43; completion approved, nothing new asked.

## Route
resume to change.complete, the action that raised the blocker: no accepted line reaches an earlier layer and no owner decision is needed. Coverage bounded. No live execution. No other open lines on this change. The test's load sensitivity and the log tail that drops a failing group's message belong to the kit's own checks, not to this change; the planner offers them to the owner as a follow-up after completion, so that an unconfirmed follow-up does not block this archive.

## Limitations
The failure message of the failed run was not recovered; the cause rests on the evidence above.

---

# 54 · completion · change.complete / pending

entry: 54
kind: completion
record: change-ledger
change: testing-standard
action: change.complete
route: archived
date: 2026-12-03
session: 4636aade-d50d-4711-864b-5e3a7f4eae8b
source: the step outputs of change.complete for change testing-standard
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 51
base: a3e0fda1b3134024efc2be6e2904b3b86b0f4777
summary: change testing-standard archived at openspec/changes/archive/2026-12-03-testing-standard; pre-integration check: reused from 7116a94e854b7b57c64593c3e214d070af2a77e1, on the integrated tree 7116a94e854b7b57c64593c3e214d070af2a77e1 (identical-tree)
pending: 2, 3

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change testing-standard; branch change/testing-standard; tip at entry a3e0fda1b3134024efc2be6e2904b3b86b0f4777. Delivery commit accepted: 080a0380ee3b898b16218d0fc046c983d781e64d (review.delivery entry 50). Default tip read for the practice archive: 36e2b13e0ac0080ec623f99bf6c32eaedde4c862; for the last pre-integration check: 36e2b13e0ac0080ec623f99bf6c32eaedde4c862.

## Practice archive and corrections
Practice archive: passed at a3e0fda1b3134024efc2be6e2904b3b86b0f4777 on the default 36e2b13e0ac0080ec623f99bf6c32eaedde4c862; archive path openspec/changes/archive/2026-12-03-testing-standard; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/testing-standard/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-03-testing-standard. Synchronized specs: openspec/specs/distribution-boundary/spec.md, openspec/specs/governance-framework/spec.md, openspec/specs/kit-self-governance/spec.md, openspec/specs/openspec-runtime-integration/spec.md, openspec/specs/repository-test-limits/spec.md, openspec/specs/test-suite-contract/spec.md, openspec/specs/toolkit-installation/spec.md; the comparison with the practice archive's saved digests passed. Links: verified from the archived location (0 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 7116a94e854b7b57c64593c3e214d070af2a77e1 (default declaration: pass). Integrated tree 7116a94e854b7b57c64593c3e214d070af2a77e1 (checked tree 7116a94e854b7b57c64593c3e214d070af2a77e1): pre-integration check: reused from 7116a94e854b7b57c64593c3e214d070af2a77e1, on the integrated tree 7116a94e854b7b57c64593c3e214d070af2a77e1 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 36e2b13e0ac0080ec623f99bf6c32eaedde4c862; mode: publishing.

## Success measures
1. Success 1: a small project adopts the first rung with no new tooling — confirmed: at completion
   Confirmed: at acceptance, the owner approved item 1 on reading the installed rule, the testing-guide template and `docs/testing.md` (acceptance entries 43 and 51), and the live check's two cases ran with no new tooling at the first rung (evidence entries 37 to 41).
2. Success 2: a dagster-etl runtime change after the refactoring path has been used needs far fewer review rounds and less time than before — confirmed: in real u…
   Pending: needs a dagster-etl runtime change made after the refactoring path (item 4 of the sequence) has been used; real use will show the review rounds and time against the earlier baseline in `evidence/measures.md`. Read when item 4 has been used on a dagster-etl change.
3. Success 3: everyday test runs stay within their limits with several agents at once, on existing hardware — confirmed: in real use
   Pending: needs real use with several agents at once on existing hardware. This completion's own checks showed group time-budget overruns under host load (the full run 373.5 s against 360 s, load 2.16 to 5 with other sessions running), so it is read from everyday runs once the host is shared, after items 3 and 4 land.
(the measures are listed by change.complete; write each result)

## Recovery
Re-entry after blocker entry 52 (the first pre-integration check failed on group complete:28 with the host loaded, cause not established). Disposition entry 53 (route resume to change.complete) accepted the cause as host load: the change touches none of the code that test exercises, the same group passed in evidence entry 49, and a lone run at b976ce90a passed (`check-complete.mjs --only=28`, 81 s, 0 problems). The earlier run had applied nothing: no archive, link or spec change. This run started a new check at a3e0fda1b with the host quiet (load 0.80); it passed on tree 7116a94e854b7b57c64593c3e214d070af2a77e1, and this run completed the judgment rows, the archive (13 requirements added, 3 modified, none removed or renamed), the links and this entry.
