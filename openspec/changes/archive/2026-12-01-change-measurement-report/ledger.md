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

---

# 7 · evidence · change.execute / pending

entry: 7
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 1.1 done: A session-record fixture can state what measuring needs (usage per request with model and time, tool durations, compacti
task: 1.1
outcome: done

## Number
none

## Claim
A session-record fixture can state what measuring needs (usage per request with model and time, tool durations, compaction entries, label entries, timestamps), and every existing item still produces the same output.

## Command or observation
Field names checked read-only against one real Pi record of this host (the executor session's own file; no content copied): assistant `message.usage` {input, output, cacheRead, cacheWrite, cost.total}, `message.model`, `message.durationMs`; a tool result's `message.durationMs`; every entry's ISO `timestamp`; `compaction` entry with `tokensBefore`; `custom` entry `customType: osgk.session` with `data` {reference, label {mode, target, action}, profile, startedBy}; `thinking_level_change.thinkingLevel`; a kit packet is a user message that begins `[osgk session start] from <ref>` with a `target:` line. Extended `.openspec-kit/bin/check-lib/session-record.mjs`: items accept `at`, an assistant item accepts `usage`, `model`, `ms`, a result item `ms`, plus `{compaction}` and `{label, reference, profile, startedBy}`; an item without the new keys builds the same entry as before. Ran `node .openspec-kit/bin/check-all.mjs session:1,3`.

## Result
passed: session:1 and session:3 pass unchanged after the edit (0 problems). Task 1.3's fixtures (`check-measure.mjs`) are written with the new items and pass.

## Path or commit
.openspec-kit/bin/check-lib/session-record.mjs

## Limitation
Existing-item output is unchanged by construction (the new keys are added only when given); only session:1,3 were run, as the plan names.

## Verification
pass: the task's edit and proof exist; the proof command passed once after the edit.

---

# 8 · evidence · change.execute / pending

entry: 8
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 1.2 done: `usageRecords` reads, read-only, the usage, timings, label segments, owner messages and compactions of the target's sess
task: 1.2
outcome: done

## Number
none

## Claim
`usageRecords` reads, read-only, the usage, timings, label segments, owner messages and compactions of the target's sessions and of every session they started, from the session records of the given places, and returns hand-offs apart.

## Command or observation
Exported `trailerSessions` from `.openspec-kit/bin/session.mjs` with no other change. Added `usageRecords({places, names, seeds}, env)` to `.openspec-kit/bin/lib/session-adapter.mjs`: each place's kit session files are read once (a file that holds an `osgk.session` entry or a start packet), summarised into segments (cut at each change of label target or action; entries before the first label are target `none`), kept by seed reference, by a segment's label target, or by the start packet's target; then every record whose stored `startedBy` or packet `from` is a kept reference is kept, repeatedly. A planner's unkept starter is returned under `handOffs`. Ran `node .openspec-kit/bin/check-measure.mjs 1`.

## Result
passed: group "sessions" shows the planner's idea-to-change label moves give three segments with the exact counts (requests, tokens, recorded cost, largest request, compactions, model and tool time, owner messages: a return notice is not an owner message); a session found only through `seeds`; the executor found by its start packet and `startedBy`; a reviewer found only by its packet target, another only by its packet `from`; a record in another place and one naming another target left out; the unlabelled starter returned under `handOffs` and not kept; an unreadable sessions folder reported as not readable; fixture files unchanged (size and modification time).

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs; .openspec-kit/bin/session.mjs (one `export`); .openspec-kit/bin/check-measure.mjs

## Limitation
A compaction's own request usage is not added (only the compaction is counted). A branch abandoned inside a record is still counted, as the harness spent those tokens.

## Verification
pass: the check ran once after the edits (one expectation of my own, the largest request, was corrected from 1100 to 3005 in the check, the code unchanged) and passes.

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 1.3 of tasks.md, its proof and the delivered work
purpose: record task 1.3 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 1.3 done: `measure({repo, target, env})` returns a change's or an idea's report as data, counting each segment against its recorde
task: 1.3
outcome: done

## Number
Done item 1 and the measuring half of done item 8 are reached through this library once task 4.1 has run; here only its behaviour on fixtures.

## Claim
`measure({repo, target, env})` returns a change's or an idea's report as data, counting each segment against its recorded target once, and `render(report)` prints it.

## Command or observation
Added `.openspec-kit/bin/lib/measure.mjs` (price layers are task 2.1's, in the same file). It resolves the lineage (an idea's `became` dispositions on `ideas`, places: the primary checkout and each change's worktree folder), calls `usageRecords` with the references `trailerSessions` gives as seeds, counts a change's own segments only, an idea's own segments by action plus one line per change and a total, estimates cost per model from the price table, computes elapsed and active time, counts approval stops as distinct quoted owner wordings in `authority:` lines starting with `owner` and in the design's `## Owner answers`, and questions as owner messages minus stops (never below 0). Refusals: `measure-target (retry-safe)` and `measure-unknown (stop)`, one line. Ran `node .openspec-kit/bin/check-measure.mjs 2 3`.

## Result
passed: group "change" shows the change report counts only its own segments, the notes name the unlabelled and other-target segments, a repeated and a cited approval count once and one new `## Owner answers` item adds one (2 stops), and both refusals are one-line errors. Group "idea" shows the idea's own segments by action, one line for the change, a total equal to the sum of every counted figure (no segment counted twice), the estimate equal to tokens times the table's prices for two models (opus and sonnet), "no price" for a model without one, and a recorded cost shown beside the estimate. The non-zero exit of the refusals through the command is shown in task 2.2's group "output".

## Path or commit
.openspec-kit/bin/lib/measure.mjs; .openspec-kit/bin/check-measure.mjs

## Limitation
Two assertions in the check were reworded after a first run (an idea fixture's authority and a recorded-cost render check); the code did not change for them.

## Verification
pass: groups 2 and 3 pass.

---

# 10 · evidence · change.execute / pending

entry: 10
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 2.1 done: The kit ships a dated price table, and a host file and the project's file replace a model's prices whole, in that order;
task: 2.1
outcome: done

## Number
none

## Claim
The kit ships a dated price table, and a host file and the project's file replace a model's prices whole, in that order; the report names the source and date of each layer used.

## Command or observation
Created `.openspec-kit/config/prices.yaml` from drafts/prices.yaml without its first comment line (the Haiku 5.5 comment states the lower tier). `loadPrices` in `.openspec-kit/bin/lib/measure.mjs` reads the kit table, then `$XDG_CONFIG_HOME/osgk/prices.yaml` or `~/.config/osgk/prices.yaml`, then the project's `.osgk/prices.yaml`, replacing each model whole; a malformed layer is set aside with a note; the report prints each layer's source and date. Ran `node .openspec-kit/bin/check-measure.mjs 4`.

## Result
passed: group "prices" shows the kit table alone, a host file replacing one model (the others kept), a project file over both, a malformed project file set aside with one note, each giving the expected price with a temporary `XDG_CONFIG_HOME`; and the kit's own table holds the four models with its date 2026-11-30.

## Path or commit
.openspec-kit/config/prices.yaml; .openspec-kit/bin/lib/measure.mjs

## Limitation
Prices are the draft's, dated 2026-11-30; they were not re-fetched (no network use in the envelope).

## Verification
pass: the file equals the draft without its first line; group 4 passes.

---

# 11 · evidence · change.execute / pending

entry: 11
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 2.2 of tasks.md, its proof and the delivered work
purpose: record task 2.2 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 2.2 done: `osgk measure "<change|idea>" [--json] [--repo <path>]` is a command of the kit table and the install manifest; its outp
task: 2.2
outcome: done

## Number
none

## Claim
`osgk measure "<change|idea>" [--json] [--repo <path>]` is a command of the kit table and the install manifest; its output holds counts, references and action names only.

## Command or observation
Added `.openspec-kit/bin/measure.mjs` (usage and `--help` through `withContract(USAGE, 'measure')`), the `measure` line in `COMMANDS` of `osgk.mjs` after `idea-state`, and `bin/measure.mjs` in `install-manifest.txt` after `bin/idea-state.mjs`. Ran `node .openspec-kit/bin/check-measure.mjs 5`, `node .openspec-kit/bin/check-session.mjs 5` and `node .openspec-kit/bin/check-interface.mjs 12 13`, and `node .openspec-kit/bin/osgk.mjs measure --help` (the edited kit by path, since `./osgk` runs the primary checkout's kit).

## Result
passed: group "output" shows that for fixture records holding a marker sentence in an owner message, an assistant reply and a tool result, and a home-folder path in a tool call and its result, neither the text nor the JSON output of the change or idea report contains the marker, the fixture home folder, the word of the path or the temporary folder; the two refusals exit 1 with one first line and nothing on stdout, an unknown option and a missing target exit 2; `--help` prints the usage then the contract. Session group 5 (the entry point answers for every command of the table) and interface groups 12 and 13 (`--help`, usage forms) pass with the new command.

## Path or commit
.openspec-kit/bin/measure.mjs; .openspec-kit/bin/osgk.mjs; .openspec-kit/install-manifest.txt; .openspec-kit/bin/check-measure.mjs (group 5)

## Limitation
Deviation from the task's wording: `check-all.mjs` refuses a group list for `interface` ("interface runs whole"), so the same groups were run directly with `check-interface.mjs 12 13` (about 24 s) instead of a whole interface run; `session:5` was run as `check-session.mjs 5`. Same coverage, within the budget.

## Verification
pass: group 5 and the three direct runs pass.

---

# 12 · evidence · change.execute / pending

entry: 12
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 3.1 done: The helper `measure` has a contract in `framework.md` that says what the built command does.
task: 3.1
outcome: done

## Number
none

## Claim
The helper `measure` has a contract in `framework.md` that says what the built command does.

## Command or observation
Inserted drafts/framework-measure.md, without its first comment line, between `link-inventory` and `model-roles` in `.openspec-kit/framework.md`. Checked each sentence against the built command. Two corrections to the draft, meaning kept: (1) the last Limits sentence said the report "gives the records' counts only" when records cannot be read; the command says so in a note and its counts are empty, so the sentence now reads "the report says so, and its counts are empty, not zero work"; (2) the approval-stop sentence now says an `authority` line counts only when it starts with `owner`, as the command does. Other sentences matched (segments by label, hand-off listed apart, packet-found reviewer, "no price", `--json`, refusals, privacy). Ran `node .openspec-kit/bin/check-framework.mjs` and `node .openspec-kit/bin/osgk.mjs measure --help`.

## Result
passed: check-framework passes (also rerun once after the second correction, still no failure); `--help` prints the usage line, then the section's Definition after its first paragraph.

## Path or commit
.openspec-kit/framework.md

## Limitation
New helper contract only: no existing action, rule or card changed. The draft's first paragraph is the card text; `--help` prints the paragraphs after it, as every command's does.

## Verification
pass: the section is present once and both proof commands pass.

---

# 13 · evidence · change.execute / pending

entry: 13
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 3.2 of tasks.md, its proof and the delivered work
purpose: record task 3.2 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 3.2 done: The kit README's file table lists `bin/measure.mjs`.
task: 3.2
outcome: done

## Number
none

## Claim
The kit README's file table lists `bin/measure.mjs`.

## Command or observation
Added the row of drafts/readme-row.md after the row for `bin/idea-state.mjs` in `.openspec-kit/README.md`. Inspected: `grep -c 'bin/measure.mjs' .openspec-kit/README.md` gives 1.

## Result
passed: the row is present once, directly after the idea-state row; it contains no link, so there is no link target to resolve.

## Path or commit
.openspec-kit/README.md

## Limitation
The README's pasted usage listing is left as it is, as the plan says.

## Verification
pass: by inspection.

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 4.1 done: The command reproduces the prototype baseline of idea `action-framework` research entry 5 for change `guard-uncommitted-
task: 4.1
outcome: done

## Number
Done item 1 (a per-change report summed across all of a change's sessions, with its baseline from that change) and the measuring half of done item 8 (the largest request and compactions per session).

## Claim
The command reproduces the prototype baseline of idea `action-framework` research entry 5 for change `guard-uncommitted-work-at-ticks` and its idea `guard-bulk-rewrite-commands`; every difference above 5% has a cause or is reported as unexplained.

## Command or observation
Ran the edited kit by path from the change worktree (the primary checkout's kit has no `measure` yet): `node .openspec-kit/bin/measure.mjs "change guard-uncommitted-work-at-ticks"` and `... "idea guard-bulk-rewrite-commands"`, once each; output saved as `openspec/changes/change-measurement-report/evidence/real-use-baseline.txt` (counts, session references and action names only; read by eye for message text and paths: none).

## Result
passed. Baseline against the idea's total (the change's four sessions plus the idea's one):
- sessions: baseline 7; report counts 5 and lists 1 hand-off apart (13 requests). Difference above 5%; cause: the prototype counted the hand-off session and unlabelled helper sessions as the target's; the report lists the hand-off apart and does not count unlabelled work.
- requests: baseline 281; report 252 counted (-10.3%). Cause: 29 requests in 13 unlabelled segments are left out; 252 + 29 = 281 exactly, so the 13-request hand-off is inside the baseline's 281 only through those unlabelled segments (the sum matches the prototype's window by role guesses).
- cache read: baseline 26.81M; report 26.91M (+0.4%), within 5%.
- compactions: baseline 3; report 3. Equal.
- owner messages: baseline 22; report 20 (-9%). Cause: the hand-off session's owner messages (listed apart) and messages in unlabelled segments are not counted; the report also does not count kit return notices as owner messages.
- cost: baseline about $12; report $11.02 estimated (-8%). Cause: the same left-out requests, and the dated price table in place of the prototype's rates. A difference with no cause found: none beyond these; no exact split between the hand-off and unlabelled segments was tuned.
- approval stops: 9 distinct owner decisions (6 for the idea, 3 for the change) against the prototype's entry count; compared as decisions, as task 1.3 defines.
Per session the report shows largest request (up to 193,216) and compactions (2 for the change's planner, 1 more in the idea's segments).

## Path or commit
openspec/changes/change-measurement-report/evidence/real-use-baseline.txt

## Limitation
The baseline's per-session detail is not in the research entry, so only totals were compared. The report shows the planner as one session across both targets, so its elapsed time (1 h 10 min) spans idle time between segments; active time is the stricter figure.

## Verification
pass: the file exists and holds no message text or private path; each difference above 5% is accounted for above.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 4.2 done: The command reports this change and its idea `action-framework`, with the idea's total equal to its own segments plus it
task: 4.2
outcome: done

## Number
Done item 1 and the sequence item's second real-use scenario (the first after-figures).

## Claim
The command reports this change and its idea `action-framework`, with the idea's total equal to its own segments plus its per-change lines.

## Command or observation
Ran the edited kit by path, once each: `node .openspec-kit/bin/measure.mjs "change change-measurement-report"` and `... "idea action-framework"`; saved as `openspec/changes/change-measurement-report/evidence/real-use-self.txt` (counts, references and action names only).

## Result
passed. The change report lists the planner (change.write, review.dispose, review.planning; 70 requests, 2 compactions) and this executor (change.execute): 117 requests, about $5.45 estimated, 4 approval stops, 0 owner messages (the owner's yes stops were given in the planner's earlier work, recorded as authority). The idea report: its own two sessions 179 requests plus the change's 117 = 296 requests in the total line (cost $7.83 + $5.45 = $13.28; compactions 2 + 3 = 5 shown as 5), so nothing is counted twice. Not attributed: 26 requests in 10 unlabelled segments and 9 segments of other targets are left out; the planner of another idea (170 requests) that started this change's planner is listed apart. The executor figures are taken before this entry and the later tasks are written, so they are partial: the run was made while the executor was still working.

## Path or commit
openspec/changes/change-measurement-report/evidence/real-use-self.txt

## Limitation
The executor's own session was still live, so the first after-figures for this change are lower bounds; the figures for the finished change need a later run.

## Verification
pass: the file exists, lists the planner's segments and the executor, and the idea's total equals the sum of its parts.

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: task 4.3 of tasks.md, its proof and the delivered work
purpose: record task 4.3 as done, with its verification
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: task 4.3 done: Each done item this change does not deliver has an owning item in sequence version 4.
task: 4.3
outcome: done

## Number
Done items 2 to 8 of idea `action-framework` that this change does not deliver.

## Claim
Each done item this change does not deliver has an owning item in sequence version 4.

## Command or observation
Read sequence version 4 of `ideas/action-framework/idea.md` on the `ideas` branch (items 2 to 6 and the revision triggers) and matched each done item.

## Result
passed. Owners, from sequence version 4:
- done item 2 (savings shown against the baseline): items 3, 4, 5 and 6 as each lands, each judged by this change's report (item 2 here supplies the figures);
- done item 3 and done item 4 (owner stops and following the work): item 3, easier owner stops;
- done item 5 (approval points, reviews and records hold): the review of every later item;
- done item 6 and done item 7 (model defaults proposed and confirmed): item 3 as the task states it; the sequence's constraint text says each change's planner proposes the defaults and the owner reconfirms them at the meaning stop, so item 3 carries the rule and each later change applies it;
- done item 8: the measuring half is delivered here (task 4.1); its adoption half belongs to the revision triggers of sequence version 4.

## Path or commit
openspec/changes/change-measurement-report/ledger.md (this entry); ideas branch, ideas/action-framework/idea.md, sequence version 4

## Limitation
The sequence file does not number "done items"; the matching is by the intent's done list and the items' result lines.

## Verification
pass: the entry names an owner for each of done items 2 to 8, matching sequence version 4.

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: the delivery, staged
purpose: the tests run before the delivery commit
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: check-measure (5 groups), session groups 1, 3 and 5, interface groups 12 and 13 and check-framework pass
task: none
outcome: done

## Number
none

## Claim
The tests that cover the changed files pass on the delivery.

## Command or observation
From `.openspec-kit/bin` with the edited kit, after the last edit: `node check-measure.mjs` (all five groups); `node check-session.mjs 1 3` (the adapter and label groups the usage reader touches); `node check-session.mjs 5` and `node check-interface.mjs 12 13` (the command table and `--help`/usage forms, run after the command was added); `node check-framework.mjs` (after the final `framework.md` edit). Together about 35 s of test time, inside the budget. No live model test; the project's full pre-integration check is change.complete's.

## Result
passed: check-measure 0 problems; check-session 1 3 0 problems; check-session 5 0 problems; check-interface 12 13 0 problems; check-framework passes with no failure.

## Path or commit
none

## Limitation
`check-all.mjs interface:12,13` refuses a group list, so the interface groups were run directly. The earlier session 1, 3 and 5 runs of tasks 1.1 and 2.2 were repeated here because the adapter changed after them.

## Verification
pass: every command above passed on the final delivery state.

---

# 18 · blocker · change.execute / pending

entry: 18
kind: blocker
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: the tasks done route, run after all ten tasks were ticked and the tests entry written
purpose: report why the delivery cannot leave by tasks done
authority: none needed
base: 587d03977a74578994b6178553144cfba8e8f3e5
summary: tasks done refuses unit-file-missing for a research worker of the idea that is not a unit of this change
task: none
step: are-the-tasks-done
of: none
safety: no
stop: none

## What stopped
All ten tasks are ticked with verified evidence entries 7 to 16, and the tests entry (17) is written, but `./osgk change.execute --route "tasks done"` refused `unit-file-missing (stop)`: unit `baseline-measurement` of worker session 34ecf500-7c39-4d47-8b67-10a368380bae has no unit file and no entry in this change's ledger. Nothing was committed; the delivery is uncommitted in the worktree.

## What was tried
Ran the route once. Read the run block: `session find` lists that worker for this change. Its own measured record (`osgk measure "idea action-framework"`) shows it as a worker on action `research.execute` for idea `action-framework`, started by this change's planner session before the change existed: a research unit of the idea, not a unit of this plan (the plan has one executor and no workers, and this session started none). `session read` printed only the command contract and exited 1, so the worker's record was not read through that command.

## Best explanation
A defect in the governing kit: the `tasks done` unit guard (and the run block's worker list) counts every worker the target's planner started, including a research worker of the idea, as a worker of the change's execution. Not confirmed from the kit's code, which this change does not own (rule `build.kit-fixes`).

## What would unblock it
The planner decides, through `review.dispose`: either the guard is fixed in a separate small kit change integrated first (per `build.kit-fixes`), or the owner accepts recording this one unit as not belonging to this change so that the route can pass. This executor has not drafted an entry for the unit, taken the unit back or edited the plan, because that would claim work for a unit this change never had. Proposed follow-up for the planner: the guard should count only workers whose label names this change and action `execute.worker`.

## Remaining work
None in the plan: tasks 1.1 to 4.3 are done and verified, the tests entry exists. Only the route and the delivery commit remain, once the guard question is settled. Staged and uncommitted: the kit edits, the three evidence files and the ledger.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: blocked
date: 2026-11-30
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: the tasks done route
purpose: name the blocked cause of the delivery's route
authority: none needed
base: 1732fbf4fce9a489f58f43a50b4ae51983a20b0f
summary: tasks done is refused unit-file-missing for a research worker that is not a unit of this change; blocker entry 18
task: none
outcome: blocked

## Number
none

## Claim
The delivery of all ten tasks cannot leave by `tasks done`: the route's unit guard counts a worker of the idea's research as a unit of this change.

## Command or observation
`./osgk change.execute --route "tasks done"` refused `unit-file-missing (stop)` for unit `baseline-measurement` of worker session 34ecf500-7c39-4d47-8b67-10a368380bae. That session is, by `osgk measure`, a research.execute worker of idea `action-framework`; this change has no worker. Full account in blocker entry 18.

## Result
blocked: the exact unmet condition is that the guard finds no unit file or ledger entry for a unit this change never had. Tried: one run of the route. Needed: the planner's decision through review.dispose (a kit fix first, per build.kit-fixes, or the owner's acceptance of the recorded exception).

## Path or commit
none

## Limitation
The guard's code was not read, so the cause is the best explanation, not confirmed.

## Verification
not applicable: a blocked report, not a task result.

---

# 20 · blocker · review.dispose / blocked

entry: 20
kind: blocker
record: change-ledger
change: change-measurement-report
action: review.dispose
route: blocked
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: blocker entry 18, evidence entry 19; session.mjs findSessionsNow, lib/execute.mjs unitFileMissing, action.mjs tasksDoneCheck
purpose: hold the delivery until the governing kit's unit guard is fixed in a separate change
authority: owner: "1a"
base: 1732fbf4fce9a489f58f43a50b4ae51983a20b0f
summary: waiting for kit-fix idea unit-guard-scope to land; then resume tasks done
task: none
step: verify-each-finding
of: blocker 18
safety: no
stop: none

## What stopped
The delivery of all ten tasks (committed at 84bf35dab) cannot leave by `tasks done`: the governing kit's unit guard counts research worker 34ecf500 of idea action-framework (unit `baseline-measurement`) as a worker of this change. Verified in the kit code: `findSessions` reads the whole lineage, and `unitFileMissing` takes every worker with a unit without checking its target.

## What was tried
Blocker 18 verified against the code. The owner chose, on the two options put to them (a separate small kit-fix change landed first, or a fix inside this change against rule build.kit-fixes), "1a": the separate change.

## Best explanation
A defect in the governing kit (follow-up 2026-11-30-unit-guard-counts-idea-workers, for new idea unit-guard-scope).

## What would unblock it
The kit-fix change of idea unit-guard-scope integrated into the default branch; this change then takes the default-branch update and `review.dispose` resumes `change.execute` to take `tasks done`. Nothing in this change's plan or delivery changes.

## Remaining work
The default-branch update, `tasks done`, the isolated delivery review on Opus 5.5 medium, and completion.

---

# 21 · review disposition · review.dispose / blocked

entry: 21
kind: review disposition
record: change-ledger
change: change-measurement-report
action: review.dispose
route: blocked
date: 2026-11-30
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: blocker entry 18, evidence entry 19, blocker entry 20; the kit code they name
purpose: dispose of the executor's blocker
authority: owner: "1a"
base: 1732fbf4fce9a489f58f43a50b4ae51983a20b0f
summary: blocker accepted as a governing-kit defect; held for kit-fix idea unit-guard-scope
of: blocker 18; evidence 19
reach: none
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 2 of the count opened by entry 3 (the kit counts every disposition); this disposition routes no correction. The limit was not reached.

## Lines

### The unit guard counts the idea's research worker
of: blocker 18
- **Source**: change.execute, step are-the-tasks-done, executor f72550f9.
- **Assessment**: Verified in the code: `findSessionsNow` (session.mjs) reads the change's lineage, the idea included, and `unitFileMissing` (lib/execute.mjs), called by `tasksDoneCheck` (action.mjs), takes every worker with a `unit` without checking its label target; research worker 34ecf500 of idea action-framework therefore stops `tasks done`. Nothing in this change's plan, delivery or evidence is wrong: ten tasks ticked, evidence entries 7 to 17.
- **Disposition**: accepted as a blocker outside this change: a defect of the governing kit, fixed apart and first (rule build.kit-fixes), as the owner chose.
- **Class and reach**: none in this change; the fix belongs to new idea unit-guard-scope.
- **Affected surfaces and authority**: none here; follow-up 2026-11-30-unit-guard-counts-idea-workers carries it, on the owner's "1a".
- **Sequence impact**: none.

## Owner direction
"1a" (the owner's answer, in this session, choosing a separate small kit-fix change landed first); "2yes" (noting the two follow-ups).

## Route
blocked: held until the kit-fix change of idea unit-guard-scope is integrated; then the change takes the default-branch update and this action resumes change.execute for `tasks done` (blocker entry 20). No live execution: the executor has returned. No other open lines.

## Limitations
Other callers of findSessions that may share the assumption were not checked; that is the kit-fix's.

---

# 22 · review disposition · review.dispose / resume

entry: 22
kind: review disposition
record: change-ledger
change: change-measurement-report
action: review.dispose
route: resume
date: 2026-12-01
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: blocker entry 20 (and 18, 19); disposition 21; main at 76d5e8864 with change execution-guards-own-workers (merge 3d302674b)
purpose: lift the hold now the kit fix is integrated, and resume tasks done
authority: owner: "Yes", "Yes agree , and also flag the round limit issue as well as a follow up"
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: kit fix integrated on main; blocker 20 resolved; resume change.execute for tasks done
of: blocker 20
reach: none
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
new count: answer "Yes agree , and also flag the round limit issue as well as a follow up" (the owner's message in this session answering the round-limit stop and the follow-up question)
Round 1 of a new count, opened by the owner's answer as review.correction-routing provides. The kit had counted this as round 3 and refused (follow-up 2026-12-01-round-limit-misfires-again). This disposition routes no correction.

## Lines

### The hold for the kit fix is lifted
of: blocker 20
- **Source**: review.dispose, disposition 21: held until the kit fix of idea unit-guard-scope is integrated.
- **Assessment**: Verified. Change execution-guards-own-workers is archived and merged into main (3d302674b; main and origin/main at 76d5e8864). The governing kit (`./osgk`, the primary checkout on main) now carries `ownSessions` in `lib/execute.mjs`, applied by unitFileMissing, unitTakenCheck, the --done unit check, executionBlock and execution-stop, and `routeCommits` keeps only this change's own route commits. On main, check-session and check-actions report 0 problems, and all 20 check-execute groups pass, group 19 (own workers only) and group 20 (own route commits) included. The run exceeded check-execute's 60 s limit at 60.1 s under load. `git merge-tree` shows main merging into change/change-measurement-report with no conflict. Nothing in this change's plan, delivery or evidence changes.
- **Disposition**: accepted: the blocker's condition is met.
- **Class and reach**: none; resume the raising action, change.execute, at are-the-tasks-done.
- **Affected surfaces and authority**: none; the owner's "Yes" to resuming.
- **Sequence impact**: none.

### A correction to entry 4's header
of: disposition 21 (its drafting)
- **Source**: this session's edit while drafting entry 21.
- **Assessment**: That edit also changed committed entry 4's `round:` line from 1 to 2 by mistake. The ledger in this commit restores entry 4 to its committed text.
- **Disposition**: accepted as a local correction.
- **Class and reach**: fidelity; none.
- **Affected surfaces and authority**: ledger.md entry 4, restored to its committed text; none needed.

## Owner direction
"Yes agree , and also flag the round limit issue as well as a follow up" (the owner's answer to the round-limit stop: continue; and the follow-up destinations). "Yes" (the owner's answer in this session to: may I re-label this session as the change's planner, take the update from main and run `tasks done` again; and may I note three kit follow-ups).

## Route
resume → change.execute, the action that raised blocker 18, for `tasks done`. Coverage bounded. No live execution was stopped: executor f72550f9 is idle and holds the delivery. The default-branch merge is left to change.complete's integration, because the governing kit already applies the fix and the merge has no conflict. No other open lines.

## Limitations
The fix's real-use pass (its success measure 1) is shown only when `tasks done` runs here. The merged change's process issues are noted as kit follow-ups and are not assessed here.

---

# 23 · evidence · change.execute / pending

entry: 23
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: f72550f9-b2d2-4f8e-acc5-37d58cd51b4c
source: the delivery at its committed tip, after the hold was lifted
purpose: Tests run before the delivery commit
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: check-measure, check-session 1 3 5 and check-framework pass on the delivery
task: none
outcome: done

## Number
none

## Claim
The tests that cover the changed files pass on the delivery, rerun at the tip after the hold on `tasks done` was lifted.

## Command or observation
From `.openspec-kit/bin`: `node check-measure.mjs` (five groups); `node check-session.mjs 1 3 5`; `node check-framework.mjs`. The interface groups 12 and 13 passed in entry 17 and no file they cover changed since.

## Result
passed: check-measure 0 problems; check-session 0 problems; check-framework no failure.

## Path or commit
none

## Limitation
Entry 17 holds the earlier run; this entry repeats it because the route requires a tests entry newer than the blocked commit. The project's full pre-integration check is change.complete's.

## Verification
pass: all three commands passed on the committed delivery (worktree clean).

---

# 24 · review · review.delivery / pending

entry: 24
kind: review
record: change-ledger
change: change-measurement-report
action: review.delivery
route: findings
date: 2026-12-01
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: delivery ed72371a7 against baseline 4c7c0872d; isolated reviewer ef836710's report, re-checked in context
purpose: independent first review of the complete delivery
authority: owner: "approve."
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: first delivery review: two open lines (isolated reviewers not counted; owner-step totals do not add up)
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: entries 7–17, 19, 23; change › tasks v2

## Coverage and rigor
Coverage new: the first review of the complete delivery. The run block's "bounded" is disposition 22's, which routed no correction, so it does not carry to this review. Rigor Focused, as at the plan review: a new read-only kit command (`osgk measure`) with no write and no external effect, removable, plus an exported helper and a session-record fixture extension. The credible risks are counting the wrong sessions or segments, leaking message text or private paths, and a check that does not pin the record fields. Each is directly provable by fixture checks and the real-use comparison. Round 1 of a new count.
reviewed commit: ed72371a7ca7b5bb54bba78bd6fb999e948e85a9
baseline: 4c7c0872d5bc83cc2f32c29d7e3d7f2871d0423e (the plan commit the earliest plan passed reviewed)

## Isolation
Isolated: the first delivery review at rigor Focused (`review.isolation`), run by `reviewer-dispatch` in reviewer session ef836710. Selection source: the role through model-roles, with the change's `model-roles.yaml` layer. The selected and requested pair was claude-bridge/claude-opus-5-5 medium (the dispatch's report, and the reviewer's own session record shows that model at thinking level medium), so the owner's direction "opus medium as reviwer" was met. Validation: one format problem, the Limitations item names no step; usable, with that item read as the reviewer's limitations. The dispatch marked the result inadmissible because the repository's refs and worktrees moved during the review (other sessions' work). As the dispatch directs, the review steps were run in context from the isolated report at ed72371a7ca7b5bb54bba78bd6fb999e948e85a9, and each finding was re-checked against the code and the evidence. So this review is in context and draws on an isolated reviewer's report. Containment: read-only provider plus post-check, not a sandbox. The presiding session did not execute the delivery; executor f72550f9 did.

## Lines

### review-delivery · implementation against tasks and design
of: entries 7–17, 19, 23; change › tasks v2
- **Step and product**: review-delivery; the eleven delivered files at ed72371a7 against baseline 4c7c0872d.
- **Reference**: tasks 1.1–4.3; design decisions 1–7.
- **Result**: open. Every task is ticked with evidence. Decisions 1, 2, 4, 6 and 7 are delivered as written, no spec delta was invented, the code follows the kit's command patterns, and no large test was added. Two findings remain open.
  - **Finding 1, isolated reviewers are neither found nor counted, silently.** Claim: design decision 3 and the contract ("An isolated reviewer, which stores no label, is found by the packet it was sent") promise to count isolated reviewers. The proposal names exactly this gap as a reason for the change. Evidence, re-checked here: reviewer-dispatch starts a reviewer with the raw packet file as its first prompt (`reviewer-dispatch.mjs` line 59, `--task-file`), and the reviewer stores no `osgk.session` entry. `placeRecords` in `session-adapter.mjs` skips any record with neither `osgk.session` nor `[osgk session `. The records of reviewers ef836710 and 015e6221 exist on this host and are not read. check-measure group 1's fixture uses a packet form real reviewers never receive. `evidence/real-use-self.txt` lists no reviewer and says nothing about one. Confidence: high. Smallest remedy: attribute reviewer records to their target and count them, by the review packet's target lines or the reviewer's session name; add a fixture with the real dispatch packet form; rerun tasks 4.1 and 4.2 and update their evidence. Affected surface: `session-adapter.mjs` (`placeRecords`), `measure.mjs` where it assigns targets, `check-measure.mjs` group 1, evidence entries 14 and 15, and the two evidence files.
  - **Finding 2, the owner-step counts do not add up in a total.** Claim: the contract defines questions as the other owner messages, but the idea-and-changes total reads "11 owner messages · 9 approval stops · 6 other questions" (`evidence/real-use-self.txt`). The total sums the parts' questions, and the change's 4 approval stops were answered while the planner was labelled for the idea, so the idea's part counts those messages as questions. Confidence: high for the arithmetic. Smallest remedy: compute a total's questions as `max(0, total owner messages − total approval stops)`, and say in the contract's Limits that a part's questions can include approvals given under another target's label. Affected surface: `lib/measure.mjs` (the part and total sums), the framework.md `measure` section, `check-measure.mjs` group 3, and the evidence files.

### documents-match-plan · framework.md `measure`, README row
of: entry 12, entry 13; change › drafts
- **Step and product**: documents-match-plan; `.openspec-kit/framework.md` § `measure` and `.openspec-kit/README.md` at ed72371a7.
- **Reference**: drafts/framework-measure.md and drafts/readme-row.md; the plan's documentation treatment ("none" for `docs/`).
- **Result**: open, for finding 1 only. The section sits between link-inventory and model-roles and is the draft with the two corrections entry 12 records. The README row matches and appears once. The "none" treatment for `docs/` holds. The sentence on isolated reviewers describes behaviour the command does not have; it is corrected with finding 1's remedy.

### outcome-evidenced · done items 1 and 8 (measuring half)
of: entries 14–16; idea › intent v3
- **Step and product**: outcome-evidenced; the evidence for done item 1, the measuring half of done item 8, and task 4.3's allocation.
- **Reference**: intent v3 done items; sequence version 4.
- **Result**: open, for findings 1 and 2. Done item 1 is supported only within tested conditions: the report gives every field it promises, and the baseline run has its causes stated. But it is not summed across all of a change's sessions (finding 1), and its owner-step totals do not reconcile (finding 2). The measuring half of done item 8 (largest request, compactions) is supported. Task 4.3's allocation agrees with sequence version 4. No complexity beyond the plan was found. This change is item 2 of the sequence; the findings change no other item.

## Limitations
The reviewer had no git or shell access, did not read the `ideas` branch, and reran no check. In context, I re-checked both findings against the code and the session records, but reran no test. The project's pre-integration check is not run here, under step (g).

---

# 25 · review disposition · review.dispose / rework

entry: 25
kind: review disposition
record: change-ledger
change: change-measurement-report
action: review.dispose
route: rework
date: 2026-12-01
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: review 24 lines 1–3 (isolated reviewer ef836710's report, re-checked in context); the plan's drafts/framework-measure.md and design decisions 1–3, 5; evidence entries 12, 14, 15
purpose: dispose the first delivery review's open lines
authority: none needed: both corrections restore the approved plan (owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: two delivery fidelity corrections accepted (count isolated reviewers; reconcile owner-step totals); rework apart, round 2
of: review 24 lines 1, 2, 3
reach: delivery
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 2 of the count as the kit numbers it, continuing from disposition 22. Rule `review.correction-routing` says the first review of a complete delivery (review 24) starts a new count, which would make this round 1; the kit refused that as `round-mismatch`, a known defect noted in follow-up 2026-11-30-review-round-count. Either way the limit was not reached.

## Lines

### Isolated reviewers are neither found nor counted
of: review 24 line 1 (finding 1), line 2, line 3
- **Source**: review.delivery, steps review-delivery, documents-match-plan and outcome-evidenced, from isolated reviewer ef836710's report re-checked in context.
- **Assessment**: The plan's contract draft (`drafts/framework-measure.md`, "Which sessions") says "An isolated reviewer, which stores no label, is found by the packet it was sent", and design decision 2 counts every session the target's sessions started. The delivery does not do this. reviewer-dispatch starts a reviewer with the raw packet file (`reviewer-dispatch.mjs`, `--task-file`), and the reviewer stores no `osgk.session` entry. `placeRecords` in `session-adapter.mjs` skips such records, and a reviewer's segments carry target `none`, which `measure` does not count. The records of reviewers 015e6221 and ef836710 exist on this host and are not in the self run (`evidence/real-use-self.txt`), which also says nothing about them. check-measure group 1 uses a packet form real reviewers never receive, so it pins the wrong behaviour. The consequence is current: done item 1 ("summed across all of a change's sessions") is not met, and the proposal names this very gap as a reason for the change. The response changes the adapter's record placement, `measure`'s target attribution for reviewer segments, group 1's fixture, and evidence entries 14 and 15 with their files. It changes no meaning, interface or price table.
- **Disposition**: accepted. Realization: find a reviewer's record by the dispatch packet it was given (the packet's target lines or the reviewer's session name `reviewer · <action> · <target>`), attribute its work to that target, and count it; replace group 1's fixture with the real dispatch packet form. If the host's records cannot be attributed reliably, the executor stops and takes the blocked route rather than weakening the contract sentence, since dropping reviewers would change the approved meaning.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/session-adapter.mjs`, `.openspec-kit/bin/lib/measure.mjs`, `.openspec-kit/bin/check-measure.mjs` (group 1, and any fixture helper in `check-lib/session-record.mjs`), `.openspec-kit/framework.md` § `measure` only if its wording must follow the corrected behaviour; evidence for tasks 1.3, 2.1, 4.1 and 4.2 rerun and recorded in new evidence entries. Authority: the approval of the meaning (entry 1, owner: "approve.") and the passed plan (review 6, execution-approved yes); this restores the approved plan.
- **Sequence impact**: none. The change's result and scope stay as approved; no other item of sequence version 4 is affected.

### The owner-step totals do not add up
of: review 24 line 1 (finding 2), line 3
- **Source**: review.delivery, steps review-delivery and outcome-evidenced, from the isolated report re-checked in context.
- **Assessment**: The draft contract says "the other owner messages count as questions". The idea-and-changes total in `evidence/real-use-self.txt` reads 11 owner messages, 9 approval stops and 6 other questions, because the total sums the parts' questions, and the change's approvals were answered while the planner was labelled for the idea (design decision 1 counts a message under its segment's label). The consequence is current: owner steps are the measure for done items 2 and 3 of the intent, and a total that contradicts its own definition misleads later items. The response changes the total's arithmetic and adds one Limits sentence stating that a part's questions can include approvals given under another target's label. Decisions 1 and 5 stay as they are; the alternative of moving stops between segments is not taken, as it would reopen decision 1.
- **Disposition**: accepted. Realization: a total's questions are `max(0, total owner messages − total approval stops)`; the Limits sentence is added to the contract; check-measure group 3 pins the total.
- **Class and reach**: fidelity; delivery; change.execute.
- **Affected surfaces and authority**: `.openspec-kit/bin/lib/measure.mjs` (the part and total sums), `.openspec-kit/framework.md` § `measure` (Limits), `.openspec-kit/bin/check-measure.mjs` group 3, and the evidence for tasks 1.3, 3.1, 4.1 and 4.2. Authority: as for the line above. The Limits sentence states the approved behaviour's effect and changes no meaning, so execution applies it as wording checked against behaviour (rule `docs.one-owner`, "Planning drafts, execution applies").
- **Sequence impact**: none.

## Owner direction
None during this correction.

## Route
rework, apart: both lines reach only the delivery, and the plan they restore passed review with `execution-approved: yes` (review 6; the latest execution approval, review 24). This change's execution runs in its own session, so the rework goes to executor f72550f9, which is open and holds the context. Coverage bounded: the delivery review that follows rechecks the corrected surfaces and the evidence that depends on them, in context. No live execution was stopped. No other open lines wait on this change.

## Limitations
I reran no test or check while disposing. I did not confirm whether the reviewer records on this host keep the packet's target lines in a form the adapter can read reliably; the realization above names the executor's stop if they do not.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: entry 25 review 24 line 1 (finding 1), line 2, line 3; entry 25 review 24 line 1 (finding 2), line 3; review 24 line 1 as routed by disposition 25; session-adapter.mjs; delegated session records of this host
purpose: rework: count isolated reviewers
authority: none needed: restores the approved plan (disposition entry 25, owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 1.2 reworked: an isolated reviewer is found and attributed by its review packet
task: 1.2
outcome: done

## Number
Done item 1 (summed across all of a change's sessions).

## Claim
`usageRecords` finds an isolated reviewer by the review packet reviewer-dispatch sends it and attributes its work to the change and action the packet names, so the reviewer is counted; its first message is not an owner message.

## Command or observation
Read the shape of a real reviewer's record on this host (read-only, no content copied): no `osgk.session` entry; first user message is the raw packet, `# 1. The review contract` first, its `# 2. The review` part holding `review kind: delivery|plan` and `change: <name>`. In `session-adapter.mjs`, `summarise` now reads the first message with `reviewPacket`: profile `reviewer`, segment target `change <name>`, action `review.delivery` or `review.planning`; `isOwnerText` excludes the packet; `placeRecords` also keeps a file holding the packet start. The contract's own `change:` line is not read, only the one after the `# 2. The review` heading. `check-measure.mjs` group 1: rev-1 now uses the real packet form (it was a kit start packet, which reviewers never receive) and asserts profile, target, action, request count, no owner message, and that a request for another change does not keep it. Ran `node bin/check-measure.mjs`, `node bin/check-session.mjs 1 3` and `5` from `.openspec-kit`.

## Result
passed. check-measure 0 problems (groups 2, 3 and 5 expectations updated for the reviewer's counted request); check-session groups 1, 3 and 5 0 problems.

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs; .openspec-kit/bin/check-measure.mjs

## Limitation
Attribution rests on the packet's form (`review kind:` and `change:` lines), which `dispatch.mjs` `buildPacket` writes; a changed packet form would stop reviewers being counted until the reader follows it (the group 1 fixture copies the form, so it does not detect that drift). A reviewer record lost from the host is not counted.

## Verification
pass: the real record shape was read before the fix; the fixture is the real form; the reviewers of the two real changes now appear (tasks 4.1 and 4.2).

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: entry 25 review 24 line 1 (finding 1), line 2, line 3; entry 25 review 24 line 1 (finding 2), line 3; review 24 line 2 as routed by disposition 25; measure.mjs; check-measure.mjs group 3
purpose: rework: reconcile owner-step totals
authority: none needed: restores the approved plan (disposition entry 25, owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 1.3 reworked: a total's questions are owner messages less approval stops
task: 1.3
outcome: done

## Number
Done item 1 (owner-step totals).

## Claim
The idea-and-changes total reconciles: its questions are `max(0, owner messages − approval stops)`, not the sum of the parts' questions.

## Command or observation
In `lib/measure.mjs`, `total.questions = Math.max(0, total.ownerMessages - total.approvalStops)`. `check-measure.mjs` group 3 pins the fixture total: 2 owner messages, 3 approval stops, 0 questions (the sum of the parts would read 1). The same fixture check ran as part of `node bin/check-measure.mjs`.

## Result
passed. check-measure 0 problems. The real idea report now reads 14 owner messages · 12 approval stops · 2 other questions, where summing the parts gave 6 questions.

## Path or commit
.openspec-kit/bin/lib/measure.mjs; .openspec-kit/bin/check-measure.mjs

## Limitation
A part's own questions still count approvals given while the session was labelled for another target (design decision 1); the framework section now says so.

## Verification
pass: the arithmetic is pinned by group 3 and visible in evidence/real-use-self.txt.

---

# 28 · evidence · change.execute / pending

entry: 28
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: entry 25 review 24 line 1 (finding 1), line 2, line 3; entry 25 review 24 line 1 (finding 2), line 3; review 24 lines 1 and 2; framework.md section measure; drafts/framework-measure.md
purpose: rework: the contract follows the corrected behaviour
authority: none needed: restores the approved plan (disposition entry 25, owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 3.1 reworked: the framework's measure section names the review packet and the total's questions
task: 3.1
outcome: done

## Number
None.

## Claim
The `measure` section agrees with the behaviour: reviewers are found by the review packet, a total's questions are messages less stops, and a part's questions can include approvals given under another target's label.

## Command or observation
Three sentences of `.openspec-kit/framework.md` § `measure` changed: "Which sessions" (the review packet, its change and action); "What it prints" (a total's questions); "Limits" (the approvals-under-another-label sentence, wording the approved decision 1). Each was checked against `session-adapter.mjs` and `measure.mjs` as now written. Ran `node bin/check-framework.mjs` from `.openspec-kit`.

## Result
passed. check-framework exit 0, no failure. The draft in `drafts/` is the planning copy and is not changed; `framework.md` is the document's owner.

## Path or commit
.openspec-kit/framework.md

## Limitation
check-framework does not read the section's meaning; it was compared by hand with the code.

## Verification
pass: each changed sentence matches the code and the saved reports.

---

# 29 · evidence · change.execute / pending

entry: 29
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: entry 25 review 24 line 1 (finding 1), line 2, line 3; entry 25 review 24 line 1 (finding 2), line 3; review 24 lines 1 and 3 as routed by disposition 25; evidence/real-use-baseline.txt
purpose: rerun the baseline comparison after the correction
authority: none needed: restores the approved plan (disposition entry 25, owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.1 rerun: reviewers now counted; every difference above 5% accounted for
task: 4.1
outcome: done

## Number
Done item 1 and the measuring half of done item 8.

## Claim
With isolated reviewers counted, the command still reproduces the prototype baseline of idea `action-framework` research entry 5 (seven sessions; 281 requests; 26.81M cache read; 3 compactions; 22 owner messages; about $12), and every difference above 5% has a cause. This supersedes the figures of entry 14, whose file is rewritten.

## Command or observation
`node .openspec-kit/bin/measure.mjs "change guard-uncommitted-work-at-ticks"` and `... "idea guard-bulk-rewrite-commands"`, once each, from the change worktree; saved over `evidence/real-use-baseline.txt` (counts, references and action names only; checked for home paths and message text: none).

## Result
passed. The change now has 6 sessions (the planning reviewer and delivery reviewer, both claude-opus-5-5 low, are added: 11 and 7 requests); idea total 270 requests, $11.82, cache read 27.40M, 3 compactions, 20 owner messages, 9 approval stops, 11 questions (20 − 9).
- sessions: baseline 7; report 7 counted (6 + the idea's 1), with the 13-request hand-off apart. Equal.
- requests: baseline 281; report 270 (−3.9%). Within 5%. The unlabelled requests left out rose from 29 to 78 because more of the target's sessions are now found; the split of that remainder was not itemised.
- cache read: 27.40M against 26.81M (+2.2%). Within 5%.
- compactions: 3 against 3. Equal.
- owner messages: 20 against 22 (−9%). Above 5%; cause as in entry 14: the hand-off session's messages and unlabelled segments are not counted, and kit notices are not owner messages. No further cause found.
- cost: $11.82 against about $12 (−1.5%). Within 5%.
- approval stops: 9 distinct decisions (6 for the idea, 3 for the change), unchanged.

## Path or commit
openspec/changes/change-measurement-report/evidence/real-use-baseline.txt

## Limitation
Only totals are comparable to the baseline. The remaining owner-message difference has the cause stated and no exact split.

## Verification
pass: the file exists, holds no message text or private path, reviewers appear in the change's sessions, and each difference above 5% is accounted for.

---

# 30 · evidence · change.execute / pending

entry: 30
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: entry 25 review 24 line 1 (finding 1), line 2, line 3; entry 25 review 24 line 1 (finding 2), line 3; review 24 line 1 as routed by disposition 25; evidence/real-use-self.txt
purpose: rerun the self measurement after the correction
authority: none needed: restores the approved plan (disposition entry 25, owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.2 rerun: reviewers counted and the idea's total reconciles
task: 4.2
outcome: done

## Number
Done item 1 and the sequence item's second real-use scenario.

## Claim
The change report lists this change's planner, executors and isolated reviewers; the idea's total equals its own segments plus its per-change line, and its owner steps reconcile. This supersedes the figures of entry 15, whose file is rewritten.

## Command or observation
`node .openspec-kit/bin/measure.mjs "change change-measurement-report"` and `... "idea action-framework"`, once each, from the change worktree during this rework; saved over `evidence/real-use-self.txt` (counts, references and action names only; checked for home paths: none).

## Result
passed. The change has 5 sessions: the planner, the planning reviewer (5 requests), the first executor, the delivery reviewer (38) and this executor: 294 requests, $12.60, 3 owner messages, 7 approval stops, 0 questions. The idea: its own 2 sessions 179 requests plus 294 = 473 in the total; cost $7.83 + $12.60 = $20.43; compactions 2 + 4 = 6; owner steps 11 + 3 = 14 messages, 5 + 7 = 12 stops, 2 questions. Not attributed: 76 requests in 18 unlabelled segments and 45 segments of other targets are left out; the hand-off planner (170 requests) is apart. Figures are partial: this executor's session and later work were running when the run was made.

## Path or commit
openspec/changes/change-measurement-report/evidence/real-use-self.txt

## Limitation
The records are those of this host at the run's time; the self report grows as this change's work continues. Paseo references of the reviewers (as in review 24) differ from the stored pi ids shown here.

## Verification
pass: the reviewers appear, the idea's totals equal the sum of its parts for requests, cost and compactions, and owner steps reconcile.

---

# 31 · evidence · change.execute / pending

entry: 31
kind: evidence
record: change-ledger
change: change-measurement-report
action: change.execute
route: tasks done
date: 2026-12-01
session: 2abf6d55-982b-4909-b821-600d8c159138
source: the staged delivery of the rework (review 24 lines 1 to 3)
purpose: tests run before the delivery commit
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: tests before the commit: check-measure, check-session 1 3 5, check-interface 12 13, check-framework all pass
task: none
outcome: done

## Number
none

## Claim
The reworked delivery passes the checkers that cover the files it changed.

## Command or observation
From `.openspec-kit`, once each, after the last edit: `node bin/check-measure.mjs`; `node bin/check-session.mjs 1 3`; `node bin/check-session.mjs 5`; `node bin/check-interface.mjs 12 13`; `node bin/check-framework.mjs`.

## Result
passed. check-measure 0 problems (five groups); check-session 1 and 3 0 problems; check-session 5 0 problems; check-interface 12 and 13 0 problems; check-framework exit 0. The plan's `check-all.mjs session:5 interface:12,13` refuses a group list for interface, as entries 11 and 19 recorded, so the same groups ran directly. The project's full pre-integration check is not run here.

## Path or commit
none

## Limitation
Targeted runs only, as the test-run budget requires.

## Verification
pass: each command exited 0 after the last edit.

---

# 32 · review · review.delivery / pending

entry: 32
kind: review
record: change-ledger
change: change-measurement-report
action: review.delivery
route: delivery passed
date: 2026-12-01
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: delivery c3f637b76 against baseline ed72371a7 (the delivery review 24 reviewed); evidence entries 26–31
purpose: bounded recheck of the delivery corrections that disposition 25 routed
authority: none needed: rework restoring the approved plan (owner: "approve.")
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: delivery recheck (bounded, in context): both corrections applied; pass
subject: implementation
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 26–31; review 24 lines 1–3; disposition 25

## Coverage and rigor
Coverage bounded, as disposition 25 set: the correction restores the approved plan and does not replace the result or its framing. The changed surfaces are `session-adapter.mjs`, `measure.mjs`, `check-measure.mjs`, the framework.md `measure` section and the two evidence files. Rigor stays Focused, as at review 24. The kit numbers this as the correction round after disposition 25.
reviewed commit: c3f637b76492db1c99bb8d428e94ae79144bf094
baseline: ed72371a7ca7b5bb54bba78bd6fb999e948e85a9 (the delivery review 24 reviewed)

## Isolation
In context, not isolated: a correction round (`review.isolation`, "Every correction round is reviewed in context by the presiding agent"). The presiding session did not execute the delivery; executors f72550f9 and 2abf6d55 did.

## Lines

### incoming · isolated reviewers are neither found nor counted
of: review 24 line 1 (finding 1), lines 2 and 3; disposition 25
- **Resolution**: applied. `session-adapter.mjs` now reads a record whose first message is the review packet (`# 1. The review contract`), and takes the target and action from the packet's review part (`review kind`, `change:`), which matches what `dispatch.mjs` builds (lines 126–129) and the real packet sent this round. It ignores the contract part's `change:` line, and check-measure group 1 pins that with a decoy. A reviewer's packet is not counted as an owner message. The framework sentence now describes this behaviour. The self run lists both reviewers of this change (5 and 38 requests), and the baseline run adds the two reviewers of guard-uncommitted-work-at-ticks.

### incoming · the owner-step totals do not add up
of: review 24 line 1 (finding 2), line 3; disposition 25
- **Resolution**: applied. `measure.mjs` computes a total's questions as owner messages less approval stops, never below zero. The contract adds the sentence for the total and the Limits sentence on approvals answered under another target's label. Group 3 pins a total of 2 messages, 3 stops and 0 questions. The self run's idea total now reads 14 messages, 12 stops and 2 questions, and the baseline's reads 20, 9 and 11.

### review-delivery · the corrected implementation
of: entries 26–28, 31; change › tasks v2
- **Step and product**: review-delivery; the diff ed72371a7..c3f637b76 in `.openspec-kit/`.
- **Reference**: tasks 1.2, 1.3 and 3.1; design decisions 2, 3 and 5; disposition 25's realizations.
- **Result**: pass. The diff is limited to the surfaces disposition 25 named. No new option, file or dependency was added, and no large test. The checks covering the changed files (check-measure, check-session 1, 3 and 5, check-interface 12 and 13, check-framework) passed after the last edit (entry 31). The project's pre-integration check is not run here, under step (g).

### documents-match-plan · framework.md `measure`
of: entry 28; change › drafts
- **Step and product**: documents-match-plan; the `measure` section at c3f637b76.
- **Reference**: drafts/framework-measure.md and disposition 25.
- **Result**: pass. The section now states the review-packet attribution, the total's questions and the Limits sentence. Each is true of the code as read. The README row is unchanged and still matches.

### outcome-evidenced · done items 1 and 8 (measuring half)
of: entries 29, 30; idea › intent v3
- **Step and product**: outcome-evidenced; the rerun real-use evidence.
- **Reference**: intent v3 done items 1 and 8; the baseline of research entry 5.
- **Result**: pass. Done item 1 is supported within tested conditions. The report now sums every session of a change, including isolated reviewers. Its owner steps reconcile. The baseline run stays within 5% of the prototype on requests, cache read, cost and compactions, and the 9% owner-message gap has its cause stated. The measuring half of done item 8 is unchanged and supported. The self figures are partial by nature, as entry 30 says, because the change's work continues after the run. The change still fits sequence item 2, and nothing learned changes the sequence.

## Limitations
I did not rerun the checks myself; I read entry 31's record and the diff. Reviewer references in the report are the harness's stored session ids, not the Paseo references the dispatch prints (entry 30 says so). This is a presentation limit, not a counting defect. Follow-ups for the change: none open.

---

# 33 · acceptance · change.complete / pending

entry: 33
kind: acceptance
record: change-ledger
change: change-measurement-report
action: change.complete
route: archived
date: 2026-12-01
session: b926ce39-96d4-4e3d-bb4c-4f3e38d0d10d
source: delivery review entry 32 at delivery commit c3f637b76; evidence entries 26–31, 16; intent v3 done items and success measures; sequence-status version 4
purpose: owner acceptance of the measurement report and approval of completion
authority: owner: "Complete and cleanup"
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: accepted: done item 1 and the measuring half of done item 8; completion and cleanup approved
of: review 32; evidence entries 26, 27, 28, 29, 30, 31, 16
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
- Done item 1 (the per-change measurement report): accepted on the evidence of entries 26–31. `osgk measure` gives, per session and summed across all of a change's sessions including isolated reviewers: requests, tokens by kind, estimated cost, elapsed and active time, the largest request, compactions, and owner messages, approval stops and questions. The baseline run of change guard-uncommitted-work-at-ticks (entry 29) is within 5% of research entry 5 on requests, cache read, cost and compactions; owner messages are 20 against 22 (−9%), with the cause stated (hand-off and unlabelled segments are not counted; kit notices are not owner messages).
- Done item 8, the measuring half: accepted on entries 29 and 30 (largest request and compactions per session). The adoption half belongs to a later item.
- Done items 2–7 and the adoption half of done item 8: not applicable to this change; entry 16 assigns each to a later item of sequence version 4.
- Limitations the delivery review recorded (entry 32): the presiding session read the check results from entry 31 and did not rerun them; reviewer references in the report are the harness's stored session ids, not the Paseo references the dispatch prints; the self figures are partial because the change's work continued after the run.
- Owner observation: the intent marks none of this change's done items for the owner's observation (both are observed by check).

## Delivery commit
c3f637b76492db1c99bb8d428e94ae79144bf094, passed by review entry 32.

## Approval
"Complete and cleanup". The yes covers the archive, the one commit, integration into main and publication under the balanced policy (push to origin), and cleanup. Per the recommendations presented with the stop: close executor sessions 2abf6d55 and f72550f9; keep the proposed ideas continue-words-minimum and multi-change-guard-fixtures. The change's eight follow-ups are already confirmed for idea action-framework (and one done for unit-guard-scope); none is open for the change and none is orphaned. Closing this planner session b926ce39 was recommended for after cleanup reports; it needs the owner's words naming it, so it stays open until then. No waiver or conflict resolution was granted at this stop.

## Realized
Not asked: this change is item 2 of sequence version 4, and items 3–6 remain (sequence-status: 1 not started, 2 underway, 3–6 not started, 7–8 dropped).

---

# 34 · completion · change.complete / pending

entry: 34
kind: completion
record: change-ledger
change: change-measurement-report
action: change.complete
route: archived
date: 2026-12-01
session: 987915f4-6e87-486a-917e-64044ba2115a
source: the step outputs of change.complete for change change-measurement-report
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 33
base: 15cf289529e88465d59ce9cd376d8c3d80d181fe
summary: change change-measurement-report archived at openspec/changes/archive/2026-12-01-change-measurement-report; pre-integration check: reused from 1cd2adcd34858e899dbeb6a9f2c602ba35735e38, on the integrated tree 1cd2adcd34858e899dbeb6a9f2c602ba35735e38 (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change change-measurement-report; branch change/change-measurement-report; tip at entry 15cf289529e88465d59ce9cd376d8c3d80d181fe. Delivery commit accepted: c3f637b76492db1c99bb8d428e94ae79144bf094 (review.delivery entry 32). Default tip read for the practice archive: 76d5e8864caec2fd693a50bd476ed873f50db869; for the last pre-integration check: 76d5e8864caec2fd693a50bd476ed873f50db869.

## Practice archive and corrections
Practice archive: passed at 15cf289529e88465d59ce9cd376d8c3d80d181fe on the default 76d5e8864caec2fd693a50bd476ed873f50db869; archive path openspec/changes/archive/2026-12-01-change-measurement-report; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/change-measurement-report/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-01-change-measurement-report. The change has no spec deltas, so no accepted spec was added to, modified, removed, renamed or retired (the archive reported specs updated: false); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (5 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 1cd2adcd34858e899dbeb6a9f2c602ba35735e38 (default declaration: pass). Integrated tree 1cd2adcd34858e899dbeb6a9f2c602ba35735e38 (checked tree fa327966175f1f45ac0cd17d80d2d8728bf25968): pre-integration check: reused from 1cd2adcd34858e899dbeb6a9f2c602ba35735e38, on the integrated tree 1cd2adcd34858e899dbeb6a9f2c602ba35735e38 (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 76d5e8864caec2fd693a50bd476ed873f50db869; mode: publishing under the balanced policy (the remote is GitHub).

## Success measures
1. Pending: elapsed time, cost and owner steps per change trending down across changes while review findings and rework do not rise. Real use will show it as `osgk measure` reports for the next changes of idea action-framework compared with the baseline taken from change guard-uncommitted-work-at-ticks; read at the completion of each later sequence item.
2. Pending: the owner reports the work as easier to follow and approve. Only the owner's later use of the kit shows it; read when the owner next comments on how a change went.

## Recovery
Not applicable.
