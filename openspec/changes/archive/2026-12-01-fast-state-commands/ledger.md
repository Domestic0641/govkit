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

---

# 3 · review disposition · review.dispose / pending

entry: 3
kind: review disposition
record: change-ledger
change: fast-state-commands
action: review.dispose
route: revise meaning
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 2 line 3; proposal and design at bf8afed44; sequence version 8 item 6
purpose: dispose of the self-check's open line before the plan is written
authority: the Owner direction section of this entry
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: accepted: three promised results do not hold; meaning correction at change.propose, owner to choose narrow or widen
of: review 2 line 3
coverage: bounded
reach: meaning
round: 1

## Lines

### Promised results against today's measurements
of: review 2 line 3
- **Source**: change.write, step meaning-still-holds (review entry 2), this session's own self-check.
- **Assessment**: Verified against the records. The sequence item (version 6, item 5, carried to version 8, item 6) promises that `idea-state`, `session find`, `sequence-status`, `follow-up list` and `cleanup` each run in about a second, and version 8 adds that the link scan no longer takes about 10 s. The approved proposal and design restate these, with the research baselines (54 s for cleanup, 10 s for the link scan). Measured at bf8afed44: `session find` 2.3 s, of which 1.3 s is reading session record files, which none of the four decisions touches; the link scan 0.5 s warm and 5.0 s cold, about 0.04 s and 1.6 s with decision 3; `cleanup list` 19.5 s today; `follow-up list` 1.3 s, reading no ledgers. The decisions themselves hold: decision 1 removes about 2 s from `idea-state` and `sequence-status`, decision 2 about 12 s from `cleanup list`, decision 3 keeps the link scan's result and cuts its time. What would change: the proposal's Why and What Changes, the design's Context and Goals, and the proofs the plan will state. No requirement, dependency, effect or risk beyond the timing claims is touched.
- **Disposition**: accepted. A plan cannot state proofs whose expected result the approved decisions cannot reach, and the claim for `session find` is false as approved.
- **Class and reach**: substance; meaning; change.propose. Two realisations for the owner to choose between there: (a) narrow the claim (drop `session find` from the speed promise, restate baselines and targets from the measurements, note session-record reading as a follow-up for sequence item 7); (b) widen with a fifth decision that indexes session records with one search process instead of reading each file whole, keeping the item's promise for `session find`.
- **Affected surfaces and authority**: `openspec/changes/fast-state-commands/proposal.md` (Why, What Changes) and `design.md` (Context, Goals, and for (b) Decisions, Files and Risks). The correction needs the owner's approval at change.propose (origin entry 1's "approve." covered the meaning as presented).
- **Sequence impact**: the current item's result. Under (a), the item's promise for `session find` and its 10 s link-scan figure no longer describe the change; under (b), only the link-scan figure. The change owns its detailed outcome once created (rule roadmap.relationship); the item's text can be brought in line by the sequence revision already planned to add item 1's `change:` line.

## Owner direction
none

## Route
revise meaning, to change.propose: the line changes the approved promised results, which is the meaning layer. Coverage bounded: the decisions stand and only the promised results and, under (b), one added decision change; the isolated plan review planned in the design still follows as the first plan review. No execution is live. No other open lines on this change.

## Limitations
The cold-cache timings are one run each and depend on this host's disk. The gain of realisation (b) is estimated, not measured.

---

# 4 · review · change.write / pending

entry: 4
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the plan written at change.write on c2b3d452f
purpose: self-check of the plan against A sound plan and the approved meaning
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: plan carries decisions 1-5 with proofs; two local corrections; meaning holds
subject: specs and tasks
coverage: new
rigor: Focused
result: corrected
execution-approved: held
of: change › tasks v1, change › drafts v1

## Coverage and rigor
Self-check of the first plan written from the meaning approved again at c2b3d452f (owner: "b"). Coverage new: the whole plan (tasks.md, drafts/framework-edits.md, evidence/count-processes.sh, the design's Execution direction section) is first written here. Rigor Focused: five local speed decisions with equivalence proofs; the risks are a stale read, a missed session record and a changed link inventory, each given a mechanical proof.
reviewed commit: c2b3d452f plus this action's uncommitted plan files

## Isolation
none: a self-check in the planner session.

## Lines

### review-plan-fidelity · the plan against "A sound plan"
of: change › tasks v1, change › drafts v1
- **Step and product**: review-plan-fidelity; tasks.md, drafts/framework-edits.md, evidence/count-processes.sh and design.md's Execution direction, uncommitted on c2b3d452f.
- **Reference**: proposal.md and design.md at c2b3d452f (decisions 1–5, goals, risks, order and models); idea action-framework done item 2 through item 6's `done-items: 2`; the test-run budget.
- **Result**: corrected. (a) Each decision has its group (1→1.x, 2→3.x, 3→5.x, 4→2.x with the framework edits, 5→4.x); the order is task 0.1; the risks' checks are 1.1(b) (a moved branch is read again) and 4.1/4.2 (the index with and without the search); nothing beyond the design. (b) The drafts' text is what task 2.2's grep proofs look for; the template line of Edit 1 matches task 2.1. (c) Done item 2 is named by task 6.2's Proof. (d) Each task names its file, function and proof, and runs from repository-local sources; one proof machinery, the process counter, is committed under evidence/. (e) The drafts are complete sentence replacements. Corrected while checking, attempt 1: the timing and equivalence proofs called `./osgk`, which in a worktree runs the primary checkout's kit and so measures the old one; they now run `node .openspec-kit/bin/<command>.mjs` and the preamble says why. Attempt 1: task 3.1 wrapped only `cleanup.mjs`, leaving completion's cleanup report on repeated listings; it now wraps `cleanupList` itself, which is re-entrant and changes nothing. Attempt 1 (readiness check 6a): the equivalence proofs of tasks 1.2, 3.2 and 4.2 named the primary checkout's kit by path; they now run the committed `evidence/compare-outputs.sh`, which compares the old and new kit's output.

### meaning-still-holds · the approved meaning against what planning found
of: change › proposal and design at c2b3d452f
- **Step and product**: meaning-still-holds; the meaning at c2b3d452f against the code read for the plan (`loadChanges`, `readChangeFile`, `itemStatus`, `readItems`, `placeIndex`, `cleanupList`, `readSession`, `inventory`).
- **Reference**: design decisions 1–5 and the goals.
- **Result**: pass. Every decision is realisable at the named sites: `readItems` takes its field names from the template, so decision 4 needs only the template line and `itemStatus`; `cleanupList` can run inside the re-entrant cache; `placeIndex` already skips a file without the marker, so the search keeps its result. The process counter reproduced the entry 2 baseline (`idea-state` 2.5 s, 268 git) before the plan was written.

## Limitations
The gains of decisions 2 and 5 are estimates until task 6.2 measures them; task 6.2 records an over-bound figure as it is. Task 0.1's merge of `owner-stops-by-turn` was not rehearsed, because that change has not landed.

---

# 5 · review · review.planning / pending

entry: 5
kind: review
record: change-ledger
change: fast-state-commands
action: review.planning
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the plan at 7a909d981
purpose: the first plan review, before execution
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: plan review open: decision 4 conflicts with rule roadmap.relationship; review models and envelope need the owner; six plan fixes
subject: proposal and design, specs and tasks
coverage: new
rigor: Focused
result: open
execution-approved: held
of: entries 1, 4; change › tasks v1

## Coverage and rigor
Coverage new: this is the first independent review of the change's plan; no earlier plan review exists (entries 2 and 4 are self-checks; disposition 3 routed a meaning correction before any plan was reviewed). Rigor Focused: five local, reversible speed decisions in the kit's read paths; the material risks are a stale cached read, a missed session record, a changed link inventory or cleanup list, and timing bounds that may not hold on this host. Each is directly provable by an equivalence or a mechanical check; no premise is disputed enough to need Deep or Adversarial.
reviewed commit: 7a909d981b87780bcfd98ad2ac4aa23d8dc1b364
baseline: 7a909d981b87780bcfd98ad2ac4aa23d8dc1b364

## Isolation
Isolated for the first plan review at rigor Focused (`review.isolation`), dispatched by reviewer-dispatch: selection source the plan-reviewer role through model-roles; selected and requested pair claude-bridge/claude-opus-5-5 medium; reported pair claude-opus-5-5 (reasoning level unknown). The dispatch found the result inadmissible because the repository moved during the review (refs and worktrees: the executor of change owner-stops-by-turn was committing in its own worktree), so the steps below are recorded in context, from the isolated report at 7a909d981, with each finding re-checked by the presiding session against the files at 7a909d981. Decision: usable; format problem: the report's last item named no step (its limitations, carried into Limitations below). Containment as disclosed by reviewer-dispatch: read-only by provider configuration plus the post-check, not a sandbox. The presiding session did not execute any delivery.

## Lines

### objective-sound · the objective and its uniqueness
of: idea › intent v3; change › proposal and design at 7a909d981
- **Step and product**: objective-sound; the proposal and design at 7a909d981 against intent v3.
- **Reference**: idea summaries; intent v3 done item 2 and its model defaults.
- **Result**: open. Unique (item 6 of sequence v8; the I/O-seam refactor stays with coding-and-testing-standards); no aligned proposed idea. Finding (models): intent v3 says "Model defaults for this idea's changes: planning on Opus 5.5 medium, review on Fable 5.2 low, execution and worker data-gathering on Sonnet 5.5 medium … the owner reconfirms them inside the existing approval of the change's meaning". The design's "Order and models" names reviews on claude-bridge/claude-opus-5-5 medium and calls these "the kit defaults" without saying they differ from the idea's defaults, so the owner's "approve." did not knowingly choose between them. Evidence: idea.md (ideas at 5944d6ac8), the paragraph "Model defaults for this idea's changes"; design.md "Order and models". Confidence high. Smallest remedy: the owner chooses the delivery review pair (Fable 5.2 low as the idea says, or Opus 5.5 medium) and the design states it. Affected surface: design.md "Order and models" and "Execution direction".

### research-settled · the research the decisions rest on
of: research entries 4–13; change ledger entries 2–3
- **Step and product**: research-settled; research entries 12 and 13 and the measurements of change ledger entry 2.
- **Reference**: intent v3 open questions; the measured figures.
- **Result**: pass. The research figures (cleanup 54 s, link scan about 10 s) were measured again and corrected rather than reused; each measure has a unit, a boundary and a source; no experiment is planned.

### solution-follows · the proposal and design
of: change › proposal, change › design at 7a909d981
- **Step and product**: solution-follows; decisions 1–5, the Documentation section and the effect envelope.
- **Reference**: rule `roadmap.relationship`; `templates/idea/sequence.md`; the code sites.
- **Result**: open. Decisions 1–3 and 5 follow from measured causes and fit the code (`byId` caches by commit id only; `withPaseoCache` is re-entrant; `placeIndex` and `inventory` already skip files without their marker or name; `readItems` takes field names from the template). Finding (decision 4 against a rule): rule `roadmap.relationship`, "Status is derived, never written", says "the origin entry alone makes an item underway, and the completion entry alone makes it delivered. Write no sequence status, command or link in any planning or change route", and the template's Items paragraph says an item is delivered once the change has a completion entry. Decision 4 makes an item delivered when the change its `change:` line names is archived, and the line is written into the sequence by idea.propose-sequence; the design's Documentation section says no other document changes. Evidence: framework.md, rule `roadmap.relationship`; templates/idea/sequence.md, the Items paragraph; design.md decision 4 and Documentation; drafts/framework-edits.md. Confidence high. Smallest remedy, an owner decision: either (i) amend that rule paragraph and the template paragraph in place to allow a `change:` line only for a change that predates origin entries, or (ii) drop decision 4 and leave item 1 shown as not started, with the reason given where sequence-status prints it. Affected surface: design decision 4, Documentation, drafts, task 2.x, framework.md, the template. Finding (envelope): the envelope covers work "in this change's worktree", but task 2.3 commits in a scratch clone and `evidence/compare-outputs.sh` writes a temporary file under /tmp. Confidence medium. Smallest remedy: one envelope line allowing temporary scratch clones and files outside the worktree, removed after use, never pushed. Affected surface: design.md "Effect envelope".

### done-items-reached · done item 2 and the planned proof
of: idea › intent v3 (done item 2); change › tasks v1
- **Step and product**: done-items-reached; tasks 1.2, 3.2, 4.2, 5.2 and 6.2.
- **Reference**: intent v3 done item 2; rule `evidence.validate-relative-to-claim`, "Levels of claim".
- **Result**: open. Finding: task 6.2 says command timings prove done item 2, but done item 2 asks for less elapsed time and cost per change, observed by check and owner; faster commands contribute to it and do not establish it. Confidence high. Smallest remedy: reword 6.2 so the timings are this change's contribution to done item 2, and done item 2 itself is measured across changes by the measurement report. Affected surface: tasks.md 6.2.

### plan-faithful · the tasks, drafts and Execution direction
of: change › tasks v1, change › drafts v1, change › design at 7a909d981
- **Step and product**: plan-faithful; tasks.md, drafts/framework-edits.md, the Execution direction, evidence scripts.
- **Reference**: proposal and design at 7a909d981; `work.task-size`.
- **Result**: open. The tasks carry decisions 1–5 and nothing more; no delta is right; no large test is added. Findings, each a plan correction: (a) the proposal promises the link scan "under 2 s cold" and no task measures a cold run; remedy: task 5.2 evicts the scanned files from the page cache without privileges (`posix_fadvise` DONTNEED) and times one cold run. (b) the equivalence proofs take the old kit from the primary checkout's working tree without checking it equals `main`; remedy: task 0.1's proof checks the primary checkout's HEAD equals `main` and `git diff --quiet HEAD -- .openspec-kit/bin` there. (c) task 4.1's fixture ("three record files … one where two files carry the same reference") contradicts itself; remedy: four files, A with r1, B with no entry, C and D with r2, and r2 resolves to D. (d) tasks 3.1 and 4.1 describe call shapes before task 0.1's merge of owner-stops-by-turn, which edits the same files; remedy: task 0.1 confirms after the merge that `cleanupList`, `readSession(…, {reply})`, `placeIndex` and `findSessionFile` still have the shapes the tasks describe, and takes the blocked route if not. Plus the drafts gap of the decision-4 finding above if option (i) is chosen.

### envelope-and-sequence · the envelope and item 6
of: change › design (Effect envelope, Order and models); idea › sequence v8 item 6
- **Step and product**: envelope-and-sequence.
- **Reference**: rule `roadmap.relationship`; sequence v8 item 6.
- **Result**: open, by the envelope finding under solution-follows. The change fits item 6; its figures were restated with the owner's "b"; item 1's line is left to a later sequence revision.

## Limitations
The isolated reviewer could run no command: it read rule `roadmap.relationship` from framework.md, did not run `follow-up list --new-idea` or `active-changes`, reproduced no timing and did not read owner-stops-by-turn's plan. The presiding session re-checked each finding against the files and the idea's model-defaults paragraph, and confirmed the primary checkout is at `main` (3e26b63ff) with no local edits under .openspec-kit/bin today; it did not reproduce timings. execute-now-or-hold was not reached: lines are open.

---

# 6 · review disposition · review.dispose / pending

entry: 6
kind: review disposition
record: change-ledger
change: fast-state-commands
action: review.dispose
route: revise meaning
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 5 lines 1, 3-6; design, tasks and rule roadmap.relationship at e743f879e
purpose: dispose the first plan review's findings
authority: the Owner direction section of this entry
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: accepted: decision 4 conflicts with roadmap.relationship, review pair and envelope go to the owner at change.propose; plan fixes then at change.write
of: review 5 lines 1, 3, 4, 5, 6
coverage: bounded
reach: meaning
round: 1

## Lines

### review 5 line 1 · objective-sound · review models
of: review 5 line 1
- **Source**: review.planning, objective-sound (isolated report, re-checked in context).
- **Assessment**: Verified: intent v3's paragraph "Model defaults for this idea's changes" sets review on Fable 5.2 low and says the owner reconfirms the defaults inside the meaning approval; design "Order and models" names Opus 5.5 medium as "the kit defaults" without naming the difference. The first plan review already ran on Opus 5.5 medium; what remains open is the delivery review's pair. Changes design "Order and models" and "Execution direction"; no proof or behaviour.
- **Disposition**: accepted.
- **Class and reach**: substance; meaning; change.propose: the owner chooses the delivery review pair and the design states it, with the difference from the idea's default named.
- **Affected surfaces and authority**: design.md "Order and models", "Execution direction"; the owner's approval at change.propose.
- **Sequence impact**: none.

### review 5 line 3 · solution-follows · decision 4 against rule roadmap.relationship; the effect envelope
of: review 5 line 3
- **Source**: review.planning, solution-follows.
- **Assessment**: Verified against framework.md, rule `roadmap.relationship` ("the completion entry alone makes it delivered. Write no sequence status, command or link in any planning or change route") and templates/idea/sequence.md (Items paragraph). Decision 4 contradicts both, and the design's Documentation section names neither. Two credible remedies change protected meaning: (i) amend the rule paragraph and the template paragraph in place, allowing a `change:` line only for a change that predates origin entries, and draft those edits; (ii) drop decision 4, so item 1 keeps showing not started and sequence version 7's added promise that item 1 shows delivered is not met by this change. Envelope part verified: task 2.3 commits in a scratch clone and compare-outputs.sh writes a temporary file under /tmp, both outside "in this change's worktree". Remedy: one envelope line allowing temporary scratch clones and files outside the worktree, removed after use, never pushed.
- **Disposition**: accepted, both parts.
- **Class and reach**: substance; meaning; change.propose: the owner chooses (i) or (ii); the envelope line is added with the same approval.
- **Affected surfaces and authority**: design.md decision 4, Documentation, Effect envelope; proposal.md What Changes (the item line); then drafts/framework-edits.md and tasks 2.1–2.3 at change.write; framework.md rule `roadmap.relationship`; templates/idea/sequence.md. The owner's approval at change.propose.
- **Sequence impact**: the current item's result: under (ii) item 6 no longer delivers "item 1 shown as delivered" (sequence version 7's addition), which then needs a sequence revision through idea.propose-sequence; under (i) none beyond the one-line sequence revision decision 4 already names.

