# Mapping: execute drafts → groups → rows

Pass 4a (held items and templates) and pass 4b (actions, departures, scenarios, the stop table), distiller, Claude Fable 5.1 high, S2 of change `draft-execute-workflow`, 2026-11-09. For each of the two actions in `drafts/execute.md`: every step, field, record and route, the distillation groups it carries (`conversion/execute/distillation.md`) and the ledger rows behind them (`conversion/execute/ledger.md`). Then the one drafted rule, each drafted template under `drafts/templates/`, the held items for A4b (additions to adopted items, with their exact text), the departures from the kit and from the cards with the schema rule each touches and the knock-on, the rows held for other workflows, the documentation-family scenarios, the kit's stop rows against `execution-stop`, and the open questions. Rows R436–R438 are the appended decision rows.

## change.execute

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G1 | R2, R103b, R105; planning row 558b; frame row 1137 | The card's wording kept; adds the re-entry, the discovery as a blocked cause, and that acceptance is change.complete's (planning 558b) |
| Context same, Profile planner | — | — | The card's (M14: the planner's session; C3) |
| step `are-the-tasks-done` (judge) | G2, G25 (H-R3) | R20b, R33b, R64a, R64d, R78b, R87d, R89a, R108, R127, R174c; R86g, R146b; frame rows 743a, 1240, 2011a, 475b; change rows 340a | Ref adds `evidence.reuse-truthfully` (R74c, R99d, G23) and facts `plan.progress`, `git.changes` (G38; C3); the archived scope (D4), the revised plan (D3) and the default update (frame 475b) are text; Produces the evidence entry for the re-entry reading |
| step `plan-executable` (observe) and its Blocked if | G3, G28 (H-R1) | R110c; R27, R28, R34b, R52b, R67b, R70a, R71a, R73c, R78c, R85c, R86h, R86j, R92d, R115c, R121, R133b, R134a, R135, R140, R146c, R171b, R173b, R416b; R52a, R52c, R173a, R185; frame rows 435b, 1168, 1199 | The card's first sentence kept exactly, followed by one agent-wording sentence, "Run it before and while the loop runs, and classify each discovery before any route." (R110c, R64d; R1, AF-2: S2 had extended the card's sentence), and its recovery.bounded paragraph kept; Ref adds `owner.authority` (the envelope as the grant, H-R1); the blocked causes listed from the rows; "a failing pre-integration check that cannot be fixed inside the plan" from G7 (R90b, R187a) and "an exhausted retry allowance or envelope" from G8 (R288) |
| step `next-tasks` (judge) | G4 | R25, R26, R188b; frame rows 1187, 1194, 1232 | The card's text and Options kept; adds the unit, the packet, the archived scope and the loop sentence; Produces the evidence entry (the session that carried the unit out is its header's `session`), so the Options decide something now that the delegate route is a step (D1) |
| step `do-here` (act) | G5 | R437 | New (D1): the same-context option's act step, as idea.research's `conduct-here`; follows the worker's `do-task` |
| step `delegate-tasks` (delegate) | G5, G41 | R436; frame row 1203 (the return's drafts) | New (D1): the card's delegate route as a delegate step; Expects the worker's drafts; Blocked if a unit returns nothing usable (schema §3) |
| step `verify-units` (review) | G6, G48, G20 (H-R2), G22 | R10, R11b, R14a, R79, R80b, R80c, R84a, R87a, R87b, R109e, R176; R439; the documentation-family criteria (packet part 5, scenarios below) | The card's first two sentences kept; Against adds `change › drafts` (the delivered document against its draft); Ref adds `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.live-behaviour-check`, `docs.one-owner` and fact `plan.progress`; Produces the evidence entry's Verification section (D2) and the conditional review entry (D9); the completion line (Q1) |
| record `change-ledger › evidence` · when | G2, G4, G6, G48 | R80b (produces), R87c, R174a; the three producing steps | New as a Record (the card had the review entry only): the worker's drafts and the supervisor's Verification sections are committed by every terminal route; `when:` because an entry that finds every task done writes none (schema invariant 4, the loop) |
| record `change-ledger › review` · when | G6 | R439 | Conditional (D9): an open line only |
| route `tasks done` → review.delivery | G7, G45, G39 | R29, R30, R67a, R90a, R90b, R90e, R95a, R101, R116, R129a, R143b, R149, R170a, R186, R187a, R190, R250a; review rows 93a, 295a, 300a, 586; change row 439a; frame rows 1171, 1192, 1205 | Decided by and the first Information line are the card's; the second Information line is the route command's pre-integration check entry (KM-11, R439a) and the evidence Records' content; "writes `change-ledger`: evidence entries" of the card moved to Records (the tool: a terminal route commits the action's Records and lists only its own writes) |
| route `blocked` → review.dispose (explicit) | G8, G48 (H-I2) | R70d, R76b, R77a, R81, R82a, R102a, R103a, R130, R134b, R177a, R181b, R184b, R288; frame rows 1196, 1197, 1198, 1206, 1234, 1235, 1238, 1239, 2011b | The preamble's default repeated (D8, tooling); its Information carries the blocker entry's content (H-I2, H-T2) and the kit's pause and control-return lines (Q1) |
| Notes | — | — | The card's two dated Notes kept word for word and whole, the 2026-10-26 Note's "Open for the execute workflow's pass 0 …" sentence included (R1, AF-1: S2 had dropped it and added a C3 sentence; S2 had also dropped the 2026-10-27 Note's PA20 sentence); the drafting note is agent wording and carries D3 (the open re-entry step is not added) and the C3 tick sentence |

## execute.worker

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G9 | R73b; frame rows 1176, 1189, 1233 (the plan read first, each task exactly as written) | The card's wording kept; adds the obligation sentence (R73b) and C3 (no CLI, no tick, no owner) |
| Context fresh, Profile worker | — | — | The card's (M3; `model-roles`' worker role) |
| step `do-task` (act) | G10, G22, G19 | R8, R9, R13, R34a, R65a, R68, R80a, R113, R178 | New (D5): the act step; the start line and its sentence (Q1); the task's source resolved first; the loops (G49, R298); the documentation task (R113); the packet check as text, since a worker has only its return route (review D8) |
| step `is-each-task-done` (judge) | G11, G48 (H-I1, H-I3), G20 (H-R2), G34 | R109a; R87c, R174a (produces); frame rows 743a, 1240; change rows 227 to 235, 237 to 248 (the experiment's terminal state, runtime facts, diagnostics and per-claim report on the entry) | The card's question kept; Ref adds `evidence.validate-relative-to-claim` (H-R2); the entry's fields and outcome from the template (H-T1) |
| route `return` → caller | G12 | R438; frame row 1203 | The card's; Information the card's wording |
| Notes | — | — | Agent wording |

## Rules

| Item | Element | Groups | Rows | Note |
|---|---|---|---|---|
| `evidence.live-behaviour-check` (new) | whole item | G22; G48 (verdicts), G47 (model) | R271, R272, R273, R275, R277, R278, R280, R281, R286, R290, R292, R293; R283, R284; R295 | For-owner A1; `Applies: linked`; the `change.write` citation (`write-plan`) is a held citation for A4b, since the planning action is adopted (H-K9 below) |

## Drafted templates (`drafts/templates/`)

Each file is written whole at the K path where one exists (design D4); K itself is untouched (`git diff --quiet d4fadebb -- openspec-kit2/` exits 0).

| File | Change | Groups | Rows | Held item |
|---|---|---|---|---|
| `change-ledger/evidence.md` | the `task` and `outcome` properties in the header block (item 8; the card's outcomes); the Number section reduced to the done item the task's proof reaches; the result vocabulary as template lines under Result (items 14 and 43 (b)): the terminal results, not verified, the claim's evidence, the permitted correction, the live check's per-run record and verdicts, the experiment's terminal state, runtime facts and per-claim report, the pre-integration check's record; the Verification section as A3 answer (6) words it | G48 (H-I1, H-I3), G6, G11, G7 | R86a, R88c, R136a, R175b; R283, R284; R90a, R186, R250a; R87c, R174a | H-T1 |
| `change-ledger/blocker.md` | new: the entry the blocked route writes (schema §6), with `task`, `step`, `of` and `safety` properties and the sections What stopped, What was tried, Best explanation, What would unblock it, Remaining work; item 7's execute pair (the blocker names the task and the entries it concerns; `review.dispose`'s disposition names the blocker in its `of`, A1a's template line 16) | G48 (H-I2), G8 | R70c, R77b, R174b, R184a; R76b, R134b, R181b | H-T2 (placement: H-K3) |
| `change/tasks.md` | new: the kit's overlay for OpenSpec's tasks artifact with a Documentation section (item 43 (b); the documentation-family packet's design task D2): each documentation task names the document and its reader, the draft applied and how, the protected content, the permitted adaptation, each consumer's treatment, the return conditions and its proof, including the deletion challenge for a thin reference; the task lines carry the proof, dependencies and independence the `change` item's tasks entry requires. Path chosen under `templates/change/`, shared with C1 | G49, G10 | R381c, R298, R113 (and the `change` item's tasks paragraphs) | H-T3 |
| `examples/change-ledger-run.md` | A1a's drafted copy edited: entries 4 to 6 carry `task`, `outcome` and a Verification section each, into which the old entry 7 (the verify-units review entry) is folded; entry 7 is now the pre-integration check's evidence entry (none declared), written by the tasks done route's command; the delivery review's references follow | G6, G7, G48 | R10, R80b, R87a; R90a, R186, R250a, R258 | H-T4 |
| `examples/change-ledger/evidence.md` | replacement: entry 5 of the run as edited (the properties, the done item, the Verification section) | G6, G48 | as H-T1 | H-T5 |
| `examples/timeline.md` | new from K's copy: entry 11 brought into line with A3 answer (6) (each evidence entry's Verification section; the check's entry as the fourth); entry 12's phrase as the review mapping's H-T5 lists it ("three lines pass") | G6, G7 | as H-T4 | H-T6 |

## Held items for A4b (exact text)

Additions to items the owner adopted into `framework.md` or A1a drafted in `drafts/review.md`; none is edited here (design D4, adjustment 3). "Where" names the paragraph or field the sentences join.

| Held item | Item | Where | Exact text | Groups | Rows |
|---|---|---|---|---|---|
| H-R1 | rule `owner.authority` | a paragraph "**The envelope is the grant.**" after "What an approval does not reach"; `Applies` unchanged (linked); cited by `change.execute` (`plan-executable`) | The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check, a confirmed frame or plan prose outside the envelope is not a grant. | G28 | R52a, R52c, R173a, R185 |
| H-R2 | rule `evidence.validate-relative-to-claim` | a paragraph "**An experiment's claims, one by one.**" after "Levels of claim"; `Applies` unchanged (linked); cited by `execute.worker` (`is-each-task-done`) and `change.execute` (`verify-units`) | An experiment's evidence reports each claim separately: that the chosen evidence could answer the practical question; that the important components worked against known answers; that the complete route was checked; that the generation ran correctly; that privacy and containment held; and that a complete generation supports the planned comparison within its limits. Proof of an earlier item does not prove a later one. | G20 | R353, R354, R355, R356, R357, R358, R359 (change rows 239 to 246) |
| H-R3 | rule `verification.observable-completion` | one sentence appended to "When the user's burden is material"; `Applies` unchanged (pasted); cited by `change.execute` (`are-the-tasks-done`) | Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself. | G25 | R86g, R146b |
| H-I1 | information `change-ledger` (as `drafts/review.md` drafts it; `framework.md`'s adopted item beneath) | Entries › evidence: add `Properties: task, outcome`; Write rules, evidence entries: one sentence after "Record actual automated checks and real-use observations per task proof" | Each evidence entry carries the number of the task it proves as its `task` property, the number from the tasks entry, unchanged from the plan through evidence, review, acceptance and archive, and its `outcome`: done, partly done or blocked. | G48 | R86a, R88c, R136a, R175b; R87c, R174a |
| H-I2 | the blocker entry (H-K3 decides which ledger declares it; A1b does not redecide) | the entry's content, wherever it is declared; Properties: task, step, of, safety | The blocker entry the blocked route writes names the blocked task's number and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s disposition entry names the blocker in its `of`. | G48, G8 | R70c, R77b, R174b, R184a; R76b, R134b, R181b |
| H-I3 | information `change-ledger` | Write rules, evidence entries: after the sentence on the Verification section | A live behaviour check's entry, one per run, states the prompt, the verdict (pass, fail, invalid (setup) or not reproduced), the decisive state and tool-call observations quoted briefly, and the model alias used with its underlying build recorded as unknown, with failed and invalid runs kept. An experiment's entry states the generation's terminal state (complete, invalid or failed-safety), the requested, selected and observed runtime settings as separate facts, and the per-claim report. The pre-integration check's entry is the helper's result record, or "pre-integration check: none declared", written by the tasks done route's command; its checked tree is the staged delivery before the entry. | G48, G7 | R283, R284, R295; R90a, R186, R250a, R258 |
| H-I4 | information `change` (adopted) | Write rules, tasks entry: one paragraph appended to "Task order"; the tasks template (H-T3) needs no line, since the order is the plan's and the template's task lines carry proof and dependencies | An approved repository-wide verification cleanup's tasks first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family with current source and accepted behaviour; each family's reconciliation is a task whose proof records the before-and-after result, the affected evidence and the limitations, applying the approved retention criteria and keeping risk-justified coverage; not every family need change. | G49 | R86e, R165, R166 |
| H-T1–H-T6 | templates and examples | `templates/change-ledger/evidence.md` replaced by the drafted file; `templates/change-ledger/blocker.md` added where H-K3 places the entry; `templates/change/tasks.md` added at the path C1 settles; the three examples moved to `templates/examples/` (`change-ledger-run.md` and `change-ledger/evidence.md` replacing A1a's and K's copies, `timeline.md` replacing K's) | the drafted files | G6, G7, G8, G10, G11, G48, G49 | as the templates table |
| H-K12 | command `model-roles` (adopted; helper) | Definition: one sentence after "the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile" | The `live-check` role serves a live behaviour check's agent (`evidence.live-behaviour-check`), its pair resolved like any role's from the kit's role configuration (`.openspec-kit/config/model-roles.yaml`, `live-check`) and the project overlay unless the plan or the owner names a pair. (R1, AF-4: K's item names no such role, so the rule's citation of it dangled.) | G47 | R295 |
| H-K9 | action `change.write`, step `write-plan` (adopted) | Ref: add rule `evidence.live-behaviour-check` | (a citation, no text: the scenarios, run count, envelope and the reason for more than one run are planned there, R277, R278, R286, R290) | G22 | R277, R278, R286, R290 |
| H-K10 | preamble `blocked-route`, action `change.execute` | drop the explicit `blocked` route at adoption (D8); its Information lines move to the blocker entry's declaration (H-I2) | — | G8 | as the route |
| H-K11 | action `change.execute`, route `tasks done` (the card's Information "writes `change-ledger`: evidence entries") | the line moves to the Records section (the evidence entry as a Record with `when:`); the route lists only the pre-integration check's entry | as drafted | G6, G7 | R80b, R87c, R174a; R90a, R186, R250a |

## Rows held for other workflows

Each names an existing step or route of `framework.md` or `drafts/review.md`, so the strict checker resolves it; the named workflow's distillation distils it (distillation Part C).

| Rows | Destination | Held for | What they say |
|---|---|---|---|
| R209b, R210, R211, R212, R213, R214, R268a | `change.write` › `write-plan` | the adopted change workflow (the seven cross-ledger warnings of the change checker) | the proof method gate recorded in the plan; each affected agent behaviour listed as a change or preserve claim |
| R95b, R143c, R148a | `review.delivery` › `read-delivery` | A1a (drafted) | the review's own verification of the delivery facts, coverage and isolation |
| R250c | `review.delivery` › `review-delivery` | A1a (drafted) | the pre-integration record matched, declaration edits flagged, the check not rerun |
| R76c, R114, R142 | `review.dispose` › `verify-each-finding` | A1a (drafted) | a safety escalation's disposition; owner feedback after delivery as open lines; routing by effect |
| R99c; R133c | `review.dispose` › `rework`; `revise-sequence` | A1a (drafted) | the routes |
| R247, R249, R250b, R255 | `change.complete` › `archived` | A1c (KM-11) | the gate position, the rerun on the integrated tree, every run must pass |
| R251, R252a, R252c, R253, R257 | `change.complete` › `blocked` | A1c (KM-11) | a failing result makes no effect; the change stays active; the recovery of an already-archived change |
| R4a, R4d, R32b, R5, R64b, R115a, R147, R16b | `routing-layer:*` | A6 | the target, the frame, owner messages during unfinished execution, the entry action |
| change rows 191b, 192 | `out-of-scope:execute set` (unchanged) | this workflow, by the execute ledger's copies R268b, R269a | the live check unless a mechanical check proves the claim or the owner waives; "no behaviour change expected" as not applicable |

No row needed `out-of-scope:<workflow> set`: every held row found an existing step.

## Item 7: the execute pair

| Pair | Where | Held item |
|---|---|---|
| the blocker and its decision | the blocker entry's `task` and `of` properties name the task and the entries it concerns (H-T2); `review.dispose`'s disposition entry names the blocker in its `of` (A1a's `review-disposition.md` template, line 16, unchanged) | H-I2; placement H-K3 (A1a), not redecided |
| evidence and its task | the evidence entry's `task` property (H-T1) | H-I1 |

## The documentation-family criteria: the four regression scenarios

The archived packet `2026-10-28-documentation-family-authoring-in-planning` (recommendation part 5; roadmap A4a; design D4) names four scenarios the execution side must meet. The execution side is `verify-units` (the delivered document against its draft and each referring document against the treatment the plan chose for it, the deletion challenge of `docs.one-owner` "In review"); the review side is A1a's `review.delivery` › `documents-match-plan`; the tasks template's Documentation section (H-T3) is where the treatment is written so that both can read it.

| Scenario | Met by | How |
|---|---|---|
| 1. A correct link plus a duplicated procedure fails | `verify-units` | the referring document's treatment is a thin reference; the duplicated procedure fails the deletion challenge (deleting it loses nothing), so the unit is reworked in the loop or, when the plan's treatment is itself wrong, a blocked cause; `review.delivery` › `documents-match-plan` catches it independently |
| 2. A thin link that drops a safety condition fails | `verify-units` | the treatment "a necessary pre-action safety, permission, prerequisite, scope, timing, recovery or stop condition" (`docs.one-owner`, "One treatment per consumer") requires the condition beside the link; the step's sentence names it ("a thin reference that drops a condition the reader must know before acting fails") |
| 3. A justified local summary passes | `verify-units` | the treatment "audience-specific orientation or summary" with its source named and updated with it; the step's sentence names it |
| 4. A required synchronized copy passes | `verify-units` | the treatment "a deliberately synchronized or self-contained copy with an observable reason"; the step's sentence names it; the Documentation section of the tasks entry carries the reason |

A scenario judged against prose matching, a present link, a ticked task or a passing build is not met: `verify-units` reads the delivered document and the treatment, as the packet asks.

## The kit's stop rows against `execution-stop`

`execution-stop` (A1a's route command) stops a live execution when a correction that reaches the plan or earlier is routed, ending the worker sessions and leaving the delivered work and its evidence entries as they stand. HANDOFF §c item 31 asks that the kit's rows on stopping a run be checked against it.

| Kit rows | What they say | Under the drafts |
|---|---|---|
| R76a, R181a (safety stop); R103a; R130; R135; R415 | a privacy, permission, safety or containment failure stops the affected work at once; a genuine blocker leaves affected surfaces unchanged; a correction beyond the approved result stops the affected work | `plan-executable`'s blocked cause: the executor stops the affected tasks itself and takes the blocked route; `execution-stop` is not involved (nothing is routed from outside) |
| R34b, R52b, R70a, R71a, R171b | stop affected work; continue independent tasks; never past a CLI blocked state | the same: the affected tasks stop, independent tasks continue, then the blocked route |
| R64d, R86h, R115c, R146c | plan-changing input or a discovery that may change the plan goes to Plan Review Stage 2 before execution resumes | an owner's plan-changing input is `routing-layer:owner-messages` and reaches `review.dispose` as an open line; when its correction is routed to `change.write` while execution is live, `execution-stop` ends the worker sessions (A1a's command); a discovery execution makes is the blocked route, where no session is live to stop |
| R102b, R177b, R77d, R82b, R84b, R93b | a checkpoint, a completed task or a partial blocker is no reason to stop; reporting never permits an early return | `owner.continue-or-stop` (G29); no stop at all |
| R151, R132 | a resumed delivery after a finalized stop is a successor run; the predecessor is never amended | the re-entered action's new commits (`tool:one-commit`); after `execution-stop` and the plan correction, `change.execute` re-enters whole and `are-the-tasks-done` reads what stays and what is reverted (D3) |
| R27, R28 (archived correction) | stop and report; edit no file | `plan-executable`'s blocked cause; nothing live to stop |

No kit row describes stopping a live execution from outside it: the kit's Execute ran in one session and its stops were its own. `execution-stop` adds the case the framework creates (worker sessions running while `review.dispose` routes a plan correction) and contradicts no row.

## Departures

Each departure names the schema rule it touches and the knock-on (conversion adjustment 2).

- **D1. The delegate route becomes a delegate step, with an act step for the same-context option.** Schema §3 (delegate: Invokes, Passes, Expects, Then), invariant 7 (a delegate step names an action with a return route and its Expects are that route's drafts); schema §6 (a return route's caller is a delegate step and the planner's session waits). Knock-on: the card's route "delegate → execute.worker, Kind: next" is gone; `next-tasks`' Options now Produce the evidence entry (the session recorded on it) instead of deciding a route; no other ledger's row cites the delegate route (checked: none). As idea.research's `conduct-here` and `delegate-research`.
- **D2. `verify-units` produces the evidence entry's Verification section.** Owner, A3 answer (6) (`STATUS.md`, 2026-11-02): same run, same commit; schema §3a (a review step leaves a line in the action's review entry) and invariant 14. Knock-on: the evidence entry becomes one of the action's Records with `when:` (invariant 4: an entry that finds every task done writes none), the card's route line "writes `change-ledger`: evidence entries" moves to Records (H-K11), the template's Verification section (H-T1) and the run example (H-T4) follow, and the review entry is conditional (D9).
- **D3. No re-entry step.** Schema §6b (every entry runs from the first step; the open items are the action's input); the card's Notes left the step open. Knock-on: `are-the-tasks-done` reads the revised tasks entry (what stays, what is reverted) and records it in the evidence entry; nothing else changes. For-owner A3.
- **D4. The archived correction is a scope condition, not a step.** KM-11; schema §5 (a record's `when:`), the archived-change admission (`admission`, G39). Knock-on: `are-the-tasks-done` (the frozen plan, the one unit), `next-tasks` (implementation files only) and the tasks done route (the entries appended to the archived ledger) carry sentences conditioned on A1c; if A1c retires the archived-change recovery, the sentences go. As review D5. For-owner A2.
- **D5. `execute.worker` gains the act step `do-task`.** Schema §3 (an act step changes the working tree as the action's work; a judge develops and decides). Knock-on: the card's one step is two; the frame's held rows at `is-each-task-done` stay there (the judgment), and the execute rows on carrying the task out are re-pointed (`3:` Notes); the worker's packet check is text, since a worker has only its return route (review D8).
- **D6. The task progress lines are step text and route information.** Register entry `2026-10-28-restore-execute-task-progress-reporting` (owner); M4 (the footer is the command's). Knock-on: the start line on `do-task` (and `do-here` by reference), the completion line on `verify-units`, the pause and control-return lines on the blocked route and `review.dispose`'s stop; `owner.clear-communication` is not extended. For-owner Q1.
- **D7. A new rule, `evidence.live-behaviour-check`.** Brief §8 (two actions make a rule): the method is planned by `change.write` and run by the worker. Knock-on: `change.write`'s `write-plan` gains a citation (H-K9); `evidence.least-elaborate-method` is not extended. For-owner A1.
- **D8 (tooling). The explicit `blocked` route.** The drafts repeat the preamble's default so the tool, which reads topics from `framework.md` alone, renders them clean (review tooling T4). Knock-on: A4b drops the route at adoption (H-K10); its Information lines are the blocker entry's content (H-I2).
- **D9. The review entry is conditional.** Schema invariant 14 (a review step produces a review line) against A3 answer (6). Knock-on: `change-ledger › review — verify-units · when: a unit's verification leaves a line open`; `review.dispose`'s `of` can name it; a plan defect is never an open line here but a blocked cause (the card's Notes, AU17). For-owner Q2: if the owner prefers no review entry at all, the Produces line and the Record go and C1 relaxes invariant 14 for this step.

## Open questions

- **Q1 (owner).** The task progress lines as step text (for-owner Q1); drafted as recommended.
- **Q2 (owner).** Whether `verify-units` may leave an open line at all (D9); drafted as recommended, the conditional review entry kept.
- **Q3 (C1, tooling).** `information:<record>.<entry>` does not parse as a ledger destination (for-owner T1); the entry is named in Notes.
- **Q4 (C1, tooling).** The checker reads preamble topics from `framework.md` alone, so the drafts repeat the blocked route (D8); and invariant 10 (the action's command observes every always fact) does not run for `change.execute`, which has no `Kind: action` command item yet (C3: the command observes `plan.progress` through `openspec-apply-instructions`).
- **Q5 (C1).** The path of the tasks template (`templates/change/tasks.md`, H-T3) and how the kit's overlay meets OpenSpec's `openspec: tasks` template.
- **Q6 (A1c).** Whether the archived-change recovery remains; the sentences conditioned on it (D4) go if it does not.
