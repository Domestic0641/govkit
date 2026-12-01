# Change ledger · change kit-breaking-defect-fixes · `openspec/changes/kit-breaking-defect-fixes/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: kit-breaking-defect-fixes
action: change.propose
route: meaning written
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: idea action-framework at ideas 79c000891
purpose: record where this change came from
authority: owner: "Approve"
base: 79c000891faa9e17eab1f0235cc92d7bfb2e8484
summary: sequence item 3 (urgent kit defect fixes) of idea action-framework
idea: action-framework
item: 3. Urgent kit defect fixes

## Idea
action-framework at `ideas` commit 79c000891: intent version 3 (idea.md entry 3), research entries 1, 3, 5 to 13, sequence version 5 (idea.md entry 5); research review ledger entry 3.

## Roadmap item
Item 3, Urgent kit defect fixes, of sequence version 5 at `ideas` commit 79c000891. Dependencies met: item 2 delivered (change `change-measurement-report`); change `kit-checks-within-limits` merged at 71a728a6e. The item's open questions are settled: the completion step's shape is decision 3 of the design (background check), with a return to the owner if it grows; the re-timing after the merge was run on 2026-12-01 (full check 261 s, check-execute alone 37 s). Inherited constraints: no approval point, isolation rule, record or archive format weakened; test runs within the test-run budget. The sequence has no review entry of its own beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: kit-breaking-defect-fixes
action: change.write
route: plan written
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: the plan in the worktree at 2d3d0e282
purpose: self-check the plan against the approved meaning
authority: none needed
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: plan written; two local corrections; meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
execution-approved: yes
of: change › tasks v1, change › drafts v1

## Coverage and rigor
Coverage new: the plan's first write, no baseline. Rigor Focused: seven bounded defects in known code, each with a direct check case; the one uncertain shape (the background check, design decision 3) is planned concretely in tasks 3.1 and 3.2 and stays within one task group, so the design's return-to-owner condition does not trigger. Round 1 of the count.
reviewed commit: 2d3d0e282 (approval commit) with the uncommitted plan in the worktree

## Isolation
none: a self-check of change.write; the independent review is review.planning's.

## Lines

### plan-documentation · the drafted framework.md edits
of: change › drafts v1
- **Step and product**: plan-documentation; `drafts/framework-edits.md`, edits 1 to 6.
- **Reference**: the design's Documentation line (review.dispose round count and --continue, change.complete ready-to-archive and blocked route, the hand-off, reviewer-dispatch) and rule docs.one-owner (framework.md the canonical owner, cards and the AGENTS.md block rendered).
- **Result**: corrected: the hand-off contract had no drafted edit; Edit 6 added and task 5.1 applies it (1 attempt). The blocked route's entry requirement is already the default blocked-route rule, so no framework text is drafted for it; the delivery-tests merge is Edit 3.

### write-plan · tasks against the proposal and design
of: change › tasks v1
- **Step and product**: write-plan; `tasks.md` groups 1 to 8.
- **Reference**: design decisions 1 to 7, the intent's done items (idea.md entry 3), plan-readiness, rule work.task-size, the test-run budget.
- **Result**: corrected: task 1.2's wording tripped readiness check 4b by naming the delivery gate's action literally; reworded with no change of meaning (1 attempt). Each decision maps to one group (1→1, 2→2, 3→3, 4→4, 5→5, 6→6, 7→7); group 8 renders, runs the changed checks once and records the done items. Realisations recorded, adding no meaning: decision 6's per-item filter needs a source, realised as an optional `done-items:` line on a sequence item (absent: all items, as today); decision 4's "route check" realised as a `default-not-merged` refusal at `tasks done`; decision 2's follow-up commit realised by origin/for matching across sessions. Run budget estimated at 30 minutes, within rule 4.

### meaning-still-holds · the approved meaning after planning
of: change › proposal and design at 2d3d0e282
- **Step and product**: meaning-still-holds.
- **Reference**: the proposal and design as approved.
- **Result**: pass: nothing found undermines the design; decision 3 fits one task group.

