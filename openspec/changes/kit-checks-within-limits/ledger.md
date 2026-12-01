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

---

# 9 · evidence · change.execute / pending

entry: 9
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: f76a5b6a-ca85-41db-8994-c6ebf13ce497
source: evidence/count-git.sh, evidence/baseline.json, evidence/profile.json, check-all runs of 2026-12-01
purpose: Task 1.1: the fresh measurement before any edit
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: Baseline taken, but it shows git calls are 5-10% of the slow groups' time; real paseo ls and openspec calls are 55-65%
task: 1.1
outcome: partly done

## Number
none (task 1.1 proof for done item 5: the cause of the slow checks is found)

## Claim
The plan's causal claim is that the kit's own checks are slow because of git calls (about 6,600 reads, about 5,900 per route-heavy group) and the real `~/.pi` session folder, so that batching git reads (task 2.1) and the three test-side fixes (tasks 3.1 to 3.3) bring the full run toward 2 minutes. This entry records what the fresh measurement shows about that claim.

## Command or observation
1. One full run under the git counter: `PATH=$PWD/openspec/changes/kit-checks-within-limits/evidence:$PATH node .openspec-kit/bin/check-all.mjs`, 797 s wall, 4 cores, exit 1. 129 units, 51,982 git calls (about 5,000 per route-heavy group of check-complete, 4,459 in check-execute). The only failure was `complete:19`, which timed out at 600 s: the first version of the counter looked `git` up on PATH and looped on that group's own git stand-in. The counter was fixed (the real git is fixed at `/usr/bin/git`) and `complete:19` was run alone under it: 64.7 s, exit 0. Its figures replace the timed-out ones in `evidence/baseline.json`. Because the 797 s wall holds that 600 s artefact, `baseline.json` gives an estimated clean wall of 655 s (sum of group seconds, 2,619 s, over 4 cores), labelled as an estimate.
2. The ten slowest units: execute 218 s, complete:22 180 s, interface 159 s, complete:26 157 s, complete:12 125 s, session:12 110 s, session:21 103 s, complete:10 100 s, complete:17 98 s, complete:24 85 s.
3. Git subcommands of the five slowest (second counted run of those five): rev-parse 21 to 25%, `worktree list` about 14%, cat-file 7 to 9%, merge-base, symbolic-ref, log and diff each 4 to 7%. Code sites for complete:22 (`evidence/profile-git-sites-complete22.json`, from `evidence/stack-sites.mjs`): revParse (`git-store.mjs:27`) 124, readAt's cat-file (`git-store.mjs:115`) 110, `primaryOf` (`project.mjs:11`) 104, `branch-cleanup.mjs` worktrees (`:26`) 98, `qualifiedDefault` (`project.mjs:17,19`) 108, isAncestor (`git-store.mjs:29`) 63; about 320 calls are the check's own fixture git calls.
4. Where the time goes, one group at a time (`evidence/spawn-time.mjs`, seconds inside synchronous child-process calls; `evidence/profile.json`): complete:22 of 136 s wall: `paseo ls` 57 s (36 calls), `openspec` CLI about 45 s, all git about 12 s. complete:26 of 132 s: `paseo ls` 56 s, `openspec` about 50 s. complete:12 of 110 s: `paseo ls` 34 s, `openspec` about 43 s, git about 9 s. session:12 of about 30 s: `paseo ls` 20 s, `paseo inspect` 6 s, git about 3.5 s.

## Result
Claim contradicted for the groups measured. Git calls are real (52,000) but they are 5 to 10% of the time of the slow groups. About a quarter to 45% is the real `paseo` CLI (`paseo ls` and `paseo inspect` against the real daemon, which these groups should not reach), and about a third is the real `openspec` CLI (list, status, archive, validate, instructions, `--version`: about 7 to 10 process starts of about 1 s each per group). Task 2.1's proof (each of the five groups at most half its baseline git calls) would at best cut about 5% of their time, so the plan's speed claim cannot be met by tasks 2.1 and 3.1 to 3.3 as written. This is the plan's own stop condition ("stop and reframe when a group's git calls fall but its time does not"), reached before any edit. Task 1.1's other proofs: `baseline.json` has one record per unit (129 units, the current count), the full run's exit code and wall, the ten slowest and call sites for the top five; the "groups reading the real `~/.pi`" list could not be produced by the counter (it sees git calls' environments only) and is replaced by the profile above, which shows the real read is the `paseo` CLI, in check-complete (no `PI_CODING_AGENT_SESSION_DIR` set in it) and in check-session group 12.

