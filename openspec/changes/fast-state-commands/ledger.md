# Change ledger · change fast-state-commands · `openspec/changes/fast-state-commands/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: fast-state-commands
action: change.propose
route: meaning written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: idea action-framework at ideas 57dd181fd
purpose: record where this change came from
authority: owner: "approve."
base: 57dd181fd6c495be68ff7bcc8ed57498ce5103e5
summary: sequence item 6 (fast state commands) of idea action-framework
idea: action-framework
item: 6. Fast state commands

## Idea
action-framework at `ideas` commit 57dd181fd: intent version 3 (idea.md entry 3), research entries 12 and 13 (unit code-speed, hotspots 2 and 3, rank 13), sequence version 8 (idea.md entry 8).

## Roadmap item
Item 6, Fast state commands, of sequence version 8 at `ideas` commit 57dd181fd. Dependencies met: item 3 delivered (change `kit-breaking-defect-fixes`, archived 2026-12-01). Independent of item 4 in meaning; its execution follows change `owner-stops-by-turn` because both edit `lib/cleanup-list.mjs`, `cleanup.mjs` and `session.mjs`. Open questions: none. Follow-ups taken: `2026-12-01-sequence-status-misses-item-1`, `2026-12-01-completion-link-scan-slow`. Finding at the stop: change `governed-cutover` has no ledger, so item 1 needs a `change:` line on the sequence item, added by a later sequence revision. Inherited constraint: the wider I/O-seam refactor stays with idea coding-and-testing-standards.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the approved proposal and design at bf8afed44; measurements on this host
purpose: self-check of the approved meaning before the plan is written
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: three promised results do not hold against today's measurements; meaning correction needed
subject: proposal and design
coverage: new
rigor: Focused
result: open
execution-approved: held
of: change › proposal v1; change › design v1

## Coverage and rigor
reviewed commit: bf8afed44 (the approved proposal and design; no specs or tasks written)
Coverage new: the first plan of this change. Rigor Focused: a self-check of the approved meaning against measurements taken while planning (`read-approved-meaning`, `meaning-still-holds`), on this host at bf8afed44, warm disk cache unless stated, with a PATH shim counting git and Paseo processes and node's CPU profiler.

## Isolation
none: a self-check of change.write, not isolated (rule review.isolation).

## Lines

### plan-documentation · documentation decision
of: change › design v1
- **Step and product**: plan-documentation, the documentation the design names (the `sequence.item-status` fact and the sequence item template), at bf8afed44.
- **Reference**: the design's Documentation section; rule docs.one-owner.
- **Result**: pass. Not drafted yet: the plan is not written while the line below is open.

### write-plan · the specs and tasks
of: change › design v1
- **Step and product**: write-plan, at bf8afed44.
- **Reference**: the approved proposal and design.
- **Result**: pass for decisions 1 to 4 as designed; no tasks written, because each task's proof states an expected time that the open line below puts in question. Findings that the plan will use: decision 1's batched read can replace the per-name `archivedChange` and `readChangeFile` lookups in `loadChanges` (`lib/state.mjs`), whose per-call ref stamp (`refsStamp`) costs a further 0.65 s; decision 2 is realised by running `cleanupList` inside the existing per-command Paseo cache (`withPaseoCache`, `lib/session-adapter.mjs:148`), which also lets `readSession` read Paseo's agent store instead of `inspect` and `ls --all` per session.

### meaning-still-holds · the promised results against today's measurements
of: change › proposal v1; change › design v1
- **Step and product**: meaning-still-holds, the proposal's Why and What Changes and the design's Goals, at bf8afed44.
- **Reference**: measurements on this repository during planning (below); research entry 12; follow-up 2026-12-01-completion-link-scan-slow.
- **Result**: open. Claim: three of the promised results do not hold as approved.
  1. `session find` does not get faster under any of the four decisions. It takes 2.3 s; it starts 51 git processes, not one per archived change, and its time is reading session record files (`placeIndex` 1.0 s, `readEntries` 0.3 s, `lib/session-adapter.mjs`).
  2. The link scan takes 0.43 s to 0.5 s with a warm disk cache and 5.0 s with a cold one, not about 10 s. `git grep` first gives about 0.04 s warm and 1.6 s cold, so "under 1 s" holds only warm. The result is unchanged either way.
  3. The baselines in the proposal are out of date: `cleanup list` takes 19.5 s (11 Paseo calls of about 1.1 s, 604 git calls) with today's 5 sessions, not 54 s; `follow-up list` takes 1.3 s and reads no ledgers. `idea-state` (2.5 s, 239 `cat-file`) and `sequence-status` (3.2 s, about 400 git calls) are as the proposal says.
  Confidence: high for the counts and the warm timings; the cold timings are one run each. Smallest remedy: correct the meaning at change.propose. Either (a) narrow it: drop `session find` from the speed claim, restate the baselines and targets from these measurements (state commands about 1 s; `cleanup list` about 3 s; link scan about 0.1 s warm, under 2 s cold), and note the session-record reading as a follow-up for sequence item 7 (Command savings); or (b) widen it with a fifth decision that indexes session records with one search process instead of reading each file whole. Affected surface: proposal.md Why and What Changes, design.md Context and Goals.

## Limitations
No specs, tasks or drafts were written. The cold-cache times depend on this host's disk. Decision 4 (item 1's `change:` line) was not assessed beyond reading `itemStatus`; it is unaffected by the open line.
