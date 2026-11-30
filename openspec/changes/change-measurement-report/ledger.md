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

---

# 4 · review disposition · review.dispose / correct plan

entry: 4
kind: review disposition
record: change-ledger
change: change-measurement-report
action: review.dispose
route: correct plan
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: review entry 3 lines 4, 5, 6; design.md decision 5 and Execution direction; tasks.md 1.3, 2.1, 4.1; drafts; .openspec-kit/config/model-roles.yaml; reviewer-dispatch.mjs
purpose: dispose of the first plan review's three open lines before execution
authority: owner: "approve." (origin entry 1); "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor."
base: 2a6ef8ef36c3518bc6bf248286b9989b838b0d2e
summary: three lines accepted as plan fidelity corrections; correct plan, bounded, round 1
of: review 3 lines 4, 5, 6
reach: plan
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
Round 1 of the count opened by the first plan review (entry 3). The limit was not reached; no owner stop.

## Lines

### The approval-stop count double-counts
of: review 3 line 4
- **Source**: review.planning step done-items-reached, isolated reviewer 015e6221.
- **Assessment**: Verified. Task 1.3 counts every record entry whose `authority:` starts with `owner`; entries repeat an earlier approval (this ledger's entry 3 repeats entry 1's `owner: "approve."`; the archived guard-uncommitted-work-at-ticks ledger has `(origin entry 1)` and `(entry 15)` repeats), so the baseline comparison in task 4.1 would overstate stops and understate questions. Design decision 5 defines a stop as an owner answer in `## Owner answers` or an authority line, which implies one count per decision, not per entry. The task, not the design, is wrong. Affects done item 1's owner-involvement figure and its proof.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: an approval stop is one distinct owner decision for the target: the distinct quoted owner words across its `authority:` lines and `## Owner answers` items, where an authority that cites another entry, or repeats words already counted, is not counted again; task 1.3's proof adds a fixture in which two entries carry the same approval (count 1) and one `## Owner answers` item; task 4.1 compares on that definition; drafts/framework-measure.md's sentence says "a distinct owner decision".
- **Affected surfaces and authority**: tasks.md 1.3 and 4.1; drafts/framework-measure.md. Rests on origin entry 1's approval; the design is unchanged.
- **Sequence impact**: none.

### The price draft lacks the Haiku tier comment
of: review 3 line 5
- **Source**: review.planning step plan-faithful.
- **Assessment**: Verified: task 2.1 requires the comment, the draft has none.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: add the tier comment to the `claude-haiku-5-5` block of drafts/prices.yaml.
- **Affected surfaces and authority**: drafts/prices.yaml. Origin entry 1's approval.
- **Sequence impact**: none.

### The reviewer ran on Opus 5.5 low, not medium
of: review 3 line 6
- **Source**: review.planning step envelope-and-sequence, raised by the presiding session from the dispatch report.
- **Assessment**: Verified: the dispatch report shows "(claude-bridge/claude-opus-5-5 low)"; the kit roles file serves the `reviewer` workflow from the planner role (default Opus 5.5 low), and `reviewer-dispatch` passes no plan-review key. The owner's direction "opus medium as reviwer" is part of the approved Execution direction, so the delivery review would repeat the mismatch. A change layer `openspec/changes/change-measurement-report/model-roles.yaml` replacing the planner role's default tier with Opus 5.5 medium makes this change's isolated reviewers start on medium; it also raises the default of any later planner launch for this change, but the planner session already exists and planning is not relaunched, and the executor and workers use the worker role (Sonnet 5.5 medium, as directed), so no other directed pair changes. The isolated round-1 review stands as evidence: its findings are verified and corrected here; the correction's re-review is in context (`review.isolation`), in the presiding session on Opus 5.5 medium. Whether the owner wants the isolated plan review repeated on medium is the owner's to say; the planner recommends accepting it, and it is asked at the next owner stop.
- **Disposition**: accepted (the change layer); the repeat question narrowed to an owner question at the next stop; the dispatch defect itself is another target's, noted as follow-up reviewer-pair-ignores-review-key for idea action-framework (unconfirmed).
- **Class and reach**: fidelity; plan; change.write. Realization: write the change layer with the planner role's `default` tier `claude-bridge/claude-opus-5-5` medium, and name it in the plan as the realization of the owner's reviewer direction.
- **Affected surfaces and authority**: openspec/changes/change-measurement-report/model-roles.yaml; tasks.md (a note under the execution notes); the delivery review's pair. Rests on the owner's quoted Execution direction.
- **Sequence impact**: none.