## Path or commit
evidence/count-git.sh and its `git` symlink (counter), evidence/summarize-git.mjs, evidence/baseline.json, evidence/stack-sites.mjs and evidence/profile-git-sites-complete22.json, evidence/spawn-time.mjs and evidence/profile.json. The call logs were kept in the system temporary folder, not in the change folder.

## Limitation
Time per child process is wall time inside synchronous calls with three profiles running at once on 4 cores, so each figure is inflated by contention; the shares, not the seconds, carry the finding. Only four groups were profiled (three of check-complete, one of check-session); check-execute and check-interface were counted for git only. The estimated clean wall (655 s) is arithmetic, not a measurement. Session-test time so far: about 28 minutes (one full run, five targeted runs).

## Verification
Not verified as done: task 1.1's proof is met except the real-`~/.pi` list and a clean full-run wall time, and its outcome contradicts the plan's cause. Left unticked; goes to the blocked route.

---

# 10 · blocker · change.execute / pending

entry: 10
kind: blocker
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: f76a5b6a-ca85-41db-8994-c6ebf13ce497
source: entry 9, evidence/baseline.json, evidence/profile.json, design Decision 2, tasks 2.1, 3.1 to 3.3, 4.2, 6.1
purpose: Report that the measured cause differs from the plan's, before any edit
authority: none needed
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: The slow groups spend 5-10% in git and 55-65% in real paseo and openspec CLI calls; tasks 2.1 and 3.1-3.3 cannot reach the speed claim
task: none
step: plan-executable
of: entry 9
safety: no
stop: none

## What stopped
Execution stopped after task 1.1, before any edit. The plan's own stop rule applies ("stop and reframe when a group's git calls fall but its time does not"), and in fact the measurement shows the reverse of the plan's premise before any git change: the git calls are not the main cost. Entry 9 holds the measurements.

Facts (entry 9, `evidence/baseline.json`, `evidence/profile.json`):
- Git calls are real (about 52,000 in the full run) but are 5 to 10% of the time of the slow groups profiled (complete:22, :26, :12, session:12).
- The real `paseo ls` and `paseo inspect` (the real daemon, not the stand-in) take 25 to 45% of those groups' time: `paseo ls` about 1.6 s per call, 18 to 36 calls per check-complete group, 145 calls in session:12.
- The real `openspec` CLI takes about 35%: about 7 to 10 starts of about 1 s each per group (list, status, archive, validate, instructions, `--version`), in check-complete.

Plan texts that this reaches: design Decision 2 and task 2.1 (batch git reads; its proof needs each of five groups at half its git calls, which would cut only about 5% of their time); task 3.1 (point session reads at a fixture folder: check-complete sets none, and the read it makes is the real `paseo` CLI, not a pi folder read); task 3.3 (names only stand-in process starts, not the real paseo and openspec calls that are the measured cost); tasks 4.2 and 6.1 (limits and the 2-minute aim set from a run these fixes would not shorten). Tasks 3.2 (scratch templates) and 4.1, 4.3, 5.1, 5.2 (the changed-files run, the ratchet and the documents) do not depend on the cause.

