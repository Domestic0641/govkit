# Change ledger · change change-measurement-report · `openspec/changes/change-measurement-report/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: change-measurement-report
action: change.propose
route: meaning written
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: idea action-framework at ideas 1607be51e
purpose: record where this change came from
authority: owner: "approve."
base: 9b2a66e8fce39edf02ea032d0785782ff3041ae8
summary: sequence item 2 (measurement report) of idea action-framework
idea: action-framework
item: 2. Measurement report

## Idea
action-framework at `ideas` commit 1607be51e: intent version 3 (idea.md entry 3), research entries 1, 3 and 5 to 9, sequence version 4 (idea.md entry 4).

## Roadmap item
Item 2, Measurement report, of sequence version 4 at `ideas` commit 1607be51e. Its dependency, item 1 (governed cutover), was delivered by change `governed-cutover` at merge `ee96bcf57` under v1; `sequence-status` shows it "not started" because no v2 origin entry names it (sequence version 2 recorded this). The item's open questions (where the command lives and its name; how a stop is classed) are settled in the design. Inherited constraints: a lever ships only on measurement without lowering quality; no approval point, isolation rule, record or archive format weakened; cards within W1's budget. The sequence has no review entry of its own beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: change-measurement-report
action: change.write
route: plan written
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: proposal, design and drafts of change-measurement-report at b694d83b9
purpose: self-check the written plan against the approved meaning
authority: none needed
base: 2a6ef8ef36c3518bc6bf248286b9989b838b0d2e
summary: plan written: 11 tasks, 3 drafts, no deltas; two local findings corrected
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › tasks v1; change › drafts v1

## Coverage and rigor
First plan of a new change, so coverage is new. Rigor Focused: a new read-only command with no effect outside printing, reversible by removing it, with one credible risk (reading the wrong sessions or leaking text), proved directly by fixture checks and one real-use comparison. Round 1 of the count.
reviewed commit: the change.write route's commit (the plan as committed by this route, on base b694d83b9)

## Isolation
none: a self-check inside change.write; the isolated review is review.planning's.

## Lines

