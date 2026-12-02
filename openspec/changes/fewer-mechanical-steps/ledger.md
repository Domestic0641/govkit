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