### review 5 line 4 · done-items-reached · done item 2 wording
of: review 5 line 4
- **Source**: review.planning, done-items-reached.
- **Assessment**: Verified: task 6.2 states the command timings prove done item 2, a higher-level claim (time and cost per change). The remedy rewords the claim; no proof input is removed.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write: task 6.2 names the timings as this change's contribution to done item 2, with done item 2 itself measured across changes by the measurement report.
- **Affected surfaces and authority**: tasks.md 6.2; the existing approval.
- **Sequence impact**: none.

### review 5 line 5 · plan-faithful · four plan corrections
of: review 5 line 5
- **Source**: review.planning, plan-faithful.
- **Assessment**: Each verified in tasks.md and evidence/compare-outputs.sh at 7a909d981: (a) no task measures the promised cold link-scan time; (b) the old kit is taken from the primary checkout without a check that it equals `main`; (c) task 4.1's fixture contradicts itself; (d) tasks 3.1 and 4.1 describe call shapes before the merge of owner-stops-by-turn. Each adds proof or precision; none removes a proof input.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write, with the realisations the review line gives: (a) task 5.2 evicts the scanned files with `posix_fadvise` DONTNEED and times one cold run; (b) task 0.1 checks the primary checkout's HEAD equals `main` with no edits under .openspec-kit/bin; (c) four files A (r1), B (none), C and D (r2), r2 resolving to D; (d) task 0.1 confirms the named functions' shapes after the merge, blocked route if not.
- **Affected surfaces and authority**: tasks.md 0.1, 4.1, 5.2; the existing approval.
- **Sequence impact**: none.

### review 5 line 6 · envelope-and-sequence
of: review 5 line 6
- **Source**: review.planning, envelope-and-sequence.
- **Assessment**: The same envelope finding as line 3; no separate correction.
- **Disposition**: accepted, as part of line 3.
- **Class and reach**: substance; meaning; change.propose.
- **Affected surfaces and authority**: as line 3.
- **Sequence impact**: as line 3.

## Owner direction
none

## Route
revise meaning, to change.propose: lines 1, 3 and 6 change protected meaning (the review pair, decision 4 against an existing rule, the effect envelope), and the owner decides them in one request there. Coverage bounded: the corrections change one decision, one section and one envelope line, not the result or its framing. No live execution: the plan has not passed. Lines 4 and 5 wait in review entry 5, addressed to change.write, which runs after the meaning is approved again.

## Limitations
Timings were not reproduced; the merge of owner-stops-by-turn was not rehearsed (it has not landed).

---

# 7 · review · change.propose / pending

entry: 7
kind: review
record: change-ledger
change: fast-state-commands
action: change.propose
route: meaning written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: disposition entry 6; proposal.md and design.md rewritten
purpose: resolve the meaning lines routed to change.propose
authority: owner at change.propose: "1 a) 2) opus low for planning, opus medium for review, sonnet medium for execution 3) i) 4) approve."
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: meaning corrected as the owner chose: review models, decision 4 amends roadmap.relationship in place, envelope line
subject: proposal and design
coverage: bounded
rigor: Verification
result: corrected
of: disposition 6

## Coverage and rigor
Bounded, Verification: the three lines disposition entry 6 routed here, against the rewritten proposal.md and design.md.

## Isolation
In context: a meaning correction re-entry (`review.isolation`).

## Lines
### incoming · review 5 line 1
of: review 5 line 1
- **Result**: applied: the owner chose "opus low for planning, opus medium for review, sonnet medium for execution"; design "Order and models" and "Execution direction" record it and name the difference from the idea's default review pair.

### incoming · review 5 line 3
of: review 5 line 3
- **Result**: applied: the owner chose option (i), "i)"; decision 4 amends the rule `roadmap.relationship` and the sequence template's Items paragraph in place, limited to a change archived without a ledger; the envelope gains the scratch-clone line ("approve."). Files, Documentation and the proposal name the template.

### incoming · review 5 line 6
of: review 5 line 6
- **Result**: applied: the same envelope line as review 5 line 3.

## Limitations
The exact wording of the exception clauses is drafted at change.write (drafts/framework-edits.md); review 5 lines 4 and 5 wait for change.write.

---

# 8 · review · change.write / pending