## Limitations
The code was read at the functions named, not run; the exact checker group numbers for new cases are left to the executor through `check-all --list`. The follow-up drafts this change takes are partly uncommitted in the primary checkout (defect 2 itself); task 2.4 covers the cause, not those files.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: kit-breaking-defect-fixes
action: review.planning
route: findings
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: the planning chain at plan commit 9e7c0ec60
purpose: independent review of the plan before execution
authority: owner, 2026-12-01: "Approve"
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: isolated plan review: 6 open findings (2 reach the meaning)
subject: proposal and design, specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v1, change › drafts v1, proposal and design at 2d3d0e282

## Coverage and rigor
Coverage new: the first plan review, no baseline. Rigor Focused: seven bounded kit defects in known code, each with a direct check case; moderate risk in the background pre-integration check (decision 3) and the change.execute route check (decision 4), both reversible. Round 1.
reviewed commit: 9e7c0ec6063205d3b60acaea09b4e8ba02105692
baseline: 9e7c0ec6063205d3b60acaea09b4e8ba02105692 (the plan commit; coverage new)

## Isolation
Isolated in review.worker (rule review.isolation: the first plan review, rigor Focused). Selection source: role and tier through model-roles, this change's `model-roles.yaml` layer (planner default tier). Selected and requested pair: claude-bridge/claude-opus-5-5 medium; the dispatch reports the same pair, which is the selection, not an independent observation, so the actual pair is unknown. Reviewer session 8ec67235; result saved 2026-12-01T03:48:53Z; post-check: the repository is unchanged. Validation flagged one format problem (the limitations line names no step); decision: usable, that line taken as this entry's Limitations. Containment: read-only by provider configuration plus the post-check, not a sandbox. The presiding session did not execute any delivery.

## Lines

### objective-sound · the intent the plan rests on
of: idea › intent v3
- **Step and product**: objective-sound, at 9e7c0ec60.
- **Reference**: intent v3, the idea summaries, the active changes.
- **Result**: pass (reviewer finding 1); the reviewer could not read the ideas branch; the presiding agent checked the idea summaries and active changes in the run block and `active-change-paths` at change.propose.

### research-settled · research entries behind the decisions
of: research reports 5 to 13
- **Step and product**: research-settled.
- **Reference**: research entries 11 to 13 and the intent's open questions.
- **Result**: pass (reviewer finding 2).

### solution-follows · decision 4, merge the default before the delivery tests
of: design at 2d3d0e282, decision 4
- **Step and product**: solution-follows, envelope-and-sequence.
- **Reference**: `lib/execute.mjs` scopeCheck (lines 150-152), rule recovery.mechanical-resolution (framework.md 3116), the design's effect envelope.
- **Result**: open. Claim: a real merge of the default into the change branch makes `tasks done` refuse out-of-scope for every path main changed, conflicts with the one-default-update rule, and brings in paths the envelope does not cover; a non-mutating trial merge (git merge-tree) at the tests entry was not weighed and would show the clash without changing history or scope. Evidence: reviewer finding 7. Confidence high for the scope conflict. Smallest remedy: redesign decision 4 as a trial merge check that reports a clash as a blocker; owner confirms. Affected surface: design decision 4, drafts Edit 3, task 4.1.

### done-items-reached · done items and planned proofs
of: change › tasks v1, task 8.3
- **Step and product**: done-items-reached.
- **Reference**: intent v3 done items.
- **Result**: pass (reviewer finding 4).

### plan-faithful · task 1.2 delivery reset
of: change › tasks v1, task 1.2
- **Step and product**: plan-faithful.
- **Reference**: rule review.correction-routing ("the first review of a complete delivery"), design decision 1.
- **Result**: open. Claim: task 1.2 resets at any delivery-gate review later than the last disposition, so each delivery rework round resets to 1 and the limit never fires. Evidence: reviewer finding 8. Confidence high. Smallest remedy: reset only at the first delivery-gate review after the latest plan commit that passed review; add a case with two delivery rework rounds expecting round 3 refused `round-limit`. Affected surface: task 1.2, drafts Edit 2.