### plan-documentation · the documentation decision and drafts
of: change › drafts v1
- **Step and product**: plan-documentation; drafts `framework-measure.md` (the helper contract, canonical owner `.openspec-kit/framework.md`), `prices.yaml` (the price table) and `readme-row.md` (the kit README's file table).
- **Reference**: design decisions 1 to 7 and its Documentation result; rules docs.one-owner and docs.quality.
- **Result**: pass. The contract is the one maintained source; `--help` prints it at run time; the README gets a one-line row only; no `docs/` page lists kit commands, so none changes; trace tables cover no helpers, so no trace row.

### write-plan · the specs and tasks
of: change › tasks v1
- **Step and product**: write-plan; `tasks.md` with tasks 1.1 to 4.3; no spec deltas (`skip_specs: true`, design's "Specification impact: none").
- **Reference**: proposal, design decisions 1 to 7, effect envelope, intent version 3 done items 1 to 8, the test-run budget.
- **Result**: corrected, attempt 1. Found: (1) task 2.2's proof named temporary and home paths literally, which readiness check 6a refused; reworded to name the fixture folders. (2) The first draft found sessions only through labels and packets, leaving out design decision 2's commit trailers; added `trailerSessions` seeds (one export from `session.mjs`, recorded as a completion of design.md's file list). Done items 1 and 8 (measuring half) are proved by tasks 4.1 and 1.2; done items 2 to 7 and 8's adoption half are mapped to their owning sequence items by task 4.3.

### review-plan-fidelity · the list "A sound plan"
of: change › tasks v1; change › drafts v1
- **Step and product**: (a) to (e) of the list, re-reading proposal, design, tasks and drafts.
- **Reference**: the list in write-plan; rule work.task-size.
- **Result**: pass. (a) Each design decision has a task: 1 by 1.3, 2 by 1.2 and 1.3, 3 by 1.2, 4 by 2.1, 5 by 1.3, 6 by 2.2, 7 by 2.2. (b) Drafts, tasks and proofs agree (one command name, one table location, the same override order). (c) Every done item is named. (d) Each task names its files, inputs and proof, and runs from repository sources; tasks are ordered. (e) The drafts are complete; task 3.1 checks the contract against the built code before inserting it.

### meaning-still-holds · the approved meaning
of: change › proposal and design v1
- **Step and product**: whether planning found anything that undermines the meaning.
- **Reference**: proposal and design at the approval commit b694d83b9.
- **Result**: pass (yes). Planning found that `session find` alone misses sessions; the design already answers it by following "started by", realised here through the records and start packets. Reviewers keep no label, but their start packet names the target, so decision 2 holds without a scan for text. No meaning change.

## Limitations
The record field names are taken from the adapter's code and the baseline method, not yet checked against a current record; task 1 has the executor check them read-only first. The real-use comparison (task 4.1) is a baseline of one change.

---

# 3 · review · review.planning / pending

entry: 3
kind: review
record: change-ledger
change: change-measurement-report
action: review.planning
route: findings
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: the planning chain at plan commit 633a48ca8; isolated reviewer 015e6221
purpose: independent review of the plan before execution
authority: owner: "approve."
base: 2a6ef8ef36c3518bc6bf248286b9989b838b0d2e
summary: plan review round 1: three open lines (stop count double-counts, price draft comment, reviewer ran on Opus low not medium)
subject: intent, research, proposal and design, specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: change › tasks v1; change › drafts v1; idea › intent v3

## Coverage and rigor
Coverage new: the first review of this change; no baseline before the plan commit. Rigor Focused: a new read-only kit command (no write, no external effect, removable), whose credible risks are counting the wrong sessions or segments, leaking message text or private paths, and a check that does not pin the record fields; each is directly provable by fixture checks and one real-use comparison. Round 1 of the count.
reviewed commit: 633a48ca8f17f0a518afdbbd9db5684a3fbeaee6
baseline: 633a48ca8f17f0a518afdbbd9db5684a3fbeaee6 (the plan commit; coverage new)

## Isolation
Isolated: the first plan review at rigor Focused (`review.isolation`), run by `reviewer-dispatch` in reviewer session 015e6221. Selection source: the role through model-roles, as the dispatch does not pass the key `stage-1-plan-review`; the selected and requested pair was claude-bridge/claude-opus-5-5 low (the dispatch's report), the actual pair unknown beyond that report. Mismatch: the owner directed "opus medium as reviwer" (design.md, Execution direction), and `./osgk model-roles --profile reviewer --key stage-1-plan-review` resolves to Opus 5.5 medium, but the dispatch started the reviewer under the `reviewer` workflow, which the planner role serves at Opus 5.5 low (open line 3). Validation: one format problem, the reviewer's "Limitations" item names no step; decided usable, with that item read as the reviewer's limitations. Post-check: the repository is unchanged; no guarded-path flag. Containment: read-only provider plus post-check, not a sandbox. The presiding session did not execute any delivery.

## Lines

### objective-sound · the intent the plan rests on
of: idea › intent v3
- **Step and product**: objective-sound; intent version 3 at the plan commit's ideas read.
- **Reference**: the idea summaries, active changes, aligned proposed ideas.
- **Result**: pass. The reviewer had no access to the ideas branch; the presiding session checked in context: idea.summary lists six ideas and none but action-framework covers a measurement command; `active-changes` shows no overlap (change.propose self-check (c)); no aligned proposed idea.

### research-settled · research behind the decisions
of: idea › research report 5, report 7
- **Step and product**: research-settled; question 1 (research entry 5) and the measuring part of question 4 (entry 7).
- **Reference**: intent open questions; evidence rules.
- **Result**: pass. Deferred questions 6 and 7 carry reopening conditions and nothing here depends on them. The baseline figures in task 4.1 match research entry 5 (checked in context by the presiding session). The price table's values match entry 5's cost method, read 2026-11-30.

### solution-follows · proposal and design
of: change › proposal and design v1
- **Step and product**: solution-follows; proposal and design at b694d83b9 (proposal unchanged; design changed only in its Execution direction, which readiness check 2 allows).
- **Reference**: the objective, the owner's recorded answers.
- **Result**: pass.

### done-items-reached · done items and planned proof
of: change › tasks v1; idea › intent v3
- **Step and product**: done-items-reached; tasks 1.1 to 4.3.
- **Reference**: intent version 3 done items 1 to 8.
- **Result**: open. Claim: task 1.3 counts one approval stop for every record entry whose `authority:` line starts with `owner`, but later entries repeat an earlier approval's authority, so one owner decision is counted several times and questions are understated; task 1.3 also names `design.md` as a source although it has no `authority:` line (its approvals are under `## Owner answers`, which design decision 5 names). Evidence: this change's ledger repeats `owner: "approve."` in the plan review entry; the archived `guard-uncommitted-work-at-ticks` ledger repeats `owner: "Approve" (origin entry 1)` and `owner: continue w another correction round (entry 15)`. Confidence: high. Smallest remedy: count distinct owner decisions (an entry's authority counts once per distinct quoted words per target, and an authority that cites another entry is not counted again), count `## Owner answers` items as design decision 5 says, and add a fixture in which two entries carry the same approval with the expected count 1. Affected surface: tasks 1.3 and 4.1, drafts/framework-measure.md (its approval-stop sentence).

### plan-faithful · specs, tasks and drafts
of: change › tasks v1; change › drafts v1
- **Step and product**: plan-faithful; tasks and the three drafts.
- **Reference**: the design decisions, the execution direction.
- **Result**: open. Claim: task 2.1 says the Haiku 5.5 price is its lower tier and "the comment says so", but drafts/prices.yaml has no such comment. Evidence: the draft's comment lines 1 to 4 and its `claude-haiku-5-5` block. Confidence: high. Smallest remedy: add the tier comment to the draft. Affected surface: drafts/prices.yaml. Otherwise pass: decisions 1 to 7 each have a task, the functions named exist, the file-list completion is recorded, no delta, one `Executor pair:` line, no large test.

### envelope-and-sequence · effects and the sequence item
of: change › design v1; idea › sequence v4
- **Step and product**: envelope-and-sequence; the effect envelope and sequence version 4 item 2.
- **Reference**: rule roadmap.relationship; the design's envelope.
- **Result**: open. The envelope and the sequence fit pass: every effect is inside the envelope, no other host, no live run; the change is item 2 and its dependency, item 1, is delivered. Open: the owner's execution direction "opus medium as reviwer" was not met by this isolated plan review, which ran on Opus 5.5 low because `reviewer-dispatch` starts the reviewer without the plan-review key; the same will happen at the delivery review. Evidence: the dispatch report "(claude-bridge/claude-opus-5-5 low)" and the dispatch's `session start --profile reviewer` arguments without `--key`. Confidence: high. Smallest remedy: add a change layer `openspec/changes/change-measurement-report/model-roles.yaml` that sets the planner role's default tier to claude-bridge/claude-opus-5-5 medium for this change (so isolated reviewers of this change start on medium), and ask the owner whether to repeat this plan review on medium or accept it; note the dispatch defect as a follow-up for the kit. Affected surface: the change folder, the delivery review's pair.

## Limitations
The reviewer had read-only file tools, no shell or git: it did not read the ideas branch, the diff since approval, or the check groups `session:1,3`, `session:5` and `interface:12,13`; the presiding session checked those in context (the groups exist in check-session.mjs and check-interface.mjs). The reviewer noted that Fable 5.2's cache-read price is 1/40 of its input price where the others are 1/20; the value is as research entry 5 read it from the source and was not re-read here.