entry: 8
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: proposal and design at 71c792956; tasks, drafts; disposition 6 lines 4-5
purpose: self-check the plan revised for the corrected meaning
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: plan carries the corrected decision 4 (rule amended in place) and review 5's plan fixes; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected
of: disposition 6; review 7

## Coverage and rigor
Bounded, Verification: a self-check of the plan revised after the meaning correction of disposition entry 6 and review entry 7; it rechecks the tasks and drafts the correction touches (0.1, 2.1, 2.2, 2.3, 4.1, 5.2, 6.2, drafts Edits 1–4) and confirms the rest unchanged.
reviewed commit: 71c792956 plus this route's uncommitted plan edits

## Isolation
none

## Lines
### incoming · review 5 line 4
of: review 5 line 4; disposition 6
- **Step and product**: write-plan, tasks.md 6.2.
- **Reference**: disposition 6, line 4.
- **Result**: applied: 6.2 names the timings as this change's contribution to done item 2, which the measurement report measures across changes.

### incoming · review 5 line 5
of: review 5 line 5; disposition 6
- **Step and product**: write-plan, tasks.md 0.1, 4.1, 5.2.
- **Reference**: disposition 6, line 5 (a) to (d).
- **Result**: applied: (a) 5.2 times one cold run after evicting the files with `posix_fadvise` DONTNEED, bound under 2 s, also in 6.2; (b) 0.1 checks the primary checkout's HEAD equals `main` with no edits under `.openspec-kit/bin`; (c) 4.1's fixture is A (r1), B (none), C and D (r2), r2 resolving to D; (d) 0.1 confirms the call shapes after the merge and takes the blocked route if they changed.

### plan-documentation · drafts/framework-edits.md
of: change › drafts v2
- **Step and product**: plan-documentation, the drafts at this route's edits.
- **Reference**: design decision 4 and Documentation as approved again at 71c792956.
- **Result**: corrected: Edit 1 gains part (b), the template's Items paragraph; a new Edit 2 amends rule `roadmap.relationship` in place; the former Edits 2 and 3 become 3 and 4 and say "archived without a ledger". Each replaced sentence was found exactly once in framework.md or the template; AGENTS.md does not carry the rule. Attempts: 1.

### write-plan · tasks.md
of: change › tasks v2
- **Step and product**: write-plan, tasks.md.
- **Reference**: proposal and design at 71c792956; the drafts.
- **Result**: corrected: 2.1 derives delivered only for a change archived with no ledger and prints a note otherwise; 2.2 applies Edits 2–4 with a grep for each and leaves AGENTS.md untouched; 2.3 removes the scratch clone; the agent-facing claim names the amended rule text. Attempts: 1.

