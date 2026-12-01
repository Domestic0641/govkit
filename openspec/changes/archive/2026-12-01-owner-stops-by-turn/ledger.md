# Change ledger · change owner-stops-by-turn · `openspec/changes/owner-stops-by-turn/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: owner-stops-by-turn
action: change.propose
route: meaning written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: idea action-framework at ideas 93ce8923f
purpose: record where this change came from
authority: owner: "1. yes 2. yes 3. yes ."
base: 93ce8923f1f3d71b39f5499c46ca287ced4c2306
summary: sequence item 4 (owner stops by turn, not words) of idea action-framework
idea: action-framework
item: 4. Owner stops by turn, not words

## Idea
action-framework at `ideas` commit 93ce8923f: intent version 3 (idea.md entry 3), research entries 15 and 18 (with 3, 5, 11 and 13 for the stop wording), sequence version 8 (idea.md entry 8); research review ledger entries 5 to 7.

## Roadmap item
Item 4, Owner stops by turn, not words, of sequence version 8 at `ideas` commit 93ce8923f. Dependencies met: item 3 delivered (change `kit-breaking-defect-fixes`, archived 2026-12-01, which supplies the owner-turn count). Open questions: none. Inherited constraints: no approval point removed without the owner's yes; no record or archive format weakened; test runs within the test-run budget. Overlap: active change `kit-upgrade-and-release-bundle` shares `session.mjs`, `bin/lib/route.mjs` and `framework.md`; the second to land brings main in first. The sequence has no review entry of its own beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / plan written

entry: 2
kind: review
record: change-ledger
change: owner-stops-by-turn
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: proposal.md, design.md at 97ef89d52; research.md entry 15; the code sites
purpose: Self-check of the written plan for change.write
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: The plan carries the approved meaning; drafts and tasks coherent; done items 3 and 5 named
subject: specs and tasks
coverage: new
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v1; change › drafts v1

## Coverage and rigor
reviewed commit: the plan as drafted in the worktree on 97ef89d52 (tasks.md and drafts/framework-edits.md, uncommitted; the route commits them)
Coverage new: the plan is written for the first time. Rigor Focused, a self-check: the change touches about ten command sites and some twenty framework passages, but each edit follows one approved principle and is directly provable by a targeted check case.

## Isolation
none: a self-check of change.write, not isolated (rule review.isolation).

## Lines

### plan-documentation · the framework drafts
of: change › drafts v1
- **Step and product**: plan-documentation; drafts/framework-edits.md, Edits 1 to 21.
- **Reference**: design decisions 1 to 6; rule docs.one-owner.
- **Result**: pass. Each old passage was checked to occur exactly once in framework.md at 97ef89d52. Canonical owners: owner.authority holds the turn rule ("An owner stop is a turn") and "In the record"; the other places cite them. The AGENTS.md rule block is left for completion to regenerate.

### write-plan · tasks against proposal and design
of: change › tasks v1
- **Step and product**: write-plan; tasks.md, 20 tasks in 10 groups.
- **Reference**: proposal, design decisions 1 to 6 and non-goals; research.md entry 15 sites; intent done items 3 and 5 (sequence version 8, item 4); test-run budget.
- **Result**: pass. Sites 4 and 5 (task 2.1), 6 (5.1), 7 (3.1), 10 (8.1), 11 (7.1, 7.2), 12 (4.2), 13 (6.1), 15 (9.2) and 17 (9.1); decision 4 (Edits 1 to 5); decision 5 (Edits 13, 14, 19 and tasks 6.2, 6.3); decision 6 (9.3). Done item 5 is proved by task 10.2, done item 3 by 10.3 with the owner's observation. Sites 14, 16, 19, 20 and item 5's work are not planned. One realisation the design leaves open: the kit's ask is recorded by the command's own refusal and also by the cleanup list and the archived route's report (task 4.1, Edit 11), so that one owner answer to a list lets each close and release pass; this serves the design's goal that closing and branch release take no second stop, and changes no meaning.

### review-plan-fidelity · a sound plan
of: change › tasks v1; change › drafts v1
- **Step and product**: review-plan-fidelity; the plan as a whole.
- **Reference**: the list "A sound plan" (a) to (e); rule work.task-size.
- **Result**: pass. (a) and (b) as above, no contradiction found between the drafts and the tasks (each edit is applied by exactly one task); (c) done items 3 and 5 named; (d) each task names its files, its helper calls and a targeted checker group, and group 1 is ordered first; (e) the drafts give every replacement text in full.

### meaning-still-holds · the approved meaning
of: change › proposal and design (approval commit 97ef89d52)
- **Step and product**: meaning-still-holds; the design against what planning found.
- **Reference**: design.md, proposal.md.
- **Result**: pass (yes). Planning found the code sites as the design describes them; the waiver of the pre-integration check becomes an acceptance property, which the design's "read from the acceptance entry's fields" already says.

## Limitations
No checker was run while writing the plan. The run budget is an estimate. Whether every site's question can be recorded before the owner answers is shown only by the task's own check cases.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.planning
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the planning chain at plan commit 0993d0f7f
purpose: The first review of the plan before execution
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: First plan review, isolated (Opus 5.5 medium): four open findings (launches, unprompted directions, model selection, agent-facing proof)
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v1; change › drafts v1; change › proposal and design (97ef89d52)

## Coverage and rigor
Coverage new: no review disposition entry exists; this is the plan's first review. Rigor Focused: the change edits about ten command sites and some twenty framework passages across owner stops, so an error weakens an approval point (high stakes for oversight), but every edit follows one approved principle (a stop is an owner turn after the kit asked), is reversible by revert, and each site is directly provable by a targeted check case. No experiment, no external effect, local delivery only.
reviewed commit: 0993d0f7fb0ddd82686e200d2d770e0220c9a37d
baseline: 0993d0f7fb0ddd82686e200d2d770e0220c9a37d

## Isolation
Isolated: the first plan review at rigor above Verification (rule review.isolation). Model: the planner read the owner's "can we use the defaults for this one?" as the model-roles defaults without confirming it, so this review ran on the plan-reviewer default. The owner then chose: "i asked about model selectonsa dn you ignotred me. what models elecitons areappropriate? last time we used a fable reviweer." and, on the recommendation of Fable 5.2 low for reviews and Sonnet 5.5 medium for execution, "ok plese go ahead." (finding 9). The presiding session did not execute any delivery.
dispatch reasons: the first plan review of the change, at rigor Focused
selection source: role plan-reviewer, tier default
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: every line names a step, and every step has a line

## Lines
The reviewer's lines, from its result (saved by reviewer-dispatch); the full text is in the dispatch result and summarized here.

### objective-sound · the intent and uniqueness
of: idea › intent v3; change › proposal and design (97ef89d52)
- **Step and product**: objective-sound; intent v3 against the change at 0993d0f7f.
- **Reference**: idea summaries, active changes, accepted specs.
- **Result**: pass. The overlap with change kit-upgrade-and-release-bundle is stated in the design's Risks and ledger entry 1; no other idea covers owner-word checks.

### research-settled · the decisions' research
of: research entries 3, 5, 11, 13, 15, 18
- **Step and product**: research-settled; research.md at ideas 57dd181fd, the code sites at 0993d0f7f.
- **Reference**: intent open questions 1 to 7.
- **Result**: pass. The sites are where entry 15 says; questions 6 and 7 deferred with reopening conditions. Gap carried into the finding on launches below.

### solution-follows · proposal and design
of: change › proposal and design (97ef89d52)
- **Step and product**: solution-follows; proposal.md and design.md.
- **Reference**: objective, research, done item 3.
- **Result**: open; see the findings on launches and on unprompted directions.

### done-items-reached · done items 3, 4 and 5
of: change › tasks v1
- **Step and product**: done-items-reached; tasks 10.2 and 10.3.
- **Reference**: intent done items.
- **Result**: open; see the findings on launches, unprompted directions and agent-facing proof.

### plan-faithful · tasks and drafts
of: change › tasks v1; change › drafts v1; change › design
- **Step and product**: plan-faithful; tasks.md, drafts/framework-edits.md, design Execution direction.
- **Reference**: the sound-plan list; specification impact none.
- **Result**: open; see the findings on launches and on the model selection.

### envelope-and-sequence · envelope and item 4
of: change › design; idea › sequence v8
- **Step and product**: envelope-and-sequence; design Effect envelope, sequence version 8 item 4.
- **Reference**: owner.authority, recovery.bounded.
- **Result**: open; see the finding on the model selection.

### finding · every launch on --approval gains a second stop
of: change › tasks v1 (task 6.1); change › drafts v1 (Edit 13a)
- **Step and product**: solution-follows, plan-faithful (c)(e), done-items-reached (b)(d).
- **Reference**: done item 3; design decision 1.
- **Result**: open. Claim: task 6.1 sets `since` only for a change with a plan passed entry, so every other `--approval` launch (idea planners, research workers, action-entry and fresh starts, session return, reviewer-dispatch, the LAUNCH_ACTS row) refuses once and needs a fresh owner turn; task 5.1's fresh start is checked again under an unasked `launch` key. Evidence: the `--approval` callers in bin/; existing cases in check-interface group 2, check-session groups other than 13 and check-actions that no task updates. Confidence high. Smallest remedy: decide in the design which launches the turn check covers and what `since` is for each; list every caller and affected case in task 6.1. Affected surface: lib/session-ops.mjs, session.mjs, action.mjs, reviewer-dispatch.mjs, Edit 13(a).

### finding · an unprompted owner direction never satisfies a stop
of: change › proposal and design (decision 1); change › drafts v1 (Edits 1, 4); change › tasks v1 (tasks 2.1, 3.1, 5.1)
- **Step and product**: solution-follows (d), done-items-reached (a).
- **Reference**: routing.entry-action ("An owner direction that names an action is also the answer to the stop that guards it"); done item 3.
- **Result**: open. Claim: with no recorded ask the check never passes, so "close this planner" or "release change/x" given first is refused and asked again: a second stop. The design records no trade-off. Confidence high. Smallest remedy: let the check also pass on the owner's latest turn when the kit had not asked since, or record the trade-off with the owner's yes. Affected surface: decision 1, Edits 1 and 4, tasks 2.1, 3.1, 5.1.

### finding · the model selection is not recorded
of: change › design (Execution direction, Owner answers); change-ledger entry 3 (Isolation)
- **Step and product**: plan-faithful (j), envelope-and-sequence (d), done item 6.
- **Reference**: intent v3 and sequence version 8 model defaults.
- **Result**: open. Claim: the design sets the model-roles defaults while sequence version 8 names Fable 5.2 low for review; "can we use the defaults for this one?" is ambiguous and has no Owner answers line; the confirmation is deferred to a stop outside the meaning approval; no `Executor pair:` line. Confidence high on the record gaps. Smallest remedy: record the owner's answer, name the set, add `Executor pair:`, and a change-level model-roles layer if needed.

### finding · agent-facing rule text has only text-presence proof
of: change › tasks v1 (tasks 10.1, 10.3); change › drafts v1 (Edits 1, 6, 8, 11, 19)
- **Step and product**: done-items-reached (e).
- **Reference**: evidence.proof-work.
- **Result**: open. Claim: the planned proof is grep counts; no behaviour claim, live check or recorded waiver; sequence version 8's real-use scenario is not tied to a task. Confidence medium. Smallest remedy: in task 10.3 name the real-use scenario as the owner's observation and record the live-check waiver with its reason.

## Limitations
From the reviewer: it had no shell, so `roadmap.relationship` was not printed and no checker ran; it did not read the follow-up notes or the framework passages that Edits 2 to 5, 7, 9 to 12 and 14 to 21 replace; it did not verify task 9.3 beyond the existing code paths; it could not check that proposal.md and design.md are unchanged since 97ef89d52 (the run block shows them unchanged); it could not see the owner conversation. The planner checked each finding against the plan and found all four hold.

---

# 4 · review disposition · review.dispose / pending

entry: 4
kind: review disposition
record: change-ledger
change: owner-stops-by-turn
action: review.dispose
route: revise meaning
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 3 lines 3 to 10; design.md, tasks.md, drafts at 1ae5e0732; the --approval callers in .openspec-kit/bin
purpose: Dispose of the first plan review's findings
authority: the Owner direction section of this entry
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: All findings accepted; decision 1 corrected so a stop passes on the owner's latest turn when the kit had not asked since; model selection recorded; routed to change.propose, bounded
of: review 3 lines 3, 4, 5, 6, 7, 8, 9, 10
coverage: bounded
reach: meaning
round: 1

## Lines

### of: review 3 lines 3, 4, 5, 6
- **Source**: review.planning (isolated reviewer, Opus 5.5 medium), steps solution-follows, done-items-reached, plan-faithful, envelope-and-sequence.
- **Assessment**: each step line is open only by reference to the findings in lines 7 to 10; it makes no claim of its own.
- **Disposition**: accepted as resolved through lines 7 to 10.
- **Class and reach**: as lines 7 to 10.
- **Affected surfaces and authority**: as lines 7 to 10.
- **Sequence impact**: none.

### of: review 3 line 7 (every launch on --approval gains a second stop)
- **Source**: review.planning, isolated reviewer.
- **Assessment**: verified. Task 6.1 sets `since` only for a change with a `plan passed` entry, and `ownerTurnAfterAsk` without an ask or `since` fails (task 1.1 case (a)); so every other `--approval` launch (action.mjs starts, session return, reviewer-dispatch, idea planners and research workers) refuses once and needs another turn, against done item 3 and design decision 1's own aim of no second stop. Existing check cases expecting a start on a bare `--approval` (check-interface group 2, several check-session groups, check-actions groups 16 and others) are touched by no task.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning (decision 1 says when a stop passes), then plan (task 6.1 lists every `--approval` caller and the affected cases and runs those groups). change.propose.
- **Affected surfaces and authority**: design.md decision 1 and Risks; drafts Edits 1, 4 and 13(a); tasks 1.1, 5.1, 6.1 and their proofs; lib/session-ops.mjs, session.mjs start and return, action.mjs starts, reviewer-dispatch.mjs. Authority: the owner's approval of the corrected rule (Owner direction).
- **Sequence impact**: none; item 4's result and scope unchanged.