## Owner direction
None during this correction. The authority quotes the Execution direction given at the meaning stop: "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor."

## Route
correct plan → change.write: all three lines reach the plan and keep the meaning, so the correction is bounded and automatic; the plan is then reviewed again in context. No live execution. No other open lines remain.

## Limitations
Fable 5.2's cache-read ratio (1/40 of input) was not re-read from the pricing source here; it is as research entry 5 recorded it. Whether `session start` honours a change layer at the tip of the change branch was read from lib/model-roles.mjs (line 55), not run.

## Execution stop

this session's own unit lever-assessment was executing here at 1a99f704e: execution-stop discarded nothing of it; its edits are kept as unverified edits of a stopped unit (the revised plan unwinds or re-proves them)

---

# 5 · review · change.write / pending

entry: 5
kind: review
record: change-ledger
change: change-measurement-report
action: change.write
route: plan written
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: disposition entry 4 lines 1-3; tasks.md, design.md Execution direction, drafts, the new model-roles.yaml
purpose: apply the three routed plan corrections and self-check the whole plan
authority: owner: "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor." (entry 4)
base: 78f2c2f14dcce963332bf2b599d22058a0a075a3
summary: plan corrected: distinct owner decisions as stops, Haiku tier comment, change model-roles layer for Opus medium reviewers
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2; change › drafts v2; entry 4

## Coverage and rigor
Bounded self-check of the correction from disposition entry 4: the changed surfaces are tasks 1.3 and 4.1, drafts/framework-measure.md, drafts/prices.yaml, design.md's Execution direction realisation and the new model-roles.yaml; the rest of the plan was re-read for coherence. Focused, as recorded in entry 3. Round 1 of the count.
reviewed commit: 9099772500e1bbe11f17703c25dd5176d34ca88d

## Isolation
None: a producing action's self-check.

## Lines

### review-plan-fidelity · the corrected plan
of: change › tasks v2; change › drafts v2
- **Step and product**: review-plan-fidelity; the plan after the correction, on the worktree at base 909977250.
- **Reference**: proposal and design (decision 5), intent v3 done items, the sound-plan list.
- **Result**: pass. (a) Task 1.3 now counts distinct owner decisions from authority lines and `## Owner answers`, as design decision 5 says; (b) the framework draft's sentence, task 4.1's comparison and task 1.3 agree; (c) every done item is still named, and every earlier backticked proof item is kept; (d) the new fixture is stated with its expected counts; (e) the Haiku tier comment is in the draft that task 2.1 copies.

### Incoming item · the approval-stop count
of: review 3 line 4; disposition entry 4
- **Result**: applied as realized: tasks 1.3 and 4.1, drafts/framework-measure.md.

### Incoming item · the Haiku tier comment
of: review 3 line 5; disposition entry 4
- **Result**: applied: drafts/prices.yaml.

### Incoming item · the reviewer pair
of: review 3 line 6; disposition entry 4
- **Result**: applied: `openspec/changes/change-measurement-report/model-roles.yaml` sets the planner role's default tier to claude-bridge/claude-opus-5-5 medium; design.md's Execution direction realisation names it, citing entry 4, with the owner's words unchanged. The layer is read at the tip of the branch, so its effect is checked after this route's commit.

### meaning-still-holds · the approved meaning
of: change › proposal and design v1
- **Step and product**: meaning-still-holds.
- **Reference**: proposal and design at b694d83b9.
- **Result**: pass (yes): the corrections apply design decision 5 and the owner's execution direction; no decision changes.

## Limitations
Whether the owner wants the first isolated plan review repeated on medium is not settled here; it is asked at the next owner stop, with the recommendation to accept it.

---

# 6 · review · review.planning / pending

