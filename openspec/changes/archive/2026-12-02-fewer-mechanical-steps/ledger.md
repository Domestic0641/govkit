# Change ledger · change fewer-mechanical-steps · `openspec/changes/fewer-mechanical-steps/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: fewer-mechanical-steps
action: change.propose
route: meaning written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: idea action-framework sequence version 10, item 9; research entries 21, 22, 24, 25
purpose: propose sequence item 9 as its own change
authority: owner, 2026-12-02: "But um sure."
base: fc85f87ca4aeccc729a38238624e5c0063eee3fc
summary: change fewer-mechanical-steps for sequence item 9: fewer mechanical steps
idea: action-framework
item: 9. Fewer mechanical steps
planning-only: none

## Idea
`action-framework`, records read at `ideas` commit fc85f87ca: intent version 3, research entries 21, 22, 24 and 25, sequence version 10.

## Roadmap item
Item 9, "Fewer mechanical steps", of sequence version 10 at `ideas` commit fc85f87ca. Inherited: the intent's limits (no change to an action boundary, an owner stop or review isolation; a saving that lowers quality does not ship); the item's Out (run-once archive, link-divergence stops, acceptance question, meaning-approval stop stay); done items 2 and 5; review findings counted, not labelled (owner, 2026-12-02: "Count only is fine."). Depends on item 7 (delivered, archived 2026-12-02). Predecessor evidence: research entries 21 to 25; the 2026-12-02 measurement of item 8. Sequence review state: written at idea.propose-sequence with the owner's approval; no separate sequence review recorded.

---

# 2 · review · review.planning / pending

entry: 2
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: findings
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: the planning chain at the plan commit c94ebaf04, and the isolated reviewer's report (dispatch 1)
purpose: the first plan review of change fewer-mechanical-steps before execution
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: first plan review: in context from an inadmissible isolated report; 8 findings open
subject: intent | research | proposal and design | specs and tasks
coverage: new
rigor: Focused
result: open
of: change › tasks v1

## Coverage and rigor
Coverage new: this change has no earlier review entry or disposition. Rigor Focused: the change rewires the completion steps (a gate that archives and integrates), the first records of a change and the route output, and adds an edit-applying command, so a regression would be material; but each decision is a command behaviour that its check cases prove directly, the effect envelope is local only, every change is reversible by a later change, and the owner's meaning approval settled the alternatives (a finisher agent and a new draft format rejected). Not Deep: no owner-visible permission, publication or destructive behaviour changes, and no decision rests on uncertain evidence.
reviewed commit: c94ebaf04db56fda2656445595cfcf110dd7bdab
baseline: c94ebaf04db56fda2656445595cfcf110dd7bdab

## Isolation
Focused rigor at a first plan review: one isolated review in review.worker (review.isolation, "By rigor, once each"). reviewer-dispatch facts: dispatch reasons: the first plan review of the change, at rigor Focused; selection source: role plan-reviewer, tier default, from the change's model layer `openspec/changes/fewer-mechanical-steps/model-roles.yaml` (the owner's choice of Fable 5.2 low); selected and requested pair: claude-bridge/claude-fable-5-2 low; reported pair: pi-reviewer/claude-bridge/claude-fable-5-2 low; validation: every line names a step, and every step has a line.

The isolated result was inadmissible: "the repository moved (refs)". The only moved ref was `ideas` (934bcabcf to ef9d6a7b4), a commit by the coding-and-testing-standards planner touching none of the packet's records (follow-up 2026-12-02-review-snapshot-all-refs). As reviewer-dispatch directs, these lines are the review run in context by the presiding planner session from the isolated report at c94ebaf04, each finding re-checked against the code and records; the check is the planner checking its own plan, so this review is not independent. The reviewer had no git and ran no command; the planner re-checked (e) of solution-follows and the model layer itself.

## Lines

### objective-sound · the objective against intent version 3
of: change › tasks v1
- **Result**: pass at c94ebaf04, against intent version 3 and sequence version 10 item 9 (done items 2 and 5 observable; overlap with kit-upgrade-and-release-bundle stated; no aligned proposed idea).

### research-settled · the research the plan rests on
of: change › tasks v1
- **Result**: pass at c94ebaf04, against research entries 21, 22 and 25: the code facts the plan relies on hold (`nextLine` chains nothing, the `committed …` sites at `bin/action.mjs` 453/561/707/721, `renderCreate` printing the `openspec new change` step); the count-or-label question is closed by the owner's "Count only is fine." The 120 s command limit the research recorded is line 3.

### solution-follows · decision 1's wait inside one call against the command time limit
of: change › tasks v1
- **Step and product**: solution-follows, design decision 1, task 1.1 and draft Edits 1 and 2 at c94ebaf04.
- **Reference**: the design's decision 1; `.osgk/integration-check.yaml` (timeout 600); `bin/lib/check-background.mjs`; framework.md `ready-to-archive` ("because it can outlast a command's time limit"); research entry 22 row 7.
- **Result**: open. Claim: `--run` waiting inside one call for the pre-integration check (up to 600 s, possibly twice: at `ready-to-archive` and at `links-and-integration-check`) cannot fit an agent's 120 s command limit, and the plan neither says how the call outlives the limit nor covers a `--run` killed mid-chain. Confidence high (re-checked: the check's timeout and the background run's reason are in the code). Smallest remedy: either the worker raises its tool time limit for `--run` and task 1.1 adds killed-and-resumed cases; or `--run` waits only to a bound under the command limit and returns "check running, run `--run` again", which departs from decision 1's wording and reaches the design. Affected surface: decision 1, task 1.1, Edits 1 and 2, the item's real-use scenario.

### solution-follows · "stops at the owner's acceptance question"
of: change › tasks v1
- **Step and product**: solution-follows, proposal What Changes first bullet and design Goals and decision 1 at c94ebaf04.
- **Reference**: framework.md `owner-acceptance` (the steps run after the yes in the completion worker); `bin/action.mjs` `stepCommand` (`no-acceptance`); task 1.1 (chain ends after `record-completion`).
- **Result**: open. Claim: the chain runs only after the acceptance yes and never reaches or stops at the acceptance question; the proposal and design wording says it does. Tasks and Edit 1 are consistent with the code. Confidence high. Smallest remedy: tasks.md states the yes as `--run`'s precondition and the real-use measure as "from the yes to the drafted completion entry in one call"; the frozen proposal and design wording is for the disposition. Affected surface: the real-use comparison at completion, task 8.3.
- The proposal is unchanged since the approval commit 94dac745b; the design changed there only inside Execution direction (re-checked with git, one hunk at line 28).

### done-items-reached · the chain can pass failed and judgment guards unseen
of: change › tasks v1
- **Step and product**: done-items-reached, task 1.1 stop conditions and Proof (b), task 8.3, Edit 1 at c94ebaf04.
- **Reference**: done item 5 of intent version 3; `bin/lib/complete-steps.mjs` `readyToArchive` (returns `{ok: true}` with "N guards failed … take the blocked route", re-checked at lines 137 to 142) and `archiveStep` (checks only a passing practice result, lines 200 to 202); framework.md `change.complete` step 2 ("for your judgment").
- **Result**: open. Claim: as planned, `runAll` stops only on a not-ok result, a correction or a divergence, so it would archive past failed guard rows and "needs judgment" rows that today stop the agent between two calls; Proof (b)'s "with its blocker entry" is wrong, as the step only prints the record-header call. Confidence high. Smallest remedy: `readyToArchive` returns its rows as data; `runAll` stops after `ready-to-archive` when any row fails, and when a judgment row carries a finding (a lost scenario, an executable dependency, spec drift, an ambiguous link), the plan naming which always-present judgment rows may pass and why; group 28 cases for both; Proof (b) reworded; Edit 1 names the stop. Affected surface: task 1.1, group 28, task 8.3, Edit 1.

### plan-faithful · apply-edits' already-applied rule
of: change › drafts v1
- **Step and product**: plan-faithful, draft Edit 8 "All or nothing" and tasks 5.1 and 8.1 at c94ebaf04.
- **Reference**: the draft's own Edits 3, 4, 7, 8, 10, 12, 13 and 17(c), whose After contains the Before.
- **Result**: open. Claim: "already applied" defined as old text absent and new text present once fails for those eight pairs: after applying, the old text still occurs once inside the new, so a second run would insert again, and the proofs of 5.1 and 8.1 cannot pass. Confidence high. Smallest remedy: Edit 8 says a pair whose new text occurs exactly once is already applied, and an old text is counted only outside its own new text; group 33 adds a case for an After containing its Before, applied then run again. Affected surface: Edit 8, tasks 5.1 and 8.1.

