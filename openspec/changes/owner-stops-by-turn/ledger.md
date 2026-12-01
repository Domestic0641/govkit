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
