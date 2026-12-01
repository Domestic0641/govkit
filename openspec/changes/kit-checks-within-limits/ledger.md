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
