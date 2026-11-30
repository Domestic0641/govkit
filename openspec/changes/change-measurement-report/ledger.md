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
