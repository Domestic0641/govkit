# Change ledger · change review-and-readiness-read-facts · `openspec/changes/review-and-readiness-read-facts/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: review-and-readiness-read-facts
action: change.propose
route: meaning written
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: idea action-framework sequence version 9, item 7; research entries 15, 21 to 25
purpose: propose sequence item 7 as its own change
authority: owner, 2026-12-01: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."
base: 1759559d9dfecabc2f688ed7bf3e0296fabc72d3
summary: change review-and-readiness-read-facts for sequence item 7: review and readiness read facts, not words
idea: action-framework
item: 7. Review and readiness read facts, not words

## Idea
`action-framework`, records read at `ideas` commit 1759559d9: intent version 3, research entries 15, 21 to 25, sequence version 9.

## Roadmap item
Item 7, "Review and readiness read facts, not words", of sequence version 9 at `ideas` commit 1759559d9. Inherited: the intent's limits (no change to an action boundary, an owner stop, review isolation or the archive format; a saving that lowers quality does not ship); done items 2 and 5; depends on item 3 (delivered). Predecessor evidence: research entry 23's status of each open item on main at c37ca2252. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.
Planning only: none

---

# 2 · blocker · change.write / pending

entry: 2
kind: blocker
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: blocked
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: change.write write-plan for change review-and-readiness-read-facts
purpose: write the plan for sequence item 7
authority: owner, 2026-12-01: "1."
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: origin entry 1's item line lacks the item's title, so readiness check 4 asks for every done item of the idea
task: none
step: write-plan
of: entry 1
safety: no
stop: none

