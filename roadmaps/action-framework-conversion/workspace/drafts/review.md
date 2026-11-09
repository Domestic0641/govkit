# Drafts: review

Drafts for the review workflow, in `framework.md`'s format: the catalogue items (pass 4a, done by the distiller in the compressed shape, Claude Fable 5.1 high, S2 of change `draft-review-workflow`, 2026-11-09) and the four review actions (pass 4b, the same sitting). The element-to-row mapping is `drafts/review.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/review/distillation.md`) and the ids declared in `conversion/review/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. The two Information items below are `framework.md`'s adopted `change-ledger` and `idea-ledger` items copied whole with this workflow's additions merged in place (design D4: a drafted step, record or route must resolve against the new `review disposition` entry and the `of` property); the mapping's held items H-I1 to H-I4 name exactly what differs, and A4b adopts the differences and adds the Template fields when it moves the drafted templates (`drafts/templates/`) into `templates/`. No rule is drafted here: the five additions to shared rules are held items H-R1, H-R2, H-R3, H-R5 and H-R7 in the mapping, with their exact text, since the owner adopted the rules into `framework.md` and reviews them there.

# Actions

(Pass 4b.)

# Information

## change-ledger · Change ledger

**Category:**
record

**Status:**
draft

**Definition:**
One timeline per change: reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion. Its first entry, origin, is written by change.propose's route and links the idea and, for a sequence item, the item at the sequence commit read; its properties (the change, the idea, the item or none, the summary) make the change observable like an idea, and the proposal stays pure OpenSpec. Every entry's header carries a summary, so a reader takes the change's latest entry for its current state.
The one durable home of actual results from execution on; the ledger stays with the change after archive.

**Location:**
default branch, `openspec/changes/<name>/ledger.md`

**Write rules:**
Append only, newest last; entries are never edited. The canonical meaning lives in the change artifacts; the ledger records how it was reviewed, delivered, accepted and completed.
Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive. Each material item is a readable section with headings and lists, never a Markdown table.
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s execution approval only. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) each opening with `of:`, what that line checked. An open line ends in this entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry, which names this entry and line; nothing is added to a committed line. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution in its own review entry's line for the incoming item: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Every review entry names what it reviewed in `of` (entry numbers of this ledger or the idea ledger, or an artifact entry and its version), so a helper can show any entry with its reviews, dispositions and supersessions beneath it. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
Acceptance entry. Records what the owner accepted, the delivery commit and the approval; no separate acceptance artifact exists.
Completion entry. Records the initial binding, the relied-upon checkpoints, the consequential publication, integration and cleanup results, the archive and synchronization outcome, and the facts needed to recover from an abnormal stop (for dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, failed operation and recovery owner).
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this ledger), kind, record, change, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **origin**
  - Write: append
  - Template: `templates/change-ledger/origin.md`
  - Properties: change, idea, item, summary