### plan-faithful · decision 6 done-items field
of: change › tasks v1, tasks 6.1 and 6.2; design file list
- **Step and product**: plan-faithful, solution-follows.
- **Reference**: design decision 6 and its file list; framework.md readiness contract (lines 699-700).
- **Result**: open. Claim: the `done-items:` field is a new record-format element outside the design's file list (`.openspec-kit/templates/`), with no framework edit for readiness check 4 and nothing telling `idea.propose-sequence` to write it, so the defect would recur. Evidence: reviewer finding 9. Confidence high. Smallest remedy: a meaning correction adding the templates path, a draft edit of readiness check 4 and the sequence item fields, and an instruction to `idea.propose-sequence` to write the field. Affected surface: design decision 6 and file list, tasks 6.1 and 6.2, drafts.

### plan-faithful · task 8.1 AGENTS.md regeneration
of: change › tasks v1, task 8.1
- **Step and product**: plan-faithful.
- **Reference**: `openspec/specs/kit-self-governance/spec.md` line 16 (entry files equal the default on a change branch).
- **Result**: open. Claim: regenerating the AGENTS.md block on the change branch breaks an accepted requirement; completion regenerates it. Evidence: reviewer finding 10. Confidence high. Smallest remedy: drop the AGENTS.md write from task 8.1. Affected surface: task 8.1.

### plan-faithful · task 2.4 new refusal
of: change › tasks v1, task 2.4
- **Step and product**: plan-faithful.
- **Reference**: design decision 2 ("lists any it could not").
- **Result**: open. Claim: the `follow-up-drafts-left (stop)` refusal goes beyond decision 2 and could stop a change after integration effects. Evidence: reviewer finding 11. Confidence medium. Smallest remedy: list and warn only. Affected surface: task 2.4.

### plan-faithful · the model-roles layer
of: change › model-roles.yaml; design Execution direction
- **Step and product**: plan-faithful (j).
- **Reference**: the owner's direction "Opus low for planning , opus meidum for review and sonnet medium for execution".
- **Result**: open. Claim: the layer sets the planner role's default to Opus medium so reviews get medium; any later planner session for this change would also run medium, which the Execution direction does not disclose. Evidence: reviewer finding 12. Confidence medium. Smallest remedy: disclose the side effect in the Execution direction (the kit that runs is main's until this change merges, so the layer stays until then). Affected surface: design Execution direction, model-roles.yaml.

### envelope-and-sequence · effects and sequence fit
of: design effect envelope; sequence v5 item 3
- **Step and product**: envelope-and-sequence.
- **Reference**: the effect envelope, sequence v5 item 3.
- **Result**: open only through the decision 4 line above; otherwise pass (reviewer finding 6).

## Limitations
The reviewer had no git access: it did not read the ideas branch, the follow-up notes or the approval-commit diff, and read the code only at the functions the tasks name (not `session.mjs` hand-off, `action.mjs` routes or most of `complete-steps.mjs`). Minor, not raised: task 2.3 cites `complete-route.mjs` line 58 as a waiver reader of the acceptance entry; it reads the drafted completion entry, a pattern only.

---

# 4 · review disposition · review.dispose / revise meaning

entry: 4
kind: review disposition
record: change-ledger
change: kit-breaking-defect-fixes
action: review.dispose
route: revise meaning
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: review entry 3 lines 3, 5 to 10; design, tasks, drafts at 5c6abce2d; lib/execute.mjs scopeCheck
purpose: dispose of the first isolated plan review's findings
authority: none needed
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: all six findings accepted; decisions 4 and 6 reach the meaning; four plan corrections ride along
of: review 3 lines 3, 5, 6, 7, 8, 9, 10
reach: meaning
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
Round 1 of the count opened by the first plan review (entry 3). The limit was not reached.

## Lines