## What stopped
At `write-plan`, readiness check 4 (`plan-readiness`) reports six done items of idea `action-framework` (1, 3, 4, 6, 7, 8) named by no task. The cause is origin entry 1's header line `item: 7`: the readiness code finds the sequence item's `done-items:` line only from an `item:` value of the form `<n>. <title>` (as every earlier change's origin has it), so it falls back to every done item of the idea. Sequence item 7 lists `done-items: 2, 5`, and the plan names both.

## What was tried
None: the origin entry is change.propose's record, committed at the approval commit 581e8cc53, and change.write may not edit it.

## Best explanation
change.propose wrote the item number without its title.

## What would unblock it
Correct origin entry 1's header line to `item: 7. Review and readiness read facts, not words`, as change.propose's correction, changing nothing else in the meaning. The owner chose this, 2026-12-01: "1." The approval stands: the item, its meaning and its done items are unchanged.

The owner also asked, for the plan review: "teh edits to the framework look ok but please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner.  proceed." The criteria are written into `drafts/framework-edits.md` for the plan review.

## Remaining work
The plan (`tasks.md`, `drafts/framework-edits.md`, the design's Execution direction, `model-roles.yaml`) is drafted in the worktree; readiness passes otherwise. After the correction: route "plan written", then review.planning with Fable 5.2 low.

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: review-and-readiness-read-facts
action: review.dispose
route: revise meaning
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: change ledger entry 2 (blocker, change.write / write-plan); origin entry 1; sequence version 9 item 7 at ideas 52c9012ec; bin/lib/readiness.mjs sequenceDoneItems
purpose: dispose of the blocker so the plan can pass readiness check 4
authority: the Owner direction section of this entry
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: blocker accepted: origin entry 1's item line gets the item's title; fidelity, reaches the meaning's record, bounded
of: blocker 2
coverage: bounded
reach: meaning
round: 1

## Lines

of: blocker 2
- **Source**: change.write, step `write-plan`, readiness check 4.
- **Assessment**: Verified. Origin entry 1 has `item: 7`; `sequenceDoneItems` in `bin/lib/readiness.mjs` takes the item number only from a value starting `<n>.`, so it returns nothing and check 4 asks for all eight done items of idea `action-framework`. Every earlier origin entry has the form `<n>. <title>` (for example `item: 4. Owner stops by turn, not words`). Sequence version 9 item 7 lists `done-items: 2, 5`, and the plan names both. The correction changes no requirement, decision, proof or done item: the approved item, its meaning and its done items stay as approved.
- **Disposition**: accepted.
- **Class and reach**: fidelity; meaning (the origin entry is change.propose's record); change.propose. Realization: origin entry 1's header line becomes `item: 7. Review and readiness read facts, not words`, and nothing else changes.
- **Affected surfaces and authority**: `openspec/changes/review-and-readiness-read-facts/ledger.md`, entry 1's `item` line only. Authority: the approval in origin entry 1, unchanged, and the owner's choice of this route (Owner direction).
- **Sequence impact**: none.

## Owner direction
The owner, 2026-12-01, choosing this correction among the two offered: "1." In the same message, for the plan review: "teh edits to the framework look ok but please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner.  proceed." The second direction applies at review.planning; its criteria are written in `drafts/framework-edits.md`.

## Route
revise meaning, to change.propose, the action that owns the origin entry; coverage bounded. No live execution. No other open lines on this change. After the correction, change.write takes the route "plan written" and review.planning reviews the plan with Fable 5.2 low against the owner's criteria.

## Limitations
None.

## Execution stop

this session's own unit rank was executing here at 27b4d7dda: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: plan written
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: proposal and design at approval commit 0a1ef5e45; intent v3 and sequence v9 item 7; the kit code and framework.md at the worktree
purpose: self-check the written plan before the plan review
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan written: 11 tasks in 8 groups, 14 before-and-after edits (one withdrawn), readiness ready; three edits tightened
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › tasks v1, change › drafts v1

## Coverage and rigor
Focused: a kit change across about six code sites and fourteen instruction sentences, each with a no-model check; the instruction edits are agent-facing.
reviewed commit: 0a1ef5e45 (the plan as drafted in the worktree on it)

## Isolation
none (a self-check).

## Lines

### plan-documentation · the drafted instruction and template edits
of: change › drafts v1
- **Step and product**: plan-documentation; `drafts/framework-edits.md`, each old text checked to occur once in `framework.md` or its template.
- **Reference**: design decisions 2 to 7 and its "Instruction and card surfaces"; the owner's criteria of change ledger entry 3.
- **Result**: corrected: Edit 6 restated the command's refusal text, now one sentence; Edit 12 restated check 4b in the template, now names only when the line is written; Edit 11 (a history line in `record-header`) withdrawn, since the catalogue reads the Properties line; one owner reference fixed. Attempts: 1.

### write-plan · tasks and execution direction
of: change › tasks v1
- **Step and product**: write-plan; `tasks.md`, the design's Execution direction, `model-roles.yaml`.
- **Reference**: the approved proposal and design; done items 2 and 5 (sequence item 7's `done-items:`); the test-run budget.
- **Result**: corrected: task 8.2's proof named a sentence the governing check 4b reads as a later proof; reworded to grep a different fragment. Plan-readiness then ready. Attempts: 1.

### review-plan-fidelity · the plan against "A sound plan"
of: change › tasks v1, change › drafts v1
- **Step and product**: review-plan-fidelity; the whole plan.
- **Reference**: list (a) to (e) of write-plan.
- **Result**: pass: each decision has its group; done items 2 and 5 are named by task 8.3 and tasks 2.1, 3.1, 7.1; every task names its checker groups; estimated test time 20 minutes; drafts are complete with exact old text.

### meaning-still-holds · the approved meaning
of: change › tasks v1
- **Step and product**: meaning-still-holds.
- **Reference**: the proposal and design at 0a1ef5e45.
- **Result**: pass: planning found nothing that undermines the design; yes.

## Limitations
Card weights after the edits are not measured until task 8.2; task 8.2 raises a limit only as the design allows.

---

# 5 · review · review.planning / pending

entry: 5
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.planning
route: findings
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: the chain at plan commit cceb58cae
purpose: the independent review of the plan before execution
authority: owner, 2026-12-01: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan review in progress
subject: proposal and design, specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v1, change › drafts v1, entries 1 to 4

## Coverage and rigor
coverage new, rigor Focused: the first review of this plan (disposition entry 3 set bounded for the origin line's correction only, before any plan existed). Focused because the change touches about six kit code sites and fourteen agent-facing sentences, each reversible and with a no-model check, and changes no owner stop.
reviewed commit: cceb58caeb3a678dc6e76e4f4acac37dffdb3efd
baseline: cceb58caeb3a678dc6e76e4f4acac37dffdb3efd

## Isolation
dispatch reasons: the first plan review of the change, at rigor Focused
selection source: role plan-reviewer, tier default
selected and requested pair: claude-bridge/claude-fable-5-2 low
reported pair: pi-reviewer/claude-bridge/claude-fable-5-2 low
validation: format problems: a line names no step: 14. Limitations of this review.
The steps ran isolated in review.worker. Decision: usable; the format problem (the limitations given as a numbered line) is taken as this entry's Limitations. The presiding session did not execute any delivery. The owner asked that Fable review the instruction edits for tightness (change ledger entry 3, Owner direction); the criteria were in `drafts/framework-edits.md`, which the reviewer read.

## Lines

### objective-sound · reviewer line 1
of: idea › intent v3
- **Step and product**: objective-sound, at the plan commit cceb58cae.
- **Reference**: the card's criteria for objective-sound; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: pass: objective-sound · pass. Checked at cceb58cae: intent v3 (packet part 3), sequence v9 item 7, the idea ledger's `became` entry for this change (target 581e8cc53), and `openspec/specs/` searched for the touched contracts (no match). The plan rests on intent v3; done items 2 and 5 are the ones item 7 lists and are observable; no aligned proposed idea is recorded. Limitation: the other active change (`kit-upgrade-and-release-bundle`) is not in this checkout, so its overlap is taken from the design's statement only.


### research-settled · reviewer line 2
of: research entries 15, 21 to 25
- **Step and product**: research-settled, at the plan commit cceb58cae.
- **Reference**: the card's criteria for research-settled; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: pass: research-settled · pass, with limitations. The five follow-ups the design takes were read in full and each matches the code on this checkout (`complete.mjs:22,58`, `git-changes.mjs:38-39`, `readiness.mjs` checks 4b and 6b, `change-start.mjs:188`, `reviewer-dispatch.mjs` `--key`). No experiment is planned. Research entries 15, 21, 23 and 25 were searched, not read whole. The one decision the research left open (decision 3's "assessed" test) fails against its own incident; that is line 4.


### solution-follows · reviewer line 3
of: change › proposal, change › design at 0a1ef5e45
- **Step and product**: solution-follows, at the plan commit cceb58cae.
- **Reference**: the card's criteria for solution-follows; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: solution-follows · open, through lines 4 and 5; otherwise pass. The outcome serves done items 2 and 5, one change of about six sites was compared at the sequence, and no other idea or change should absorb it. Limitation: "design and proposal unchanged since approval" (e) could not be checked without git; the plan-written route's readiness check 2 is the only basis.


### solution-follows · reviewer line 4
of: change › proposal, change › design at 0a1ef5e45
- **Step and product**: solution-follows, at the plan commit cceb58cae.
- **Reference**: the card's criteria for solution-follows; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: solution-follows · finding · decision 3 and task 3.1 do not fix the incident they are for.
   - Source: this review. Target: design decision 3, task 3.1, drafts Edit 9, at cceb58cae.
   - Claim: "an entry that stopped before reviewing is skipped" because it has no line for a review step.
   - Evidence: the incident entry, `openspec/changes/archive/2026-12-01-kit-breaking-defect-fixes/ledger.md` entry 71 (lines 3982-4043), carries `### read-delivery`, `### review-delivery`, `### documents-match-plan` and `### outcome-evidenced`, the last three reading "pass (not assessed: left whole to the isolated review)". Task 3.1's test (a `reviewedCommit` plus one line labelled with any of those four) accepts entry 71, so the baseline would again be 4bb3564d4. Task 3.1's cases (a) and (b) use only entries with no step lines, so they pass while the defect remains.
   - Confidence: high (read from the record and `reviewLines`; not run).
   - Smallest remedy: rest the test on a fact entry 71 lacks. The simplest is the alternative the design rejected: take the baseline only from the latest `review.delivery` entry with route `delivery passed`, else the first-delivery baseline. That never narrows a review; its cost is a wider diff after a findings round. Whatever is chosen, drop `read-delivery` from the label set (it is the observe step) and add a check case shaped like entry 71. This changes decision 3's stated test, so it reaches the design.
   - Affected surface: design decision 3, task 3.1, Edits 9 (a) and (b), `git-changes.mjs` `reviewBaseline`, `dispatch.mjs` `decide`.

### solution-follows · reviewer line 5
of: change › proposal, change › design at 0a1ef5e45
- **Step and product**: solution-follows, at the plan commit cceb58cae.
- **Reference**: the card's criteria for solution-follows; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: solution-follows · finding · decision 7 removes an owner stop while the design says it removes none, and the mechanical check lets a plain removal through.
   - Source: this review. Target: design decision 7, tasks 7.1 and 8.3, Edits 2 (b), 5 and 14, at cceb58cae.
   - Evidence, the contradiction:
     - Sequence v9 item 7 left this as an open question and called the agent-judged option "would remove an owner stop, outside this item's limits".
     - Design decision 7 says "This removes no owner stop".
     - Task 8.3 (b) says "the owner stop and second disposition for a replaced proof item (task 7.1) are removed".
     - The owner's yes is recorded (design, Owner answers), so authority is not in question; the record of it for done item 5 is.
   - Evidence, the gap: task 7.1 passes a removed item when its `new` is "among that task's current proof items". Counterexample: the reviewed task proves with `a` and `b`; the disposition writes ``Replaced proof: `a` → `b` ``; `a` is dropped; 6b passes. That is a narrowing with no owner words. Correction rounds are reviewed in context (`review.isolation`), so the same agent writes the pair and judges "same claim".
   - Confidence: high on both, read from the task text and `narrowedProofs`.
   - Smallest remedy:
     - Task 7.1: `new` must not be among that task's proof items at the reviewed plan commit, with a check case for the counterexample.
     - Task 8.3: (a) states that the 6b owner question for a named replacement is removed on the owner's recorded yes, quoting it, as the settlement of item 7's open question; (b) keeps its wording.
     - The design's sentence "This removes no owner stop" is corrected or the difference is recorded at the disposition.
   - Affected surface: tasks 7.1 and 8.3, design decision 7, done item 5's evidence.
   - Limitation: whether the owner was shown the example the sequence asked for before answering is not visible here.

### done-items-reached · reviewer line 6
of: change › tasks v1
- **Step and product**: done-items-reached, at the plan commit cceb58cae.
- **Reference**: the card's criteria for done-items-reached; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: pass: done-items-reached · pass, apart from line 5 (done item 5's evidence wording) and line 10. Done items 2 and 5 are named by tasks 2.1 and 8.3. Done item 2 is honestly left to the measurement report across changes. The agent-facing claims have a mechanical proof of the reader and the owner's recorded waiver of a live check. All assessed as planned proof only.


### plan-faithful · reviewer line 7
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · open, through lines 8 to 12; otherwise pass.
   - Each decision has its task group, and Edits 1 to 14 have exact before text.
   - The before texts of Edits 1 to 10 were each found once in `framework.md` at the cited lines; Edits 12, 13 (b), 13 (c) and 14 were found in their templates.
   - Task 8.2's grep counts hold against the drafts as written.
   - No large test is added.
   - Check (j): both owner directions (entry 1 authority, entry 3 Owner direction) are quoted in the Execution direction apart from the realisation, and the executor's pair is on its `Executor pair:` line.

### plan-faithful · reviewer line 8
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · finding · task 6.1 leaves the follow-up's own case as a dead end.
   - Source: this review. Target: task 6.1 and design decision 6 at cceb58cae.
   - Claim: an owner-named review pair is used by the reviewer launch.
   - Evidence: task 6.1 passes `--model --thinking --pair-source plan` and keeps "stronger is refused as today". `session.mjs:281` with `session-ops.mjs:36,48-50` refuses `escalation-not-approved` when the named pair is the role's model at a higher level. The follow-up's case is exactly that: "opus medium for review" against the delivery key's role (planner, Opus low in `config/model-roles.yaml:14-16`). `reviewer-dispatch` has no `--escalation-approval` option (its `VALUED` list), and it reports the refusal as "a technical failure: retry once". So the silent substitution becomes a refusal with no way through the command.
   - Confidence: high on the code path (read, not run).
   - Smallest remedy: `reviewer-dispatch` takes `--escalation-approval "<owner's words>"` and passes it to the start; task 6.1 adds a check case in session group 26 with a `Review pair:` one level above the role's (refused without the option, started with it). The owner's yes for an escalation stays.
   - Affected surface: task 6.1, `reviewer-dispatch.mjs` usage.

### plan-faithful · reviewer line 9
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · finding · task 4.1's instruction contradicts its own check case, and the field read matches prose.
   - Source: this review. Target: task 4.1 at cceb58cae.
   - Evidence: the task reads the `Proof after` text "up to the next `.` or field", but case (a) expects `check 4b: a task's proof waits for review.delivery` from `Proof after: review.delivery.`; a stop at the first `.` gives `review`. Separately, `fieldAfter` is `indexOf('Proof after:')` anywhere in the task line, so a task that only mentions the line in its text is refused; this plan's own tasks 4.1 and 8.2 would be.
   - Confidence: high.
   - Smallest remedy: say the value runs to the next field label (`Depends on:`, `Independent:`, `Isolated:`, `Owner observes:`) or the line's end, with the trailing period trimmed; match the label only at a field boundary (after `. `); add a case where a task quotes `Proof after:` inside backticks and stays ready.
   - Affected surface: task 4.1, `readiness.mjs` check 4b.

### plan-faithful · reviewer line 10
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · finding · task 8.4's proof is stricter than the rule and repeats an earlier blocker.
   - Source: this review. Target: tasks 8.4 and the run budget paragraph at cceb58cae.
   - Evidence: 8.4 requires "every unit within its `check-limits.json` limit". `docs/testing.md` ("Limits") says a group over budget but within its timeout is reported, not failed, and budgets may not be raised without the owner's yes. Tasks 2.1, 3.1, 4.1, 5.1, 6.1 and 7.1 add cases to existing groups (`actions:20` has a 10 s budget), and `check-execute` already ran at its 60 s limit (follow-up `2026-12-01-check-execute-over-time-limit`). Change kit-breaking-defect-fixes stopped twice on the same proof wording (its blockers 91 and 94). Also the budget paragraph says "two runs of `execute`" while tasks 1.1, 2.1, 3.1 and 6.1 each run it.
   - Confidence: medium (timings not measured).
   - Smallest remedy: 8.4's proof becomes "passes with no failure (no group over its timeout); any group reported over budget is listed in the evidence entry, and no limit is raised"; the budget paragraph says four `execute` runs and corrects the total.
   - Affected surface: tasks.md header and 8.4.

### plan-faithful · reviewer line 11
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · finding · the drafted edits against the owner's three criteria: two rewrites.
   - Source: owner direction (change ledger entry 3), checked by this review. Target: `drafts/framework-edits.md` at cceb58cae.
   - Edit 2 (b) restates the form that Edit 5 owns (the form then stands in Edits 2 (b), 5 and 14). Rewritten After: "and (6b) after a `correct plan` disposition, no backticked `Proof:` item of the reviewed plan commit removed unless the disposition names its replacement (`review.dispose`, "Proof is not narrowed") and that task's `Proof:` holds the new item, or its `## Owner direction` quotes the owner naming the removal."
   - Edit 9 (b) says the same condition twice. Rewritten After, to be adjusted to line 4's outcome: "The baseline: the plan commit, or, for a correction, the delivery commit reviewed by the latest `review.delivery` review entry that <the test line 4 settles>, found from the change's ledger (`ledger-query`); the output names that entry."
   - Edits 1, 3, 4, 6, 7, 8, 10, 12, 13 and 14 pass the three criteria as written. Edit 6 is one sentence of route contract, which the design's Documentation section requires.
   - Confidence: medium (judgment of wording).
   - Affected surface: Edits 2 (b) and 9 (b); task 8.2's grep `Replaced proof:` "at least 2" becomes "at least 1".

### plan-faithful · reviewer line 12
of: change › tasks v1, change › drafts v1, change › design
- **Step and product**: plan-faithful, at the plan commit cceb58cae.
- **Reference**: the card's criteria for plan-faithful; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: open: plan-faithful · finding · Edit 5 places a plan-review duty in `review.dispose` that nothing in `review.planning` carries.
   - Source: this review. Target: Edit 5 at cceb58cae.
   - Evidence: Edit 5 ends "and the plan review checks that the new item proves the same claim"; no edit touches `review.planning`'s criteria, and the correction round's plan review runs in the planner's own context.
   - Confidence: medium.
   - Smallest remedy: end Edit 5 at "…names it as `` Replaced proof: `old` → `new` ``." and rely on `done-items-reached` (c), which already assesses the affected proof items at bounded coverage; or add the clause there once. Either keeps one owner.
   - Affected surface: Edit 5.

### envelope-and-sequence · reviewer line 13
of: change › design, idea › sequence v9
- **Step and product**: envelope-and-sequence, at the plan commit cceb58cae.
- **Reference**: the card's criteria for envelope-and-sequence; for line 11 the owner's criteria of change ledger entry 3.
- **Result**: pass: envelope-and-sequence · pass. Effects are local edits, targeted checks and completion's integration after the owner's yes; no network, live run or other host. The change fits item 7's result, scope, order and dependency (item 3 delivered), and items 8, 9 and 11 are left alone. Limitation: `./osgk rule roadmap.relationship` could not be printed (no command access); the rule was read in `framework.md` lines 2514-2518 only.


## Limitations
Limitations of this review.
   - Nothing was run: every code claim is from reading the checkout at cceb58cae; no check, readiness or `model-roles` command was executed, so task 8.1's expected output is unverified.
   - No git access: the diff from the baseline, the approval-commit comparison and the plan-written trailer were not inspected.
   - Not verified: whether `record-header` requires a declared property, so whether an origin entry can still omit `planning-only` and read as `none` (decision 5; task 5.1 has no case for it).
   - Not verified: card weights after the edits (left to task 8.2).
   - Noted, not raised as a finding: the change's `model-roles.yaml` sets the planner role's default to Fable 5.2 low because the layer cannot remap the delivery key. Any kit-started planner for this change would start on that pair unless the caller names Opus 5.5 medium, which the design states only as prose.
   - Noted, not raised: the old `Planning only:` body patterns stay in the reader for older origins with no end condition, and `Proof after:` is a line whose only effect is a refusal, so check 4b rests on the plan review in practice. The owner approved both.

---

# 6 · review disposition · review.dispose / pending

entry: 6
kind: review disposition
record: change-ledger
change: review-and-readiness-read-facts
action: review.dispose
route: revise meaning
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: review entry 5 lines 3 to 5 and 7 to 12; design decisions 3, 6, 7; tasks 3.1, 4.1, 6.1, 7.1, 8.2 to 8.4; drafts Edits 2, 5, 9; kit-breaking-defect-fixes ledger entry 71
purpose: dispose of the plan review's findings
authority: the Owner direction section of this entry
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: seven findings accepted: decision 3's test and decision 7's wording go to the owner at change.propose, five plan corrections follow; two summary lines rejected
of: review 5 lines 3, 4, 5, 7, 8, 9, 10, 11, 12
coverage: bounded
reach: meaning
round: 2

## Lines

of: review 5 line 3
- **Source**: review.planning, solution-follows (isolated reviewer).
- **Assessment**: a summary line; its content is lines 4 and 5.
- **Disposition**: rejected as a duplicate of lines 4 and 5, which are disposed below.
- **Class and reach**: not applicable.
- **Affected surfaces and authority**: none.

of: review 5 line 4
- **Source**: review.planning, solution-follows (isolated reviewer).
- **Assessment**: verified. Entry 71 of `openspec/changes/archive/2026-12-01-kit-breaking-defect-fixes/ledger.md` (route `findings`, the incident the follow-up names) has `### read-delivery`, `### review-delivery`, `### documents-match-plan` and `### outcome-evidenced` lines, the last three "pass (not assessed …)", and `reviewed commit: 4bb3564d4`. Decision 3's test, any line for a review step, accepts it, so the defect stays; task 3.1's cases would pass anyway. No structured fact tells entry 71 apart from a review with real findings except its words. The alternative the design rejected, the latest `review.delivery` entry with route `delivery passed`, rests on a fact the route writes; it never narrows a review, and its cost is a wider diff after a findings round (the corrected work is reviewed against the last passed delivery, or the plan commit, not against the review that found the defect).
- **Disposition**: accepted.
- **Class and reach**: substance; meaning (decision 3's stated test and its rejected alternative); change.propose asks the owner. Recommended realization: the correction baseline is the delivery commit reviewed by the latest `review.delivery` review entry with route `delivery passed`, else the first-delivery baseline; task 3.1 gets a case shaped like entry 71; Edit 9 follows.
- **Affected surfaces and authority**: design decision 3; task 3.1; drafts Edit 9 (a), (b); `bin/lib/git-changes.mjs` `reviewBaseline`. Authority: the owner's approval of the corrected decision at change.propose.
- **Sequence impact**: none; item 7's result ("the review baseline comes only from a review that assessed something") is met more strictly.

of: review 5 line 5
- **Source**: review.planning, solution-follows (isolated reviewer).
- **Assessment**: verified. Design decision 7 says "This removes no owner stop", while sequence v9 item 7 had called a non-owner path an owner-stop removal and the owner then approved accepting a named replacement (design, Owner answers). The design misdescribes what the owner approved: after this change 6b no longer asks the owner for a named replacement. Separately, task 7.1 lets `` `a` → `b` `` pass when `b` was already a proof item of that task at the reviewed plan commit, a narrowing without the owner.
- **Disposition**: accepted.
- **Class and reach**: fidelity for the design sentence (the owner's yes stands; the record of it is wrong), reaching the meaning's record at change.propose, shown to the owner there with the line-4 question; plan for task 7.1 and task 8.3 (a): `new` must not be among that task's proof items at the reviewed plan commit, with a case for the counterexample; 8.3 (a) quotes the owner's yes as the settlement of item 7's open question.
- **Affected surfaces and authority**: design decision 7; tasks 7.1, 8.3. Authority: the owner's recorded yes (design, Owner answers).
- **Sequence impact**: none.

of: review 5 line 7
- **Source**: review.planning, plan-faithful (isolated reviewer).
- **Assessment**: a summary line; its content is lines 8 to 12.
- **Disposition**: rejected as a duplicate of lines 8 to 12.
- **Class and reach**: not applicable.
- **Affected surfaces and authority**: none.

of: review 5 line 8
- **Source**: review.planning, plan-faithful (isolated reviewer).
- **Assessment**: verified from the reviewer's code citations: a `Review pair:` one level above the role's is refused `escalation-not-approved`, and `reviewer-dispatch` has no way to pass the owner's escalation words, so the follow-up's own case would stop.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: `reviewer-dispatch` takes `--escalation-approval "<owner's words>"` and passes it to the start; task 6.1 adds a session group 26 case refused without it and started with it; Edit 10 names the option in one clause.
- **Affected surfaces and authority**: task 6.1; drafts Edit 10; `bin/reviewer-dispatch.mjs`. Authority: decision 6 as approved (the owner's escalation yes stays required).

of: review 5 line 9
- **Source**: review.planning, plan-faithful (isolated reviewer).
- **Assessment**: verified: "up to the next `.`" contradicts case (a), and `fieldAfter` matches the label anywhere in the line, including this plan's own tasks.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization as the reviewer's remedy: the value runs to the next field label or the line's end, trailing period trimmed; the label counts only at a field boundary; a case where a task quotes `Proof after:` in backticks stays ready.
- **Affected surfaces and authority**: task 4.1. Authority: decision 4 as approved.

of: review 5 line 10
- **Source**: review.planning, plan-faithful (isolated reviewer).
- **Assessment**: verified against `docs/testing.md` "Limits": a group over budget within its timeout is reported, not failed; the budget paragraph undercounts `execute` runs.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: 8.4 passes with no failure and lists any group reported over budget in the evidence entry, raising no limit; the budget paragraph counts four `execute` runs and corrects the total.
- **Affected surfaces and authority**: tasks.md run budget paragraph and task 8.4. Authority: the test-run budget.

of: review 5 line 11
- **Source**: the owner's criteria (change ledger entry 3, Owner direction), checked by the isolated reviewer.
- **Assessment**: Edit 2 (b) restates the form Edit 5 owns; Edit 9 (b) states its condition twice.
- **Disposition**: accepted; the reviewer's rewritten After texts are applied, Edit 9 (b) adjusted to line 4's outcome; task 8.2's `Replaced proof:` count becomes at least 1.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: drafts Edits 2 (b), 9 (b); task 8.2. Authority: the owner's direction of entry 3.

of: review 5 line 12
- **Source**: review.planning, plan-faithful (isolated reviewer).
- **Assessment**: Edit 5's last clause gives review.dispose's text a duty of the plan review that `done-items-reached` (c) already carries.
- **Disposition**: accepted; Edit 5 ends at the named form.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: drafts Edit 5. Authority: the owner's direction of entry 3 (one owner).

## Owner direction
none

## Route
revise meaning, to change.propose, the earliest layer (line 4 changes decision 3's test; line 5's design sentence is corrected there with it). Coverage bounded. No execution is live. Lines 5 (task part), 8 to 12 then reach change.write through the ordinary route, with the meaning's approval; the plan review that follows rechecks them at bounded coverage.

## Limitations
The reviewer's code citations for line 8 (`session.mjs:281`, `session-ops.mjs`) were taken as given and not re-read here; task 6.1's new case proves them.

## Execution stop

this session's own unit rank was executing here at a04bbd0c9: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 7 · review · change.write / pending

entry: 7
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: plan written
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: disposition entry 6; design and proposal at approval commit b4ddb117d; tasks, drafts and model-roles.yaml in the worktree
purpose: apply the plan corrections disposition 6 routed here and the owner's review-model direction
authority: owner, 2026-12-01: "Appprve"; "And opus meidum can do chnage rvejw . Generally change review is done wit the same model as the planner"
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan corrected: tasks 3.1, 4.1, 6.1, 7.1, 8.1 to 8.4, Edits 2 (b), 5, 9, 10, model layer; readiness ready
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: yes
of: entry 6; change › tasks v2, change › drafts v2

## Coverage and rigor
coverage bounded: only the surfaces disposition 6 names, plus the model layer for the owner's new direction. Rigor Focused, as the first review.
reviewed commit: b4ddb117db3115208604238ec7b7c0122de65a96 (approval commit; the plan edits are uncommitted until the route)

## Isolation
none (self-check)

## Lines

### incoming · review 5 line 4, disposition 6
of: review 5 line 4; disposition 6
- **Step and product**: task 3.1 and Edit 9 (a), (b).
- **Reference**: design decision 3 as approved at b4ddb117d.
- **Result**: applied. 3.1 reads the latest `delivery passed` review entry; case (a) is shaped like kit-breaking-defect-fixes entry 71; Edit 9 uses the reviewer's shorter (b) form, now applied by task 3.1.

### incoming · review 5 line 5, disposition 6
of: review 5 line 5; disposition 6
- **Step and product**: tasks 7.1 and 8.3.
- **Reference**: design decision 7 as approved.
- **Result**: applied. 7.1 refuses a `new` item the task already had, with case (d); 8.3 (a) quotes the owner's yes as the settlement of item 7's open question.

### incoming · review 5 line 8, disposition 6
of: review 5 line 8; disposition 6
- **Step and product**: task 6.1 and Edit 10.
- **Reference**: decision 6.
- **Result**: applied. `reviewer-dispatch --escalation-approval`, with a group 26 case; Edit 10 gains one clause and is applied by task 6.1.

### incoming · review 5 line 9, disposition 6
of: review 5 line 9; disposition 6
- **Step and product**: task 4.1.
- **Reference**: decision 4.
- **Result**: applied. The field is read only at a field boundary, runs to the next field label or line end, and case (c) covers a quoted label.

### incoming · review 5 line 10, disposition 6
of: review 5 line 10; disposition 6
- **Step and product**: task 8.4 and the run budget paragraph.
- **Reference**: `docs/testing.md` "Limits".
- **Result**: applied. Four `execute` runs; total about 22 minutes; 8.4 lists groups over budget and raises no limit.

### incoming · review 5 lines 11 and 12, disposition 6
of: review 5 lines 11, 12; disposition 6
- **Step and product**: drafts Edits 2 (b), 5, 9 (b); task 8.2's count.
- **Reference**: the owner's three criteria (entry 3).
- **Result**: applied. The reviewer's rewrites, Edit 5 ends at the named form with the "not already a proof item" condition; `Replaced proof:` at least 1.

### plan-documentation · the drafted edits
of: change › drafts v2
- **Step and product**: every Before text unchanged; only After texts edited.
- **Reference**: framework.md at the merge base.
- **Result**: pass.

### write-plan · tasks and execution direction
of: change › tasks v2
- **Step and product**: tasks 3.1, 4.1, 6.1, 7.1, 8.1 to 8.4; design Execution direction; `model-roles.yaml`.
- **Reference**: "A sound plan"; the owner's review-model direction.
- **Result**: corrected. The Execution direction quotes the owner's new words; the layer now gives the planner role (and so the delivery review) Opus 5.5 medium, plan-reviewer stays Fable 5.2 low; 8.1's expected pair follows. One readiness failure: task 4.1 listed the label "Owner observes:" with its colon, which the governing kit read as a field; reworded; 1 attempt.

### review-plan-fidelity · the plan against "A sound plan"
of: change › tasks v2, change › drafts v2
- **Step and product**: (a) to (e) over all tasks and drafts.
- **Reference**: proposal and design at b4ddb117d; intent v3 done items 2 and 5.
- **Result**: pass; `plan-readiness: ready`.

### meaning-still-holds · the approved meaning
of: change › design at b4ddb117d
- **Step and product**: does the corrected plan stay inside decisions 1 to 7?
- **Reference**: the approved design.
- **Result**: pass (yes).

## Limitations
No checker was run: the plan's check cases are proved at execution.

---

# 8 · review · review.planning / pending

entry: 8
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.planning
route: plan passed
date: 2026-12-01
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: the chain at plan commit 6412cecd8; review entry 5, disposition entry 6, self-check entry 7; model-roles resolution for this change
purpose: review the plan correction of disposition 6 before execution
authority: owner, 2026-12-01: "Appprve"
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan passed: the corrections of disposition 6 hold; delivery review on Opus 5.5 medium; execute now
subject: proposal and design, specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 5 to 7; change › tasks v2, change › drafts v2

## Coverage and rigor
coverage bounded (set by disposition entry 6): rechecked only decisions 3 and 7 as re-approved, tasks 3.1, 4.1, 6.1, 7.1, 8.1 to 8.4, drafts Edits 2 (b), 5, 9, 10, the Execution direction and the model layer; every other line of review entry 5 passed and its evidence is unchanged. Rigor Focused, as the first review.
reviewed commit: 6412cecd8b6d7ebfd831aefe31cfa809c818a89c
baseline: 6412cecd8b6d7ebfd831aefe31cfa809c818a89c

## Isolation
Not isolated: a bounded correction round, reviewed in context by the presiding planner session (Opus 5.5 medium), as `review.isolation` gives. Check (j) is the planner checking its own plan. The presiding session executed nothing.

## Lines

### objective-sound · intent v3
of: idea › intent v3
- **Step and product**: unchanged since review 5 line 1.
- **Reference**: intent v3.
- **Result**: pass (not invalidated by the correction).

### research-settled · research entries 21 to 25
of: research entries 21 to 25
- **Step and product**: decision 3's open test is now settled by a route fact; nothing else changed.
- **Reference**: review 5 line 2.
- **Result**: pass.

### solution-follows · decisions 3 and 7 at b4ddb117d
of: change › design at b4ddb117d
- **Step and product**: decision 3 reads only `delivery passed` entries; decision 7 states the removed 6b question and the "not already a proof item" condition; both approved by the owner ("Appprve"). Proposal and design unchanged since the approval commit apart from the Execution direction.
- **Reference**: review 5 lines 4 and 5; disposition 6.
- **Result**: pass. Entry 71 (route `findings`) can no longer be a baseline.

### done-items-reached · done items 2 and 5
of: change › tasks v2
- **Step and product**: 8.3 (a) now quotes the owner's yes for the removed 6b question; 8.3 (b) keeps the three removed causes; 2.1, 3.1 and 7.1 name the cases.
- **Reference**: intent v3 done items 2, 5; review 5 line 6.
- **Result**: pass, as planned proof.

### plan-faithful · tasks and drafts v2
of: change › tasks v2, change › drafts v2, change › design
- **Step and product**: 3.1 case (a) is shaped like entry 71; 4.1 reads the field only at a boundary and has case (c); 6.1 passes `--escalation-approval` with a refused/started case; 7.1 case (d); 8.4 lists over-budget groups and raises no limit; the run budget counts four `execute` runs. Edits 2 (b), 5, 9 (b) are the reviewer's rewrites; Edit 10 gains one clause; task 8.2's counts match the drafts (`Replaced proof:` once, `Proof after:` once). Check (j): the owner directions of entries 1 and 3 and the new direction for the change review are quoted apart from the realisation; disposition 6's Owner direction is none; the executor's pair is only on its line. `model-roles` for this change gives stage-1-change-review Opus 5.5 medium (from change), stage-1-plan-review Fable 5.2 low, executor Sonnet 5.5 medium, as 8.1 expects. Readiness trailer: ready.
- **Reference**: review 5 lines 7 to 12; disposition 6.
- **Result**: pass.

### envelope-and-sequence · envelope and item 7
of: change › design, idea › sequence v9
- **Step and product**: no new effect; item 7's result met more strictly.
- **Reference**: review 5 line 13.
- **Result**: pass.

### execute-now-or-hold · the approval
of: change-ledger entries 1, 3
- **Step and product**: the owner approved the corrected meaning ("Appprve"); no "plan only"; every finding fixed inside it.
- **Reference**: origin entry 1 (planning-only none).
- **Result**: execute now, apart (not a simple change: it had an isolated first review).

## Limitations
Not run: the plan's checker cases (proved at execution). Task 8.3's quoted Owner answers line and task 7.1's cases carry backslash escapes around backticks and quotes; read as raw text they are unambiguous, so not raised.

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 1.1 done: One reader (`sectionSha`, `reviewedCommit`) reads the reviewed commit and baseline from the Coverage and rigor section;
task: 1.1
outcome: done

## Number
none

## Claim
One reader (`sectionSha`, `reviewedCommit`) reads the reviewed commit and baseline from the Coverage and rigor section; the three local `reviewedOf` copies, the dispatch regexp and the readiness whole-body regexp are gone.

## Command or observation
Added `sectionSha`, `reviewedCommit` and `reviewLines` (moved unchanged, re-exported from `change-start.mjs`) to `bin/lib/records.mjs`; replaced `reviewedOf` in complete, execute and git-changes; `dispatch.firstLine` and `readiness.narrowedProofs` call the new readers. New cases in `bin/check-records.mjs` section 40. Ran `node .openspec-kit/bin/check-all.mjs records:40 actions:20,26 complete:9,16 session:20,26 execute`; `grep -rn "const reviewedOf" .openspec-kit/bin` and `grep -n "reviewed commit:" .openspec-kit/bin/lib/readiness.mjs` print nothing.

## Result
passed: all five groups ok, 0 problems (execute 21 case groups). The new case reads `1234567abc` under Coverage and rigor, returns null for the same line under Limitations, and reads the baseline. No fixture needed moving.

## Path or commit
.openspec-kit/bin/lib/records.mjs, change-start.mjs, complete.mjs, execute.mjs, git-changes.mjs, dispatch.mjs, readiness.mjs, .openspec-kit/bin/check-records.mjs

## Limitation
Targeted groups only, per the test-run budget; the full run is task 8.4.

## Verification
pass: both greps print nothing and the named groups pass.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 2.1 done: `review.delivery`'s `delivery passed` route refuses a drafted entry whose `reviewed commit:` line is missing or names an
task: 2.1
outcome: done

## Number
2

## Claim
`review.delivery`'s `delivery passed` route refuses a drafted entry whose `reviewed commit:` line is missing or names another commit than the delivery commit, before anything is committed.

## Command or observation
Added `reviewedDeliveryRefusal` beside `reviewedPlanRefusal` in `bin/lib/execute.mjs`; `bin/action.mjs` chains it after `ledgerOnly` for `review.delivery/delivery passed`. New cases in `bin/check-execute.mjs` group 13: (a) no line, (b) line `0000000`, each refused `reviewed-commit (retry-safe)` with the branch tip unchanged; (c) the existing delivery passed case, whose line names the delivery commit, still commits. Ran `node .openspec-kit/bin/check-all.mjs execute`.

## Result
passed: execute 21 case groups, 0 problems.

## Path or commit
.openspec-kit/bin/lib/execute.mjs, .openspec-kit/bin/action.mjs, .openspec-kit/bin/check-execute.mjs

## Limitation
Refusal text for case (b) is asserted by its "names the reviewed commit 0000000, not the delivery commit" part only.

## Verification
pass: the three cases pass in the execute group.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 3.1 done: A correction's review baseline is the `reviewed commit` of the latest `review.delivery` entry with route `delivery passe
task: 3.1
outcome: done

## Number
2

## Claim
A correction's review baseline is the `reviewed commit` of the latest `review.delivery` entry with route `delivery passed`; a later findings entry, however its lines read, is not a baseline.

## Command or observation
`reviewBaseline` in `bin/lib/git-changes.mjs` filters the last review by route `delivery passed` (the output's `from` names the entry and says "delivery passed"). Edit 9 (a) and (b) applied to `framework.md`. In `bin/check-execute.mjs` group 4: the existing correction case now follows a `delivery passed` entry; new cases: a findings entry after the passed one leaves the baseline at the passed entry's delivery (a); a change with only a findings entry gets the first-delivery baseline, the plan commit (b). Ran `check-all.mjs execute` and `complete:9,16 session:26`.

## Result
passed: execute 21 groups 0 problems; complete and session groups ok. The plan's case (a) used step lines reading "not assessed"; the check uses an empty Lines section, since the route alone decides now and no line text is read.

## Path or commit
.openspec-kit/bin/lib/git-changes.mjs, .openspec-kit/bin/check-execute.mjs, .openspec-kit/framework.md

## Limitation
The "not assessed" step-line shape of the follow-up's example is not reproduced; the route is the only input read.

## Verification
pass: both cases and the unchanged correction case pass.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 4.1 done: Check 4b is raised only by a `Proof after: <action>` field on a task, read as a field (at the start or after ". ", outsi
task: 4.1
outcome: done

## Number
none

## Claim
Check 4b is raised only by a `Proof after: <action>` field on a task, read as a field (at the start or after ". ", outside backticks); prose that names the delivery review no longer matches.

## Command or observation
Deleted the `LATER` patterns and the negation strip in `bin/lib/readiness.mjs`; check 4b now reads the field and prints the planned line. Edit 12 applied to `templates/change/tasks.md`. In `bin/check-actions.mjs` group 20 the 4b cases are replaced: (a) `Proof after: review.delivery.` gives one line starting `check 4b: a task's proof waits for review.delivery`; (b) prose "the delivery review entry records the check" with no field is ready; (c) a quoted `` `Proof after:` `` inside backticks is ready; the negation case is removed. Ran `check-all.mjs actions:20`; `grep -c LATER readiness.mjs` prints 0; `grep -c "Proof after:" templates/change/tasks.md` prints 1.

## Result
passed: actions:20 ok, 0 problems; both greps as planned.

## Path or commit
.openspec-kit/bin/lib/readiness.mjs, .openspec-kit/templates/change/tasks.md, .openspec-kit/bin/check-actions.mjs

## Limitation
Decision 4's accepted trade-off holds: prose waiting for a later action with no field is not caught. `Owner observes:` is no longer read by 4b.

## Verification
pass: the three cases and the two greps.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 5.1 done: "Plan only" is read from the origin entry's `planning-only` header property; an origin written before this change (body
task: 5.1
outcome: done

## Number
none

## Claim
"Plan only" is read from the origin entry's `planning-only` header property; an origin written before this change (body line or section) is still read.

## Command or observation
Edit 8 (b) applied to `framework.md` (the origin's `Properties:` line) and Edit 13 to `templates/change-ledger/origin.md` (property line, comment, body line removed). `passOrHold` in `bin/lib/change-start.mjs` takes `get(origin, 'planning-only')` first, then the three body forms. New case in `bin/check-actions.mjs` group 26: an origin with the header line `planning-only: plan only, said 2026-12-01` and no body line: `hold` commits with trailer `plan only: plan only, said 2026-12-01`. Ran `check-all.mjs actions:26 records:1,3`.

## Result
passed: actions:26 and records:1,3 ok, 0 problems; the existing line, old and section cases pass; records section 1 writes the template with its new property and reads it back.

## Path or commit
.openspec-kit/framework.md, .openspec-kit/templates/change-ledger/origin.md, .openspec-kit/bin/lib/change-start.mjs, .openspec-kit/bin/check-actions.mjs

## Limitation
Edit 8 (a) (the write-rules sentence) is applied in task 8.2, as the plan says.

## Verification
pass: the new property case and the unchanged old-form cases pass.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 6.1 done: A `Review pair: <provider/model> <level>` line in the design's Execution direction starts both gate reviews' isolated re
task: 6.1
outcome: done

## Number
none

## Claim
A `Review pair: <provider/model> <level>` line in the design's Execution direction starts both gate reviews' isolated reviewers on that pair, recorded as a pair from the plan; a pair above the role's needs `--escalation-approval`; without the line nothing changes.

## Command or observation
`directionPair(text, label = 'Executor pair')` in `bin/lib/execute.mjs` matches the given label's line. `bin/reviewer-dispatch.mjs` reads `directionPair(executionDirection(wt, name), 'Review pair')`, adds `--model --thinking --pair-source plan` to the start's arguments, records the selection source `owner-named pair, the Review pair line of the design's Execution direction`, and takes `--escalation-approval` (VALUED, usage) and passes it on. Edit 10 applied to `framework.md`. New cases in `bin/check-session.mjs`: group 20 (plan gate): a design with `Review pair: claude-bridge/claude-fable-5-2 low` starts with `--model claude-bridge/claude-fable-5-2 --thinking low --pair-source plan` and the dispatch record holds the selection source; the existing case without the line has no `--model`. Group 26 (delivery gate): a start gated by the real `launchDecision`/`stronger` with the role at fable low: `Review pair ... medium` is refused `escalation-not-approved (start-refused)` and no start is made; with `--escalation-approval "yes, medium"` it starts on medium and the approval reaches the start's arguments. Ran `check-all.mjs session:20,26 execute`.

## Result
passed: session:20,26 ok (0 problems), execute 21 groups 0 problems.

## Path or commit
.openspec-kit/bin/lib/execute.mjs, .openspec-kit/bin/reviewer-dispatch.mjs, .openspec-kit/bin/check-session.mjs, .openspec-kit/framework.md

## Limitation
The reviewer start itself is mocked (as in the existing groups); the refusal case applies the real launch rule to the arguments dispatch builds. No live model run, by the owner's choice. The Isolation section text is written at collect time from the dispatch record, which the case reads.

## Verification
pass: the named cases pass and the existing cases without the line keep the role's pair.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 7.1 of tasks.md, its proof and the delivered work
purpose: record task 7.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 7.1 done: Check 6b passes a removed proof item that a `correct plan` disposition names as `Replaced proof: \`old\` → \`new\``, onl
task: 7.1
outcome: done

## Number
none

## Claim
Check 6b passes a removed proof item that a `correct plan` disposition names as `Replaced proof: \`old\` → \`new\``, only when the task's current Proof holds the new item and the reviewed plan's task did not; a removal with no pair still needs the owner's words.

## Command or observation
`narrowedProofs` in `bin/lib/readiness.mjs` reads the pairs from lines holding `Replaced proof:` anywhere in the disposition body and from its Owner direction section; the Owner direction text with the pairs taken out is what a removal without a pair must appear in. The 6b line's advice names the Replaced proof form. Edit 14 applied to `templates/change-ledger/review-disposition.md`. New cases in `bin/check-actions.mjs` group 20 beside the 6b cases: (a) pair under Lines and `node c.mjs` in the task: ready; (b) same line, task without `node c.mjs`: one 6b line "named replaced by `node c.mjs`, which its Proof: does not hold"; (c) the pair in the Owner direction: ready; (d) the task already proved with `node c.mjs` at the reviewed plan: one line "which it already had". The existing drop (now with the new advice), added item and owner-words cases pass. Ran `check-all.mjs actions:20 records:1`.

## Result
passed: actions:20 and records:1 ok, 0 problems.

## Path or commit
.openspec-kit/bin/lib/readiness.mjs, .openspec-kit/templates/change-ledger/review-disposition.md, .openspec-kit/bin/check-actions.mjs

## Limitation
The framework text (Edits 2 b and 5) is applied in task 8.2. A pair in the Owner direction is accepted with or without the `Replaced proof:` label.

## Verification
pass: cases (a) to (d) and the three existing 6b cases pass.

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 8.1 of tasks.md, its proof and the delivered work
purpose: record task 8.1 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 8.1 done: The change's model layer gives the delivery review the planner role's pair (Opus 5.5 medium) and the executor Sonnet 5.5
task: 8.1
outcome: done

## Number
none

## Claim
The change's model layer gives the delivery review the planner role's pair (Opus 5.5 medium) and the executor Sonnet 5.5 medium; execution left the layer unchanged.

## Command or observation
`node .openspec-kit/bin/model-roles.mjs --profile reviewer --key stage-1-change-review --target "change review-and-readiness-read-facts"` and the same with `--profile executor`. `git status` shows no change to `model-roles.yaml`.

## Result
passed: reviewer prints `pair: claude-bridge/claude-opus-5-5 medium`, `from: change`; executor prints `pair: claude-bridge/claude-sonnet-5-5 medium` (`from: host`, which the plan's proof does not constrain).

## Path or commit
openspec/changes/review-and-readiness-read-facts/model-roles.yaml (unchanged)

## Limitation
Resolution only; no live model run, by the owner's choice.

## Verification
pass: both commands print the expected pairs.

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 8.2 of tasks.md, its proof and the delivered work
purpose: record task 8.2 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 8.2 done: Drafts Edits 1 to 7 and 8 (a) are in `framework.md` exactly as written; the placement table rows quote the changed sente
task: 8.2
outcome: done

## Number
none

## Claim
Drafts Edits 1 to 7 and 8 (a) are in `framework.md` exactly as written; the placement table rows quote the changed sentences; no card or total went over its limit.

## Command or observation
Applied each edit by one exact find-and-replace (each old text occurred once). `trace/table/actions.md` rows for `write-plan` and `plan-faithful` now quote the new sentences; `trace/table/facts.md`, `review.baseline` 1.1 changed from `fact · kept` to `fact · shortened` (Edit 9 had changed that sentence in task 3.1). Ran: `grep -c` for each phrase; `git diff --name-only $(git merge-base HEAD origin/main) -- AGENTS.md`; `node .openspec-kit/bin/render.mjs --sizes`; `node .openspec-kit/bin/check-all.mjs framework records:1,2,3`; `node .openspec-kit/bin/trace.mjs check`; a diff search for changed `Stop:` lines.

## Result
passed: `Review pair:` 3, `Proof after:` 1, `Replaced proof:` 1, the two old phrases 0, the AGENTS.md diff prints nothing; every row of `render --sizes` is ok, so `card-weight.md` is unchanged and no limit was raised; `framework` and `records:1,2,3` ok; `trace.mjs check` 0 problems (first run reported 4 problems, the three stale quotations and the review.baseline row, fixed as above). The diff of `framework.md` against the merge base holds no changed line containing `Stop:`. `agents-block.mjs write` was not run.

## Path or commit
.openspec-kit/framework.md, .openspec-kit/trace/table/actions.md, .openspec-kit/trace/table/facts.md

## Limitation
Only the three trace rows the check named were touched. Wording quality of the edits is for the plan-review criteria already applied and the delivery review.

## Verification
pass: the proof commands print the values above.

---

# 18 · evidence · change.execute / pending

entry: 18
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-01
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 8.3 of tasks.md, its proof and the delivered work
purpose: record task 8.3 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 8.3 done: (a) Every approval point, isolated review and record this change touches still holds; one owner question is removed on t
task: 8.3
outcome: done

## Number
5, and 2 for this change's part

## Claim
(a) Every approval point, isolated review and record this change touches still holds; one owner question is removed on the owner's recorded yes; no `Stop` line of `framework.md` changed. (b) The change removes three causes of redone work (done item 2).

## Command or observation
(a) Each guard and the passing case that shows it still refuses or holds, from the task evidence entries 9 to 17 (all in the targeted runs):
- "plan only" holds the plan: task 5.1, `actions:26`, the `hold` cases (line, old, section forms and the new `planning-only` property) commit with the `plan only:` trailer.
- A proof item removed with no replacement and no owner words is refused: task 7.1, `actions:20`, the existing drop case, now with the new advice; the replacement-missing and already-held cases refuse as well.
- The isolated reviewer still starts on the role's pair without a `Review pair:` line: task 6.1, `session:20`, the existing case asserts no `--model` or `--pair-source`.
- The delivery passed route refuses a missing or wrong reviewed commit, and a matching one still commits: task 2.1, `execute` group 13.
- An escalation above the role's pair is still refused without the owner's words: task 6.1, `session:26`, `escalation-not-approved`.
The owner question removed: check 6b no longer asks the owner about a removed proof item the disposition names as replaced by a new one. design.md's Owner answers line reads: "a replaced proof item named old → new passes check 6b; a removal with no replacement still needs the owner: answered: \"ok proceed as recommended.\"", which settles sequence item 7's open question. No `Stop` line: `git diff $(git merge-base HEAD origin/main) -- .openspec-kit/framework.md | grep '^[+-]' | grep -c "Stop:"` prints 0.
(b) The three removed causes, each with its task's case: the redone step at `change.complete` (a missing `reviewed commit:` line is caught before the commit, task 2.1, execute 13 cases a and b); the wrong review baseline (a findings entry no longer sets it, task 3.1, execute group 4 cases); the owner stop and second disposition for a replaced proof item (task 7.1, actions:20 cases a to d).

## Result
passed for done item 5 of idea `action-framework` (every approval point, isolated review and record still holds): five passing cases and the diff result above. For done item 2: this change's contribution is the three removed causes with their passing cases. Done item 2 itself (less time per change) is measured across changes by the measurement report, and the sequence item's real-use scenario is the next change's delivery review and completion; this change does not claim it.

## Path or commit
openspec/changes/review-and-readiness-read-facts/ledger.md entries 9 to 17; openspec/changes/review-and-readiness-read-facts/design.md (Owner answers)

## Limitation
Reuses the targeted runs of tasks 2.1 to 7.1 (their code basis is unchanged since); the full changed-files run is task 8.4.

## Verification
pass: each guard has a named passing case, the Stop diff prints 0, and the three removed causes each name their task's case.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: task 8.4 of tasks.md, its proof and the delivered work
purpose: record task 8.4 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 8.4 done: After every edit, the whole changed-files check passes with no failure and no group over its timeout.
task: 8.4
outcome: done

## Number
none

## Claim
After every edit, the whole changed-files check passes with no failure and no group over its timeout.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` from the worktree, after tasks 1.1 to 8.3.

## Result
passed: exit 0, "no failures". Summary lines: actions 183.8 s, complete 538.7 s, execute 55.2 s, framework 2.8 s, interface 127.0 s, measure 5.1 s, records 55.1 s, server 0.6 s, session 222.8 s, trace 0.7 s; total 298.0 s on 4 cores. One group reported over its budget: `records:42` took 5.3 s against a 5 s budget. No limit in `check-limits.json` was raised. The run also noted that `execute` took 55.2 s in the parallel set, under its 60 s limit.

## Path or commit
none (no file changed by this task)

## Limitation
`records:42` over budget by 0.3 s; this change's records edits (the `reviewedCommit` case in section 40, not 42) do not touch that group, so this is likely load noise, but it was not rerun alone.

## Verification
pass: the run exited 0 with no failure and no group over its timeout.

---

# 20 · evidence · change.execute / tasks done

entry: 20
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: ab2a2429-7d4f-4a82-828f-aee12bb32a86
source: the staged delivery of tasks 1.1 to 8.4
purpose: the tests run before the delivery commit
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: targeted groups and the changed-files run pass on the staged delivery
task: none
outcome: done

## Number
none

## Claim
The tests that cover what changed pass on the staged delivery.

## Command or observation
Commands run from the worktree, each after the last edit of its task (tasks 1.1 to 7.1 and 8.2) and the whole set once after every edit (8.4):
- `node .openspec-kit/bin/check-all.mjs records:40 actions:20,26 complete:9,16 session:20,26 execute`
- `node .openspec-kit/bin/check-all.mjs execute` (after tasks 2.1, 3.1, 6.1)
- `node .openspec-kit/bin/check-all.mjs actions:20` (4.1), `actions:26 records:1,3` (5.1), `actions:20 records:1` (7.1), `session:20,26` (6.1)
- `node .openspec-kit/bin/check-all.mjs framework records:1,2,3`, `node .openspec-kit/bin/trace.mjs check`, `node .openspec-kit/bin/render.mjs --sizes` (8.2)
- `node .openspec-kit/bin/check-all.mjs --changed` (8.4)

## Result
passed: each command exited 0 with no failing group. The `--changed` run: actions, complete, execute, framework, interface, measure, records, server, session and trace all ok; total 298.0 s; `records:42` was 0.3 s over its 5 s budget, no limit changed. The project's full declared pre-integration check is not run here; `change.complete` runs it.

## Path or commit
the staged delivery in this worktree

## Limitation
Results are of the staged, uncommitted tree; the delivery commit is made by the route.

## Verification
pass: every command above passed on the final tree (the last edit, task 8.2's trace rows, precedes the 8.4 run).

---

# 21 · review · review.delivery / pending

entry: 21
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.delivery
route: findings
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: the delivery at 7ae692bd6 against the baseline 6412cecd8; tasks, design, drafts, evidence entries; intent v3 done items
purpose: the first delivery review of the change, isolated
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: delivery review in progress
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v2, change › drafts v2, entries 9 to 20

## Coverage and rigor
coverage new: the first complete delivery of this change (`review.delivery`, step read-delivery). Rigor Focused, as the plan reviews: kit code in the review and readiness gates and the framework text, reversible by revert, every claim provable by the kit's own check cases; no security or permission surface beyond the reviewer launch's escalation option, which keeps the existing refusal.
reviewed commit: 7ae692bd6cfc3c253b91f12c7a492ae00101e8c0
baseline: 6412cecd8b6d7ebfd831aefe31cfa809c818a89c

## Isolation
Isolated by `review.isolation` (first delivery review above Verification); dispatched by reviewer-dispatch on the change review key.
dispatch reasons: the first delivery review of the change, at rigor Focused
selection source: role planner, tier default
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: format problems: a line names no step: 7. Limitations
decision: usable, with the format problem (item 7, Limitations, names no step) as a limitation; the presiding session executed nothing; the reviewer's items 1 to 6 are carried below as reviewer lines.

## Lines
### review-delivery · reviewer line 1
of: change › tasks v2, entries 9 to 20
- **Step and product**: the delivery 6412cecd8..7ae692bd6 against tasks 1.1 to 8.4, decisions 1 to 7, drafts Edits 1 to 14 and evidence 9 to 20.
- **Reference**: tasks v2, design.
- **Result**: pass, apart from reviewer line 4. All tasks ticked with evidence; no spec delta (none planned); behaviour matches each decision; patterns kept; no large test; the five follow-ups were settled at change.propose.

### documents-match-plan · reviewer line 2
of: change › drafts v2
- **Step and product**: framework.md, the three templates and the two trace rows at 7ae692bd6 against drafts v2.
- **Reference**: drafts Edits 1 to 14; design Documentation.
- **Result**: pass, apart from reviewer line 5. Each edit is in place as drafted; no `Stop:` line changed; card-weight.md unchanged, every card within its limit.

### outcome-evidenced · reviewer line 3
of: entries 18 to 20, idea › intent v3
- **Step and product**: evidence for done items 2 and 5.
- **Reference**: intent v3; tasks 8.3, 8.4.
- **Result**: pass at the planned level, apart from reviewer line 6. Done item 5: a passing case per touched guard and the Stop-line diff; done item 2: only the three removed causes claimed. The `records:42` overrun (0.3 s) is disclosed and no limit raised.

### review-delivery · reviewer line 4
of: entry 11, change › tasks v2 task 3.1
- **Step and product**: task 3.1 case (a) in `bin/check-execute.mjs` group 4 (line 140).
- **Reference**: task 3.1 ("a case shaped like entry 71"); plan review 5 line 4.
- **Result**: open. Claim: the findings entry of case (a) has an empty `## Lines` (`fx.review(d2, 'findings')`, fixture `check-lib/delivered-fixture.mjs`), not entry 71's four step lines reading "pass (not assessed …)", so it would not catch a future reader of line text. Evidence: check-execute.mjs:140, delivered-fixture.mjs:45, 84; evidence 11 discloses the deviation. Confidence high. Smallest remedy: give that findings entry the four step lines in entry 71's shape. Affected surface: check-execute group 4.

### documents-match-plan · reviewer line 5
of: change › design (Files)
- **Step and product**: the printed origin call of change.propose's `change-records-missing` refusal, `bin/lib/route.mjs:230`.
- **Reference**: decision 5 (planning-only a header property); Edit 13.
- **Result**: open. Claim: the printed `record-header … --kind origin … --item <item or none>` call omits `--planning-only`; the template has no body line now and the property is optional, so an agent following the hint writes an origin without it and `passOrHold` reads "none". Evidence: route.mjs:230 (verified by the presiding session), records.mjs:161-172, change-start.mjs:178. Confidence high on the omission, medium on impact. Smallest remedy: add `--planning-only "<the owner's 'plan only', or none>"` to the printed call and its check expectation (check-actions near line 1070). Affected surface: route.mjs, a file outside the design's Files list.

### outcome-evidenced · reviewer line 6
of: entries 6, 8, 18, idea › sequence v9
- **Step and product**: criterion (h), whether delivery changed the sequence.
- **Reference**: sequence v9 item 7 ("Out: removing or weakening an owner stop").
- **Result**: open. Claim: the delivery removes the check 6b owner question for a named replacement (evidence 18), on the owner's yes ("ok proceed as recommended."; "Appprve"), which changes item 7's boundary; disposition 6 line 5 and review 8 record sequence impact none. Confidence high on the records; authority not in question. Smallest remedy: record that item 7's boundary changed on the owner's yes, and note a follow-up for idea action-framework to amend item 7's "Out" at the next sequence revision. Affected surface: this ledger; sequence item 7.

## Limitations
The reviewer ran nothing (no shell): test results are the executor's evidence 9 to 20, not reproduced. Noted by the reviewer and not raised: the "(first delivery)" label of a plan-commit baseline on a correction round with no passed review; `narrowedProofs` refusing a failed pair even when the Owner direction also names the removal (fails closed); session group 26 not asserting the selection source at the delivery gate (group 20 does at the plan gate); `stronger` comparing only the same model, as for `Executor pair:` today.

---

# 22 · review disposition · review.dispose / pending

entry: 22
kind: review disposition
record: change-ledger
change: review-and-readiness-read-facts
action: review.dispose
route: correct plan
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: review entry 21 lines 4 to 6; tasks v2, design decisions 3, 5, 7, evidence 11, 13, 18; route.mjs, check-execute group 4; sequence v9 item 7
purpose: dispose of the first delivery review's three open lines
authority: the Owner direction section of this entry
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: three lines accepted: the origin hint gets --planning-only (new task, plan), task 3.1's case gets entry 71's shape (delivery), item 7's boundary recorded here with a follow-up for the idea
of: review 21 lines 4, 5, 6
coverage: bounded
reach: plan
round: 1

## Lines

### review 21 line 4 · task 3.1 case (a) shape
of: review 21 line 4
- **Source**: the isolated delivery review, step review-delivery.
- **Assessment**: task 3.1 asks for a case "shaped like kit-breaking-defect-fixes ledger entry 71" (step lines reading "pass (not assessed …)"), as plan review 5 line 4 asked. The delivered case at `bin/check-execute.mjs:140` writes a findings entry through `fx.review(d2, 'findings')`, whose `## Lines` is empty; evidence 11 discloses it. The code under test reads only the route, so the case passes today, but it does not guard against a later reader of line text, which is the regression the plan named. Changes one check case; no behaviour, no other proof.
- **Disposition**: accepted. The plan's named proof is not delivered as planned; a disposition may not narrow it.
- **Class and reach**: fidelity; delivery; change.execute: give that findings entry the four step lines `read-delivery`, `review-delivery`, `documents-match-plan`, `outcome-evidenced`, each "pass (not assessed …)", and keep its expectation.
- **Affected surfaces and authority**: `bin/check-execute.mjs` group 4 (and the fixture helper only if the case needs a body parameter); evidence for task 3.1. Within the approval of the meaning (origin entry 1) and task 3.1.
- **Sequence impact**: none.

### review 21 line 5 · the origin call printed by change-records-missing
of: review 21 line 5
- **Source**: the isolated delivery review, step documents-match-plan.
- **Assessment**: verified: `bin/lib/route.mjs:230` prints the exact `record-header … --kind origin … --item <item or none>` call with no `--planning-only`. Decision 5 made "planning only" a header property and Edit 13 removed the template's body line, so an origin written from this hint has neither, and `passOrHold` reads `none`: an owner's "plan only" could be lost and execution start unapproved. That is an authority consequence, not style. The file is outside the design's Files list, so the fix is a new task, within decision 5's meaning ("directly related files that must change to keep it consistent", `owner.authority`).
- **Disposition**: narrowed. Accepted: add `--planning-only "<the owner's 'plan only' words, or none>"` to the printed call, with its check expectation. Rejected: making `meaning written` refuse an origin without the property, an optional assurance beyond decision 5.
- **Class and reach**: fidelity; plan; change.write adds task 5.2: in `bin/lib/route.mjs` the change-records-missing origin call gains `--planning-only "<the owner's 'plan only' words, or none>"`, and the check that asserts that message (`bin/check-actions.mjs`, about line 1070) expects it · Proof: that check passes.
- **Affected surfaces and authority**: `tasks.md` (task 5.2), `bin/lib/route.mjs`, `bin/check-actions.mjs`; the design's Files list gains route.mjs only if change.write judges the list part of the plan. Authority: the approval of the meaning (origin entry 1), decision 5.
- **Sequence impact**: none.

### review 21 line 6 · sequence item 7's boundary
of: review 21 line 6
- **Source**: the isolated delivery review, step outcome-evidenced.
- **Assessment**: sequence v9 item 7 scope: "Out: removing or weakening an owner stop"; its open question calls the agent-judged 6b option "outside this item's limits". Decision 7 as approved ("Appprve") "removes one owner stop, on the owner's yes", and evidence 18 says one owner question is removed. So the item's scope changed, on the owner's authority, while disposition 6 line 5 and review 8 said sequence impact none. The change's meaning, its approval and its delivery are unaffected (`roadmap.relationship`: once the change exists its artifacts and the owner's decisions own the detailed outcome; a deferred reconciliation never invalidates it).
- **Disposition**: accepted, narrowed: the sequence impact is recorded here; the sequence text is amended only by idea.propose-sequence, so the amendment is follow-up `2026-12-02-item-7-boundary-owner-stop` for idea action-framework (unconfirmed, asked at the next stop), not a route.
- **Class and reach**: fidelity of the record; none for this change (this entry is the correction); the sequence wording waits for idea.propose-sequence through the follow-up.
- **Affected surfaces and authority**: this entry; the follow-up. Authority: the owner's yes in design Owner answers ("ok proceed as recommended.") and on decision 7 ("Appprve").
- **Sequence impact**: the current item's scope: its "Out" no longer excludes check 6b's question for a named replacement. No other item, order or dependency changes.

## Owner direction
none

## Route
correct plan → change.write: line 5 adds a task, the earliest layer any accepted line reaches. Coverage bounded: one added task and one corrected check case, no reframing. Then review.planning rechecks in context, and execution (apart) applies task 5.2 and line 4, which waits in review entry 21 addressed to change.execute. No live execution: the executor returned at 7ae692bd6. Line 6 needs no route; its follow-up is committed with this route.

## Limitations
Not run: the check cases. Not checked: whether a second printed hint elsewhere writes an origin call (only `route.mjs:230` was read).

## Execution stop

execution stopped at 00411e64e (execution-stop at entry 22); stopped units: none; sessions closed: ab2a2429-7d4f-4a82-828f-aee12bb32a86 (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
this session's own unit rank was executing here at 00411e64e: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 23 · review · change.write / pending

entry: 23
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: change.write
route: plan written
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: disposition 22; tasks.md at 36596d284; route.mjs:230, check-actions group 7; design Files
purpose: apply disposition 22's plan correction and self-check it
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan corrected: task 5.2 (origin hint gets --planning-only) and task 8.5 (re-prove after the corrections); readiness ready
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v3; entry 22

## Coverage and rigor
Bounded: disposition 22 adds one task and re-proves the whole check; nothing else in the plan changes. Rigor Focused, as before.
reviewed commit: 36596d28486ff4f1e301586ae71cf86d821a257f

## Isolation
none (a self-check).

## Lines

### review-plan-fidelity · tasks v3
of: change › tasks v3
- **Step and product**: tasks.md after adding 5.2 and 8.5; ticked tasks unchanged.
- **Reference**: design decision 5, disposition 22, "A sound plan" (a) to (e).
- **Result**: pass. Task 5.2 names its file, its one-line edit, its check expectation and its proof. Task 8.5 re-proves task 8.4's run, which the corrections invalidate, and carries line 4's case with its proof. The budget line counts the added runs (about 8 minutes). Readiness: ready.

### meaning-still-holds · decision 5
of: change › design
- **Step and product**: whether the correction stays inside the approved meaning.
- **Reference**: decision 5; `owner.authority` ("What an approval reaches").
- **Result**: pass (yes). route.mjs is outside the Files list but must change to keep decision 5 consistent, which the approval reaches; no new effect.

### incoming · review 21 line 4
of: review 21 line 4, disposition 22
- **Result**: applied: carried into task 8.5, whose execution makes the case and proves it (the line is addressed to change.execute).

### incoming · review 21 line 5
of: review 21 line 5, disposition 22
- **Result**: applied as task 5.2.

### incoming · review 21 line 6
of: review 21 line 6, disposition 22
- **Result**: overtaken for the plan: disposition 22 is its correction; the sequence text waits for follow-up `2026-12-02-item-7-boundary-owner-stop`.

## Limitations
The check cases were not run here (execution).

---

# 24 · review · review.planning / pending

entry: 24
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.planning
route: plan passed
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: the plan at 0962f51b3; disposition 22, self-check 23
purpose: bounded recheck of disposition 22's plan correction before execution
authority: owner, 2026-12-01: "Appprve"
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: plan passed: tasks 5.2 and 8.5 carry disposition 22; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 22, 23; change › tasks v3

## Coverage and rigor
coverage bounded (set by disposition entry 22): rechecked only tasks 5.2 and 8.5, the budget line and the meaning they rest on; review 8's other lines and evidence are unchanged. Rigor Focused, as before.
reviewed commit: 0962f51b3c934f6f49815e28008beb29c3edb637
baseline: 0962f51b3c934f6f49815e28008beb29c3edb637

## Isolation
Not isolated: a bounded correction round, reviewed in context by the presiding planner session (Opus 5.5 medium), as `review.isolation` gives. Check (j) is the planner checking its own plan. The presiding session executed nothing.

## Lines

### objective-sound · intent v3
of: idea › intent v3
- **Step and product**: unchanged by the correction.
- **Reference**: review 8.
- **Result**: pass.

### research-settled · research entries 21 to 25
of: research entries 21 to 25
- **Step and product**: unchanged by the correction.
- **Reference**: review 8.
- **Result**: pass.

### solution-follows · decision 5
of: change › design at b4ddb117d
- **Step and product**: task 5.2 completes decision 5 at the one printed hint; the design is unchanged.
- **Reference**: decision 5; disposition 22.
- **Result**: pass.

### done-items-reached · done item 5
of: change › tasks v3
- **Step and product**: task 5.2 keeps "plan only" from being lost through the hint, which serves done item 5; task 8.5 re-proves the whole check after the corrections.
- **Reference**: intent v3 done item 5.
- **Result**: pass, as planned proof.

### plan-faithful · tasks 5.2 and 8.5
of: change › tasks v3
- **Step and product**: 5.2 names `route.mjs` about line 230, the exact flag text, the check-actions group 7 expectation and its proof; 8.5 carries review 21 line 4's shaped case (four step lines, expectation unchanged), one `execute` run and one `--changed` run, the over-budget rule as 8.4; ticked tasks unchanged; budget line counts the added runs. Check (j): no new owner direction (disposition 22 Owner direction none); the Execution direction is unchanged.
- **Reference**: disposition 22; review 21 lines 4, 5.
- **Result**: pass.

### envelope-and-sequence · envelope and item 7
of: change › design, idea › sequence v9
- **Step and product**: `route.mjs` is outside the Files list; it must change to keep decision 5 consistent, which the approval reaches (`owner.authority`); no new effect. Item 7's scope change is recorded in disposition 22 with follow-up `2026-12-02-item-7-boundary-owner-stop`.
- **Reference**: design Effect envelope; disposition 22.
- **Result**: pass.

### execute-now-or-hold · the approval
of: change-ledger entries 1, 3
- **Step and product**: approved meaning unchanged; no "plan only"; every finding fixed inside it.
- **Reference**: origin entry 1.
- **Result**: execute now, apart.

## Limitations
Not run: the check cases (execution).

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: 4e7b48f2-974e-4d0c-a1e8-fbba394c888a
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 5.2 done: Task 5.2: the origin call printed by the `change-records-missing` refusal carries `--planning-only`, so an origin writte
task: 5.2
outcome: done

## Number
none

## Claim
Task 5.2: the origin call printed by the `change-records-missing` refusal carries `--planning-only`, so an origin written from the hint can hold the owner's "plan only" (review 21 line 5, disposition 22).

## Command or observation
`bin/lib/route.mjs` line 230: the printed call now ends `--item <item or none> --planning-only "<the owner's 'plan only' words, or none>"`. `bin/check-actions.mjs` group 7, the origin-missing case, also expects that text in the printed call. `node .openspec-kit/bin/check-all.mjs actions:7`.

## Result
passed: actions:7 ok (16.3 s), no failure. Nothing else in the refusal changed.

## Path or commit
`.openspec-kit/bin/lib/route.mjs`, `.openspec-kit/bin/check-actions.mjs`, in the staged delivery.

## Limitation
Not checked: that the case fails with the old hint (not rerun against the old text). `meaning written` still does not refuse an origin lacking the property, as disposition 22 decided.

## Verification
pass: the printed text and the group 7 expectation agree and the group passes.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: 4e7b48f2-974e-4d0c-a1e8-fbba394c888a
source: task 8.5 of tasks.md, its proof and the delivered work
purpose: record task 8.5 as done, with its verification
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: task 8.5 done: Task 8.5: task 3.1's case (a) now has a findings entry shaped like kit-breaking-defect-fixes entry 71 (review 21 line 4)
task: 8.5
outcome: done

## Number
none

## Claim
Task 8.5: task 3.1's case (a) now has a findings entry shaped like kit-breaking-defect-fixes entry 71 (review 21 line 4), and the whole check still passes after the corrections of tasks 3.1 and 5.2.

## Command or observation
`bin/check-lib/delivered-fixture.mjs`: `REVIEW` and `fx.review` take an optional `lines` body (default empty, so every other case is unchanged). `bin/check-execute.mjs` group 4: the findings entry after the passed one gets the four step lines `read-delivery`, `review-delivery`, `documents-match-plan`, `outcome-evidenced`, each "pass (not assessed: left whole to the isolated review)"; its expectation is unchanged. Then `node .openspec-kit/bin/check-all.mjs execute`, and `node .openspec-kit/bin/check-all.mjs --changed`.

## Result
passed: `execute` ok (43.4 s) with the shaped case; `--changed` ok for actions, complete, execute, framework, interface, measure, records, server, session, trace and no failure, total 299.1 s. Over budget: `records:42` took 5.4 s against 5 s, as in the earlier run; no limit raised.

## Path or commit
`.openspec-kit/bin/check-lib/delivered-fixture.mjs`, `.openspec-kit/bin/check-execute.mjs`, in the staged delivery.

## Limitation
The case's code under test reads only the route, so it passes either way; the shaped lines make it fail only if a later reader parses line text. That is the guard the plan named, and was not shown by a failing run.

## Verification
pass: both runs passed after the last edit of tasks 5.2 and 8.5.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: 4e7b48f2-974e-4d0c-a1e8-fbba394c888a
source: the staged delivery after review 21's corrections
purpose: the tests run before the commit
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: tests run before the commit, after the review 21 corrections
task: none
outcome: done

## Number
none

## Claim
The tests that cover the review 21 corrections (tasks 5.2 and 8.5) pass on the staged delivery.

## Command or observation
- `node .openspec-kit/bin/check-all.mjs actions:7` (after task 5.2)
- `node .openspec-kit/bin/check-all.mjs execute` (after the group 4 case correction)
- `node .openspec-kit/bin/check-all.mjs --changed` (after every edit)

## Result
passed: each command exited 0 with no failing group; `--changed` total 299.1 s; `records:42` took 5.4 s against 5 s, disclosed, no limit raised. The full pre-integration check is not run here; `change.complete` runs it.

## Path or commit
the staged delivery in this worktree

## Limitation
Results are of the staged, uncommitted tree.

## Verification
pass: the commands above passed on the final tree.

---

# 28 · review · review.delivery / pending

entry: 28
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.delivery
route: delivery passed
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: the delivery 60277941b against baseline 7ae692bd6; tasks 5.2 and 8.5; evidence entries 25 to 27
purpose: bounded delivery review of disposition 22's corrections before acceptance
authority: owner, 2026-12-01: "ok proceed as recommended. if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: delivery passed: the origin hint carries --planning-only, task 3.1's case has entry 71's shape; checks rerun and pass
subject: implementation
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 21, 22, 25 to 27; change › tasks v3

## Coverage and rigor
coverage bounded (set by disposition entry 22): a correction under an unchanged plan; the four changed code paths since baseline 7ae692bd6 (`route.mjs`, `check-actions.mjs`, `check-execute.mjs`, `check-lib/delivered-fixture.mjs`) and the proof that rests on them. Review 21's passing lines 1 to 3 and the earlier evidence stand where no changed surface touches them. Rigor Focused, as before: kit gate code, reversible, directly provable by the check groups.
reviewed commit: 60277941bb43acad23971dbba4975c52c6a8b2a9
baseline: 7ae692bd6cfc3c253b91f12c7a492ae00101e8c0

## Isolation
Not isolated: a correction round, reviewed in context by the presiding planner session (Opus 5.5 medium), as `review.isolation` gives. The first delivery review (entry 21) was isolated. This session did not execute the delivery: executor session 4e7b48f2 did, so the review is independent of the work.

## Lines

### read-delivery · the correction at 60277941b
of: entries 21, 22, 25 to 27
- **Step and product**: one commit since the baseline; 6 paths, 4 of them code; worktree clean; 13 of 13 tasks ticked. The approved result is decision 5 and the decision 3 proof as disposition 22 routed them.
- **Reference**: disposition 22; tasks 5.2 and 8.5.
- **Result**: pass.

### review-delivery · tasks 5.2 and 8.5
of: change › tasks v3; entries 25, 26
- **Step and product**: `route.mjs:230` prints `--item <item or none> --planning-only "<the owner's 'plan only' words, or none>"`; check-actions group 7 expects that text; nothing else in the refusal changed. `check-execute.mjs` group 4's later findings entry now carries the four step lines, each "pass (not assessed: left whole to the isolated review)", its expectation unchanged; `REVIEW`/`fx.review` take an optional `lines` argument whose default leaves every other case as it was. Both follow repository patterns; no large test added. Rerun here: `check-all.mjs actions:7` passes (16.6 s), `check-all.mjs execute` passes (43.2 s).
- **Reference**: review 21 lines 4 and 5; disposition 22; design decisions 3 and 5.
- **Result**: pass.

### documents-match-plan · no document changed
of: change › drafts v2
- **Step and product**: the correction changes no document or framework text; the printed hint is a command message, already covered above.
- **Reference**: drafts/framework-edits.md.
- **Result**: pass (not applicable beyond the hint).

### outcome-evidenced · done item 5 and the sequence
of: idea › intent v3; entries 22, 25 to 27; idea › sequence v9
- **Step and product**: done item 5 (approval points still hold) is strengthened: an origin written from the hint can now keep the owner's "plan only". Task 8.5's case guards decision 3 against a later reader that parses line text; the executor states truthfully that it was not shown failing. The `--changed` run (299.1 s, no failure) re-proves the whole after the corrections; `records:42` at 5.4 s against 5 s is disclosed, no limit raised, as task 8.4 allows. No added complexity beyond the plan. Sequence impact unchanged since disposition 22 (item 7 boundary, follow-up `2026-12-02-item-7-boundary-owner-stop`).
- **Reference**: tasks 8.4, 8.5; evidence entries 26, 27.
- **Result**: pass.

## Limitations
Not rerun here: the full `--changed` run (reused from entry 26, same tree). Follow-up `2026-12-02-item-7-boundary-owner-stop` is still an uncommitted draft and unconfirmed; it goes to the owner at the acceptance stop.

---

# 29 · acceptance · change.complete / pending

entry: 29
kind: acceptance
record: change-ledger
change: review-and-readiness-read-facts
action: change.complete
route: blocked
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: delivery review entry 28 at 60277941b; evidence entries 18, 21, 22, 25 to 27
purpose: the owner's acceptance of the delivery and approval of completion
authority: owner, 2026-12-02: "Yes to all"
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: accepted: done item 5 on evidence, done item 2 this change's share (measure pending), others not applicable; completion approved
of: entries 28, 21, 22, 25 to 27
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
1. Done 1: not applicable to this item; sequence item 2 delivered the measurement report.
2. Done 2: accepted for this change's share on evidence entry 18 (b) and review 28: three causes of redone work removed (the redone step at change.complete, the wrong review baseline, the owner stop and second disposition for a replaced proof item). Less time and cost per change is measured across changes by the measurement report and stays pending.
3. Done 3: not applicable to this item; judged across the sequence.
4. Done 4: not applicable to this item; judged across the sequence.
5. Done 5: accepted on the evidence: entry 18 (a passing refusal case per touched guard; no `Stop:` line of framework.md changed; one owner question removed on the owner's recorded yes), entries 25 to 27 and review 28 (`actions:7` and `execute` rerun by the reviewer, pass; `--changed` pass, 299.1 s). Review limitation as written: the full `--changed` run was not rerun at review 28 (reused from entry 26, same tree); `records:42` took 5.4 s against 5 s, disclosed, no limit raised.
6. Done 6: not applicable to this item.
7. Done 7: not applicable to this item.
8. Done 8: not applicable to this item.

## Delivery commit
60277941bb43acad23971dbba4975c52c6a8b2a9, passed by review entry 28.

## Approval
"Yes to all" — the owner's answer to the acceptance ask: approve completion (the archive, the one commit, integration into the default branch, publication and cleanup under the installed policy, balanced); confirm follow-up `2026-12-02-item-7-boundary-owner-stop` for idea action-framework; close executor session 4e7b48f2 now and this planner session 59826c2b once cleanup has reported. No waiver or resolution was granted.

## Realized
Not asked: sequence items 1, 5 and 8 to 11 remain.

---

# 30 · blocker · change.complete / pending

entry: 30
kind: blocker
record: change-ledger
change: review-and-readiness-read-facts
action: change.complete
route: blocked
date: 2026-12-02
session: 3f24d809-59be-45a9-92a8-be0e002d5b3d
source: change.complete ready-to-archive, link-inventory of the change folder
purpose: Stop the archive before any change: the link guard fails
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: ready-to-archive blocked: 5 design.md links point at untracked follow-up files, unresolved after the move
task: none
step: ready-to-archive
of: none
safety: no
stop: none

## What stopped
The guard "no unresolved or ambiguous link target" failed at ready-to-archive: 0 ambiguous, 5 unresolved. All five are in design.md line 7 (the "Follow-ups taken" line). They link to follow-ups/2026-12-01-{delivery-passed-without-reviewed-commit, review-baseline-from-unassessed-entry, unplaced-word-matching-sites, review-pair-not-checked, proof-fix-needs-owner}.md. Those files exist only in the primary checkout, under the git-ignored /follow-ups/ folder. They are not tracked and not in this worktree, so the link inventory reports each target missing, and after the move to the archive the links would resolve nowhere. The other guards passed or await judgment (delivery review entry 28 at 60277941b, 13 of 13 tasks); the pre-integration check was started and its result was not read.

## What was tried
`./osgk change.complete --step ready-to-archive` and `./osgk link-inventory review-and-readiness-read-facts`. Checked that the five files exist in the primary checkout and that /follow-ups/ is ignored (.gitignore). Nothing was rewritten and nothing archived.

## Best explanation
design.md links to follow-up files that live in an ignored, untracked folder. A link to an untracked file cannot be made durable by the archive's rewrite.

## What would unblock it
Proposed bounded correction, for review.dispose to decide: in design.md line 7, replace the five link destinations with the plain follow-up ids in code format, keeping the text and the decision numbers. This changes no meaning; the follow-ups are recorded by id. It is a wording-only edit of a planning artifact after approval, so it needs the owner's disposition, and a repeat of the delivery review's coverage of design.md if review.dispose requires it. Then re-enter change.complete; acceptance entry 29 stands, since nothing accepted changes.

## Remaining work
Whole completion: ready-to-archive (rerun), resolve-before-archive, archive-change, links-and-integration-check, record-completion and the archived route. Also the acceptance entry 29 in ledger.md is uncommitted in the worktree; the route commits it with this blocker.

---

# 31 · review disposition · review.dispose / pending

entry: 31
kind: review disposition
record: change-ledger
change: review-and-readiness-read-facts
action: review.dispose
route: rework
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: blocker entry 30 (change.complete ready-to-archive); design.md line 7; archived designs of fast-state-commands and owner-stops-by-turn
purpose: dispose of the link blocker so the archive can proceed
authority: the Owner direction section of this entry
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: blocker accepted: design.md's five follow-up links become GitHub links to the ideas branch, as earlier changes did; fidelity, delivery wording, fixed here
of: blocker 30
coverage: bounded
reach: delivery
round: 1

## Lines

### blocker 30 · five unresolved follow-up links in design.md
of: blocker 30
- **Source**: change.complete, step ready-to-archive, worker 3f24d809.
- **Assessment**: verified. design.md line 7 links `../../../follow-ups/<id>.md`; `/follow-ups/` is ignored and untracked, so the targets exist only on the `ideas` branch and in the primary checkout's ignored folder, and the link guard reports 5 unresolved. The archived designs of `fast-state-commands` and `owner-stops-by-turn` link follow-ups as `https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/<id>.md`, which the guard accepts and a reader can follow. Changing the five destinations to that form keeps the text, the ids and the decision numbers; no requirement, behaviour, proof or acceptance claim changes. The blocker's alternative (plain ids, no link) also works but drops navigation; the precedent form is preferred.
- **Disposition**: accepted, with the precedent link form instead of plain ids.
- **Class and reach**: fidelity; delivery (a wording fix of a change artifact, no protected meaning); change.execute here, then review.delivery in context.
- **Affected surfaces and authority**: `openspec/changes/review-and-readiness-read-facts/design.md` line 7 only. Authority: the approved meaning, origin entry 1 (`owner.authority`, "What an approval reaches"); acceptance entry 29 is unaffected and stands.
- **Sequence impact**: none.

## Owner direction
none

## Route
rework --where here: a delivery wording fix with no protected meaning, made in this session, then a bounded in-context delivery recheck and re-entry of change.complete. No live execution to stop. No other open lines on this change.

## Limitations
Not verified: that the GitHub `ideas` branch currently holds the five files (the earlier changes' links rest on the same publication).

---

# 32 · evidence · change.execute / pending

entry: 32
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: disposition entry 31, blocker 30: design.md line 7
purpose: the tests run before the commit, for the link correction
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: design.md's five follow-up links became plain ids; link inventory: 0 unresolved
task: none
outcome: done

## Number
done item 5 (records still hold: the change archives with resolvable links).

## Claim
design.md line 7 names the five follow-ups by id in code format instead of relative links into the ignored `/follow-ups/` folder, so the archive's link guard has nothing unresolved; text, ids and decision numbers are unchanged.

## Command or observation
`./osgk link-inventory review-and-readiness-read-facts`; `git ls-remote origin ideas`; `git cat-file -e ideas:follow-ups/<id>.md` for the five ids.

## Result
passed: link-inventory reports relative 2 (tasks.md → design.md and drafts, both resolve), external 0, unsupported or ambiguous 0. Deviation from disposition 31's preferred form, with reason: the GitHub links to the `ideas` branch were tried first, but `git ls-remote origin ideas` returns nothing, so the branch is unpublished and those links would 404; the blocker's alternative (plain ids), which disposition 31 accepted as workable, was applied instead. The five files exist on the local `ideas` branch. Follow-up `2026-12-02-cite-follow-ups-by-id` (unconfirmed) records the cause for idea action-framework.

## Path or commit
none

## Limitation
No code changed, so no check group was run; the pre-integration check is change.complete's.

## Verification
pass: the inventory shows no unresolved link and the diff is one line of design.md.

---

# 33 · evidence · change.execute / pending

entry: 33
kind: evidence
record: change-ledger
change: review-and-readiness-read-facts
action: change.execute
route: tasks done
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: disposition entry 31, blocker 30: design.md line 7
purpose: apply the rework line: the design's follow-up citations resolve at archive
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: design.md line 7 cites the five follow-ups by id; task 8.3's quoted Owner answers line unchanged
task: 8.3
outcome: done

## Number
done item 5 of idea action-framework (records still hold).

## Claim
Blocker 30's five unresolved links are gone: design.md line 7 now cites each follow-up by its id in code format, with its decision number, and no other line of the design changed. No task delivers design.md; this entry is filed under task 8.3, the task whose evidence (entry for 8.3) quotes design.md, and that quoted Owner answers line is untouched.

## Command or observation
`git diff -- openspec/changes/review-and-readiness-read-facts/design.md` (one line changed, line 7); `./osgk link-inventory review-and-readiness-read-facts`.

## Result
passed: unsupported or ambiguous 0, external 0, relative 2 (both resolve). See entry 32 for why plain ids replaced disposition 31's preferred GitHub form (the `ideas` branch is not on origin).

## Path or commit
none

## Limitation
The task attribution to 8.3 is nominal: the rework concerns a planning artifact, not a task's delivered code.

## Verification
pass: diff is the one line; task 8.3's proof and its quote are unaffected.

---

# 34 · review · review.delivery / pending

entry: 34
kind: review
record: change-ledger
change: review-and-readiness-read-facts
action: review.delivery
route: delivery passed
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: delivery commit f77226c39 against baseline 60277941b: design.md line 7 and entries 32-33
purpose: bounded recheck of the link correction routed by disposition 31
authority: none needed
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: delivery passed: design.md cites the five follow-ups by id; link inventory clean; no code changed
subject: proposal and design
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entries 31-33

## Coverage and rigor
Bounded, as disposition 31 set: the only paths changed since the baseline (entry 28's reviewed commit) are design.md (one line) and the ledger. Verification rigor: a link-destination rewording with no behaviour, code or meaning change, directly provable by inspection and the link inventory; nothing reversible is at stake.
reviewed commit: f77226c391eac1d85d33a2210e894ef1b51c869c
baseline: 60277941bb43acad23971dbba4975c52c6a8b2a9

## Isolation
Not isolated: a correction round is reviewed in context (review.isolation). This session executed the correction under review, so this review is not independent.

## Lines
### read-delivery · the correction since the baseline
of: entries 31-33
- **Step and product**: read-delivery; `git diff 60277941b f77226c39` touches design.md line 7 and ledger entries 31-33 only, worktree clean, at f77226c39.
- **Reference**: disposition entry 31 (blocker 30).
- **Result**: pass

### review-delivery · the correction carries out disposition 31
of: entries 31-33
- **Step and product**: review-delivery; design.md line 7 at f77226c39 names the same five follow-up ids with the same decision numbers, as code spans instead of relative links into the ignored `/follow-ups/` folder.
- **Reference**: disposition 31, which preferred GitHub links to the `ideas` branch and accepted plain ids as the alternative.
- **Result**: pass. The deviation to plain ids is justified in entry 32: `origin` has no `ideas` branch, so GitHub links would not resolve. No code, test or task changed; tasks 1.1-8.5 and their evidence stand as review 28 found. The open-items diff (design.md newer than tasks.md) is this correction and does not affect any task. Incoming item: disposition 31's rework line on blocker 30, applied.

### documents-match-plan · the design's citations
of: entries 31-33
- **Step and product**: documents-match-plan; `./osgk link-inventory` at f77226c39: relative 2 (both resolve), external 0, unsupported or ambiguous 0.
- **Reference**: change.complete's link guard (blocker 30).
- **Result**: pass

### outcome-evidenced · the done items
of: entries 31-33
- **Step and product**: outcome-evidenced; the correction changes no evidence the done items rest on (done 5 on entry for task 8.3 and review 28; done 2 for this change's share). Sequence impact none, as disposition 31 recorded.
- **Reference**: intent v3 done items; review entry 28.
- **Result**: pass

## Limitations
No check group was run: no code changed. The pre-integration check is change.complete's. Two archived designs (fast-state-commands, owner-stops-by-turn) carry GitHub links that do not resolve; that is noted as follow-up 2026-12-02-cite-follow-ups-by-id, not reopened here.

---

# 35 · acceptance · change.complete / pending

entry: 35
kind: acceptance
record: change-ledger
change: review-and-readiness-read-facts
action: change.complete
route: archived
date: 2026-12-02
session: 59826c2b-a8b5-4ccc-bda6-86c6c1200d59
source: delivery review entry 34 at f77226c39; acceptance entry 29; evidence entries 32, 33
purpose: acceptance for the corrected delivery commit; nothing accepted changed
authority: owner, 2026-12-02: "Yes to all"; then "Yes" to proceeding with the archive on that acceptance
base: 52c9012ec7e299ac73b656b6b33851dccffbc831
summary: accepted as entry 29 for delivery commit f77226c39: the link correction changed no accepted result
of: entries 34, 33, 32, 29
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
Every result stands as acceptance entry 29 records it (done item 2 accepted for this change's share, measure pending; done item 5 accepted on the evidence; done items 1, 3, 4, 6, 7 and 8 not applicable). The correction since (design.md line 7 cites five follow-ups by id; entries 32 and 33, review 34) changes no claim, behaviour, evidence or owner-visible consequence those results rest on, so none is asked again.

## Delivery commit
f77226c391eac1d85d33a2210e894ef1b51c869c, passed by review entry 34.

## Approval
"Yes to all" — the owner's acceptance in entry 29: approve completion (the archive, the one commit, integration into the default branch, publication and cleanup under the installed policy, balanced). Then "Yes" (2026-12-02) to the ask that said this acceptance stands for the corrected delivery and that the completion worker would archive and merge, which also confirmed follow-up `2026-12-02-cite-follow-ups-by-id` for idea action-framework. No waiver or resolution was granted.

## Realized
Not asked: sequence items 1, 5 and 8 to 11 remain.

---

# 36 · completion · change.complete / pending

entry: 36
kind: completion
record: change-ledger
change: review-and-readiness-read-facts
action: change.complete
route: archived
date: 2026-12-02
session: 3f24d809-59be-45a9-92a8-be0e002d5b3d
source: the step outputs of change.complete for change review-and-readiness-read-facts
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 35
base: a50f54123a5f5664964f024d83e0ab59ec58a8d7
summary: change review-and-readiness-read-facts archived at openspec/changes/archive/2026-12-02-review-and-readiness-read-facts; pre-integration check: reused from b330b9488248bcba95feaa10fb8c42ba0d9b9082, on the integrated tree b330b9488248bcba95feaa10fb8c42ba0d9b9082 (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change review-and-readiness-read-facts; branch change/review-and-readiness-read-facts; tip at entry a50f54123a5f5664964f024d83e0ab59ec58a8d7. Delivery commit accepted: f77226c391eac1d85d33a2210e894ef1b51c869c (review.delivery entry 34). Default tip read for the practice archive: c37ca22520762989a955104378023fb8f92fcba8; for the last pre-integration check: c37ca22520762989a955104378023fb8f92fcba8.

## Practice archive and corrections
Practice archive: passed at a50f54123a5f5664964f024d83e0ab59ec58a8d7 on the default c37ca22520762989a955104378023fb8f92fcba8; archive path openspec/changes/archive/2026-12-02-review-and-readiness-read-facts; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/review-and-readiness-read-facts/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-02-review-and-readiness-read-facts. The change has no spec deltas: no capability had a requirement added, modified, removed or renamed, none was retired, and the archive reported specs updated: false (the seven accepted specs were only compared). The comparison with the practice archive's saved digests passed. Links: verified from the archived location (2 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree b330b9488248bcba95feaa10fb8c42ba0d9b9082 (default declaration: pass). Integrated tree b330b9488248bcba95feaa10fb8c42ba0d9b9082 (checked tree b330b9488248bcba95feaa10fb8c42ba0d9b9082): pre-integration check: reused from b330b9488248bcba95feaa10fb8c42ba0d9b9082, on the integrated tree b330b9488248bcba95feaa10fb8c42ba0d9b9082 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at c37ca22520762989a955104378023fb8f92fcba8; mode: publishing.

## Success measures
1. Success 1: pending. Real use will show elapsed time, cost and owner steps per change trending down while review findings and rework do not rise; read from the measurement report across the changes that follow this one.
2. Success 2: pending. Real use will show the owner reporting the work as easier to follow and approve; read from the owner's reports on the next changes of the sequence.

## Recovery
Not applicable.
