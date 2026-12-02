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