- **review**
  - Write: append
  - Template: `templates/change-ledger/review.md`
  - Properties: subject, coverage, rigor, result, execution-approved, of
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
- **acceptance**
  - Write: append
  - Template: `templates/change-ledger/acceptance.md`
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`

**Kit source:**
The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G56 (R66c, R67c, R285b; R165b; R53g, R146n, R184, R169a, R389, R543, R771a; R698a, R703a, R752a, R757–R760); the owner's direction of 2026-10-27 (reviews filed under what they review; the review template's "filled by review.dispose" sentence); HANDOFF §c items 7, 11, 14 (review part), 30; `conversion/review/catalogue-additions.md`. Held item H-I1 and H-I2 in `drafts/review.mapping.md` name every difference from the adopted text; the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`. Adopted text: `conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

## idea-ledger · Idea ledger

**Category:**
record

**Status:**
draft

**Definition:**
How the idea was decided: reviews (one entry per action run, a line per reviewed step and per incoming finding; idea.research's entry carries the research assessment, one line per question), the sequencing decision (single change, and why) and dispositions (withdrawn, became, absorbed, realized). History, mostly properties, read by routing and review; the artifact holds the meaning itself. The ledger is the idea's operational evidence, never its meaning. An idea's state is derived from its records, never written: an idea with an intent and no change naming it is not started on, however far its planning got. Every correction is a review line whose disposition names the layer it reaches (objective, research, sequence, meaning, plan, delivery); there is no entry kind for a resumption, a re-scope or a reconfirmation. The plan review's entry is the change ledger's; this ledger is the idea's.

**Location:**
`ideas/<slug>/ledger.md`, next to the idea artifact; never moves.

**Write rules:**
Append only, newest last; entries are never edited and are numbered chronologically within this ledger.
A disposition entry (withdrawn, became, absorbed, realized) records the date, the authority, the result and the destination; "became" and "absorbed" name the target and the commit that created or linked it, and the change links back to the idea; the records never move. A sequencing decision entry records that the work is a single change and why (the one outcome it delivers; any sequencing considered and not taken); it is written by idea.propose-sequence's single change route, needs no approval, and is the ledger's record of a choice that otherwise leaves no entry, since no sequence entry is written for a single change. What another target took on (each sequence item or change by identity, and what it took) is recorded as the resolution of the review line whose reach is the objective, after which the intent is rewritten to what remains; it is not an entry kind of its own. The idea-review entry preserves the approval as given (the explanation, its confirmation source and the authorized sequence) or, for a correction, the affected and unchanged meaning, the replacement structure, the sequence or dependency edits, document drafts, evidence effects, the portions narrowed or rejected, and any host checks. Findings, dispositions, evidence limitations and verdicts of a review are written here, linked from the idea, as the smallest dedicated record and never into a reader-facing document.
The review entry's `subject` names what was reviewed (intent, research, sequence, proposal and design); its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; the disposition's `outcome` is one of withdrawn, became, absorbed, realized; the sequencing decision's `decision` is single change.
Every review entry names what it reviewed in `of` (entry numbers of this ledger, or an artifact entry and its version), and each of its lines opens with `of:`, what that line checked. An open line ends in its entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry of this ledger, which names the entry and line; nothing is added to a committed line, and the action a line is addressed to records the resolution (applied, or overtaken with the reason) in its own review entry's line for the incoming item. A line reaching the sequence that `idea.propose-sequence` resolves as a single change is resolved in the sequencing decision entry its single change route writes, since no review step runs on that path.
Review disposition entry. Written by `review.dispose`, one entry per run whose lines were raised against the idea, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning), the action addressed, the affected surfaces and the authority the correction rests on; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed), the one route taken and the other open lines still waiting. It is not the disposition entry, which records the idea's outcome.
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number, kind, record, idea, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **review**
  - Write: append
  - Template: `templates/idea-ledger/review.md`
  - Properties: subject, coverage, rigor, result, of
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
- **sequencing decision**
  - Write: append
  - Template: `templates/idea-ledger/sequencing-decision.md`
  - Properties: decision
- **disposition**
  - Write: append
  - Template: `templates/idea-ledger/disposition.md`
  - Properties: outcome, target

**Kit source:**
The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G57 (R66c, R67c, R285b, R779; R165b); the owner's direction of 2026-10-27; HANDOFF §c items 7, 11, 14 (review part), 30, 43 (a); `conversion/review/catalogue-additions.md`. Held items H-I3 and H-I4 in `drafts/review.mapping.md` name every difference; the Template field is added by A4b when it moves `drafts/templates/idea-ledger/review-disposition.md` into `templates/`. Adopted text: `conversion/planning/distillation.md` G78 (R94c, R525a, R757, R786b, R977, R1027); sequencing decision entry: G88 (R1200), owner 2026-10-25 after the 5a audit; the rename, the entry kinds retired and the header shape: decision rows R1215, R1216, R1217 (owner 2026-10-27).

# Commands

## execution-stop · Execution stop

**Kind:**
route

**Status:**
draft

**Definition:**
**On a correction that reaches the plan or earlier.** Named by `review.dispose`'s routes revise objective, more research, revise sequence, revise meaning and correct plan. When the change is being executed as the route is taken, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions and leaves the delivered work and its evidence entries as they stand; a ticked task is never undone here, since the revised plan adds the tasks that unwind delivered work. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.

**Effects:**
Ends the worker sessions of a live execution of the change and records on the review disposition entry that execution was stopped and at which commit; no repository write beyond that line; nothing when no execution is live.

**Kit source:**
`conversion/review/catalogue-additions.md` `command:execution-stop`; `conversion/review/distillation.md` G30 (R735d, R72a, R732); STATUS decision log 2026-10-26 (night), route commands on any route (first use named by the owner); `framework.md` `review.dispose` Notes; HANDOFF §c item 30.