### Decision 4, merge the default before the delivery tests
of: review 3 line 3
- **Source**: review.planning, solution-follows (isolated reviewer finding 7).
- **Assessment**: Verified. `scopeCheck` diffs the worktree against the plan commit (`lib/execute.mjs` line 155), so a real merge of main makes every path main changed count as out of scope. Edit 3 also widens rule recovery.mechanical-resolution without amending it, and goes beyond the effect envelope. A non-mutating trial merge (`git merge-tree --write-tree`) at the tests entry shows the same clash and changes no history or scope. It was not weighed.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose. Proposed realisation: decision 4 becomes a trial-merge check at the tests entry that reports a conflict as a blocker and merges nothing.
- **Affected surfaces and authority**: design decision 4 and envelope, drafts Edit 3, task 4.1. Needs the owner's approval at change.propose.
- **Sequence impact**: none. Item 3's result is unchanged.

### Task 1.2 delivery reset
of: review 3 line 5
- **Source**: review.planning, plan-faithful (finding 8).
- **Assessment**: Verified against rule review.correction-routing: only the *first* review of a complete delivery starts a count. Task 1.2 resets at every delivery review, so the limit never fires.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Reset only at the first delivery review after the latest plan commit that passed review. Add a case with two delivery rework rounds that expects the round-limit refusal at round 3.
- **Affected surfaces and authority**: task 1.2, drafts Edit 2. Within the approved meaning (decision 1).
- **Sequence impact**: none.

### Decision 6 done-items field
of: review 3 line 6
- **Source**: review.planning, plan-faithful and solution-follows (finding 9).
- **Assessment**: Verified. The design's file list omits `.openspec-kit/templates/`. No draft edits readiness check 4 (framework.md around line 700), and nothing makes idea.propose-sequence write the field, so the defect recurs for every later item.
- **Disposition**: accepted.
- **Class and reach**: substance (a new record field); meaning; change.propose. Proposed realisation:
  - add the templates path to the file list;
  - draft edits for readiness check 4 and the sequence item fields;
  - idea.propose-sequence writes `done-items:`;
  - existing sequences keep the current behaviour (all done items) until a revision adds the field.
- **Affected surfaces and authority**: design decision 6 and file list, tasks 6.1 and 6.2, drafts. Owner approval at change.propose.
- **Sequence impact**: none.

### Task 8.1 AGENTS.md regeneration
of: review 3 line 7
- **Source**: review.planning, plan-faithful (finding 10).
- **Assessment**: Verified. Task 8.1 runs `agents-block.mjs write` on the change branch, which is against requirement kit-self-governance line 16. Completion regenerates the block.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Drop the write from task 8.1.
- **Affected surfaces and authority**: task 8.1. Approved meaning.
- **Sequence impact**: none.

### Task 2.4 new refusal
of: review 3 line 8
- **Source**: review.planning, plan-faithful (finding 11).
- **Assessment**: Decision 2 says to commit the drafts and list any that could not be committed. A stop refusal goes beyond that.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. List and warn only.
- **Affected surfaces and authority**: task 2.4. Approved meaning.
- **Sequence impact**: none.

### The model-roles layer
of: review 3 line 9
- **Source**: review.planning, plan-faithful (finding 12).
- **Assessment**: The layer raises the planner role to medium so that reviews get medium. Later planner sessions for this change would also run at medium. The Execution direction does not say so.
- **Disposition**: accepted. The design's Execution direction discloses the side effect, and the planner returns to low once task 7.1 lets the review keys carry medium.
- **Class and reach**: fidelity; meaning (the design text); change.propose, carried with the corrections above.
- **Affected surfaces and authority**: design Execution direction, model-roles.yaml. The owner's model direction stands.
- **Sequence impact**: none.

### Effects and sequence fit
of: review 3 line 10
- **Source**: review.planning, envelope-and-sequence (finding 6).
- **Assessment**: This is open only through decision 4.
- **Disposition**: accepted, resolved by the decision 4 correction.
- **Class and reach**: substance; meaning.
- **Affected surfaces and authority**: as for decision 4.
- **Sequence impact**: none.

