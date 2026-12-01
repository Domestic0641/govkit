# Change ledger · change kit-checks-within-limits · `openspec/changes/kit-checks-within-limits/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: kit-checks-within-limits
action: change.propose
route: meaning written
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: idea coding-and-testing-standards at ideas acfc9a66f
purpose: record where this change came from
authority: owner: "Agree to both"
base: bd05f37b76e3c62a69643e82be7db32956bef73a
summary: sequence item 2 (OSGK's own checks within limits) of idea coding-and-testing-standards
idea: coding-and-testing-standards
item: 2. OSGK's own checks within limits

## Idea
coding-and-testing-standards at `ideas` commit acfc9a66f: intent version 1 (idea.md entry 1), research entries 1 to 16, sequence version 2 (idea.md entry 2).

## Roadmap item
Item 2, OSGK's own checks within limits, of the sequence at `ideas` commit acfc9a66f. Dependencies: none; it may run alongside item 1, which the owner has held until coming kit enhancements land (follow-up 2026-12-01-hold-until-kit-enhancements-land). The item's open question (the limits' values) is settled in the design: from one fresh measurement, with a 2-minute full-run aim. Inherited constraints: proportional, tool-neutral, extends spec repository-test-limits; the kit's cost per change stays with idea action-framework; no slow lane (owner, 2026-11-16). The sequence has no review entry beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: kit-checks-within-limits
action: change.write
route: findings
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: proposal and design at f210258df; archived speed-up changes
purpose: self-check the plan's basis against the approved meaning
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: meaning does not hold: the main measured cause is the kit's own git reads, outside the approved files
subject: proposal and design
coverage: new
rigor: Focused
result: open
of: change › design v1

## Coverage and rigor
Self-check of change.write at f210258df, round 1. Coverage new (no plan yet). Rigor Focused: the plan's speed work rests on a causal claim that earlier evidence contradicts.
reviewed commit: f210258df

## Isolation
none: a self-check; review.planning isolates the plan review.

## Lines
### read-approved-meaning · the approved proposal and design, and what the plan rests on
of: change › proposal v1; change › design v1
- **Step and product**: read-approved-meaning; proposal and design at f210258df, `check-all.mjs`, spec repository-test-limits, the archived changes 2026-11-24-speed-up-framework-test-scripts and 2026-11-28-speed-up-slow-checkers.
- **Reference**: the approved meaning; rule research.sources-and-depth.
- **Result**: pass. check-all already runs groups in parallel, takes `<checker>:<groups>`, keeps per-unit timings and has 600 s unit and 900 s run limits; the plan builds on it.

### meaning-still-holds · design decision 2 (speed by removing test overhead)
of: change › design v1
- **Step and product**: meaning-still-holds; design Decision 2 and the "Files and state it may change" list, at f210258df.
- **Reference**: `openspec/changes/archive/2026-11-28-speed-up-slow-checkers/evidence.md`, "Escalation to Plan Review (tasks 5.4 and 5.6)" and section 4.1; `.openspec-kit/bin/lib/git-store.mjs`.
- **Result**: open. Claim: Decision 2 targets test-side overhead (scratch-repository rebuilds, stand-in process starts, the real `~/.pi` read), but the latest measurement attributes the dominant remaining cost to the kit's own git access: about 5,900 `git` invocations per route-heavy group, 96.7 % of samples in `spawnSync`, from `bin/lib/git-store.mjs` and `bin/lib/records.mjs`; that change could not fix it because those product files were outside its write paths, and recommended a separate change about the kit's git access, which no target has taken. The test-side fixes Decision 2 names were largely tried there (portability, bundle skip, about 4 s) or are minor (the `~/.pi` read, 24 s in one group). Evidence: the archived evidence above; `git log` shows git-store.mjs unchanged since cutover. Confidence: medium-high that the 2-minute aim is not reachable without batching the kit's git reads; the per-group shares are from 2026-11-28 and need the fresh measurement. Smallest remedy: amend Decision 2 and the file list to include batching the kit's own git reads in `bin/lib/git-store.mjs` and `bin/lib/records.mjs` (and their callers where needed), with behaviour unchanged and proved by the existing checks; this also speeds real `osgk` commands for projects. Alternative: keep the meaning, accept that the full-run aim will likely not be met, and route the git-access work elsewhere. Affected surface: design Decision 2, files list, effect envelope unchanged; possibly the specification impact if command behaviour is touched (it should not be).

## Limitations
No fresh measurement was taken; the plan was not written beyond this finding, per meaning-still-holds.

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: revise meaning
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: review entry 2 line 2; archived speed-up-slow-checkers evidence
purpose: decide whether the plan's speed basis holds
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: accepted: speed work must include batching the kit's own git reads; meaning to be re-approved
of: review 2 line 2
reach: meaning
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
Round 1 of the count opened by the self-check of change.write (review entry 2). The limit was not reached.

## Lines
### The basis for design decision 2
of: review 2 line 2
- **Source**: change.write, step meaning-still-holds.
- **Assessment**: Verified. The archived change 2026-11-28-speed-up-slow-checkers measured the remaining cost as the kit's own git calls. About 96.7 % of samples were in `spawnSync`, coming from `bin/lib/git-store.mjs` and `bin/lib/records.mjs`. That change could not fix the cause because those files were outside its write paths. `git log` shows `git-store.mjs` unchanged since cutover. Design decision 2 and its file list cover test-side overhead only, so the 2-minute aim rests on a cause the approved files cannot reach. The response changes design decision 2 and the "Files and state it may change" list: batch the kit's own git reads, with command behaviour unchanged and proved by the existing checks. The spec impact (repository-test-limits) is unchanged. The effect envelope stays local delivery.
- **Disposition**: Accepted. The consequence is current: the approved plan would likely miss its own aim.
- **Class and reach**: Substance. Reach: meaning. Addressed to change.propose, which asks the owner.
- **Affected surfaces and authority**: design.md (decision 2, file list, risks) and proposal.md (what changes). Product files are `.openspec-kit/bin/lib/git-store.mjs`, `bin/lib/records.mjs` and their callers. This needs a new owner approval at change.propose, because it expands beyond the listed files into product code.
- **Sequence impact**: None. The item's result and its place in the sequence are unchanged; only its scope grows.

## Owner direction
none

## Route
Route: revise meaning, to change.propose. A product-file expansion is a change of meaning, so the owner must approve it. Coverage is bounded. No execution was live. No other open lines.

## Limitations
No fresh timing measurement was taken. The cost shares come from 2026-11-28.

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: kit-checks-within-limits
action: change.write
route: plan written
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: proposal and design at 545557c18; disposition 3; repository
purpose: self-check the plan against the approved meaning
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: plan written and self-checked: git batching, overhead removal, --changed run, check limits with ratchet
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
of: change › tasks v1

## Coverage and rigor
Self-check of change.write at 545557c18 (the approval commit after the meaning amendment). Coverage new (first plan). Rigor Focused: kit runtime code shared by every project (`bin/lib/`) changes, with behaviour to be preserved, and the checks' own runner changes.
reviewed commit: 545557c18

## Isolation
none: a self-check; review.planning isolates the plan review.

## Lines
### Incoming item · review 2 line 2, disposition 3
of: change-ledger entry 2 line 2; disposition entry 3
- **Step and product**: the meaning amendment, as approved at change.propose ("Appprve").
- **Reference**: design Decision 2 and the file list at 545557c18.
- **Result**: applied. Group 2 of the tasks batches the kit's own git reads, proved by the unchanged checks and the git-call counts.

### plan-documentation · documentation decision and drafts
of: change › drafts v1
- **Step and product**: `drafts/testing-kit-checks.md` (a new section and a rule 1 replacement in `docs/testing.md`, plus a static-check bullet in task 5.1), and `drafts/changing-the-kit.md` (a bullet replacement).
- **Reference**: design "Documentation result"; rule docs.one-owner.
- **Result**: pass. `docs/testing.md` is the one owner of the limits and the `--changed` procedure. `changing-the-kit.md` gets the local action and links to it. `framework.md` is not edited because its tests-entry step is project-neutral; recorded in tasks.md. The install manifest needs no edit, because the checkers are not installed and `bin/lib/` is already listed.

### write-plan · specs and tasks
of: change › specs v1; change › tasks v1
- **Step and product**: the delta (three ADDED requirements in repository-test-limits) and tasks 1.1 to 6.2.
- **Reference**: proposal and design at 545557c18; intent done item 5.
- **Result**: corrected. Found: the task 2.1 proof covered only six checkers although `bin/lib/` is shared by all, so it now runs the full set. The ratchet named `scripts/test-inventory.mjs`, but the static check lives in `scripts/test-rules.mjs`, so it was retargeted there, with its test file. Task 3.2 had a `/tmp` proof path, now a committed evidence script. Attempts: 1. `plan-readiness` is ready and `openspec validate --strict` is valid. Realization choices within the design: the ratchet allows a new group's entry, matching "may only go down"; `tests/test-rules.test.mjs` is listed in tasks.md as an owned path, as a sibling of the design's named file.

### review-plan-fidelity · the sound-plan list
of: change › proposal v1; change › design v1; change › specs v1; change › tasks v1; change › drafts v1
- **Step and product**: items (a) to (e), whole plan re-read at the working tree.
- **Reference**: change.write "A sound plan".
- **Result**: pass. (a) Every design decision is carried: Decision 1 by task 4.1, Decision 2 by groups 2 and 3 with control runs in task 3.4, Decision 3 by tasks 4.2 and 4.3, Decision 4 by the draft's rule 1 and its full-run section, Decision 5 by ordering at integration (no task). (b) The plan is coherent. (c) Done item 5 is proved by task 6.1. Done items 1 to 4 and 6 are named in task 6.2 as other sequence items' work. (d) The run budget is about 28 minutes. (e) The drafts are complete.

### meaning-still-holds
of: change › design v1
- **Step and product**: whether planning undermines the amended meaning.
- **Reference**: design at 545557c18.
- **Result**: pass. Nothing found changes the meaning. The 2-minute aim stays uncertain, as the design's risks already say.

## Limitations
No measurement was taken while planning. The hot call sites are named by task 1.1 at execution. Plan readiness check 4 requires every done item of the idea to be named by a task, even those that belong to other sequence items. Task 6.2 meets it honestly; the check itself is a kit defect, noted as a follow-up.

---

# 5 · review · review.planning / pending

entry: 5
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.planning
route: findings
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: the chain at plan commit 50f5f3a18
purpose: independent review of the whole plan before execution
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: four open findings: run-long git cache vs kit writes, task 3.1 proof, selection fidelity and cases, run budget; plus done item 5 proof against existing limits
subject: specs and tasks
coverage: new
rigor: Focused
result: open
of: change › tasks v1

## Coverage and rigor
Coverage new, rigor Focused. This is the first plan review of this change; no plan had been reviewed before, so there is no baseline. The card shows "bounded" from disposition entry 3, but that disposition corrected the meaning before any plan existed. The rigor is Focused because the change touches kit runtime code that every project installs (`bin/lib/`), where behaviour must be preserved, and it changes the checks' own runner. It is reversible and needs no external effects. Round 1 of a new count.
baseline: 50f5f3a187a074c2930b20f2a0ccc6fee438dbe9 (the plan commit; no earlier plan review)
reviewed commit: 50f5f3a187a074c2930b20f2a0ccc6fee438dbe9

## Isolation
Isolated in review.worker: reviewer 2592a8ca, pair claude-bridge/claude-opus-5-5 low, selected and requested through model-roles; the actual pair is unknown. reviewer-dispatch marked the result inadmissible because the repository's worktree list changed during the review (7 worktrees now; another session's work, not the reviewer's: its tools cannot write). There was one format problem: a closing "limitations" line named no step. Decision: usable as input, not as an isolated result. Every line below was re-checked here in context against the plan commit, so this review is recorded as in context from the isolated report at 50f5f3a18. The presiding session wrote the plan, so these lines are the planner checking its own plan, informed by the reviewer's report.

## Lines
### objective-sound · uniqueness and done items
of: idea › intent v1
- **Step and product**: objective-sound, at 50f5f3a18.
- **Reference**: intent v1; idea summaries; active changes.
- **Result**: pass. Checked here, since the reviewer had no git: the idea summaries and active changes were read at change.propose (design Decision 5), and no proposed idea aligns.

### research-settled · the cause and the limits
of: research entries 1–16; ledger entries 2–3
- **Step and product**: research-settled.
- **Reference**: archived 2026-11-28 evidence; research unit osgk-slow-tests.
- **Result**: pass. The evidence is dated; task 1.1 refreshes it.

### solution-follows · proposal and design
of: change › proposal v1; change › design v1
- **Step and product**: solution-follows; the proposal and design are unchanged since 545557c18 except the Execution direction section ("changed since approval: true" is that section, which readiness check 2 allows).
- **Reference**: intent, research.
- **Result**: pass.

### done-items-reached · done item 5 proof
of: change › tasks v1
- **Step and product**: tasks 4.2 and 6.1.
- **Reference**: done item 5 "meet the kit's existing limits".
- **Result**: open. Claim: task 6.1 proves passing within limits that task 4.2 set from the same measurements, which is close to self-fulfilling. Evidence: tasks 4.2 and 6.1. Confidence: medium. Smallest remedy: task 6.1's evidence also states the result against the existing limits (check-all's 600 s per unit and 900 s per run, and the 10-minute run rule in docs/testing.md), and the full run's wall time against the 120 s aim. Affected surface: task 6.1.

### plan-faithful · A: run-long git cache against the kit's own writes
of: change › tasks v1
- **Step and product**: task 2.1.
- **Reference**: design Decision 2 ("command behaviour stays the same").
- **Result**: open. Claim: task 2.1 caches ref lookups and reads for a whole run. `git-store.mjs` writes refs within a run, with compare-and-swap retries (`update-ref … expected` near lines 345 and 405), and callers read `HEAD:<path>` after committing, so a ref cache could return stale values or defeat the retries. Confidence: high (verified at git-store.mjs:340–347). Smallest remedy: cache only by immutable object id (`<sha>` or `<sha>:<path>`), resolve refs and HEAD fresh on every call, and add a proof case where a read after a kit write in the same process sees the new value. Affected surface: task 2.1.

### plan-faithful · B: task 3.1 proof does not show the edit
of: change › tasks v1
- **Step and product**: task 3.1.
- **Reference**: design Decision 2 (fixture session folder).
- **Result**: open. Claim: `check-session.mjs` already sets `PI_CODING_AGENT_SESSION_DIR` 24 times, so the grep passes before any edit. Confidence: high (counted). Smallest remedy: task 1.1 names the groups that still read the real `~/.pi` (one counted run already logs it if the counter also records the resolved session folder; otherwise the `HOME`-empty comparison inside task 1.1), and task 3.1's proof names those groups and shows they no longer read it. Drop the separate `HOME` rerun in 3.1. Affected surface: tasks 1.1 and 3.1.

### plan-faithful · C: selection fidelity and missing cases
of: change › specs v1; change › tasks v1
- **Step and product**: spec requirement "A changed-files run selects the covering check groups", design Decision 1, and task 4.1.
- **Reference**: design Decision 1.
- **Result**: open. Claim 1: Decision 1 says that an unmapped file "runs its whole checker", but the spec says every checker. An unmapped file has no owning checker, so "every checker" is the faithful, safe reading, but it is not recorded as a realization. Claim 2: task 4.1's proof leaves out a change to the map, a change to the limits list, and the "says so" message for nothing to check. Confidence: high. Smallest remedy: record the realization in tasks.md, and add the three cases to `evidence/changed-selection.sh`. Affected surface: task 4.1 and the tasks header.

### plan-faithful · D: run budget undercounted
of: change › tasks v1
- **Step and product**: tasks.md header.
- **Reference**: docs/testing.md interim rule 4.
- **Result**: open. Claim: the 28-minute estimate leaves out these runs: task 2.1's counted run, task 3.1's rerun, task 3.4's control runs and task 4.3's test run. It also does not allow for slowdown from the git wrapper. Confidence: medium. Smallest remedy: recount per run. Remove the 3.1 rerun (finding B). Fold 2.1's counted run into its full run by running that full run under the counter. Limit control runs to the changed groups only. State the result, and if it is over 30 minutes, say so so the owner can be asked. Affected surface: the tasks.md header and tasks 2.1, 3.1 and 3.4.

### plan-faithful · the rest
of: change › specs v1; change › drafts v1; change › design v1
- **Step and product**: (b), (g), (h), (j) and (k).
- **Reference**: design; docs.one-owner.
- **Result**: pass. The reviewer noted that the spec requires the owner's yes for a raise while the static check simply fails. This matches the existing `tests/` ratchet, where the owner's yes is recorded in the change and the check fails until the base moves. Not a finding.

### envelope-and-sequence · effects and sequence fit
of: change › design v1; change › tasks v1
- **Step and product**: envelope-and-sequence.
- **Reference**: Effect envelope; sequence version 2, item 2.
- **Result**: pass.

## Limitations
The isolated result was inadmissible because the worktree list changed during the review. Its lines were re-checked here instead, so this plan review is not independent of the planner. No runs were made.

---

# 6 · review disposition · review.dispose / correct plan

entry: 6
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: correct plan
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: review 5 lines 4-8; tasks, spec, design at d3ac4d52e
purpose: dispose of the first plan review's findings
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: all five accepted as plan fidelity corrections: cache by object id, real proofs, selection cases, recounted budget
of: review 5 lines 4, 5, 6, 7, 8
reach: plan
coverage: bounded
round: 2 of the current count; stopped at the limit: no

## Round
Round 2 of the count opened by the first review of this change (entry 2). The limit was not reached.

## Lines
### Done item 5 proof
of: review 5 line 4
- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified. Task 4.2 sets the limits from the latest measurements, and task 6.1 proves the run stays within them. That proof is circular unless the result is also stated against limits that already exist. Adding that statement adds proof and removes none.
- **Disposition**: accepted. Without it the done-item claim would rest on limits this change set for itself.
- **Class and reach**: fidelity; plan; change.write. Task 6.1's evidence also reports the result against 600 s per unit, 900 s per run, the 10-minute run rule, and the 120 s aim.
- **Affected surfaces and authority**: task 6.1. This stays within origin approval "Agree to both" and the amendment "Appprve".
- **Sequence impact**: none.

### A: run-long git cache
of: review 5 line 5
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified at git-store.mjs:340–347, where `update-ref` with an expected old value is retried in a compare-and-swap loop. A run-long cache of refs could therefore serve stale values. That would break Decision 2's promise that behaviour stays the same.
- **Disposition**: accepted. The risk is to correctness.
- **Class and reach**: fidelity; plan; change.write. The cache is keyed only by immutable object ids. Refs and HEAD are resolved fresh on every call. One proof case checks that a read after a write sees the new value.
- **Affected surfaces and authority**: task 2.1. Same approvals as line 4.
- **Sequence impact**: none.

### B: task 3.1 proof
of: review 5 line 6
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified. The variable already appears 24 times in check-session.mjs, so the planned grep proves nothing.
- **Disposition**: accepted. Task 1.1 names which groups read the real ~/.pi. Task 3.1 proves those groups no longer read it. The separate HOME rerun is dropped, because the named-groups proof replaces it.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: tasks 1.1 and 3.1. Same approvals as line 4.
- **Sequence impact**: none.

### C: selection fidelity and cases
of: review 5 line 7
- **Source**: review.planning, plan-faithful.
- **Assessment**: Verified. Decision 1 says an unmapped file runs "its whole checker", but such a file has no owning checker. The spec's "every checker" is the faithful realization, and it is the safer one. The proof is also missing three cases.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. The realization is recorded in tasks.md. Three cases are added to the proof: a change to the map, a change to the limits list, and nothing to check.
- **Affected surfaces and authority**: task 4.1 and the tasks header. Same approvals as line 4.
- **Sequence impact**: none.

### D: run budget
of: review 5 line 8
- **Source**: review.planning, plan-faithful.
- **Assessment**: The 28-minute total in the tasks header leaves out several runs that the tasks require. The interim rule asks for an accurate budget, and an owner check above 30 minutes.
- **Disposition**: accepted. The budget is recounted run by run, with the reductions the finding names. Any result above 30 minutes is stated so the owner can be asked.
- **Class and reach**: fidelity; plan; change.write.
- **Affected surfaces and authority**: the tasks header and tasks 2.1, 3.1 and 3.4. Same approvals as line 4.
- **Sequence impact**: none.

## Owner direction
none

## Route
correct plan → change.write. All five lines reach the plan only. Coverage is bounded. No execution was running. No other open lines remain.

## Limitations
The run times are estimates until task 1.1 measures them.

---

# 7 · review · change.write / pending

entry: 7
kind: review
record: change-ledger
change: kit-checks-within-limits
action: change.write
route: plan written
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: disposition 6; tasks, spec, drafts at 8bbe1dded
purpose: apply the five plan corrections and self-check the plan
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: five corrections applied to tasks.md; readiness ready; budget about 27 min
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
of: review 5 lines 4-8; disposition 6; change › tasks v2

## Coverage and rigor
Coverage bounded: the five routed lines touch tasks.md only. The spec, the drafts, the proposal and the design are unchanged. Rigor Focused, as in review 5. Round 2.
reviewed commit: 8bbe1dded1359a33cb450a053752a766a9385fe3

## Isolation
none (a self-check).

## Lines
### Incoming · done item 5 proof
of: review 5 line 4; disposition 6
- **Step and product**: task 6.1.
- **Reference**: disposition 6.
- **Result**: corrected. Applied: task 6.1's proof also states the result against the 600 s, 900 s and 10-minute limits that existed before this change. Attempt 1.

### Incoming · A: git cache
of: review 5 line 5; disposition 6
- **Step and product**: task 2.1.
- **Reference**: disposition 6.
- **Result**: corrected. Applied: the cache is keyed only by immutable object id; refs and HEAD are resolved fresh; added proof `evidence/read-after-write.mjs`. Attempt 1.

### Incoming · B: task 3.1 proof
of: review 5 line 6; disposition 6
- **Step and product**: tasks 1.1 and 3.1.
- **Reference**: disposition 6.
- **Result**: corrected. Applied: task 1.1 lists the groups that read the real ~/.pi; task 3.1 proves those groups changed (`evidence/session-reads.json`). The HOME rerun is dropped. The grep stays as a supporting check, because readiness check 6b keeps every reviewed proof input. Attempt 2: the first attempt dropped proof commands, which readiness check 6b refused.

### Incoming · C: selection fidelity and cases
of: review 5 line 7; disposition 6
- **Step and product**: tasks header and task 4.1.
- **Reference**: disposition 6.
- **Result**: corrected. Applied: the realization is recorded in the tasks header; the map, limits-list and nothing-to-check cases are added. Attempt 1.

### Incoming · D: run budget
of: review 5 line 8; disposition 6
- **Step and product**: tasks header and tasks 2.1, 3.1–3.4.
- **Reference**: disposition 6.
- **Result**: corrected. Applied: the budget is recounted run by run, about 27 min. Task 2.1's counted run is its full run. Tasks 3.1–3.3 share one run, and every earlier proof command is still covered by it. Control runs cover the changed groups only. Attempt 1.

### review-plan-fidelity · whole plan after the edits
of: change › tasks v2; change › specs v1; change › drafts v1
- **Step and product**: list items (a)–(e), at the working tree on 8bbe1dded.
- **Reference**: proposal and design at 545557c18; intent v1.
- **Result**: pass. The tasks, spec and drafts are coherent, and plan-readiness reports ready.

### meaning-still-holds · approved meaning
of: change › design v1
- **Step and product**: meaning-still-holds.
- **Reference**: design Decisions 1–5.
- **Result**: pass. All corrections stay within Decision 2's "behaviour unchanged" and the spec.

## Limitations
Run times are estimates; task 1.1 measures them.

---

# 8 · review · review.planning / pending

entry: 8
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.planning
route: plan passed
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: the chain at plan commit e25cbd5f6
purpose: bounded recheck of the corrected plan before execution
authority: Appprve
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: corrected plan passes; execute now, apart
subject: specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: change › tasks v2; review 7

## Coverage and rigor
Coverage bounded, as disposition 6 set it. The only change since the reviewed baseline 50f5f3a18 is in tasks.md (20 lines) plus ledger entries. Rigor Focused, kept from review 5. The checks repeated here are those the correction invalidated: done-items-reached and plan-faithful for tasks 1.1, 2.1, 3.1–3.4, 4.1 and 6.1, and the run budget. Round 2 of the count opened by entry 2.
baseline: 50f5f3a187a074c2930b20f2a0ccc6fee438dbe9
reviewed commit: e25cbd5f6fc6a97ccb218270b7e93c80df68254c

## Isolation
Not isolated: this is a correction round at bounded coverage (review.isolation). The review ran in the planner's own context, so this is the planner checking its own plan.

## Lines
### objective-sound · unchanged
of: idea › intent v1
- **Step and product**: objective-sound, at e25cbd5f6.
- **Reference**: review 5 line 1.
- **Result**: pass. The correction does not touch it. The idea summaries printed at this start show no new overlap; unit-guard-scope relates to execution-guards-own-workers, as noted in design Decision 5.

### research-settled · unchanged
of: research entries 1–16
- **Step and product**: research-settled.
- **Reference**: review 5 line 2.
- **Result**: pass. Not invalidated.

### solution-follows · proposal and design unchanged
of: change › proposal v1; change › design v1
- **Step and product**: solution-follows.
- **Reference**: approval commit 545557c18.
- **Result**: pass. proposal.md is unchanged. design.md differs only in its Execution direction section ("none"), which readiness check 2 allows.

### done-items-reached · done item 5
of: change › tasks v2
- **Step and product**: task 6.1, at e25cbd5f6.
- **Reference**: intent done item 5.
- **Result**: pass. The proof now states the result against the limits that existed before this change (600 s per unit, 900 s per run, the 10-minute rule) as well as its own limits, so it is no longer only self-referential. Done items 1–4 and 6 stay assigned to other sequence items in task 6.2.

### plan-faithful · corrected tasks
of: change › tasks v2; change › specs v1
- **Step and product**: tasks 1.1, 2.1, 3.1–3.4, 4.1, and the budget.
- **Reference**: disposition 6 realizations; design Decisions 1–2; spec delta.
- **Result**: pass.
  - Task 2.1 keys the cache only by object id, resolves refs and HEAD fresh, and adds `evidence/read-after-write.mjs`.
  - Task 3.1 is proved against the groups task 1.1 lists. The listing relies on the git wrapper logging the session environment that git calls inherit. Groups that read ~/.pi without any git call would be missed; that limitation belongs in task 1.1's evidence if it occurs.
  - Task 4.1 covers the map, the limits list and the nothing-to-check cases, and the realization is recorded in the header.
  - The budget is about 27 minutes, each run under 10 minutes.
  - plan-readiness reports ready, and check 6b passes with every reviewed proof command kept.

### envelope-and-sequence · unchanged
of: change › design v1
- **Step and product**: envelope-and-sequence.
- **Reference**: review 5 line 10.
- **Result**: pass. The added proof scripts stay in the change folder. No new effect.

### execute-now-or-hold · execute now
of: change-ledger entry 1; the amendment at 545557c18
- **Step and product**: execute-now-or-hold.
- **Reference**: owner approval of the meaning ("Agree to both"; amendment "Appprve"), with no "plan only".
- **Result**: pass. Execute now, apart: the change is not simple, because it had an isolated review.

## Limitations
No runs were made. The run times are estimates.
