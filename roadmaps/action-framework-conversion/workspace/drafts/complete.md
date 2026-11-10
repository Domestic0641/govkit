# Drafts: complete

Drafts for the complete workflow, in `framework.md`'s format: the catalogue items (pass 4a, done by the distiller in the compressed shape, Claude Fable 5.2 medium, S2 of change `draft-complete-workflow`, 2026-11-10) and the one action, `change.complete` (pass 4b, the same sitting). The element-to-row mapping is `drafts/complete.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/complete/distillation.md`) and the ids declared in `conversion/complete/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. Pass 4a drafts two new commands (`integration-check`, `openspec-archive`) and, whole, the `change-ledger` item, because the drafted acceptance and completion templates must resolve against new properties of those two entries (design D4); it starts from `drafts/review.md`'s whole draft and merges two additions in place (held items H-I1 and H-I2 of the mapping). No rule, fact or profile is drafted: every complete group with such a destination adds nothing to the item already in `framework.md` or `drafts/execute.md` (distillation Parts C and D). The additions to `admission`, `openspec-archive-rehearsal`, `integrate` and `branch-cleanup` (H-K1 to H-K4), to `review.dispose` in `drafts/review.md` (H-D1, H-D2) and to the blocker entry (H-I3) are held items in the mapping with their exact text, as are the drafted templates and examples under `drafts/templates/` (H-T1 to H-T7). The `idea-ledger` item and its disposition template are not drafted: the realized disposition needs no change to either.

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
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
Acceptance entry. Written by change.complete's acceptance stop, one entry per ask: its `of` names the delivery review entry and the evidence entries that review's `outcome-evidenced` line names; it records each done item of the intent by its number with one result (accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed), the delivery commit, the owner's answer on completion in their words (`approved` yes or no) and any exact waiver or resolution the owner granted at the stop; for the last item of a sequence not dropped, `realized` and a section record the owner's answer to the realized question (yes, or no with what remains), and `realized` is not asked otherwise. A later ask keeps the results an earlier entry records and repeats only what a correction invalidated. No separate acceptance artifact exists.
Completion entry. Written by change.complete's `record-completion` and committed by the archived route before integration, so it records what is true at that commit: the initial binding and the relied-upon checkpoints; the practice archive's result and each correction proved mechanical; the archive and synchronization outcome, the link results and the validation results; each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words; the integration the route's command is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none. The integration, publication and cleanup results are not in the entry: nothing is committed after integration, and the command's report and the verified refs establish them. For a sequence item this entry's existence is what makes the item delivered.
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
  - Properties: of, approved, realized
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`
  - Properties: pending

**Kit source:**
`drafts/review.md`'s whole draft of this item, copied whole (design D4 of change `draft-complete-workflow`); the additions are the complete workflow's: `conversion/complete/distillation.md` G39 with G2 and G5 (the acceptance entry: R9b, R30c, R130a, R148b, R155a, R160b, R170b, R325; the completion entry: R60f, R61a, R66l, R72, R74k, R90d, R164a, R210b, R211b, R300, R326); HANDOFF §c items 7 (the acceptance pair), 32 and 34; STATUS decision log 2026-10-25. Held items H-I1 and H-I2 in `drafts/complete.mapping.md` name every difference from `drafts/review.md`'s text: the Acceptance entry and Completion entry sentences of the Write rules and the Properties lines of those two entries, nothing else. Not merged here: the execute mapping's held additions to this item (its H-I1 to H-I3) and this workflow's H-I3 (the blocker entry at change.complete), which A4b merges with the review draft's own held items. The review draft's Kit source, kept: The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G56 (R66c, R67c, R285b; R165b; R53g, R146n, R184, R169a, R389, R543, R771a; R698a, R703a, R752a, R757–R760); the owner's direction of 2026-10-27 (reviews filed under what they review; the review template's "filled by review.dispose" sentence); HANDOFF §c items 7, 11, 14 (review part), 30; `conversion/review/catalogue-additions.md`. Held item H-I1 and H-I2 in `drafts/review.mapping.md` name every difference from the adopted text; the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`. Adopted text: `conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

# Commands

## integration-check · Integration check

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.execute`'s tasks done route command on the staged delivery, and called from `change.complete`'s steps. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration` or `none-declared`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it runs twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `archive-change`, on the exact tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two), built without creating a commit that any ref names. Each time it runs the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must pass. A result stands for the tree it checked and no other: a pass or a waiver before the archive is never reused after it. `review.delivery` reads the recorded result and compares its tree id with the delivery commit, the ledger itself excluded, and never reruns the check. A project-specific command runs only through the declaration.

**Effects:**
Read-only on the repository: the check runs in a temporary checkout that is removed afterward, and no commit, ref or record is written. The caller records the result.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:integration-check` (redeclared; first declared by the frame, change, review and execute additions); `conversion/complete/distillation.md` G29 (R60d, R74j, R210a, R211a, R214, R216). The execute side (the tasks done route) is `conversion/execute/distillation.md` G45 and the change mapping's KM-11. Departure D1 of `drafts/complete.mapping.md`: at `change.complete` the helper is called from steps, not run by the route's command.

## openspec-archive · OpenSpec archive

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from `change.complete` › `archive-change`, once, after every guard and the pre-integration gate have passed or been exactly waived. Runs the pinned OpenSpec archive transaction for one named change through the kit's exact-version runtime entry, non-interactive and with a structured result: it merges the change's deltas into the accepted specs, retires a capability only under valid retirement metadata, validates the rebuilt specs, moves the change's folder to its dated archive location, and rolls back on failure. A change whose specs artifact is validly skipped archives without delta files. Skipping the spec update, or skipping validation, is an option the step passes only on the exact decision its text names. The result is success, success with warnings, blocked or error, with the archive location and the specs it touched. The transaction's own behaviour is OpenSpec's; the kit pins the version and the entry. The practice run in a temporary copy is `openspec-archive-rehearsal`.

**Effects:**
Changes the working tree only: the accepted specs the deltas update, and the change's folder, moved to its archive location. Commits nothing. A failed transaction rolls back and leaves the change active.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:openspec-archive`; `conversion/complete/distillation.md` G31 (R146). The step's conditions on the call are G4's (R67b, R67c); the transaction's internals are `left-to:openspec`.