entry: 6
kind: review
record: change-ledger
change: change-measurement-report
action: review.planning
route: plan passed
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: the planning chain at plan commit 4c7c0872d; disposition entry 4; self-check entry 5
purpose: bounded in-context recheck of the corrected plan before execution
authority: owner: "approve." (origin entry 1); "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor."
base: 78f2c2f14dcce963332bf2b599d22058a0a075a3
summary: plan review round 2 (bounded, in context): pass; execute now
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2; change › drafts v2; entries 3-5

## Coverage and rigor
Bounded (set by disposition entry 4): the correction changed tasks 1.3 and 4.1, drafts/framework-measure.md, drafts/prices.yaml, the realisation paragraph of design.md's Execution direction, and added the change's model-roles.yaml; only the checks those surfaces invalidated are repeated. Rigor Focused, as recorded in entry 3. Baseline: the plan commit reviewed in round 1. Round 2 of the count opened by entry 3.
reviewed commit: 4c7c0872d5bc83cc2f32c29d7e3d7f2871d0423e
baseline: 633a48ca8f17f0a518afdbbd9db5684a3fbeaee6

## Isolation
Not isolated: a correction round is reviewed in context by the presiding planner session (`review.isolation`), on claude-bridge/claude-opus-5-5 medium. The presiding session executed nothing.

## Lines

### objective-sound · the intent
of: idea › intent v3
- **Step and product**: objective-sound, at 4c7c0872d.
- **Reference**: entry 3's line.
- **Result**: pass; not invalidated by the correction (intent unchanged; idea.summary unchanged in substance).

### research-settled · research
of: idea › research reports 5, 7
- **Step and product**: research-settled.
- **Reference**: entry 3's line.
- **Result**: pass; not invalidated.

### solution-follows · proposal and design
of: change › proposal and design v1
- **Step and product**: solution-follows; proposal unchanged since b694d83b9; design changed only in its Execution direction realisation.
- **Reference**: readiness trailer "ready; openspec 1.14.1; 0 delta files rehearsed".
- **Result**: pass.

### done-items-reached · stop counting proof
of: change › tasks v2
- **Step and product**: done-items-reached; tasks 1.3 and 4.1 at 4c7c0872d.
- **Reference**: design decision 5; intent done items 1 and 8.
- **Result**: pass. Approval stops are now distinct owner decisions from authority lines and `## Owner answers`, with a fixture (expected 1, then 2) that would fail under the old per-entry count; task 4.1 compares on that definition; every earlier proof item is kept.

### plan-faithful · tasks, drafts, execution direction
of: change › tasks v2; change › drafts v2; change › design v1
- **Step and product**: plan-faithful; drafts/prices.yaml, drafts/framework-measure.md, design.md Execution direction, model-roles.yaml.
- **Reference**: task 2.1; design decision 5; the owner's words in the Execution direction and disposition entry 4's Owner direction.
- **Result**: pass. The Haiku tier comment is in the draft task 2.1 copies. The framework sentence matches task 1.3. (j) The owner's words are quoted unchanged; the realisation names the model-roles layer and adds nothing binding; one `Executor pair:` line. Checked by running `./osgk model-roles --profile reviewer --target "change change-measurement-report"`: Opus 5.5 medium, from the change layer; executor: Sonnet 5.5 medium. This is the planner checking its own plan.

### envelope-and-sequence · effects
of: change › design v1
- **Step and product**: envelope-and-sequence.
- **Reference**: the envelope; sequence version 4 item 2.
- **Result**: pass. The new file is in this change's folder, inside the envelope; the delivery review will start on Opus 5.5 medium as directed. The round-1 isolated review ran on Opus 5.5 low; its findings were verified in context and corrected, and the planner keeps it as the isolated review, telling the owner, who may ask for a repeat.

### execute-now-or-hold · execution
of: entry 1
- **Step and product**: execute-now-or-hold.
- **Reference**: origin entry 1's approval "approve." with no "plan only"; dependency item 1 delivered.
- **Result**: execute now, apart, on the Executor pair claude-bridge/claude-sonnet-5-5 medium (not a simple change: isolated reviews apply).

## Limitations
The isolated plan review was not repeated on Opus 5.5 medium. The Fable 5.2 cache-read price was not re-read from the source.