## What was tried
The full run under the git counter (one defect of the counter found and fixed: it looped on one group's own git stand-in; that group re-run alone, passing). A second counted run of the five slowest groups for call sites. A static count of git call sites in `bin/lib/` for the hot subcommands. A stack-attributed count of git calls for complete:22, and a per-command wall-time profile of four groups with a preload that sums time inside synchronous child-process calls. About 28 minutes of test time have been used in this session (limit 45); nothing was edited in the kit.

## Best explanation
The earlier research (unit osgk-slow-tests, change 2026-11-28-speed-up-slow-checkers) found many git calls and a slow read of `~/.pi`, and the plan took git calls as the cause. The fresh profile finds the cost where the groups call real external tools that the plan's three test-side fixes do not name: the check-complete groups (and session:12) call the real `paseo` CLI because no group environment sets `OSGK_PASEO_CLI` to the stand-in for those commands, and they start the real `openspec` CLI about ten times each. Both are test-side overhead of the kind design Decision 2 intends to remove ("replace stand-in process starts with in-process calls", "session reads at a fixture"), but a different mechanism from the one the tasks name.

## What would unblock it
A plan correction by `review.dispose` and `change.write`, which the owner approves if it changes the meaning (it may not): in the plan's own terms, rewrite tasks 2.1 and 3.1 to 3.3 from this measurement, for example (a) point every check-complete and check-session group that reaches the paseo CLI at the stand-in through `OSGK_PASEO_CLI` (a bounded edit that keeps every assertion; the real daemon is also a leak of tests into the real environment, a safety reason); (b) cache or stub the `openspec` calls that the kit's own commands make in the fixtures (for example `openspec list`/`status`/`--version`, which a fixture could answer with an in-process result), keeping a control run for each; (c) keep git batching only where a hot call site remains after (a) and (b), or drop it as not worth its risk; (d) keep tasks 3.2, 4.1 to 4.3, 5.1, 5.2 and 6.2 as written, and set 4.2's and 6.1's limits from the run after (a) and (b). The correction should say whether the 120 s aim still stands. Open design question for the owner via the planner: whether stubbing `openspec` calls in the fixtures is acceptable (some groups may assert on the real CLI's output; the plan would name them).

## Remaining work
All of tasks 1.1 (not ticked: baseline wall is an estimate, the real-`~/.pi` list is replaced by the profile) to 6.2 are open and unticked. Delivered work: only files under this change's `evidence/`.

---

# 11 · review disposition · review.dispose / pending

entry: 11
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: revise meaning
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: blocker 10, evidence 9, check-complete.mjs
purpose: dispose of the execution blocker at the round limit
authority: owner: "With the Passio session tool, we fixed that by not avoiding using the CLI.  I approve that both all the corrections."
base: 3d8dc196147343bbb09d2ad2d394e0d3ad9466c8
summary: accepted: real cost is live paseo and openspec calls, not git; meaning to be revised
of: blocker 10
reach: meaning
coverage: bounded
round: 3 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "Record this as another defect please ." (--continue).
Round 3 of the count opened by the first review (entry 2). The limit was reached, and this action stopped for the owner. The owner's decision: continue. The owner first answered "I approve that both all the corrections" (both decisions: another round, and stored openspec answers in the checks). After the kit's round-limit refusal, the owner answered "Record this as another defect please ." and "A" (Paseo option (a)), which was taken as the continue. The kit defect is follow-up 2026-12-01-round-limit-continue-needs-second-ask.

## Lines
### Blocker 10: measured cause differs from the plan's
of: blocker 10; evidence 9
- **Source**: change.execute, step plan-executable, after task 1.1 and before any edit.
- **Assessment**: Verified. `evidence/profile.json` and `baseline.json` show git calls at 5–10% of the slow groups' time. Real `paseo ls`/`inspect` calls take 25–45%, and real `openspec` process starts about 35%. `check-complete.mjs` line 4 says it uses a fake Paseo, but nowhere sets `OSGK_PASEO_CLI`; it is the only mention in that file. So the tests query the owner's real Paseo daemon, which is a containment defect (read-only commands, no data changed). The approved Decision 2 (batching git reads as the main fix) rests on a cause the fresh measurement contradicts. Tasks 3.2, 4.1–4.3, 5.1–5.2 and 6.2 do not depend on the cause.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose. The realization the owner approved:
  1. Tests only (owner's option "A"): every check group that reaches Paseo uses the fake Paseo, or test-folder agent files in the manner of `openAgentsIn` in `session-adapter.mjs`, rather than the live CLI. The kit's own runtime behaviour does not change.
  2. Repeated `openspec` starts in the checks are answered from stored results, except in groups that test openspec's real output, which the plan names.
  3. Git batching is dropped unless a git hotspot still matters after items 1 and 2.
  4. The rest is kept.
  5. The 120 s aim stays as a target, and the report explains any miss.
- **Affected surfaces and authority**: proposal.md, design.md (Decision 2, the file list, the risks), the spec delta (to recheck), and tasks 1.1–3.4, 4.2 and 6.1. Authority: the owner's "I approve that both all the corrections". Change.propose confirms the rewritten meaning.
- **Sequence impact**: none. Item 2 keeps its result and scope.

## Owner direction
"With the Passio session tool, we fixed that by not avoiding using the CLI.  I approve that both all the corrections." (owner message after the round-limit stop). Then, after the round-limit refusal: "Record this as another defect please ." and "A" (option (a): avoid the live Paseo CLI in tests only, with no change to the kit's runtime).

## Route
revise meaning → change.propose. The executor's run ended with its blocked return, so execution-stop closes what is left. Coverage bounded. No other lines are open.

## Limitations
Only four groups were profiled; check-execute and check-interface were counted for git calls only.

## Execution stop

execution stopped at 6284e459d (execution-stop at entry 11); stopped units: none; sessions closed: f76a5b6a-ca85-41db-8994-c6ebf13ce497 (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 12 · review · change.write / pending

entry: 12
kind: review
record: change-ledger
change: kit-checks-within-limits
action: change.write
route: plan written
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: proposal and design at b4434b39f, disposition 11, tasks at e25cbd5f6
purpose: rewrite the plan for the revised meaning
authority: none needed
base: 016e676956c37e2c4b53c109585365cf5139cda4
summary: tasks rewritten: fake Paseo and stored openspec answers first, git batching conditional
subject: specs and tasks
coverage: bounded
rigor: Focused
result: corrected
execution-approved: held
of: change › tasks v3; blocker 10; disposition 11

## Coverage and rigor
Coverage bounded: disposition 11 changed the meaning in design Decision 2 only (live Paseo and openspec starts first, git batching conditional). The spec delta and the drafts are unaffected; tasks.md and the design's Execution direction are rewritten. Rigor Focused. Round 1 of a new count, after owner direction in disposition 11.
baseline: b4434b39fe52097878c1b7b13ef5871c0c1dd394
reviewed commit: b4434b39fe52097878c1b7b13ef5871c0c1dd394

## Isolation
none (a self-check).

## Lines
### Incoming · disposition 11 meaning revision
of: blocker 10; disposition 11
- **Step and product**: tasks.md, design.md Execution direction.
- **Reference**: proposal and design at b4434b39f.
- **Result**: corrected. New task 1.2 (fake Paseo, test-only, proof `evidence/no-live-paseo.sh`) and task 1.3 (stored openspec answers for read-only subcommands, real CLI for archive and validate, proof `evidence/openspec-memo.sh`). Git batching task 2.1 becomes conditional, keeping every reviewed proof command, run only when git is above 25% of a profiled group's child-process time. Task 1.1 marked as already carried out (entry 9). Run budget recounted, about 25 min. Attempt 2: the first numbering moved proofs between task numbers, which readiness check 6b refused; numbers 2.1 and 3.4 restored and the `HOME` check restored in task 3.1.

### Incoming · lines of disposition 6 (done item 5, A, B, C, D)
of: review 5 lines 4–8; disposition 6
- **Step and product**: tasks 2.1, 3.1, 4.1, 6.1, header.
- **Reference**: disposition 6.
- **Result**: corrected. Already applied at e25cbd5f6 and carried into the rewrite: immutable-id cache and read-after-write proof in task 2.1, session-reads proof in task 3.1, selection cases in task 4.1, limits report in task 6.1, budget recounted. Attempt 1.

### plan-documentation · drafts
of: change › drafts v1
- **Step and product**: `drafts/testing-kit-checks.md`, `drafts/changing-the-kit.md`.
- **Reference**: design Decision 1 and 3.
- **Result**: pass. They describe the changed-files run and limits, which the revision does not touch.

### review-plan-fidelity · whole plan after the edits
of: change › tasks v3; change › specs v1; change › drafts v1
- **Step and product**: list items (a)–(e), working tree on b4434b39f.
- **Reference**: proposal and design at b4434b39f; intent v1.
- **Result**: pass. Tasks follow Decision 2 (a)–(d) in cost order; no task changes `bin/lib/` except conditionally under (d).

### meaning-still-holds · approved meaning
of: change › design v2
- **Step and product**: meaning-still-holds.
- **Reference**: design Decisions 1–5.
- **Result**: pass.

## Limitations
How far the times fall is not known until tasks 1.3 and 3.3 run. The openspec cache key (arguments, folder, hash of `openspec/`) is assumed to cover every input of the read-only subcommands; task 1.3's proof checks it for `list` only.

---

# 13 · review · review.planning / pending

entry: 13
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.planning
route: plan passed
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: the chain at plan commit 9ed6e9b6b
purpose: bounded review of the corrected plan before execution
authority: I approve that both all the corrections
base: 016e676956c37e2c4b53c109585365cf5139cda4
summary: corrected plan passes; execute now, apart
subject: proposal and design | specs and tasks
coverage: bounded
rigor: Focused
result: pass
execution-approved: yes
of: entries 11, 12; change › tasks v3

## Coverage and rigor
Coverage bounded, as disposition 11 set: the meaning correction changed design Decision 2, the Context, the file list and the risks; the plan rewrote tasks 1.1–3.4, the header and the Execution direction. Rechecked only what that invalidated: solution fit of Decision 2, done item 5's proof, the rewritten tasks, the execution direction and the envelope. The spec delta and the drafts are unaffected (they cover the changed-files run and the limits, Decisions 1 and 3). Rigor Focused: test-only edits plus one conditional runtime read change, reversible, measured cause now known. Round 1 of the count opened by owner direction in disposition 11. In context, not isolated: a correction round (rule review.isolation).
baseline: 6be8dd167
reviewed commit: 9ed6e9b6bd22ec0ffeef743ad571af7db70aea14

## Isolation
none: a bounded correction round, reviewed in context by the planner session, which also wrote this plan. This is the planner checking its own plan.

## Lines
### objective-sound · intent and overlap
of: idea › intent v1
- **Step and product**: objective-sound, unchanged by the correction.
- **Reference**: intent v1; idea summaries at 016e67695.
- **Result**: pass. No new overlap: the correction keeps the kit's runtime unchanged, so the boundary with action-framework and unit-guard-scope stays as design Decision 5 states.

### research-settled · the new cause
of: entries 9, 10
- **Step and product**: the measured cause the plan now rests on.
- **Reference**: `evidence/profile.json`, `evidence/baseline.json`.
- **Result**: pass. Four groups profiled directly; the plan re-profiles them in task 1.3 before deciding the git task. Limitation stated in the design and entry 12.

### solution-follows · Decision 2 revised
of: change › design v2
- **Step and product**: proposal and design at b4434b39f.
- **Reference**: disposition 11; owner words "I approve that both all the corrections" and "A".
- **Result**: pass. Cheapest fix first (fake Paseo through the existing `OSGK_PASEO_CLI` hook, a memo stand-in through `OSGK_OPENSPEC_CLI`), runtime batching only on evidence. design.md differs from the approval commit only in its Execution direction section, which change.write owns.

### done-items-reached · done item 5
of: change › tasks v3
- **Step and product**: tasks 1.1, 1.3, 6.1, 6.2.
- **Reference**: intent done item 5.
- **Result**: pass. Task 6.1 proves the run within limits and the cause is named by tasks 1.1 and 1.3; other done items assigned to items 1, 3, 4.

### plan-faithful · rewritten tasks and direction
of: change › tasks v3; change › design v2
- **Step and product**: tasks 1.1–3.4 and the header at 9ed6e9b6b.
- **Reference**: Decision 2 (a)–(d); readiness trailer ready.
- **Result**: pass. Each task names its proof with committed scripts under `evidence/`; task 1.2's proof uses a failing `paseo` on PATH, which catches any live call; task 1.3 keeps the real CLI for archive and validate; task 2.1 keeps every reviewed proof under its condition. Execution direction quotes the owner's words from entry 11, apart from the realization. No large test added.

### envelope-and-sequence · effects
of: change › design v2
- **Step and product**: effect envelope and sequence item 2.
- **Reference**: design Effect envelope.
- **Result**: pass. All effects are edits and runs on this VPS; the checks stop touching the owner's live Paseo, which narrows effects. Budget about 25 min, under 30.

### execute-now-or-hold · decision
of: entry 11
- **Step and product**: execute-now-or-hold.
- **Reference**: owner approval of the corrected meaning in entry 11; no "plan only".
- **Result**: pass. Execute now, apart, in a fresh executor (not a simple change).

## Limitations
In-context review by the plan's writer. Run times are estimates until task 1.3 and 3.3 measure them.
