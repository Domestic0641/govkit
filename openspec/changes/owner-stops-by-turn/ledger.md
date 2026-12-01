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