### review-plan-fidelity · the whole plan
of: change › tasks v2; change › drafts v2
- **Step and product**: review-plan-fidelity, proposal, design, tasks, drafts and evidence scripts.
- **Reference**: the list "A sound plan"; intent done item 2 (this item's `done-items: 2`).
- **Result**: pass: the tasks carry decisions 1–5 and the envelope line; done item 2 is named by 6.2's proof; every task names its proof and repository-local inputs; `openspec validate` passes.

### meaning-still-holds · the approved meaning
of: change › proposal and design at 71c792956
- **Step and product**: meaning-still-holds.
- **Reference**: proposal and design at 71c792956.
- **Result**: pass: planning found nothing that undermines the meaning.

## Limitations
Timings and the cold-cache eviction were not rehearsed; the merge of owner-stops-by-turn has not happened, so 0.1's shape checks run at execution.

---

# 9 · review · review.planning / pending

entry: 9
kind: review
record: change-ledger
change: fast-state-commands
action: review.planning
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: the plan at 4b249424b; rule roadmap.relationship
purpose: recheck the corrected plan, bounded, in context
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: corrected plan rechecked: one open line, Edit 2 leaves the rule's next sentence forbidding the change: line
subject: proposal and design, specs and tasks
coverage: bounded
rigor: Focused
result: open
execution-approved: held
of: entries 6-8; change › tasks v2

## Coverage and rigor
Coverage bounded (set by disposition entry 6): the correction changed decision 4, the envelope and the models in the design (approved again at 71c792956), and tasks 0.1, 2.1, 2.2, 2.3, 4.1, 5.2, 6.2 and drafts Edits 1–4 at 4b249424b. Rechecked: those surfaces and the claims of review 5 they answer; decisions 1, 2, 3 and 5 and their tasks are unchanged and not repeated. Rigor Focused, as review 5. In context: a correction round (`review.isolation`).
reviewed commit: 4b249424b77ceb9fed78badff86d99a781a5c481
baseline: 4b249424b77ceb9fed78badff86d99a781a5c481

## Isolation
In context, by the presiding planner session, which also wrote the plan: this check is the planner checking its own plan. Not isolated: a correction round after the first isolated plan review (`review.isolation`).

## Lines
### objective-sound · the intent and the item
of: idea › intent v3
- **Step and product**: objective-sound, at 4b249424b.
- **Reference**: intent v3; sequence version 8 item 6.
- **Result**: pass: unchanged since review 5, except the review pair, which design "Order and models" now records in the owner's words with its difference from the idea's default (review 5 line 1).

### research-settled · the research the decisions rest on
of: research report 12, 13
- **Step and product**: research-settled.
- **Reference**: research entries 12 and 13; change ledger entry 2's measurements.
- **Result**: pass: no correction touched the research or the measurements.

### solution-follows · decision 4 against the rule
of: change › proposal and design at 71c792956
- **Step and product**: solution-follows; proposal and design unchanged since the approval commit 71c792956.
- **Reference**: rule `roadmap.relationship`; templates/idea/sequence.md.
- **Result**: pass: decision 4 now amends the rule and the template in place, limited to a change archived without a ledger, which the command checks (review 5 line 3).

### done-items-reached · done item 2
of: change › tasks v2
- **Step and product**: done-items-reached, tasks 5.2 and 6.2.
- **Reference**: intent done item 2; review 5 line 4.
- **Result**: pass: 6.2 claims this change's contribution only; 5.2 and 6.2 time the cold link scan.

### plan-faithful · drafts Edit 2 against the whole rule paragraph
of: change › drafts v2; change › tasks v2
- **Step and product**: plan-faithful, drafts/framework-edits.md Edit 2 and task 2.2, at 4b249424b.
- **Reference**: design decision 4 ("amends, in place, the rule on sequence status (`roadmap.relationship`, "Status is derived, never written")"); the rule's paragraph as printed by `./osgk rule roadmap.relationship`.
- **Result**: open. Claim: Edit 2 amends only the paragraph's first sentence; its next sentence, "Write no sequence status, command or link in any planning or change route.", still forbids writing the item's `change:` line, which is a link written by idea.propose-sequence, a planning route. Applied as drafted, the rule would contradict itself and the template. Evidence: the paragraph text above; Edit 2 at 4b249424b. Confidence: high. Smallest remedy: Edit 2 replaces that second sentence too, for example with "Write no sequence status, command or link in any planning or change route, except an item's `change:` line, which only a governed sequence update writes and only for a change archived without a ledger.", and task 2.2 greps for it. Affected surface: drafts Edit 2, task 2.2. Review 5 line 5's fixes (0.1, 4.1, 5.2) are otherwise carried as disposed.

### envelope-and-sequence · the effects and the item
of: change › design at 71c792956; change › tasks v2
- **Step and product**: envelope-and-sequence.
- **Reference**: design Effect envelope; sequence version 8 item 6; rule `roadmap.relationship` (printed).
- **Result**: pass: the scratch clone (2.3), the /tmp file of compare-outputs.sh and the page-cache eviction of 5.2 are local, temporary and inside the envelope line the owner approved; the change still fits item 6, and the item 1 line still goes in through idea.propose-sequence after landing.

## Limitations
No timing or eviction was rehearsed; the merge of owner-stops-by-turn has not happened, so task 0.1's shape checks run at execution.

---

# 10 · review disposition · review.dispose / pending

entry: 10
kind: review disposition
record: change-ledger
change: fast-state-commands
action: review.dispose
route: correct plan
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 9 line 5; drafts Edit 2; rule roadmap.relationship
purpose: dispose the corrected plan's one open line
authority: the Owner direction section of this entry
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: accepted: Edit 2 also amends the rule's 'Write no ... link' sentence; plan correction at change.write
of: review 9 line 5
coverage: bounded
reach: plan
round: 1

## Lines

### review 9 line 5 · plan-faithful · Edit 2 leaves the rule's next sentence
of: review 9 line 5
- **Source**: review.planning, plan-faithful (in context).
- **Assessment**: Verified with `./osgk rule roadmap.relationship`: the paragraph "Status is derived, never written" goes on "Write no sequence status, command or link in any planning or change route.", and the `change:` line is a link that idea.propose-sequence writes. Decision 4, approved again at 71c792956, amends that paragraph in place; Edit 2 amends only its first sentence, so the drafts carry the decision incompletely and the rule would contradict the template. The remedy adds one replaced sentence and one grep; it removes no proof input and changes no meaning.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write: Edit 2 also replaces "Write no sequence status, command or link in any planning or change route." with "Write no sequence status, command or link in any planning or change route, except an item's `change:` line, which only a governed sequence update writes, and only for a change archived without a ledger."; task 2.2 greps that the new sentence occurs once.
- **Affected surfaces and authority**: drafts/framework-edits.md Edit 2; tasks.md 2.2. Authority: the meaning approved at 71c792956 (owner: "3) i)").
- **Sequence impact**: none.

## Owner direction
none

## Route
correct plan, to change.write: a fidelity correction of the drafts within the approved meaning. Coverage bounded. No live execution: the plan has not passed. No other open lines wait.

## Limitations
none beyond review 9's.

---

# 11 · review · change.write / pending

entry: 11
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: disposition 10; drafts Edit 2; task 2.2
purpose: apply disposition 10's plan correction
authority: none needed
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: Edit 2 now amends the rule's link sentence too; task 2.2 greps it
subject: specs and tasks
coverage: bounded
rigor: Verification
result: corrected
of: disposition 10

## Coverage and rigor
Bounded, Verification: the one line disposition entry 10 routed here; drafts Edit 2 and task 2.2 rechecked, the rest of the plan unchanged.
reviewed commit: b4a3c0424 plus this route's uncommitted plan edits

## Isolation
none

## Lines
### incoming · review 9 line 5
of: review 9 line 5; disposition 10
- **Step and product**: plan-documentation and write-plan, drafts Edit 2 and task 2.2.
- **Reference**: disposition 10; the rule paragraph "Status is derived, never written".
- **Result**: applied: Edit 2 also replaces "Write no sequence status, command or link in any planning or change route." (found once in framework.md) with the exception sentence; task 2.2 greps that it occurs once.

### review-plan-fidelity · the whole plan
of: change › drafts v3; change › tasks v3
- **Step and product**: review-plan-fidelity.
- **Reference**: the list "A sound plan".
- **Result**: pass: the drafts now carry decision 4's in-place amendment of the whole paragraph; no other surface affected.

### meaning-still-holds · the approved meaning
of: change › proposal and design at 71c792956
- **Step and product**: meaning-still-holds.
- **Reference**: proposal and design at 71c792956.
- **Result**: pass.

## Limitations
none beyond entry 8's.

---

# 12 · review · review.planning / pending

entry: 12
kind: review
record: change-ledger
change: fast-state-commands
action: review.planning
route: hold
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: plan commit 4c790c3dc; disposition 10; entry 11; drafts Edit 2; task 2.2; framework.md rule roadmap.relationship
purpose: recheck the bounded plan correction before execution
authority: the meaning approved at 71c792956: "2) opus low for planning, opus medium for review, sonnet medium for execution", "3) i)", "4) approve."
base: 5944d6ac8fb9d4327bd80fe17a332381310e3af0
summary: corrected plan passes; held until owner-stops-by-turn lands on main (recorded dependency)
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: held
of: entry 11

## Coverage and rigor
Bounded (set by disposition 10): one fidelity correction, Edit 2's second replaced sentence and task 2.2's added grep. Verification rigor: the change is narrow, directly provable by grep, and leaves the approved meaning unchanged. Only the checks the correction touches are repeated; entry 9's other lines stand.
reviewed commit: 4c790c3dc43dd026bc62426550b4add9140bd87b
baseline: 4c790c3dc43dd026bc62426550b4add9140bd87b

## Isolation
In context, by the planner session (a correction round, rule review.isolation). This is the planner checking its own plan.

## Lines
### objective-sound · intent unchanged
of: idea › intent v3
- **Step and product**: objective-sound, at 4c790c3dc.
- **Reference**: entry 9's line.
- **Result**: pass: the correction does not touch it; entry 9's result stands.

### research-settled · unchanged
of: idea › intent v3
- **Step and product**: research-settled.
- **Reference**: entry 9's line.
- **Result**: pass: not touched.

### solution-follows · proposal and design unchanged
of: change › proposal and design at 71c792956
- **Step and product**: solution-follows; the chain shows proposal.md and design.md unchanged since 71c792956.
- **Reference**: approval commit.
- **Result**: pass.

### done-items-reached · task 2.2 proof
of: change › tasks v4
- **Step and product**: done-items-reached; task 2.2 gains one grep, none removed.
- **Reference**: entry 9; intent done items.
- **Result**: pass.

### plan-faithful · Edit 2 and task 2.2
of: change › drafts v4; change › tasks v4
- **Step and product**: plan-faithful, at 4c790c3dc.
- **Reference**: decision 4 (amend the paragraph "Status is derived, never written" in place); framework.md line 2516.
- **Result**: pass: Edit 2 now replaces both sentences of the paragraph that conflict with the `change:` line; the second replaced sentence occurs once in framework.md and nowhere else live (only in archived change material and `reference/framework-before-m3.md`); the drafted text contains the string task 2.2 greps for, so the proof passes once Edit 2 is applied. Execution direction unchanged and still quotes the owner. Review 9 line 5 resolved by entry 11.

### envelope-and-sequence · unchanged
of: change › design at 71c792956
- **Step and product**: envelope-and-sequence.
- **Reference**: entry 9; rule roadmap.relationship.
- **Result**: pass: no new effect; the sequence fit is unchanged.

### execute-now-or-hold · hold
of: entries 7–11
- **Step and product**: execute-now-or-hold.
- **Reference**: design "Order and models" and task 0.1: execution starts only once change owner-stops-by-turn has landed on main.
- **Result**: pass: hold. The meaning approval covers execution, but the recorded dependency is unmet (owner-stops-by-turn is blocked at task 10.1). Re-enter review.planning for `plan passed` once it lands; the plan does not need another check while it stays unchanged.

## Limitations
none beyond entry 9's.

---

# 13 · review · review.planning / pending

entry: 13
kind: review
record: change-ledger
change: fast-state-commands
action: review.planning
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: plan commit 4c790c3dc; entry 12; main at f422a66ca (owner-stops-by-turn integrated); the code sites tasks.md names, read on main
purpose: Re-enter review.planning for plan passed now that the recorded dependency has landed; recheck the plan's premises against the moved main
authority: the meaning approved at 71c792956: "2) opus low for planning, opus medium for review, sonnet medium for execution", "3) i)", "4) approve."; the owner's "yes" to starting fast-state-commands now
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: One open line: task 0.1 places readSession in lib/session-adapter.mjs, but it is in session.mjs, so 0.1's proof would block execution
subject: specs and tasks
coverage: bounded
rigor: Verification
result: open
execution-approved: held
of: entry 12; change › tasks v4

## Coverage and rigor
Bounded: the plan is unchanged since entry 12 (only the ledger changed after 4c790c3dc); what changed is main, which now holds change owner-stops-by-turn (merge f422a66ca). Rechecked only what that can affect: task 0.1's premises and the code sites the tasks name, read on main, and whether main merges cleanly. Verification rigor, as entry 12: narrow and directly provable by grep. Entry 12's other lines stand.
reviewed commit: 4c790c3dc43dd026bc62426550b4add9140bd87b
baseline: 4c790c3dc43dd026bc62426550b4add9140bd87b

## Isolation
In context, by the planner session (a re-entry after a hold; rule review.isolation). This is the planner checking its own plan.

## Lines

### objective-sound · unchanged
of: idea › intent v3
- **Step and product**: objective-sound.
- **Reference**: entry 12.
- **Result**: pass: not touched.

### research-settled · unchanged
of: idea › intent v3
- **Step and product**: research-settled.
- **Reference**: entry 12.
- **Result**: pass: not touched.

### solution-follows · proposal and design unchanged
of: change › proposal and design at 71c792956
- **Step and product**: solution-follows; the chain shows both unchanged since 71c792956.
- **Reference**: approval commit.
- **Result**: pass.

### done-items-reached · unchanged
of: change › tasks v4
- **Step and product**: done-items-reached.
- **Reference**: entry 12.
- **Result**: pass: not touched.

### plan-faithful · task 0.1's premises against main
of: change › tasks v4
- **Step and product**: plan-faithful (c): task 0.1 at 4c790c3dc, read against main at f422a66ca.
- **Reference**: the code on main; `git merge-tree --write-tree HEAD main` (clean).
- **Result**: open. Claim: task 0.1 says `cleanupList` "still calls `readSession` from `lib/session-adapter.mjs`" and its proof is `grep -n "function placeIndex\|function findSessionFile\|export function readSession" .openspec-kit/bin/lib/session-adapter.mjs` printing three lines. `readSession` is exported by `.openspec-kit/bin/session.mjs:32` (`readSession(reference, me = caller(), env = process.env, {reply = true} = {})`), and `lib/cleanup-list.mjs:11` imports it from `../session.mjs`; this was so before owner-stops-by-turn too (3e26b63ff), so it is a plan error, not drift. The grep prints two lines, and task 0.1 tells the executor to take the blocked route when a check differs. Every other site the tasks name exists on main as described (`placeIndex` and `findSessionFile` in `lib/session-adapter.mjs`, `withPaseoCache`, `cleanupList`, `inventory`, `loadChanges`, `itemStatus`, `byId`, `readChangeFile`, `archivedChange`); task 3.1's call `readSession(ref, undefined, env, {reply: false})` matches the real signature. Confidence: high (direct grep). Smallest remedy: in task 0.1 say `readSession` is in `session.mjs` (imported by `lib/cleanup-list.mjs` from `../session.mjs`), and split the proof grep: the session-adapter grep for `placeIndex` and `findSessionFile` prints two lines, and `grep -n "export function readSession" .openspec-kit/bin/session.mjs` prints one. Affected surface: tasks.md task 0.1 only.

### envelope-and-sequence · unchanged
of: change › design at 71c792956
- **Step and product**: envelope-and-sequence.
- **Reference**: entry 12; rule roadmap.relationship.
- **Result**: pass: no new effect; the recorded dependency (owner-stops-by-turn on main) is now met.

## Limitations
The merge was checked with `git merge-tree` only; task 0.1 performs it. Execute-now-or-hold is not judged while a line is open.

---

# 14 · review disposition · review.dispose / pending

entry: 14
kind: review disposition
record: change-ledger
change: fast-state-commands
action: review.dispose
route: correct plan
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review 13 line 5; tasks.md task 0.1 at 399d0b2ac; session.mjs and lib/cleanup-list.mjs on main
purpose: Dispose review 13's one open line before execution
authority: the Owner direction section of this entry
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Accepted: task 0.1 names readSession's real file and splits its proof grep; plan correction at change.write, bounded
of: review 13 line 5
coverage: bounded
reach: plan
round: 1

## Lines

### Task 0.1 places readSession in the wrong file
of: review 13 line 5
- **Source**: review.planning, step plan-faithful (review 13).
- **Assessment**: Verified: `export function readSession` is at `.openspec-kit/bin/session.mjs:32` on main and at 3e26b63ff; `lib/cleanup-list.mjs:11` imports it from `../session.mjs`; `lib/session-adapter.mjs` has `placeIndex` (99) and `findSessionFile` (121) but no `readSession`. Task 0.1's proof grep therefore prints two lines, and its own instruction sends the executor to the blocked route. The fix changes only where task 0.1 looks: the signature it checks, `(ref, …, env, opts)`, holds, and task 3.1's call is unaffected. No requirement, behaviour, design decision, envelope or proof obligation changes; the check is kept, pointed at the right file.
- **Disposition**: accepted.
- **Class and reach**: fidelity; plan; change.write. Realization: in task 0.1 say `cleanupList` calls `readSession` from `session.mjs` (imported by `lib/cleanup-list.mjs` from `../session.mjs`); replace the proof grep with `grep -n "function placeIndex\|function findSessionFile" .openspec-kit/bin/lib/session-adapter.mjs` printing two lines and `grep -n "export function readSession" .openspec-kit/bin/session.mjs` printing one.
- **Affected surfaces and authority**: `openspec/changes/fast-state-commands/tasks.md` task 0.1 only. Authority: the meaning approved at 71c792956, within which this plan correction stays.
- **Sequence impact**: none.

## Owner direction
"yes" (the owner's answer to "Start Fast state commands now?" in this planner session): to start this change now. No direction about this line.

## Route
correct plan → change.write: the line changes the plan only, and the meaning holds. Coverage bounded. No live execution (0 of 14 tasks ticked; no executor). After change.write, review.planning rechecks in context and, with no line open, takes plan passed. No other open lines.

## Limitations
none.

---

# 15 · review · change.write / pending

entry: 15
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: findings
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: disposition 14; tasks.md task 0.1; design.md Execution direction; readiness check 6b (narrowedProofs) run against the edited tasks
purpose: Apply disposition 14's correction to task 0.1 and carry the owner's direction into the design
authority: yes and is this a kit defect as well that should be noted for follow up
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Task 0.1 corrected and direction carried; open: readiness 6b needs the owner's yes to the proof item's removal recorded in a disposition
subject: specs and tasks
coverage: bounded
rigor: Verification
result: open
execution-approved: held
of: disposition 14; change › tasks v4

## Coverage and rigor
Bounded (disposition 14): task 0.1 and the design's Execution direction section only. Verification rigor: two greps prove the correction directly. Reviewed: the working tree on 323e9b8fa.
reviewed commit: 323e9b8faf16c4b9d69b1422828b9abe382da708

## Isolation
none (a self-check of change.write).

## Lines

### Incoming item · Edit 2's second sentence
of: review 9 line 5; disposition 10
- Overtaken: already applied by entry 11; drafts/framework-edits.md holds the replacement sentence once. Nothing changed.

### Incoming item · task 0.1's readSession file
of: review 13 line 5; disposition 14
- Applied: task 0.1 now says `cleanupList` calls `readSession` from `session.mjs` (imported as `../session.mjs`) and that `placeIndex` and `findSessionFile` are in `lib/session-adapter.mjs`; its proof is `grep -n "function placeIndex\|function findSessionFile" .openspec-kit/bin/lib/session-adapter.mjs` printing two lines and `grep -n "export function readSession" .openspec-kit/bin/session.mjs` printing one. Both were run on main: 2 and 1.

### plan-documentation · unchanged
of: change › drafts v4
- **Step and product**: plan-documentation; no document decision touched.
- **Reference**: disposition 14.
- **Result**: pass.

### write-plan · Execution direction
of: change › design Execution direction
- **Step and product**: write-plan; design.md's Execution direction gains the owner's "yes" citing disposition 14, and the line `Executor pair: claude-bridge/claude-sonnet-5-5 medium`, which realises the owner's "sonnet medium for execution" (disposition 6) on the one line that starts the executor.
- **Reference**: change.write's execution-direction paragraph.
- **Result**: pass.

### review-plan-fidelity · readiness check 6b
of: change › tasks v5
- **Step and product**: review-plan-fidelity; `narrowedProofs` run against the edited tasks.
- **Reference**: readiness check 6b.
- **Result**: open. Claim: check 6b reports task 0.1's removed item `grep -n "function placeIndex\|function findSessionFile\|export function readSession" .openspec-kit/bin/lib/session-adapter.mjs` and refuses the plan, because disposition 14's Owner direction does not quote the owner naming the removal. The owner was asked whether the item may be replaced by the two greps above and answered "yes and is this a kit defect as well that should be noted for follow up". Smallest remedy: a disposition whose Owner direction quotes that answer and names the removed item, routing correct plan; the edits already in the worktree then pass. Affected surface: none beyond task 0.1. Follow-up `2026-12-01-proof-fix-needs-owner` noted for idea action-framework with the owner's words.

### meaning-still-holds · yes
of: change › proposal and design at 71c792956
- **Step and product**: meaning-still-holds.
- **Reference**: approval commit.
- **Result**: pass: the correction changes where a check looks, not what it checks.

## Limitations
Plan readiness as a whole was not run here; the route runs it.

---

# 16 · review disposition · review.dispose / pending

entry: 16
kind: review disposition
record: change-ledger
change: fast-state-commands
action: review.dispose
route: correct plan
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review 15 line 5; disposition 14; tasks.md task 0.1; readiness check 6b
purpose: Record the owner's yes to replacing task 0.1's wrong proof item so the corrected plan passes readiness
authority: the Owner direction section of this entry
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Accepted: owner approved replacing task 0.1's wrong proof grep with two correct greps; plan correction at change.write, bounded
of: review 15 line 5
coverage: bounded
reach: plan
round: 1

## Lines

### review-plan-fidelity · readiness check 6b
of: review 15 line 5
- **Source**: change.write's self-check (review 15), step review-plan-fidelity.
- **Assessment**: Verified: `narrowedProofs` reports the removed task 0.1 item, because disposition 14 has no owner words for it. The removed item names the wrong file for `readSession` and would print two lines, not three, on main; the two replacement greps print 2 and 1 on main and check the same three functions. The proof is moved to the right file, not weakened.
- **Disposition**: accepted. The owner approved the removal and replacement.
- **Class and reach**: fidelity; plan; change.write. Realization: the edits already committed at 6f2313cf0 stand; change.write rechecks.
- **Affected surfaces and authority**: tasks.md task 0.1 only; the approval at 71c792956 and the owner's words below.
- **Sequence impact**: none.

## Owner direction
Owner, to "May I replace that proof item in task 0.1?" (asked with the removed item `grep -n "function placeIndex\|function findSessionFile\|export function readSession" .openspec-kit/bin/lib/session-adapter.mjs` and its two replacements shown): "yes and is this a kit defect as well that should be noted for follow up". The second part was noted as follow-up 2026-12-01-proof-fix-needs-owner for idea action-framework.

## Route
correct plan → change.write, the plan layer; coverage bounded. No live execution. No other open lines on this change.

## Limitations
none.

---

# 17 · review · change.write / pending

entry: 17
kind: review
record: change-ledger
change: fast-state-commands
action: change.write
route: plan written
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: dispositions 14 and 16; tasks.md task 0.1; design.md Execution direction; readiness check 6b
purpose: Recheck the task 0.1 correction now the owner's words for the proof replacement are recorded
authority: yes and is this a kit defect as well that should be noted for follow up
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Task 0.1 correction stands, owner's words carried; check 6b now passes; meaning holds
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: held
of: dispositions 14, 16; change › tasks v5

## Coverage and rigor
Bounded (dispositions 14 and 16): task 0.1 and design.md's Execution direction only. Verification rigor: the correction is two greps, checked directly. Reviewed: the working tree on 134a77216.
reviewed commit: 134a77216e3f5033786c8bf8e482fa1409c8e99b

## Isolation
none (a self-check of change.write).

## Lines

### Incoming item · Edit 2's second sentence
of: review 9 line 5; disposition 10
- Overtaken: applied by entry 11 and confirmed in entry 15. Nothing changed.

### Incoming item · Task 0.1 places readSession in the wrong file
of: review 13 line 5; disposition 14
- Applied at 6f2313cf0 (entry 15); unchanged here. The two greps print 2 and 1 on main.

### Incoming item · review-plan-fidelity · readiness check 6b
of: review 15 line 5; disposition 16
- Applied: disposition 16's Owner direction quotes the owner and names the removed item; `narrowedProofs` now returns no item. design.md's Execution direction carries the owner's words, citing entry 16.

### plan-documentation · unchanged
of: change › drafts v4
- **Step and product**: plan-documentation; no document decision touched.
- **Reference**: disposition 16.
- **Result**: pass.

### write-plan · Execution direction
of: change › design Execution direction
- **Step and product**: write-plan; the owner's words from entry 16 added; `Executor pair` line unchanged.
- **Reference**: change.write's execution-direction paragraph.
- **Result**: pass.

### review-plan-fidelity · task 0.1
of: change › tasks v5
- **Step and product**: review-plan-fidelity; task 0.1 re-read with tasks 1.1–6.2 it gates.
- **Reference**: the list "A sound plan"; readiness check 6b.
- **Result**: pass.

### meaning-still-holds · yes
of: change › proposal and design at 71c792956
- **Step and product**: meaning-still-holds.
- **Reference**: approval commit.
- **Result**: pass: the correction changes where a check looks, not what it checks.

## Limitations
Full plan readiness runs with the route.

---

# 18 · review · review.planning / pending

entry: 18
kind: review
record: change-ledger
change: fast-state-commands
action: review.planning
route: plan passed
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: plan commit 49045e966; diff from 7393de214 (review 12's pass); entries 13-17; main at f422a66ca
purpose: Recheck the bounded task 0.1 correction and settle execute now or hold
authority: yes
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Corrected plan passes in context; owner-stops-by-turn has landed and the owner said start, so execute now
subject: specs and tasks
coverage: bounded
rigor: Verification
result: pass
execution-approved: yes
of: entries 13-17; change › tasks v5

## Coverage and rigor
Bounded (disposition 16): what changed since review 12's pass at 7393de214 is task 0.1's text and proof, design.md's Execution direction (owner words and the `Executor pair` line) and ledger entries 13-17. Verification rigor: a two-grep correction, directly provable; nothing else in the plan moved, so review 12's checks stand.
reviewed commit: 49045e96666bba29da53eefb74da071752957994
baseline: 49045e96666bba29da53eefb74da071752957994

## Isolation
In context, by the presiding planner: a correction round (`review.isolation`). This is the planner checking its own plan.

## Lines

### read-plan · the chain at 49045e966
of: entries 13-17
- **Step and product**: read-plan; readiness trailer "ready".
- **Reference**: run block.
- **Result**: pass.

### objective-sound · unchanged
of: idea › intent v3
- **Step and product**: objective-sound; intent and ideas unchanged since review 12.
- **Reference**: review 12.
- **Result**: pass.

### research-settled · unchanged
of: research reports 12, 13
- **Step and product**: research-settled; no research touched.
- **Reference**: review 12.
- **Result**: pass.

### solution-follows · unchanged
of: change › proposal and design at 71c792956
- **Step and product**: solution-follows; proposal unchanged; design changed only in Execution direction, which change.write may write.
- **Reference**: approval commit.
- **Result**: pass.

### done-items-reached · task 0.1 proof
of: change › tasks v5
- **Step and product**: done-items-reached; task 0.1's two greps run on main f422a66ca print 2 and 1, so the gate task can pass; no done item's proof changed.
- **Reference**: tasks at 7393de214.
- **Result**: pass.

### plan-faithful · task 0.1 and Execution direction
of: change › tasks v5; change › design
- **Step and product**: plan-faithful; (j) every owner direction in dispositions 6, 14 and 16 is quoted in Execution direction, the realisation kept apart, the pair only on its `Executor pair:` line; task 0.1 carries disposition 14's realization exactly.
- **Reference**: dispositions 14, 16.
- **Result**: pass.

### envelope-and-sequence · dependency met
of: idea › sequence; change › design
- **Step and product**: envelope-and-sequence; no effect added; the recorded dependency (owner-stops-by-turn on main) is met at f422a66ca; `git merge-tree` of main and the branch is clean.
- **Reference**: design "Order and models"; roadmap.relationship.
- **Result**: pass.

### execute-now-or-hold · execute now
of: entries 1, 12, 14
- **Step and product**: execute-now-or-hold; the owner approved the meaning ("approve.", entry 1) without "plan only"; review 12's hold was for the dependency only, now met; every finding since was fixed inside that meaning; the owner said "yes" to start.
- **Reference**: owner.authority.
- **Result**: pass: execute now.

## Limitations
Review 12's checks were not repeated beyond what the correction touched.

---

# 19 · evidence · change.execute / pending

entry: 19
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 0.1 of tasks.md, its proof and the delivered work
purpose: record task 0.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 0.1 done: `main` (change `owner-stops-by-turn` integrated) is in the worktree, and the call shapes tasks 3.1 and 4.1 rely on are u
task: 0.1
outcome: done

## Number
none

## Claim
`main` (change `owner-stops-by-turn` integrated) is in the worktree, and the call shapes tasks 3.1 and 4.1 rely on are unchanged.

## Command or observation
`git merge main` (clean merge, no conflict; merge commit d24b8ec91). `git merge-base --is-ancestor main HEAD`; `git log -1 --format=%s main`; `git -C <primary> rev-parse HEAD` vs `git rev-parse main`; `git -C <primary> status --porcelain -- .openspec-kit/bin`; the two greps of the task.

## Result
passed. Ancestor check exit 0; main's subject is "Merge change/owner-stops-by-turn (change.complete)"; primary HEAD and main are both f422a66caa44; porcelain printed nothing; `placeIndex` (line 99) and `findSessionFile` (line 121) exist in lib/session-adapter.mjs; `export function readSession(reference, me = caller(), env = process.env, {reply = true} = {})` exists in session.mjs, and lib/cleanup-list.mjs imports it from `../session.mjs` and calls `readSession(ref, undefined, env)`.

## Path or commit
Merge commit d24b8ec91. The merge brought in main's own changes, which are not this change's edits: .openspec-kit/docs/card-weight.md, .openspec-kit/templates/change-ledger/acceptance.md, .openspec-kit/templates/idea-ledger/disposition.md, and the archived change folder openspec/changes/archive/2026-12-01-owner-stops-by-turn/ (.openspec.yaml, design.md, drafts/framework-edits.md, ledger.md, model-roles.yaml, proposal.md, tasks.md).

## Limitation
none.

## Verification
pass: every command output matches the task's proof.

---

# 20 · evidence · change.execute / pending

entry: 20
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 1.1 of tasks.md, its proof and the delivered work
purpose: record task 1.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 1.1 done: `readManyAt` reads many paths at a commit in one `git cat-file --batch` and fills the `readAt` cache; `loadChanges` read
task: 1.1
outcome: done

## Number
none

## Claim
`readManyAt` reads many paths at a commit in one `git cat-file --batch` and fills the `readAt` cache; `loadChanges` reads the ledgers of archived changes without a change branch through it and returns what `loadChange` returns name by name, and a moved default branch gives the new ledger.

## Command or observation
Added `readManyAt` (and exported `defaultResolution`) in lib/git-store.mjs; `loadChange` takes an optional prepared archive answer and `loadChanges` lists the archive once and batches the ledger reads (lib/state.mjs). New case at the end of group 5 of check-records.mjs: loadChanges equals loadChange name by name; after the default branch moves (q2's ledger gains a completion entry, pushed and fetched) loadChanges returns the new facts; readManyAt gives null for a missing path and the same text as readAt. Ran `node .openspec-kit/bin/check-all.mjs records:5`.

## Result
passed. `ok records 1.0 s`, no failures. Within the tested fixture only (one archived pair, branches x, y, z, b, w, m).

## Path or commit
.openspec-kit/bin/lib/git-store.mjs, .openspec-kit/bin/lib/state.mjs, .openspec-kit/bin/check-records.mjs (working tree, not yet committed).

## Limitation
Whole-repository equivalence and the process count are task 1.2's proof.

## Verification
pass: the new case passes in its own group and the code matches the task text.

---

# 21 · evidence · change.execute / pending

entry: 21
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 1.2 of tasks.md, its proof and the delivered work
purpose: record task 1.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 1.2 done: `sequence-status` and `idea-state` print the same as the old kit on this repository, and `idea-state` starts far fewer `
task: 1.2
outcome: done

## Number
none

## Claim
`sequence-status` and `idea-state` print the same as the old kit on this repository, and `idea-state` starts far fewer `git cat-file` processes.

## Command or observation
`evidence/compare-outputs.sh sequence-status idea-state`; `evidence/count-processes.sh node .openspec-kit/bin/idea-state.mjs action-framework`.

## Result
passed. `sequence-status: same`, `idea-state: same`; idea-state: elapsed 0.49 s, git 30 processes, cat-file 11 (239 before; bound: fewer than 20).
A permitted correction, found by this task's first run: the first run showed 239 `cat-file` processes still, and the equivalence was `same` too. Cause: `readManyAt` passed its input to `git()` as a string with `raw: true` (encoding `buffer`), which node refuses ("Unknown encoding: buffer"); `git()` returned null under `soft` and `readManyAt` fell back to one read per path, so the result stayed right and task 1.1's group-5 case passed without a batch. Correction: the input is a `Buffer`. The failed first run (239 cat-file, same output) is preserved here as stated. The group-5 case of check-records.mjs now also puts a logging `git` on `PATH` and requires exactly one `cat-file --batch` for a three-path read; `check-all.mjs records:5` was rerun after the correction and passes (1.0 s). Task 1.1's earlier pass stands only for result equality; its batching is shown by this entry.

## Path or commit
.openspec-kit/bin/lib/git-store.mjs and .openspec-kit/bin/check-records.mjs (working tree, not yet committed).

## Limitation
One run each on this repository and host; the figure of 0.49 s is one measurement.

## Verification
pass: both outputs equal the old kit's, and the process count is under the bound.

---

# 22 · evidence · change.execute / pending

entry: 22
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 2.1 of tasks.md, its proof and the delivered work
purpose: record task 2.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 2.1 done: An item whose `change:` line names a change archived without a ledger is delivered when no origin entry names the item;
task: 2.1
outcome: done

## Number
none

## Claim
An item whose `change:` line names a change archived without a ledger is delivered when no origin entry names the item; any other `change:` line is ignored with a note; an origin entry always wins.

## Command or observation
Applied drafts Edit 1 (a) and (b) to .openspec-kit/templates/idea/sequence.md; `itemStatus` in lib/state.mjs reads `item.fields.change`; `sequence-status.mjs` prints an item's note in brackets when it has no gap. Five new cases in check-records.mjs section 11, after the withdrawn-change case: archived without ledger → delivered; not archived → not started with the note; archived with a ledger → not started with the note; no such change → not started with the note; an origin entry naming the item → underway. Ran `node .openspec-kit/bin/check-all.mjs records:11`.

## Result
passed. `ok records 0.3 s`, no failures (after correcting my own first expectation, which compared a nested array by a subset; the check, not the code, was wrong).

## Path or commit
.openspec-kit/templates/idea/sequence.md, .openspec-kit/bin/lib/state.mjs, .openspec-kit/bin/sequence-status.mjs, .openspec-kit/bin/check-records.mjs (working tree, not yet committed).

## Limitation
The printed note format is checked by task 2.3's scratch run, not by an automated case. A dropped item with a `change:` line stays dropped (the dropped line is read first); no case covers it.

## Verification
pass: the template text equals Edit 1 exactly, and the five cases pass.

---

# 23 · evidence · change.execute / pending

entry: 23
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 2.2 of tasks.md, its proof and the delivered work
purpose: record task 2.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 2.2 done: The rule `roadmap.relationship`, the sequence entry's record description and the fact `sequence.item-status` carry the `
task: 2.2
outcome: done

## Number
none

## Claim
The rule `roadmap.relationship`, the sequence entry's record description and the fact `sequence.item-status` carry the `change:` exception, with the trace rows that place each changed sentence, and the framework check passes.

## Command or observation
Applied drafts Edit 2 and Edit 3 verbatim to .openspec-kit/framework.md. Edit 4 was applied with a shortened wording (see Result). Updated .openspec-kit/trace/table/rules.md (roadmap.relationship: base sentence 3.1 and 3.2 each get their own `rule · shortened` row naming the added clause; 3.3–6.4 stay kept) and .openspec-kit/trace/table/facts.md (sequence.item-status row 1.1). The four greps of the task; `git diff --quiet HEAD -- AGENTS.md`; `node .openspec-kit/bin/trace.mjs check`; `node .openspec-kit/bin/check-all.mjs framework`.

## Result
passed. The four greps print 1, 1, 1, 1; `git diff --quiet HEAD -- AGENTS.md` exits 0; `check-all.mjs framework` passes (2.3 s).
Deviation from the draft, forced by the framework: the first framework run failed with "sequence.item-status: the Definition is 376 bytes, over 300" (invariant 19, FACT_DEFINITION_LIMIT 300) and with the missing trace rows for the three changed sentences. The draft's Edit 4 text makes the Definition 376 bytes. It was rewritten to the 300-byte form "Each sequence's items with derived status and change: not started (no change names it), underway (a change's origin entry names it, no completion entry), delivered (it has one, or no origin entry names it and the change its `change:` line names is archived without a ledger); dropped is in the entry." The meaning is the same as the draft's: the added case, the origin entry taking precedence and the three statuses are kept; only wording of the unchanged parts was shortened ("their derived status and the change behind each" is "derived status and change", "(no change names the item)" is "(no change names it)", "that change has no completion entry" is "no completion entry", "read from the sequence entry itself" is "in the entry"). The task's fourth grep phrase is kept exactly. The planner should know that Edit 4 as drafted cannot pass the framework check. Not regenerated: no generated file depends on these sentences (the rule block of AGENTS.md does not carry `roadmap.relationship`; it is unchanged).

## Path or commit
.openspec-kit/framework.md, .openspec-kit/trace/table/rules.md, .openspec-kit/trace/table/facts.md (working tree, not yet committed).

## Limitation
The shortened Edit 4 wording differs from the approved draft's wording; the meaning is unchanged but the owner has not seen the exact words.

## Verification
pass: Edit 2 and Edit 3 are exact; Edit 4 is within the invariant and keeps the draft's meaning; the framework check passes.

---

# 24 · evidence · change.execute / pending

entry: 24
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 2.3 of tasks.md, its proof and the delivered work
purpose: record task 2.3 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 2.3 done: Item 1 of idea `action-framework` can be shown delivered by a `change:` line, with nothing written as a status.
task: 2.3
outcome: done

## Number
none

## Claim
Item 1 of idea `action-framework` can be shown delivered by a `change:` line, with nothing written as a status.

## Command or observation
`git clone` of this worktree into a scratch folder under /tmp, its `origin` removed (nothing could be pushed), local `ideas` and `main` fetched from this worktree. On the scratch `ideas` branch, `change: governed-cutover` inserted on its own line under the heading of item 1 in the latest sequence entry (version 8) of ideas/action-framework/idea.md, committed there. `node .openspec-kit/bin/sequence-status.mjs --repo <scratch> --idea action-framework --default main` (the new kit by path, `--default main` because the scratch has no remote), plain and `--json`. Then the scratch folder was removed.

## Result
passed. Item 1 prints "delivered — governed-cutover (archived; ledger read at nothing)"; the JSON shows status `delivered`, change `governed-cutover`, state `archived`, no reads. Before the line was in place the same command showed item 1 "not started".
An aside found on the way: version 8's item 1 body is the single line "As in version 7, item 1." with no field lines, so the `change:` line goes on its own line after it; the field reader accepts it there.

## Path or commit
none kept: the scratch clone was removed. The real sequence entry was not edited.

## Limitation
The real `ideas` branch has no `change:` line yet; item 1 shows delivered only after the sequence revision through idea.propose-sequence (design decision 4).

## Verification
pass: the output is the one the task names, the scratch clone is gone, and no real file under ideas/ changed.

---

# 25 · evidence · change.execute / pending

entry: 25
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 3.1 of tasks.md, its proof and the delivered work
purpose: record task 3.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 3.1 done: `cleanupList` runs in one Paseo cache and reads sessions without their reply, so each distinct read-only Paseo call is m
task: 3.1
outcome: done

## Number
none

## Claim
`cleanupList` runs in one Paseo cache and reads sessions without their reply, so each distinct read-only Paseo call is made once.

## Command or observation
lib/cleanup-list.mjs: `cleanupList` is now `withPaseoCache(() => cleanupListRead(args))`; `readSession(ref, undefined, env, {reply: false})`. New case in check-complete.mjs group 14: a stub Paseo CLI (`OSGK_PASEO_CLI`) logs its calls and lists two sessions in the fixture's checkout; `cleanup.mjs list` must make no repeated call. `node check-all.mjs complete:14`, also run against the old cleanup-list.mjs.

## Result
passed. With the change `complete:14` passes (2.0 s). With the old file the new case fails: repeated `ls --all -g --json` and `ls ... --label osgk-profile=reviewer` calls and a `logs s1` call were logged. Restored the new file afterwards.

## Path or commit
.openspec-kit/bin/lib/cleanup-list.mjs, .openspec-kit/bin/check-complete.mjs (working tree, uncommitted).

## Limitation
The case proves no repeated call; the process counts on this host are task 3.2.

## Verification
pass: the case fails on the old code and passes on the new; the existing group 14 cases pass.

---

# 26 · evidence · change.execute / pending

entry: 26
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 3.2 of tasks.md, its proof and the delivered work
purpose: record task 3.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 3.2 done: `cleanup list` prints the same output as the old kit and makes one Paseo process, not eleven.
task: 3.2
outcome: done

## Number
none

## Claim
`cleanup list` prints the same output as the old kit and makes one Paseo process, not eleven.

## Command or observation
`openspec/changes/fast-state-commands/evidence/compare-outputs.sh cleanup`; `evidence/count-processes.sh node .openspec-kit/bin/cleanup.mjs list`, both from the worktree.

## Result
passed. `cleanup: same`. Paseo processes: 1 (bound: at most 3; 11 before). Elapsed 5.3 s (19.5 s in the design); git processes 363 (cat-file 57), which later tasks (git work) may reduce; they are not part of this task's bound.

## Path or commit
none: no file changed.

## Limitation
Counts are from this host's state at this time.

## Verification
pass: output same and the Paseo bound met.

---

# 27 · evidence · change.execute / pending

entry: 27
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 4.1 of tasks.md, its proof and the delivered work
purpose: record task 4.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 4.1 done: `placeIndex` reads only the record files that one `grep -l -F` lists, and gives the same answers as reading every file.
task: 4.1
outcome: done

## Number
none

## Claim
`placeIndex` reads only the record files that one `grep -l -F` lists, and gives the same answers as reading every file.

## Command or observation
lib/session-adapter.mjs: new `withEntry` runs `grep -l -F -e osgk.session -- <the folder's files from the first valid header>` (`spawnSync`, no shell, the caller's `env`); exit 0 or 1 is an answer (1 = none), any other result (cannot start, exit 2, signal) returns null and every file is read as before. `placeIndex` takes `env` and reads only listed files, in folder order, so the last file still wins. New group 40 in check-session.mjs: files A (r1), B (none), C and D (both r2) give r1→A, r2→D, r3→null, and the same with `PATH` set to an empty folder; a place with no entry anywhere gives null. check-limits.json gets `"session:40": 5` (a new group needs a budget). `node check-all.mjs session`.

## Result
passed. The whole session group passes (65.6 s wall, no failures; over-budget notes for session:8, 20 and 25 are timing only, in groups this task did not touch).

## Path or commit
.openspec-kit/bin/lib/session-adapter.mjs, .openspec-kit/bin/check-session.mjs, .openspec-kit/bin/check-limits.json (working tree, uncommitted). check-limits.json is not named in the design's file list; the edit is the one budget line the new group requires.

## Limitation
Process and timing effect on this host is measured in task 4.2. The grep path assumes a `grep` on PATH; without one the old path runs.

## Verification
pass: equal answers with and without the search, last-file-wins case covered, no-match case covered.

---

# 28 · evidence · change.execute / pending

entry: 28
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 4.2 of tasks.md, its proof and the delivered work
purpose: record task 4.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 4.2 done: The new index finds the same record file as the old one for every reference this repository's places hold, and `session
task: 4.2
outcome: done

## Number
none

## Claim
The new index finds the same record file as the old one for every reference this repository's places hold, and `session find` prints the same output.

## Command or observation
Committed openspec/changes/fast-state-commands/evidence/compare-index.mjs: it imports the old kit's (primary checkout) and the new kit's `lib/session-adapter.mjs`, scans this worktree's and the primary checkout's session folders for every reference with an osgk.session entry (a plain scan independent of both kits), and compares `findSessionFile` inside `withPaseoCache`. Run it; then `evidence/compare-outputs.sh session-find`; then `evidence/count-processes.sh node .openspec-kit/bin/session.mjs find` and a timing of `session.mjs find` with each kit.

## Result
passed. `same: 37` (no differences). `session-find: same`. `session find`: 12.5 s with the old kit, 7.5 s with the new one, on this host now (the design measured 2.3 s earlier, so the host holds more sessions or is slower today; the gain here is about 40%, not the design's figure); git 184 processes, Paseo 0.

## Path or commit
openspec/changes/fast-state-commands/evidence/compare-index.mjs (new, working tree, uncommitted).

## Limitation
The remaining 7.5 s is not in the index, so this task's gain is smaller than the design hoped; I did not look for the rest. The scan uses the same header-cwd rule as the index, so a place's folder missed by both would be missed here too.

## Verification
pass: `same:` printed with no difference, and `session-find: same`.

---

# 29 · evidence · change.execute / pending

entry: 29
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 5.1 of tasks.md, its proof and the delivered work
purpose: record task 5.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 5.1 done: `inventory` reads only the tracked Markdown files that contain the change's name as incoming-link candidates.
task: 5.1
outcome: done

## Number
none

## Claim
`inventory` reads only the tracked Markdown files that contain the change's name as incoming-link candidates.

## Command or observation
lib/link-inventory.mjs: the `ls-files` listing is replaced by `git grep -l -z -F -e <name> -- '*.md'` (exit 0 or 1 is an answer; 1 = no candidates); the existing filters (not under the change folder, file exists) and the `text.includes(name)` check are kept. Any other git failure falls back to the `ls-files` listing as before (a small addition to the task for safety). `node check-all.mjs complete:8` (the link-inventory group, holding the `L.inventory(fx.repo, 'links'` cases).

## Result
passed. `complete:8` passes with its cases unchanged (1.0 s).

## Path or commit
.openspec-kit/bin/lib/link-inventory.mjs (working tree, uncommitted).

## Limitation
Equality on this repository and the timing are task 5.2.

## Verification
pass: existing cases unchanged and passing.

---

# 30 · evidence · change.execute / pending

entry: 30
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 5.2 of tasks.md, its proof and the delivered work
purpose: record task 5.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 5.2 done: The new link inventory equals the old one on this repository, in under 0.15 s warm and under 2 s cold.
task: 5.2
outcome: done

## Number
none

## Claim
The new link inventory equals the old one on this repository, in under 0.15 s warm and under 2 s cold.

## Command or observation
Committed evidence/compare-inventory.mjs (old kit from the primary checkout, new kit from the worktree; `--cold` evicts tracked Markdown files and the pack files with `posix_fadvise` DONTNEED through python3, then times one new inventory). Ran it twice warm and once cold. Figures written to evidence/timings.md.

## Result
passed. `equal` each time. Warm 0.117 s (twice), cold 1.018 s.

## Path or commit
openspec/changes/fast-state-commands/evidence/compare-inventory.mjs, openspec/changes/fast-state-commands/evidence/timings.md (new, working tree, uncommitted).

## Limitation
This change's folder has 0 incoming links and 0 dependencies, so equality on the incoming side is checked by the unchanged group 8 cases (task 5.1), not by this run. The warm run was repeated once (the second run was a check of the first).

## Verification
pass: equal, 0.117 s < 0.15 s, 1.018 s < 2 s.

---

# 31 · evidence · change.execute / pending

entry: 31
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 6.1 of tasks.md, its proof and the delivered work
purpose: record task 6.1 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 6.1 done: `check-all.mjs --changed` passes with this change's edits.
task: 6.1
outcome: done

## Number
none

## Claim
`check-all.mjs --changed` passes with this change's edits.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`, once, from the worktree.

## Result
passed: no failures (wall time 297.7 s on 4 cores). Over-budget notes only: execute 70.9 s against 65 s, complete:25 20.4 s against 20 s, records:42 5.3 s against 5 s; the tool says the execute group's own 60 s limit is checked by a direct run, which I did not make.

## Path or commit
none: no file changed.

## Limitation
Timing notes are not failures; the execute group's direct-run time was not measured.

## Verification
pass: summary line "no failures".

---

# 32 · evidence · change.execute / pending

entry: 32
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: task 6.2 of tasks.md, its proof and the delivered work
purpose: record task 6.2 as done, with its verification
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: task 6.2 done: This change's speed contribution is measured and recorded: three commands and the link scan meet their bounds; `cleanup
task: 6.2
outcome: done

## Number
none

## Claim
This change's speed contribution is measured and recorded: three commands and the link scan meet their bounds; `cleanup list` and `session find` do not.

## Command or observation
`evidence/count-processes.sh node .openspec-kit/bin/<command>` once for each of the five commands, from the worktree; one CPU profile (`node --cpu-prof`) of `session.mjs find` to see where its time goes; the figures, with the baselines of the ledger and design, written to evidence/timings.md.

## Result
Measured. `idea-state` 0.50 s (bound 1.2), `sequence-status` 1.13 s (1.2), `follow-up list` 1.04 s (1.3), link scan 0.117 s warm and 1.018 s cold: within bounds. `cleanup list` 4.70 s against 4 s (Paseo down from 11 processes to 1; 363 git processes remain). `session find` 7.63 s against 1.8 s (12.5 s with the old kit on this host today; the design's 2.3 s baseline does not hold on this host now). Profile of `session find`: about 2.0 s in spawned processes, about 2.8 s in file reads, 0.6 s in `placeIndex`, 0.35 s in `readEntries`. Over-bound figures are recorded as measured and not re-run, as the task says.

## Path or commit
openspec/changes/fast-state-commands/evidence/timings.md (working tree, uncommitted).

## Limitation
Two bounds are missed, so the outcome is only partly met: `session find` and `cleanup list` are faster than before but not within the plan's targets. One run each; host load varies. I did not look for further savings in `session find` beyond the profile. Done item 2 of the idea is measured by the measurement report, not here.

## Verification
pass: every command was timed once and recorded with its baseline; the two figures over their bounds are recorded as measured with where their time goes, which is what the task's proof asks. The missed bounds are for the owner and review to read against the outcome.

---

# 33 · evidence · change.execute / pending

entry: 33
kind: evidence
record: change-ledger
change: fast-state-commands
action: change.execute
route: tasks done
date: 2026-12-01
session: 0b897b75-6b75-4fa8-87c5-2b88d30a7206
source: the delivery's working tree, 14 ticked tasks
purpose: record the tests run before the delivery commit
authority: none needed
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: tests before the delivery commit: check-all --changed passes
task: none
outcome: done

## Number
none

## Claim
The tests that cover what this change edited pass on the delivery as it stands.

## Command or observation
`node .openspec-kit/bin/check-all.mjs --changed`, run once as task 6.1 (evidence entry 31). No source file has been edited since that run: after it only evidence/timings.md and the ledger and tasks entries changed (tasks 6.1 and 6.2). Targeted runs before it: `check-all.mjs framework`, `records:5`, `records:11`, `complete:8`, `complete:14`, the whole `session` group. The project's full declared pre-integration check was not run, as the route requires.

## Result
passed. `check-all.mjs --changed`: no failures (297.7 s wall); over-budget notes only (execute 70.9 s against 65 s, complete:25 20.4 s against 20 s, records:42 5.3 s against 5 s).

## Path or commit
none: the delivery is staged by the route.

## Limitation
The result is reused from task 6.1, not re-run on this entry. The execute group's own 60 s limit was not checked by a direct run.

## Verification
pass: no source edit since the run, and the run covers the changed groups.

---

# 34 · review · review.delivery / pending

entry: 34
kind: review
record: change-ledger
change: fast-state-commands
action: review.delivery
route: delivery passed
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: delivery commit 3a018558c against baseline 49045e966; evidence entries 19-33; tasks, design, drafts
purpose: First delivery review of fast-state-commands
authority: approve.
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Delivery carries the plan; outputs equal the old kit; two speed bounds missed and Edit 4 reworded, both for the acceptance stop
subject: implementation
coverage: new
rigor: Focused
result: pass
execution-approved: yes
of: entries 19-33; change › tasks v5

## Coverage and rigor
New: the first complete delivery. Focused rigor: the change rewrites how shared kit code reads ledgers, lists sessions, indexes session files and scans links (used by most commands), and amends rule `roadmap.relationship`; output equivalence is directly checkable, but a quiet wrong read would mislead every command, and two timing bounds were missed.
reviewed commit: 3a018558cb6ac76489612a628eb0aa9ecd3881ac
baseline: 49045e96666bba29da53eefb74da071752957994

## Isolation
Isolated: the four review steps ran in review.worker (reviewer b9499388), read-only, no shell. The pair was Opus 5.5 low, not the owner's "opus medium for review" (disposition 6): the design's realisation said the kit defaults match, which holds for plan reviews (role plan-reviewer) but not for the delivery review (key stage-1-change-review, role planner). Owner, asked to keep this review or re-run it on Opus medium: "a" (keep it, with an in-context check by this planner session on Opus 5.5 medium). Format problem: the reviewer numbered its Limitations as line 8; usable, taken as limitations. The presiding session did not execute the delivery. Containment: read-only provider configuration plus the post-check (repository unchanged), not a sandbox.
dispatch reasons: the first delivery review of the change, at rigor Focused
selection source: role planner, tier default
selected and requested pair: claude-bridge/claude-opus-5-5 low
reported pair: pi-reviewer/claude-bridge/claude-opus-5-5 low
validation: format problems: a line names no step: 8. Limitations:

## Lines

### read-delivery · delivery 3a018558c against 49045e966
of: entries 19-33
- **Step and product**: read-delivery; 14 of 14 tasks ticked, worktree clean. The path list includes owner-stops-by-turn's merge (d24b8ec91); only this change's 14 files were reviewed.
- **Reference**: run block; review.isolation.
- **Result**: pass.

### review-delivery · implementation against tasks and design
of: change › tasks v5; design decisions 1-5
- **Step and product**: review-delivery; reviewer line 1: `readManyAt`, `loadChanges`, `itemStatus`, `cleanupList` in `withPaseoCache`, `placeIndex` search with fallback, `inventory` by `git grep` with `ls-files` fallback, all as tasked. Two disclosed additions (the `ls-files` fallback, entry 29; `"session:40": 5` in check-limits.json, entry 27) are a safety fallback and the budget line a new check group needs; not overbuild. In context, on Opus 5.5 medium: `compare-outputs.sh sequence-status idea-state cleanup session-find` printed same for all four; `compare-index.mjs` same: 37; `compare-inventory.mjs` equal; `check-session.mjs` group 40 ok; `check-records.mjs` 0 problems; `check-complete.mjs` 27 groups, 0 problems (462 s, within the 10-minute run limit). Follow-ups `completion-link-scan-slow` and `sequence-status-misses-item-1` were already settled by the executor.
- **Reference**: tasks, design, evidence entries 19-33.
- **Result**: pass. Reviewer line 7 (no case for the `[note]` print with no gap) is judged not material: the note is advisory text agents read, the status itself is covered by group 11, and a print-format case would be an exact-text test (verification.proportionate-tests); not opened.

### documents-match-plan · framework, template, trace
of: change › drafts v4
- **Step and product**: documents-match-plan; Edits 1-3 match the draft exactly. Edit 4 (fact `sequence.item-status`) was shortened to fit the 300-byte Definition limit (entry 23); the reviewer and this session judge the meaning kept.
- **Reference**: drafts/framework-edits.md; task 2.2 ("exact text").
- **Result**: pass, with the divergence carried to the acceptance stop: the owner is shown the delivered sentence beside the drafted one.

### outcome-evidenced · done item 2 and the design's figures
of: idea › intent v3; evidence/timings.md
- **Step and product**: outcome-evidenced; this change serves done item 2 (less elapsed time per change). One run each on this host: idea-state 2.5 → 0.50 s, sequence-status 3.2 → 1.13 s, follow-up list 1.3 → 1.04 s, link scan about 10 s → 1.0 s cold, all within bound; cleanup list 19.5 → 4.70 s (bound 4 s); session find 12.5 → 7.63 s with the old and new kit on this host today (bound 1.8 s, set from a 2.3 s baseline measured earlier that no longer holds). Read against the claim: every command is faster and output is unchanged; the design's promised figures for cleanup list and session find are not met. The remaining session find time is reading the found sessions' record files whole (about 2.8 s; this planner's record is about 16 MB) and 184 git processes (about 2.0 s), outside the planned index work. Sequence: no change to order or boundary; item 1 shows delivered only once a sequence revision adds its `change:` line.
- **Reference**: proposal and design goals; task 6.2.
- **Result**: pass, as partly met, for the owner's acceptance: the two missed bounds are presented with the cause; follow-up `session-find-still-slow` (unconfirmed) carries the rest to idea action-framework.

## Limitations
Timings are one run each on one host, under other sessions' load. The reviewer had no shell; the equivalence and check reruns above were done in context, not isolated. The merged surfaces of owner-stops-by-turn were reviewed in that change. Follow-up `review-pair-not-checked` (unconfirmed) records why the review pair differed.

---

# 35 · acceptance · change.complete / pending

entry: 35
kind: acceptance
record: change-ledger
change: fast-state-commands
action: change.complete
route: archived
date: 2026-12-01
session: e7f668b5-1d01-4898-9588-5804a437d1c9
source: review entry 34, evidence entries 19-33, the intent's done items
purpose: Owner acceptance of fast-state-commands
authority: approve and complete. add the follow ups.
base: 8d0d659c1ba3a836c8fae109c435cfdfb013a516
summary: Accepted: done 2 partly met (two speed bounds missed), done 3 and 4 observed; completion approved
of: entry 34; entries 19-33
approved: yes
realized: not asked
local-only-grant: not asked
pre-integration-check: not waived

## Accepted
1. Done 1: not applicable; this change does not touch the measurement report.
2. Done 2: accepted as partly met, on entry 34 (outcome-evidenced) and evidence entries 19-33 with evidence/timings.md. Every state command is faster with unchanged output (idea-state 2.5 → 0.50 s, sequence-status 3.2 → 1.13 s, follow-up list 1.3 → 1.04 s, link scan about 10 s → 1.0 s, cleanup list 19.5 → 4.70 s, session find 12.5 → 7.63 s). Limitation as the review wrote it: the design's bounds for cleanup list (4 s) and session find (1.8 s) are not met; the rest of session find's time is reading found session records whole and 184 git processes. Timings are one run each on one host. The owner was shown the cause and the follow-up that carries the rest.
3. Done 3: observed by the owner at this stop (2026-12-01, against e4d44f62e): one grouped question, answered by one approval with no second stop.
4. Done 4: the names-first part observed by the owner at this stop (2026-12-01, against e4d44f62e); the rest of the item is not this change's scope.
5. Done 5: accepted on entry 34 and the in-context reruns it records (check-session 40, check-records, check-complete 27 groups, 0 problems). Limitation as the review wrote it: the isolated review ran on Opus 5.5 low, not the owner's "opus medium for review"; the owner chose to keep it ("a").
6. Done 6: not applicable; no model-default work in this change.
7. Done 7: not applicable; no model-choice work in this change.
8. Done 8: not applicable; no context-management work in this change.
The Edit 4 rewording of fact `sequence.item-status` was shown to the owner beside the draft.

## Delivery commit
3a018558cb6ac76489612a628eb0aa9ecd3881ac, passed by review entry 34.

## Approval
"approve and complete. add the follow ups." This covers the archive, the one commit, integration into main, publication to origin under the balanced policy, and the cleanup as recommended: close executor session 0b897b75, release branch change/kit-breaking-defect-fixes, keep planner session e7f668b5.

## Realized
Not asked: item 6 of sequence version 8; items 1, 5, 7, 8 and 9 remain.

---

# 36 · completion · change.complete / pending

entry: 36
kind: completion
record: change-ledger
change: fast-state-commands
action: change.complete
route: archived
date: 2026-12-01
session: ea5d0d94-275b-4607-9a9f-f34cbc152557
source: the step outputs of change.complete for change fast-state-commands
purpose: Record completion before the archived route's commit
authority: the owner's yes recorded in acceptance entry 35
base: e4d44f62ebb1ba08348cf9e0632d9bfee6f67892
summary: change fast-state-commands archived at openspec/changes/archive/2026-12-01-fast-state-commands; pre-integration check: reused from e3262bbe509b52bca9854ae60f01b7db5fd7e88d, on the integrated tree e3262bbe509b52bca9854ae60f01b7db5fd7e88d (identical-tree)
pending: 1, 2

## Binding and checkpoints
Repository /home/ubuntu/Dev/openspec-governance-kit; change fast-state-commands; branch change/fast-state-commands; tip at entry e4d44f62ebb1ba08348cf9e0632d9bfee6f67892. Delivery commit accepted: 3a018558cb6ac76489612a628eb0aa9ecd3881ac (review.delivery entry 34). Default tip read for the practice archive: f422a66caa4403da365ba78c7e803645c2f6f2d8; for the last pre-integration check: f422a66caa4403da365ba78c7e803645c2f6f2d8.

## Practice archive and corrections
Practice archive: passed at e4d44f62ebb1ba08348cf9e0632d9bfee6f67892 on the default f422a66caa4403da365ba78c7e803645c2f6f2d8; archive path openspec/changes/archive/2026-12-01-fast-state-commands; spec combination passed. Saved practice result: /home/ubuntu/Dev/openspec-governance-kit/.git/osgk/complete/fast-state-commands/practice.json. Corrections: none.

## Archive
Archived at openspec/changes/archive/2026-12-01-fast-state-commands. Synchronized specs: none (the change has no spec deltas; the archive reported specs updated: false); the comparison with the practice archive's saved digests passed. Links: verified from the archived location (2 repository-local links). Validation: 7 of 7 specs valid.

## Pre-integration check
Before the archive: pre-integration check: pass on tree e3262bbe509b52bca9854ae60f01b7db5fd7e88d (default declaration: pass). Integrated tree e3262bbe509b52bca9854ae60f01b7db5fd7e88d (checked tree e3262bbe509b52bca9854ae60f01b7db5fd7e88d): pre-integration check: reused from e3262bbe509b52bca9854ae60f01b7db5fd7e88d, on the integrated tree e3262bbe509b52bca9854ae60f01b7db5fd7e88d (identical-tree). It covers everything that is integrated except this ledger.

## Integration
Target: refs/remotes/origin/main at f422a66caa4403da365ba78c7e803645c2f6f2d8; mode: publishing.

## Success measures
1. Success 1 (elapsed time, cost and owner steps per change trend down while findings and rework do not rise): pending. Real use shows it across the changes after this one, read from the measurement report at the next changes' completions; this change's own timings are in its evidence/timings.md.
2. Success 2 (the owner uses v2 to improve v2 and reports the work easier to follow and approve): pending. Read from the owner's reports in later changes of the sequence.

## Recovery
Not applicable.