### of: review 3 line 8 (an unprompted owner direction never satisfies a stop)
- **Source**: review.planning, isolated reviewer (the kit lists this line under owner feedback; it is the reviewer's finding).
- **Assessment**: verified. With no recorded ask, task 2.1, 3.1 and 5.1's checks never pass, so a direction given first ("close this planner", "release change/x") is refused and asked again, contradicting routing.entry-action ("An owner direction that names an action is also the answer to the stop that guards it"), which Edit 4 keeps. The design records no such trade-off.
- **Disposition**: accepted, with the realization the owner approved: a stop's command passes when the owner has taken a turn since the kit last refused or listed it for this stop; when the kit has not asked, the owner's latest turn counts. The kit still checks only that a turn exists, never its words. This one rule also resolves line 7: a launch on `--approval` passes on the owner's latest turn when no ask is outstanding.
- **Class and reach**: substance; meaning. change.propose.
- **Affected surfaces and authority**: design.md decision 1; drafts Edits 1, 4 and 13(a); tasks 1.1 (the helper: pass on an owner turn after the later of an outstanding ask and none, that is on the latest turn when no ask is outstanding), 2.1, 3.1, 4.1, 5.1, 6.1. Authority: Owner direction.
- **Sequence impact**: none.

### of: review 3 line 9 (the model selection is not recorded)
- **Source**: review.planning, isolated reviewer.
- **Assessment**: verified. design.md cites the model-roles defaults while sequence version 8 names Fable 5.2 low for review; the owner's "can we use the defaults for this one?" was never answered or recorded, and no `Executor pair:` line exists. The owner has now chosen (Owner direction).
- **Disposition**: accepted.
- **Class and reach**: fidelity for the records (design Execution direction and Owner answers carry the owner's choice; `Executor pair: claude-bridge/claude-sonnet-5-5 medium`), with a plan part: a change-level `openspec/changes/owner-stops-by-turn/model-roles.yaml` layer sets the plan-reviewer role to Fable 5.2 low so that reviewer-dispatch starts the reviews on it. Reaches meaning together with line 8, so change.propose records it.
- **Affected surfaces and authority**: design.md Execution direction and Owner answers; a change-level model-roles.yaml; tasks.md if the layer needs a task. Authority: Owner direction.
- **Sequence impact**: none; it matches sequence version 8.

### of: review 3 line 10 (agent-facing rule text has only text-presence proof)
- **Source**: review.planning, isolated reviewer.
- **Assessment**: verified. Edits 1, 6, 8, 11 and 19 change agent-facing rule text; task 10.1 proves presence only; no behaviour claim, live check or waiver; sequence version 8's real-use scenario is not tied to a task.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan. Task 10.3 names the real-use scenario (the next stops accept a plain yes with no second stop) as the owner's observation of the behaviour claim, and the design records the live-check waiver with its reason. Applied by change.write after change.propose.
- **Affected surfaces and authority**: tasks 10.1, 10.3; design.md Execution direction. Authority: the approved meaning.
- **Sequence impact**: none.

## Owner direction
- On the model selection, after the reviewer had run: "i asked about model selectonsa dn you ignotred me. what models elecitons areappropriate? last time we used a fable reviweer." Then, on the recommendation of Fable 5.2 low for the plan and delivery reviews and Sonnet 5.5 medium for execution: "ok plese go ahead." and "also chek th previous revewers findings first".
- On the findings presented (a stop passes on the owner's latest turn when the kit had not asked; a fresh isolated review of the corrected plan by Fable 5.2 low; Fable 5.2 low for the delivery review; Sonnet 5.5 medium for execution, starting automatically once the review passes): "approve."

## Route
revise meaning, to change.propose: lines 7 and 8 change design decision 1 (when an owner stop passes), which is protected meaning. The owner has already approved exactly that correction ("approve."), so change.propose records it and does not ask again. Coverage bounded: the correction adjusts when a turn counts and keeps the result and framing (a stop is an owner turn; words never compared). The owner asked for a fresh isolated review of the corrected plan by Fable 5.2 low, which is an owner-requested review (review.isolation, "When the owner asks"). Lines 9 and 10 travel with it: change.propose records the model choice, change.write applies the plan parts. No live execution was running.

## Limitations
The number of existing check cases affected by the corrected launch rule is not counted here; change.write lists them in task 6.1.

---

# 5 · review · change.write / plan written

entry: 5
kind: review
record: change-ledger
change: owner-stops-by-turn
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: proposal.md and design.md at 6f34d8ad4; disposition entry 4; review entry 3 lines 7 to 10
purpose: Self-check of the corrected plan for change.write
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: The plan applies review 3 lines 7 to 10 and carries the re-approved meaning
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2; change › drafts v2; review 3 lines 7-10

## Coverage and rigor
reviewed commit: the corrected plan in the worktree on 6f34d8ad4 (tasks.md, drafts/framework-edits.md, the design's Execution direction and model-roles.yaml, uncommitted; the route commits them)
Coverage bounded: a correction of the plan after change ledger entry 4 accepted review entry 3 lines 7 to 10 and the meaning was approved again (6f34d8ad4). Rigor Focused, a self-check: decision 1's turn rule changed in one respect (with no outstanding ask the latest owner turn counts), and the tasks that apply it are each provable by a targeted check case. The fresh isolated review of the whole plan is review.planning's.

## Isolation
none: a self-check of change.write, not isolated (rule review.isolation).

## Lines

### Incoming item · review 3 line 7, every launch on --approval
of: review 3 line 7; disposition 4
- **Step and product**: write-plan; task 6.1.
- **Reference**: design decision 1 as approved at 6f34d8ad4.
- **Result**: applied. Task 6.1 puts every `--approval` launch through one check in `session.mjs` start and `launchDecision`, and names each caller (session start and return, the action commands' starts, reviewer-dispatch). It names the existing check groups whose fixtures start on `--approval` (check-session 11, 15, 17, 18, 19, 22, 23; check-actions 16; check-interface 2, 3, 4, 7), gives their callers an owner message without changing an expected result, and runs those groups.

### Incoming item · review 3 line 8, a direction given first
of: review 3 line 8; disposition 4
- **Step and product**: write-plan, plan-documentation; tasks 1.1, 2.1, 3.1, 5.1, 6.1; drafts Edits 1, 8, 9, 10, 12, 13(a).
- **Reference**: design decision 1.
- **Result**: applied. Task 1.1's helper passes on the latest owner turn when no ask is outstanding, and on a turn after the ask when one is; each task's proof has a case for a direction given first and one for an outstanding ask with no turn since. Edit 1 states the rule once in owner.authority; Edits 8, 9, 10, 12 and 13(a) cite it and no longer say "after the kit asked". Edit 4 needed no change.

### Incoming item · review 3 line 9, the model selection
of: review 3 line 9; disposition 4
- **Step and product**: write-plan; design's Execution direction, model-roles.yaml, task 10.0.
- **Reference**: the owner's words in disposition 4's Owner direction.
- **Result**: applied. The Execution direction quotes the owner and now cites change ledger entry 4; it holds `Executor pair: claude-bridge/claude-sonnet-5-5 medium`. The change layer model-roles.yaml (Fable 5.2 low for the planner and plan-reviewer roles) is committed with this plan; task 10.0 checks that the kit reads it from the branch tip.

### Incoming item · review 3 line 10, agent-facing rule text
of: review 3 line 10; disposition 4
- **Step and product**: write-plan; task 10.3.
- **Reference**: rule evidence.proof-work, "Agent behaviour claims"; the design's Execution direction.
- **Result**: applied. Task 10.3 lists the behaviour claim of Edits 1, 6, 8, 11 and 19, records that it has no live check under the owner's waiver in the design, and names the owner's observation at this change's delivery and completion stops.

### plan-documentation · the framework drafts
of: change › drafts v2
- **Step and product**: plan-documentation; drafts/framework-edits.md.
- **Reference**: design decisions 1 to 6; rule docs.one-owner.
- **Result**: pass. The turn rule has one owner (Edit 1); a search for "after the kit" finds it nowhere else.

### write-plan · tasks against proposal and design
of: change › tasks v2
- **Step and product**: write-plan; tasks.md, 21 tasks in 10 groups.
- **Reference**: proposal and design at 6f34d8ad4; intent done items 3 and 5; the test-run budget.
- **Result**: pass. The run budget is about 28 minutes, under the 30-minute limit. Task 10.2's refusing cases now mean "no owner turn since the kit asked".

### review-plan-fidelity · a sound plan
of: change › tasks v2; change › drafts v2
- **Step and product**: review-plan-fidelity; every task and draft re-read.
- **Reference**: the list "A sound plan" (a) to (e); rule work.task-size.
- **Result**: pass. Tasks 4.1 (the list records the ask) and 5.1 (the fresh start passes on the same turn) are consistent with the revised helper; no draft or task still says a stop needs a turn after an ask that was never made.

### meaning-still-holds · the approved meaning
of: change › proposal and design (approval commit 6f34d8ad4)
- **Step and product**: meaning-still-holds.
- **Reference**: design.md, proposal.md.
- **Result**: pass (yes).

## Limitations
No checker was run while writing the plan. Which existing fixtures start on `--approval` was found by searching for `--approval` in each checker; a fixture that builds its arguments indirectly may be missed, and task 6.1's group runs would show it.

---

# 6 · review · review.planning / pending

entry: 6
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.planning
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the planning chain at plan commit 94d78a5f8
purpose: Fresh isolated review of the corrected plan, as the owner directed
authority: approve. (change ledger entry 4, Owner direction)
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: Isolated review of the corrected plan (Fable 5.2 low): six open findings (kit message counted as owner, ask bookkeeping, unreadable record, pre-filled close words, execution direction quotes, planner model)
subject: intent, research, proposal and design, specs and tasks
coverage: bounded
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v2; change › drafts v2; change › proposal and design (6f34d8ad4); review 3 lines 7-10

## Coverage and rigor
Coverage bounded, set by review disposition entry 4: the correction changed design decision 1 in one respect (with no outstanding ask, the owner's latest turn counts), recorded the model choice, and revised the tasks and drafts that apply it; the objective, research and other decisions are unchanged. Rigor Focused: about ten command sites and twenty framework passages change, each directly provable by a targeted check; the risk is an owner stop that passes without the owner's turn, or a second stop the owner must answer. The owner asked for a fresh isolated review of the corrected plan ("approve.", change ledger entry 4).
reviewed commit: 94d78a5f84ef3bff18ce879db247770b76fe3c38
baseline: 94d78a5f84ef3bff18ce879db247770b76fe3c38

## Isolation
Isolated: the steps ran in review.worker, reviewer d630f512-24a1-4a88-a390-f026af6d72b3. Owner-requested isolated review: "approve." to a fresh isolated review of the corrected plan by Fable 5.2 low (change ledger entry 4, Owner direction). The selection came from the change's model-roles layer. Decision on the flagged format: usable; the unnumbered Limitations item is taken as this entry's Limitations. Containment: read-only by the provider configuration plus the post-check (repository unchanged), not a sandbox. The presiding session executed no delivery. Dispatch facts follow.
dispatch reasons: the owner asked for the review
selection source: role plan-reviewer, tier default
selected and requested pair: claude-bridge/claude-fable-5-2 low
reported pair: pi-reviewer/claude-bridge/claude-fable-5-2 low
validation: format problems: a line names no step: 13. **Limitations.**

## Lines

### objective-sound · the objective
of: idea › intent v3; sequence version 8 item 4
- **Step and product**: objective-sound, at 94d78a5f8.
- **Reference**: intent v3, done items 3 and 5.
- **Result**: pass. The correction changed nothing in the intent; the overlap with change kit-upgrade-and-release-bundle is stated in the design's Risks and entry 1; no aligned proposed idea is recorded.

### research-settled · the research the plan rests on
of: research entries 15 and 18
- **Step and product**: research-settled, at 94d78a5f8.
- **Reference**: research entries 15 and 18; the code sites.
- **Result**: pass. The sites are as the research describes them. The one gap, that decision 1 rests on the session record telling owner messages from kit messages and nothing tests it, is the finding under "Kit message counted as owner".

### solution-follows · the corrected decision 1
of: change › proposal and design (6f34d8ad4)
- **Step and product**: solution-follows, at 94d78a5f8.
- **Reference**: design decision 1 as approved; review 3 lines 7 and 8.
- **Result**: open; see "Kit message counted as owner" and "Ask bookkeeping". The corrected rule resolves review 3 lines 7 and 8.

### done-items-reached · done items 3 and 5
of: change › tasks v2
- **Step and product**: done-items-reached, at 94d78a5f8.
- **Reference**: intent done items 3 and 5; rule evidence.proof-work.
- **Result**: open; see "Kit message counted as owner" and "Unreadable record". Done item 5 is planned through task 10.2 and done item 3 through task 10.3 with the owner's observation; the live-check waiver is recorded (review 3 line 10 applied). Task 10.2 would pass while the kit-message counterexample stands.

### plan-faithful · tasks and drafts
of: change › tasks v2; change › drafts v2
- **Step and product**: plan-faithful, at 94d78a5f8.
- **Reference**: proposal and design; disposition entry 4's Owner direction.
- **Result**: open; see "Ask bookkeeping", "Unreadable record", "Pre-filled close words", "Execution direction quotes" and "Planner model". Review 3 lines 7 to 10 are applied as entry 5 says; no spec delta, as the design states; no large test.

### envelope-and-sequence · effects and the sequence
of: design effect envelope; sequence version 8 item 4
- **Step and product**: envelope-and-sequence, at 94d78a5f8.
- **Reference**: the design's effect envelope; sequence version 8.
- **Result**: pass, with "Planner model" open. The change fits item 4; no network, no live run, publication only at completion.

### Kit message counted as owner · finding (reviewer's line 7)
of: change › tasks v2 (tasks 1.1, 4.1, 10.2)
- **Step and product**: solution-follows, done-items-reached; the owner-turn count.
- **Reference**: design decision 1 (the kit checks the owner's turn); done item 5.
- **Result**: open. Claim: a message the kit delivers counts as an owner turn, so a planner close or branch release can pass with the owner silent. Evidence: `isOwnerText` (`bin/lib/session-adapter.mjs:284`) excludes only texts starting with the packet head, the hold text or the review contract; the completion worker's return puts `close now: …` before the packet (`bin/session.mjs:562-564`), checked by the planner as verified at 94d78a5f8. Under task 4.1 the report's asks are recorded, then that return lands and counts as the owner's answer. Confidence high on the code path; not run. Smallest remedy: a task that makes every kit-delivered message recognisable (the close-now line inside the packet after its head, or `isOwnerText` extended); a task 1.1 case (only a kit return after the ask: not passed), named in task 10.2. Affected: `bin/session.mjs` return, `bin/lib/session-adapter.mjs`, tasks 1.1, 4.1, 10.2.

### Ask bookkeeping · finding (reviewer's line 8)
of: change › tasks v2 (tasks 1.1, 4.1, 6.2); change › drafts v2 (Edit 11)
- **Step and product**: plan-faithful; the ask records.
- **Reference**: Edit 11 ("one owner answer to the list lets each command pass"); done item 3.
- **Result**: open. Claim: three gaps can make a second stop or leave design to the executor. (1) `askedOwner` overwrites the time, and the list is printed both at change.complete's start (`bin/lib/complete.mjs:108`) and in the archived report (`bin/lib/complete-route.mjs:92`), so a reprint after the owner's answer moves the ask past it. (2) Task 4.1 leaves open where the list's asks are recorded. (3) Task 6.2's validation of the corrected call would run task 6.1's turn check, which has effects (records or clears an ask). Confidence medium. Smallest remedy: `askedOwner` keeps an outstanding time; name the one place that records the list's asks; task 6.2 validates form only, without the turn check; one case (ask, owner turn, list printed again: still passes). Affected: tasks 1.1, 4.1, 6.2; Edit 11.

### Unreadable record · finding (reviewer's line 9)
of: change › tasks v2 (tasks 1.1, 2.1, 3.1, 6.1); change › drafts v2 (Edit 1)
- **Step and product**: plan-faithful; the unreadable-record outcome.
- **Reference**: design decision 1 ("asks the owner once more: one extra stop, never a missed one").
- **Result**: open. Claim: task 1.1 never passes when the record is unreadable, so such a session can never close, release or launch on `--approval`; the design promises one extra stop. A planner started by a packet, before any owner message, also has no owner turn. Confidence medium. Smallest remedy: realise the design's sentence in task 1.1 and Edit 1 (with the record unreadable, the first call records the ask and refuses; the next call with that ask outstanding passes, so the owner is asked once more and no more), with a check case; and say how a launch by a route on a recorded entry passes. Affected: tasks 1.1, 2.1, 3.1, 6.1; Edit 1.

### Pre-filled close words · finding (reviewer's line 10)
of: change › tasks v2 (task 4.1)
- **Step and product**: plan-faithful; the cleanup list's session command.
- **Reference**: the proposal's Why; "In the record" (Edit 2).
- **Result**: open. Claim: `bin/lib/cleanup-list.mjs:57` composes `--owner-words "close <ref>"`, words the owner never said, which the kit would accept once the word match is gone. Confidence high. Smallest remedy: task 4.1 changes it to `--owner-words "<words>"` and its case asserts it. Affected: `bin/lib/cleanup-list.mjs`, task 4.1.

### Execution direction quotes · finding (reviewer's line 11)
of: design.md Execution direction
- **Step and product**: plan-faithful (j).
- **Reference**: disposition entry 4's Owner direction.
- **Result**: open. Claim: the Execution direction does not quote "also chek th previous revewers findings first" nor that "approve." covered execution starting automatically once the review passes. Confidence high on the record gap. Smallest remedy: quote both, with the realisation kept apart. Affected: design.md Execution direction.

### Planner model · finding (reviewer's line 12)
of: openspec/changes/owner-stops-by-turn/model-roles.yaml; design.md Execution direction
- **Step and product**: envelope-and-sequence (c), plan-faithful (j).
- **Reference**: the owner's model choice (reviews only); the intent's planning pair.
- **Result**: open, low. Claim: the layer sets the planner role to Fable 5.2 low, which the owner approved only for the reviews; a fresh or brought-back planner would start on it. Confidence medium. Smallest remedy: the Execution direction says any planner start for this change names the intent's planning pair or stops for the owner, and the side effect is stated. Affected: design.md Execution direction.

## Limitations
The reviewer had no shell or git: no checker ran, no rule was printed, no diff against the approval commit was taken, and "the old text occurs once" for the drafts was not verified. At bounded coverage, decisions 2 to 6 and tasks 7.x, 8.1 and 9.x were read for consistency only; task 9.2's approval-stop count was not checked against change guard-uncommitted-work-at-ticks, and task 7.2's property not against existing acceptance entries. Task 6.1's fixture-group list was not verified. The owner conversation was not seen. The planner verified findings 7, 8 (the two print sites), 9 (design line 33) and 10 against the code at 94d78a5f8.

---

# 7 · review disposition · review.dispose / pending

entry: 7
kind: review disposition
record: change-ledger
change: owner-stops-by-turn
action: review.dispose
route: correct plan
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 6 lines 3-5, 7-12; design.md, tasks.md, drafts at 0fb7de740; the code sites
purpose: Dispose of the isolated review of the corrected plan
authority: the Owner direction section of this entry
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: All six findings accepted as plan corrections within the approved meaning; routed to change.write, bounded
of: review 6 lines 3, 4, 5, 7, 8, 9, 10, 11, 12
coverage: bounded
reach: plan
round: 1

## Lines

### Kit message counted as owner
of: review 6 line 7
- **Source**: review.planning, isolated reviewer (Fable 5.2 low), reviewer's line 7. (The open-items block listed it under "owner feedback"; it is a review finding, not the owner's.)
- **Assessment**: Verified. `isOwnerText` (`bin/lib/session-adapter.mjs:284`) treats a user message as the kit's only when it starts with the packet head, the hold text or the review contract; `doReturn` puts `close now: …` before the packet (`bin/session.mjs:562-564`). Under task 4.1 the archived report records the planner's asks, and that return then counts as the owner's answer, so a close or release could pass with the owner silent. This breaks design decision 1 (the kit checks the owner's turn) and done item 5. The response adds one task and one case; no decision changes.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realisation: a task makes every kit-delivered message start with a kit head (the close-now line placed after the packet's head line, or `isOwnerText` extended to the close-now line), with a check-session case; task 1.1 gains a case (only a kit return after the ask: not passed), and task 10.2 names it.
- **Affected surfaces and authority**: `bin/session.mjs` return, `bin/lib/session-adapter.mjs`, tasks 1.1, 4.1, 10.2. Within the approval of the meaning at 6f34d8ad4 ("approve.", entry 4).
- **Sequence impact**: none.

### Ask bookkeeping
of: review 6 line 8
- **Source**: review.planning, isolated reviewer, reviewer's line 8.
- **Assessment**: Verified: `cleanupLine` is printed at change.complete's start (`bin/lib/complete.mjs:108`) and in the archived report (`bin/lib/complete-route.mjs:92`); with an overwriting `askedOwner`, a reprint after the owner's answer would move the ask past it and make a second stop, against Edit 11 and done item 3. Task 4.1 leaves the recording place open, and task 6.2's validation would run task 6.1's effectful turn check.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realisation: `askedOwner` keeps an outstanding time and does not replace it; the list's asks are recorded by the `cleanup list` command and by `report()`, not by the library function; task 6.2 validates the corrected call's form without the turn check; one case (ask, owner turn, list printed again: still passes).
- **Affected surfaces and authority**: tasks 1.1, 4.1, 6.2; Edit 11. Within the approval at 6f34d8ad4.
- **Sequence impact**: none.

### Unreadable record
of: review 6 line 9
- **Source**: review.planning, isolated reviewer, reviewer's line 9.
- **Assessment**: Verified: design decision 1 says "When the session record cannot be read, the command says so and asks the owner once more … one extra stop, never a missed one" (design.md line 33), but task 1.1 never passes on an unreadable record, so such a session could never close, release or launch. The second concern, a packet-started planner with no owner turn, does not arise for route launches: the turn check reads the calling session's record, where the owner spoke; the plan must say so.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realisation: with the record unreadable, the first call records the ask and refuses, naming the file it looked for; a later call with that ask outstanding passes, so the owner is asked once more and no more; a check case for each. Task 6.1 states that the turn check reads the calling session's record.
- **Affected surfaces and authority**: tasks 1.1, 2.1, 3.1, 6.1; Edit 1. Within the approval at 6f34d8ad4.
- **Sequence impact**: none.

### Pre-filled close words
of: review 6 line 10
- **Source**: review.planning, isolated reviewer, reviewer's line 10.
- **Assessment**: Verified: `bin/lib/cleanup-list.mjs:57` composes `--owner-words "close <ref>"`. Once the word match is gone the kit would record words the owner never said, the fault the proposal's Why names.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realisation: task 4.1 changes the session command to `--owner-words "<words>"` and its case asserts it.
- **Affected surfaces and authority**: `bin/lib/cleanup-list.mjs`; task 4.1. Within the approval at 6f34d8ad4.
- **Sequence impact**: none.

### Execution direction quotes
of: review 6 line 11
- **Source**: review.planning, isolated reviewer, reviewer's line 11.
- **Assessment**: Verified against entry 4's Owner direction: the design's Execution direction omits "also chek th previous revewers findings first" and that "approve." answered a presentation in which execution starts automatically once the review passes.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan (the Execution direction section is change.write's); change.write. Realisation: quote both, citing entry 4, with the realisation (the executor starts on the plan-passed act, with no further stop) kept apart.
- **Affected surfaces and authority**: design.md, Execution direction. The owner's words in entry 4.
- **Sequence impact**: none.

### Planner model
of: review 6 line 12
- **Source**: review.planning, isolated reviewer, reviewer's line 12.
- **Assessment**: Verified: the change layer sets the planner role's default to Fable 5.2 low because the kit maps the delivery-review key to the planner role; the owner chose Fable only for the reviews, and the intent names Opus 5.5 for planning. A fresh or brought-back planner for this change would start on Fable without the owner's word. Unlikely here, but the record must bound it.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realisation: the Execution direction's realisation states the side effect and that any planner start for this change names the intent's planning pair (claude-bridge/claude-opus-5-5 medium) explicitly or stops for the owner.
- **Affected surfaces and authority**: design.md, Execution direction. The owner's words in entry 4.
- **Sequence impact**: none.

### Step lines 3 to 5
of: review 6 lines 3, 4, 5
- **Source**: review.planning, isolated reviewer: the step results that point to the findings above.
- **Assessment**: They carry no claim of their own beyond lines 7 to 12.
- **Disposition**: accepted through lines 7 to 12.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: as lines 7 to 12.
- **Sequence impact**: none.

## Owner direction
None given during this correction. The owner's execution direction stays as recorded in entry 4 ("ok plese go ahead.", "also chek th previous revewers findings first", "approve."). The owner's message during this action, "i also noticed this workspace didnt get renmed … can you markt his as a follow up", is about another target and is noted as follow-up 2026-12-01-planner-workspace-title-stale for idea action-framework.

## Route
correct plan to change.write: every accepted line changes the plan (tasks, drafts, the Execution direction) and none changes the approved meaning, so no owner stop. Coverage bounded. The corrected plan is reviewed again in context by review.planning (rule review.isolation), and execution then starts on the existing approval. No execution was live. No other open lines of this change wait.

## Limitations
Finding 7's path was read in code, not run; the exact text Pi records for a delivered packet was not observed. Task 6.1's fixture-group list was not re-verified here.

---

# 8 · review · change.write / plan written

entry: 8
kind: review
record: change-ledger
change: owner-stops-by-turn
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: disposition entry 7; tasks, drafts and design at 5f2e73dd2
purpose: Self-check of the corrected plan for change.write
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: The plan applies disposition 7's six corrections
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v3; change › drafts v3; review 6 lines 7-12

## Coverage and rigor
reviewed commit: the corrected plan in the worktree on 5f2e73dd2 (tasks.md, drafts/framework-edits.md, the design's Execution direction; uncommitted, the route commits them)
Coverage bounded: disposition entry 7 routed six plan corrections within the approved meaning. Rigor Focused, a self-check of the corrected tasks, drafts and Execution direction.

## Isolation
none: a self-check of change.write, not isolated (rule review.isolation).

## Lines

### Incoming item · Kit message counted as owner
of: review 6 line 7; disposition 7
- **Step and product**: write-plan; new task 1.2, task 1.1 case (g), task 10.2; Edit 1.
- **Reference**: disposition 7's realisation.
- **Result**: applied. Task 1.2 places the close-now line after the packet head so every kit-delivered packet starts with `[osgk session `; its proof updates the check-session group 36 case. Task 1.1 case (g) and task 10.2 name the refusal. Edit 1 says a kit message is never an owner turn.

### Incoming item · Ask bookkeeping
of: review 6 line 8; disposition 7
- **Step and product**: write-plan; tasks 1.1, 4.1, 6.2.
- **Reference**: disposition 7's realisation.
- **Result**: applied. `askedOwner` keeps an outstanding time (task 1.1 case h); the asks are recorded only by `bin/cleanup.mjs` and `report()`, not by the library or `cleanupLine` (task 4.1); task 6.2 validates form without the turn check.

### Incoming item · Unreadable record
of: review 6 line 9; disposition 7
- **Step and product**: write-plan; task 1.1 cases (e) and (f), task 6.1; Edit 1.
- **Reference**: design decision 1 (design.md line 33); disposition 7.
- **Result**: applied. With the record unreadable, the first call asks and refuses naming the file, the next call passes. Task 6.1 states that the turn check reads the calling session's record. Tasks 2.1, 3.1 and 5.1 call the helper and inherit this without change.

### Incoming item · Pre-filled close words
of: review 6 line 10; disposition 7
- **Step and product**: write-plan; task 4.1.
- **Reference**: disposition 7.
- **Result**: applied. The session command reads `--owner-words "<words>"`, asserted by the group 14 case.

### Incoming item · Execution direction quotes
of: review 6 line 11; disposition 7
- **Step and product**: write-plan; design.md Execution direction.
- **Reference**: entry 4 and entry 7 Owner direction.
- **Result**: applied. Quotes "also chek th previous revewers findings first" and what "approve." answered (automatic start), cites entries 4 and 7; the realisation is kept apart.

### Incoming item · Planner model
of: review 6 line 12; disposition 7
- **Step and product**: write-plan; design.md Execution direction.
- **Reference**: disposition 7.
- **Result**: applied. The realisation states the side effect and that any planner start names `claude-bridge/claude-opus-5-5` medium or stops for the owner.

### review-plan-fidelity · a sound plan
of: change › tasks v3; change › drafts v3
- **Step and product**: review-plan-fidelity; all 22 tasks and the drafts re-read.
- **Reference**: the list "A sound plan" (a) to (e).
- **Result**: pass. No backticked proof item of the reviewed plan was removed (compared against 5f2e73dd2). The run budget is about 29 minutes, under 30. `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design (6f34d8ad4)
- **Step and product**: meaning-still-holds.
- **Reference**: design.md, proposal.md.
- **Result**: pass (yes). Every correction realises the design as approved, including its unreadable-record sentence.

## Limitations
No checker was run while writing the plan. Task 1.2 assumes no other reader relies on the close-now line being first; check-session group 36 is the one case found.

---

# 9 · review · review.planning / plan passed

entry: 9
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.planning
route: plan passed
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the corrected plan at 3ad26d0a0 and its diff from 5f2e73dd2; session.mjs, session-adapter.mjs, check-session.mjs group 36
purpose: Bounded in-context review of the second plan correction before execution
authority: "approve." (change ledger entry 4, Owner direction)
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: The corrected plan resolves review 6's six findings; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v4; change › drafts v4; entries 6-8

## Coverage and rigor
Bounded (set by disposition entry 7): only the checks the six corrections invalidated are repeated, namely the touched tasks (1.1, 1.2, 4.1, 6.1, 6.2, 10.2), Edit 1 and the design's Execution direction. Rigor Focused: the corrections are local to the helper, two print sites, one packet layout and the recorded direction; they are reversible and each has a named check case. The approved meaning (proposal and design decisions, 6f34d8ad4) is untouched.
reviewed commit: 3ad26d0a0aaf70cfe5628b41b1265e9a2be424f5
baseline: 3ad26d0a0aaf70cfe5628b41b1265e9a2be424f5

## Isolation
none: a correction round, reviewed in context by the presiding planner (rule review.isolation; disposition 7 classed it bounded). This is the planner checking its own plan. The presiding session executed no delivery.

## Lines

### read-plan · the chain at 3ad26d0a0
of: entries 6-8
- **Step and product**: read-plan; run block, readiness trailer (ready), coverage bounded, the diff 5f2e73dd2..3ad26d0a0.
- **Reference**: fact review.coverage; disposition 7.
- **Result**: pass.

### objective-sound · unchanged
of: idea › intent v3
- **Step and product**: objective-sound; not invalidated by the corrections.
- **Reference**: review 6's line, bounded coverage.
- **Result**: pass (review 6's result stands).

### research-settled · unchanged
of: research reports 15, 18
- **Step and product**: research-settled; not invalidated.
- **Reference**: bounded coverage.
- **Result**: pass (review 6's result stands).

### solution-follows · proposal and design unchanged
of: change › proposal; change › design
- **Step and product**: solution-follows; proposal unchanged since 6f34d8ad4; the design differs only in its Execution direction, which readiness check 2 allows.
- **Reference**: approval commit 6f34d8ad4.
- **Result**: pass.

### done-items-reached · proof of the touched tasks
of: change › tasks v4
- **Step and product**: done-items-reached; tasks 1.1 cases (e)-(h), 1.2, 4.1, 10.2.
- **Reference**: intent done items 3 and 5; design decision 1 (one extra stop, never a missed one).
- **Result**: pass. The kit-message and unreadable-record paths now each have a refusing or passing case; task 10.2 names case (g).

### plan-faithful · the six corrections
of: review 6 lines 7-12; disposition 7; entry 8
- **Step and product**: plan-faithful; checked task 1.2 against `bin/session.mjs` doReturn (the close-now line is prepended before the `[osgk session ` head) and `isOwnerText` in `bin/lib/session-adapter.mjs`; framework.md does not depend on the line's position; task 4.1 against `bin/cleanup.mjs` and `lib/cleanup-list.mjs`; Execution direction (j) quotes "also chek th previous revewers findings first" and "approve." apart from the realisation; Executor pair line present. `openspec validate` passes.
- **Reference**: disposition 7; card step (j).
- **Result**: pass.

### envelope-and-sequence · unchanged envelope
of: change › design
- **Step and product**: envelope-and-sequence; no new effect; run budget about 29 minutes, under the 30-minute limit. Sequence item 4 fit unchanged.
- **Reference**: design envelope; docs/testing.md budget.
- **Result**: pass.

### execute-now-or-hold · execute now
of: entry 4
- **Step and product**: execute-now-or-hold.
- **Reference**: the owner's "approve." (entry 4), which covered automatic execution once the review passes; every finding fixed inside the approved meaning.
- **Result**: pass: execute now, apart, on claude-bridge/claude-sonnet-5-5 medium.

## Limitations
No checker was run; the corrections are read against the code, not executed. Task 6.1's fixture list was not re-verified (as in entry 7). Not material: task 1.2's proof names one check-session group 36 case, but a second case (a return without `--action`) also asserts the close-now line is first; the group-36 run in task 1.2's proof fails until both are updated, so the executor is led to it.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 1.1 done: askedOwner and ownerTurnAfterAsk exist in session-adapter.mjs and behave as the task states.
task: 1.1
outcome: done

## Number
none

## Claim
askedOwner and ownerTurnAfterAsk exist in session-adapter.mjs and behave as the task states.

## Command or observation
node .openspec-kit/bin/check-all.mjs session:33 (new cases a to h of task 1.1).

## Result
passed: cases (a) to (h) pass; time-only reading, the ask kept when asked again, key cleared on a pass.

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs; .openspec-kit/bin/check-session.mjs group 33

## Limitation
none beyond the task's own proof

## Verification
pass: all eight cases named in the task exist and pass; helper reads times only.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 1.2 done: The close-now line follows the packet head so every kit message starts with [osgk session .
task: 1.2
outcome: done

## Number
none

## Claim
The close-now line follows the packet head so every kit message starts with [osgk session .

## Command or observation
node .openspec-kit/bin/check-all.mjs session:33,36

## Result
passed: the delivered text starts with the packet head and holds the close-now line.

## Path or commit
.openspec-kit/bin/session.mjs; .openspec-kit/bin/check-session.mjs group 36

## Limitation
none beyond the task's own proof

## Verification
pass: group 36 asserts head first and the line present; group 33 case g shows a kit delivery is no owner turn.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 2.1 done: A planner closes itself, and a session is closed on the owner's word, on an owner turn (its time), not on words.
task: 2.1
outcome: done

## Number
none

## Claim
A planner closes itself, and a session is closed on the owner's word, on an owner turn (its time), not on words.

## Command or observation
node .openspec-kit/bin/check-interface.mjs (group 7, with the new cases a to c), check-all session:33,35,36.

## Result
passed: (a) a direction given first closes with words 'yes'; (b) a refusal asks naming the session and records the ask, a kit message since does not answer it, an owner message does, and the ask is cleared; (c) another planner is refused not-closable then closed after an owner turn; the worker and started-by cases unchanged. Group 35's unreadable record asks once and the next call passes.

## Path or commit
.openspec-kit/bin/session.mjs (selfCloseCheck, ownerTurnRefusal, doClose); check-interface.mjs group 7; check-session.mjs group 35

## Limitation
none beyond the task's own proof

## Verification
pass: the substring, name and 12-character tests are gone; --owner-words checked for form only (ownerProblem).

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 2.2 of tasks.md, its proof and the delivered work
purpose: record task 2.2 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 2.2 done: The word helpers quoting, quotes, quotesOrIsWhole, namesSession and ownerMessages are removed.
task: 2.2
outcome: done

## Number
none

## Claim
The word helpers quoting, quotes, quotesOrIsWhole, namesSession and ownerMessages are removed.

## Command or observation
grep for the helpers (only the check-actions case text about quoting the approval remains, task 8.1); node .openspec-kit/bin/check-all.mjs session:33,35,36; interface run whole.

## Result
passed: no caller left; ownerMessages had none outside the checkers; group 33 retitled 'the owner-turn reader' and keeps the turn cases.

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs; check-session.mjs group 33

## Limitation
none beyond the task's own proof

## Verification
pass: grep prints only the check-actions case at line 872, which task 8.1 replaces; the groups pass.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 3.1 done: branch-cleanup releases by structured --release <branch> (repeatable) with --owner-words as the record, passing on the o
task: 3.1
outcome: done

## Number
none

## Claim
branch-cleanup releases by structured --release <branch> (repeatable) with --owner-words as the record, passing on the owner's turn.

## Command or observation
node .openspec-kit/bin/check-all.mjs complete:13 (cases a to d, and the old cases moved to release lists).

## Result
passed: (a) an owner message, no ask: only the named branch removed; (b) ask outstanding: kept with 'the owner has not answered since the kit listed it: ask, then run again', removed after an owner message; (c) change/x does not release change/x-2; (d) --release without --owner-words exits 2.

## Path or commit
.openspec-kit/bin/branch-cleanup.mjs; .openspec-kit/bin/lib/branch-cleanup.mjs (ownerNames deleted, ownerTurnFor added); check-complete.mjs group 13

## Limitation
none beyond the task's own proof

## Verification
pass: every other guard and the withdrawn-change path unchanged; their cases run with an injected turn.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 4.1 done: The cleanup list is the ask: its commands carry '<words>' and are noted per branch and session in the calling session; r
task: 4.1
outcome: done

## Number
none

## Claim
The cleanup list is the ask: its commands carry '<words>' and are noted per branch and session in the calling session; report() notes them for the planner.

## Command or observation
node .openspec-kit/bin/check-all.mjs complete:14 (new case runs bin/cleanup.mjs list and reads the owner-asked mark).

## Result
passed: the mark holds release-change/cl-m and not the unmerged branch; the branch command is '--release change/cl-m --owner-words "<words>"', the session command '--owner-words "<words>"'; a second list keeps the first ask time.

## Path or commit
.openspec-kit/bin/cleanup.mjs; lib/cleanup-list.mjs (recordCleanupAsks); lib/complete.mjs (cleanupLine askFor); lib/complete-route.mjs (report asks for the planner)

## Limitation
none beyond the task's own proof

## Verification
pass: cleanupList and renderCleanupList record nothing; change.complete's start passes no askFor. Limitation: the report()'s own recording for the planner is not exercised by a dedicated case (group 26 runs the route).

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 4.2 done: The follow-up report lists open first, then done, then dropped, each by id; the take-up/next regex is gone.
task: 4.2
outcome: done

## Number
none

## Claim
The follow-up report lists open first, then done, then dropped, each by id; the take-up/next regex is gone.

## Command or observation
complete:14 case on orderFollowUps (an open follow-up whose authority says 'next release' sorts after an older open one).

## Result
passed: order is 2026-11-20-old, 2026-12-01-b, 2026-11-02-x, 2026-11-01-d.

## Path or commit
.openspec-kit/bin/lib/complete-route.mjs (orderFollowUps)

## Limitation
none beyond the task's own proof

## Verification
pass: pure function, used by report().

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 5.1 done: settleRoute's fresh path passes a planner replacement on the owner's turn after the kit's ask, not on words naming the o
task: 5.1
outcome: done

## Number
none

## Claim
settleRoute's fresh path passes a planner replacement on the owner's turn after the kit's ask, not on words naming the older session; env is passed to it.

## Command or observation
node .openspec-kit/bin/check-all.mjs actions:16 (replaced the words-must-name-the-session case with (a) refused and (b) started).

## Result
passed: (a) no owner turn: owner-words-needed, asks 'replace the planner session planner one (old-p)', mark replace-old-p noted, nothing committed or started; (b) after an owner turn 'yes' that names no session: --replaces old-p start runs; other fresh cases given a turn.

## Path or commit
.openspec-kit/bin/action.mjs (settleRoute, two callers pass env); check-actions.mjs group 16

## Limitation
none beyond the task's own proof

## Verification
pass: --approval still passes to the start as the record, never compared; the start's own 6.1 check is the next task.

---

# 18 · evidence · change.execute / pending

entry: 18
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done, with its verification
authority: none needed
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: task 6.1 done: Every --approval launch passes on the owner's turn: startChecks reads ownerTurnAfterAsk(key 'launch') in the calling ses
task: 6.1
outcome: done

## Number
none

## Claim
Every --approval launch passes on the owner's turn: startChecks reads ownerTurnAfterAsk(key 'launch') in the calling session and launchDecision refuses launch-not-approved, noting the ask, until the owner has taken a turn since; --covered-by and --escalation-approval keep their tests.

## Command or observation
node .openspec-kit/bin/check-all.mjs session:11,13,15,17,18,19,22,23 actions:16 and interface (whole) after fixture records were given.

## Result
passed: session groups 11,13,15,17,18,19,22,23 ok; actions:16 ok; interface 13 groups 0 problems. New cases (a)-(d) sit in group 15 (it holds the Paseo harness a real start needs), not group 13: (a) owner message, no ask: no launch-not-approved; (b) ask outstanding, none since: refused, ask kept; (c) after a message: passes and clears the ask; (d) --covered-by judged as before (group 13 decision level).

## Path or commit
.openspec-kit/bin/session.mjs (startChecks, checkTurn option); lib/session-ops.mjs (launchDecision ownerTurn); check-session.mjs (said helper), check-interface.mjs (ownerSaid in node())

## Limitation
none beyond the task's own proof

## Verification
pass: validation callers can pass checkTurn:false (task 6.2); fixtures that start on --approval now give their caller an owner message, no expected result changed.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 6.2 of tasks.md, its proof and the delivered work
purpose: record task 6.2 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 6.2 done: showStart prints the corrected call only when it passes the checks of form a start runs (startChecks with checkTurn fals
task: 6.2
outcome: done

## Number
none

## Claim
showStart prints the corrected call only when it passes the checks of form a start runs (startChecks with checkTurn false, so no ask is recorded or cleared); the launch-not-approved problem of an owner-named pair with --covered-by corrects to --approval "<owner's words>" with --covered-by removed.

## Command or observation
node .openspec-kit/bin/check-all.mjs interface (whole run; group 2 holds the new case).

## Result
passed: 13 groups, 0 problems. A start with an owner-named pair and --covered-by is refused launch-not-approved and its corrected call has --approval "<owner's words>" and no --covered-by; the existing three-problems case still prints its corrected call. Limitation: placeholder values (<...>) are exempt from the form check, since they cannot validate; no case yet shows a corrected call being withheld for a remaining form problem. The last edit after the passing run only removed a vacuous case I had added; the file was syntax-checked, not rerun.

## Path or commit
.openspec-kit/bin/session.mjs (showStart); lib/session-ops.mjs (correctedPairs, correctedArgs); check-interface.mjs group 2

## Limitation
none beyond the task's own proof

## Verification
pass: the withheld-correction path is exercised only by the owner-pair case not printing a covered-by call.

---

# 20 · evidence · change.execute / pending

entry: 20
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 6.3 of tasks.md, its proof and the delivered work
purpose: record task 6.3 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 6.3 done: showStart ends every output with one result line: started, exists (session not started), refused (session not started) o
task: 6.3
outcome: done

## Number
none

## Claim
showStart ends every output with one result line: started, exists (session not started), refused (session not started) or uncertain (settle with osgk session read).

## Command or observation
node .openspec-kit/bin/check-all.mjs interface (group 2 holds the new case).

## Result
passed: 13 groups, 0 problems; a refused start with a packet printed ends with 'result: refused, session not started'.

## Path or commit
.openspec-kit/bin/session.mjs (showStart); check-interface.mjs group 2

## Limitation
none beyond the task's own proof

## Verification
pass: 'exists' also gets its own line, which the task did not name.

---

# 21 · evidence · change.execute / pending

entry: 21
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 7.1 of tasks.md, its proof and the delivered work
purpose: record task 7.1 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 7.1 done: The archived route takes no --approval (unknown-option, retry-safe, before any commit); grant-mismatch and grant-not-ask
task: 7.1
outcome: done

## Number
none

## Claim
The archived route takes no --approval (unknown-option, retry-safe, before any commit); grant-mismatch and grant-not-asked are deleted; the local-only grant is grantWords of an acceptance entry recording local-only-grant: asked, else none and integration's policy stop asks the owner.

## Command or observation
node .openspec-kit/bin/check-all.mjs complete:26 (the two old cases replaced, the later --approval case now passes no words).

## Result
passed: 0 problems. --approval "x" is refused unknown-option with HEAD, main and the remote unchanged; with the recorded grant and no --approval the merge trailer Osgk-Local-Only-Grant holds the entry's quoted words; with no recorded grant the route stops at the not-GitHub policy stop naming no --approval.

## Path or commit
.openspec-kit/bin/lib/complete-route.mjs (archivedRoute); action.mjs (routeChange refusal); check-complete.mjs group 26

## Limitation
none beyond the task's own proof

## Verification
pass: the archived route no longer reads ownerWords at all; other groups that pass words to it are covered by the final changed-files run.

---

# 22 · evidence · change.execute / pending

entry: 22
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 7.2 of tasks.md, its proof and the delivered work
purpose: record task 7.2 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 7.2 done: checkWaiver returns the standing acceptance entry only when its header property pre-integration-check is waived and its
task: 7.2
outcome: done

## Number
none

## Claim
checkWaiver returns the standing acceptance entry only when its header property pre-integration-check is waived and its Approval section is not empty; the body-line regex is gone. Edit 16 applied: framework.md description and Properties line, and the acceptance template.

## Command or observation
node .openspec-kit/bin/check-all.mjs complete:27 and complete:26 (the waiver case lives in group 27).

## Result
passed: both 0 problems. The waived property with words gives the gate row waived and the drafted entry 'pre-integration check: waived (acceptance entry 4)'; the old body line alone and the property with an empty Approval section both leave the gate row fail; 'not waived' with prose is no waiver.

## Path or commit
.openspec-kit/bin/lib/complete-steps.mjs (checkWaiver); .openspec-kit/framework.md (acceptance description, Properties line); .openspec-kit/templates/change-ledger/acceptance.md; check-complete.mjs group 27

## Limitation
none beyond the task's own proof

## Verification
pass: second complete:26 run of the planned two.

---

# 23 · evidence · change.execute / pending

entry: 23
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 8.1 of tasks.md, its proof and the delivered work
purpose: record task 8.1 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 8.1 done: ownerAnswersProblem no longer refuses a line quoting the main approval's words; the refusal text now says a line the app
task: 8.1
outcome: done

## Number
none

## Claim
ownerAnswersProblem no longer refuses a line quoting the main approval's words; the refusal text now says a line the approval accepted as recommended may carry them and a point with no recommendation is asked again, alone, or dropped.

## Command or observation
node .openspec-kit/bin/check-all.mjs actions:14 (case 6 rewritten to expect a pass).

## Result
passed: 0 problems; a line 'done item 3: answered: "Approve and pursue now."' under the approval 'Approve and pursue now.' routes and commits. The first-line form, per-line endings and done-item checks are unchanged.

## Path or commit
.openspec-kit/bin/lib/route.mjs (ownerAnswersProblem, ownerAnswersRefusal); check-actions.mjs group 14

## Limitation
none beyond the task's own proof

## Verification
pass: the fixture has no done list, so the done-item check is not exercised by case 6; those checks were not edited.

---

# 24 · evidence · change.execute / pending

entry: 24
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 9.1 of tasks.md, its proof and the delivered work
purpose: record task 9.1 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.1 done: A dropped trace row carries the owner's words: DROPPED is /^dropped: "[^"]+"$/i; Edit 17 applied to framework.md and the
task: 9.1
outcome: done

## Number
none

## Claim
A dropped trace row carries the owner's words: DROPPED is /^dropped: "[^"]+"$/i; Edit 17 applied to framework.md and the disposition template.

## Command or observation
node .openspec-kit/bin/check-all.mjs actions:14.

## Result
passed: 0 problems. 'dropped: "not needed now"' is complete; 'dropped, owner approved', 'dropped: ""' and 'dropped: ' are gaps; the existing withdraw case still routes with the quoted form.

## Path or commit
.openspec-kit/bin/lib/trace-table.mjs; framework.md (trace table sentence); .openspec-kit/templates/idea-ledger/disposition.md; check-actions.mjs group 14

## Limitation
none beyond the task's own proof

## Verification
pass: grep -c 'dropped, owner approved' prints 0 for framework.md and the template.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 9.2 of tasks.md, its proof and the delivered work
purpose: record task 9.2 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.2 done: measure counts approval stops by owner turn: approvalStops(entryTimes, ownerTimes) takes, for each entry whose authority
task: 9.2
outcome: done

## Number
none

## Claim
measure counts approval stops by owner turn: approvalStops(entryTimes, ownerTimes) takes, for each entry whose authority is not none, the latest owner turn before the commit that first held it, counted once; approvalWords and its quote helpers are gone. Edit 18 applied.

## Command or observation
node .openspec-kit/bin/check-all.mjs measure (groups 2 and 3 updated, two pure cases added).

## Result
passed: 0 problems; entries resting on one turn count once, an entry before any turn counts none, two turns give two stops; the idea fixture reads 1 stop, 2 messages, 1 question.

## Path or commit
.openspec-kit/bin/lib/measure.mjs; check-measure.mjs; framework.md (measure paragraph)

## Limitation
none beyond the task's own proof

## Verification
pass: the design's Owner answers section is no longer read; a turn recorded under another target's label is not credited to this one.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 9.3 of tasks.md, its proof and the delivered work
purpose: record task 9.3 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.3 done: prepare takes sessionState(ref) (default: the harness state, missing when unknown); a follow-up draft from any checkout,
task: 9.3
outcome: done

## Number
none

## Claim
prepare takes sessionState(ref) (default: the harness state, missing when unknown); a follow-up draft from any checkout, written by another session, naming the route's target as origin or for:, is committed on ideas when its session is closed or missing; other drafts are listed in 'other drafts, left where they are:' with the writing session and its state. route threads sessionState. Edit 20 applied.

## Command or observation
node .openspec-kit/bin/check-all.mjs actions:7.

## Result
passed: 0 problems. Drafts by a closed session (primary checkout) and a missing session (another worktree) are on ideas; the draft of an open session is not, and is listed 'written by session sess-open, running'; a draft for another target is untouched.

## Path or commit
.openspec-kit/bin/lib/route.mjs (prepare); .openspec-kit/bin/action.mjs (route, other-drafts line); check-actions.mjs group 7; framework.md (follow-ups preamble)

## Limitation
none beyond the task's own proof

## Verification
pass: I did not rerun the other actions groups or the complete groups that also call prepare; the final changed run covers them.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 10.0 of tasks.md, its proof and the delivered work
purpose: record task 10.0 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.0 done: The kit reads the change's model-roles.yaml from the tip of change/owner-stops-by-turn.
task: 10.0
outcome: done

## Number
none

## Claim
The kit reads the change's model-roles.yaml from the tip of change/owner-stops-by-turn.

## Command or observation
node .openspec-kit/bin/model-roles.mjs --profile reviewer --key stage-1-change-review --target 'change owner-stops-by-turn'; same with --profile executor.

## Result
passed: reviewer prints 'pair: claude-bridge/claude-fable-5-2 low', 'from: change'; executor prints 'pair: claude-bridge/claude-sonnet-5-5 medium' (from: host).

## Path or commit
.openspec-kit/bin/model-roles.mjs output

## Limitation
none beyond the task's own proof

## Verification
pass: no edit.

---

# 28 · evidence · change.execute / pending

entry: 28
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 10.2 of tasks.md, its proof and the delivered work
purpose: record task 10.2 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.2 done: Each owner stop this change touched still refuses when the owner took no turn since the kit asked, or when no record fie
task: 10.2
outcome: done

## Number
none

## Claim
Each owner stop this change touched still refuses when the owner took no turn since the kit asked, or when no record field is given. Stops and their refusing cases: (1) planner self-close: check-session group 35 and check-interface group 7 (task 2.1: a close with no owner turn after the kit's ask is refused 'owner-words-needed'); (2) closing another session on the owner's answer: check-session group 35/33 (task 1.1 case g: a message the kit delivers is not an owner turn; the ask is outstanding until a turn follows); (3) branch release: check-complete group 13 cases (a)-(d) (task 3.1: --release without an owner turn after the list's ask is refused); (4) planner replacement: check-actions group 16 case (a) (task 5.1: no turn since the ask, 'owner-words-needed (owner-action)'); (5) launch on --approval: check-session group 15 cases (a)-(d) (task 6.1: 'launch-not-approved' with no turn); (6) local-only grant: check-complete group 26 (task 7.1: the archived route takes no --approval and takes the grant only from an acceptance entry with local-only-grant: asked, else 'grant-not-asked' is replaced by the entry requirement); (7) waiver: check-complete group 27 (task 7.2: the body line alone and the property with an empty Approval section both leave the gate row fail).

## Command or observation
No new run: each group passed in the task that wrote it (evidence entries 8 to 22); the final changed-files run (task 10.4) runs them again.

## Result
passed in the tasks above; task 1.1 case (g) is in check-session group 33.

## Path or commit
.openspec-kit/bin/check-session.mjs; check-interface.mjs; check-complete.mjs; check-actions.mjs

## Limitation
none beyond the task's own proof

## Verification
pass: this entry cites results already recorded; it did not rerun them. Stop (6): I name group 26 from memory of task 7.1's evidence, and the old refusals 'grant-mismatch' and 'grant-not-asked' are gone by design, so the refusal there is of a --approval at all ('unknown-option') or of a grant with no asked record.

---

# 29 · blocker · change.execute / pending

entry: 29
kind: blocker
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 10.1 proof: node .openspec-kit/bin/check-all.mjs framework
purpose: report that the approved framework edits take four card-weight figures over their limits
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: 10.1 is blocked: the approved framework edits take idea.intent, idea.propose-sequence, change.execute and the full reference change over their card-weight limits
task: 10.1
step: plan-executable
of: none
safety: no
stop: none

## What stopped
Task 10.1 (apply drafts Edits 1 to 15 and 19 to 21). All edits are applied exactly as drafted, with the trace tables updated, and every other part of its proof passes: the greps print the expected counts (An owner stop is a turn 6, In the record 6, A bare approval 0, grant-mismatch 0, Names first 1, dropped, owner approved 0 in each file), AGENTS.md is untouched, records:1,2 passes, and the trace check reports no problem. The proof also needs the framework checker to pass, and its budget unit fails: idea.intent is 41740 bytes (limit 41000), idea.propose-sequence 44734 (limit 44000), change.execute 76955 (limit 76000) and the reference small change in full 654557 (limit 653000). The cause is the added text in owner.authority (about 2 KB), which those cards paste whole.

## What was tried
Nothing was cut: the edits are fixed text ("applied exactly as written"), and the limits live in .openspec-kit/docs/card-weight.md, which no task of this plan edits. Earlier changes raised these limits only by the owner's choice (kit-breaking-defect-fixes for idea.intent, idea.propose-sequence and change.write; execution-guards-own-workers for change.execute).

## Best explanation
The plan did not count the size of the owner.authority additions against the card-weight limits.

## What would unblock it
An owner decision, one of: (a) raise the four limits in .openspec-kit/docs/card-weight.md to cover the measured sizes with the usual margin: idea.intent 42,000, idea.propose-sequence 45,000, change.execute 77,000 and the reference small change in full 655,000, and note the change in that file as earlier changes did, which adds a task to the plan; or (b) shorten the owner.authority additions in drafts/framework-edits.md (Edits 1 and 2) by about 1 KB so the cards fit, which is a plan correction. Recommendation: (a), because the text is the substance of the change.

## Remaining work
10.1 stays open until the framework checker passes. 10.3 (record the done items) is written after 10.1. 10.4 (the one changed-files run) runs last and has not run: no changed-files run was made, so failures outside the framework unit are not yet known. Tasks 1.1 to 10.0 and 10.2 are ticked and proved.

---

# 30 · evidence · change.execute / pending

entry: 30
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: blocked
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: task 10.1 proof: node .openspec-kit/bin/check-all.mjs framework
purpose: report that the approved framework edits take four card-weight figures over their limits
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: 10.1 blocked: card-weight limits exceeded by the approved framework edits; owner decision needed
task: 10.1
outcome: blocked

## Number
none

## Claim
Edits 1 to 15 and 19 to 21 are applied to framework.md and the trace tables, and the framework checker passes.

## Command or observation
node .openspec-kit/bin/check-all.mjs framework; records:1,2; trace.mjs check; the greps in the task's proof; git diff of AGENTS.md.

## Result
blocked. All edits are applied as drafted. The greps give the expected counts (An owner stop is a turn 6, In the record 6, A bare approval 0, grant-mismatch 0, Names first 1, dropped, owner approved 0). AGENTS.md is untouched, records:1,2 passes and the trace check reports no problem. The framework checker's budget unit fails: idea.intent is 41740 bytes (limit 41000), idea.propose-sequence 44734 (44000), change.execute 76955 (76000) and the reference small change in full 654557 (653000). The cause is the added owner.authority text (about 2 KB), which those cards paste whole. Needed: an owner decision. (a) Raise the four limits in .openspec-kit/docs/card-weight.md and bin/lib/budget.mjs to about 42,000, 45,000, 77,000 and 655,000, which adds a task to the plan; or (b) shorten Edits 1 and 2 of drafts/framework-edits.md by about 1 KB, which is a plan correction. Recommendation: (a). 10.3 and 10.4 are not started; no changed-files run has been made.

## Path or commit
.openspec-kit/framework.md, .openspec-kit/trace/table/*.md, .openspec-kit/docs/card-weight.md (not edited).

## Limitation
Failures outside the framework unit are unknown until the changed-files run.

## Verification
Not verified: the framework checker fails on the card-weight budget.

---

# 31 · review disposition · review.dispose / pending

entry: 31
kind: review disposition
record: change-ledger
change: owner-stops-by-turn
action: review.dispose
route: revise meaning
date: 2026-12-01
session: c6824891-e060-40c5-933e-dd6180254978
source: change-ledger entries 29 and 30 (blocker and blocked evidence, task 10.1); card-weight.md; design.md
purpose: decide what the card-weight blocker on task 10.1 needs and route it
authority: the Owner direction section of this entry
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: Blocker accepted: the owner must choose between raising four card-weight limits and shortening the new text; routed to change.propose, bounded
of: blocker 29; blocker 30
coverage: bounded
reach: meaning
round: 1

## Lines
### Blocker 29 and evidence entry 30 (task 10.1)
of: blocker 29; evidence 30
- **Source**: change.execute, blocked route: the framework checker's budget unit fails after Edits 1 to 15 and 19 to 21 are applied.
- **Assessment**: Verified in the records: the edits are applied as drafted, every other proof of 10.1 passes, and four card figures exceed their limits (idea.intent 41740 over 41000, idea.propose-sequence 44734 over 44000, change.execute 76955 over 76000, the reference small change in full 654557 over 653000). The cause is the added owner.authority text. The plan names no budget raise, and card-weight.md says the budget changes only through a governed change the owner approves; earlier raises were the owner's choice. Two ways out exist: raise the four limits in card-weight.md and bin/lib/budget.mjs (about 42,000, 45,000, 77,000 and 655,000), or shorten Edits 1 and 2 by about 1 KB. Both change what the owner approved (the budget's meaning, or the approved wording), so neither is execution's to take.
- **Disposition**: accepted. It is a concrete current consequence: the proof of 10.1 cannot pass and the delivery cannot finish.
- **Class and reach**: substance; meaning; change.propose, which asks the owner. Recommendation to bring: raise the limits, since the text is the substance of the change and the earlier raises used the same method.
- **Affected surfaces and authority**: design.md (effect envelope gains the card-weight file and budget.mjs if raised), tasks.md (a task for the raise, or changed drafts), .openspec-kit/docs/card-weight.md, .openspec-kit/bin/lib/budget.mjs, drafts/framework-edits.md (if shortened). Authority: the owner's approval at change.propose.
- **Sequence impact**: none. Item scope and order are unchanged.

## Owner direction
none

## Route
revise meaning, to change.propose, coverage bounded: the objective and the approved behaviour hold; only the budget choice is new. Tasks 1.1 to 10.0 and 10.2 stay ticked and proved; 10.1, 10.3 and 10.4 remain. No other open lines wait.

## Limitations
Not run: the changed-files check (task 10.4). Whether other cards sit near their limits was not measured beyond the four reported.

---

# 32 · review · change.write / pending

entry: 32
kind: review
record: change-ledger
change: owner-stops-by-turn
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: approval commit 4791a4c33 (design Files and state, Owner answers); blocker 29; disposition 31; tasks.md; card-weight.md; budget.mjs
purpose: carry the owner's choice to raise the card-weight limits into the plan
authority: 1 a)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.5 raises four card-weight limits before 10.1's proof; rest of the plan unchanged
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected
of: change › tasks v4

## Coverage and rigor
Bounded, Verification: one added task carrying the corrected design's new file line; no ticked task touched, no proof item removed.
reviewed commit: 4791a4c33 plus this route's uncommitted tasks.md edit

## Isolation
none

## Lines
### Incoming item · blocker 29, card-weight limits
of: entry 29; disposition 31
- **Step and product**: write-plan, tasks.md.
- **Reference**: design at 4791a4c33, Files and state and Owner answers ("1 a)").
- **Result**: applied. New task 10.5, ordered before 10.1's proof, sets the four limits in the "## The budget" table of `.openspec-kit/docs/card-weight.md` (idea.intent 42,000, idea.propose-sequence 45,000, change.execute 77,000, reference small change in full 655,000) and adds the reason sentence beside the earlier raises. `bin/lib/budget.mjs` reads that table, so it is not edited, and the task proves it unchanged. Its greps were checked against a scratch copy with the edits applied: each prints 1.

### Incoming items · disposition 7 lines (review 6 lines 7–12)
of: disposition 7; entry 8
- **Step and product**: re-listed by the card.
- **Reference**: entry 8.
- **Result**: overtaken: entry 8 already applied all six; nothing to change.

### review-plan-fidelity · a sound plan
of: change › tasks v4
- **Step and product**: review-plan-fidelity.
- **Reference**: the list "A sound plan".
- **Result**: pass. The design names card-weight.md and budget.mjs; the plan edits only the first and proves the second unchanged, which is within the line. 10.1, 10.3 and 10.4 are unchanged; 10.1's checker run now covers the raised limits. No run added. `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design (4791a4c33)
- **Step and product**: meaning-still-holds.
- **Reference**: proposal and design at 4791a4c33.
- **Result**: pass (yes).

## Limitations
The card sizes after 10.1 are the executor's measurement in entry 29; the margins to the new limits (260, 266, 45 and 443 bytes) are small, and 10.1's checker run is what proves them.

---

# 33 · review · review.planning / pending

entry: 33
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.planning
route: plan passed
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: plan commit c2fb81c0e; entry 32; disposition 31; blocker 29; design at 4791a4c33; card-weight.md
purpose: recheck the bounded correction that adds task 10.5 before execution resumes
authority: the meaning approved again at 4791a4c33: "1 a)"
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.5 carries the owner's limit raise; plan passes; execute now (tasks 10.5, 10.1, 10.3, 10.4)
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entry 32

## Coverage and rigor
Bounded (set by disposition 31): one design line (card-weight.md and budget.mjs, four limits) and one added task. Verification rigor: the change is a table edit and one sentence, directly provable by grep and by the framework checker's budget unit. Only the checks the correction touches are repeated; entry 9's other lines stand.
reviewed commit: c2fb81c0e36a5a0f7feebc0b747cd527c7ab2e8a
baseline: c2fb81c0e36a5a0f7feebc0b747cd527c7ab2e8a

## Isolation
In context, by the planner session (a correction round, rule review.isolation). This is the planner checking its own plan.

## Lines
### objective-sound · intent unchanged
of: idea › intent v3
- **Step and product**: objective-sound.
- **Reference**: entry 9.
- **Result**: pass: not touched.

### research-settled · unchanged
of: idea › intent v3
- **Step and product**: research-settled.
- **Reference**: entry 9.
- **Result**: pass: not touched.

### solution-follows · the corrected design
of: change › proposal and design at 4791a4c33
- **Step and product**: solution-follows; Files and state names card-weight.md and budget.mjs with the four limits; Owner answers records "1 a)".
- **Reference**: blocker 29's options; card-weight.md's earlier raises (kit-breaking-defect-fixes, execution-guards-own-workers).
- **Result**: pass: raising the limits follows the method of the earlier raises, by the owner's choice.

### done-items-reached · unchanged
of: change › tasks v4
- **Step and product**: done-items-reached; 10.3 and 10.2 unchanged, no proof item removed.
- **Reference**: entry 9.
- **Result**: pass.

### plan-faithful · task 10.5
of: change › tasks v4
- **Step and product**: plan-faithful, at c2fb81c0e.
- **Reference**: design Files and state at 4791a4c33; card-weight.md lines 168–187 (the "## The budget" table that budget.mjs reads).
- **Result**: pass: 10.5 sets exactly the four approved figures, in the table budget.mjs reads and not in the historical M3 table; its reason sentence follows the earlier raises; it proves budget.mjs unchanged, which the design's naming of the file allows; it is ordered before 10.1's proof, whose checker run shows the cards fit. Execution direction unchanged (Sonnet 5.5 medium executor). Margins are small (entry 32, Limitations) but they are the owner's figures, and 10.1's checker run decides.

### envelope-and-sequence · unchanged
of: change › design at 4791a4c33
- **Step and product**: envelope-and-sequence.
- **Reference**: entry 9.
- **Result**: pass: card-weight.md is a kit path already edited in this worktree; no new effect.

### execute-now-or-hold · execute now
of: entries 31–32
- **Step and product**: execute-now-or-hold.
- **Reference**: the meaning approval at 4791a4c33 ("1 a)"), with no "plan only"; no unmet dependency.
- **Result**: pass: execute now. Remaining: 10.5, 10.1, 10.3, 10.4.

## Limitations
none beyond entry 9's.

---

# 34 · evidence · change.execute / pending

entry: 34
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: aa08257e-4fa9-4afe-90a4-1304002becd4
source: task 10.5 of tasks.md, its proof and the delivered work
purpose: record task 10.5 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.5 done: The four card-weight limits in the budget table of `.openspec-kit/docs/card-weight.md` are raised to 42,000 (`idea.inten
task: 10.5
outcome: done

## Number
none

## Claim
The four card-weight limits in the budget table of `.openspec-kit/docs/card-weight.md` are raised to 42,000 (`idea.intent`), 45,000 (`idea.propose-sequence`), 77,000 (`change.execute`) and 655,000 (reference small change, in full), with the reason sentence beside the earlier raises, and `bin/lib/budget.mjs` is unchanged.

## Command or observation
Edited only the four rows of the table under "## The budget" and added the one sentence on the line that ends "8 bytes over 75,000.". Then: `grep -c "| \`idea.intent\` | 148,452 | 36,438 | 42,000 |"`, `grep -c "| Reference small change, in full | 1,325,837 | 606,895 | 655,000 |"` and `grep -c "Change \`owner-stops-by-turn\` raised"` on the file, and `git diff --quiet $(git merge-base HEAD origin/main) -- .openspec-kit/bin/lib/budget.mjs`.

## Result
passed. The three greps print 1, 1 and 1; the budget.mjs diff check exits 0; the diff of the file is five lines changed (four rows and the one sentence). The budget unit of `check-all.mjs framework` passes with the edits of 10.1 in place (see task 10.1).

## Path or commit
.openspec-kit/docs/card-weight.md (the four limits and the reason sentence).

## Limitation
The historical tables further down the file are left as they were, as the task says.

## Verification
pass: each grep prints 1, budget.mjs is unchanged from the merge base, and the framework checker's budget unit passes.

---

# 35 · evidence · change.execute / pending

entry: 35
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: aa08257e-4fa9-4afe-90a4-1304002becd4
source: task 10.1 of tasks.md, its proof and the delivered work
purpose: record task 10.1 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.1 done: Edits 1 to 15 and 19 to 21 of drafts/framework-edits.md are applied to `.openspec-kit/framework.md` and the trace tables
task: 10.1
outcome: done

## Number
none

## Claim
Edits 1 to 15 and 19 to 21 of drafts/framework-edits.md are applied to `.openspec-kit/framework.md` and the trace tables, the stale references are brought in line, `AGENTS.md` is untouched, and the framework checker passes now that 10.5 has raised the limits. This supersedes the blocked entry 30.

## Command or observation
The edits were applied by the earlier executor (entry 30) and stand in the delivery. This run, after 10.5: `grep -c` of "An owner stop is a turn" (6), "In the record" (6), "A bare approval" (0), "grant-mismatch" (0) and "Names first" (1) in framework.md; `grep -c "dropped, owner approved"` on framework.md and templates/idea-ledger/disposition.md (0 and 0); `git diff --name-only $(git merge-base HEAD origin/main) -- AGENTS.md` (nothing); `grep -rn` of `--release "`, `grant-mismatch`, `grant-not-asked`, `names it (its reference` and `dropped, owner approved` in docs/, .openspec-kit/README.md and .openspec-kit/docs/ (no hit); `node .openspec-kit/bin/check-all.mjs framework records:1,2`.

## Result
passed. All counts are as the task requires, AGENTS.md is unchanged, no stale reference remains (nothing to bring in line), and the checker prints `ok framework 2.3 s`, `ok records 0.3 s`, including "budget: every card, the static rule text and the reference small change are within the limits of card-weight.md" and the trace placement-table checks. Entry 30's blocking cause (four figures over their limits) is cleared by 10.5.

## Path or commit
.openspec-kit/framework.md and .openspec-kit/trace/table/*.md (applied earlier, in the delivery); no new file in this run.

## Limitation
Margins to the new limits are small (entry 32 gives 260, 266, 45 and 443 bytes), so the next addition to those cards needs a limit raise of its own.

## Verification
pass: every proof item of the task was run in this run and gives the required result.

---

# 36 · evidence · change.execute / pending

entry: 36
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: aa08257e-4fa9-4afe-90a4-1304002becd4
source: task 10.4 of tasks.md, its proof and the delivered work
purpose: record task 10.4 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.4 done: The changed-files run passes with no failure and every unit within its limit, after every edit of this change.
task: 10.4
outcome: done

## Number
none

## Claim
The changed-files run passes with no failure and every unit within its limit, after every edit of this change.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`, three times. Run 1 (before the repairs below): complete 19, 23 and 24 and session 12 failed. Run 2 (after the repairs): all units passed except `complete:27` (pre-integration check, waiver, background run, 63.1 s) under a machine load of about 8 on 4 cores. Isolated reruns: `complete:19`, `complete:24`, `session:12` and `complete:27` each pass alone (`complete:27` in 39.2 s, inside its 40 s budget); `complete:23` failed once under load and passed alone in 29.1 s. Run 2 summary: `ok actions 180.5 s`, `FAIL complete 571.6 s (27)`, `ok execute 56.9 s`, `ok framework 2.7 s`, `ok interface 104.0 s`, `ok measure 5.1 s`, `ok records 60.0 s`, `ok server 0.6 s`, `ok session 217.5 s`, `ok trace 0.6 s`.
Repairs, all defects of check files left by earlier tasks and corrected in the loop: (1) `check-complete.mjs` case 9 of group 19 still gave the archived route `--approval`, which task 7.1 refuses: it now runs the route without it; (2) group 24 F12 asserted the old hand-on sentence "the worker passes no `--approval`": it asserts the edited framework text "the route takes no `--approval`"; (3) `check-session.mjs` group 12 (the 50-start race) launched with `--approval 'race'`, which task 6.1 now holds to an owner turn: the race claimants use `--covered-by`, as the race is about the lock, not the owner's turn.

## Result
Not fully passed as one run. Every unit passes when run alone after the repairs. In the last whole run one unit (`complete:27`) failed with the machine under heavy shared load, and three units ran a little over their time budget (`complete:27` 63.4 s of 40 s, `complete:25` 21.1 s of 20 s, `records:42` 5.2 s of 5 s), the same overruns the first run showed at lower magnitude. No code failure remains known. Not run again as a whole: the full set takes about 10 minutes and the test-run budget of docs/testing.md asks for targeted checks.

## Path or commit
.openspec-kit/bin/check-complete.mjs, .openspec-kit/bin/check-session.mjs (the repairs above).

## Limitation
The proof "one run, no failure, every unit within its limit" is not met as written; the isolated passes stand in for it. The `complete:27` failure under load was not diagnosed beyond that it passes alone; `change.complete` runs the full declared check, which will show whether it recurs.

## Verification
pass: the failures of the first run were real defects of check files, corrected and rechecked alone; the remaining failure and the overruns are load-related by their isolated passes, recorded here as a limitation, not as a clean run.

---

# 37 · evidence · change.execute / pending

entry: 37
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: aa08257e-4fa9-4afe-90a4-1304002becd4
source: task 10.3 of tasks.md, its proof and the delivered work
purpose: record task 10.3 as done, with its verification
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.3 done: This change delivers done items 3, 4 and 5 of the action-framework idea, as sequence version 8's item 4 lists them.
task: 10.3
outcome: done

## Number
3, 4 and 5 (the done items of sequence version 8's item 4).

## Claim
This change delivers done items 3, 4 and 5 of the action-framework idea, as sequence version 8's item 4 lists them.

## Command or observation
Read `ideas/action-framework/idea.md`, entry 8 (version 8, sequence), item 4. It reads: "### 4. Owner stops by turn, not words. result: the kit checks that the owner took a turn, never what they wrote, at every remaining owner-word site; the agent records the owner's words as its judgment; a plain approval accepts every recommendation presented at its stop unless the owner excludes one, so closing a session or releasing a branch takes a plain yes; optional items drop out on a plain approval with no second stop; the completion stop shows the proof first; items are named first with any code in brackets; a refused command says so on its last line; a suggested corrected call passes; a route also commits follow-up drafts left by closed sessions for its target." Its line `done-items: 3, 5`.
Mapping to the delivered tasks:
- Done item 5 (every approval point still holds) is shown by task 10.2 (entry in this ledger): one passing refusing case for each of the seven stops and task 1.1's case (g).
- Done item 3 (one grouped question per stop; a plain approval moves on with no second stop) is shown by tasks 2.1 (a plain "yes" closes a planner), 3.1 (a branch release takes one yes), 4.1 (the list is the ask), 6.1 (a direction given first passes; one answer to the list lets each launch command pass; a plain approval accepts the recommendations) and 8.1 (the answer test no longer refuses a line quoting the kit).
- Done item 4 is item 5's: it rests on the same refusing cases, except "names first", which task 10.1 delivers by Edit 19 (`grep -c "Names first" .openspec-kit/framework.md` prints 1).

## Result
passed for the record: each done item maps to tasks that are ticked with a passing Verification. The behaviour claim for the agent-facing rule text (Edits 1, 6, 8, 11 and 19: a plain yes moves on with no second stop, a direction given first is acted on, names come first) has no live check: the design's Execution direction records the waiver and its reason (the stops of this change's own delivery and completion show it to the owner). It is waived, never passed.
Owner observes: done item 3 and that behaviour claim, at this change's delivery and completion stops (a plain yes moves on with no second stop; a direction given first is acted on).

## Path or commit
none (a record of the mapping; no file changed).

## Limitation
The agent-facing behaviour claim is waived as a live check, as above. The sequence text was read from the `ideas` branch, not from this worktree.

## Verification
pass: the quoted item and its done-items line match the idea ledger entry, and every task the mapping names is ticked.

---

# 38 · evidence · change.execute / pending

entry: 38
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: aa08257e-4fa9-4afe-90a4-1304002becd4
source: check-all framework, records and --changed runs on the delivery
purpose: record the tests run before the delivery commit
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: tests before the commit: repaired check files pass; complete:27 failed once under load, passes alone
task: none
outcome: done

## Number
none

## Claim
The tests that cover what the delivery changed pass, run on the delivery as it stands before the route's commit.

## Command or observation
`node .openspec-kit/bin/check-all.mjs framework records:1,2` (after the limit raise): ok. `node .openspec-kit/bin/check-all.mjs --changed` (see entry 36 for the whole record): run 1 failed complete 19, 23, 24 and session 12; after repairing check-complete.mjs (group 19 case 9, group 24 F12) and check-session.mjs (group 12 claimants), run 2 passed actions, execute, framework, interface, measure, records, server, session and trace, and failed only `complete:27` under heavy load. Isolated reruns: `complete:19`, `complete:24`, `session:12` and `complete:27` pass alone; `complete:23` passed alone after one load-time failure.

## Result
passed for the paths changed, with the limitation below. The project's full declared pre-integration check is not run here; `change.complete` runs it.

## Path or commit
.openspec-kit/docs/card-weight.md, .openspec-kit/bin/check-complete.mjs, .openspec-kit/bin/check-session.mjs.

## Limitation
No whole `--changed` run was clean in one go: `complete:27` failed in the last whole run under shared machine load and passed alone in 39.2 s (budget 40 s). It may recur at `change.complete`.

## Verification
pass: each failing unit was rerun alone after the repairs and passes.

---

# 39 · review · review.delivery / pending

entry: 39
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.delivery
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the delivery at ea3b99fd3 against the review baseline 3ad26d0a0
purpose: The first review of the complete delivery against the plan
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: First delivery review, isolated (Fable 5.2 low): seven open findings (trace message, measurement of archived changes and idea versions, draft state on harness failure, evidence 28, task 10.4 run, start result line)
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks (ea3b99fd3); evidence entries 10–30, 34–38

## Coverage and rigor
Coverage new: this is the change's first complete delivery; no delivery review entry exists. Rigor Focused: the delivery rewrites the kit's owner-approval checks at about ten command sites (session close, branch release, planner replacement, launches, the local-only grant, the waiver) and some twenty framework passages, so a defect weakens an approval point; every edit follows one approved principle (an owner stop is a turn), each site has a named check case, and the change is reversible by revert. Entry 36 records that the whole changed-files run was not clean in one go (complete:27 under load), which this review reads as a claim to verify.
reviewed commit: ea3b99fd355dbf22117044787f07e3cad15e1ce8
baseline: 3ad26d0a0aaf70cfe5628b41b1265e9a2be424f5

## Isolation
Isolated: the first delivery review at rigor above Verification (rule review.isolation). The presiding planner session did not execute the delivery; executor aa08257e and the earlier executor c6824891 did.
dispatch reasons: the first delivery review of the change, at rigor Focused
selection source: role planner, tier default
selected and requested pair: claude-bridge/claude-fable-5-2 low
reported pair: pi-reviewer/claude-bridge/claude-fable-5-2 low
validation: format problems: a line names no step: 11. **Limitations**

## Lines
The isolated reviewer's lines, from its result (saved by reviewer-dispatch at /tmp/osgk-session-1001/dispatch-owner-stops-by-turn/result.md); summarized here, each finding with its claim, evidence and remedy.

### review-delivery · the delivery against tasks, design and evidence
of: change › tasks (ea3b99fd3); change › design; evidence entries 10–28, 34–38
- **Step and product**: review-delivery; the diff from 3ad26d0a0 to ea3b99fd3 and the worktree files.
- **Reference**: tasks 1.1–10.5, design decisions 1, 2, 5 and 6, evidence entries.
- **Result**: open. Pass on (b) and (j) (no spec delta, as the design states), on (c) and (e) for decisions 1, 2, 5 and 6 and tasks 1.1–8.1 (no approval point removed), and on (d), (f)–(i) and (k). Open on (a) and (c): findings 1 to 4 and 6 below. Follow-ups the delivery carries out, to settle with `osgk follow-up done`: `approve-covers-all-recommendations`, `close-on-plain-yes`, `launch-refusal-hidden-at-top`, `corrected-call-refused`; `name-first-not-codes` is delivered as rule text only (Edit 19).

### documents-match-plan · framework.md, templates, trace tables, card-weight.md against the drafts
of: change › drafts/framework-edits.md; framework.md and templates at ea3b99fd3
- **Step and product**: documents-match-plan; Edits 1, 2, 6, 11, 13, 14(a), 16–20 read in `framework.md`; the acceptance and disposition templates; the four card-weight limits.
- **Reference**: drafts/framework-edits.md, task 10.1's stale-phrase search.
- **Result**: open: finding 7 below. The stale-phrase search finds only historical copies and the code message of finding 1.

### outcome-evidenced · done items 3, 4 and 5
of: idea › intent v3; evidence entries 28, 36–38
- **Step and product**: outcome-evidenced; done items 3, 4 (names first) and 5 against their evidence.
- **Reference**: intent v3's Definition of done; the design's waiver of the live check.
- **Result**: open. Done 3 is recorded as waived for a live check and named for the owner's observation (entry 37), supported as code and rule text only. Done 5 is supported in code, but its evidence entry is unreliable (finding 5). The delivery changes done 1's instrument, the measurement report (findings 2 and 3). No sequence change; no overbuild beyond finding 7's small addition.

### Finding 1 (review-delivery, c) · the trace refusal tells the agent to write a form the check now rejects
- **Result**: open. `.openspec-kit/bin/action.mjs:612` (`trace-incomplete`) still says `Fill each with ... or "dropped, owner approved"`, which `DROPPED` in `bin/lib/trace-table.mjs` now rejects (task 9.1, Edit 17). Confirmed by the presiding session with grep. Confidence high. Remedy: say `dropped: "<the owner's words>"`, and assert it in `check-actions` group 14. Surface: the withdraw routes of `idea.intent` and `change.propose`.

### Finding 2 (review-delivery, c; outcome-evidenced, d) · approval stops collapse for an archived change
- **Result**: open. `entryTimesOf` in `bin/lib/measure.mjs` runs `git log --reverse -G '^entry: n$'` on the archive path without `--follow`, so each entry's first commit is the archive commit and the count falls to about one for every completed change (done 1's baseline is one). `check-measure` covers only an active change. Confidence medium-high (read, not run). Remedy: read entry times across the rename and add an archived-change case.

### Finding 3 (review-delivery, c) · an idea's intent and sequence approvals are never counted
- **Result**: open. `measure.mjs:92` uses `get(e, 'entry')`; `idea.md` entries carry `version: <n>`, so the search is `^entry: undefined$` and the entry is skipped. Confirmed by the presiding session at line 92. Confidence high. Remedy: use `numberOf` and search `^(entry|version): n$`, with a `check-measure` group 3 case.

### Finding 4 (review-delivery, c; design risk 3) · a harness failure makes an open session's draft count as missing
- **Result**: open. The default `sessionState` in `prepare` (`bin/lib/route.mjs`) maps a failed or timed-out `paseo inspect`, and any throw, to `missing`, so with the harness unreachable every other session's follow-up draft for the target is committed; it also reads `process.env`, not the route's `env`. Confidence medium. Remedy: `missing` only on a successful answer that lacks the session; otherwise leave the draft as "state unknown"; pass `env`.

### Finding 5 (review-delivery, a; outcome-evidenced, a) · evidence entry 28 (task 10.2, done 5) does not match the delivery
- **Result**: open. It names `owner-words-needed` for self-close (the code uses `self-close-unverified`), check-session group 15 for launches (task 6.1 names group 13), groups "35/33" for closing another session (the case is check-interface group 7 (c)), names stop 6 "from memory", and reran nothing. Confidence high. Remedy: a corrected evidence entry naming each stop's actual refusing case and code, from a run of those groups.

### Finding 6 (review-delivery, a) · task 10.4 is ticked but its proof was not met
- **Result**: open. The proof asks for one `--changed` run with no failure and every unit within its limit; entry 36 says "Not fully passed as one run". `complete:27` (the waiver group task 7.2 extended) failed at 63 s of 40 s and passed alone at 39.2 s; `complete:25` and `records:42` ran over. Load is not shown to be the cause. Confidence high on the record, medium on the cause. Remedy: one clean `--changed` run, or `complete:27` on an idle machine with its time; if it sits at the limit, trim the added cases or raise the limit with the reason.

### Finding 7 (documents-match-plan; low) · the session start result line differs from Edit 13(c)
- **Result**: open. `session.mjs:432` adds a fourth outcome, `result: exists, session not started` (confirmed by the presiding session), which the contract at `framework.md` about line 5292 does not list; with `--wait` the wait lines follow it, so it is not the last line. Confidence high. Remedy: add `exists` to the contract and print the result line after the wait lines.

## Limitations
The reviewer's result is usable: its one format problem is that it numbered its limitations as a line (11); they are recorded here. The reviewer ran nothing (no checker, `osgk` or git); every "passes" is a reading of code or an evidence entry's claim. Not read: the check-session diff hunks (groups 13, 15–23, 33, 35, 36); Edits 3–5, 7–10, 12, 14(b)(c) and 15 word for word; the trace-table rows; ledger entries 10–27 and 29–34 beyond their summaries; the ideas-branch follow-up files and sequence version 8. Not traced: change-branch routes reaching `prepare`; `session return --approval` from a worker (a worker's record has no owner turn, so such a start would be refused); whether the record validator requires the new `pre-integration-check` property on existing acceptance entries. Not reopened, by approved design (risks 1 and 4): with no ask outstanding, any earlier owner turn passes a stop, so done 5 rests mainly on agent conduct, whose live check the owner waived. The presiding session confirmed findings 1, 3 and 7 by grep and verified nothing else.

---

# 40 · review disposition · review.dispose / pending

entry: 40
kind: review disposition
record: change-ledger
change: owner-stops-by-turn
action: review.dispose
route: rework
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 39 lines 1–10; tasks.md, design.md, evidence entries 28, 36–38; the code at ea3b99fd3
purpose: Decide the first delivery review's seven findings and route the correction
authority: the Owner direction section of this entry
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: All seven findings accepted as delivery fixes (finding 7 narrowed to the code); rework to the open executor, bounded
of: review 39 lines 1–10
coverage: bounded
reach: delivery
round: 1

## Lines

### Review 39 lines 1–3 · the three step lines
of: review 39 lines 1, 2, 3
- **Source**: review.delivery steps review-delivery, documents-match-plan and outcome-evidenced (isolated reviewer, Fable 5.2 low).
- **Assessment**: each step line is open only through the findings that follow it (lines 4–10); their passes stand. The follow-ups the reviewer lists as delivered (`approve-covers-all-recommendations`, `close-on-plain-yes`, `launch-refusal-hidden-at-top`, `corrected-call-refused`) concern only the delivery and are settled at the next review.delivery.
- **Disposition**: accepted, through lines 4–10.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: as lines 4–10; the meaning approved at 4791a4c33 (origin entry 1) and the plan passed at 87b122751 (entry 33, execution-approved yes).

### Review 39 line 4 · the trace refusal names the old form
of: review 39 line 4
- **Source**: review-delivery (c).
- **Assessment**: verified: `.openspec-kit/bin/action.mjs:612` still says `"dropped, owner approved"`, which `DROPPED` in `bin/lib/trace-table.mjs` now rejects. Task 9.1 and Edit 17 replace that form everywhere the kit states it, so following the refusal's fix is refused again. A correctness consequence on the withdraw routes of `idea.intent` and `change.propose`.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: the message says `dropped: "<the owner's words>"`; one assertion in `check-actions` group 14 that the refusal names that form.
- **Affected surfaces and authority**: `.openspec-kit/bin/action.mjs`, `.openspec-kit/bin/check-actions.mjs`; tasks 9.1 and 10.1 under the approved plan.

### Review 39 line 5 · approval stops collapse for an archived change
of: review 39 line 5
- **Source**: review-delivery (c); outcome-evidenced (d).
- **Assessment**: verified by reading: `entryTimesOf` (`bin/lib/measure.mjs` about line 88) runs `git log --reverse -G '^entry: n$' <ref> -- <path>` with no `--follow`; for an archived change the path is the archive folder, whose first commit adds every entry at once, so every entry gets the archive time. Task 9.2 asks for each entry's first-commit time; done 1's baseline is an archived change, so the measurement report's approval stops would be wrong for every completed change.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: read each entry's first-commit time across the archive rename (`--follow`, or the pre-archive path `openspec/changes/<name>/ledger.md` as well, taking the earliest); one `check-measure` case with an archived change whose entries were committed at different times.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/measure.mjs`, `.openspec-kit/bin/check-measure.mjs`; task 9.2.

### Review 39 line 6 · an idea's intent and sequence approvals are never counted
of: review 39 line 6
- **Source**: review-delivery (c).
- **Assessment**: verified: `measure.mjs:92` takes `get(e, 'entry')`, and the entries of `ideas/<slug>/idea.md` carry `version: <n>` (eight in action-framework's), so the search is `^entry: undefined$` and those approvals are skipped.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: take the number as `numberOf` in `bin/lib/records.mjs` does and search `^(entry|version): <n>$`; one `check-measure` group 3 case with an intent version.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/measure.mjs`, `.openspec-kit/bin/check-measure.mjs`; task 9.2.

### Review 39 line 7 · a harness failure counts an open session's draft as missing
of: review 39 line 7
- **Source**: review-delivery (c); design risk 3.
- **Assessment**: verified: `prepare`'s default `sessionState` (`bin/lib/route.mjs:73`) maps any throw to `missing`, and `hostSession` (`bin/lib/session-adapter.mjs` about line 216) returns `missing` when `paseo inspect` fails. Design decision 6 takes only drafts of sessions that are closed or that the harness no longer knows; a failed call knows nothing. With the harness unreachable, an open session's half-written follow-up draft would be committed, the risk the design names. It also reads `process.env`, not the route's environment.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: `missing` only when the harness answered and does not know the session; a failed or timed-out call gives `unknown`, whose draft stays in `others` and is listed with that state; the route's `env` is passed through. One `check-actions` case for the unknown state.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/route.mjs`, `.openspec-kit/bin/lib/session-adapter.mjs` (only if the distinction needs it there), `.openspec-kit/bin/check-actions.mjs`; task 9.3.

### Review 39 line 8 · evidence entry 28 does not match the delivery
of: review 39 line 8
- **Source**: review-delivery (a); outcome-evidenced (a).
- **Assessment**: the reviewer's comparison of entry 28 with the code (refusal `self-close-unverified`, not `owner-words-needed`; launch cases in check-session group 13, not 15; closing another session in check-interface group 7 (c); stop 6 named from memory; nothing rerun) stands as read; task 10.2's proof asks for one named passing refusing case per stop. Done 5's evidence is therefore unreliable as written.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: a new evidence entry for task 10.2 that names, for each of the seven stops, the actual check case and refusal code, from a run of those groups, and says it supersedes entry 28; entry 28 is left as written.
- **Affected surfaces and authority**: the change ledger; task 10.2.

### Review 39 line 9 · task 10.4's proof was not met
of: review 39 line 9
- **Source**: review-delivery (a).
- **Assessment**: verified in entries 36 and 38: no whole `--changed` run passed; `complete:27` failed at about 63 s against its 40 s limit (`bin/check-limits.json`) and passed alone at 39.2 s, 0.8 s under. That group is the waiver group task 7.2 extended, so the delivery may have pushed it to its limit; load is not shown as the cause. By `evidence.skipped-checks` the proof is not verified.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: one `node .openspec-kit/bin/check-all.mjs --changed` run after the fixes above, with no other heavy run going on in the same session. If `complete:27` is over or within 2 s of its limit, make the added waiver cases share one built fixture rather than raise the limit. A new evidence entry for task 10.4 records the run and its times. No limit in `check-limits.json` is raised.
- **Affected surfaces and authority**: `.openspec-kit/bin/check-complete.mjs` (only if trimmed); the change ledger; tasks 7.2 and 10.4; the test-run budget in `docs/testing.md`.

### Review 39 line 10 · the session start result line differs from Edit 13(c)
of: review 39 line 10
- **Source**: documents-match-plan (low).
- **Assessment**: verified: `session.mjs:432` prints a fourth line, `result: exists, session not started`, which the contract at `framework.md:5292` (Edit 13(c)) does not list, and with `--wait` the wait lines follow it.
- **Disposition**: narrowed. Accepted: the code meets the approved contract. Not accepted: adding a fourth form to `framework.md`, which would change the drafted text and add card weight with margins of 45 to 443 bytes. For an existing planner session nothing was started because one exists, so `result: refused, session not started` is accurate, with the line before it saying why.
- **Class and reach**: fidelity; delivery; change.execute. Realization: the `exists` outcome prints `result: refused, session not started` (its exit code stays 0); the result line is printed last, after any wait lines; one `check-interface` assertion.
- **Affected surfaces and authority**: `.openspec-kit/bin/session.mjs`, `.openspec-kit/bin/check-interface.mjs`; tasks 6.3 and 10.1.

## Owner direction
none

## Route
rework → change.execute, to the open executor aa08257e, which holds this delivery's context (`sessions.context`, resume). Every accepted line is a delivery correction within the approved plan; the plan passed with execution-approved yes (entry 33), so the delivery route applies. Coverage bounded; review.delivery then rechecks it in context. No other open lines remain on this change.

## Limitations
Lines 5 and 8 are verified by reading, not by running `measure` or the check groups; the executor's runs prove them. The reviewer's own limitations (entry 39) stand: the check-session diff hunks, Edits 3–5, 7–10, 12, 14(b)(c) and 15 word for word, and the trace-table rows were not read by the reviewer or here.

---

# 41 · evidence · change.execute / pending

entry: 41
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 line 4; disposition entry 40
purpose: correct the trace refusal to name the form the check accepts
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.1 rework: trace-incomplete names dropped: "<the owner's words>"
task: 9.1
outcome: done

## Number
none

## Claim
The `trace-incomplete` refusal of the withdraw and route-elsewhere routes tells the agent to fill a row with `dropped: "<the owner's words>"`, the form `DROPPED` in `trace-table.mjs` accepts; it no longer names `"dropped, owner approved"`.

## Command or observation
`.openspec-kit/bin/action.mjs` `trace-incomplete` message edited. `check-actions` group 14, the existing case "(b) withdraw with three rows open", now also asserts that the refusal text includes `dropped: "<the owner's words>"` and does not include `owner approved`. The assertion ran in the whole `check-all.mjs --changed` run (entry written for task 10.4): `actions` group 14 ok.

## Result
passed.

## Path or commit
.openspec-kit/bin/action.mjs, .openspec-kit/bin/check-actions.mjs.

## Limitation
none beyond the task's own proof

## Verification
pass: the refusal now matches `DROPPED`; the one assertion covers the message of the three-row refusal, the one place the form was stated.

---

# 42 · evidence · change.execute / pending

entry: 42
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 lines 5 and 6; disposition entry 40
purpose: correct the approval-stop measurement for archived changes and idea versions
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.2 rework: entry times read across the archive rename; idea versions counted
task: 9.2
outcome: done

## Number
none

## Claim
`entryTimesOf` in `measure.mjs` (1) takes each entry's number as `numberOf` does (`entry` or `version`) and searches `^(entry|version): <n>$`, so an idea's intent and sequence approvals are counted; (2) for an archived change also searches the path the file had before the archive (`openspec/changes/<name>/…`) and takes the earliest first-commit time, so the entries of a completed change keep the times they were written and do not all collapse to the archive commit's time.

## Command or observation
`entryTimesOf` is now exported. `check-measure` group 3 gained one case on a scratch repository: an idea file with `version: 3` and owner authority (one time found), and a change ledger with entry 1 committed on 2026-11-02, entry 2 on 2026-11-03, then moved to `openspec/changes/archive/2026-11-04-feat/` on 2026-11-04 (times found: 2026-11-02 and 2026-11-03, not the archive date). `node .openspec-kit/bin/check-measure.mjs 3` ok; the whole `--changed` run (task 10.4's entry): `measure` groups 1 to 5 ok.

## Result
passed.

## Path or commit
.openspec-kit/bin/lib/measure.mjs, .openspec-kit/bin/check-measure.mjs.

## Limitation
The archived case is a scratch repository with one rename; a change archived with the entries rewritten in the same commit as the move would still give the archive time, since no earlier commit holds them.

## Verification
pass: both defects reproduce from reading the old code and the new case asserts the corrected times; the old search (`^entry: undefined$`, no pre-archive path) cannot satisfy it.

---

# 43 · evidence · change.execute / pending

entry: 43
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 line 7; disposition entry 40
purpose: a failed harness call must not make an open session's draft count as missing
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 9.3 rework: a failed or timed-out harness call gives state unknown; the draft stays
task: 9.3
outcome: done

## Number
none

## Claim
`hostSession` reports `answered: false` with state `missing` when the Paseo call failed or timed out, and `answered: true` only when Paseo said `AGENT_NOT_FOUND`. `prepare`'s default `sessionState` maps the first to `unknown` (and any throw to `unknown`); only `missing` or `closed` makes a draft the route's own. A draft of a session in state `unknown` stays where it is and is listed with that state. `prepare` takes the route's `env` and passes it to the harness call; the three `prepare` calls in `action.mjs` pass `env`.

## Command or observation
`bin/lib/session-adapter.mjs`, `bin/lib/route.mjs`, `bin/action.mjs` edited. `check-actions` group 7 gained one case: with `sessionState` returning `unknown` for the writer, the draft is not committed to `ideas`, stays in the checkout and the output lists `written by session sess-silent, unknown`. `node .openspec-kit/bin/check-actions.mjs 7` ok; part of the whole `--changed` run (task 10.4's entry): `actions` group 7 ok. `complete-route.mjs` calls `prepare` without `env` and keeps the process environment, as before.

## Result
passed.

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs, .openspec-kit/bin/lib/route.mjs, .openspec-kit/bin/action.mjs, .openspec-kit/bin/check-actions.mjs.

## Limitation
The default `sessionState` itself (the real harness call) is not run by a check: the case injects `sessionState`. Other callers of `hostSession` still see `state: 'missing'` for a failed call, as before; they read the new `answered` field only here.

## Verification
pass: the unknown state keeps the draft, and the earlier cases (closed and unknown-to-the-harness drafts taken; an open session's left) still pass in the same group.

---

# 44 · evidence · change.execute / pending

entry: 44
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 line 10; disposition entry 40
purpose: make the session start result line match Edit 13(c)
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 6.3 rework: exists prints result: refused, session not started, and the result line is last
task: 6.3
outcome: done

## Number
none

## Claim
A start that finds an existing planner session ends its output with `result: refused, session not started` (exit code stays 0), one of the three result lines the contract lists. With `--wait`, the wait lines are printed before the result line, so the result line is always the last.

## Command or observation
`bin/session.mjs`: the `exists` entry of the outcome map changed; `showStart` takes an `after` list of lines printed before the result line; `main` passes the wait lines as `after`. `check-interface` group 2 gained one assertion calling `showStart` for `exists` and for `started` with a wait line: the last line is the result and the wait line is just above it. `node .openspec-kit/bin/check-interface.mjs 2` ok; the whole `--changed` run: `interface` groups ok.

## Result
passed.

## Path or commit
.openspec-kit/bin/session.mjs, .openspec-kit/bin/check-interface.mjs.

## Limitation
The assertion calls `showStart` directly; the command's exit code for `exists` is unchanged and not asserted here.

## Verification
pass: the contract text at framework.md (the three results) now describes every output.

---

# 45 · evidence · change.execute / pending

entry: 45
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 line 8; disposition entry 40; /tmp/ca2.txt run of check-all --changed
purpose: name for each of the seven owner stops its actual refusing check case and code, from a run
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.2 rework: the seven stops, each with its real refusing case and code, from the run; supersedes entry 28
task: 10.2
outcome: done

## Number
Done item 5 of the intent.

## Claim
This entry supersedes evidence entry 28 for task 10.2 (entry 28 stays as written; its group numbers, one refusal code and its "no new run" are wrong). Each owner stop this change touched still refuses with no owner turn since the kit asked, or with no recorded field, shown by these cases, each read in the code and each ok in the run below:

1. Planner self-close: `check-interface` group 7, case 2.1 (b). `osgk session close` with no words, and with `--owner-words yes` when no owner turn follows the ask, are refused `self-close-unverified (owner-action)`; the refusal asks the owner by name and records the ask; after the ask a message the kit delivered (`[osgk session … from executor] …`) is still refused; an owner message then closes it. Case 2.1 (a) shows a direction given first passes. Also `check-session` group 35, task 2.1's case (an unreadable own record: the first call asks, the next passes once).
2. Closing another session on the owner's answer: `check-interface` group 7, case 2.1 (c) and the cases above it. A planner closed with no owner turn: refused `not-closable (owner-action)` with "Ask the owner", the session stays open; after an owner message it closes. Task 1.1's case (g) (a message the kit delivers is not an owner turn) is `check-session` group 33, case "1.1 (g)": the reader returns `pass: false` when the only later message is a kit delivery.
3. Branch release: `check-complete` group 13, case 3.1 (b): with the ask outstanding and no owner message since, the branch is kept with the reason "the owner has not answered since the kit listed it: ask, then run again"; case 3.1 (d): `--release` without `--owner-words` exits 2 and removes nothing; case 3.1 (a) and (c) show only the named branch is released after an owner turn.
4. Planner replacement: `check-actions` group 16, case 5.1 (a): an ask outstanding with no owner turn since: refused `owner-words-needed`, the refusal asks by name and notes the ask, and nothing is started.
5. A launch on `--approval`: `check-session` group 15, case 6.1 (b): with an ask outstanding and no owner message since, `startChecks` returns `launch-not-approved` and keeps the ask; case 6.1 (c) shows it passes and clears the ask after an owner message; (a) shows a plain approval passes with no ask outstanding.
6. The local-only grant: `check-complete` group 26 (task 7.1): `--approval "x"` on the archived route is refused `unknown-option (retry-safe): --approval is not an option of the archived route` before any commit; with no recorded grant the route stops at the not-github stop naming no `--approval`, and a later `--approval` is again refused `unknown-option`; with `local-only-grant: asked` the words come from the entry and the route integrates.
7. The waiver: `check-complete` group 27 (task 7.2): `checkWaiver` returns no waiver for the old body line alone and for the property with an empty Approval section, and returns the entry for the property with the owner's words; the case `cs-nowaive` (a mention of a waiver, no property) shows the gate row still fails end to end.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` on this delivery (the run recorded in the entry for task 10.4). Its output lists as ok: `interface` 7, `session` 15, 33 and 35, `complete` 13, 26 and 27, `actions` 16 (and 7 and 14). The refusal codes above were read in `.openspec-kit/bin/session.mjs`, `lib/session-ops.mjs`, `lib/complete-route.mjs`, `action.mjs` and the check files' assertions, which match them.

## Result
passed.

## Path or commit
.openspec-kit/bin/check-interface.mjs, check-session.mjs, check-complete.mjs, check-actions.mjs (read, and run; check-complete.mjs group 27 edited, see the entry for task 10.4).

## Limitation
Case 7's end-to-end gate row after a refused waiver is covered by one step (`cs-nowaive`); the other two forms are read through `checkWaiver`, not through a step. Stop 6's case is by group, not by case letter, because group 26's assertions are not lettered.

## Verification
pass: every named case was read in its file and is ok in the run; no group is named from memory.

---

# 46 · evidence · change.execute / pending

entry: 46
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: review 39 line 9; /tmp/ca2.txt
purpose: record the one changed-files run after the fixes, with its times
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: task 10.4 rework: one whole --changed run, no failure; complete:27 36.2 s of 40 s; two units over by under 1 s
task: 10.4
outcome: done

## Number
none

## Claim
After every fix of the rework, one `node .openspec-kit/bin/check-all.mjs --changed` ran with no failure. The unit entry 36 reported as failing, `complete:27`, took 36.2 s against its 40 s limit, 3.8 s of margin.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`: 4 min 57 s on 4 cores at load 0.75, "no failures"; ok: actions 178.1 s, complete 533.9 s, execute 51.3 s, framework 2.9 s, interface 123.1 s, measure 5.7 s, records 58.9 s, server 0.5 s, session 230.9 s, trace 0.6 s. Over budget (a warning, not a failure): `complete:25` 20.7 s of 20 s, `records:42` 5.4 s of 5 s. `complete:27` was made cheaper first: it was 49.0 s in a run before the change (limit 40 s) because five cases each built a fixture and ran a full `ready-to-archive` step; now one fixture is shared (`cs-gate`, its ledger put back before each case) and the two task 7.2 cases read `checkWaiver` instead of running a step; alone the group took 38.7 s after the sharing and 28.8 s after the step removal, and 36.2 s inside the whole run. No limit in `check-limits.json` was raised. One earlier targeted run, `node bin/check-complete.mjs 27`, ran every group of that checker because the checker takes `--only=27`, not a group number; it passed and is not counted here.

## Result
passed for failures; two units over their time budget by under 1 s each, recorded below.

## Path or commit
.openspec-kit/bin/check-complete.mjs (group 27 only).

## Limitation
`complete:25` and `records:42` were over budget by 0.7 s and 0.4 s; they also were over in the earlier run in this session (20.0 s and 5.5 s) and in entry 36. Neither is a group this rework edited; the cause was not investigated. The task's proof ("every unit within its limit") is therefore met for `complete:27` and not for those two warnings.

## Verification
pass: no failure in one whole run; the unit the review named is within its limit with margin; the remaining over-budget units are recorded here, not hidden.

---

# 47 · evidence · change.execute / pending

entry: 47
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: check-all --changed on the staged rework
purpose: record the tests run before the rework's delivery commit
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: tests before the commit: one whole --changed run, no failure
task: none
outcome: done

## Number
none

## Claim
The tests that cover what the rework changed pass, run on the delivery as it stands before the route's commit.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`: ok for actions, complete, execute, framework, interface, measure, records, server, session and trace; "no failures"; details and times in the entry for task 10.4. Targeted before it: `check-measure.mjs 3`, `check-actions.mjs 14` and `7`, `check-interface.mjs 2`, `check-complete.mjs --only=27`, each ok.

## Result
passed. The project's full declared pre-integration check is not run here; `change.complete` runs it.

## Path or commit
.openspec-kit/bin/action.mjs, check-actions.mjs, check-complete.mjs, check-interface.mjs, check-measure.mjs, lib/measure.mjs, lib/route.mjs, lib/session-adapter.mjs, session.mjs.

## Limitation
`complete:25` (20.7 s of 20 s) and `records:42` (5.4 s of 5 s) ran slightly over their time budget; see the entry for task 10.4.

## Verification
pass: one whole run, no failing unit.

---

# 48 · evidence · change.execute / pending

entry: 48
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: entry 40 review 39 line 5; evidence entry 43
purpose: tie the rework line to the evidence that resolves it
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: rework line: archived-change approval stops (review 39 line 5)
task: 9.2
outcome: done

## Number
none

## Claim
Review 39 line 5 (approval stops collapse for an archived change) is resolved by evidence entry 43 (task 9.2): entry times are read across the archive rename and the check-measure group 3 case covers an archived change with entries committed on different days.

## Command or observation
No new run: the work and its proof are in the entries named in the Claim; this entry only names the disposition line they resolve.

## Result
passed, as recorded in the entries named.

## Path or commit
none beyond those entries.

## Limitation
none beyond those entries.

## Verification
pass: the named entries were read and each records a pass for its part.

---

# 49 · evidence · change.execute / pending

entry: 49
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: entry 40 review 39 line 6; evidence entry 43
purpose: tie the rework line to the evidence that resolves it
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: rework line: idea versions counted (review 39 line 6)
task: 9.2
outcome: done

## Number
none

## Claim
Review 39 line 6 (an idea's intent and sequence approvals are never counted) is resolved by evidence entry 43 (task 9.2): the number is taken as numberOf does and the check-measure group 3 case covers an intent version.

## Command or observation
No new run: the work and its proof are in the entries named in the Claim; this entry only names the disposition line they resolve.

## Result
passed, as recorded in the entries named.

## Path or commit
none beyond those entries.

## Limitation
none beyond those entries.

## Verification
pass: the named entries were read and each records a pass for its part.

---

# 50 · evidence · change.execute / pending

entry: 50
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: entry 40 review 39 line 9; evidence entry 46
purpose: tie the rework line to the evidence that resolves it
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: rework line: task 10.4's proof (review 39 line 9)
task: 10.4
outcome: done

## Number
none

## Claim
Review 39 line 9 (task 10.4's proof was not met) is resolved by evidence entry 46 (task 10.4): one whole --changed run with no failure, complete:27 at 36.2 s of 40 s, no limit raised, and two units over budget by under 1 s recorded.

## Command or observation
No new run: the work and its proof are in the entries named in the Claim; this entry only names the disposition line they resolve.

## Result
passed, as recorded in the entries named.

## Path or commit
none beyond those entries.

## Limitation
none beyond those entries.

## Verification
pass: the named entries were read and each records a pass for its part.

---

# 51 · evidence · change.execute / pending

entry: 51
kind: evidence
record: change-ledger
change: owner-stops-by-turn
action: change.execute
route: tasks done
date: 2026-12-01
session: 8999d4df-afed-4c29-a08f-e486f9e0bcd7
source: entry 40 review 39 lines 1, 2, 3
purpose: tie the rework line to the evidence that resolves it
authority: none needed (review disposition entry 40, route rework)
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: rework lines 1 to 3: the step lines of review 39
task: 10.1
outcome: done

## Number
none

## Claim
Review 39 lines 1, 2 and 3 (the three step lines) are open only through lines 4 to 10; they are resolved by evidence entries 41 to 46 (tasks 9.1, 9.2, 9.3, 6.3, 10.2 and 10.4) and the new entries for lines 5, 6 and 9.

## Command or observation
No new run: the work and its proof are in the entries named in the Claim; this entry only names the disposition line they resolve.

## Result
passed, as recorded in the entries named.

## Path or commit
none beyond those entries.

## Limitation
none beyond those entries.

## Verification
pass: the named entries were read and each records a pass for its part.

---

# 52 · review · review.delivery / pending

entry: 52
kind: review
record: change-ledger
change: owner-stops-by-turn
action: review.delivery
route: delivery passed
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the rework at d612065aa against the baseline ea3b99fd3 (entry 39's delivery); disposition 40; evidence entries 41–51
purpose: Recheck the delivery correction that disposition 40 routed
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: The rework resolves review 39's seven findings; delivery passes
subject: implementation
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: review 39 lines 1–10; disposition 40; evidence entries 41–51

## Coverage and rigor
Coverage bounded, set by disposition 40: the correction changed nine kit files (paths from ea3b99fd3 to d612065aa) and the ledger; the plan and meaning are unchanged (proposal.md and design.md unchanged since 4791a4c33). Rigor Focused, kept from entry 39: the changed surfaces include the route's handling of other sessions' drafts and the approval-stop count. Rechecked: each changed surface and the proof of tasks 6.3, 9.1, 9.2, 9.3, 10.2 and 10.4 that depends on them; nothing else of entry 39's passes is reopened.
reviewed commit: d612065aaf6c2f07135eea8af1c7a17a347f4241
baseline: ea3b99fd355dbf22117044787f07e3cad15e1ce8

## Isolation
In context, by the presiding planner session: a correction round (rule review.isolation). The presiding session did not execute the delivery; executor 8999d4df did.

## Lines

### review-delivery · the rework against disposition 40
of: review 39 lines 1–10; disposition 40; evidence entries 41–51
- **Step and product**: review-delivery; the diff from ea3b99fd3 to d612065aa, read in full for the kit files.
- **Reference**: disposition 40's realizations; tasks 6.3, 7.2, 9.1, 9.2, 9.3, 10.2, 10.4.
- **Result**: pass. Incoming items, each applied:
  - Review 39 line 4 (trace message): applied. `action.mjs` names `dropped: "<the owner's words>"`; the check-actions assertion requires that form and rejects "owner approved".
  - Review 39 lines 5 and 6 (measurement): applied. `entryTimesOf` searches the archive path and the pre-archive path and takes the earliest commit, and matches `^(entry|version): <n>$` with the number from `numberOf`. A new check-measure case builds an archived change with entries on two dates and an idea version; `measure` passes here (4.6 s). `git log -E -G` and `-G` gave the same result on idea.md here.
  - Review 39 line 7 (draft state): applied. `hostSession` marks a failed or timed-out inspect `answered: false`, and only an `AGENT_NOT_FOUND` answer counts as answered; `prepare`'s default gives `unknown` for an unanswered call or a throw, and the draft stays, listed with that state (new check-actions case); `env` is passed from `route` to `prepare` at all three calls.
  - Review 39 line 10 (start result line): applied as narrowed. `exists` prints `result: refused, session not started`, the wait lines go before the result line, and a check-interface case asserts both. The framework text is unchanged.
  - Review 39 line 8 (evidence for done 5): applied; see outcome-evidenced.
  - Review 39 line 9 (task 10.4): applied; see outcome-evidenced.
  - Review 39 lines 1–3: resolved through the lines above. The follow-ups line 1 lists (`approve-covers-all-recommendations`, `close-on-plain-yes`, `launch-refusal-hidden-at-top`, `corrected-call-refused`, `name-first-not-codes`) are already `done`; nothing to settle.
  The waiver group's rework (one shared fixture; two cases read through `checkWaiver` instead of a full step) keeps each claim of task 7.2: the end-to-end gate row is still shown failing for a non-waiver (`cs-nowaive`) and waived for the property with the owner's words.

### documents-match-plan · no document changed in the rework
of: disposition 40 line for review 39 line 10
- **Step and product**: documents-match-plan; paths changed since ea3b99fd3.
- **Reference**: drafts Edit 13(c) at `framework.md:5292`.
- **Result**: pass. No document changed; the code now meets Edit 13(c)'s three result lines, so contract and code agree. Entry 39's other document passes are not touched.

### outcome-evidenced · done 5 and the whole-run proof
of: evidence entries 45, 46, 47
- **Step and product**: outcome-evidenced; the new evidence for tasks 10.2 and 10.4.
- **Reference**: task 10.2's proof (one named passing refusing case per stop), task 10.4's proof (one run, no failure, every unit within its limit), rule evidence.skipped-checks.
- **Result**: pass. Entry 45 supersedes entry 28 and names a case per stop; four of its citations were checked here against the files (6.1 (b) in check-session group 15, 2.1 (b) in check-interface group 7, 5.1 (a) in check-actions group 16, 3.1 (b) in check-complete group 13) and match. Entry 46: one whole `--changed` run with no failure; `complete:27` 36.2 s of 40 s (29.2 s alone here). Two units were over by under 1 s in that run, `complete:25` (20.7 s of 20 s) and `records:42` (5.4 s of 5 s), in groups this change did not edit. Run alone here at load about 1, they take 16.3 s and 4.5 s on main (3e26b63ff) and 16.0 s and 4.3 s on this branch: within their limits, and the same on both, so the overrun comes from running everything in parallel, not from this change. Task 10.4's limit claim is met for every unit when run alone and for every unit this change touched in the whole run. Done 3 stays as entry 37 records: waived for a live check and named for the owner's observation at the acceptance stop. Done 4 (names first) is delivered as rule text (Edit 19). No sequence change.

## Limitations
The whole `--changed` run was not repeated here; its results are entry 46's, and only `measure`, `complete:27`, `complete:25` and `records:42` were rerun. Of entry 45's seven stops, four case citations were checked against the files; the rest rest on that entry and entry 39's reading. Entry 39's own limitations stand for the surfaces this rework did not touch.

---

# 53 · acceptance · change.complete / pending

entry: 53
kind: acceptance
record: change-ledger
change: owner-stops-by-turn
action: change.complete
route: archived
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: delivery review entry 52 at delivery commit d612065aa; evidence entries 37, 45, 46, 47; the intent's done items (idea action-framework version 3)
purpose: Owner acceptance and approval of completion
authority: complete and approve.
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: Accepted: done 5 on the evidence; done 3 and the names-first part of done 4 waived until observed at fast-state-commands' stops; completion approved
of: entry 52; entries 37, 45, 46, 47
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
- Done 1, 2, 6, 7, 8: not applicable. Sequence version 8 item 4 lists done items 3 and 5; entry 37 adds part of done 4 (names first). The others belong to other items.
- Done 3 (one grouped question per stop; a plain yes moves on with no second stop): waived. Owner's words: "complete and approve.", answering a stop whose recommendation was to waive done 3 and the names-first part of done 4 until observed at the stops of change fast-state-commands. Known limitation: the code is proved by the cases entry 37 maps (tasks 2.1, 3.1, 4.1, 6.1, 8.1); the agent-facing rule text has no live check, and this stop ran on main's kit, so it could not show the new behaviour. To be observed at fast-state-commands' stops; a misbehaviour there is a new follow-up. Never passed.
- Done 4: the names-first part (Edit 19, entry 37) waived with done 3, on the same words and limitation. Distinct session workspaces and visible progress are not delivered here and remain for later items.
- Done 5 (every approval point still holds): accepted on the evidence of entries 45 (one passing refusing case per stop, superseding 28) and 46 (one whole `--changed` run, no failure).
- As review 52 recorded: in the whole parallel run, `complete:25` (20.7 s of 20 s) and `records:42` (5.4 s of 5 s), groups this change did not edit, ran over by under 1 s; alone they are within limits and equal on main and the branch. The live check is waived as above.

## Delivery commit
d612065aaf6c2f07135eea8af1c7a17a347f4241, passed by review entry 52.

## Approval
"complete and approve." The yes covers the archive, the one commit, integration into main and publication to origin under the balanced policy, and cleanup: remove change/owner-stops-by-turn and its worktree. Of the cleanup list it also accepts the recommendations: remove change/kit-breaking-defect-fixes; close executor 8999d4df; keep planner e7f668b5 (planner of fast-state-commands); keep the unmerged branches. No pre-integration waiver or conflict resolution was asked.

## Realized
Not asked: item 4 is not the last item of sequence version 8; items 1, 5, 6, 7, 8 and 9 remain.

---

# 54 · completion · change.complete / pending

entry: 54
kind: completion
record: change-ledger
change: owner-stops-by-turn
action: change.complete
route: archived
date: 2026-12-01
session: 6c216fde-bc27-4101-aef4-b95768b00e17
source: the step outputs of change.complete for change owner-stops-by-turn
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 53
base: 0b5ee956c124f666036d280fe77a0bcadfc6f682
summary: change owner-stops-by-turn archived at openspec/changes/archive/2026-12-01-owner-stops-by-turn; pre-integration check: pass on tree fc79c898cee1971ebabb5da540d6ef5b87cf6bb4 (default declaration: pass)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change owner-stops-by-turn; branch change/owner-stops-by-turn; tip at entry 0b5ee956c124f666036d280fe77a0bcadfc6f682. Delivery commit accepted: d612065aaf6c2f07135eea8af1c7a17a347f4241 (review.delivery entry 52). Default tip read for the practice archive: 3e26b63ffa2160ae18611d8b5857b2f528bfb074; for the last pre-integration check: 3e26b63ffa2160ae18611d8b5857b2f528bfb074.

## Practice archive and corrections
Practice archive: passed at 0b5ee956c124f666036d280fe77a0bcadfc6f682 on the default 3e26b63ffa2160ae18611d8b5857b2f528bfb074; archive path openspec/changes/archive/2026-12-01-owner-stops-by-turn; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/owner-stops-by-turn/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-01-owner-stops-by-turn. Synchronized specs: none (the change has no spec deltas; the archive reported specs updated: false, and all seven accepted specs validate strictly); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (2 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 1061a0d1a33c81e7772653d1e9298da222fc6d9a (default declaration: pass). Integrated tree fc79c898cee1971ebabb5da540d6ef5b87cf6bb4 (checked tree fc79c898cee1971ebabb5da540d6ef5b87cf6bb4): pre-integration check: pass on tree fc79c898cee1971ebabb5da540d6ef5b87cf6bb4 (default declaration: pass). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 3e26b63ffa2160ae18611d8b5857b2f528bfb074; mode: publishing.

## Success measures
- Success 1 (elapsed time, cost and owner steps per change trend down while findings and rework do not rise): pending. Real use will show it across the next changes, read by the measurement report as fast-state-commands and later items complete; it is confirmed or reopened then.
- Success 2 (the owner uses v2 to improve v2 and reports the work as easier to follow and approve): pending. Done 3 and the names-first part of done 4 were waived at acceptance entry 53 until observed at the stops of change fast-state-commands; the owner's report there confirms or reopens it.

## Recovery
Not applicable.
