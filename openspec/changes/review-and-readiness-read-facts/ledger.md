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