### plan-faithful · the review pairs and the design's Self-check
of: change › tasks v1
- **Step and product**: plan-faithful (j), design Execution direction and Self-check, `model-roles.yaml`, tasks.md "Review models" at c94ebaf04.
- **Reference**: criterion (j) ("the reviewers' only on its `Review pair:` line"); `reviewer-dispatch.mjs` line 67 (the line, else the role's pair); the owner's "Just make a note for yourself to use a different reviewer for change review."
- **Result**: open. Claim: the reviewers' pairs are set by a change model layer, not a `Review pair:` line, and the design's Self-check still describes the dropped last-task switch. The layer is re-checked to resolve as intended (`model-roles --profile reviewer --key stage-1-plan-review` gives claude-bridge/claude-fable-5-2 low, `--key stage-1-change-review` gives claude-bridge/claude-opus-5-5 medium, both "from: change"), and the plan review ran on Fable low. Confidence high on the inconsistency. Smallest remedy: tasks.md adds a check before the delivery review's dispatch that the change-review key still resolves to Opus 5.5 medium; the Self-check sentence is frozen outside Execution direction, so whether it is corrected, and whether the layer stands for the line, is for the disposition. Affected surface: design Self-check, the delivery review's dispatch.

### plan-faithful · two choices beyond the design's text
of: change › tasks v1
- **Step and product**: plan-faithful (a, e, g), task 4.1, draft Edits 6, 10 and 15 to 17 at c94ebaf04.
- **Reference**: design decision 4 (`--item`, `--planning-only`) and Documentation ("No other document is affected").
- **Result**: open. Claim: the plan adds `worktree create --approval` (drafting records only with it) and edits `.openspec-kit/README.md`, neither in the design text. Both are right in substance: the origin entry's authority line needs the owner's words, and README's file table and help listing name the commands. Confidence high. Smallest remedy: tasks.md's "Files outside design.md's list" paragraph records both as change.write choices under decision 4 and the documentation decision, with those reasons. Affected surface: task 4.1, design decision 4 and Documentation.

### plan-faithful · inherited-item forms the real sequence uses
of: change › tasks v1
- **Step and product**: plan-faithful (c), task 7.1, section 43, Edit 14 at c94ebaf04.
- **Reference**: `ideas/action-framework/idea.md` (re-checked: "As in version 6, item 1. Delivered by change `governed-cutover`.", "As in version 7, item 7; it comes before item 9."); `readItems` in `bin/lib/records.mjs`.
- **Result**: open. Claim: matching only `As in version N, item M.` drops lines with trailing text or a semicolon, silently. Confidence high on the texts. Smallest remedy: task 7.1 matches `As in version N, item M` followed by `.`, `;` or the line end, ignoring trailing prose; a section 43 case with trailing text; a field value "as in version N, item M…" is left as written. Edit 14 says the same. Affected surface: task 7.1, Edit 14, task 4.1's drafted Roadmap item.

### plan-faithful · detail left to the executor
of: change › tasks v1
- **Step and product**: plan-faithful (c, k), tasks 1.1 and 6.1 at c94ebaf04.
- **Reference**: `docs/testing.md` (medium test 10 s, file 60 s); framework.md helper `measure` ("no message text and no paths").
- **Result**: open. Claim: case 28(d) has no injectable poll interval or time limit to stay within test sizes; task 6.1 names the nine classes but not the rule assigning a call to one, and keeps a command start per call without saying it is never printed. Confidence medium. Smallest remedy: task 1.1: `runAll` takes the poll interval and time limit as options and the cases use milliseconds; task 6.1: a short list of the command pattern for each class, in the order tested, and the kept command start used only for classing, never printed, `--json` included. Affected surface: tasks 1.1 and 6.1, groups 28 and 6.

### envelope-and-sequence · the effects and the item
of: change › tasks v1
- **Result**: pass at c94ebaf04, against the design's Effect envelope and sequence version 10 item 9: every task effect is local (kit code, framework.md, README.md, the change folder, a throwaway clone, a read-only sequence-status); item 7 is delivered.

## Limitations
The isolated reviewer's lines on uniqueness (idea summaries, active changes, proposed ideas) were judged from the packet; the planner's own change.propose check stands for them. The overlap with kit-upgrade-and-release-bundle in framework.md was not inspected line by line.

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: fewer-mechanical-steps
action: review.dispose
route: revise meaning
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: review entry 2 lines 3 to 10; the proposal, design, tasks and draft at 1a37834ae; the code they cite
purpose: dispose of the first plan review's findings
authority: the Owner direction section of this entry
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: 8 lines accepted or narrowed; line 3 changes decision 1, so all go to change.propose first, then change.write
of: review 2 lines 3, 4, 5, 6, 7, 8, 9, 10
coverage: bounded
reach: meaning
round: 1

## Lines

### completion wait against the command time limit
of: review 2 line 3
- **Source**: review.planning, solution-follows (the isolated report, re-checked in context).
- **Assessment**: Decision 1 has `--run` wait inside one call up to the check's declared limit (600 s in `.osgk/integration-check.yaml`) and rejects "a fixed wait shorter than the check". An agent's command is cut at 120 s, which is why the background check exists (`bin/lib/check-background.mjs`; follow-up 2026-12-01-ready-to-archive-exceeds-120s). So decision 1 as approved cannot be delivered without either raising the tool limit or reversing its rejected alternative. The owner has since said that running long tests in the change loop is itself the mistake, and recorded the completion time problem for idea coding-and-testing-standards (follow-up 2026-12-02-completion-check-too-long); the design already names test and check run time as a non-goal owned by that idea.
- **Disposition**: accepted. Concrete consequence: decision 1's real-use result ("one completion call") is not reachable as written.
- **Class and reach**: substance; meaning; change.propose asks the owner. Recommended realization to present: `--run` waits for the background check only up to a bound safely under the command limit, then returns "check still running; run `--run` again", resuming where it stopped; the check's own length is left to coding-and-testing-standards, after which `--run` becomes one call. Alternatives to present: the worker raises its tool time limit for `--run` (keeps decision 1, keeps the long check in the loop); or drop the wait from item 9 and chain only the steps around it.
- **Affected surfaces and authority**: proposal What Changes first bullet; design Goals, decision 1 and its Rejected list; tasks 1.1 and 1.2; draft Edits 1 and 2; check-complete group 28. Needs the owner's approval of the corrected meaning at change.propose.
- **Sequence impact**: the current item's result (one completion call becomes "completion with no polling by the agent, one call once the check is short"); depends on coding-and-testing-standards for the rest; the sequence itself is unchanged.

### the chain and the acceptance question
of: review 2 line 4
- **Source**: review.planning, solution-follows (the kit lists it as owner feedback; it is the reviewer's finding).
- **Assessment**: The proposal ("stopping at the owner's acceptance question") and design Goals ("reaches the acceptance question") say the chain reaches the acceptance stop; the steps run only after the yes, in the completion worker (framework.md `owner-acceptance`; `bin/action.mjs` `no-acceptance`). The tasks match the code; only the approved wording is wrong.
- **Disposition**: accepted.
- **Class and reach**: fidelity; meaning (the wording is in the frozen proposal and design); change.propose rewrites it under the existing approval, presented with line 3's question: the yes is `--run`'s precondition, and the real-use measure runs from the yes to the drafted completion entry.
- **Affected surfaces and authority**: proposal What Changes first bullet; design Goals and decision 1; tasks.md group 1 and task 8.3. Existing meaning approval (origin entry 1), re-presented with line 3.
- **Sequence impact**: none.

### the chain can pass failed and judgment guards
of: review 2 line 5
- **Source**: review.planning, done-items-reached.
- **Assessment**: Re-checked: `readyToArchive` returns ok with failed guards and only prints "take the blocked route"; `archiveStep` checks only a passing practice result. A chain stopping on not-ok results would archive past a failed guard or a judgment row with a finding, weakening the guard that done item 5 and the design's "each keeps its own checks" protect.
- **Disposition**: accepted as the reviewer's smallest remedy: `readyToArchive` returns its rows as data; `runAll` stops after `ready-to-archive` when any row fails or a judgment row carries a finding (a lost scenario, an executable dependency, spec drift, an ambiguous link), and the plan names the always-present judgment rows that may pass, with the reason; group 28 cases for both; Proof (b) reads "prints the blocker-entry call"; Edit 1 names the stop.
- **Class and reach**: fidelity (the plan departs from decision 1's "each keeps its own checks"); plan; change.write.
- **Affected surfaces and authority**: task 1.1, group 28, task 8.3, draft Edit 1. Existing approval.
- **Sequence impact**: none.

### apply-edits' already-applied rule
of: review 2 line 6
- **Source**: review.planning, plan-faithful.
- **Assessment**: Re-checked on the draft: eight After texts contain their Before text, so the drafted rule would insert twice and the second-run proofs of 5.1 and 8.1 cannot pass.
- **Disposition**: accepted: Edit 8 says a pair whose new text occurs exactly once is already applied, and an old text is counted only outside its own new text; group 33 adds an After-contains-Before case applied then run again.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: draft Edit 8, tasks 5.1 and 8.1. Existing approval.
- **Sequence impact**: none.

### the review pairs and the Self-check
of: review 2 line 7
- **Source**: review.planning, plan-faithful (j).
- **Assessment**: The change's model layer resolves as the owner chose (re-checked: plan review Fable 5.2 low, change review Opus 5.5 medium, both from the change layer), and the owner's direction was "Just make a note for yourself to use a different reviewer for change review", which a layer fulfils without editing the design mid-execution (that edit would be refused as plan-moved). The design's Self-check still describes the dropped last-task switch, and it is frozen outside Execution direction.
- **Disposition**: narrowed: the layer stands for the `Review pair:` line (the owner's models unchanged); tasks.md adds, before the delivery review's dispatch, a check that `model-roles --profile reviewer --key stage-1-change-review --target "change fewer-mechanical-steps"` prints claude-bridge/claude-opus-5-5 medium; the Self-check sentence is corrected at change.propose with lines 3 and 4.
- **Class and reach**: fidelity; meaning for the Self-check sentence (change.propose), plan for the check (change.write).
- **Affected surfaces and authority**: design Self-check; tasks.md "Review models" and group 8. Existing approval.
- **Sequence impact**: none.

### two choices beyond the design's text
of: review 2 line 8
- **Source**: review.planning, plan-faithful.
- **Assessment**: `worktree create --approval` and the README edits are needed (the origin entry's authority line needs the owner's words; README's file table and help listing name the commands) but are not in the design text.
- **Disposition**: accepted: tasks.md's "Files outside design.md's list" paragraph records both as change.write choices under decision 4 and the documentation decision, with those reasons.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: tasks.md, task 4.1. Existing approval.
- **Sequence impact**: none.

### inherited-item forms
of: review 2 line 9
- **Source**: review.planning, plan-faithful.
- **Assessment**: Re-checked in `ideas/action-framework/idea.md`: "As in version 6, item 1. Delivered by …" and "As in version 7, item 7; it comes before item 9." exist; the planned match would drop them silently.
- **Disposition**: accepted: task 7.1 matches `As in version N, item M` followed by `.`, `;` or the line end, ignoring trailing prose; a section 43 case with trailing text; a field value "as in version N, item M…" is left as written; Edit 14 says the same.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: task 7.1, Edit 14. Existing approval.
- **Sequence impact**: none.

### detail left to the executor
of: review 2 line 10
- **Source**: review.planning, plan-faithful.
- **Assessment**: Case 28(d) cannot stay inside the 10 s medium-test size without an injectable poll interval and limit; task 6.1's classing rule decides whether the comparison at completion means anything, and the measure must print no paths.
- **Disposition**: accepted: task 1.1's `runAll` takes the poll interval and limit as options, cases in milliseconds; task 6.1 lists the command pattern for each class in the order tested, and the kept command start is used only for classing, never printed, `--json` included.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: tasks 1.1 and 6.1, groups 28 and 6. Existing approval.
- **Sequence impact**: none.

## Owner direction
On line 3, in this session (2026-12-02): "I mean I think the completion we want to align with some of the research from the coding standards and coding standards, coding and testing standards. And the best practice in DAGS to ETL. And I think running really long tests within the change loop I think is a mistake. So I don't know what to do with that, but I think. There's a real problem here with the time that the completion takes. Ideally, we could complete the tests within a reasonable time frame. Please proceed with disposing the other findings. recording any follow-ups."

## Route
revise meaning, to change.propose: line 3 changes decision 1 (substance) and lines 4 and 7 correct frozen proposal and design wording, so meaning is the earliest layer. change.propose presents lines 3, 4 and 7 in one request with the recommendation in line 3, and the owner's yes covers the corrected meaning; change.write then applies lines 5, 6, 8, 9 and 10 and line 7's check, and the plan returns to review.planning in context. Coverage bounded: the corrections change one decision and the plan's detail, not the result's framing. No execution was live.

## Limitations
The kit's open-items list marks line 4 as owner feedback although it is the reviewer's finding (known defect, follow-up 2026-12-02-reviewer-lines-read-as-owner-feedback, item 5).

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.write
route: plan written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: disposition entry 3; proposal, design, tasks and draft at 63ea98347
purpose: apply the plan corrections of disposition entry 3
authority: the owner, 2026-12-02: "A- practically what does this mean for my workflow" (corrected meaning, approval commit 63ea98347)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: plan revised: bounded wait and run-again, stop on failed or judgment rows, apply-edits rule, inherited-item forms, executor detail, review-model check
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
of: change › tasks v2

## Coverage and rigor
Bounded at Focused: the corrections of disposition entry 3 change decision 1's wait and stop conditions, apply-edits' already-applied rule, sequence-status' match and two executor details; the rest of the plan is unchanged since c94ebaf04.
reviewed commit: 63ea98347 plus this route's edits

## Isolation
none: a self-check of change.write.

## Lines

### incoming · completion wait against the command time limit
of: review 2 line 3; disposition entry 3
- **Result**: applied: task 1.1 waits at most `limitMs` (100000) from the call's start, polling every `pollMs` (5000), and ends with a run-again line that the next `--run` resumes from; a killed call relies on each step's rerun safety (group 22); case 28(f); Edits 1 and 2.

### incoming · the chain can pass failed and judgment guards
of: review 2 line 5; disposition entry 3
- **Result**: applied: task 1.1 stops after `ready-to-archive` on any `fail` row and on any `needs judgment` row except the two always-present ones when the change has no delta; `--run --judged` passes judgment rows only; cases 28(b) to (d); Proof (b) now names the blocker-entry call; task 8.3 updated; Edits 1 and 17(b). `--judged` recorded as a change.write choice.

### incoming · apply-edits' already-applied rule
of: review 2 line 6; disposition entry 3
- **Result**: applied: task 5.1 and Edit 8 count a pair as applied when its new text occurs once and its old text nowhere outside it; group 33 adds the contained case.

### incoming · the review pairs and the Self-check
of: review 2 line 7; disposition entry 3
- **Result**: applied: the Self-check was corrected at change.propose (approval commit 63ea98347); tasks.md's Review models paragraph and task 8.3 record the `model-roles` check (it prints claude-bridge/claude-opus-5-5 medium, from: change, at 63ea98347), and the planner repeats it before the delivery review.

### incoming · two choices beyond the design's text
of: review 2 line 8; disposition entry 3
- **Result**: applied: tasks.md records `--approval` and the README edits (and `--judged`) as change.write choices with their reasons.

### incoming · inherited-item forms
of: review 2 line 9; disposition entry 3
- **Result**: applied: task 7.1 and Edit 14 match `As in version N, item M` followed by `.`, `;` or the line's end; section 43 adds a trailing-prose case; a field value starting so is left as written.

### incoming · detail left to the executor
of: review 2 line 10; disposition entry 3
- **Result**: applied: `pollMs` and `limitMs` injectable (task 1.1); task 6.1 lists the class order and rules, keeps 200 characters for classing only and never prints them, `--json` included; group 6 checks no command text is printed.

### review-plan-fidelity · the plan against the corrected meaning
of: change › tasks v2
- **Result**: pass at 63ea98347 plus this route's edits, against the proposal and design at the approval commit 63ea98347 (decision 1 as corrected), intent version 3's done items (2 and 5 named by task 8.3), and the draft's Befores (unchanged, each found once at 94dac745b).

### meaning-still-holds · the corrected meaning
of: change › tasks v2
- **Result**: pass: nothing found undermines the corrected design.

---

# 5 · review · review.planning / pending

entry: 5
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: plan passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: the chain at plan commit 46f4500f9; review entry 2 and disposition entry 3
purpose: recheck the plan corrections of disposition entry 3 at bounded coverage
authority: the owner, 2026-12-02: "A- practically what does this mean for my workflow" (corrected meaning, approval commit 63ea98347; no "plan only")
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: second plan review, in context: the corrections hold; execute now
subject: proposal and design | specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
acceptance-invalidated: none
of: change › tasks v2

## Coverage and rigor
Bounded (set by disposition entry 3): the corrections change decision 1's wait and stop conditions and five plan details, not the result or its framing. Focused, as the first review: completion archives and integrates, so its stop conditions carry the main risk; the rest is local and reversible. Rechecked only what the corrections touched: proposal and design at 63ea98347 against the owner's answer, tasks 1.1, 1.2, 5.1, 6.1, 7.1, 8.2, 8.3, the Review models and choices paragraphs, and draft Edits 1, 2, 8, 14 and 17(b).
reviewed commit: 46f4500f9543895cc6655e6b9289d3467f2fd1cf
baseline: 46f4500f9543895cc6655e6b9289d3467f2fd1cf

## Isolation
Not isolated: a correction round is reviewed in context (review.isolation). The planner is checking its own plan, which this session wrote at change.write, so this review is not independent. The first, isolated report (review entry 2) was inadmissible because an unrelated ref moved (follow-up 2026-12-02-review-snapshot-all-refs).

## Lines

### objective-sound · unchanged
of: change › tasks v2
- **Result**: pass at 46f4500f9, against intent version 3: not touched by the corrections; review entry 2's pass stands.

### research-settled · unchanged
of: change › tasks v2
- **Result**: pass at 46f4500f9, against research entries 21, 22, 24 and 25: the corrections rest on the same evidence plus the measured 120-second command limit; review entry 2's pass stands.

### solution-follows · the corrected decision 1
of: change › tasks v2
- **Result**: pass at 46f4500f9, against the proposal and design at the approval commit 63ea98347 and the owner's "A": the bounded wait (100 s from the call's start) fits under the 120-second limit, the run-again line removes agent polling, the chain runs after the acceptance yes, the check's length is left to coding-and-testing-standards; the Self-check describes the model layer. The design differs from 63ea98347 only by the Execution direction paragraph change.write inserted.

### done-items-reached · stops and guards under the chain
of: change › tasks v2
- **Result**: pass at 46f4500f9, against intent done items 2 and 5 and tasks 1.1 and 8.3: every `fail` row stops before the archive with its blocker-entry call (28(b)); judgment rows with a finding stop (28(c)); `--judged` never passes a fail row; task 8.3 cites each case and still names done items 2 and 5.

### plan-faithful · the corrected tasks and draft
of: change › tasks v2
- **Result**: pass at 46f4500f9, against the design and disposition entry 3: apply-edits' already-applied rule now holds for new text containing old (5.1, Edit 8, group 33); inherited-item matching takes `.`, `;` or line end (7.1, Edit 14, section 43); `pollMs`/`limitMs` injectable so group 28 stays medium; 6.1's class order is explicit and prints no command text; `--approval`, `--judged` and the README edits are recorded as change.write choices; the Review pair is set by the change's model layer, checked in task 8.3 and again before the delivery review (criterion (j): the narrowing disposition entry 3 accepted). Draft Before texts unchanged; 15 checkbox tasks; readiness trailer ready.

### envelope-and-sequence · unchanged
of: change › tasks v2
- **Result**: pass at 46f4500f9, against the design's local-only envelope and sequence item 9: no new effect; item 9's result now reads one call once the check is short, which depends on coding-and-testing-standards and leaves the sequence unchanged.

### execute-now-or-hold · execute now
of: change › tasks v2
- **Result**: pass: execute now. The owner approved the corrected meaning ("A- practically what does this mean for my workflow", 63ea98347) with no "plan only", and every finding was fixed inside that meaning.

---

# 6 · evidence · change.execute / pending

entry: 6
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 2.1 done: Routes end their output with each commit made (full id, branch) and its paths, or `commit: none`.
task: 2.1
outcome: done

## Number
2.1

## Claim
Routes end their output with each commit made (full id, branch) and its paths, or `commit: none`.

## Command or observation
check-actions (all groups) and check-complete groups 10, 12, 22, 27.

## Result
All pass; new assertions in groups 5, 26 (check-actions) and 22 (check-complete) cover the commit lines.

## Path or commit
- .openspec-kit/bin/action.mjs
- .openspec-kit/bin/check-actions.mjs
- .openspec-kit/bin/check-complete.mjs
- .openspec-kit/bin/check-limits.json
- .openspec-kit/bin/lib/check-background.mjs
- .openspec-kit/bin/lib/complete-steps.mjs
- .openspec-kit/bin/lib/route.mjs

## Verification
pass: the commit lines match Git's own output for each route kind tested.

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 1.1 done: `osgk change.complete <name> --run [--judged]` runs the completion steps in order, and `--status` reads the state.
task: 1.1
outcome: done

## Number
1.1

## Claim
`osgk change.complete <name> --run [--judged]` runs the completion steps in order, and `--status` reads the state.

## Command or observation
node check-complete.mjs --only=28 and check-interface --only=12.

## Result
Group 28 (cases a–h) and the interface check pass.

## Path or commit
none

## Verification
pass: a whole pass equals the five single steps; failing rows, judgment rows, long-running check resume and refusals behave as designed.

---

# 8 · evidence · change.execute / pending

entry: 8
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 1.2 done: `stepCommand` accepts `--run [--judged]` and `--status` under the same admission, worker check and acceptance check as `
task: 1.2
outcome: done

## Number
1.2

## Claim
`stepCommand` accepts `--run [--judged]` and `--status` under the same admission, worker check and acceptance check as `--step`; `--status` needs only admission; usage text updated.

## Command or observation
node check-complete.mjs --only=28 (case h); node check-interface.mjs --only=12 (run after the usage change, 0 problems).

## Result
Case (h): `--run` without the yes gives no-acceptance, in the planner session completion-in-worker, `--apply` with `--run` is a usage error, `--status` works with admission only and changes nothing. Interface group 12 passes.

## Path or commit
none

## Limitation
Group 28 could not be made to fit a small time: after trimming (one fixture shared by cases g and h, case d via one step, shorter background-check waits) it measures 69 s, down from 77 s, against 125 s for neighbouring group 26 and 40-105 s for groups 10, 12, 22. The cause is real OpenSpec and Git subprocesses for ten step runs in case (a) and a second archive chain in cases (c) and (f). check-all needs an entry for every group, so "complete:28" is a new entry of 75 s, not a raised limit; no existing entry changed.

## Verification
pass: the refusals and the status read behave as the plan's proof names; the group-28 time and its cause are recorded above as a limitation.

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 3.1 done: `change.execute [<name>] --status` prints plan.progress and the next unticked task under admission only.
task: 3.1
outcome: done

## Number
3.1

## Claim
`change.execute [<name>] --status` prints plan.progress and the next unticked task under admission only.

## Command or observation
node .openspec-kit/bin/check-execute.mjs 22 (new group 22).

## Result
Group 22 passes: the output names the ticked count and the next task; no file, ref or label changes; with every task ticked it prints `next: none (every task is ticked)`; the command refuses another action's use.

## Path or commit
- .openspec-kit/bin/check-execute.mjs

## Verification
pass: group 22 covers each point the task's proof names.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 4.1 done: `worktree create` makes the change folder (with `skip_specs: true` for `--spec-impact none`) once the bootstrap prefligh
task: 4.1
outcome: done

## Number
4.1

## Claim
`worktree create` makes the change folder (with `skip_specs: true` for `--spec-impact none`) once the bootstrap preflight passes, and with `--approval` drafts the change ledger's origin entry and the idea's `became` disposition; a second run reuses; without `--approval` it drafts nothing and prints the two record-header calls.

## Command or observation
node check-actions.mjs groups 7, 8, 19 and new group 32 (actions:32 limit 10 s added to check-limits.json).

## Result
Group 8 and 19 now expect the folder to be made, and the preflight refusals still make nothing. Group 32 shows both drafts parse and carry item, authority, planning-only, the idea and the Idea and Roadmap item sections, outcome became and target change alpha; a second run kept both and called `openspec new change` no more; no `--approval` drafted nothing; a failing `openspec new change` stopped with no record. Group 7 now takes its two drafts from the command and `meaning written` commits them with the became target filled.

## Path or commit
- .openspec-kit/bin/lib/change-place.mjs
- .openspec-kit/bin/worktree.mjs
- .openspec-kit/bin/openspec/changes/alpha/.openspec.yaml

## Verification
pass: groups 7, 8, 19 and 32 pass.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 5.1 done: `bin/apply-edits.mjs` (helper `apply-edits`) applies a change's drafted edits all or nothing, reports already-applied pa
task: 5.1
outcome: done

## Number
5.1

## Claim
`bin/apply-edits.mjs` (helper `apply-edits`) applies a change's drafted edits all or nothing, reports already-applied pairs, and refuses `edit-not-applied (retry-safe)` naming each failing edit.

## Command or observation
node check-actions.mjs 33 (new group, limit 5 s added); node check-interface.mjs (groups 9, 11, 12, 13 pass); `node .openspec-kit/bin/apply-edits.mjs fewer-mechanical-steps --check` on this change's own draft.

## Result
Group 33: an old text found once is replaced; found twice or missing refuses and writes no file; a second run changes nothing, including a pair whose new text contains its old; `--check` writes nothing; `(a)`/`(b)` pairs, a whole-backtick quote, a `>` empty line and a heading naming README.md are read; a section with no pair is listed. On this change's real draft `--check` reads all 19 pairs and would apply each; nothing was applied (task 8.1 does that). The command is registered in osgk.mjs and install-manifest.txt (with lib/apply-edits.mjs).

## Path or commit
- .openspec-kit/bin/osgk.mjs
- .openspec-kit/install-manifest.txt
- .openspec-kit/bin/apply-edits.mjs
- .openspec-kit/bin/lib/apply-edits.mjs

## Limitation
The helper's contract is read from framework.md when it exists; until Edit 8 is applied the command prints its usage without a contract block.

## Verification
pass: group 33 and the interface check pass.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 6.1 done: The measure keeps each tool call's tool name, first 200 characters and refusal flag, classes every call into one of nine
task: 6.1
outcome: done

## Number
6.1

## Claim
The measure keeps each tool call's tool name, first 200 characters and refusal flag, classes every call into one of nine classes in the stated order, and prints the counts per session and in total without any command text.

## Command or observation
node .openspec-kit/bin/check-measure.mjs (all groups, new group 6; limit "measure:6": 5 added).

## Result
A fixture session with one call of each class is counted one per class; a refused kit command counts as refused, not as kit command run; the plain and --json output hold no command or path text. Groups 1 to 5 still pass.

## Path or commit
- .openspec-kit/bin/check-lib/session-record.mjs
- .openspec-kit/bin/check-measure.mjs
- .openspec-kit/bin/lib/measure.mjs
- .openspec-kit/bin/lib/session-adapter.mjs

## Verification
pass: check-measure passes with 0 problems.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 6.2 of tasks.md, its proof and the delivered work
purpose: record task 6.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 6.2 done: The measure reports a change's commits by kind (records only, code only, mixed), its review entries and open lines for e
task: 6.2
outcome: done

## Number
6.2

## Claim
The measure reports a change's commits by kind (records only, code only, mixed), its review entries and open lines for each review action, and its size with the estimated cost per 100 code lines and per task.

## Command or observation
node .openspec-kit/bin/check-measure.mjs (all groups, new group 7; limit "measure:7": 5 added); the report run on this change.

## Result
On a scratch change with 7 known commits (4 records only, 2 code only, 1 mixed), two planning review entries with three open lines and one delivery entry with none, and a known diff (+5 lines in 3 files, 3 tasks, 2 decisions, 1 spec delta file), the counts match. A change with no code lines prints its cost per 100 code lines as not applicable. Groups 1 to 6 still pass.

## Path or commit
none

## Verification
pass: check-measure passes with 0 problems.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 7.1 of tasks.md, its proof and the delivered work
purpose: record task 7.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 7.1 done: `latestSequence` resolves an item whose own line starts `As in version N, item M` (followed by `.`, `;` or the end of th
task: 7.1
outcome: done

## Number
7.1

## Claim
`latestSequence` resolves an item whose own line starts `As in version N, item M` (followed by `.`, `;` or the end of the line) with item M's fields from version N, following chains, with a field written beside it winning; a missing version, item or a loop is reported unresolved and never guessed.

## Command or observation
node .openspec-kit/bin/check-records.mjs --section=43 --section=8 (new section 43, limit "records:43": 5 added). Code: `readItems` in lib/records.mjs notes the inheriting line; `latestSequence` and `itemStatus` in lib/state.mjs resolve it.

## Result
Section 43: a two-step inheritance resolves; a line with trailing prose after a semicolon resolves; a field written beside the line wins; a missing version and a missing item are unresolved (the item status notes it); a field whose value merely starts "as in version" is left as written. Section 8's replay still passes.

## Path or commit
- .openspec-kit/bin/check-records.mjs
- .openspec-kit/bin/lib/records.mjs
- .openspec-kit/bin/lib/state.mjs

## Verification
pass: sections 43 and 8 pass with 0 problems.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 7.2 of tasks.md, its proof and the delivered work
purpose: record task 7.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 7.2 done: `osgk sequence-status` on idea `action-framework` derives a status for every item of sequence version 10, with item 1 de
task: 7.2
outcome: done

## Number
7.2

## Claim
`osgk sequence-status` on idea `action-framework` derives a status for every item of sequence version 10, with item 1 delivered by change `governed-cutover`, and no inherited item left unresolved.

## Command or observation
`./osgk sequence-status --repo . --idea action-framework` from this worktree; the same read as `--json` for the notes.

## Result
Eleven items: 1 delivered (governed-cutover), 2 3 4 6 7 8 delivered, 9 underway (this change), 5 10 11 not started. No item carries an "inherited fields unresolved" note.

## Path or commit
openspec/changes/fewer-mechanical-steps/evidence/sequence-status.txt

## Verification
pass: every item shows its derived status, item 1 is delivered with governed-cutover, and no inherited item is unresolved.

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: 862e20e6-3d44-4655-b1e6-8335b8a6e04b
source: task 8.1 of tasks.md, its proof and the delivered work
purpose: record task 8.1 as partly done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.1 partly done: The drafted edits are applied, but the proof of task 8.1 is not met: `check-framework.mjs` fails, and the plan names no
task: 8.1
outcome: partly done

## Number
8.1

## Claim
The drafted edits are applied, but the proof of task 8.1 is not met: `check-framework.mjs` fails, and the plan names no step that could fix it. This blocks 8.1 and, behind it, 8.2, 8.3 and 8.4.

## Command or observation
`node .openspec-kit/bin/apply-edits.mjs fewer-mechanical-steps --check` (all 19 old texts found once), then without `--check` (19 edits applied to framework.md and README.md), then `--check` again (all 19 already applied). `./osgk agents-block check` reports the AGENTS.md block equals the renderer's. `node .openspec-kit/bin/check-framework.mjs` then fails two groups; with the two files restored to their committed text it passes both (checked, then the edited files were put back).

## Result
Two failing groups, both caused by the applied edits:
1. budget (docs/card-weight.md limits): the change.write card is 77,071 bytes over its limit of 77,000; the change.complete card 90,484 over 90,000; the reference small change, designed, 484,576 over 483,000; in full 661,301 over 660,000.
2. placement tables (`node bin/trace.mjs check`): the change.propose write-meaning rows (sentence 3 is no longer word for word; two new sentences are not listed under "New text"), and sessions.route-kinds (two new sentences, "What the route reports" and "Read them there, not with `git log` or `git show`", are in no row and not listed under "New text").

## Path or commit
- .openspec-kit/README.md
- .openspec-kit/framework.md

## Limitation
Raising the card-weight limits in docs/card-weight.md and check-framework.mjs, and editing the trace tables, are not in the approved plan; earlier changes raised such limits only inside their own plan. The edits are applied as written and are not committed.

## Verification
fail: check-framework.mjs does not pass, so the proof of 8.1 is not met.

---

# 17 · review disposition · review.dispose / pending

entry: 17
kind: review disposition
record: change-ledger
change: fewer-mechanical-steps
action: review.dispose
route: revise meaning
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: blocker: evidence entry 16 (task 8.1, partly done); tasks.md 8.1 and 8.4; drafts/framework-edits.md; .openspec-kit/docs/card-weight.md; .openspec-kit/trace/table/; the precedent disposition of change owner-stops-by-turn (its entries 29 to 32)
purpose: decide what the failed framework check on task 8.1 needs and route it
authority: the Owner direction section of this entry
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: blocker accepted: card-weight limits need the owner's choice (raise or shorten) and the trace tables need rows the plan never named; routed to change.propose, bounded
of: blocker 16
coverage: bounded
reach: meaning
round: 1

## Lines
### Blocker · evidence entry 16 (task 8.1)
of: blocker 16
- **Source**: change.execute, blocked route: after the 19 drafted edits were applied, `node .openspec-kit/bin/check-framework.mjs` fails two groups, so the proof of task 8.1 cannot pass.
- **Assessment**: Verified here at 63737079d (check-framework run once, 2 s). (1) Budget: change.write 77,071 bytes (limit 77,000), change.complete 90,484 (90,000), the reference small change designed 484,576 (483,000) and in full 661,301 (660,000). The limits are in the "## The budget" table of `.openspec-kit/docs/card-weight.md`, read by `bin/lib/budget.mjs`; every earlier raise was the owner's choice (kit-breaking-defect-fixes, execution-guards-own-workers, owner-stops-by-turn, records-written-by-commands), and no task of this plan edits that file. (2) Placement tables (`node .openspec-kit/bin/trace.mjs check`): change.propose write-meaning sentence 3 is no longer word for word and two new sentences are not listed under "New text"; sessions.route-kinds has two new sentences ("What the route reports", "Read them there, not with `git log` or `git show`") in no row. The tables are under `.openspec-kit/trace/table/`; the plan never named them, while change owner-stops-by-turn updated them inside its apply task. Two ways out of (1): raise the four limits (about change.write 78,000, change.complete 91,000, designed 485,000, in full 662,000, with the reason sentence in card-weight.md), or shorten the drafted edits by about 1.6 KB. Either changes what the owner holds (the budget, or wording the owner approved through the design's decisions), so neither is execution's to take. (2) is a plan omission: a task to add the trace rows for the edited and new sentences, within the approved meaning.
- **Disposition**: accepted. Concrete current consequence: task 8.1's proof cannot pass, and 8.2 to 8.4 and the delivery wait on it.
- **Class and reach**: substance for (1), meaning, change.propose asks the owner; recommendation to bring: raise the four limits, as every earlier change did, since the added text is what replaces the agents' manual steps. Fidelity for (2), plan, change.write adds the trace-row task once the meaning is settled.
- **Affected surfaces and authority**: design.md (effect envelope gains `.openspec-kit/docs/card-weight.md` and `.openspec-kit/trace/table/`; an Owner answers line for the budget choice); tasks.md (a task for the limit raise or shortened drafts, and a task for the trace rows, both before 8.1's proof); `.openspec-kit/docs/card-weight.md`; `.openspec-kit/trace/table/actions.md` and `rules.md`; drafts/framework-edits.md only if the owner chooses to shorten. `bin/lib/budget.mjs` stays unchanged. Authority: the owner's answer at change.propose; the trace rows rest on the existing approval (63ea98347).
- **Sequence impact**: none. Item 9's scope and order are unchanged.

## Route
revise meaning, to change.propose, coverage bounded: the objective and approved behaviour hold; only the budget choice is new, and the trace-row task follows at change.write. The executor 862e20e6 has already returned, so no live execution is stopped. Tasks 1.1 to 7.2 stay ticked and proved, except 5.2 (the real-data apply check), which is unticked with no entry and stays for execution. 8.1 to 8.4 remain. No other open lines wait.

## Limitations
Not run: the changed-files check (task 8.4), so failures outside the framework file are not yet known. Whether the edits could be shortened by 1.6 KB without losing a needed instruction was not tried.

## Execution stop

execution stopped at 63737079d (execution-stop at entry 17); stopped units: none; sessions closed: 862e20e6-3d44-4655-b1e6-8335b8a6e04b (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 18 · review · change.propose / pending

entry: 18
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.propose
route: meaning written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: disposition entry 17; design.md; card-weight.md
purpose: apply the owner's card-weight choice to the meaning
authority: owner, 2026-12-02: "A"
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: owner chose to raise the four card-weight limits; design files and state, Owner answers and Self-check updated
subject: proposal and design
coverage: bounded
rigor: Verification
result: corrected

## Coverage and rigor
Bounded, Verification: one owner choice (raise the four card-weight limits) written into the design's files and state, Owner answers and Self-check; the proposal and the rest of the design unchanged.
reviewed commit: 92007a628 plus this route's uncommitted design.md edit

## Isolation
none

## Lines
### incoming · Blocker
of: Blocker
- **Result**: applied: the owner chose option (a), "A". design.md's files and state now name `.openspec-kit/docs/card-weight.md` with the four raised limits (change.write 78,000, change.complete 91,000, reference small change designed 485,000, in full 662,000) and `.openspec-kit/trace/table/`; the Owner answers gain the line with the owner's words; the Self-check names the correction. The trace-row task is change.write's, as disposition entry 17 routes it.

---

# 19 · review · change.write / pending

entry: 19
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.write
route: plan written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: design.md at 43371e874; disposition entry 17; tasks.md; card-weight.md; trace/README.md
purpose: carry the owner's card-weight choice and the trace rows into the plan
authority: owner, 2026-12-02: "A"
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: tasks 8.5 (card-weight limits) and 8.6 (trace rows) added before 8.1's checks; rest of the plan unchanged
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected

## Coverage and rigor
Bounded, Verification: two added unticked tasks (8.5 card-weight limits, 8.6 trace rows) and 8.1's dependencies and re-entry note, carrying the design's corrected files and state (approval commit 43371e874) and disposition entry 17; no ticked task touched, no proof item removed.
reviewed commit: 43371e874 plus this route's uncommitted tasks.md edit

## Isolation
none

## Lines
### incoming · design.md newer than the tasks
of: change › design (43371e874); disposition 17
- **Step and product**: read-approved-meaning and write-plan, tasks.md.
- **Reference**: design Files and state and Owner answers ("A"); disposition entry 17 (the trace rows reach the plan).
- **Result**: applied. New task 8.5 sets the four limits in card-weight.md's budget table (change.write 78,000, change.complete 91,000, designed 485,000, in full 662,000) with one reason sentence beside the earlier raises; budget.mjs reads the table and is proved unchanged. New task 8.6 adds the change.propose write-meaning and sessions.route-kinds rows per trace/README.md "When a later item changes a sentence", sentence boundaries checked here with `trace.mjs split --now sessions.route-kinds` (2.1 and 2.2). 8.1 now depends on 8.5 and 8.6 and, because its edits were applied and committed at 63737079d, reruns only its two checks.

### review-plan-fidelity · a sound plan
of: change › tasks v3
- **Result**: pass at 43371e874, against the list "A sound plan": the new tasks carry exactly the design's two added paths; each names its proof; 8.2 to 8.4 unchanged; task 5.2 (real-data apply check) stays unticked for execution; `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design (43371e874)
- **Result**: pass at 43371e874, against the proposal and design: the limits and trace rows serve the approved wording unchanged; no new choice.

## Limitations
Group 28's new 75 s entry in check-limits.json (evidence entry 8, Limitation) is a new group's entry, not a raised one; whether that meets task 1.1's "stays medium" is left to the delivery review.

---

# 20 · review · review.planning / pending

entry: 20
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: plan passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: plan commit f0e4e89e0; design at 43371e874; entries 16–19
purpose: recheck the corrected plan before execution resumes
authority: owner, 2026-12-02: "A"
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: third plan review, in context: card-weight and trace-row tasks hold; execute now
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes

## Coverage and rigor
Bounded (set by disposition entry 17), Verification: a correction adding two unticked tasks for the owner's card-weight choice and the trace rows; the approved meaning changed only in the design's files and state; rechecked only what the correction touched (tasks 8.1, 8.5, 8.6, the design's files and state and Owner answers, the envelope). Review entry 5's results stand for everything else. In context, as review.isolation requires for a bounded correction; this is the planner checking its own plan.
reviewed commit: f0e4e89e04a397d20505db4ef28a7eb78a09fb10
baseline: f0e4e89e04a397d20505db4ef28a7eb78a09fb10

## Isolation
none: a bounded correction is reviewed in context (review.isolation). The presiding session did not execute the delivery.

## Lines
### objective-sound · the intent and its overlaps
of: idea › intent v3
- **Result**: pass at f0e4e89e0, against review entry 5: unchanged by the correction.

### research-settled · the research the plan rests on
of: research reports 21–25
- **Result**: pass at f0e4e89e0, against review entry 5: unchanged; the card-weight precedents (owner-stops-by-turn, records-written-by-commands) are read from card-weight.md itself.

### solution-follows · the design after the owner's "A"
of: change › design (43371e874)
- **Result**: pass at f0e4e89e0, against the owner's "A" (disposition entry 17): the design's files and state name card-weight.md with the four values and the trace tables; Owner answers and Self-check record it; proposal unchanged.

### done-items-reached · proof of the new tasks
of: change › tasks v3
- **Result**: pass at f0e4e89e0, against the design and trace/README.md "When a later item changes a sentence": 8.5's proof (grep count 1, budget.mjs unchanged, budget group passes) and 8.6's (`trace.mjs check` 0 problems, placement group passes) prove the two failed groups of evidence entry 16; 8.1 keeps its recorded apply-edits results and reruns its two checks; done items unchanged.

### plan-faithful · the corrected tasks
of: change › tasks v3
- **Result**: pass at f0e4e89e0, against the design and disposition 17: no ticked task edited, no proof item removed; 8.6 names the exact sections and sentences (checked with `trace.mjs split --now`); the Execution direction is unchanged (the executor pair Sonnet 5.5 medium; the delivery review from the change-layer model-roles). Group 28's new 75 s entry is a delivery question for review.delivery (review entry 19, Limitations).

### envelope-and-sequence · effects and item 9
of: change › design; idea › sequence v10
- **Result**: pass at f0e4e89e0, against the effect envelope: both new paths are local files inside the design's files and state; item 9's scope and order unchanged.

### execute-now-or-hold · execution
of: entries 17–19
- **Result**: pass: execute now. The owner approved the corrected meaning ("A", approval commit 43371e874) and every finding is fixed inside it; no "plan only" was said. Apart: a fresh executor on Sonnet 5.5 medium for tasks 5.2 and 8.1–8.6.

---

# 21 · evidence · change.execute / pending

entry: 21
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.6 of tasks.md, its proof and the delivered work
purpose: record task 8.6 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.6 done: The placement tables hold a row for every sentence the applied edits changed or added in `change.propose` and `sessions.
task: 8.6
outcome: done

## Number
none

## Claim
The placement tables hold a row for every sentence the applied edits changed or added in `change.propose` and `sessions.route-kinds`, and `framework.md` is unchanged.

## Command or observation
Took the sentence boundaries from `node .openspec-kit/bin/trace.mjs split --now change.propose sessions.route-kinds`. In `trace/table/actions.md` split `write-meaning 2–4` into rows 2 (kept), 3 (shortened, with its reason) and 4 (kept), and rewrote the two "New text" lines to the text the step now holds (the `worktree create` drafts sentence; "The calls."). In `trace/table/rules.md` added a "New text" table to `sessions.route-kinds` with the two sentences of "What the route reports.". Ran `node .openspec-kit/bin/trace.mjs check` and `node .openspec-kit/bin/check-framework.mjs`.

## Result
Passed. `trace.mjs check` prints `0 problems` (first run: 5 problems; the second sentence-split quote needed an ellipsis between the two sentences and no bold lead, and was fixed on the second and third runs). The placement-tables group of check-framework passes.

## Path or commit
- .openspec-kit/docs/card-weight.md
- .openspec-kit/trace/table/actions.md
- .openspec-kit/trace/table/rules.md

## Limitation
The task text says the `record-header` call that starts the disposition is new text; the card no longer holds that call (the helper drafts the entry), so the row lists the sentence the card holds now.

## Verification
pass: the check ran clean after the edits; `git diff` shows only the two table files changed for this task and `framework.md` untouched.

---

# 22 · evidence · change.execute / pending

entry: 22
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.5 of tasks.md, its proof and the delivered work
purpose: record task 8.5 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.5 done: The four card-weight limits the applied wording takes over are raised as the owner chose ("A", disposition entry 17), wi
task: 8.5
outcome: done

## Number
none

## Claim
The four card-weight limits the applied wording takes over are raised as the owner chose ("A", disposition entry 17), with one reason sentence, and nothing else changed.

## Command or observation
Edited the "## The budget" table of `.openspec-kit/docs/card-weight.md` (change.write 78,000; change.complete 91,000; reference small change designed 485,000 and in full 662,000) and added the sentence after the `records-written-by-commands` paragraph. `grep -c "Change \`fewer-mechanical-steps\` raised" .openspec-kit/docs/card-weight.md`; `git status --short`; `node .openspec-kit/bin/check-framework.mjs`.

## Result
Passed. The grep prints 1; `bin/lib/budget.mjs` is not in the changed paths; check-framework prints no FAIL line (its budget group is among the ok lines).

## Path or commit
none

## Verification
pass: the four table values and the one sentence read back against the task text; the three proofs ran as written.

---

# 23 · evidence · change.execute / pending

entry: 23
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.1 of tasks.md, its proof and the delivered work
purpose: record task 8.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.1 done: The draft's 19 edits stand applied to `framework.md` and `README.md`, and with 8.5 and 8.6 in place the framework check
task: 8.1
outcome: done

## Number
none

## Claim
The draft's 19 edits stand applied to `framework.md` and `README.md`, and with 8.5 and 8.6 in place the framework check and the AGENTS.md block check pass.

## Command or observation
Kept entry 16's apply-edits results (all 19 old texts found once at 63737079d, applied, then all already applied). Reran after 8.5 and 8.6: `node .openspec-kit/bin/apply-edits.mjs fewer-mechanical-steps --check` (every edit "already applied", nothing written); `node .openspec-kit/bin/check-framework.mjs` (no FAIL line); `./osgk agents-block check`.

## Result
Passed. The `--check` run reports every edit already applied; check-framework has 0 FAIL lines, including the budget and placement-tables groups that failed in entry 16; the block check reports `AGENTS.md` equals the renderer's.

## Path or commit
none

## Verification
pass: the two failed groups of entry 16 now pass; no text in `framework.md` was changed in this run.

---

# 24 · evidence · change.execute / pending

entry: 24
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as blocked
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 5.2 blocked: Task 5.2 expects `apply-edits probe --check` on item 7's archived draft, in a clone at 581e8cc53, to report 17 of 17 old
task: 5.2
outcome: blocked

## Number
none

## Claim
Task 5.2 expects `apply-edits probe --check` on item 7's archived draft, in a clone at 581e8cc53, to report 17 of 17 old texts found once and write nothing.

## Command or observation
Cloned this repository at 581e8cc53, put the draft from 08cc9d166 at `openspec/changes/probe/drafts/framework-edits.md` and ran `node <worktree>/.openspec-kit/bin/apply-edits.mjs probe --check`. Then read each pair with the helper's own `parseEdits` and `planPair`. Output kept in `evidence/apply-edits-item-7.txt`.

## Result
Blocked, with an unmet condition. The helper refuses: `edit-not-applied (retry-safe): 1 edit cannot be applied; nothing was written. - Edit 13 (c): no After follows the Before`. The 17 pairs that have a Before and an After are all read and found once. Edit 13 (c) is a removal: its Before is "removed, with nothing in its place", so it has no After, and the helper as the design and the helper's definition describe it has no removal form. The proof's "17 of 17 found once" therefore cannot hold for this real draft. The refusal is the right one for the helper as specified, so nothing was changed.
What would unblock it: a plan decision on removals. A smallest remedy, for review.dispose to weigh: a pair with a Before and no After before the next Before, heading or end means "remove this text", and the draft's Edit 8 (the helper's definition in `framework.md`) says so in one sentence; then 1.1's wording and this task's proof read "18 pairs". That touches the approved draft and 5.1's code, so it is a plan correction, not an executor fix.

## Path or commit
Support file: `evidence/apply-edits-item-7.txt` (the refusal and the 17 of 17 reading).

## Limitation
The clone was thrown away after the run; only the output is kept.

## Verification
Not verified: the task's proof is unmet; the cause goes to plan-executable.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.2 of tasks.md, its proof and the delivered work
purpose: record task 8.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.2 done: Each command, option and report line the applied text names exists in the code with that name and behaviour.
task: 8.2
outcome: done

## Number
none

## Claim
Each command, option and report line the applied text names exists in the code with that name and behaviour.

## Command or observation
Searched `bin/` for each name, ran `node .openspec-kit/bin/worktree.mjs --help` and `node .openspec-kit/bin/osgk.mjs change.execute fewer-mechanical-steps --status` (the edited kit, by path), and ran `check-complete.mjs`, `check-execute.mjs`, `check-actions.mjs` and `check-measure.mjs` whole.

## Result
Passed, after two corrections.
- `change.complete --run` and `--judged`, and `change.complete --status`: check-complete group 28 (`--run` and `--status`: the steps in one call, a failed guard row still stopping, `--judged` never passing a failed row).
- `change.execute --status`: check-execute group 22 (ticked count and next task; no file, ref or label changed).
- `worktree create`'s `--item`, `--approval` and `--planning-only`: check-actions group 32 (the folder made, two drafts that parse, a second run reuses, no `--approval` drafts nothing), group 19 (the preflight before the folder).
- `apply-edits` and its refusal `edit-not-applied (retry-safe)`: check-actions group 33 (found once is replaced; twice or missing refuses and writes nothing; `--check` writes nothing; a second run changes nothing).
- The `commit: <id> on <branch>` and `paths: …` lines: check-execute groups 7 and 20 and check-actions group 5 (a route commit per kind) read them from the route's output.
- The measure's classes: check-measure groups 6 and 7 (one call of each class, a refused kit command counted as refused, no command text printed).
Corrections made in the loop, both defects of the delivered code and not of the plan: (1) the `USAGE` string of `bin/worktree.mjs` named only `--base`, `--idea` and `--spec-impact`, so `--help` hid the three options the card now tells the agent to pass; it now lists `--item`, `--approval` and `--planning-only`. (2) check-actions groups 9 and 19 failed: the applied `worktree` contract text, which the command prints after every result, contains the phrase "openspec new change", so group 19's "no line that makes the folder" tests matched the contract; they now match the line the command prints, `made openspec/changes/<name>/ with openspec new change`, and `skip_specs` is matched as `wrote skip_specs: true into`. Group 9's stub OpenSpec lacked `new change`, which `worktree create` now runs; the stub now makes the folder. A tracked stray file, `.openspec-kit/bin/openspec/changes/alpha/.openspec.yaml`, committed at 63737079d from an earlier check run, was removed.
The failed runs: check-actions before the corrections reported FAIL for groups 9 and 19 only; after them it reports none.

## Path or commit
`.openspec-kit/bin/worktree.mjs`, `.openspec-kit/bin/check-actions.mjs`; the stray file removed.

## Limitation
The `apply-edits` real-data case (task 5.2) is blocked separately (entry 24): the real draft has a removal pair the helper does not read.

## Verification
pass: every named command and option is found in the code and shown by a passing case; the two corrections are covered by the whole check-actions run, which has no FAIL line.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.3 of tasks.md, its proof and the delivered work
purpose: record task 8.3 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.3 done: Each stop and guard this change touches still holds, each linked to a passing case; the model-roles output is as the pla
task: 8.3
outcome: done

## Number
Done items 5 and 2 of idea `action-framework`'s intent (item 5 held; item 2's time saved is measured at completion).

## Claim
Each stop and guard this change touches still holds, each linked to a passing case; the model-roles output is as the plan says; for done item 2 the manual steps removed are named.

## Command or observation
Read the passing groups of `check-complete.mjs` (entry 25's whole run), `check-execute.mjs`, `check-actions.mjs`, `check-measure.mjs` and `check-records.mjs`, and ran `./osgk model-roles --profile reviewer --key stage-1-change-review --target "change fewer-mechanical-steps"`.

## Result
Passed. Stops and guards, each with its passing case:
- the acceptance yes stays with the planner, and the worker's own check runs before `--run` (1.2): check-complete group 22 (completion in a fresh worker: the planner keeps acceptance, the worker runs the steps and the route) and group 24 (the worker entry, `--step` and start admission);
- a failed guard row still stops before the archive and prints the blocker-entry call (1.1 (b)): check-complete group 28 (b), the rerun stops at the same place, and (c) `--judged` still stops at a fail row;
- a judgment row with something to judge still stops (1.1 (c)): group 28 (c), and `--judged` goes on only after it;
- a correction that needs `--apply` still stops (1.1 (e)): group 28 (e), the chain stops and the step names the stop;
- the bootstrap preflight before `openspec new change` (4.1): check-actions group 19, wrong version and unreadable list each make no folder;
- the readiness and meaning checks of `change.propose`'s route (4.1): check-actions group 7 (the route's refusals) and group 32 (the drafts parse and carry their fields); the inherited-item reading of the sequence (group 7 of the plan, task 7.1): check-records section 43 and entry 18's `sequence-status` output;
- `tasks done` guards touched by 2.1 and 3.1 (route commits are the change's own; `--status` changes no file, ref or label): check-execute groups 20 and 22; the follow-up, dirt, unit-file and trial-merge guards: groups 16, 17, 18 and 21.
Model-roles output: `pair: claude-bridge/claude-opus-5-5 medium`, `from: change`, layers read: config, the user layer and `change/fewer-mechanical-steps:openspec/changes/fewer-mechanical-steps/model-roles.yaml`.
Done item 5 (every approval point, isolated review and record still holds): held. The owner-approval stops (acceptance, `--approval` on `worktree create`, the meaning approval), the isolated reviews (the review pairs above) and every record (entries are still written by `record-header`) are untouched by the groups above, which all pass.
Done item 2 (less time per change): the manual steps removed are the five separate `change.complete --step` calls (now one `--run`), reading the ledger and `git log` or `git show` to learn a route's commit (the `commit:` and `paths:` lines), making the change folder and composing the origin entry and the `became` disposition by hand (`worktree create` makes and drafts them), copying the draft's sentences into `framework.md` by hand (`apply-edits`), and reading the plan state to find the next task (`--status`). The time saved is measured at completion with `osgk measure`, beside `records-written-by-commands`, as the design says.

## Path or commit
none

## Limitation
The time saved for done item 2 is not measured here; it is measured at completion.

## Verification
pass: every listed case was seen passing in a whole run of its check; the model-roles output matches the plan's expected pair and layer.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: blocked
date: 2026-12-02
session: ec7d66cb-0ec6-426f-b440-19ee9a3c5224
source: task 8.4 of tasks.md, its proof and the delivered work
purpose: record task 8.4 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.4 done: After every edit of this run, the changed-files run passes with no failure, and no limit in `check-limits.json` was rais
task: 8.4
outcome: done

## Number
none

## Claim
After every edit of this run, the changed-files run passes with no failure, and no limit in `check-limits.json` was raised.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`, run after the last edit (the USAGE string, the check-actions corrections, the card-weight table and the trace rows).

## Result
Passed: exit 0, "total 339.0 s on 4 cores at load 1.32, no failures". Groups over their budget, each with its time (a time budget, not a failure, as the plan says to list them): session:21 96.2 s (budget 90 s); complete:28 82.6 s (75 s); execute 70.4 s (65 s; the note says its own 60 s limit is checked by `check-all execute` or a direct run, and check-execute alone took 44.6 s earlier); actions:7 30.5 s (30 s); actions:20 10.0 s (10 s); records:42 6.8 s (5 s); session:20 6.1 s (5 s). `git diff` shows no change to `check-limits.json` in this run. Slowest units: interface 117.3 s, session:21, complete:28, complete:22, execute.

## Path or commit
none

## Limitation
Timings are from one run on a machine at load 1.32; the over-budget groups are listed, not corrected, because the plan says to list them. Whether complete:28's 75 s entry (entry 8's limitation) meets task 1.1's "stays medium" is left to the delivery review.

## Verification
pass: the run exited 0 with no failure; the budget group of check-framework and every group of the changed set passed.

---

# 28 · review disposition · review.dispose / pending

entry: 28
kind: review disposition
record: change-ledger
change: fewer-mechanical-steps
action: review.dispose
route: correct plan
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: blocker entry 24; evidence/apply-edits-item-7.txt; design decision 5; bin/lib/apply-edits.mjs; item 7's draft at 08cc9d166
purpose: dispose of task 5.2's blocker
authority: the Owner direction section of this entry
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: blocker accepted: apply-edits must read the removal pairs existing drafts use (design decision 5); routed to change.write, bounded
of: blocker 24
coverage: bounded
reach: plan
round: 1

## Lines
### Blocker · task 5.2, apply-edits on item 7's real draft
of: blocker 24
- **Source**: change.execute, task 5.2 (executor ec7d66cb), evidence entry 24 and `evidence/apply-edits-item-7.txt`.
- **Assessment**: Verified. Item 7's archived draft (08cc9d166) Edit 13 (c) is a removal: "(c) Before, the last line of the section `## Roadmap item` (removed, with nothing in its place):" followed by the old text and no After. The helper as built (`bin/lib/apply-edits.mjs` parseEdits, line 44) and as defined in framework.md ("The layout.") reads only Before-and-After pairs, so it refuses that pair; the other 17 pairs are read and found once. Design decision 5 says the helper reads "the layout drafts already use" and rejects a new draft format because "the existing drafts parse": a removal pair is part of that layout, so the plan and the helper's drafted definition (Edit 8) fall short of the design. The approved meaning holds. Task 5.2's proof "17 of 17" was miscounted by the planner: the draft has 18 pairs. Affected: the helper's parser and planner, its check group 33, the helper's "The layout." paragraph in framework.md (already applied at 63737079d), task 5.2's proof count. Card weight: helper definitions beyond "What it is for" are not in any card, so the budget figures (render --sizes: change.write 77,071 of 78,000) are not touched; the plan's proof rechecks it.
- **Disposition**: accepted. Realization: a pair whose Before line says `removed, with nothing in its place` and has no After before the next Before or the section's end removes its old text (and the line break after it, when the old text is whole lines); its old text must occur exactly once, like any other pair, and it is never reported as already applied. Replaced proof: `it reports 17 of 17 old texts found once and writes nothing` → `it reports 18 of 18 old texts found once (Edit 13 (c) as a removal) and writes nothing`.
- **Class and reach**: fidelity; plan; change.write, then review.planning in context, then change.execute for the new task and 5.2.
- **Affected surfaces and authority**: `openspec/changes/fewer-mechanical-steps/tasks.md` (a new task in group 5 before 5.2, 5.2's proof, 8.1's re-entry for the new edit), `drafts/framework-edits.md` (a new edit to the helper's "The layout." paragraph), `.openspec-kit/bin/lib/apply-edits.mjs`, `.openspec-kit/bin/check-actions.mjs` group 33, `.openspec-kit/framework.md` (helper `apply-edits`). Authority: the approved meaning, approval commit 43371e874 (design decision 5), within its files and state.
- **Sequence impact**: none.

## Route
correct plan, to change.write: the design holds and only the plan and its drafted helper definition miss a layout the design names. Coverage bounded. The executor ec7d66cb has taken its blocked route and is idle; the route's execution stop leaves its work and evidence as they stand. No other open lines on this change.

## Execution stop

execution stopped at a53aa9ecb (execution-stop at entry 28); stopped units: none; sessions closed: ec7d66cb-0ec6-426f-b440-19ee9a3c5224 (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 29 · review · change.write / pending

entry: 29
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.write
route: plan written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: disposition entry 28; blocker entry 24; design decision 5; tasks.md; drafts/framework-edits.md; bin/lib/apply-edits.mjs
purpose: carry the removal form for apply-edits into the plan
authority: owner, 2026-12-02: "A" (approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 5.3 (removal pairs), draft Edit 18 and task 8.7 added; 5.2's proof replaced as disposition 28 names
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected

## Coverage and rigor
Bounded, Verification: one routed line (disposition entry 28) adds a removal form to the apply-edits helper the design (decision 5) already names; new unticked tasks 5.3 and 8.7, 5.2's proof replaced as the disposition names, draft Edit 18; no ticked task touched.
reviewed commit: 37257e79f plus this route's uncommitted tasks.md and drafts edits

## Isolation
none

## Lines
### incoming · Blocker · task 5.2, apply-edits on item 7's real draft
of: blocker 24; disposition 28
- **Step and product**: plan-documentation and write-plan, tasks.md and drafts/framework-edits.md.
- **Reference**: disposition entry 28's realization; design decision 5 ("the layout drafts already use"); helper `apply-edits` in framework.md.
- **Result**: applied. Draft Edit 18 adds one sentence to the helper's "The layout." (its old text found once in framework.md). Task 5.3 builds the removal form in `bin/lib/apply-edits.mjs` with three group-33 cases. Task 5.2 now depends on 5.3, and its proof is replaced as the disposition names (17 of 17 → 18 of 18). Task 8.7 applies Edit 18 and reruns check-framework, agents-block check and check-all --changed, since 8.1 and 8.4 are ticked and are not edited. Checked here: item 7's removal old text occurs once in `templates/change-ledger/origin.md` at 581e8cc53, and its Before line holds the phrase 5.3 reads.

### review-plan-fidelity · a sound plan
of: change › tasks v4; change › drafts
- **Result**: pass at 37257e79f, against "A sound plan": the new tasks carry the disposition's realization, no more; each names its proof; Edit 18 is complete; the helper's sentence lies past "What it is for", so no card's weight changes (8.7's proof rechecks the budget group); `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design (43371e874)
- **Result**: pass at 37257e79f, against design decision 5: reading the removal pairs existing drafts use is what the decision says; no new choice.

---

# 30 · review · review.planning / pending

entry: 30
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: plan passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: plan commit c56a63d24; design at 43371e874; entries 24, 28, 29
purpose: recheck the corrected plan before execution resumes
authority: owner, 2026-12-02: "A" (approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: fourth plan review, in context: removal-pair tasks hold; execute now
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes

## Coverage and rigor
Bounded (set by disposition entry 28), Verification: a fidelity correction adding a removal form to the apply-edits helper the design already names (decision 5); rechecked only what it touches (tasks 5.2, 5.3, 8.7, draft Edit 18). Review entries 5 and 20 stand for everything else. In context, as review.isolation requires for a bounded correction; this is the planner checking its own plan.
reviewed commit: c56a63d24346776455462f5ebe8716e5e4c119f7
baseline: c56a63d24346776455462f5ebe8716e5e4c119f7

## Isolation
none: a bounded correction is reviewed in context (review.isolation). The presiding session did not execute the delivery.

## Lines
### objective-sound · the intent and its overlaps
of: idea › intent v3
- **Result**: pass at c56a63d24, against review entry 20: unchanged by the correction.

### research-settled · the research the plan rests on
of: research reports 21–25
- **Result**: pass at c56a63d24, against review entry 20: unchanged.

### solution-follows · the design unchanged
of: change › design (43371e874)
- **Result**: pass at c56a63d24, against design decision 5: the proposal and design are unchanged since approval; reading removal pairs is what "the layout drafts already use" names.

### done-items-reached · proof of the new tasks
of: change › tasks v4
- **Result**: pass at c56a63d24, against disposition entry 28: 5.3's three group-33 cases prove the removal, the missing-old-text refusal and the unchanged no-After refusal; 5.2's replaced proof (18 of 18, as the disposition names) proves the real draft reads whole; 8.7 reruns the checks that ticked tasks 8.1 and 8.4 covered. Done items unchanged.

### plan-faithful · the corrected tasks and draft
of: change › tasks v4; change › drafts
- **Result**: pass at c56a63d24, against disposition entry 28: no ticked task edited; Edit 18's old text occurs once in framework.md; item 7's removal old text occurs once in its template at 581e8cc53 (checked); 5.3 is a bounded unit, 5.2 and 8.7 depend on it; the Execution direction is unchanged (executor Sonnet 5.5 medium).

### envelope-and-sequence · effects and item 9
of: change › design; idea › sequence v10
- **Result**: pass at c56a63d24, against the effect envelope: all paths already inside the design's files and state; the real-data run stays in a throwaway clone; item 9 unchanged.

### execute-now-or-hold · execution
of: entries 28–29
- **Result**: pass: execute now. The approved meaning (approval commit 43371e874) holds and the finding was fixed inside it; no "plan only". Apart: a fresh executor on Sonnet 5.5 medium for tasks 5.3, 5.2 and 8.7.

---

# 31 · evidence · change.execute / pending

entry: 31
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 3ca305b8-4c44-49c6-bc6f-42fe7455c9df
source: task 5.3 of tasks.md, its proof and the delivered work
purpose: record task 5.3 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 5.3 done: `parseEdits` reads a pair whose Before line says `removed, with nothing in its place` and has no After as a removal; `pl
task: 5.3
outcome: done

## Number
none

## Claim
`parseEdits` reads a pair whose Before line says `removed, with nothing in its place` and has no After as a removal; `planPair` deletes its old text (and the line break after a whole line), never reports it already applied, and requires the old text exactly once; a plain Before with no After still refuses.

## Command or observation
`node .openspec-kit/bin/check-actions.mjs` (whole run), group 33 with three new cases on its scratch folder.

## Result
Passed: a `(c) Before … (removed, with nothing in its place):` pair of one whole line removes that line and leaves no empty line; a removal whose old text is missing refuses `edit-not-applied` and writes nothing; a plain `Before` with no `After` refuses with `no After follows the Before`. All groups 1 to 33 ok, 0 problems. Supported within the scratch-folder conditions.

## Path or commit
.openspec-kit/bin/lib/apply-edits.mjs, .openspec-kit/bin/check-actions.mjs

## Verification
pass: the three cases of the task's proof ran in group 33 and the whole run reported 0 problems.

---

# 32 · evidence · change.execute / pending

entry: 32
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 3ca305b8-4c44-49c6-bc6f-42fe7455c9df
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 5.2 done: On item 7's real archived draft, `apply-edits --check` reads all 18 pairs, finds each old text once (Edit 13 (c) as a re
task: 5.2
outcome: done

## Number
none

## Claim
On item 7's real archived draft, `apply-edits --check` reads all 18 pairs, finds each old text once (Edit 13 (c) as a removal) and writes nothing.

## Command or observation
Throwaway clone of this repository at 581e8cc53 with item 7's archived draft at `openspec/changes/probe/drafts/framework-edits.md`; ran `node <this worktree>/.openspec-kit/bin/apply-edits.mjs probe --check` there, then `git status --short`. The clone was removed afterwards.

## Result
Passed: exit 0; 17 pairs "would apply", Edit 13 (c) "would remove", Edit 11 "no pair; left alone"; 18 of 18 old texts found once; "checked: nothing written"; the clone's only change is the untracked probe folder. Replaces the blocked run's output (entry 24). Supported within this clone and draft.

## Path or commit
openspec/changes/fewer-mechanical-steps/evidence/apply-edits-item-7.txt: the run's output and the clone's git status.

## Verification
pass: output matches the task's proof (18 of 18, removal as a removal, nothing written).

---

# 33 · evidence · change.execute / pending

entry: 33
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 3ca305b8-4c44-49c6-bc6f-42fe7455c9df
source: task 8.7 of tasks.md, its proof and the delivered work
purpose: record task 8.7 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 8.7 done: Edit 18 is applied once to framework.md and the kit's checks pass after it.
task: 8.7
outcome: done

## Number
none

## Claim
Edit 18 is applied once to framework.md and the kit's checks pass after it.

## Command or observation
`apply-edits fewer-mechanical-steps --check` (Edits 1 to 17 already applied, Edit 18 would apply); `apply-edits` (applied Edit 18 only); `check-framework.mjs`; `./osgk agents-block check`; `check-all.mjs --changed` once after the last edit.

## Result
Passed: the check run reported Edits 1 to 17 already applied and Edit 18's old text found once; the second run wrote framework.md with 1 edit; check-framework.mjs exited 0 (budget group included); agents-block check reported the block equals the renderer's; check-all --changed: 10 groups ok, no failure, 340.2 s on 4 cores at load 1.26. Groups over their time budget, listed not corrected: session:21 91.4 s (90), complete:28 82.8 s (75), execute 66.3 s (65), actions:7 30.8 s (30), actions:20 10.5 s (10), records:42 7.1 s (5), session:20 5.8 s (5).

## Path or commit
.openspec-kit/framework.md

## Verification
pass: every proof of the task held; no failure in the changed set.

---

# 34 · evidence · change.execute / pending

entry: 34
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 3ca305b8-4c44-49c6-bc6f-42fe7455c9df
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: tests that cover the change pass on the staged delivery
task: none
outcome: done

## Number
none

## Claim
The staged delivery passes the tests that cover what changed.

## Command or observation
`node .openspec-kit/bin/check-actions.mjs` (groups 1 to 33, whole run); `node .openspec-kit/bin/check-framework.mjs`; `./osgk agents-block check`; `node .openspec-kit/bin/check-all.mjs --changed` after the last edit.

## Result
Passed: check-actions 0 problems; check-framework exit 0; agents-block check equal; check-all --changed 10 groups ok, no failure (340.2 s; seven groups over budget, listed in entry 33). The full pre-integration check is not run here; change.complete runs it.

## Verification
pass: all commands above passed on the delivery as staged.

---

# 35 · review · review.delivery / pending

entry: 35
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.delivery
route: findings
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: the delivery at 1b7a22e2c against baseline 46f4500f9
purpose: the first delivery review of change fewer-mechanical-steps
authority: none
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: first delivery review: isolated, pending
subject: implementation
coverage: new
rigor: Focused
result: open
acceptance-invalidated: none

## Coverage and rigor
Coverage new: the first complete delivery of this change; no earlier delivery review exists (the bounded coverage disposition 28 set was for its plan correction). Rigor Focused: the delivery rewires the completion steps (a gate that archives and integrates), the route output, the first records of a change, and adds an edit-applying command that writes framework.md; a regression would be material, but each behaviour is a command its check cases prove directly, the effects are local and reversible, and no permission, publication or destructive behaviour changes.
reviewed commit: 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795
baseline: 46f4500f9543895cc6655e6b9289d3467f2fd1cf

## Isolation
Focused rigor at a first delivery review: one isolated review in review.worker (review.isolation), on the change-layer pair (model-roles: claude-bridge/claude-opus-5-5 medium, from: change, checked before the dispatch). The presiding session did not execute the delivery (executors 862e20e6, ec7d66cb, 3ca305b8).
dispatch reasons: the first delivery review of the change, at rigor Focused
selection source: role planner, tier default
selected and requested pair: claude-bridge/claude-opus-5-5 medium
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 medium
validation: every line names a step, and every step has a line

## Lines
### review-delivery · Checked the delivery at 1b7a22e2c against baseline 46f4500f9, against change › tasks v4 (tasks 1.1–…
of: the entry
- **Step and product**: review-delivery at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 1
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open Checked the delivery at 1b7a22e2c against baseline 46f4500f9, against change › tasks v4 (tasks 1.1–8.7), design decisions 1–7, evidence entries 6–34 and the full diff. All 18 tasks are ticked in tasks.md, and each has a done evidence entry. 5.2 and 8.1 were blocked or partly done at first (entries 16, 24) and are now done (entries 23, 32). - **Matches the plan:** `--run`/`--judged`/`--status` (`bin/lib/complete-steps.mjs` `runAll`, `completionStatus`; `bin/action.mjs` `stepCommand`, `execStatusCommand`). The commit lines a route prints (`bin/lib/route.mjs` `routeCommits`). `worktree create` making the change folder and drafting the first records (`bin/lib/change-place.mjs` `makeChangeFolder`, `draftFirstRecords`). `apply-edits` with removal pairs. The new measure classes and counts. The inherited sequence items (`lib/records.mjs`, `lib/state.mjs`). - **Not applicable:** no spec delta (`skip_specs: true`, specification impact none, so (b), (f) and (j) are respected). The pre-integration check was not run and no record of a run was checked (g). (h) and (i) don't apply: this isn't an archived change's correction. No large test was added (k). - **The material gaps are lines 4–9.**
- **Planner**: this is the reviewer's summary of the step; its open findings are the separate lines for reviewer lines 4, 5, 6 and 9.

### review-delivery · **The ~100 s bound on `--run` isn't enforced after a wait.** - **Where:** `.openspec-kit/bin/lib/co…
of: the entry
- **Step and product**: review-delivery at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 4
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **The ~100 s bound on `--run` isn't enforced after a wait.** - **Where:** `.openspec-kit/bin/lib/complete-steps.mjs` `runAll` (the end of the diff), at 1b7a22e2c. - **The claim:** task 1.1 says that once `limitMs` has passed since the call began, `runAll` "starts no further wait or step". Design decision 1 keeps the call under the 120-second limit on an agent's command. - **Evidence:** `Date.now() - t0 >= limitMs` is tested only inside the `while (checkRunning(...))` wait loop. After a wait that ends near the limit, the chain still re-runs the step and then runs the following ones. `resolve-before-archive` runs `rehearse()` again, and `archive-change` and `links-and-integration-check` follow, none of them time-bounded. One call can therefore run well past 100 s and toward the harness kill. Group 28 (f) tests the limit only inside the wait (`limitMs: 300` with a 2.5 s check), not after one. - **Confidence:** high, from reading the code; no runtime check. - **What's at stake:** the steps re-derive their state, so a killed call leaves no partial step. The cost is the bounded-call promise and a lost round. - **Smallest fix:** check the elapsed time before each step (and before re-running the waited step), ending with the existing run-again line. Add a group 28 case where the check ends just before `limitMs`.
- **Planner**: check: verified at 1b7a22e2c; `limitMs` appears only in the wait loop of `runAll` (complete-steps.mjs line 470).

### review-delivery · **apply-edits doesn't unwrap code spans when a quote has more than one line.** - **Where:** `bin/li…
of: the entry
- **Step and product**: review-delivery at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 5
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **apply-edits doesn't unwrap code spans when a quote has more than one line.** - **Where:** `bin/lib/apply-edits.mjs` `quoteAfter`, and `.openspec-kit/README.md` lines 298–299, at 1b7a22e2c. - **The claim:** the helper's contract ("The layout.") says "a quoted line that is one code span stands for the text inside it". - **Evidence:** the code unwraps only when `out.length === 1`. Draft Edit 17 (c)'s After has two quoted lines, each one code span. So the README help listing now holds `` ` worktree create, …` `` and `` ` apply-edits apply …` `` with literal backticks, unlike every neighbouring line. Group 33 tests only a one-line code span, and entries 23 and 33 report the edits as applied without noticing. - **Confidence:** high (read in the worktree's README). - **Smallest fix:** unwrap each line of a quote that is wholly one code span. Add a two-line case to group 33. Fix README lines 298–299.
- **Planner**: check: verified; README lines 298–299 hold the literal backticks.

### review-delivery · **One commit the completion route makes isn't reported.** - **Where:** `.openspec-kit/bin/lib/compl…
of: the entry
- **Step and product**: review-delivery at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 6
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **One commit the completion route makes isn't reported.** - **Where:** `.openspec-kit/bin/lib/complete-route.mjs` line 146, at 1b7a22e2c. - **The claim:** design decision 2 and `sessions.route-kinds` "What the route reports" say every route's output ends with each commit it made. - **Evidence:** on the re-run path, the acceptance entry's record commit is made with a direct `git commit`, not through `commit()` or `commitChange()`. It never reaches `routeCommits.noted`, so it's missing from the `commit:`/`paths:` lines that would otherwise let the agent skip `git log`. Task 2.1 named only `ideasStep` and the `commitChange` site. - **Confidence:** high (code reading). It's material only on the grant-not-asked recovery path. - **Smallest fix:** wrap that commit's id in `routeCommits.noted(wt, at, \`change/${name}\`)`.
- **Planner**: check: verified; complete-route.mjs line 146 commits with `git(wt, ['commit', …])` directly.

### review-delivery · **Three low-severity problems.** - (a) **Wrong flags are accepted on `change.execute`.** `bin/actio…
of: the entry
- **Step and product**: review-delivery at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 9
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **Three low-severity problems.** - (a) **Wrong flags are accepted on `change.execute`.** `bin/action.mjs` `mainNow` sends any `--step`, `--run` or `--status` on `change.execute` to `execStatusCommand`. So `osgk change.execute <name> --run` silently prints the task state instead of refusing a flag that belongs to `change.complete`. Smallest fix: route only `--status` there, and refuse `--run`/`--step` as before. - (b) **Group 28 (e) doesn't test the plan's case.** The plan's proof is "a correction listed without --apply stops the chain". The case stops at an earlier failed row after `ready-to-archive`. The chain's own stop at `resolve-before-archive` (the `r.stop` branch in `runAll`) is never exercised, yet evidence entry 26 cites 28 (e) for it. Smallest fix: add a case that reaches `resolve-before-archive` with a correction, or correct the evidence's wording. - (c) **Group 28's new time budget is below what it measures.** The new `check-limits.json` entry `"complete:28": 75` is below the group's own measured 82.6 s and 82.8 s in both changed-files runs (entries 27 and 33), so every run reports it over budget. That's not a failure: the timeout is 150 s. Smallest fix: set the new entry from the measured figure (allowed for a new group), or trim the group. - **Confidence:** high for each; low materiality.
- **Planner**: check: (a) and (c) verified from the diff and entries 27 and 33; (b) taken from the reviewer's reading of group 28.

### documents-match-plan · Checked `framework.md` (draft Edits 1–14 and 18), `.openspec-kit/README.md` (Edits 15–17), `docs/ca…
of: the entry
- **Step and product**: documents-match-plan at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 2
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open Checked `framework.md` (draft Edits 1–14 and 18), `.openspec-kit/README.md` (Edits 15–17), `docs/card-weight.md` (task 8.5) and `trace/table/actions.md` and `rules.md` (task 8.6), against change › drafts, tasks 8.1 and 8.5–8.7 and the design's Documentation decision. - **Matches the drafts:** the canonical text of the helpers `apply-edits`, `worktree`, `measure` and `sequence-status`, the cards of `change.propose`, `change.execute` and `change.complete`, and `sessions.route-kinds`. The four card-weight limits and their reason sentence are as task 8.5 says. - **Gaps:** a README divergence (line 5) and two inaccurate or stale surfaces the plan didn't cover (lines 7 and 8).
- **Planner**: this is the reviewer's summary of the step; its open findings are the separate lines for reviewer lines 5, 7 and 8.

### documents-match-plan · **The `change.propose` card still tells the agent to create the change folder.** - **Where:** `.ope…
of: the entry
- **Step and product**: documents-match-plan at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 7
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **The `change.propose` card still tells the agent to create the change folder.** - **Where:** `.openspec-kit/framework.md` line 604, `change.propose` step `write-meaning`, at 1b7a22e2c. - **The claim:** the card says "**then create the change folder** under the approved name inside that worktree". Under decision 4, `worktree create` now runs `openspec new change` itself. - **Evidence:** the drafts don't touch this sentence, and nothing in the plan's documentation treatment covers it. An agent following the card can run `openspec new change` again and get a refusal or waste a call. This is an omission the delivery exposed and the plan didn't cover. - **Confidence:** high. - **Smallest fix:** reword it to say the folder is made by `worktree create` (The calls), and keep "write the proposal and the design whole…". Add the matching placement row in `trace/table/actions.md`.
- **Planner**: check: verified; framework.md line 604 still reads "then create the change folder".

### documents-match-plan · **Two trace or contract sentences say more than the code does.** - **Where:** `.openspec-kit/trace/…
of: the entry
- **Step and product**: documents-match-plan at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795; the reviewer's line 8
- **Reference**: the review step's references (the review packet's review steps)
- **Result**: open **Two trace or contract sentences say more than the code does.** - **Where:** `.openspec-kit/trace/table/actions.md` (the new "The calls." row) and `framework.md` `sessions.route-kinds` "What the route reports", at 1b7a22e2c. - **Evidence:** - The row's Why says "the command checks the readiness and the meaning, so the agent runs no separate step for them". `worktree create` (`bin/worktree.mjs`, `lib/change-place.mjs`) doesn't check either; the `meaning written` route does. - The rule says the route "ends its output with" the commit lines. For the plan-passed and hold routes, `route()` deliberately keeps the "Relay the acceptance preview…" line last (`bin/action.mjs`; check-actions group 26). - **Confidence:** high. - **Smallest fix:** drop the readiness and meaning clause from the Why. Say the commit lines come last except for a relay instruction, or move them after it.
- **Planner**: check: the actions.md row and the route-kinds sentence read as the reviewer quotes.

### outcome-evidenced · Checked against idea › intent v3 (done items 2 and 5, the ones item 9 names), sequence v10 item 9,…
of: the entry
- **Result**: pass at 1b7a22e2cf543c05d8a6fb904a4a50bac56ef795, against Checked against idea › intent v3 (done items 2 and 5, the ones item 9 names), sequence v10 item 9, evidence entries 26, 27 and 32–34, and the design. - **Done item 5** (approval points, isolated reviews and records hold): supported within the tested conditions. Entry 26 names a passing case for eac…

## Limitations
**What I couldn't do.** I had no shell in this session. - I couldn't run `./osgk rule roadmap.relationship` (I read its text in `framework.md` instead) or the CLI's task state. Task completion is read from `tasks.md` and the ledger, not from `plan.progress`. - I didn't run the check groups, so their passes rest on evidence entries 6–34. - I didn't read the full test bodies of check-measure groups 6–7, check-records section 43 or check-execute group 22 beyond the diff hunks. - I didn't verify the measure classes on real session records. - I didn't run `osgk follow-up done` for the four follow-ups the change took in: they're already marked done in follow-ups/ at the origin entry, and settling them is the reviewing session's job.

---

# 36 · review disposition · review.dispose / pending

entry: 36
kind: review disposition
record: change-ledger
change: fewer-mechanical-steps
action: review.dispose
route: correct plan
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: review 35 (first delivery review, isolated) lines 1–8; the plan, design and evidence entries 6–34
purpose: dispose of the first delivery review's open lines
authority: the Owner direction section of this entry
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: 6 lines accepted (fidelity): new draft edits and tasks; 2 summary lines rejected; routed to change.write, bounded
of: review 35 lines 1, 2, 3, 4, 5, 6, 7, 8
coverage: bounded
reach: plan
round: 2

## Lines
### The review-delivery summary
of: review 35 line 1
- **Source**: review.delivery step review-delivery, isolated reviewer (Opus 5.5 medium); the reviewer's line 1.
- **Assessment**: the step's summary: what was checked, what matches the plan, what does not apply. It names no gap of its own and points to its findings, which are lines 2 to 5 of entry 35.
- **Disposition**: rejected as a line: it has no claim of its own. Its gaps are disposed under lines 2 to 5.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### The ~100 s bound on --run after a wait
of: review 35 line 2
- **Source**: review.delivery step review-delivery; the reviewer's line 4.
- **Assessment**: verified at 1b7a22e2c: in `runAll` (`.openspec-kit/bin/lib/complete-steps.mjs` line 470) the elapsed time is tested only inside the `while (checkRunning(…))` wait loop. Task 1.1 says that once `limitMs` has passed `runAll` "starts no further wait or step", and design decision 1 keeps each call under the 120 s command limit. After a wait that ends just before `limitMs`, the chain re-runs the step and continues through `resolve-before-archive`, `archive-change` and `links-and-integration-check`, so a call can exceed the bound. Group 28 (f) proves the limit only inside a wait. The steps re-derive their state, so no partial state results; the cost is the bounded-call promise of decision 1. The delivered code differs from task 1.1.
- **Disposition**: accepted: test the elapsed time before each step, including the re-run of the waited step, and end with the existing run-again line; add a group 28 case where the check ends just before `limitMs` and the chain starts no further step.
- **Class and reach**: fidelity; plan (task 1.1 is ticked, so the fix needs a new task with its proof); change.write.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/complete-steps.mjs` `runAll`; `.openspec-kit/bin/check-complete.mjs` group 28. Authority: the meaning approval at 43371e874 and its envelope; no meaning changes.
- **Sequence impact**: none.

### apply-edits and code spans in a quote of several lines
of: review 35 line 3
- **Source**: review.delivery step review-delivery; the reviewer's line 5.
- **Assessment**: verified: `.openspec-kit/README.md` lines 298–299 hold literal backticks around the `worktree` and `apply-edits` help lines. The helper's contract in framework.md ("The layout.") says a quoted line that is one code span stands for the text inside it; `quoteAfter` in `bin/lib/apply-edits.mjs` unwraps only a one-line quote. The delivered helper differs from its approved contract, and one delivered document is wrong.
- **Disposition**: accepted: unwrap each quoted line that is wholly one code span; add a two-line case to group 33; correct README lines 298–299 to match their neighbours.
- **Class and reach**: fidelity; plan (tasks 5.1 and 8.1 are ticked); change.write.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/apply-edits.mjs` `quoteAfter`; `.openspec-kit/bin/check-actions.mjs` or whichever file holds group 33; `.openspec-kit/README.md` lines 298–299. Authority: the meaning approval at 43371e874.
- **Sequence impact**: none.

### An unreported completion commit
of: review 35 line 4
- **Source**: review.delivery step review-delivery; the reviewer's line 6.
- **Assessment**: verified: `.openspec-kit/bin/lib/complete-route.mjs` line 146 commits the acceptance entry with a direct `git commit`, so `routeCommits` never sees it and the route's output omits it. Design decision 2 and `sessions.route-kinds` say the output names each commit the route made. Only the grant-not-asked recovery path is affected.
- **Disposition**: accepted: note that commit through `routeCommits.noted(wt, at, …)`, and prove it with the existing re-run case or one added to the group that covers the re-run path.
- **Class and reach**: fidelity; plan (task 2.1 is ticked); change.write.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/complete-route.mjs`; the check group that covers the grant-not-asked re-run. Authority: the meaning approval at 43371e874.
- **Sequence impact**: none.

### Three low-severity problems
of: review 35 line 5
- **Source**: review.delivery step review-delivery; the reviewer's line 9.
- **Assessment**: (a) verified from the diff: `mainNow` in `bin/action.mjs` sends any `--step`, `--run` or `--status` on `change.execute` to `execStatusCommand`, so a `change.complete` flag is silently accepted; task 1.2 adds `--status` only. (b) taken from the reviewer's reading: group 28 (e) stops at an earlier failed row, so the plan's proof "a correction listed without --apply stops the chain" (the `r.stop` branch) is not exercised, though evidence entry 26 cites it; the proof named by the plan is therefore not yet shown. (c) verified from evidence entries 27 and 33: the new budget entry `"complete:28": 75` is below the group's measured 82.6 s and 82.8 s, so every run reports it over budget. The entry is new on this branch, and docs/testing.md allows a new group's entry to be set without the owner (only raising an existing budget needs the owner's yes).
- **Disposition**: accepted: (a) route only `--status` on `change.execute` to `execStatusCommand` and refuse `--run` and `--step` as before; (b) add a group 28 case that reaches `resolve-before-archive` with a correction listed and shows the chain stop there; (c) after the new cases of lines 2 and 5 (b), set the new group's entry from its measured time, under its 150 s timeout, or trim the group; raise no existing budget.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: `.openspec-kit/bin/action.mjs` `mainNow`; `.openspec-kit/bin/check-complete.mjs` group 28; `.openspec-kit/bin/check-limits.json` entry `complete:28` only. Authority: the meaning approval at 43371e874.
- **Sequence impact**: none.

### The documents-match-plan summary
of: review 35 line 6
- **Source**: review.delivery step documents-match-plan; the reviewer's line 2.
- **Assessment**: the step's summary; its gaps are lines 3, 7 and 8 of entry 35.
- **Disposition**: rejected as a line: it has no claim of its own. Its gaps are disposed under lines 3, 7 and 8.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### The change.propose card still creates the change folder
of: review 35 line 7
- **Source**: review.delivery step documents-match-plan; the reviewer's line 7.
- **Assessment**: verified: framework.md line 604, `change.propose` step `write-meaning`, still says "then create the change folder under the approved name inside that worktree". Under design decision 4, `worktree create` now makes the folder. The drafts never touched this sentence, so the card contradicts the delivered behaviour and can send an agent to run `openspec new change` a second time. The design's Documentation decision covers the cards this change alters, so correcting the sentence is within the approved meaning; the wording is planning's to draft (`docs.one-owner`).
- **Disposition**: accepted: a new draft edit that says the folder is made by `worktree create` and keeps "write the proposal and the design whole…", with the matching row in `.openspec-kit/trace/table/actions.md`, applied by a new task with the framework checks.
- **Class and reach**: fidelity; plan (a new draft edit and task); change.write.
- **Affected surfaces and authority**: `openspec/changes/fewer-mechanical-steps/drafts/framework-edits.md`; `.openspec-kit/framework.md` `change.propose` `write-meaning`; `.openspec-kit/trace/table/actions.md`; the card-weight measure of `change.propose`. Authority: the meaning approval at 43371e874.
- **Sequence impact**: none.

### Two sentences say more than the code
of: review 35 line 8
- **Source**: review.delivery step documents-match-plan; the reviewer's line 8.
- **Assessment**: checked: the new "The calls." row in `.openspec-kit/trace/table/actions.md` says the command checks the readiness and the meaning, but `worktree create` checks neither (the `meaning written` route does). `sessions.route-kinds` "What the route reports" says the route ends its output with the commit lines, but for the plan-passed and hold routes `route()` keeps the relay line last, as check-actions group 26 requires. Both texts are inaccurate about current behaviour (`docs.quality`).
- **Disposition**: accepted: drop the readiness-and-meaning clause from the row's Why; draft a route-kinds edit saying the commit lines come last except for a relay instruction (keeping the tested relay order), applied by a new task.
- **Class and reach**: fidelity; plan (a new draft edit and task); change.write.
- **Affected surfaces and authority**: `.openspec-kit/trace/table/actions.md`; the draft file; `.openspec-kit/framework.md` `sessions.route-kinds`; the static rule text measure. Authority: the meaning approval at 43371e874.
- **Sequence impact**: none.

## Route
correct plan → change.write. Every accepted line (2, 3, 4, 5, 7 and 8 of review 35) changes delivered work under ticked tasks, and lines 7 and 8 need new draft wording, so the earliest layer is the plan: change.write adds draft edits for lines 7 and 8 and new tasks for all six, each with its proof. Coverage bounded: the corrections restore the approved design and contract and replace nothing. No live execution: executor 3ca305b8 returned at 1b7a22e2c. After the plan passes its in-context review, execution makes the fixes and review.delivery reviews them in context. No other open lines of this change wait.

## Limitations
Line 5 (b) is taken from the reviewer's reading of group 28; the planner did not read the case body. The reviewer's limitations (no shell, check passes resting on evidence entries 6–34) stand for the delivery review; the full pre-integration check remains for change.complete.

## Execution stop

execution stopped at 6303640f5 (execution-stop at entry 36); stopped units: none; sessions closed: 3ca305b8-4c44-49c6-bc6f-42fe7455c9df (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 37 · review · change.write / pending

entry: 37
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.write
route: plan written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: disposition entry 36; review entry 35; tasks.md; drafts/framework-edits.md; the code the lines name
purpose: carry the first delivery review's accepted corrections into the plan
authority: owner, 2026-12-02: "A" (approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: group 9 (tasks 9.1–9.7) and draft Edits 19 and 20 added for disposition 36; no ticked task touched
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected

## Coverage and rigor
Bounded, Verification: six lines routed by disposition entry 36 (fidelity, plan) restore the approved design and contract after the first delivery review; new unticked group 9 (tasks 9.1–9.7) and draft Edits 19 and 20; no ticked task touched, no meaning changed.
reviewed commit: 333321be8 plus this route's uncommitted tasks.md and drafts edits

## Isolation
none

## Lines
### incoming · Blocker · task 5.2, apply-edits on item 7's real draft
of: blocker 24; disposition 28
- **Step and product**: the open-items list, which still shows disposition 28's line.
- **Reference**: change.write review entry 29.
- **Result**: overtaken: applied already in entry 29 (task 5.3, Edit 18, task 8.7), all three since ticked with evidence entries 31–33.

### incoming · The ~100 s bound on --run after a wait
of: review 35 line 2; disposition 36
- **Step and product**: write-plan, tasks.md.
- **Reference**: disposition 36; task 1.1; design decision 1.
- **Result**: applied as task 9.1: the elapsed-time test before each step, the waited step's re-run included, with a group 28 case where the check ends after the limit.

### incoming · apply-edits and code spans in a quote of several lines
of: review 35 line 3; disposition 36
- **Step and product**: write-plan, tasks.md.
- **Reference**: disposition 36; helper `apply-edits`, "The layout.".
- **Result**: applied as task 9.3: each wholly code-span line unwrapped, README lines 298–299 corrected, a two-line case in group 33, and Edit 17 (c) then reported already applied (in 9.7's check run).

### incoming · An unreported completion commit
of: review 35 line 4; disposition 36
- **Step and product**: write-plan, tasks.md.
- **Reference**: disposition 36; design decision 2.
- **Result**: applied as task 9.4, proved on the grant-not-asked recovery case.

### incoming · Three low-severity problems
of: review 35 line 5; disposition 36
- **Step and product**: write-plan, tasks.md.
- **Reference**: disposition 36; tasks 1.1, 1.2, 3.1; docs/testing.md "Limits only go down".
- **Result**: applied: (a) task 9.5; (b) task 9.2, with the fallback the disposition allows (a corrected evidence claim) if no fixture reaches the step; (c) in task 9.7, the new entry `complete:28` set from 75 to 90, no other entry raised.

### incoming · The change.propose card still creates the change folder
of: review 35 line 7; disposition 36
- **Step and product**: plan-documentation, drafts/framework-edits.md Edit 19; tasks 9.6 and 9.7.
- **Reference**: disposition 36; design decision 4; framework.md line 604.
- **Result**: applied: Edit 19 replaces "**then create the change folder** under the approved name inside that worktree and write the proposal and the design whole" with "**then write the proposal and the design whole** in the change folder that `worktree create` made"; its old text occurs once. 9.6 adjusts the trace row, 9.7 applies it.

### incoming · Two sentences say more than the code
of: review 35 line 8; disposition 36
- **Step and product**: plan-documentation, Edit 20; task 9.6.
- **Reference**: disposition 36; `bin/action.mjs` route() (about line 515: the relay line is kept after the commit lines); trace/table/actions.md "The calls." row.
- **Result**: applied: Edit 20 adds "only a line asking you to relay the acceptance preview comes after them" to `sessions.route-kinds` (old text found once); 9.6 drops the readiness-and-meaning clause from the row's Why.

### review-plan-fidelity · a sound plan
of: change › tasks v5; change › drafts
- **Result**: pass at 333321be8, against "A sound plan": group 9 carries disposition 36's realizations, no more; each task names its proof and its dependencies; Edits 19 and 20 are complete. Checked by applying both edits to framework.md temporarily and restoring it: `render.mjs --sizes` keeps every card within its limit (change.propose 61,346/64,000; static rule text 38,011/40,000; designed 484,551/485,000; in full 661,276/662,000). `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design (43371e874)
- **Result**: pass at 333321be8, against design decisions 1, 2, 4 and 5 and the Documentation decision: each correction restores what they already say; no new choice.

---

# 38 · review · review.planning / pending

entry: 38
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: plan passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: the chain at the plan commit 1119131b0; disposition 36; entry 37
purpose: the fifth plan review, in context, of the delivery-review corrections
authority: owner, 2026-12-02: "A" (approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: fifth plan review, in context: delivery-review correction tasks hold; execute now
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none

## Coverage and rigor
Bounded (set by disposition entry 36), Verification: the correction adds group 9 (tasks 9.1–9.7) and draft Edits 19 and 20, each restoring what design decisions 1, 2, 4 and 5 already say; no ticked task, proposal or design changed. Rechecked only what the correction touches: the new tasks, the two edits, their card weight, and the execution direction.
reviewed commit: 1119131b0c4e9df898a63bb9605a5a597408ff09
baseline: 1119131b0c4e9df898a63bb9605a5a597408ff09

## Isolation
None: a bounded plan correction is reviewed in context by the presiding planner session (review.isolation), so this is the planner checking its own plan. The presiding session executed none of the delivery.

## Lines
### objective-sound · the intent
of: idea › intent v3
- **Result**: pass at 1119131b0, against entry 30: the correction leaves the intent and its done items unchanged.

### research-settled · the research
of: research report 25
- **Result**: pass at 1119131b0, against entry 30: no decision of the correction rests on new research.

### solution-follows · the proposal and design
of: change › proposal and design (43371e874)
- **Result**: pass at 1119131b0, against the approval commit: proposal and design unchanged since approval (the run block); the corrections are fidelity to decisions 1, 2, 4 and 5.

### done-items-reached · done items and proof
of: change › tasks v5
- **Result**: pass at 1119131b0, against idea › intent v3 done items 2 and 5: unchanged mapping (8.3); each new task names a check case or command result as its proof (9.1, 9.2, 9.4, 9.5 a group case; 9.3 a group 33 case and the apply-edits check; 9.6 trace check; 9.7 the apply-edits runs, check-framework, agents-block check and check-all --changed); 9.2 has a stated fallback that corrects the evidence claim instead of weakening it.

### plan-faithful · group 9 and Edits 19–20
of: change › tasks v5; change › drafts
- **Result**: pass at 1119131b0, against disposition 36's realizations: each accepted line maps to one task; Edits 19 and 20 old texts occur once in framework.md; with both applied, render --sizes keeps every limit (entry 37); the `complete:28` entry is new to this change, so setting it to 90 needs no owner (docs/testing.md), no other entry is raised; Execution direction unchanged (Executor pair Sonnet 5.5 medium).

### envelope-and-sequence · effects and item 9
of: change › design; idea › sequence v10 item 9
- **Result**: pass at 1119131b0, against the design's Files and state and local envelope: every new task edits files already in it (complete-steps.mjs, complete-route.mjs, apply-edits.mjs, action.mjs, check files, check-limits.json, README.md, framework.md, trace tables); item 9's result, scope and dependencies unchanged.

### execute-now-or-hold · execute now
of: entry 1 (origin); approval commit 43371e874
- **Result**: pass at 1119131b0: execute now, under the owner's meaning approval at 43371e874 (no "plan only"); every finding fixed inside that meaning.

---

# 39 · evidence · change.execute / pending

entry: 39
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.1 of tasks.md, its proof and the delivered work
purpose: record task 9.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.1 done: `runAll` checks the limit before each step it starts, so a check that ends after the limit but before the next poll no l
task: 9.1
outcome: done

## Number
none

## Claim
`runAll` checks the limit before each step it starts, so a check that ends after the limit but before the next poll no longer lets the re-run of the waited step (or any later step) start past the bound.

## Command or observation
`bin/lib/complete-steps.mjs` `runAll`: before each `runStep`, `Date.now() - t0 >= limitMs` returns the run-again line (`check still running …` when a check runs, otherwise `run ./osgk change.complete <name> --run again; it resumes at <step>`). `node .openspec-kit/bin/check-complete.mjs --only=28` with the new case (f2): a check that ends after `limitMs` and before the next poll.

## Result
Passed: group 28 passes with case (f2), which asserts the call returns `run ./osgk change.complete r-bgwait --run again; it resumes at ready-to-archive`, `archive-change` has not run (`archiveState(…).archived` false), and the next `--run` prints `all five steps ran` and archives. The case measures one `ready-to-archive` step first and sets the check, the poll and the limit from it, so the limit passes during the wait whatever the machine's speed. Without the limit test before the step, the re-run of `ready-to-archive` started past the limit (seen while building the case: `ready-to-archive: done` printed after the wait). Group 28 took 88.9 to 99.7 s alone and 115 s inside the parallel `check-all --changed`; the case adds about 12 s.

## Path or commit
- .openspec-kit/bin/lib/complete-route.mjs

## Limitation
The new case's timing margins are 1 s on a measured step time; a heavily loaded machine whose step time varies by more than that between the measurement and the run could make it fail without a defect.

## Verification
pass: the case fails when the new test is absent (the re-run started) and passes with it; no other case of group 28 changed.

---

# 40 · evidence · change.execute / pending

entry: 40
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.2 of tasks.md, its proof and the delivered work
purpose: record task 9.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.2 done: No fixture of group 28 can reach `resolve-before-archive` through `--run` with a correction listed and every guard row p
task: 9.2
outcome: done

## Number
none

## Claim
No fixture of group 28 can reach `resolve-before-archive` through `--run` with a correction listed and every guard row passing, so the chain's `r.stop` branch for a listed correction is not shown by any case; the claim in evidence entry 26 that group 28 (e) shows "the chain stops and the step names the stop" is corrected here.

## Command or observation
Probe in group 28: a change whose default adds `notes.md` with a trailing space (the default-update correction of group 20), run through `--run --judged`. Also read group 28 (e), the blank-lines correction, and `resolveBeforeArchive` / `runAll` in `bin/lib/complete-steps.mjs`. The probe case was removed after it ran.

## Result
Contradicted for entry 26's wording, and no case can be added: both corrections the step lists come with a failed row at `ready-to-archive`. The default update needs `merge-conflict`, which fails "the merged-tree specs equal the default's own specs with the delta" and "pre-integration gate is …" (probe output: `stopped after ready-to-archive: 2 guard rows failed`); the blank-lines correction fails the whitespace row (case (e)). So `runAll` stops at the guard-row branch before `resolve-before-archive` runs, and the `r.stop` branch (which prints the `--step resolve-before-archive --apply` line) is unreached through the chain when a correction is listed. What each case shows, exactly: group 28 (e) shows the chain stopping after `ready-to-archive` on the failed rows with nothing archived and the step itself, run alone, naming the stop (`a correction is listed and needs --apply`); group 20 shows the step's own listing and `--apply`. The `r.stop` branch is kept as a guard for a rehearsal that lists a correction without a failed row; no case reaches it and none is claimed. Entry 26's bullet for "a correction that needs `--apply` still stops (1.1 (e))" should read: the chain stops after `ready-to-archive` on the failed rows (group 28 (e)) and the step names the stop when run alone (group 28 (e), group 20), not that the chain stops at `resolve-before-archive`.

## Path or commit
none

## Limitation
The `r.stop` branch of `runAll` has no case of its own; it was not made reachable because that would need a change to the guard rows, which the plan does not name.

## Verification
pass: group 28 passes with the probe removed (the whole of `check-complete.mjs` group 28 ran in task 9.1's evidence and in the changed-files run); the correction names the case that does show the chain's stop on the failed rows.

---

# 41 · evidence · change.execute / pending

entry: 41
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.4 of tasks.md, its proof and the delivered work
purpose: record task 9.4 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.4 done: The record commit of an acceptance entry drafted after the completion commit is reported in the route's commit lines.
task: 9.4
outcome: done

## Number
none

## Claim
The record commit of an acceptance entry drafted after the completion commit is reported in the route's commit lines.

## Command or observation
`bin/lib/complete-route.mjs`: after the record commit, `routeCommits.noted(wt, at, \`change/${name}\`)` (import added from `./route.mjs`). `node .openspec-kit/bin/check-complete.mjs --only=26`: the grant-not-asked recovery case now expects a `commit: <id> on change/d12-not-asked` line whose commit message names `acceptance entry <n>, drafted after the completion commit`.

## Result
Passed: group 26 passes (52.9 s) with the new expectation, which needs at least one reported commit to be the record commit.

## Path or commit
none

## Verification
pass: the case reads the commit lines of the route's output and the commit's own message, so it fails when the commit is not reported.

---

# 42 · evidence · change.execute / pending

entry: 42
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.3 of tasks.md, its proof and the delivered work
purpose: record task 9.3 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.3 done: `apply-edits` unwraps each quoted line that is wholly one code span, in a quote of any length, and the README help lines
task: 9.3
outcome: done

## Number
none

## Claim
`apply-edits` unwraps each quoted line that is wholly one code span, in a quote of any length, and the README help lines 298 and 299 no longer carry the backticks that wrapped them.

## Command or observation
`bin/lib/apply-edits.mjs` `quoteAfter`: each `>` line that is one code span is unwrapped, instead of only a one-line quote. Removed the backticks around the `worktree` and `apply-edits` lines of the help listing in `.openspec-kit/README.md`. `node .openspec-kit/bin/check-actions.mjs 33` with a new case (two-line Before and After, each line one code span). `node .openspec-kit/bin/apply-edits.mjs fewer-mechanical-steps --check`.

## Result
Passed: group 33 passes with the new case (`  tool a  ` and `  tool b  ` replaced without backticks). `apply-edits --check` reports Edit 17 (a), (b) and (c) already applied in `.openspec-kit/README.md`. Correction of method found here: with Edit 18 applied, Edit 8's inserted text no longer matched, so `--check` offered to apply Edit 8 again and refused Edit 18 as occurring twice; `planPair` now also accepts a pair's new text as the later edits of the same file rewrite it (`pair.later`), and group 33 has a case in which a later edit rewrites an earlier edit's insert (second run: both already applied, nothing written). After it `--check` reports Edits 1 to 18 already applied and Edits 19 and 20 as to apply.

## Path or commit
none

## Limitation
The `already applied` rule now also covers a pair rewritten by a later edit; the helper's definition in `framework.md` (Edit 8) still describes the simpler rule, and the draft is part of the passed plan so it is not edited here.

## Verification
pass: group 33 passes; the README lines match their neighbours; `--check` output as the task's proof states, with the one extra correction recorded above.

---

# 43 · evidence · change.execute / pending

entry: 43
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.5 of tasks.md, its proof and the delivered work
purpose: record task 9.5 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.5 done: `change.execute` takes only `--status` to its status command; `--run` and `--step` on it are refused as before.
task: 9.5
outcome: done

## Number
none

## Claim
`change.execute` takes only `--status` to its status command; `--run` and `--step` on it are refused as before.

## Command or observation
`bin/action.mjs` `mainNow`: `--run` is a step flag only for `change.complete`, and `execStatusCommand` is called for `change.execute` only when the flag found is `--status`. `node .openspec-kit/bin/check-execute.mjs 22` with a new case: `change.execute alpha --run` and `--step` each through `main`.

## Result
Passed: group 22 passes; `--run` is refused `unknown option "--run"` and `--step` goes to `stepCommand`'s refusal as before, and neither prints `plan.progress` or any task state. This entry was written with `record-header` because three `--done` calls run at once overwrote each other's entries; its tick was kept.

## Path or commit
none

## Verification
pass: before the second edit the case failed for `--step` (it printed the task state), so it tests the routing; it passes now.

---

# 44 · evidence · change.execute / pending

entry: 44
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.6 of tasks.md, its proof and the delivered work
purpose: record task 9.6 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.6 done: The trace tables describe the sentences Edits 19 and 20 changed, and the "The calls." row no longer says the command che
task: 9.6
outcome: done

## Number
none

## Claim
The trace tables describe the sentences Edits 19 and 20 changed, and the "The calls." row no longer says the command checks the readiness and the meaning.

## Command or observation
`.openspec-kit/trace/table/actions.md`: removed the clause "and the command checks the readiness and the meaning, so the agent runs no separate step for them" from the Why of the "**The calls.**" row, and added a `write-meaning` row for "**then write the proposal and the design whole** in the change folder that `worktree create` made, exactly as approved:" (source change `fewer-mechanical-steps`, decision 4, disposition entry 36). `.openspec-kit/trace/table/rules.md`, section `sessions.route-kinds`: the "What the route reports" row quotes the sentence with "only a line asking you to relay the acceptance preview comes after them", and its Why says so. `node .openspec-kit/bin/trace.mjs check`, `node .openspec-kit/bin/check-framework.mjs`, `./osgk agents-block check`.

## Result
Passed: `trace.mjs check` prints `0 problems` after Edits 19 and 20 are applied (before the row for Edit 20 it named two problems on `sessions.route-kinds` 2.1 and 2.2, which the row corrected); `check-framework.mjs` exits 0; `agents-block check` reports the block equal to the renderer's.

## Path or commit
none

## Verification
pass: the trace check named the two sentences before the rows were corrected and passes after; the rows quote the applied framework text.

---

# 45 · evidence · change.execute / pending

entry: 45
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: task 9.7 of tasks.md, its proof and the delivered work
purpose: record task 9.7 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 9.7 done: Edits 19 and 20 are applied once to framework.md; the earlier edits stay applied; the kit's checks pass; only `complete:
task: 9.7
outcome: done

## Number
none

## Claim
Edits 19 and 20 are applied once to framework.md; the earlier edits stay applied; the kit's checks pass; only `complete:28` changes in `check-limits.json`.

## Command or observation
`apply-edits fewer-mechanical-steps --check` (after 9.1 to 9.5): Edits 1 to 18 already applied, Edits 19 and 20 would apply; `apply-edits` (applied Edits 19 and 20 only); after 9.6 `check-framework.mjs` and `./osgk agents-block check`; `check-limits.json` `complete:28` 75 to 90; `node .openspec-kit/bin/check-all.mjs --changed` once after the last edit.

## Result
Passed: the first run reported Edits 1 to 18 already applied (Edit 17 (c) included) and the old texts of Edits 19 and 20 found once, after the `already applied` correction recorded in entry 42; the second wrote framework.md with 2 edits; `check-framework.mjs` exit 0 (budget group included); `agents-block check` equal; `git diff 1b7a22e2c -- .openspec-kit/bin/check-limits.json` changes only `complete:28`; `check-all.mjs --changed`: 10 groups ok, no failure, 344.4 s on 4 cores at load 0.36. Groups over their time budget, listed and not raised: complete:28 115.1 s (90; alone 89 to 100 s), session:21 90.0 s (90), actions:7 31.9 s (30), complete:25 20.1 s (20), records:42 6.9 s (5), session:20 5.5 s (5). Complete:28 is over the 90 s set here because the changed-files run executes four groups at once; alone it measured 88.9 s, 98.1 s and 99.7 s.

## Path or commit
none

## Limitation
Group 28 alone is at or above its new limit of 90 s on this host (one run 88.9 s, two above), so a direct run of it can fail the time budget; the plan's own figure (82.8 s plus two cases) did not hold, since the 9.2 case could not be built and the 9.1 case alone added about 12 s over entry 33's 82.8 s. The limit is not raised again, as the task says.

## Verification
pass: every proof of the task held except that group 28's time is above the 90 s the task sets, recorded above; no check failed.

---

# 46 · evidence · change.execute / pending

entry: 46
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 03480576-ae39-4f3e-8f14-58cebe2ee55e
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: tests that cover the change pass on the staged delivery
task: none
outcome: done

## Number
none

## Claim
The staged delivery of group 9 passes the tests that cover what changed.

## Command or observation
`node .openspec-kit/bin/check-complete.mjs --only=26` and `--only=28`; `node .openspec-kit/bin/check-actions.mjs 33`; `node .openspec-kit/bin/check-execute.mjs 22`; `node .openspec-kit/bin/trace.mjs check`; `node .openspec-kit/bin/check-framework.mjs`; `./osgk agents-block check`; `node .openspec-kit/bin/check-all.mjs --changed` after the last edit.

## Result
Passed: group 26 and group 28 of check-complete, group 33 of check-actions and group 22 of check-execute pass; trace check 0 problems; check-framework exit 0; agents-block check equal; check-all --changed 10 groups ok, no failure (344.4 s; groups over budget listed in entry 45, complete:28 115.1 s against 90 s). The full pre-integration check is not run here; change.complete runs it.

## Verification
pass: all commands above passed on the delivery as staged.

---

# 47 · review · review.delivery / pending

entry: 47
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.delivery
route: findings
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: the delivery at 6444df601 against b48a1723a; entries 36–46
purpose: the delivery review, in context, of the second correction round
authority: owner, 2026-12-02: "A" (approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: delivery review, in context: group 9 holds; 2 open (group 28 budget, apply-edits helper text)
subject: implementation
coverage: bounded
rigor: Verification
result: open
execution-approved: yes
acceptance-invalidated: none

## Coverage and rigor
Bounded (set by disposition entry 36), Verification: a correction round of the delivery reviewed at entry 35. Scope: the changed surfaces from b48a1723a to the delivery commit 6444df601 (complete-steps.mjs, complete-route.mjs, apply-edits.mjs, action.mjs, the group 22, 26, 28 and 33 cases, check-limits.json, README.md lines 298–299, framework.md Edits 19 and 20, the two trace tables) and evidence entries 39–46. Earlier proof is not repeated: no other surface changed and no assumption of it moved.
reviewed commit: 6444df6014be4ae386277f5f182d3543349a1f61
baseline: 46f4500f9543895cc6655e6b9289d3467f2fd1cf

## Isolation
None: a correction round is reviewed in context by the presiding planner session (review.isolation, "By rigor, once each"). The presiding session executed none of this delivery; executor 03480576 did.

## Lines
### read-delivery · the correction round
of: entries 36–46
- **Result**: pass at 6444df601, against disposition 36 and tasks 9.1–9.7: 26 of 26 ticked, worktree clean, records only since the delivery commit; proposal and design unchanged since approval.

### review-delivery · tasks 9.1–9.7 against the design
of: change › tasks v5; entries 39–46
- **Step and product**: review-delivery; the diff b48a1723a..6444df601 and evidence entries 39–46.
- **Reference**: tasks 9.1–9.7 and their proofs; design decisions 1, 2 and 5; docs/testing.md "Limits only go down"; entry 35 line 5 (c).
- **Result**: open. Claim: the group 28 time budget is still below what the group takes, the same defect entry 35 line 5 (c) raised. Evidence: entry 45 records `complete:28` at 115.1 s in `check-all --changed` and 89 to 100 s alone, against the 90 the plan set; the new (f2) case adds about 12 s because it runs one `ready-to-archive` step only to time it and then a second fixture that waits past the limit. Confidence: high (measured, two runs). Smallest remedy: either make the (f2) case cheaper (one fixture, a fixed short limit) or set the new group's entry to its measured time, a new entry that needs no owner. Affected surface: `check-complete.mjs` group 28, `check-limits.json`. The rest passes: 9.1 tests the limit before each `runStep` and returns the same run-again lines; 9.3 unwraps each one-span line; 9.4 notes the commit and the recovery case reads it from the commit lines; 9.5 sends only `--status` to `execStatusCommand` and the group 22 case shows `--run` and `--step` refused without task state; 9.2 took its stated fallback, and entry 40 corrects entry 26's claim truthfully.

### documents-match-plan · the helper text against apply-edits
of: change › drafts (Edit 8); entry 42
- **Step and product**: documents-match-plan; framework.md helper `apply-edits` "All or nothing." (line 4571) and `bin/lib/apply-edits.mjs` `planPair` and `applyEdits` at 6444df601.
- **Reference**: docs.quality ("accurate to current behaviour"); decision 5 and the drafted Edit 8.
- **Result**: open. Claim: the code now reports a pair as already applied also when its new text, as later edits of the same file in the same draft rewrite it, occurs exactly once (`pair.later`); the helper's sentence still says only "A pair whose new text occurs exactly once in its file …", so an agent reading the definition cannot predict that output. Evidence: entry 42's Result and Limitation; the diff of `planPair`. The code change is necessary complexity, not overbuild: without it the helper could not re-check this change's own draft once Edit 18 rewrote Edit 8's insert, and group 33 has a case for it. Confidence: high. Smallest remedy: a drafted edit of the "All or nothing." sentence naming the rewritten form, applied by `apply-edits`, with its trace row. Affected surface: framework.md helper `apply-edits`, the drafts, `trace/table`. Edits 19 and 20 and the README lines match the plan; trace check 0 problems (entry 44).

### outcome-evidenced · done items after the correction
of: idea › intent v3 done items 2 and 5; entries 39–46
- **Result**: pass at 6444df601, against the intent's done items 2 and 5: no changed surface alters the evidence entry 34 listed; the chain's stop on a listed correction has no case of its own (entry 40), and a failed guard row stops before that step in every reachable fixture, so done item 5 still holds within tested conditions; the sequence is unchanged by this round.

## Limitations
No test was rerun here (test-run budget); the results are the executor's recorded runs in entries 39–46, read against the diff.

---

# 48 · review disposition · review.dispose / pending

entry: 48
kind: review disposition
record: change-ledger
change: fewer-mechanical-steps
action: review.dispose
route: correct plan
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: review 47 lines 2 and 3; entries 42 and 45; the diff b48a1723a..6444df601
purpose: dispose the two findings of the in-context delivery review at the round-limit stop
authority: the Owner direction section of this entry
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: 2 lines accepted (fidelity) on the owner's A: fake-clock (f2) case, no budget raise; Edit 21 for the apply-edits text; routed to change.write
of: review 47 lines 2, 3
coverage: bounded
reach: plan
round: 1

## Lines
### Group 28 over its time budget
of: review 47 line 2
- **Source**: review.delivery `review-delivery` (entry 47), in context.
- **Assessment**: verified against entry 45: `complete:28` measured 89–100 s alone and 115.1 s in `check-all --changed`, against the 90 the plan set. The (f2) case of task 9.1 causes it: it runs a whole `ready-to-archive` step only to time it, then builds a second fixture that waits past a limit derived from that time. The claim it proves (the limit is tested before each step, the re-run of a waited step included) can be proved with no real waiting by giving `runAll` an injectable clock. The response changes `runAll`'s options, the (f2) case and nothing else; design decision 1's behaviour is unchanged.
- **Disposition**: accepted, as the owner chose (option A). `` Replaced proof: `the (f2) case with a timed step and a second fixture` → `an (f2) case with an injected clock that passes the limit during the wait, in the same fixture` ``; it proves the same claim. `complete:28` is not raised above 90.
- **Class and reach**: fidelity; plan; change.write. Realization: `runAll` takes `now` (default `Date.now`) beside `pollMs` and `limitMs` and uses it for every limit test; the (f2) case is replaced by one that injects a clock passing the limit while the check runs, shows the run-again line with nothing archived, then a second `--run` that completes; no new fixture repository is built for it; group 28 runs within 90 s alone.
- **Affected surfaces and authority**: `bin/lib/complete-steps.mjs` `runAll`; `bin/check-complete.mjs` group 28; `check-limits.json` unchanged. Approval 43371e874 (decision 1) and the owner's "A" below.
- **Sequence impact**: none.

### apply-edits help text narrower than the code
of: review 47 line 3
- **Source**: review.delivery `documents-match-plan` (entry 47), in context.
- **Assessment**: verified against the diff of `planPair`/`applyEdits` and framework.md line 4571: the code also reports a pair as already applied when its new text, as later edits of the same file in the draft rewrite it, occurs exactly once; the sentence "**All or nothing.** A pair whose new text occurs exactly once in its file, and whose old text occurs nowhere outside that new text, is reported as already applied" does not say so. The code change was needed (entry 42) and has a group 33 case; only the definition lags.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: a drafted Edit 21 of that sentence so it names the rewritten form, applied with `apply-edits`, with its trace row as the trace README asks, and card sizes kept within their limits.
- **Affected surfaces and authority**: the draft `drafts/framework-edits.md`; framework.md helper `apply-edits` "All or nothing."; `trace/table/` row for it. Approval 43371e874 (decision 5, Documentation decision).
- **Sequence impact**: none.

## Owner direction
Owner, 2026-12-02, at the round-limit stop: "A, and yes to the follow up's" — option A: one more round that replaces the slow (f2) test with a fake-clock case without raising the budget, and corrects the apply-edits help text.

## Route
correct plan → change.write: both lines change tasks and the draft, inside the approved meaning. Coverage bounded; review.planning and then review.delivery recheck them in context. No execution is live (executor 03480576 returned at 6444df601). No other open lines on this change.

## Execution stop

execution stopped at 7992046c8 (execution-stop at entry 48); stopped units: none; sessions closed: 03480576-ae39-4f3e-8f14-58cebe2ee55e (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 49 · review · change.write / pending

entry: 49
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: change.write
route: plan written
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: disposition 48; tasks; drafts
purpose: plan the second delivery-review corrections
authority: owner, 2026-12-02: "A, and yes to the follow up's" (disposition 48; approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: group 10 (tasks 10.1–10.2) and draft Edit 21 added for disposition 48; no ticked task touched
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none

## Coverage and rigor
Bounded (disposition entry 48), Verification: two fidelity lines, each a new task in group 10; draft Edit 21 added; no ticked task, proposal or design meaning changed (the start wrote the owner's direction into the Execution direction). reviewed commit: 5db1503e6

## Isolation
none (a self-check of change.write).

## Lines
### plan-documentation · Edit 21
of: change › drafts
- **Result**: pass at 5db1503e6, against disposition 48 line 2: Edit 21's old text occurs once in framework.md; a temporary apply reports Edits 1–20 already applied and Edit 21 applied, and render --sizes shows every card within its limit (change.write 77,071 of 78,000); framework.md restored. The helper text has no row in `trace/table/` (it holds actions, rules, topics and facts only), so the realization's "trace row as the trace README asks" needs none; task 10.2 says so.

### write-plan · group 10
of: change › tasks v6
- **Result**: pass at 5db1503e6, against disposition 48: 10.1 carries line 1's realization (`now` option, one-fixture fake-clock (f2) case, no budget raise) with the replaced proof the disposition names; 10.2 applies Edit 21 with check-framework, agents-block check and one check-all --changed; `openspec validate` passes.

### review-plan-fidelity · the whole plan
of: change › tasks v6; change › drafts
- **Result**: pass at 5db1503e6, against the list "A sound plan": coherent with groups 1–9; done items unchanged in their proofs; each new task is bounded with its proof and its dependency.

### meaning-still-holds · yes
of: change › proposal and design (43371e874)
- **Result**: pass at 5db1503e6: both lines restore decisions 1 and 5 under approval 43371e874 and the owner's "A".

### Incoming · group 28 over its budget
of: review 47 line 2; disposition 48
- **Result**: applied as task 10.1.

### Incoming · apply-edits help text
of: review 47 line 3; disposition 48
- **Result**: applied as draft Edit 21 and task 10.2.

### incoming · Blocker · task 5.2, apply-edits on item 7's real draft
of: blocker 24; disposition 28
- **Result**: applied earlier and still holds: task 5.3 and Edit 18 (entry 29) carried it, and tasks 5.2, 5.3 and 8.7 are ticked with evidence entries 31–33; this round changes neither.

---

# 50 · review · review.planning / pending

entry: 50
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.planning
route: plan passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: tasks group 10; drafts Edit 21; entries 47-49
purpose: sixth plan review: the second delivery-review corrections
authority: owner, 2026-12-02: "A, and yes to the follow up's" (disposition 48; approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: sixth plan review, in context: fake-clock and Edit 21 tasks hold; execute now
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none

## Coverage and rigor
Bounded (disposition entry 48), Verification: the correction adds group 10 (tasks 10.1–10.2) and draft Edit 21, and quotes the owner's direction in the design's Execution direction; it changes no ticked task, no proposal or design meaning and no earlier proof. Only the checks this correction touches are repeated: plan-faithful and done-items-reached on group 10 and Edit 21; the other steps' earlier results (entry 38) stand.
reviewed commit: 610257ff8cdacc8f99fb289bf0e023b5ec1a9c66
baseline: 610257ff8cdacc8f99fb289bf0e023b5ec1a9c66

## Isolation
none: a bounded correction is reviewed in context (`review.isolation`). This is the planner checking its own plan. The presiding session did not execute the delivery.

## Lines
### read-plan · the chain at 610257ff8
of: change › tasks v6; change › drafts; entries 47–49
- **Result**: pass at 610257ff8, against the run block: readiness trailer ready; 26 of 28 tasks ticked; diff from 5db1503e6 touches only design.md (Execution direction), drafts, ledger and tasks.

### objective-sound · unchanged
of: idea › intent v3
- **Result**: pass at 610257ff8, against entry 38: the correction touches no objective; not repeated.

### research-settled · unchanged
of: research reports
- **Result**: pass at 610257ff8, against entry 38: no decision added; not repeated.

### solution-follows · unchanged
of: change › proposal and design (43371e874)
- **Result**: pass at 610257ff8, against entry 38: proposal unchanged since approval; the design changed only in its Execution direction (the owner's words of entry 48).

### done-items-reached · group 10 proofs
of: change › tasks v6
- **Result**: pass at 610257ff8, against disposition 48: 10.1 proves the bound with an injected clock on one fixture (run-again line, nothing archived, then a completing second run), its time alone under 90 s and `check-limits.json` unchanged; 10.2 proves Edit 21 applied, check-framework, agents-block check and one check-all --changed. Both are planned proof, not results.

### plan-faithful · group 10 and Edit 21
of: change › tasks v6; change › drafts; change › design
- **Result**: pass at 610257ff8, against "A sound plan" (a)–(k): the tasks carry disposition 48's two realizations, no more; 10.1 names the exact block to replace (the r-bgtime / r-bgwait case at check-complete.mjs about line 2183) and the `runAll` signature (complete-steps.mjs about line 459); 10.2 depends on 10.1; Edit 21's old text occurs once and a temporary apply kept every card within its limit; (j) the owner's "A, and yes to the follow up's" is quoted in the Execution direction, and the Executor pair line names Sonnet 5.5 medium; (k) the new case is a medium test in an existing group, it removes one fixture and adds no large test, so no `Allowed large test:` line is needed.

### envelope-and-sequence · unchanged
of: change › design; idea › sequence v10
- **Result**: pass at 610257ff8, against the effect envelope: both files are already in the design's file list; item 9's scope is unchanged.

### execute-now-or-hold · execute now
of: approval 43371e874; entry 48
- **Result**: pass at 610257ff8: execute now. The owner approved the meaning (43371e874) and chose option A at the round-limit stop (entry 48); both corrections stay inside that meaning.

---

# 51 · evidence · change.execute / pending

entry: 51
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 064753fc-874b-47b1-8334-ec61fa6990ec
source: task 10.1 of tasks.md, its proof and the delivered work
purpose: record task 10.1 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 10.1 done: The (f2) limit test no longer waits in real time: `runAll` takes an option `now` (default `Date.now`) used for `t0` and
task: 10.1
outcome: done

## Number
none

## Claim
The (f2) limit test no longer waits in real time: `runAll` takes an option `now` (default `Date.now`) used for `t0` and every limit test, and group 28 (f2) is one case on one fixture whose check lasts about 1 s.

## Command or observation
`node .openspec-kit/bin/check-complete.mjs --only=28`; `git diff 6444df601 -- .openspec-kit/bin/check-limits.json | wc -l`.

## Result
Passed. Group 28 ran once: ok, 79.9 s (under its 90 s budget). In (f2) a clock that jumps past the limit once the check has been seen to end makes the call end with `run ./osgk change.complete r-bgwait --run again; it resumes at ready-to-archive`, nothing archived; a second `--run` with the real clock completes. The limits diff is empty (0 lines); `complete:28` stays 90.

## Path or commit
.openspec-kit/bin/lib/complete-steps.mjs, .openspec-kit/bin/check-complete.mjs

## Verification
pass: the diff touches only the `now` option in `runAll` and the (f2) block; the (f2) fixtures `r-bgtime` and old `r-bgwait` are replaced by one.

---

# 52 · evidence · change.execute / pending

entry: 52
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 064753fc-874b-47b1-8334-ec61fa6990ec
source: task 10.2 of tasks.md, its proof and the delivered work
purpose: record task 10.2 as done
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: task 10.2 done: Edit 21 (helper `apply-edits`, "All or nothing.") is applied to framework.md and the kit's checks still hold.
task: 10.2
outcome: done

## Number
none

## Claim
Edit 21 (helper `apply-edits`, "All or nothing.") is applied to framework.md and the kit's checks still hold.

## Command or observation
`apply-edits.mjs fewer-mechanical-steps --check`, then without `--check`; `check-framework.mjs`; `./osgk agents-block check`; `check-all.mjs --changed`.

## Result
Passed. The check reported Edits 1 to 20 already applied and Edit 21 would apply; the real run applied Edit 21 once. check-framework exited 0; agents-block check reported the block equal; check-all --changed: no failure on any of ten groups (340 s on 4 cores). Over budget in the parallel run, listed and not failures: complete:28 94.4 s (budget 90), session:21 90.2 s (90), execute 72.9 s (65), actions:7 31.2 s (30), records:42 7.0 s (5), session:20 6.1 s (5); complete:28 alone ran in 79.9 s.

## Path or commit
.openspec-kit/framework.md

## Verification
pass: Edit 21's old text was found once; no trace row is needed, as the helper text is outside trace/table/.

---

# 53 · evidence · change.execute / pending

entry: 53
kind: evidence
record: change-ledger
change: fewer-mechanical-steps
action: change.execute
route: tasks done
date: 2026-12-02
session: 064753fc-874b-47b1-8334-ec61fa6990ec
source: the tests run for the delivery before its commit
purpose: Tests run before the delivery commit
authority: none needed
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: tests run before the delivery commit: The tests that cover this round's change pass on the staged delivery.
task: none
outcome: done

## Number
none

## Claim
The tests that cover this round's change pass on the staged delivery.

## Command or observation
`node .openspec-kit/bin/check-complete.mjs --only=28`; `node .openspec-kit/bin/check-framework.mjs`; `./osgk agents-block check`; `node .openspec-kit/bin/check-all.mjs --changed`.

## Result
Passed: group 28 ok (79.9 s); check-framework exit 0; agents-block equal; check-all --changed ten groups ok, no failure. Groups over budget only under the parallel load are listed in entry 52. The full pre-integration check was not run here (change.complete runs it).

## Verification
pass

---

# 54 · review · review.delivery / pending

entry: 54
kind: review
record: change-ledger
change: fewer-mechanical-steps
action: review.delivery
route: delivery passed
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: delivery c89ba0b41; entries 48-53
purpose: review the second delivery-review corrections
authority: owner, 2026-12-02: "A, and yes to the follow up's" (disposition 48; approval commit 43371e874)
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: delivery review, in context: fake-clock (f2) case (group 28 alone 79.9 s, budget 90 unchanged) and Edit 21 hold; pass
subject: implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
acceptance-invalidated: none

## Coverage and rigor
Bounded (disposition entry 48), Verification: the correction under review is group 10 only — the `now` option in `runAll` (complete-steps.mjs, 3 lines), the (f2) case in check-complete.mjs group 28 (one fixture in place of two), and Edit 21 (one clause in framework.md, helper `apply-edits`). No other surface changed between the plan commit 610257ff8/c7cf98f6d and the delivery commit; earlier proof is not repeated, since none of it relied on these lines except group 28's (f2) case, which is replaced.
reviewed commit: c89ba0b41d51fd6ff4dc766d98028ad9aac741d0
baseline: 46f4500f9543895cc6655e6b9289d3467f2fd1cf

## Isolation
none: a correction round is reviewed in context by the presiding agent (`review.isolation`). This planner session did not execute the delivery; executor 064753fc did.

## Lines
### read-delivery · delivery c89ba0b41
of: entries 48–53
- **Result**: pass at c89ba0b41, against the run block: 28 of 28 tasks ticked, worktree clean, records only since the delivery commit; the diff from c7cf98f6d touches complete-steps.mjs, check-complete.mjs, framework.md, tasks.md and the ledger.

### review-delivery · tasks 10.1 and 10.2
of: change › tasks v6; entries 51–53
- **Step and product**: review-delivery, the diff c7cf98f6d..c89ba0b41.
- **Reference**: tasks 10.1 and 10.2, disposition 48, the test-run budget.
- **Result**: pass. `runAll` takes `now = Date.now` and uses it for `t0` and both limit tests; no `Date.now() - t0` remains in it, and nothing else in `runAll` changed. The (f2) case builds one fixture (`r-bgwait`, a 1 s check), polls every 50 ms, and its clock jumps forward only once the check has been seen running and then ended, so the call ends with the run-again line at ready-to-archive and nothing archived; a second `--run` with the real clock completes. The `r-bgtime` fixture is gone. `check-limits.json` is unchanged since 6444df601 (empty diff), so `complete:28` stays 90. Entry 51 records group 28 alone at 79.9 s, under its 90 s budget (it was 89–100 s). Edit 21 is applied as drafted (entry 52). No large test is added.

### documents-match-plan · Edit 21
of: change › drafts Edit 21; framework.md helper `apply-edits`
- **Result**: pass at c89ba0b41, against Edit 21: the "All or nothing." sentence now matches the drafted After text word for word and describes the `pair.later` behaviour that review 47 line 3 found missing; check-framework and agents-block check pass (entry 52); the helper text has no trace row, as planned.

### outcome-evidenced · done items after the correction
of: idea › intent v3 done items 2 and 5; entries 51–53
- **Result**: pass at c89ba0b41, against the intent's done items 2 and 5: the correction changes only a test clock and one help sentence, so the evidence entries 34 and 47 rely on still holds; the change's group 28 now fits its budget without a raise, which is what the owner chose; the sequence is unchanged by this round.

## Limitations
No test was rerun here (test-run budget); the results are the executor's recorded runs in entries 51–53, read against the diff. In the parallel check-all --changed run, six groups ran over their budgets under load (complete:28 94.4 s of 90, session:21, execute, actions:7, records:42, session:20); the check counts these as listed, not failures, and five of them are groups this round did not touch. The full pre-integration check runs at change.complete.

---

# 55 · acceptance · change.complete / pending

entry: 55
kind: acceptance
record: change-ledger
change: fewer-mechanical-steps
action: change.complete
route: archived
date: 2026-12-02
session: b760f7ae-bd0c-4f2f-9ccf-5fd65d505e6f
source: delivery review 54; evidence entries; osgk measure
purpose: owner acceptance of fewer-mechanical-steps
authority: "Accept and approve , yes to all"
base: ef9d6a7b475c4dcc554856e78024181da52ee07b
summary: accepted: done item 5 on evidence, done item 2 not applicable to this change alone, others not applicable; completion approved
of: review 54
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
- Done 1 (measurement report): not applicable to this change: delivered by sequence item 2 (change-measurement-report); this change extends `osgk measure` (commits by kind, review entries and open lines, size and cost per unit, tool-call classes; tasks 6.1 and 6.2), with the classing limitation the owner confirmed as follow-up `2026-12-02-measure-classes-miss-cd-prefix`.
- Done 2 (less time and cost per change): not applicable to this change alone, on the owner's yes to the recommendation: it is a measure across the sequence. Recorded as the first figures after the tools landed (`osgk measure` at c07a47708, the change's own kit): this change $32.85, active 2 h 51 min, 928 code lines, 28 tasks, $1.18 per task, $3.55 per 100 code lines; records-written-by-commands $18.80, active 2 h 44 min, 786 code lines, 15 tasks, $1.25 per task, $2.39 per 100 code lines. The extra cost came mainly from three correction rounds and two blockers; the removed manual steps (evidence for task 8.3) save time on later changes, to be read at items 10 and 11.
- Done 3, 4, 6, 7, 8: not applicable to this change: other sequence items own them; nothing here changes their evidence.
- Done 5 (every approval point, isolated review and record still holds): accepted on the evidence for task 8.3 (each touched stop and guard with its passing case) and delivery reviews 47 and 54. Limitation as review 54 recorded it: in the parallel changed-files run six groups ran over their time budgets under load (complete:28 94.4 s of 90; alone 79.9 s), listed by the check and not failures.

## Delivery commit
c89ba0b41d51fd6ff4dc766d98028ad9aac741d0, review entry 54

## Approval
"Accept and approve , yes to all" — the owner's answer to the acceptance ask: accept the change and approve completion (the archive, the one commit, integration into the default branch, and publication and cleanup under the installed balanced policy); record done items 5 and 2 as recommended; confirm follow-up `2026-12-02-measure-classes-miss-cd-prefix` for idea action-framework; close planner sessions b760f7ae and 15fbf9ed after cleanup has reported.

## Realized
Not asked: sequence items 5, 10 and 11 remain.

---

# 56 · completion · change.complete / pending

entry: 56
kind: completion
record: change-ledger
change: fewer-mechanical-steps
action: change.complete
route: archived
date: 2026-12-02
session: d7b7f645-e50d-4447-beac-c6649638d767
source: the step outputs of change.complete for change fewer-mechanical-steps
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 55
base: c07a477088460502afa8f952924a71aff8daca4e
summary: change fewer-mechanical-steps archived at openspec/changes/archive/2026-12-02-fewer-mechanical-steps; pre-integration check: reused from c48fdf399696ba7b5bcbe1721b5801b785139792, on the integrated tree c48fdf399696ba7b5bcbe1721b5801b785139792 (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change fewer-mechanical-steps; branch change/fewer-mechanical-steps; tip at entry c07a477088460502afa8f952924a71aff8daca4e. Delivery commit accepted: c89ba0b41d51fd6ff4dc766d98028ad9aac741d0 (review.delivery entry 54). Default tip read for the practice archive: d3235a77adcbf0eb1ec0df429687b504b3a2ce89; for the last pre-integration check: d3235a77adcbf0eb1ec0df429687b504b3a2ce89.

## Practice archive and corrections
Practice archive: passed at c07a477088460502afa8f952924a71aff8daca4e on the default d3235a77adcbf0eb1ec0df429687b504b3a2ce89; archive path openspec/changes/archive/2026-12-02-fewer-mechanical-steps; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/fewer-mechanical-steps/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-02-fewer-mechanical-steps. Synchronized specs: none (the change has no spec deltas; the archive reported specs updated: false); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (2 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree c48fdf399696ba7b5bcbe1721b5801b785139792 (default declaration: pass). Integrated tree c48fdf399696ba7b5bcbe1721b5801b785139792 (checked tree c48fdf399696ba7b5bcbe1721b5801b785139792): pre-integration check: reused from c48fdf399696ba7b5bcbe1721b5801b785139792, on the integrated tree c48fdf399696ba7b5bcbe1721b5801b785139792 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at d3235a77adcbf0eb1ec0df429687b504b3a2ce89; mode: publishing.

## Success measures
1. Success 1: elapsed time, cost and owner steps per change trend down across changes while review findings and rework do not rise — pending: needs real use across later changes; read from the per-change measurement reports against the baseline of guard-uncommitted-work-at-ticks, and reopened if findings or rework rise.
2. Success 2: the owner uses v2 to improve v2, and reports the work as easier to follow and approve — pending: needs the owner to use v2 on later work; read from the owner's report of how easy it is to follow and approve.
(the measures are listed by change.complete; write each result)

## Recovery
Not applicable.
