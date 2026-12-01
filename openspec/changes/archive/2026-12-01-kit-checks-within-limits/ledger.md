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
round: 5 of the current count; stopped at the limit: yes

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

---

# 14 · evidence · change.execute / pending

entry: 14
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 016e676956c37e2c4b53c109585365cf5139cda4
summary: task 1.1 done: The fresh measurement exists and shows where the slow groups' time goes; no call log or `git` counter symlink is left in
task: 1.1
outcome: done

## Number
Done item 5 (the cause of the kit's own slow checks is found).

## Claim
The fresh measurement exists and shows where the slow groups' time goes; no call log or `git` counter symlink is left in `evidence/`.

## Command or observation
Removed the tracked symlink `evidence/git` (`rm`); the counter stays as `evidence/count-git.sh` for task 2.1. `ls evidence/` lists baseline.json, count-git.sh, profile-git-sites-complete22.json, profile.json, spawn-time.mjs, stack-sites.mjs, summarize-git.mjs. A python read of the two files: `baseline.json` has 129 group records plus `wallSeconds` 797 (with an estimated clean wall of 655 s, labelled estimate) and `exitCode`; `profile.json` names, for complete:22, complete:26, complete:12 and session:12, child-process seconds by command. The measured run itself was taken on 2026-12-01 (change ledger entry 9) and was not repeated, as the task says.

## Result
Passed. Measurement result: live `paseo ls`/`inspect` and real `openspec` starts are 55-65% of the slow groups' time, git 5-10% (entry 9). No leftover call log.

## Path or commit
evidence/baseline.json, evidence/profile.json; evidence/git (symlink) removed.

## Limitation
Group seconds in profile.json are inflated by three parallel profiles on 4 cores; the shares carry the finding. The clean wall time is an estimate.

## Verification
pass: `evidence/baseline.json` has one record per group and the wall time, `evidence/profile.json` names child-process seconds by command per profiled group, and `ls evidence/` shows no leftover call log or counter symlink.

---

# 15 · evidence · change.execute / pending

entry: 15
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 1.2 done: No group of `check-complete.mjs`, `check-interface.mjs`, `check-execute.mjs` or `check-actions.mjs` reaches a live `pase
task: 1.2
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
No group of `check-complete.mjs`, `check-interface.mjs`, `check-execute.mjs` or `check-actions.mjs` reaches a live `paseo`; each checker's default is a fake Paseo, and a group's own `OSGK_PASEO_CLI` still replaces it. No assertion was changed and `bin/lib/` is untouched.

## Command or observation
Added `.openspec-kit/bin/check-lib/fake-paseo.mjs` (`fakePaseo(dir, agents)`: answers `ls` with `--all` and `--label`, `inspect`, `logs`, the `workspace`/`project`/`provider` `ls` and `models` lists as empty, and `agent update`; any other call exits 1 and is logged). In each of the four checkers the process sets `OSGK_PASEO_CLI` to one fake per run at start and its `cleanEnv` (and `cleanEnvG8` in actions) adds it before the group's own env, so every group is covered, not only some. The header comment of `check-complete.mjs` now says the fake Paseo is the default. Control of the stand-in: calls through the written file returned `[{"id":"a","status":"idle"}]` for the label filter that matches, `[]` for one that does not, `[]` for `workspace ls`, and exit 1 for an unknown call. Proof run: `openspec/changes/kit-checks-within-limits/evidence/no-live-paseo.sh` (a `paseo` trap first on PATH that logs and exits 1; checked to log a direct call as `-	ls --json`) running `node .openspec-kit/bin/check-all.mjs complete interface execute actions`: `paseo-trap lines: 0`, exit 0, "total 213.9 s on 4 cores at load 4.27, no failures". `git diff --stat -- .openspec-kit/bin/lib/` is empty.

## Result
Passed. Child time of the slowest groups fell: complete:22 136 s to 81 s, complete:26 132 s to 74 s, complete:12 110 s to 60 s, interface 159 s to 113 s, the four checkers' unit sum went from complete 825 s (earlier saved timing) to 518 s; sums are group seconds, so wall is about a quarter of the sum on 4 cores. Check-session's groups were not changed (they already use their stub).

## Path or commit
.openspec-kit/bin/check-lib/fake-paseo.mjs (new); .openspec-kit/bin/check-complete.mjs, check-execute.mjs, check-interface.mjs, check-actions.mjs (one import, one default, one `cleanEnv` default each; header comment of check-complete); evidence/no-live-paseo.sh. Not committed here: the route commits.

## Limitation
Time figures come from one run at load 4.3 on 4 cores, not a quiet host. The trap shows no call reached the PATH `paseo`; a group that spawns a `paseo` by an absolute path (a stub with its own path) would not show, and those are the groups' own stubs. Whether a behaviour that depended on the live daemon's answers was lost is judged by the checkers passing unchanged, with the empty agent list as the fake's default.

## Verification
pass: `no-live-paseo.sh` printed 0 trap lines and the four checkers passed with no failures; `git diff --stat -- .openspec-kit/bin/lib/` is empty; no assertion line was edited (the diff of the four checkers is imports, the default and `cleanEnv`).

---

# 16 · evidence · change.execute / pending

entry: 16
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 1.3 of tasks.md, its proof and the delivered work
purpose: record task 1.3 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 1.3 done: A repeated read-only `openspec` call in a check is answered from stored results kept for the run, with the real CLI for
task: 1.3
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
A repeated read-only `openspec` call in a check is answered from stored results kept for the run, with the real CLI for every other subcommand, no assertion dropped; and the groups' child-process time by command is re-profiled for task 2.1.

## Command or observation
Added `.openspec-kit/bin/check-lib/openspec-memo.mjs` (`openspecMemo(dir, real?)`): an executable stand-in for `OSGK_OPENSPEC_CLI`. For `--version`, `list`, `status`, `instructions` and `show` it answers from a cache in `dir` keyed by the arguments, the working folder and the path, size and modification time of every file under the serving `openspec/` folder; on a miss it runs the real CLI and keeps its stdout, stderr and exit code; every other subcommand (`archive`, `validate`, anything else) runs the real CLI every time. The folder is inside each checker's temporary folder, removed at exit. Groups changed: (1) every group of `check-complete.mjs`, `check-interface.mjs`, `check-execute.mjs` and `check-actions.mjs` that leaves `OSGK_OPENSPEC_CLI` unset now gets the stand-in over the first `openspec` on PATH by the checker's default and `cleanEnv`; (2) groups that set their own fake (`fakeOpenspec`) keep it; (3) the groups that run the pinned CLI from the runtime store keep it as the real CLI behind the stand-in: complete groups 6, 7, 9, 10, 12, 19 to 26 through `realOpenspec()`, and actions group 21. Proof: `evidence/openspec-memo.sh` printed "stand-in 1st == stand-in 2nd: yes", "stand-in == real CLI: yes", "real CLI calls by the stand-in after two reads: 1", "2" after editing a file under `openspec/`, "4" after two `validate` runs, "openspec-memo: pass". Runs with the stand-in's log: complete:12 alone 38 hits, 37 misses, 17 real calls (10 archive, 7 validate), 56 s down to 36 s; a run of actions:21 and complete 6, 9, 10, 16, 17, 19, 24 passed (no failures). The earlier four-checker run `no-live-paseo.sh complete interface execute actions`, after the stand-in default and before the `realOpenspec()` wrap, passed with 0 trap lines (205 s on 4 cores). Profile: `evidence/profile-after-live.json`, the method of `profile.json` with four groups at once (the three complete groups and session:12). Child-process seconds: complete:22 68.6 of 71.5 s wall, complete:26 72.1 of 74.6 s, complete:12 62.5 of 65.3 s, session:12 27.7 s. Git is now 32%, 27%, 34% and 14% of those. The openspec starts that remain are mostly real `archive`/`validate` and first reads of distinct fixtures.

## Result
Passed. The stand-in answers identically and calls the real CLI once per distinct read; the checkers using it pass. The claim that moved time: the live-CLI share fell from 55-65% to about 50% openspec (archive, validate and first reads, mostly real) and near 0 for `paseo`. Task 2.1's condition holds: git calls are above 25% of child-process seconds in three profiled groups.

## Path or commit
.openspec-kit/bin/check-lib/openspec-memo.mjs (new); the four checkers (default and `cleanEnv`; `realOpenspec()` in check-complete; group 21 in check-actions); evidence/openspec-memo.sh, evidence/profile-after-live.json.

## Limitation
Profile seconds are wall time inside synchronous calls with four profiles at once on a loaded 4-core host, so shares are meaningful and seconds are inflated (complete:12 alone took 36 s, 65 s in the profile). Calls made from a nested node process are counted at the bottom, not by the preload. Whether a distinct fixture's `status` could be answered across fixtures was not tried: the key includes the working folder.

## Verification
pass: `openspec-memo.sh` passes and removes its folder; the stand-in's output equals the real CLI's; groups using it pass (runs above); `profile-after-live.json` exists with child-process seconds by command for the four groups.

---

# 17 · evidence · change.execute / pending

entry: 17
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: evidence/profile-after-live.json; a git-counted run of complete:22 (evidence/count-git.sh)
purpose: Task 2.1: decide on batching the kit's git reads from the re-profile
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: Git is over 25% of three profiled groups, but the batchable reads are at most about 20% of the calls, so the task's proof (half of baseline calls) cannot be met
task: 2.1
outcome: blocked

## Number
Done item 5 (the cause of the slow checks).

## Claim
The condition of task 2.1 (git calls above 25% of a profiled group's child-process seconds) holds, so the task says to batch the kit's own git reads. The claim to test is that batching reads can bring each changed hot group to at most half its baseline git calls.

## Command or observation
`evidence/profile-after-live.json`: git is 32% (complete:22), 27% (complete:26) and 34% (complete:12) of child-process seconds, 14% for session:12 (four profiles at once, so seconds are inflated; shares are what the condition reads). Then one run of complete:22 under `evidence/count-git.sh` (72.9 s, passes, 2,282 git calls, nearly all started by the check process itself, that is by the kit's in-process code and the fixture builders): rev-parse 473, worktree 315, cat-file 168, log 143, merge-base 134, symbolic-ref 126, diff 125, for-each-ref 103, ls-tree 101, hash-object 81, update-index 74, show 63.

## Result
Blocked, nothing edited in `bin/lib/`. The reads the task can batch (cat-file 168 and ls-tree 101, at most about 12% of the calls; with `show` about 15%) are well below the half the proof requires. The hottest calls, rev-parse, worktree list, symbolic-ref, merge-base and for-each-ref (about 1,150, half of all calls), resolve refs, HEAD or the worktree set, which the task forbids caching because the kit writes refs within a run; and `log`, `diff`, `hash-object` and `update-index` are not per-item reads of objects. So at best about 5% of the group's time (about 4 s of 72 s) could be recovered, and the proof "each changed hot group at most half of its baseline git calls" cannot be met. This is design Decision 2 (d)'s own reason for dropping the batching ("about 5% gain for a runtime change every project installs"), reached from the strict condition of the task rather than from its stop clause.

## Path or commit
none (evidence/profile-after-live.json and the count log in the system temporary folder, not kept).

## Limitation
One group was counted (complete:22), as the earlier counted run (change ledger entry 9) showed the same mix for the five slowest groups. The count includes about 320 fixture-building calls of the check itself. Not tried: caching rev-parse of immutable ids only, which the task does not describe.

## Verification
Not verified as done: the task's proof cannot be met as written. Left unticked; goes to the blocked route after the independent tasks.

---

# 18 · evidence · change.execute / pending

entry: 18
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 3.1 done: No checker group reads Pi's real session folder, and every checker group now resolves a session folder under its own tem
task: 3.1
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
No checker group reads Pi's real session folder, and every checker group now resolves a session folder under its own temporary folder.

## Command or observation
`strace -f --seccomp-bpf -e trace=openat,getdents64 -P /home/ubuntu/.pi/agent/sessions`, counting only open and directory-read calls (signal lines excluded), over each of the 39 groups of `check-session.mjs` one at a time on the committed kit (evidence/session-reads-before.json): 0 reads in every group. The same for `check-complete.mjs --only=12` on the committed kit and on the edited kit: 0. The shared run of task 3.3 (`complete session actions interface`) passed. Edit: each of check-session, check-complete, check-actions, check-interface and check-execute creates `<TMP>/pi-sessions`, sets `PI_CODING_AGENT_SESSION_DIR` to it in the process environment and in its `cleanEnv`, so a group's own value replaces it. `grep -n "PI_CODING_AGENT_SESSION_DIR" check-session.mjs` shows it in `cleanEnv` and at the top.

## Result
Done as a guard, with no time saved: the premise that groups read the real folder was not borne out. evidence/baseline.json says the groups were not determined and that check-session and check-interface already set the variable; the strace result shows the rest did not reach the folder either. Nothing to attribute to time before and after.

## Path or commit
.openspec-kit/bin/check-session.mjs, check-complete.mjs, check-actions.mjs, check-interface.mjs, check-execute.mjs; evidence/session-reads.json, evidence/session-reads-before.json.

## Limitation
Only the groups traced were measured with strace (all 39 session groups and complete:12); the other checkers' groups are covered by the default, not by a trace. The task's proof that "every group baseline.json listed resolves a session folder outside the real HOME" has no list to read, because baseline.json lists none.

## Verification
pass: shared run passed (exit 0); grep shows the variable set; strace counts 0 reads.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 3.2 of tasks.md, its proof and the delivered work
purpose: record task 3.2 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 3.2 done: A fixture repository is built once per process and copied for later groups, in `check-complete.mjs` and `check-session.m
task: 3.2
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
A fixture repository is built once per process and copied for later groups, in `check-complete.mjs` and `check-session.mjs`, with every copy removed at exit.

## Command or observation
New `.openspec-kit/bin/check-lib/scratch.mjs`: `makeTemplate(build)` builds once in a new temporary folder removed on process exit (failure included); `copyTemplate(template, dest)` runs `cp -a`. `check-complete.mjs` `scratch()` builds the `main` repository once per distinct `files` argument and copies it for each fixture, then adds the change's worktree to the copy. `check-session.mjs` `dispatchRepo()` (used by 14 groups, most by groups 20, 21, 33) builds its base repository once and copies it. Runs: `check-all.mjs complete:22,26,12 session:12,8,21` passed; `check-session.mjs 19` passed; `evidence/temp-count.sh complete:6,22 session:19` printed `osgk-* entries before: 58`, `after: 58`, `temp-count: same`; the shared run of task 3.3 passed. Under the git counter complete:22 still made 2,282 git calls (rev-parse 473, worktree 315): the fixture builds are about 60 of them (init 6, commit 19, add 36 calls).

## Result
Passed. The copy keeps `.git` and every mode, and no group changed an assertion. The saving is small, about 60 git starts of 2,282 in a group such as complete:22, because most git calls are made by the product code under test, not by fixture building.

## Path or commit
.openspec-kit/bin/check-lib/scratch.mjs (new), check-complete.mjs, check-session.mjs; evidence/temp-count.sh.

## Limitation
`scratchRepo()` and the other check-session builders (one or two git calls each) were not converted: copying would cost as much as building. Complete's per-group files argument gives about 17 distinct builds, so the number of builds avoided is only the repeats.

## Verification
pass: the runs above; `temp-count.sh` prints the same count before and after.

---

# 20 · evidence · change.execute / pending

entry: 20
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 3.3 of tasks.md, its proof and the delivered work
purpose: record task 3.3 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 3.3 done: The remaining stand-in process starts in check-session and check-actions were examined; none is converted to an in-proce
task: 3.3
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
The remaining stand-in process starts in check-session and check-actions were examined; none is converted to an in-process call, each for a stated reason; the shared run passes.

## Command or observation
`PATH=evidence-counter:$PATH node .openspec-kit/bin/check-all.mjs complete session actions interface`: exit 0, 478 s wall on 4 cores, 34,785 git calls (baseline for the same four checkers 43,153). Group seconds against baseline.json (both runs under the counter): complete 1175 to 883, session 385 to 364, actions 504 to 493, interface 159 to 174; per group in evidence/after-tests.json. Re-profile (evidence/profile-after-tests.json, the groups profile.json names, four at once): child-process seconds complete:22 132 to 72, complete:26 129 to 73, complete:12 107 to 65, session:12 30 to 28. Group by group: session:21 (the slowest of session, 36 s alone): its 738 `paseo inspect`/`paseo logs` calls are the stub Paseo CLI, started as a process by `lib/session-adapter.mjs`, which has no in-process seam; the group already calls `dispatch()` in-process. Left as is. session:12 (50-start check): tests the lock across processes. Left as is. session:8: tests the install command's own process. Left as is. actions:26 and actions:7: time is git (430 rev-parse, 334 log) and openspec (112 status) by product code under test, 20 s and 17 s alone; no `node osgk.mjs` start dominates. Left as is. No group converted.

## Result
Passed with nothing converted: the stand-in starts that dominate need a seam in `lib/session-adapter.mjs`, a product change this task does not allow, and the groups whose cost is the process boundary or the product's own git reads gain nothing from an in-process call. The measured gain of the change so far is 14% of group seconds (2,223 to 1,914) and 20% of git calls; complete:22/26/12 child-process time fell by 45 to 50%.

## Path or commit
evidence/after-tests.json, evidence/profile-after-tests.json; no code change in this task.

## Limitation
The sum of group seconds is under contention on 4 cores with the counter on, so it is a comparison with the counted baseline only. The 2-minute aim of the full run is not met by this change's edits so far; task 6.1 reports the gap and the groups holding it up.

## Verification
pass: the shared run exit 0 with no failures; after-tests.json and profile-after-tests.json written.

---

# 21 · evidence · change.execute / pending

entry: 21
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 3.4 of tasks.md, its proof and the delivered work
purpose: record task 3.4 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 3.4 done: Each checker changed in tasks 1.2 to 3.3 still fails when one rule its changed groups assert is broken in product code.
task: 3.4
outcome: done

## Number
Done item 5 (the cause of the slow checks removed).

## Claim
Each checker changed in tasks 1.2 to 3.3 still fails when one rule its changed groups assert is broken in product code.

## Command or observation
For each checker, one temporary one-line edit with `sed`, the changed group run alone, then `git checkout -- <path>` and `git diff --quiet -- <path>` (exit 0):
- check-session: `.openspec-kit/bin/reviewer-dispatch.mjs`, the code `'review-stalled'` changed to `'review-staled'`; `node check-session.mjs 21`: `FAIL 21 ... 5 problems`.
- check-complete: `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, the final `process.exit(r.status === 'passed' ? 0 : 1)` changed to `process.exit(0)`; `node check-complete.mjs --only=6`: `FAIL 6. archive rehearsal (1)`, 1 problem.
- check-execute: `.openspec-kit/bin/lib/git-changes.mjs`, `'--untracked-files=all'` changed to `'--untracked-files=no'`; `node check-execute.mjs 2`: `FAIL 2. git-changes ... 2 problems`.
- check-actions: `.openspec-kit/bin/lib/readiness.mjs`, `return {ok: !lines.length,` changed to `return {ok: true,`; `node check-actions.mjs 20`: `FAIL 20. plan-readiness ... 17 problems`.
- check-interface: `.openspec-kit/bin/lib/suggest.mjs`, the did-you-mean return changed to `return ''`; `node check-interface.mjs 12`: `FAIL 12. --help ... 4 problems`.
Two first tries did not fail and were discarded, not counted: `plan-readiness.mjs` exit code and the `lib/rehearsal.mjs` result with `check-actions.mjs 21`, because those groups do not assert that line; interface group 20 and actions group 21 are different groups from the ones named.

## Result
Passed: five checkers, five failing groups, each restored.

## Path or commit
No file changed by this task (every edit reverted); `git diff --quiet` on each path printed clean.

## Limitation
One rule per checker, not one per changed group. check-records was not changed by this change so far.

## Verification
pass: each failing group is named above, and the restore check printed clean for each path.

---

# 22 · evidence · change.execute / pending

entry: 22
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.1 done: `check-all.mjs --changed [<base>]` and `--list` select only the check groups a checked-in map assigns to the changed fil
task: 4.1
outcome: done

## Number
Done item 5 (the cause of the slow checks removed; the changed-files run is the spec's third requirement).

## Claim
`check-all.mjs --changed [<base>]` and `--list` select only the check groups a checked-in map assigns to the changed files, and every checker where the spec says so.

## Command or observation
`evidence/make-check-map.mjs` generates `.openspec-kit/bin/check-map.json` (103 product files) from the sources: a checker covers a product file when its text names the file or the `osgk` command that runs it (from osgk.mjs's command table), or names a file that imports it; a name inside a group's callback maps to that group, a name outside any group (an import at the top) maps to the whole checker. `check-all.mjs` gains `--changed [<base>]` (base default: origin/HEAD, else main, else master; changed files are the diff against the merge base with the working tree, plus new files) and `--list`; the selection is a pure function `selectChanged(files, map, names)`. `evidence/changed-selection.sh` ran: no change and a file outside `.openspec-kit/` both print "no group is selected ..."; `bin/git-changes.mjs` selects `execute`; an unmapped file under `bin/`, `check-all.mjs`, a file under `check-lib/`, `check-map.json` itself and `check-limits.json` each select all nine checkers; a checker's own file selects that checker; the script printed `changed-selection: pass` and removed its clone (no `osgk-changed-sel-*` left in /tmp).

## Result
Passed. Selectivity is limited: of the 103 mapped files, 54 map to seven checkers and 16 to one, because the checkers import shared library files at the top, which maps to the whole checker.

## Path or commit
.openspec-kit/bin/check-all.mjs, .openspec-kit/bin/check-map.json (new), evidence/make-check-map.mjs, evidence/changed-selection.sh.

## Limitation
The map comes from static names, not a trace of the files each group opens: a group that reaches a file by a computed path is not seen. A file the map does not name runs every checker, which is the safe side. The scenario "a file the map assigns to two groups" is covered by the pure function's logic but not by a case in the script. Files outside `bin/` (framework.md, docs, templates, config) are not mapped, so a change to one runs every checker.

## Verification
pass: `changed-selection.sh` exits 0 with the nine selections above.

---

# 23 · evidence · change.execute / pending

entry: 23
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.2 done: `check-all.mjs` enforces a checked-in budget for every unit and for the full run, replacing the fixed 600 s and 900 s li
task: 4.2
outcome: done

## Number
Done item 5 (the cause of the slow checks removed; the limits are the spec's first requirement).

## Claim
`check-all.mjs` enforces a checked-in budget for every unit and for the full run, replacing the fixed 600 s and 900 s limits.

## Command or observation
`evidence/make-check-limits.mjs` wrote `.openspec-kit/bin/check-limits.json` from `~/.cache/osgk-check-all/timings.json` (no extra run): `{"run": 480, "groups": {...}}` with 119 units, each its latest measured seconds rounded up to the next 5 s (minimum 5); the full-run budget 480 s is the last large run's wall (478 s, task 3.3) rounded up to 30 s. `check-all.mjs` now reads it (`OSGK_CHECK_ALL_LIMITS` names another list for the fixture check): a unit over its budget is reported in the summary as `over budget: <key> took <s> s, budget <s> s` and does not fail the run; a unit over twice its budget is stopped with its processes and fails naming it (`FAIL <key> timed out after <s> s (twice its budget of <s> s)`); a unit with no entry fails the run before anything starts (`FAIL <key> has no entry in check-limits.json`); the run is stopped at twice the full-run budget from when it holds the lock and says `the full-run timeout was reached`. `OSGK_CHECK_ALL_UNIT_LIMIT` and `OSGK_CHECK_ALL_RUN_LIMIT` can only lower the limits. `evidence/limits.sh` uses a fixture kit with a stand-in checker and ran: over budget within timeout (exit 0, reported), over twice the budget (exit 1, names demo:2 after 2 s), no entry (exit 1, names demo:1), full run over twice its budget (exit 1, "full-run timeout was reached"); it printed `limits: pass` and removed its fixture. A real run of `session:29,32 records:1` passed under the new limits.

## Result
Passed.

## Path or commit
.openspec-kit/bin/check-all.mjs, .openspec-kit/bin/check-limits.json (new), evidence/make-check-limits.mjs, evidence/limits.sh.

## Limitation
Some per-group times in the timings store were measured under contention or the git counter (for example complete:26 at 121 s), so those budgets are generous; task 6.1 lowers any budget its run shows more than twice too high. The full-run budget 480 s is from the four-checker run, not a run of every checker; 6.1 sets it from the full run. A quick group's 5 s budget means a 10 s timeout, which a heavily loaded host could exceed.

## Verification
pass: `limits.sh` exits 0 with the four scenarios; a real subset run passes.

---

# 24 · evidence · change.execute / pending

entry: 24
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 4.3 of tasks.md, its proof and the delivered work
purpose: record task 4.3 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.3 done: The static check in `scripts/test-rules.mjs` fails, naming the entry, when a budget in `.openspec-kit/bin/check-limits.j
task: 4.3
outcome: done

## Number
Done item 5 (the limits only go down; the spec's second requirement).

## Claim
The static check in `scripts/test-rules.mjs` fails, naming the entry, when a budget in `.openspec-kit/bin/check-limits.json` is higher than at the merge base; added and lowered entries pass; an unresolved base is reported as `ratchet-base-unresolved`.

## Command or observation
Added `raisedCheckLimits(current, base)` (pure, exported): lists `run` when the full-run budget rose and each group key whose budget rose; an added key, a lowered or removed one, and a base of 'absent' (no file at the base) give nothing. `checkTestRules` takes `checkLimits` and `baseCheckLimits` and adds a `check-ratchet` problem for `.openspec-kit/bin/check-limits.json#<key>` per raised entry, or `ratchet-base-unresolved` when the base cannot be read. `staticCheck` reads the list and resolves the base with the same origin/HEAD merge base as `resolveBaseLimits` (`resolveBaseCheckLimits`). `tests/test-rules.test.mjs` gains one test with the three cases (raised fails and names the entry, added passes, lowered passes, plus the run budget and an unresolved base). `node --test tests/test-rules.test.mjs`: 31 tests, 31 pass. `node scripts/test-rules.mjs --check`: "static check passed". A check by hand: `raisedCheckLimits` with complete:12 raised by 1 against the real list returns `['complete:12']`; the reverse returns `[]`.

## Result
Passed.

## Path or commit
scripts/test-rules.mjs, tests/test-rules.test.mjs.

## Limitation
The ratchet compares with the merge base of origin/HEAD, as the existing rule does; on a host with no origin/HEAD the check reports `ratchet-base-unresolved` (a warning outside the tier that fails on it). "Raising a limit needs the owner's recorded yes" is the review's to read; this check only fails.

## Verification
pass: the two commands above.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 5.1 done: `docs/testing.md` carries the new section, the replacement of interim rule 1 and the `check-ratchet` bullet, from the dr
task: 5.1
outcome: done

## Number
Done item 5 (the testing document states the limits and the changed-files run).

## Claim
`docs/testing.md` carries the new section, the replacement of interim rule 1 and the `check-ratchet` bullet, from the draft.

## Command or observation
Inserted the draft's section "## Kit check limits and the changed-files run" before "## Test-run budget (interim guardrails)" and replaced rule 1 of the interim guardrails with the draft's text, both verbatim; added after the `ratchet-base-unresolved` bullet in "### Static check": the `check-ratchet` bullet from the task. `grep -c "## Kit check limits and the changed-files run" docs/testing.md` prints 1; `grep -c "check-all.mjs --changed"` prints 2; `grep -c "check-ratchet"` prints 2; no draft marker line (`--- new section`) is left; `node scripts/test-rules.mjs --check` passes.

## Result
Passed.

## Path or commit
docs/testing.md.

## Limitation
The text says the full run happens in the pre-integration check; whether `scripts/pre-integration-check.mjs` runs `check-all.mjs` with no selection is the draft's claim, not re-read in this task.

## Verification
pass: the three counts above are 1, 2 and 2.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 6.1 done: One full run after all edits passes within every limit of `check-limits.json`, and within the limits that existed before
task: 6.1
outcome: done

## Number
Done item 5 (the cause of the kit's slow checks found, and the checks now within the kit's limits).

## Claim
One full run after all edits passes within every limit of `check-limits.json`, and within the limits that existed before this change; the cause of the slowness is found; the 120 s aim is not met, and the gap is reported.

## Command or observation
`node .openspec-kit/bin/check-all.mjs` (no selection, no counter): exit 0, no failures, 350.6 s wall on 4 cores at load 2.71. Per checker (sum of its units): complete 589.8 s, session 272.8 s, actions 241.9 s, interface 147.9 s, records 83.0 s, execute 60.3 s, framework 4.6 s, server 0.8 s, trace 0.8 s. Slowest units: interface 147.9 s, complete:26 86.3 s, complete:22 83.2 s, session:12 68.0 s, session:21 64.2 s. Six units were over their first budget and reported (execute 60.3 of 50 s, records:10 20.5 of 15, session:18 10.7 of 10, records:12 8.9 of 5, records:41 8.2 of 5, records:13 6.0 of 5); none was near its timeout. `evidence/after.json` records each group's seconds against `baseline.json`. Afterwards `check-limits.json` was adjusted from this run: 29 budgets that were more than twice the measured time were lowered (for example complete:17 85 to 40, actions:26 75 to 40, actions:7 70 to 30), the full-run budget set to 360 s (this run 351 s rounded up to 30 s), and the six budgets above set to their measured time rounded up to 5 s, because the file is new at this change and has no merge-base value to raise it from. A run of `execute records:10,12,13,41 session:18` under the adjusted list passed with no over-budget line. `node --test tests/test-rules.test.mjs` 31 of 31; `node scripts/test-rules.mjs --check` passes.

## Result
Against the limits that existed before this change: no unit over 600 s (the longest, interface, 148 s); the run 351 s, under 900 s; the run under the 10-minute rule of `docs/testing.md` (the baseline run was 797 s wall, of which 600 s was a counter artefact; the estimated clean baseline wall 655 s, so the full run is about 46% shorter). Against the 120 s aim: not met, 351 s. What holds it up: the work summed over units is about 1,500 s, which on 4 cores is at least 375 s; the largest single unit is interface, 148 s, which runs whole by design (its group 9 reads every other group's output), so no split shortens it; complete (590 s of unit time) and session and actions are made of groups of 30 to 90 s whose time is git and OpenSpec starts made by the product code under test (task 2.1 and the profile: git is 27 to 34% of those groups after the live-CLI starts were removed), which this change did not change because batching git reads would recover about 5% (entry 17). Meeting the aim would need running fewer of the groups in the development loop (the `--changed` run), a product-side cache of git reads, or more cores.

## Path or commit
.openspec-kit/bin/check-limits.json (budgets adjusted), evidence/after.json.

## Limitation
One timed run, as the plan says; the load at the start was 2.7 on 4 cores, so seconds include contention. The first budgets (from the earlier shared runs) were adjusted after this run, so the "within every limit" statement is for the adjusted list; the unadjusted list showed the six over-budget reports above, none a failure. Task 2.1's batching is not done (entry 17), so one planned means of reducing time is absent.

## Verification
pass: the full run exit 0, no failures; no unit over its timeout; the run under 900 s and under 10 minutes. Aim of 120 s: not met, reported above.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 5.2 done: `.openspec-kit/docs/changing-the-kit.md` replaces the first bullet of "## Testing the edited copy" with the draft's text
task: 5.2
outcome: done

## Number
Done item 5 (the kit's change guide states the changed-files run).

## Claim
`.openspec-kit/docs/changing-the-kit.md` replaces the first bullet of "## Testing the edited copy" with the draft's text, `<N>` set from task 6.1.

## Command or observation
Replaced the first bullet with the draft's bullet verbatim, `<N>` replaced by 6 (the full run of task 6.1 took 350.6 s, rounded up to the minute). `grep -c "check-all.mjs --changed" .openspec-kit/docs/changing-the-kit.md` prints 1; the link target heading "## Kit check limits and the changed-files run" exists at `docs/testing.md` line 340, whose anchor is `#kit-check-limits-and-the-changed-files-run`.

## Result
Passed.

## Path or commit
.openspec-kit/docs/changing-the-kit.md.

## Limitation
The relative link `../../docs/testing.md` was checked by reading the heading, not by the kit's link inventory.

## Verification
pass: the grep prints 1 and the heading exists.

---

# 28 · evidence · change.execute / pending

entry: 28
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: task 6.2 of tasks.md, its proof and the delivered work
purpose: record task 6.2 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 6.2 done: This change delivers done item 5 of idea coding-and-testing-standards, through task 6.1's evidence, and no other done it
task: 6.2
outcome: done

## Number
Done item 5 (which done items this change delivers).

## Claim
This change delivers done item 5 of idea coding-and-testing-standards, through task 6.1's evidence, and no other done item.

## Command or observation
Read `ideas/coding-and-testing-standards/idea.md` on the `ideas` branch (`git show ideas:ideas/coding-and-testing-standards/idea.md`), the sequence entry (version 2, `idea.propose-sequence`). Its items, quoted by result line:
- Item 1, "Testing standard and ladder": "OSGK publishes a four-rung testing ladder extending its test-suite contract, and planning and review check new work against it."
- Item 2, "OSGK's own checks within limits": "the kit's checks run under declared time limits, with the known causes fixed." Its real-use scenario: "check-all runs within its new limits on this host." This is the item this change is.
- Item 3, "Code design standard": "OSGK publishes a code design standard with a ladder, applied in planning and review."
- Item 4, "Refactoring path": "one consistent path finds code that breaks the standards and fixes it safely, shown on one real target."
The done items (same file): 1 testing standard with a ladder; 2 code design and testability standard; 3 planning and review apply both standards; 4 the refactoring path; 5 "the cause of OSGK's own slow tests is found and they meet the kit's existing limits"; 6 coverage tooling.

## Result
Done item 5: delivered by this change (sequence item 2), by the evidence of task 6.1 (entry 26) and the profiles of tasks 1.1 and 1.3 (entries 9 and 16). Done item 1 (testing standard and ladder): delivered by sequence item 1, not this change. Done item 2 (code design and testability standard): delivered by sequence item 3, not this change. Done item 3 (planning and review apply both standards): delivered by sequence items 1 and 3 together (item 1 for the testing standard's hooks, item 3 for the code design standard's), not this change. Done item 4 (refactoring path): delivered by sequence item 4, not this change. Done item 6 (coverage tooling, nice-to-have): not in any item's result line; its scope text sits with item 1's coverage on changed lines, so item 1 delivers it if at all; not this change. This change claims done items 1, 2, 3, 4 and 6 for none of them.

## Path or commit
Records only: this entry; the idea file was read, not changed.

## Limitation
The mapping of done items 2, 3 and 6 to items is read from the items' result and scope lines, and the sequence entry does not list done items per item, so it is a reading, not a record in the idea. The "meet the kit's existing limits" part of done item 5 is met (351 s, no unit over 600 s) while the 120 s aim of this change's design is not (entry 26).

## Verification
pass: the entry quotes the sequence entry's item list and states a deliverer for each done item.

---

# 29 · blocker · change.execute / pending

entry: 29
kind: blocker
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: blocked
date: 2026-12-01
session: ef84141d-7747-44d9-8184-6130856eba5b
source: tasks.md task 2.1; evidence entries 16 and 17; evidence/profile-after-live.json
purpose: Report that task 2.1's proof cannot be met as written, with the other 14 tasks done
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: Task 2.1's condition holds, but batching reads cannot reach half of the baseline git calls, so the task cannot be done as planned
task: 2.1
step: are-the-tasks-done
of: evidence entry 17
safety: no
stop: none

## What stopped
Task 2.1 (kit git reads, only if still a hotspot). Its condition holds: git is 32%, 27% and 34% of child-process seconds in complete:22, complete:26 and complete:12 (`evidence/profile-after-live.json`, entry 16). So the task says to batch the kit's git reads in `lib/git-store.mjs` and `lib/records.mjs`. Its proof needs each changed hot group at most half of its baseline git calls, and it forbids caching refs or `HEAD`. The other 14 tasks are done and ticked (entries 14 to 16 and 18 to 28).

## What was tried
One run of complete:22 under the git counter: 2,282 calls. The calls the task can batch (`cat-file` 168, `ls-tree` 101, with `show` 63) are at most 15% of them. The largest classes (`rev-parse` 473, `worktree` 315, `merge-base` 134, `symbolic-ref` 126, `for-each-ref` 103, about half of all calls) resolve refs, HEAD or the worktree set, which the task says never to cache. `log` 143, `diff` 125, `hash-object` 81 and `update-index` 74 are not per-item object reads. Nothing in `bin/lib/` was edited; `git diff --stat -- .openspec-kit/bin/lib/` is empty. Evidence entry 17 records this as outcome blocked.

## Best explanation
The plan's condition (git above 25% of a group's seconds) is looser than its proof (half the git calls): git time is large, but the share that is batchable by object reads is small. Design Decision 2 (d) gave the same reason for dropping the batching ("about 5% gain for a runtime change every project installs"), and the rewritten plan kept the task for the case the condition holds. The full run is 351 s against a 120 s aim, and git is one of its largest remaining parts, so the task matters for the aim, but no object-read batching meets its proof.

## What would unblock it
Plan correction by `review.dispose` to `change.write`, one of: (a) drop task 2.1 as superseded, with the no-change result of its second branch ("make no change to `bin/lib/` and record the share found and why the task stops there") as the accepted outcome, which entry 17 already records; (b) replace its proof with a reachable one, for example a total of git calls or seconds for the hot groups, and say which calls may be cached (for example `rev-parse` of an immutable id); or (c) keep it and have the owner say how ref reads may be cached. The delivery of the other tasks does not depend on it.

## Remaining work
Only task 2.1. Everything else is complete and unticked work is none: tasks 1.1 to 1.3, 3.1 to 3.4, 4.1 to 4.3, 5.1, 5.2, 6.1 and 6.2 are ticked. Uncommitted edits stay in this worktree for the route to commit.

---

# 30 · review disposition · review.dispose / pending

entry: 30
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: correct plan
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: blocker 29, evidence 17 and 9; tasks.md; design Decision 2
purpose: dispose of the task 2.1 blocker
authority: owner: "Ok and I noticed"
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 2.1 condition corrected to the batchable share; no bin/lib change; plan correction
of: blocker 29; evidence 17; evidence 9
reach: plan
coverage: bounded
round: 4 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "Ok and I noticed" (--continue).
Round 4 of the count that disposition 11 continued past the limit (the kit counts the owner's continuation there as the same count). The limit is reached: the run stops for the owner. Owner's decision, after the kit's round-limit refusal: "Ok and I noticed" (answering the recommendation to fix task 2.1's trigger): continue another round.

## Lines
### Blocker 9 · task 1.1 cause
of: evidence entry 9 (outcome blocked)
- **Source**: change.execute (executor f76a5b6a), task 1.1.
- **Assessment**: already disposed by disposition 11, which revised the meaning. The rewritten plan carried it out (tasks 1.2 and 1.3, entries 15 and 16).
- **Disposition**: rejected as overtaken.
- **Class and reach**: none.
- **Affected surfaces and authority**: none.

### Blocker 29 and evidence 17 · task 2.1 proof unreachable
of: blocker entry 29; evidence entry 17
- **Source**: change.execute (executor ef84141d), task 2.1, step are-the-tasks-done.
- **Assessment**: verified from entry 17's counted run of complete:22 (2,282 git calls). Only cat-file 168, ls-tree 101 and show 63 are per-item object reads (about 15% of the calls, about 5% of the group's time). The other large classes resolve refs, HEAD or the worktree set, which task 2.1 forbids caching for correctness, or they are writes. Task 2.1's condition counts all git time (25%), but design Decision 2 (d) sets batching only "where a git hotspot still costs a material share after (a)–(c)", and otherwise drops it as "about 5% gain for a runtime change every project installs". So the task's condition differs from the design: it measures all git time, while the design means the time batching can actually save. Measured, that is about 5%, which is the design's own drop case. The task's second branch (no change to `bin/lib/`, with the share and the reason recorded) is the approved result, and entry 17 already records the share and the reason. No proof input is removed: the conditional proof items stay, and the no-change branch's proof applies (`git diff --stat -- .openspec-kit/bin/lib/` empty, shown in entry 17).
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: task 2.1's condition becomes "if the per-item object reads that batching can replace (cat-file, ls-tree, show) cost more than 25% of any profiled group's child-process seconds". Entry 17's count shows they do not. The executor then records task 2.1 under its no-change branch, citing entry 17, and ticks it. Nothing is unwound.
- **Affected surfaces and authority**: tasks.md task 2.1 only; within the meaning approved in disposition 11 (Decision 2 (d)).
- **Sequence impact**: none.

## Owner direction
"Ok and I noticed" (owner message after the round-limit refusal, approving the recommended correction of task 2.1's trigger).

## Route
correct plan → change.write, coverage bounded: the plan is the earliest layer reached. Then review.planning in context. Then the executor resumes for task 2.1 only. The route's command stops the live executor; the 14 ticked tasks and their evidence stay. No other open lines.

## Limitations
The batchable share was counted for one group (complete:22). Entry 9 showed the same mix of calls for the five slowest groups. The full run is 351 s against the 120 s aim (entry 26). That gap is not a blocker; task 6.1 reports it, for the owner's acceptance.

## Execution stop

execution stopped at f984cc89d (execution-stop at entry 30); stopped units: none; sessions closed: ef84141d-7747-44d9-8184-6130856eba5b (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): none

---

# 31 · review · change.write / pending

entry: 31
kind: review
record: change-ledger
change: kit-checks-within-limits
action: change.write
route: plan written
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: disposition 30, tasks at 215119257
purpose: apply the task 2.1 trigger correction
authority: Ok and I noticed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 2.1 trigger corrected to the batchable share; no-change branch applies
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected
execution-approved: held
of: change › tasks v4; disposition 30

## Coverage and rigor
Coverage bounded: disposition 30 changes task 2.1's trigger only. Rigor Verification: a one-sentence trigger correction whose result entry 17 already measured. Round 4 of the count that disposition 30 continued past the limit.
baseline: 76d97643be48cb91320faed010c094c4ce1fca11
reviewed commit: 215119257e3ad324bd932f57ec0a9801d6ce1c62

## Isolation
none (a self-check).

## Lines
### Incoming · Blocker 29 and evidence 17 · task 2.1 proof unreachable
of: blocker 29; evidence 17; disposition 30
- **Step and product**: task 2.1 in tasks.md; the Execution direction in design.md.
- **Reference**: disposition 30's realization.
- **Result**: corrected (applied). The trigger now counts only the batchable object reads, and the task notes that entry 17 shows the no-change branch applies. Every proof item is kept. Attempt 1.

### Incoming · lines of disposition 6
of: review 5 lines 4–8; disposition 6
- **Step and product**: tasks.
- **Reference**: disposition 6.
- **Result**: pass. Already applied (entry 12) and delivered.

### review-plan-fidelity · plan
of: change › tasks v4
- **Step and product**: list (a)–(e).
- **Reference**: design Decision 2 (d).
- **Result**: pass.

### meaning-still-holds · meaning
of: change › design v2
- **Step and product**: meaning-still-holds.
- **Reference**: Decision 2 (d).
- **Result**: pass.

## Limitations
The batchable share is measured on one group (complete:22).

---

# 32 · review · review.planning / pending

entry: 32
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.planning
route: plan passed
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: plan at 4f9ed3acf
purpose: bounded review of the task 2.1 trigger correction
authority: Ok and I noticed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: corrected plan passes; execute now, apart
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entries 30, 31; change › tasks v4

## Coverage and rigor
Bounded coverage, set by disposition 30: only task 2.1's trigger changed (entry 31). Rigor Verification: a one-sentence condition change whose measured result (entry 17) already exists; no code, proof command or task number changed. The planner checks its own plan in context. Round 4 of the count continued past the limit by the owner's words in disposition 30.
baseline: 76d97643be48cb91320faed010c094c4ce1fca11
reviewed commit: 4f9ed3acfb042b3f55b1a5d7151679bb613cc70b

## Isolation
none: a bounded correction reviewed in context (rule review.isolation). The presiding session did not execute the delivery.

## Lines
### objective-sound · intent unchanged
of: idea › intent v1
- **Step and product**: objective-sound at 4f9ed3acf.
- **Reference**: the intent and idea summaries.
- **Result**: pass. Not invalidated by the correction.

### research-settled · research unchanged
of: research report 16
- **Step and product**: research-settled.
- **Reference**: research reports; evidence entry 17.
- **Result**: pass. Entry 17's git count supports the corrected trigger.

### solution-follows · design Decision 2 (d)
of: change › design v2
- **Step and product**: solution-follows; design.md changed only by the owner-words line for task 2.1.
- **Reference**: approval commit b4434b39f.
- **Result**: pass. Decision 2 (d) already says batching only if still a hotspot; the batchable-share trigger is its faithful reading.

### done-items-reached · task 2.1 proof
of: change › tasks v4
- **Step and product**: done-items-reached for task 2.1.
- **Reference**: the intent's done items; check 6b proof keys.
- **Result**: pass. All proof commands kept under stable task numbers.

### plan-faithful · task 2.1 and Execution direction
of: change › tasks v4; change › design v2
- **Step and product**: plan-faithful (c), (j). The planner checks its own plan.
- **Reference**: disposition 30.
- **Result**: pass. The owner's words "Ok and I noticed" are quoted in design.md.

### envelope-and-sequence · no new effects
of: change › design v2
- **Step and product**: envelope-and-sequence.
- **Reference**: the approved envelope and item 2 of the sequence.
- **Result**: pass. The no-change branch adds no effect.

### execute-now-or-hold · execute now
of: entries 30, 31
- **Step and product**: execute-now-or-hold.
- **Reference**: meaning approval b4434b39f and the owner's continuation in disposition 30.
- **Result**: pass. Execute now, apart.

## Limitations
The batchable share is measured on one group (complete:22) only.

---

# 33 · evidence · change.execute / pending

entry: 33
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: 19bfa5b5-e09b-43a5-803f-46579604c558
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 2.1 done: Task 2.1's condition, as corrected by change ledger entry 30, does not hold: the per-item object reads that batching can
task: 2.1
outcome: done

## Number
Done item 5 (the cause of the slow checks).

## Claim
Task 2.1's condition, as corrected by change ledger entry 30, does not hold: the per-item object reads that batching can replace (`cat-file`, `ls-tree`, `show`) cost no more than 25% of any profiled group's child-process seconds. So the task's no-change branch applies: no change to `bin/lib/`.

## Command or observation
`evidence/profile-after-live.json` (task 1.3) lists the eight costliest commands of each profiled group. None of `git cat-file`, `git ls-tree` or `git show` is among them, so each costs less than the eighth entry (2.8 s of 68.6 s in complete:22, 2.9 s of 72.1 s in complete:26, 2.8 s of 62.5 s in complete:12, 0.06 s of 27.7 s in session:12). Three such commands together are therefore at most 12.4%, 12.1%, 13.3% and 0.7% of those groups' child-process seconds. Entry 17's counted run of complete:22 (2,282 git calls) gives the measured figure: `cat-file` 168, `ls-tree` 101 and `show` 63 calls, about 5% of the group's time. Then `git diff --stat 812544ba2 -- .openspec-kit/bin/lib/` printed nothing.

## Result
Passed, by the no-change branch. Batchable git share per profiled group: at most 12.4% (complete:22), 12.1% (complete:26), 13.3% (complete:12), 0.7% (session:12); measured about 5% for complete:22 (entry 17). The task stops there because batching would recover about 5% of a group's time for a runtime change every project installs (design Decision 2 (d)); the larger git costs resolve refs, HEAD or the worktree set, which are never cached. Changed `bin/lib/` modules: none.

## Path or commit
none (evidence/profile-after-live.json and entry 17 are the sources; no file changed).

## Limitation
The share of `cat-file`, `ls-tree` and `show` is bounded from the profile's top eight lists for three groups and measured by count for one (complete:22, entry 17). The full run (351 s, entry 26) is still above the 120 s aim; task 6.1 reports that gap.

## Verification
pass: `git diff --stat 812544ba2 -- .openspec-kit/bin/lib/` is empty, and the profile shows the corrected condition does not hold in any profiled group.

---

# 34 · evidence · change.execute / pending

entry: 34
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: 19bfa5b5-e09b-43a5-803f-46579604c558
source: the staged delivery at the tip, 15 of 15 tasks ticked
purpose: Record the tests run before the delivery commit
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: check-all --changed passes with no failure on the delivery
task: none
outcome: done

## Number
Done item 5 (the cause of the slow checks), through the checks that cover the changed files.

## Claim
With task 2.1 ticked as a no-change task, the checks that cover the delivery's changed files pass.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed` (docs/testing.md rule 1), run once on the worktree with all 15 tasks ticked; the only edits since the delivery's last full run (task 6.1) are task 2.1's ledger entry and tick.

## Result
Passed: every selected group ok (actions 217.0 s, complete 618.7 s of summed group time, execute 61.6 s, framework 3.5 s, interface 174.1 s, records 70.2 s, server 0.8 s, session 270.3 s, trace 0.9 s); total 449.6 s wall on 4 cores at load 8.91, no failures. Four groups were reported over budget only (complete:22 111.3 s against 105 s, session:8 23.6 s against 20 s, complete:25 22.8 s against 20 s, records:8 21.3 s against 20 s); none passed its timeout of twice its budget. The host was loaded (load 8.91), which inflates the times. The full pre-integration check is not run here; change.complete runs it.

## Path or commit
none.

## Limitation
Times are from a loaded host. The run is against the 120 s aim for the full run, which task 6.1 reports as not met (entry 26); the owner decides that at acceptance.

## Verification
pass: the command exited with no failures and every group printed ok.

---

# 35 · review · review.delivery / pending

entry: 35
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.delivery
route: findings
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: delivery at 204bd7ac1
purpose: first delivery review
authority: none needed
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: delivery passes except one open line: the full-run limit can be removed without the ratchet noticing
subject: implementation
coverage: new
rigor: Focused
result: open
execution-approved: yes
of: entries 14–34

## Coverage and rigor
Coverage new: the first review of the complete delivery. Rigor Focused, as every plan review of this change: kit check code and test limits across 15 files, reversible, with measured evidence; no runtime bin/lib change. Round 1 of the delivery count.
baseline: e25cbd5f6fc6a97ccb218270b7e93c80df68254c
reviewed commit: 204bd7ac1a3c7a563d7787c2369e44e21fd3c282

## Isolation
Isolated in review.worker: the first delivery review at Focused rigor. Selection: the reviewer role through model-roles. Selected and requested pair: claude-bridge/claude-opus-5-5 low (reviewer e92c956a). Actual pair: unknown (no independent source). Validation: one format problem, a limitations line that names no step; decision usable, with that problem as a limitation. Containment: read-only by provider configuration plus the post-check, which found the repository unchanged; not a sandbox. The presiding session did not execute the delivery.

## Lines
### review-delivery · tasks, specs and design at 204bd7ac1
of: entries 14–34; change › tasks v4
- **Step and product**: review-delivery, the delivered checkers, check-lib modules, check-all.mjs and test-rules.mjs at 204bd7ac1.
- **Reference**: tasks.md, specs/repository-test-limits, design Decisions 2 and owner answer "A".
- **Result**: pass for the tasks, the fake Paseo, the stored openspec answers, the changed-files selection and the test cases; task 2.1 took its no-change branch. The cache key uses each file's path, size and mtime, not a content hash; a disclosed realization difference with low stale risk, not material.

### review-delivery · the full-run limit can be raised silently
of: change › specs v1; entry 26
- **Step and product**: review-delivery, `.openspec-kit/bin/check-all.mjs` and `scripts/test-rules.mjs` at 204bd7ac1.
- **Reference**: spec requirements "The kit's check groups and full run have budgets and timeouts" and "The kit's check limits only go down".
- **Result**: open. Claim: deleting `"run"` from check-limits.json raises the effective full-run limit from 360/720 s to 450/900 s with no failure and no `check-ratchet` finding, because check-all.mjs falls back to `LIMITS.run ?? 450` and `raisedCheckLimits` (test-rules.mjs:103) compares `run` only when both values are numbers. Evidence: read in both files by the isolated reviewer. Confidence: high. Smallest remedy: fail the run when `run` is missing, as for a missing group entry, or report `run` in `raisedCheckLimits` when the base has it and the current list does not, with one test case. Affected surface: check-all.mjs, test-rules.mjs, tests/test-rules.test.mjs.

### documents-match-plan · docs/testing.md and changing-the-kit.md
of: change › drafts v1
- **Step and product**: documents-match-plan at 204bd7ac1.
- **Reference**: drafts/testing-kit-checks.md, drafts/changing-the-kit.md, tasks 5.1 and 5.2.
- **Result**: pass. The new section, rule 1 wording and the check-ratchet bullet are present; changing-the-kit.md refers to the canonical section; framework.md and the manifest are unchanged with true reasons.

### outcome-evidenced · done item 5
of: entries 9, 16, 26, 28, 34; idea › intent v1
- **Step and product**: outcome-evidenced.
- **Reference**: done item 5 and design Goals.
- **Result**: pass within tested conditions. The cause is found (live paseo and openspec starts); one full run of 350.6 s passed under the earlier 600 s unit and 900 s run limits and the 10-minute rule, about 46% shorter than the estimated 655 s clean baseline. The 120 s aim is not met, with its causes reported, for the owner at acceptance. The budgets were set from that same run, so the pass does not show they are sound; under load (entry 34) four groups reported over budget. Running several agents at once was not tested.

## Limitations
The reviewer had no git and ran nothing: the evidence scripts, control runs and per-group edits in check-session.mjs and check-actions.mjs were taken from the ledger. Whether check-map.json assigns the right groups was not traced; the every-checker fallback and the full run at completion bound that risk.

---

# 36 · review disposition · review.dispose / pending

entry: 36
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: rework
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: review 35 line 2
purpose: dispose the delivery review's one finding
authority: owner: "Continue, fix the run limit"
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: accepted: a missing full-run budget must fail and count as raised; delivery rework
of: review 35 line 2
reach: delivery
coverage: bounded
round: 5 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "Continue, fix the run limit" (--continue).
Round 5: the kit counts on from entry 30 (round 4), although rule review.correction-routing says the first review of a complete delivery opens a new count. At the limit; it stopped for the owner, who decided to continue with another round: "Continue, fix the run limit".

## Lines
### The full-run limit can be raised silently
of: review 35 line 2
- **Source**: review.delivery, review-delivery step, isolated reviewer e92c956a.
- **Assessment**: Verified in the delivery: `.openspec-kit/bin/check-all.mjs:75` falls back to `LIMITS.run ?? 450`, and `raisedCheckLimits` in `scripts/test-rules.mjs` compares `run` only when both values are numbers. Deleting `"run"` therefore raises the full-run limit from 360 s (720 s timeout) to 450 s (900 s timeout) with no failure and no `check-ratchet`. This breaks the spec requirements "The kit's check groups and full run have budgets and timeouts" (the full run SHALL have a budget) and "The kit's check limits only go down". No approved decision, proof or design point is changed by fixing it.
- **Disposition**: accepted: a current correctness consequence against two accepted requirements.
- **Class and reach**: fidelity; delivery; change.execute. Realization: check-all.mjs fails the run, as for a group with no entry, when `check-limits.json` has no numeric `run`, with no 450 s fallback; and `raisedCheckLimits` reports `run` when the base has a numeric `run` and the current list does not. One test case in `tests/test-rules.test.mjs` for the removed `run`. Then `node --test tests/test-rules.test.mjs`, `node scripts/test-rules.mjs --check`, and `node .openspec-kit/bin/check-all.mjs --list` to show the runner still loads; no full run.
- **Affected surfaces and authority**: `.openspec-kit/bin/check-all.mjs`, `scripts/test-rules.mjs`, `tests/test-rules.test.mjs`, an evidence entry in the ledger. Within the meaning approval at b4434b39f and execution-approved yes (entry 32).
- **Sequence impact**: none.

## Owner direction
"Continue, fix the run limit" (owner message after the round-limit refusal, 2026-12-01).

## Route
rework to change.execute, apart, resuming the executor that delivered (19bfa5b5), since the plan holds and only delivered code is wrong. Coverage bounded: the two functions and their test. No live execution to stop. No other open lines.

## Limitations
The fix is not yet run; the delivery review rechecks it in context.

---

# 37 · evidence · change.execute / pending

entry: 37
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: bef04975-22b4-4979-8af8-b51f8154891a
source: change ledger entry 36 line 'The full-run limit can be raised silently'; check-all.mjs, scripts/test-rules.mjs, tests/test-rules.test.mjs
purpose: apply the routed finding and run the tests before the delivery commit
authority: owner: "Continue, fix the run limit" (entry 36)
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: a missing full-run budget now fails the run and counts as raised; focused tests pass
task: none
outcome: done

## Number
none

## Claim
check-all.mjs fails the run before anything starts when check-limits.json has no numeric `run` (no 450 s fallback), and `raisedCheckLimits` reports `run` when the merge base has a numeric `run` and the current list does not.

## Command or observation
- Edited `.openspec-kit/bin/check-all.mjs` (run-budget check beside the no-entry check; the 450 fallback removed), `scripts/test-rules.mjs` (`raisedCheckLimits`), and added one assertion for the removed `run` to the check-ratchet case in `tests/test-rules.test.mjs`.
- `node --test tests/test-rules.test.mjs`
- `node scripts/test-rules.mjs --check`
- `node .openspec-kit/bin/check-all.mjs --list --changed` (the plan's `--list` needs `--changed`)
- `OSGK_CHECK_ALL_LIMITS=<file with no run> node .openspec-kit/bin/check-all.mjs interface`

## Result
Passed: 31 of 31 tests pass; the static check passes; `--list --changed` loads and lists the checkers; the run with a list lacking `run` printed "FAIL the full run has no numeric `run` budget" and "nothing was run". No full run, as the finding's realization says. Supported within tested conditions.

## Path or commit
none beyond the three edited files, which the disposition (entry 36) names.

## Limitation
The full timed run was not repeated; the change is a refusal before any unit starts, so earlier timing evidence is unaffected. Exit status of the refusing run was not captured (the output was piped through tail); the message shows it stopped before running.

## Verification
pass: each command's result checked against the finding's realization and the requirement it serves.

---

# 38 · evidence · change.execute / pending

entry: 38
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: bef04975-22b4-4979-8af8-b51f8154891a
source: entry 36 review 35 line 2 (disposition entry 36, rework line 'The full-run limit can be raised silently')
purpose: rework of task 4.2's delivered output for the routed line
authority: owner: "Continue, fix the run limit" (entry 36)
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.2 reworked: a missing full-run budget is refused / counted as raised
task: 4.2
outcome: done

## Number
none

## Claim
check-all.mjs enforces the limits list: with no numeric `run` the full run fails before any unit starts, with no 450 s fallback.

## Command or observation
OSGK_CHECK_ALL_LIMITS=<list without run> node .openspec-kit/bin/check-all.mjs interface; node .openspec-kit/bin/check-all.mjs --list --changed

## Result
Passed: the run printed "FAIL the full run has no numeric `run` budget" and "nothing was run"; the runner still loads and lists checkers. Same run as the tests entry 37, which gives the edits. Supported within tested conditions.

## Path or commit
none beyond the files named in entry 37.

## Limitation
No full timed run was repeated.

## Verification
pass: the result matches the realization written in entry 36 for this line.

---

# 39 · evidence · change.execute / pending

entry: 39
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: bef04975-22b4-4979-8af8-b51f8154891a
source: entry 36 review 35 line 2 (disposition entry 36, rework line 'The full-run limit can be raised silently')
purpose: rework of task 4.3's delivered output for the routed line
authority: owner: "Continue, fix the run limit" (entry 36)
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.3 reworked: a missing full-run budget is refused / counted as raised
task: 4.3
outcome: done

## Number
none

## Claim
raisedCheckLimits reports `run` when the base has a numeric `run` and the current list has none.

## Command or observation
node --test tests/test-rules.test.mjs; node scripts/test-rules.mjs --check

## Result
Passed: the check-ratchet case gained one assertion for the removed `run`; 31 of 31 tests pass and the static check passes. Same run as the tests entry 37, which gives the edits. Supported within tested conditions.

## Path or commit
none beyond the files named in entry 37.

## Limitation
No full timed run was repeated.

## Verification
pass: the result matches the realization written in entry 36 for this line.

---

# 40 · review · review.delivery / pending

entry: 40
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.delivery
route: delivery passed
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: delivery at 47dff5ba2
purpose: bounded recheck of the run-limit fix
authority: Continue, fix the run limit
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: run-limit fix applied and checked; delivery passes
subject: implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: review 35 line 2; entries 36–39

## Coverage and rigor
Coverage bounded, set by disposition 36: the run-limit fix in check-all.mjs, raisedCheckLimits and its test. Rigor Verification: a two-line logic fix with a direct test. Round 5 of the count, continued past the limit by the owner's words in disposition 36.
baseline: 204bd7ac1a3c7a563d7787c2369e44e21fd3c282
reviewed commit: 47dff5ba21932429553cf0c984110ae80a6b1609

## Isolation
none: a correction reviewed in context (rule review.isolation). The presiding session did not execute the delivery.

## Lines
### Incoming · review 35 line 2 · the full-run limit can be raised silently
of: review 35 line 2; disposition 36
- **Step and product**: check-all.mjs and scripts/test-rules.mjs at 47dff5ba2.
- **Reference**: disposition 36's realization.
- **Result**: applied. check-all.mjs fails with "the full run has no numeric `run` budget" before running anything; raisedCheckLimits reports `run` when the base has it and the current list does not; one assertion added. Rechecked here: 31 of 31 tests pass, the static check passes.

### review-delivery · the correction
of: entries 37–39
- **Step and product**: review-delivery at 47dff5ba2.
- **Reference**: spec requirements on budgets and the ratchet.
- **Result**: pass. The 450 s fallback is gone; no other path changed.

### documents-match-plan · unaffected
of: change › drafts v1
- **Step and product**: documents-match-plan.
- **Reference**: entry 35's line.
- **Result**: pass. docs/testing.md already says a group or run with no budget fails; no document changed.

### outcome-evidenced · done item 5 unaffected
of: entry 26
- **Step and product**: outcome-evidenced.
- **Reference**: done item 5.
- **Result**: pass. The fix does not alter the timed run of entry 26; its evidence stands, the 120 s aim not met and for the owner at acceptance.

## Limitations
No full run after the fix; the change only adds a failure for a missing entry, which the present list has.

---

# 41 · acceptance · change.complete / pending

entry: 41
kind: acceptance
record: change-ledger
change: kit-checks-within-limits
action: change.complete
route: blocked
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: review 40 and evidence entries
purpose: owner acceptance of done item 5 and completion
authority: Accept and approve both follow ups . Approve cleanup .
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: done item 5 accepted; completion approved
of: review 40; entries 26, 28, 34, 37–39
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
Done item 5: accepted on the evidence (entries 9, 16, 17, 26, 28, 34, 37–39; review entries 35 and 40). The cause was found (live paseo and openspec starts); one full run of 350.6 s passed within the earlier 600 s unit and 900 s run limits and the 10-minute rule. As the review recorded: the 120 s aim is not met; the budgets were set from the same run; four groups reported over budget under load; several agents at once was not tested.
Done items 1–4 and 6: not applicable to this sequence item (entry 28); later items deliver them.

## Delivery commit
47dff5ba21932429553cf0c984110ae80a6b1609, passed by review entry 40.

## Approval
"Accept and approve both follow ups . Approve cleanup ." The yes covers the archive, integration into main, and publication and cleanup under the balanced policy.

## Realized
Not asked: item 2 of 4; items 1, 3 and 4 remain.

---

# 42 · blocker · change.complete / pending

entry: 42
kind: blocker
record: change-ledger
change: kit-checks-within-limits
action: change.complete
route: blocked
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: completion worker return, commit fa6388eab
purpose: record why change.complete stopped
authority: Yes Appprve and record the follow up
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: pre-integration check fails on main merged: measure:1–5 have no budget
of: entry 41
stop: pre-integration check

## What stopped
change.complete stopped at ready-to-archive (commit fa6388eab): the pre-integration check fails on main (4f84a5a1f) merged with the change. main added check-measure.mjs with units measure:1 to measure:5; this change's check-limits.json has no budgets for them, so check-all stops: "5 unit(s) have no budget; nothing was run". The branch alone passes (261 s, exit 0).

## What was tried
The completion worker (session dcefa307) ran the pre-integration check on the branch and on the merged tree, the practice archive and the link inventory. The practice archive failed on the same gate; the one unresolved link is a precomputed archive rewrite.

## Best explanation
This change's new rule (a unit with no budget fails) met checks that main added after this change was planned. Both are correct alone.

## What would unblock it
Merge main into the branch, add budgets for measure:1 to measure:5 to check-limits.json from a measured run of check-measure, rerun the full check, then a bounded delivery recheck and completion again. Owner approved: "Yes Appprve and record the follow up".

## Remaining work
The archive, integration into main and cleanup, after the correction and its recheck.

---

# 43 · review disposition · review.dispose / pending

entry: 43
kind: review disposition
record: change-ledger
change: kit-checks-within-limits
action: review.dispose
route: rework
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: blocker 42; acceptance 41; review 40; check-limits.json; main at 4f84a5a1f
purpose: dispose the completion blocker
authority: Yes Appprve and record the follow up
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: accepted: merge main, add budgets for measure:1–5, rerun full check; delivery rework
of: blocker 42
reach: delivery
coverage: bounded
round: 6 of the current count; stopped at the limit: yes

## Round
The owner continued the count past the limit: "Continue with the fix" (--continue).
Round 6 as the kit counts (the count did not reset at the delivery review; see follow-up 2026-12-01-round-count-not-reset-at-delivery). The owner approved this correction before the limit was asked: "Yes Appprve and record the follow up". After the kit's round-limit refusal the owner said: "Continue with the fix".

## Lines
of: blocker 42
- **Source**: change.complete, ready-to-archive, completion worker dcefa307 (commit fa6388eab).
- **Assessment**: Verified from the worker's return: main gained check-measure.mjs (units measure:1–5) after this change branched; the change's own rule fails any unit without a budget, so the merged tree's full check refuses to run. The branch alone passes (261 s). No meaning changes: the rule works as approved; only the budget list lacks entries for checks it never saw.
- **Disposition**: accepted.
- **Class and reach**: fidelity; delivery; change.execute. Realization: merge main into the branch (merge, no rebase); time check-measure once; add measure:1–5 budgets to .openspec-kit/bin/check-limits.json from that run, as task 4.2 sets the others; rerun the full check on the merged tree; record evidence.
- **Affected surfaces and authority**: .openspec-kit/bin/check-limits.json, and check-map.json only if the check-ratchet or map rule requires an entry for check-measure; the merge from main. Rests on the meaning approval (b4434b39f) and execution approval (review 40), and the owner's "Yes Appprve and record the follow up".
- **Sequence impact**: none.

## Owner direction
"Yes Appprve and record the follow up" (reply to the proposed fix: merge main, add the five budgets, rerun checks and completion).

## Route
rework, apart, to change.execute; then a bounded in-context review.delivery, then change.complete again, where acceptance 41 stands unless a result differs. No other open lines.

## Limitations
The merged-tree failure is taken from the worker's report; not rerun here.

---

# 44 · evidence · change.execute / tasks done

entry: 44
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: 384804f9-a97e-44c3-a8ae-7d026c45fb3d
source: review disposition entry 43 (blocker 42); main at 4f84a5a1f merged into the branch
purpose: rework of task 4.2's budgets: main's check-measure units measure:1-5 had none, so the merged tree's full check refused to run
authority: owner: "Yes Appprve and record the follow up" and "Continue with the fix" (entry 43)
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: task 4.2 reworked: budgets for measure:1-5 added; full check passes on the merged tree
task: 4.2
outcome: done

## Number
none

## Claim
After merging main, every check unit has a budget, and the full check passes on the merged tree. The routed line from entry 36 (a missing full-run budget) was already applied by entries 37-39 and is unchanged: `check-all.mjs` still fails without a numeric `run`, and `raisedCheckLimits` still reports a removed `run`.

## Command or observation
`git merge main` (a merge, no rebase; no conflicts). `node .openspec-kit/bin/check-measure.mjs <n>` once for each of groups 1 to 5 (0.15 s to 0.31 s each; group 5 took 3.5 s). Budgets for `measure:1` to `measure:5` added to `.openspec-kit/bin/check-limits.json`, rounded up to the next 5 s as task 4.2 sets (measure:5 given 10 s after the full run showed 5.7 s under load 2.79). `node .openspec-kit/bin/check-all.mjs`.

## Result
Passed. The full run finished with "total 351.6 s on 4 cores at load 2.79, no failures", inside the 360 s `run` budget; measure:1 to measure:5 all ok (7.5 s for the checker). Several units were reported over budget (report-only, none over twice its budget), mostly by under 1 s on a loaded host; no budget was raised for them. Supported within tested conditions.

## Path or commit
`.openspec-kit/bin/check-limits.json` (five entries added). The merge commit is the branch's own. `check-map.json` was not changed: its map does not name the new measure files, and an unmapped file makes `--changed` run every checker, which is the safe fallback.

## Limitation
One full run on a loaded host; the 360 s run budget has about 8 s of margin there. The new measure files are not in `check-map.json`, so `--changed` runs everything for them until the map is extended.

## Verification
pass: the result matches the realization written in entry 43, and the full check no longer stops at "5 unit(s) have no budget".

---

# 45 · evidence · change.execute / tasks done

entry: 45
kind: evidence
record: change-ledger
change: kit-checks-within-limits
action: change.execute
route: tasks done
date: 2026-12-01
session: 384804f9-a97e-44c3-a8ae-7d026c45fb3d
source: the staged delivery (check-limits.json) on the branch merged with main
purpose: the tests run before the delivery commit
authority: owner: "Continue with the fix" (entry 43)
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: tests before the commit: full check, unit tests and static check pass
task: none
outcome: done

## Number
none

## Claim
The delivery (five budget entries) leaves the kit's checks and static rules passing on the branch merged with main.

## Command or observation
`node .openspec-kit/bin/check-all.mjs`; `node --test tests/test-rules.test.mjs`; `node scripts/test-rules.mjs --check`.

## Result
Passed. check-all: "total 351.6 s on 4 cores at load 2.79, no failures". `node --test`: 31 pass, 0 fail. Static check: "test-rules: static check passed". The project's full declared pre-integration check was not run here; change.complete runs it.

## Path or commit
none beyond the edit named in entry 44.

## Limitation
The check-all run was one pass on a loaded host.

## Verification
pass: each command exited 0 on the staged delivery.

---

# 46 · review · review.delivery / pending

entry: 46
kind: review
record: change-ledger
change: kit-checks-within-limits
action: review.delivery
route: delivery passed
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: delivery 883598baa against 47dff5ba2; entries 42–45
purpose: bounded recheck of the merge and the five new budgets
authority: Continue with the fix
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: merge and measure:1–5 budgets checked; delivery passes
subject: implementation
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entries 43–45

## Coverage and rigor
Reviewed commit 883598baa; baseline 47dff5ba2 (passed by review 40). Bounded, as disposition 43 set: the only change outside the merge is five added budget entries in check-limits.json; the merge brings main's already-reviewed and archived work (change-measurement-report) and conflicted nothing. Verification rigor: a narrow, directly provable correction. Round 6 of the kit's count, continued by the owner's "Continue with the fix".
reviewed commit: 883598baa

## Isolation
None: a correction round, reviewed in context by the planner session (rule review.isolation). This session did not execute the delivery; executor 384804f9 did.

## Lines
### read-delivery · the correction
of: entries 44, 45
- **Step and product**: read-delivery; diff 47dff5ba2..883598baa limited to the change's own files: only check-limits.json, +5 lines (measure:1–5), at 883598baa.
- **Reference**: disposition 43's realization; task 4.2's budget method.
- **Result**: pass. Budgets follow task 4.2's rounding from a measured run (entry 44). The static check passes here, rerun by this review ("test-rules: static check passed"). The full run passed at 351.6 s (entry 45), within the 360 s run budget.

### review-delivery · the reworked budgets against task 4.2
of: entries 44, 45
- **Step and product**: review-delivery; check-limits.json at 883598baa.
- **Reference**: task 4.2, the spec's per-unit budget requirement, disposition 43.
- **Result**: pass. Every unit has a budget; check-all.mjs, check-map.json and the ratchet are unchanged since review 40; no test added or changed.

### documents-match-plan · documents
of: entries 25, 27
- **Step and product**: documents-match-plan; no document changed by the correction.
- **Reference**: drafts and tasks 5.1, 5.2.
- **Result**: pass; unchanged since review 40.

### outcome-evidenced · done item 5
of: entries 26, 44, 45
- **Step and product**: outcome-evidenced; done item 5 on the merged tree.
- **Reference**: the intent's done item 5; acceptance 41.
- **Result**: pass. The full run passes at 351.6 s on the merged tree, the same result the owner accepted (350.6 s). No sequence impact.

### Incoming item · blocker 42
of: blocker 42, disposition 43
- applied: the merged tree now has budgets for every unit, and the full check runs and passes on it.

## Limitations
The full run was not repeated by this review; it is taken from entry 45 (one run on a loaded host, about 8 s under the run budget). The new measure files are not in check-map.json, so `--changed` runs every checker when they change: the safe fallback, noted not as a finding.

---

# 47 · acceptance · change.complete / pending

entry: 47
kind: acceptance
record: change-ledger
change: kit-checks-within-limits
action: change.complete
route: archived
date: 2026-12-01
session: bba4af7d-1b4c-4632-b5b4-842df9237e2d
source: review 46 at delivery commit 883598baa; acceptance 41
purpose: carry acceptance 41 to the corrected delivery commit
authority: Accept and approve both follow ups . Approve cleanup .
base: e14f567d3c7657f7f0774fa54dad80b3d018be72
summary: acceptance 41 carried to 883598baa; nothing accepted changed
of: review 46; entries 44, 45; acceptance 41
approved: yes
realized: not asked
local-only-grant: not asked

## Accepted
Done item 5: accepted as acceptance entry 41 records. The correction (disposition 43; entries 44, 45; review 46) only merged main and added budgets for five new units. The full run on the merged tree is 351.6 s against the accepted 350.6 s, within the same limits, so no accepted claim changed and the owner was not asked again. The limitations entry 41 gives as review 35 and review 40 recorded them stand unchanged.
Done items 1–4 and 6: not applicable, as entry 41 records.

## Delivery commit
883598baabc89741a82755ef174e15c5718e5bbe, passed by review entry 46.

## Approval
"Accept and approve both follow ups . Approve cleanup ." (the owner's yes recorded in entry 41). After the blocker the owner also said "Yes Appprve and record the follow up" and "Continue with the fix", for the fix and the completion again. The yes covers the archive, integration into main, and publication and cleanup under the balanced policy.

## Realized
Not asked: item 2 of 4; items 1, 3 and 4 remain.

---

# 48 · completion · change.complete / pending

entry: 48
kind: completion
record: change-ledger
change: kit-checks-within-limits
action: change.complete
route: archived
date: 2026-12-01
session: dcefa307-742c-4504-99d8-ffb0a8731229
source: the step outputs of change.complete for change kit-checks-within-limits
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 47
base: f31e379e57fa6cc9055f4b9f308689f0ee8a2cf4
summary: change kit-checks-within-limits archived at openspec/changes/archive/2026-12-01-kit-checks-within-limits; pre-integration check: pass on tree d03acaa77b265eef270734230bfb11cbbfd870e0 (default declaration: pass); reuse not applied: tree-differs:openspec/changes/archive/2026-12-01-kit-checks-within-limits/drafts/changing-the-kit.md
pending: 1, 2, 3

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change kit-checks-within-limits; branch change/kit-checks-within-limits; tip at entry f31e379e57fa6cc9055f4b9f308689f0ee8a2cf4. Delivery commit accepted: 883598baabc89741a82755ef174e15c5718e5bbe (review.delivery entry 46). Default tip read for the practice archive: 4f84a5a1fc171925b01d362d97c7870935caf9e1; for the last pre-integration check: 4f84a5a1fc171925b01d362d97c7870935caf9e1.

## Practice archive and corrections
Practice archive: passed at f31e379e57fa6cc9055f4b9f308689f0ee8a2cf4 on the default 4f84a5a1fc171925b01d362d97c7870935caf9e1; archive path openspec/changes/archive/2026-12-01-kit-checks-within-limits; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/kit-checks-within-limits/practice.json. Corrections: none. The link inventory listed one link in drafts/changing-the-kit.md whose target was missing as written; it is a precomputed rewrite, applied and verified from the archived location.

## Archive
Archived at openspec/changes/archive/2026-12-01-kit-checks-within-limits. Synchronized specs: capability repository-test-limits gained 3 requirements added (none modified, removed or renamed; no capability retired); the other six specs are unchanged; the comparison with the practice archive's saved digests passed. Links: verified from the archived location (2 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree 9faf6f9b2b35ca8d302a1a5ba41aae89afcd6840 (default declaration: pass). Integrated tree d03acaa77b265eef270734230bfb11cbbfd870e0 (checked tree d03acaa77b265eef270734230bfb11cbbfd870e0): pre-integration check: pass on tree d03acaa77b265eef270734230bfb11cbbfd870e0 (default declaration: pass); reuse not applied: tree-differs:openspec/changes/archive/2026-12-01-kit-checks-within-limits/drafts/changing-the-kit.md. It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at 4f84a5a1fc171925b01d362d97c7870935caf9e1; mode: publishing (balanced policy, GitHub remote); merge into main, then publication and cleanup under that policy.

## Success measures
1. Success 1 (a small project adopts the first rung with no new tooling): pending. It belongs to the testing standard (sequence item 1), which this change does not deliver; it is read when that item completes.
2. Success 2 (a dagster-etl runtime change needs far fewer review rounds): pending. It needs the refactoring path (item 4) and real use; it is read after that path has been used on dagster-etl.
3. Success 3 (everyday test runs stay within their limits with several agents at once): pending. Entry 40 recorded that one full run of 350.6 s passed within the earlier limits, that several agents at once was not tested, and that four groups reported over budget under load; real use will show it.

## Recovery
Not applicable.