## Owner direction
none.

## Route
revise meaning → change.propose, the earliest layer reached (decisions 4 and 6). Coverage is bounded: the correction changes two decisions and leaves the result and framing unchanged. change.propose asks the owner to approve the two meaning changes and then carries the plan lines (task 1.2, task 8.1, task 2.4) into change.write. No live execution.

## Limitations
The trial-merge alternative was not run. It has not been checked whether review.correction-routing appears in the AGENTS.md block.

## Execution stop

this session's own unit prioritise was executing here at 5c6abce2d: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 5 · review · change.write / pending

entry: 5
kind: review
record: change-ledger
change: kit-breaking-defect-fixes
action: change.write
route: plan written
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: design at 4a671066d; tasks and drafts at 9e7c0ec60; disposition 4
purpose: carry the approved meaning correction and the accepted plan lines into the plan
authority: owner, 2026-12-01: "Yes"
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: plan corrected for disposition 4; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: yes
of: change › tasks v2, change › drafts v2; disposition 4

## Coverage and rigor
Bounded: the surfaces that disposition 4 names (tasks 1.2, 2.4, 4.1, 6.2, 8.1; drafts Edit 3 and new Edit 7), checked against design decisions 4 and 6 as re-approved. Rigor Focused, as in entry 3. Round 1 of the count opened by entry 3.
reviewed commit: the change.write route's commit (on base 4a671066d)

## Isolation
none (a self-check).

## Lines

### plan-documentation · drafts Edit 3 and Edit 7
of: change › drafts v2
- **Step and product**: plan-documentation. Edit 3 is now an insertion describing the trial merge. Edit 7 adds the `done-items:` instruction to idea.propose-sequence, to the sequence entry description and to readiness check 4.
- **Reference**: design decisions 4 and 6 at 4a671066d.
- **Result**: pass. The anchors were checked in framework.md (lines 486, 700 and 3529), and the proof strings occur 0 times now.

### write-plan · tasks applying disposition 4
of: change › tasks v2; disposition 4 lines
- **Step and product**: write-plan.
  - Task 1.2: resets only at the first delivery review after a passed plan, with a two-rework case expecting `round-limit`.
  - Task 2.4: lists and warns, with no refusal.
  - Task 4.1: rewritten as a trial merge with `default-conflict`; it never merges.
  - Task 6.2: adds the template line and Edit 7.
  - Task 8.1: no AGENTS.md write.
- **Reference**: disposition 4; the design's Execution direction (the side effect is now disclosed; the owner direction is none).
- **Result**: corrected. Task 6.2's proof greps were simplified to avoid nested backticks (1 attempt).

### review-plan-fidelity · the plan as a whole
of: change › tasks v2
- **Step and product**: review-plan-fidelity, sound plan (a) to (e).
- **Reference**: the proposal and design at 4a671066d; intent v3 done items.
- **Result**: pass. No proof item was removed except under the accepted lines; task 4.1's old ancestry proof was replaced by the trial-merge cases, per the meaning correction. The budget estimate is unchanged at about 30 minutes.

### meaning-still-holds · the meaning
of: design at 4a671066d
- **Step and product**: meaning-still-holds.
- **Reference**: the design as re-approved.
- **Result**: pass (yes).

## Limitations
The plan's proofs were not run. That `git merge-tree --write-tree` exits non-zero on conflict was taken from git's documentation and not tried here.

---

# 6 · review · review.planning / pending

entry: 6
kind: review
record: change-ledger
change: kit-breaking-defect-fixes
action: review.planning
route: plan passed
date: 2026-12-01
session: 9a94f546-afd6-48fd-9f37-1f98b58a1d8f
source: the planning chain at plan commit da8ab9f90; disposition 4; review 3
purpose: bounded recheck of the corrected plan before execution
authority: owner, 2026-12-01: "Yes"
base: 879e3f4ccd482d5fd93f14bbfb69cee463f04b1f
summary: bounded recheck: every disposition-4 correction carried; no open line; execute now
subject: proposal and design, specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2, change › drafts v2, design at 4a671066d; review 3 lines 3, 5-10

## Coverage and rigor
Bounded (set by disposition 4). Baseline: 9e7c0ec60, reviewed in isolation by entry 3. Only the surfaces disposition 4 changed are rechecked: design decisions 4 and 6, the file list, the Execution direction, tasks 1.2, 2.4, 4.1, 6.2 and 8.1, and drafts Edit 3 and Edit 7. Rigor Focused, as before. Round 1 of the count opened by entry 3, now rechecked after one correction.
reviewed commit: da8ab9f90fd74e545a4cabc03e933cc0827aff1b
baseline: 9e7c0ec6063205d3b60acaea09b4e8ba02105692

## Isolation
In context (a correction round, rule review.isolation). The presiding planner checks its own corrected plan. It has executed nothing.

## Lines

### objective-sound · the intent
of: idea › intent v3
- **Step and product**: objective-sound at da8ab9f90.
- **Reference**: entry 3, line 1.
- **Result**: pass. The correction did not touch it, so entry 3's result stands.

### research-settled · the research
of: research reports 5 to 13
- **Step and product**: research-settled.
- **Reference**: entry 3, line 2.
- **Result**: pass. Unaffected.

### solution-follows · decisions 4 and 6
of: design at 4a671066d; review 3 line 3; disposition 4
- **Step and product**: solution-follows.
- **Reference**: disposition 4; the owner's "Yes" to the corrected meaning.
- **Result**: pass.
  - Decision 4 is now a trial merge that writes nothing. Checked here: `git merge-tree --write-tree` exited 1 and named the conflicting file on a two-branch conflict.
  - The rejected path and its reason are recorded.
  - Decision 6 now covers the template, the framework contract and idea.propose-sequence. Existing sequences are unchanged, as stated.
  - The proposal and design match the approval commit.

### done-items-reached · done items
of: change › tasks v2, task 8.3
- **Step and product**: done-items-reached.
- **Reference**: intent v3.
- **Result**: pass. Task 8.3 is unchanged. The new proofs (tasks 1.2(b) and 4.1(a)/(b)) are planned, not observed.

### plan-faithful · the corrected tasks and drafts
of: change › tasks v2, drafts v2; review 3 lines 5-9
- **Step and product**: plan-faithful.
- **Reference**: disposition 4's realisations; spec kit-self-governance.
- **Result**: pass.
  - Task 1.2 resets only at the first delivery review after a passed plan. It has a case with two rework rounds that expects `round-limit`.
  - Task 2.4 only warns.
  - Task 4.1 never merges and proves `scopeCheck` is unaffected.
  - Task 6.2 carries the template line and Edit 7 (a)–(c). The anchors exist at framework.md lines 486, 700 and 3529.
  - Task 8.1 no longer writes AGENTS.md.
  - The Execution direction discloses the model-layer side effect. The owner's words are quoted and kept apart from the planner's realisation. The `Executor pair:` line is unchanged.
  - Disposition 4 has no Owner direction to carry.

### envelope-and-sequence · effects and sequence fit
of: design effect envelope; sequence v5 item 3; review 3 line 10
- **Step and product**: envelope-and-sequence.
- **Reference**: rule roadmap.relationship (printed at disposition 4).
- **Result**: pass. The trial merge adds no effect beyond local reads. The envelope is unchanged and the change still fits item 3.

### execute-now-or-hold · execute now
of: change ledger entry 1 (origin); change.propose approval at 4a671066d
- **Step and product**: execute-now-or-hold.
- **Reference**: the owner's "Approve" and "Yes" (no "plan only"); dependencies met (item 2 delivered).
- **Result**: execute now, apart. The change is not simple, because it had an isolated review.

## Limitations
Nothing was executed. The trial-merge check was tried only on a scratch repository. Surfaces outside the correction were not rechecked, by bounded coverage.
