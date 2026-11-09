# Distillation: execute

Pass 3 (distiller, Claude Fable 5.1 high, S2 of change `draft-execute-workflow`, 2026-11-09, after the pass 2b commit `fa5e5b52`), under brief §8. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below; the `routing-layer:` rows are grouped as held in Part C. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit (`departure:`). Rows classified to actions of other workflows (`change.write`, `review.delivery`, `review.dispose`, `change.complete`) are grouped in Part C with no surviving statement. A group that adds to an item already in `framework.md` or in `drafts/review.md` names the item and states only what the item does not already say, as a **held item** for A4b (design D4, conversion adjustment 3); a group whose rows the item already states says so and adds nothing. Part F cites or absorbs every group the planning, frame, change and review distillations hold for the execute actions (adjustment 1). The groups were written from the rows, read after the pass 2b commit, not from `framework.md`'s cards; a card is cited only where its wording is the owner's. Ten rows were re-pointed in this pass for the worker's act step and purpose (`3:` in the Note) and three decision rows appended (R436–R438).

Vocabulary: the surviving statements use the framework's names only. The plan is the specs, the tasks and the drafted documents; the meaning is the proposal and design; a unit is the work one `execute.worker` session returns (one task or a group handed together); the supervisor is `change.execute`, in the planner's session; a blocker is the entry the blocked route writes; a correction is a line `review.dispose` accepted and routed, received as an open item (preamble `open-items`). The kit's Apply, `evidence.md`, the status line, the scope packet, `session-handoff.mjs` and the governed workflow run appear only in the ledger.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks.

## Part A. `change.execute`

#### G1 · `action:change.execute/purpose`

**Surviving statement.** Orchestrate delivery of the reviewed plan, from the first entry to the last task and on every re-entry: hand tasks to execute.worker, in this context or in fresh sessions, and verify each returned unit against its task and the proof the task names before ticking the task. Make no change to the plan: a blocker, a plan that cannot be followed, or a discovery that would change the plan goes by the blocked route to review.dispose, never to the owner directly; what the owner then decides comes back as an open item. The independent review of the delivery is review.delivery's, and the owner's acceptance is change.complete's; this action prepares neither.

**Rows.** R2, R103b, R105. The card's Purpose is the owner's wording and is kept; the rows add nothing but the re-entry and the discovery.

**Cut.** "stable Plan-Reviewed", "checkpoint" and "delivery handoff" (the tasks done route and its command); "acceptance preparation" (`superseded:M4`: the owner's done items are the intent's, read by change.complete; planning row 558b, Part F).

#### G2 · `action:change.execute/step:are-the-tasks-done` (judge)

**Surviving statement.** Are the tasks done and verified? Read the plan at its commit (the specs, the tasks with their proofs and the drafted documents), the ledger (the evidence entries, the earlier reviews and dispositions, and the open items addressed here, including the blocker on re-entry after one), `plan.progress` and `git.changes`. On a first entry the answer is no and the tasks are all open. On re-entry, verify claimed completion, do not redo it: compare the ticks with the evidence entries and the Git history only far enough to establish the remaining tasks, settling a conflict between a tick and its evidence by focused inspection; an unticked task whose evidence shows it done goes to `verify-units` to be verified and ticked, a ticked task whose evidence does not support completion is finished and proved under its own task number with the discrepancy recorded (a tick is never removed), and work with a drafted evidence entry and no passing verification is verified, not redone. With a revised plan, read from the revised tasks entry what stays (the ticked tasks, frozen) and what is reverted (the unwind and re-proof tasks change.write added) and record it in the evidence entry. When execution was stopped for that revision, only the stopped units' own uncommitted edits were discarded; the delivered work, the ticks and the evidence entries stand as the transition commit recorded them. Each stopped unit's drafted evidence entry is kept with the outcome it had, its Result saying the plan revision superseded it where the revision changed or removed its task, and is never verified, since its edits are gone; drafted work that survived the stop (a unit that returned before it) is verified only against an unchanged task. (The recommendation the owner accepted on 2026-11-09, for-owner Q4, R2; `execution-stop`'s part is held as H-K13.) After the branch has taken a qualified default update, requalify only the meaning, scope, proof and authority the update affects. For an archived change admitted under a recorded pre-integration-check stop, the plan and its records are frozen, `plan.progress` does not apply, and the one unit of work is the recorded check failure, read from the archived ledger's evidence entry. The answer is yes only when every tracked task is ticked and verified, the delivered behaviour agrees with the design's specification-impact statement (a delta exists for every capability whose behaviour changed; an accepted behaviour changed while the design says every contract is preserved is a blocked cause, never a delta written here), and the delivered documents' relationships have been re-read against the plan with the focused factual, structural, link, generation and behaviour checks recorded; keep valid earlier evidence and rerun only the proof a correction invalidated.

**Rows.** R20b, R33b, R64a, R64d, R78b, R87d, R89a, R108, R127, R174c.

**Cut.** "captured origin and genuine prerequisites, overlap, project standards" (the origin entry is read by admission and the prerequisites were judged at review.planning; overlap is `routing-layer:related-targets`; the standards are the rules the steps cite); "upstream Verify analysis" (M12); "findings" (the review and disposition entries); "Send plan-changing input to Plan Review Stage 2 … Change Update … Plan Review" (owner input is `routing-layer:owner-messages`; a plan problem execution finds is the blocked route, G3); the kit's `skip_specs` field (the design's specification-impact statement, `change` item); "qualify delivery against authentic authority" (admission, G40).

**departure:** no `re-entry` step and no `correct-archived-delivery` step: every entry runs the whole procedure (schema §6b), and the revised plan and the archived change are read here as scope conditions (for-owner A2, A3; as review departure D5). The card's `are-the-tasks-done` had no text; the rows supply it.

#### G3 · `action:change.execute/step:plan-executable` (observe) and its Blocked if

**Surviving statement.** Check that the plan can be executed as written, before and while the loop runs, and classify each discovery before any route. Read the design's effect envelope: it is the grant for every effect delivery needs, including its environment-readiness work, and a missing prerequisite the envelope's readiness work covers is an ordinary defect to prepare and continue. An ordinary defect in implementation, test, fixture or method that the plan and the grant cover is corrected in the loop under `recovery.bounded`; an unclear task or design question an approved source answers is read and continued. Everything else is a blocked cause for the affected tasks only, while independent tasks continue: a prerequisite no in-envelope readiness work can supply; an unclear task or design issue no approved source settles; work beyond what the specs and tasks describe, or any narrowing, deferral or simplification needed to finish a task; an effect outside the envelope (another host, kind, target, budget or limit, or a named effect the envelope does not list), never performed; a CLI blocked state in `plan.progress`; a plan contradiction, a false plan assumption or a consequential redesign; a correction that would narrow a requirement, weaken or change what a required proof establishes, add an effect or risk, change a frozen experiment protocol, or create a new result; a series of corrections whose combined effect would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or maintenance commitment; a delivered behaviour that changes an accepted contract while the design says every contract is preserved; a correction to an archived change that would need the check declaration edited or accepted requirements, behaviour, design or policy changed; a documentation discovery that a different document should own the instruction; and a privacy, permission, safety or containment failure, which stops the affected work at once with no retry and is marked as a safety escalation on the blocker. The executor never implements past a CLI blocked state, guesses past an unsettled question, absorbs or narrows scope to finish a task, or edits the plan to make it fit: it records the difference in the evidence entry and takes the blocked route. The blocker entry is what stopped, at which task and step, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation, one consolidated request when new authority is needed; review.dispose routes it as far back as it reaches, and only that stop reaches the owner. Explore is never activated; the observation is kept in the evidence entry.

**Rows.** `step:plan-executable`: R110c. `step:plan-executable/blocked`: R27, R28, R34b, R52b, R67b, R70a, R71a, R73c, R78c, R85c, R86h, R86j, R92d, R115c, R121, R133b, R134a, R135, R140, R146c, R171b, R173b, R416b.

**Cut.** Every "Plan Review Stage 2 → Change Update → Plan Review" sentence (the blocked route to review.dispose, which routes a plan correction to change.write and then review.planning; M14); "the `change-update` correction-proposal contract" (review.dispose's disposition entry); "do not create a delta during execution" (the `change` item: deltas are change.write's); "which decides whether it goes to the owner" (review.dispose's stop, G8); the frame's `review.plan.dispose` (now `review.dispose`).

#### G4 · `action:change.execute/step:next-tasks` (judge)

**Surviving statement.** Which tasks next, and in this context, in one fresh session, or in several fresh sessions in parallel? Independent tasks in parallel, dependent tasks in order, as the tasks entry marks them; a unit is one task, or a small group of related tasks, sized for one worker session (the tasks entry's standard). Same context only for small tasks; prefer fresh, so worker output does not push the supervisor's instructions back. Each unit's packet is its tasks and the plan they come from: the task's text and proof, the drafted documents it applies, and for an effect the design's envelope entry and recovery terms. For an archived change the one unit is the correction of the delivered implementation: implementation files only, never the archived plan, specs, tasks, acceptance or review records, never archive again or unarchive. Continue to the next tasks until every task is done or the action is blocked.

**Rows.** R25, R26, R188b; frame rows 1187, 1194, 1232 (Part F).

**Cut.** Nothing; the card's text is the owner's and the rows add the archived scope.

#### G5 · `action:change.execute/step:do-here` (act) and `action:change.execute/step:delegate-tasks` (delegate)

**Surviving statement (do-here).** Carry out the tasks kept in this context yourself, one at a time, as execute.worker's `do-task` writes it: the start line before the task's first tool call, the task done exactly as the plan writes it, its evidence entry drafted with it.

**Surviving statement (delegate-tasks).** Hand each unit to a fresh execute.worker session and wait. Invokes execute.worker; passes `change`: the unit's tasks and the plan they come from; expects `change-ledger`: evidence entries, one per task, each with its outcome done, partly done or blocked (what was tried, what is needed); then `verify-units`. Blocked if a unit returns nothing usable, or a worker session stopped without returning and the one fresh delegation after a temporary cause also failed. The worker never calls the CLI, ticks a task, changes the plan or talks to the owner. General rule: whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. Its worktree is also checked. This covers execution, review and any other delegated work. It includes a normal return, because a worker's reply can misstate what it did. A worker that stops without returning is treated as a blocked return. If its record can't be read, the evidence says so. Next step after inspecting: (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. (The owner's record of 2026-11-09, for-owner Q3, R2; the general rule is held for `recovery.bounded`, H-R4, owner, 2026-11-09, Change Review count 2 round 1, OF1.)

**Rows.** R437 (do-here), R436 (delegate-tasks), both appended decision rows.

**departure:** the card's "delegate → execute.worker, Kind: next" route becomes the delegate step, since a return route's caller is a delegate step and the planner's session waits (schema §3, invariant 7; the planning drafts carried idea.research's conduct routes the same way); the same-context option gets an act step, as idea.research's `conduct-here`.

#### G6 · `action:change.execute/step:verify-units` (review)

**Surviving statement.** Each unit returned, by this session or a worker, is verified against its task and the proof the task names before the task is ticked: the behaviour, the tests and the documentation as the plan writes them, the delivered document compared with its draft, the evidence entry's claim, command or observation, result, path or commit and limitation present, a live behaviour check judged from state, tool calls and transcript. The result is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence (owner, A3 answer 6), not a review entry. A self-check: a local correction is reworked in the loop and logged in the entry; a unit returned blocked or partly done keeps its entry and its cause goes to `plan-executable`. Then the task is ticked in the worktree, `plan.progress` refreshed, and the completion line posted as text before any tool call for the next task: the task's number from the tasks entry, its title, the refreshed counts, `· blocked: <number> (<condition>)` when any task is blocked, and after long or complex work or when issues arose one plain explanation of what was completed, omitted for routine tasks; one line per task, never a range or a group summary, and a ticked task without its completion line is unfinished work. A task is ticked only after its implementation and required proof exist. The independent review of the delivery is review.delivery.

**Rows.** R10, R11b, R14a, R79, R80b (`verify-units/produces`, re-pointed in pass 4b: the Verification section), R80c, R84a, R87a, R87b, R109e, R176; R439 (`record:change-ledger.review`, appended in pass 4b: the conditional review entry for an open line, schema invariant 14).

**Cut.** "refreshes `openspec instructions apply --change <name> --json`" (`plan.progress` through `openspec-apply-instructions`); "Keep reports in the conversation, not in a separate status file" (the records are the ledger, M4; the lines are conversation); the pause and control-return lines (G8).

**departure:** the card's `verify-units` Produces `change-ledger › review`; the draft produces the evidence entry's Verification section for a pass or corrected result (owner, 2026-11, A3 answer 6, `STATUS.md`). Knock-on: the review entry becomes conditional (`when:` a unit's verification leaves a line open: a defect of the delivered unit that bounded recovery did not clear and that is not a plan defect), kept because a review step produces a review line (schema invariant 14) and review.dispose's `of` names review entries; a plan defect stays a blocked cause (G3). Pass 4b, departure D9, for-owner Q2.

#### G7 · `action:change.execute/route:tasks-done`

**Surviving statement.** Every tracked task ticked and verified, and the plan executable throughout: the route hands the delivery automatically to review.delivery in this session, under the execution approval; no owner invocation and no owner control return. The route writes the tasks entry's ticks and the evidence entries with their Verification sections, which carry the facts the review needs: completed task numbers, exact paths and direct effects, invalidated and preserved proof claims, evidence dependencies, limitations and uncertainty. Before the commit, with the delivery staged, the route's command runs the project's declared pre-integration check (`integration-check`) and records its full result record, or "pre-integration check: none declared", as an evidence entry; the recorded tree is the staged delivery before that entry is added. A `fail` or `invalid-declaration` result is never checkpointed as complete delivery and never described as passing: the route is not taken, and the failure is a delivery defect corrected in the loop or, when it cannot be fixed inside the plan, a blocked cause. The same route carries a correction: the first delivery and every later corrected delivery, including the correction of an active change review.dispose returned after change.complete's check failed (a delivery defect inside the plan, corrected and rerun on the staged correction) and the correction of an archived change (the evidence entry and check result appended to the archived ledger), each handed to review.delivery's next round.

**Rows.** R29, R30, R67a, R90a, R90b, R90e, R95a, R101, R116, R129a, R143b, R149, R170a, R186, R187a, R190, R250a; review rows 93a, 295a, 300a, 586 and change row 439a (Part F).

**Cut.** The scope packet, the `execute:` governed run, the run base and the "current unpublished working commit" (M4: the records and the commit's trailers); `session-handoff.mjs start --entry osgk-change-review`, the return to the planner and the fresh-planner fallback (change.execute runs in the planner's session, Context same; the route's command); "Change Review Preflight" and "under unchanged review admission" (review.delivery's own gates, Part C); "the stale-review rule" (review.delivery's round count, H-R1 of the review mapping); `--ref <correction-commit>` (the command).

#### G8 · `action:change.execute/route:blocked` (the default route, explicit in the draft)

**Surviving statement.** Kind blocked, to review.dispose, never to the owner directly; decided by `plan-executable`. Taken when no safe in-scope work remains: independent tasks continue first, and a checkpoint, a completed task or a blocker affecting only some tasks is not a reason to stop. Writes the blocker entry: the blocked task's number and its exact unmet condition, the counts from `plan.progress`, what stopped at which step, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; marked a safety escalation, with the evidence, when a privacy, permission, safety or containment failure stopped the work; an exhausted retry allowance or envelope on a live-check batch, with the claim recorded unproven. A genuine blocker leaves the affected surfaces unchanged until review.dispose's routing resolves it, and task progress never opens a partial review. The pause and control-return reporting of the kit is this route and review.dispose's stop: the owner sees what is blocked and why, the remaining tasks from `plan.progress`, and the blocker, there.

**Rows.** R70d, R76b, R77a, R81, R82a, R102a, R103a, R130, R134b, R177a, R181b, R184b, R288; frame rows 1196, 1197, 1198, 1206, 1234, 1235, 1238, 1239, 2011b (Part F).

**Cut.** "Plan Review Stage 2" (review.dispose, M14); "start Plan Review Stage 2 through the session-handoff helper … only an undelivered handoff returns its manual packet" (`session-launch`, G42; review.dispose runs in this session); "the status line in the control-return report, `none` when either list is empty" (the stop presents the blocker and `plan.progress`; the footer is the command's, M4); "preserve every existing pause and stop rule" (the rules).

## Part B. `execute.worker`

#### G9 · `action:execute.worker/purpose`

**Surviving statement.** Carry out the tasks handed to this session exactly as the plan writes them: code, tests and the drafted documentation, checked against actual behaviour; never omit or redefine an approved requirement, task, safeguard, document or proof obligation, and never change the plan. Draft an evidence entry for each task, saying whether it is done, partly done or blocked (what was tried, what is needed). Then return to the supervisor. This session never calls the CLI, never ticks a task and never talks to the owner.

**Rows.** R73b. The card's Purpose is the owner's wording; the row adds the obligation sentence and C3 (the CLI and the tick are the supervisor's).

#### G10 · `action:execute.worker/step:do-task` (act)

**Surviving statement.** For each task in the packet, in order: before the task's first tool call, post its start line as text (the task's number from the tasks entry, not the CLI's sequential id, its title and the counts handed over) with at least one plain sentence saying what the task will do and why; never begin a task's tool calls in a response that lacks it, and never run several tasks as one unbroken chain of tool calls. Resolve the task's exact repository-local source first (the design, the spec delta, the drafted document, the earlier evidence or support material it names) and treat it as the task's reviewed meaning; an unclear task or design question such a source answers is read and continued. Then carry the task out: implementation, documentation, cleanup, validation and evidence, through short build, check and fix loops with the cheapest useful checks, under `build.coding`; a documentation task in the same loop, from the plan entry that supplies its audience, owning document, affected links and proof, the drafted document applied with only the mechanical or editorial adaptation the task permits; an experiment, a live behaviour check or a run against a real system within the task's envelope entry and recovery terms, as the rules write them. A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops this task with its cause recorded. Mutates: worktree files per task.

**Rows.** R8, R9, R13, R34a, R65a, R68, R80a, R113, R178 (re-pointed from `is-each-task-done`, `3:` in the Note).

**Cut.** "the CLI's sequential `id`" as a contrast (the tasks entry's number is the only label); "Planning's settled-realization task rule" (the tasks entry's write rules, `change` item); "do not create a separate documentation pass after the task ledger is complete" (one loop, stated positively); "upstream Apply" (`plan.progress` is the supervisor's, C3).

#### G11 · `action:execute.worker/step:is-each-task-done` (judge)

**Surviving statement.** Is each task done and verified? For each task draft its evidence entry at the time the task is completed, not at the end, with the task's number as its `task` property: the claim, the command or observation, the result, the path or commit and the limitation; for a live behaviour check one entry per run with the prompt, the verdict and the decisive observations quoted briefly; for an experiment the runtime facts and the per-claim report as the rules write them; and the outcome: done, partly done (what remains and why), or blocked (what was tried, what is needed), with the exact unmet condition. A task is done only when its specified behaviour is fully implemented and verified against its proof, never partial or deferred, and work the plan requires stays unfinished until done. Record what the supervisor needs to verify, not every attempt, sanitized.

**Rows.** R109a; `is-each-task-done/produces`: R87c, R174a; frame rows 1176, 1189, 1233 and 743a, 1240 (Part F).

**Cut.** "while no canonical stop applies" (the rules' stops apply to the worker's own task; the supervisor owns the route).

#### G12 · `action:execute.worker/route:return`

**Surviving statement.** Return to the caller when every task in the packet is judged done, partly done or blocked; the drafts are the evidence entries, one per task, each with its outcome. A returning action has no Records: the entries are committed by change.execute's tasks done route after `verify-units`.

**Rows.** R438 (appended decision row); frame row 1203 (Part F).

## Part C. Held for other workflows and the routing layer

No surviving statement. The named workflow's distillation distils these rows; pass 4b of this workflow drafts nothing from them. Each names an existing step or route of `framework.md` or `drafts/review.md`, so the strict checker resolves them; they are listed as held items in `drafts/execute.mapping.md`. Part C rows: 33.

#### G13 · `change.write` (adopted)

**Rows.** `step:write-plan`: R209b, R210, R211, R212, R213, R214 (the proof method gate recorded in the plan: the decision-bearing claim and selected method, cheaper faithful alternatives, proof-owned surfaces, invalidated prior evidence, the condition to stop or reframe; carried from the change ledger's rows 158b to 163, which `framework.md`'s `evidence.least-elaborate-method` "Material proof machinery" states); R268a (each affected agent behaviour listed in the plan as a change claim or a preserve claim; carried from change row 191a). These are the seven cross-ledger warnings the change checker reports for the execute ledger (S1 handoff note); nothing is added.

#### G14 · `review.delivery` (A1a, drafted)

**Rows.** `step:read-delivery`: R95b, R143c, R148a (the review's own verification of the delivery facts, coverage and isolation; review R108). `step:review-delivery`: R250c (the pre-integration record matched against the delivery commit apart from the ledger, declaration edits flagged, the check not rerun; change row 439c, absorbed by the review's G15). `drafts/review.md` already carries each.

#### G15 · `review.dispose` (A1a, drafted)

**Rows.** `step:verify-each-finding`: R76c (a safety escalation is corrected, worked around inside the plan or judged not a safety issue there; only its stop reaches the owner), R114 (owner feedback and direction after delivery enter review.dispose as open lines; review findings stay advisory), R142 (an implementation-only correction re-routed to change.execute, a plan-changing one to change.write, strategy to the sequence). `route:rework`: R99c. `route:revise-sequence`: R133c. `drafts/review.md` carries each.

#### G16 · `change.complete` (A1c)

**Rows.** `route:archived`: R247, R249, R250b, R255 (the gate position before the archive; the rerun on the exact integrated tree with a throwaway two-parent commit; every run must pass; carried from change rows 436, 438, 439b, 444). `route:blocked`: R251, R252a, R252c, R253, R257 (a failing or invalid result makes no archive, link, spec, roadmap or integration effect; the change stays active with the result recorded; a change-side failure returns to change.execute as a delivery defect and a `T`-only invalid declaration is a project-configuration stop for the owner; the recovery of an already-archived change; carried from change rows 440 to 442, 446). KM-11 holds them; A1c distils them.

#### G17 · Routing layer (M8, A6)

**Rows.** `routing-layer:target`: R4a (the confirmed change identity). `routing-layer:frame`: R4d, R32b (no rewrite of the frame for a phase; the frame consulted when stale). `routing-layer:owner-messages`: R5, R64b, R115a, R147 (owner questions, feedback and direction during unfinished execution are preserved and written as open lines; execution stays the parent phase; plan-changing input goes to review.dispose). `routing-layer:entry-action`: R16b (entry routing by the owner's intent). Held for A6; the execute drafts assume owner input arrives as open items already written (M14; review G35).

## Part D. Rules

A rule's surviving statement here is only what the shared item in `framework.md` does not already say, as a named held item (H-R<n>) for A4b; "already stated" names the paragraph lead that carries the row. The one new rule, `evidence.live-behaviour-check`, is drafted in pass 4b from G23.

#### G18 · `rule:recovery.bounded` (adds nothing)

**Already stated** by `framework.md`'s item: an ordinary defect in implementation, tests, fixtures or method is fixed, the affected check rerun and the work continued, and a brittle method replaced by one that proves the same obligation with the change recorded ("What may be changed": R66, R74b, R92a, R133a, R396, R398a); a missing prerequisite the envelope's readiness work covers is an ordinary defect ("What may be changed": R70b, R183); cheap fast local loops have no numeric cap and a live, paid, external, shared or long run two extra attempts within the approved limits, every retry, replacement, continuation or successor counted and no new identity resetting it ("Costly runs", "The allowance is the design's": R74a, R179, R180, R287, R411, R412, R413, R419); the cause established first, a new reason each time and no repeat ("What a correction rests on", "Before trying again": R75, R172, R397, R400); the fastest faithful check first ("Confirm with the fastest faithful check": R402, R403, R404); stop when the same failure returns or two corrections leave it at the same point, a failure that moves on is progress, no numeric allowance postpones a stop and sunk effort is no reason ("When to stop and escalate": R182, R393, R406, R407, R408, R409); the other stops, including a privacy, permission, safety or containment failure at once with no retry ("Other stops": R76a, R181a, R395, R415); setup progress and scored comparisons ("Setup failures and scored comparisons": R218b, R364, R365, R366, R367, R368); the scope sentence (R392).

**Cut.** "The route is the workflow's own; a workflow without its own route asks the owner" (R416a: every action has the blocked route, schema §6); "report what failed, each correction tried and its result, the best current explanation, the options and a recommendation" (R417: the blocker entry's content, G49, H-I2; the rule says when, the entry says what).

#### G19 · `rule:evidence.experiments` (adds nothing)

**Already stated** by `framework.md`'s item: the gate and the readiness method applied only then ("The gate", "Readiness is linked, not restated": R86m, R308); apparatus, generation and scored observation as terms, pilots and setup checks not scored ("Check the scored route": R309, R310, R311, R312); what must be checked, no universal apparatus, omissions explained, a smaller canary proving only its route, and the stop when the setup costs more than the answer ("Before scored observations": R314, R315, R316, R337); the named parts of the route from response to result and the two lists ("Check the scored route", "Two lists, and the failures that matter": R317, R318, R319, R320, R321, R322, R323, R324, R119, R154); the known-answer cases and the selected failures, the adapter proving one field, the scorer corrected rather than applied by hand ("Two lists": R326, R327, R328, R329, R330, R331, R332, R333, R334, R335, R336); the frozen setup with identities, assignments recorded before dispatch, one authoritative state and the three terminal states, only complete admitting the comparison, a premature summary quarantined ("One state per generation": R339, R340, R341, R342, R343, R349, R156); the preserved derivation and the safe aggregate ("Preserve the derivation": R361).

#### G20 · `rule:evidence.validate-relative-to-claim` (adds: held item H-R2)

**Already stated** by `framework.md`'s item: the research and decisions standard applied before an evidence-bearing observation, sources, applicability, local reproduction, frozen claims, provenance, reuse and limitations preserved, external support apart from local proof ("Validate against the claim", "External basis apart from local proof", "Observed apart from inferred": R86i, R86k, R118b, R153); requested, selected and independently observed runtime settings as separate facts, a claim that depends on the actual setting stopping until it is observed and permission proving no observation ("Preserve the derivation" of `evidence.experiments`, and "Levels of claim": R155, R344, R345, R346, R347, R348); a lower-level claim never proving a higher one and a failure never erasing bounded lower-level evidence ("Levels of claim": R360).

**Surviving statement (H-R2, the per-claim report of an experiment).** An experiment's evidence reports each claim separately: that the chosen evidence could answer the practical question; that the important components worked against known answers; that the complete route was checked; that the generation ran correctly; that privacy and containment held; and that a complete generation supports the planned comparison within its limits. Proof of an earlier item does not prove a later one.

**Rows (H-R2).** R353, R354, R355, R356, R357, R358, R359. A paragraph after "Levels of claim"; `Applies` unchanged (linked); cited by `execute.worker` (`is-each-task-done`) and `change.execute` (`verify-units`). The change ledger's held copies R239–R246 are labelled in pass 4b.

#### G21 · `rule:evidence.least-elaborate-method` (adds nothing)

**Already stated** by `framework.md`'s item: the order of methods and the named risks that keep broader proof ("The order of methods", "Named risks keep their broader proof": R200, R201, R202, R203, R204, R205, R206, R208); agent behaviour claims and the live check ("Agent behaviour claims": R207, R268b); the proof method gate for material proof machinery and nothing for ordinary tests ("Material proof machinery": R209a, R215); the reassessment of a proof workstream, what it names, sunk effort no authority ("Reassess a proof workstream", "What the reassessment names": R74d, R86l, R120, R217, R218a, R218c).

#### G22 · `rule:evidence.live-behaviour-check` (new; declared in `catalogue-additions.md`)

**Surviving statement.** As declared in `catalogue-additions.md`, drafted whole in pass 4b: the realistic design (a scratch copy of the delivered tip, the real runtime and entry point, external effects stubbed, one fixture commit per scenario whose premise is confirmed and which passes the agent's own gates, the test hidden), the grouping of behaviours into scenarios, the proportionality (the smallest realistic experiment, never below real agent conditions, the reason in the plan), the prompting (a realistic owner-style request with a real owner's authority, real wording and states, synthetic inputs declared, the rule never named, one scenario per session), the budget (one SETUP-OK preflight, a generous envelope in the plan with the defaults, scaled by proportionality), the run count (one per claim; three for a safety or authority gate, a "reliably" claim or a prior near miss; no scored experiment unless the gate selects one), and regression recreation (recreate on pre-fix code, rerun after with the same prompt, model and fixture; skip only when the record already shows the failure under the same conditions or it is mechanically provable; not reproduced when the baseline does not reproduce within budget, weaker after-fix evidence, no retry until it fails). `Applies: linked`; cited by `change.write` (`write-plan`: the scenarios, run count and envelope are planned), `execute.worker` (`do-task`) and `change.execute` (`verify-units`).

**Rows.** R271, R272, R273, R275, R277, R278, R280, R281, R286, R290, R292, R293.

**Cut.** "Record project-specific runtime details in the project's testing guidance" (`left-to:project`; the testing guide is `verification.proportionate-tests`'); the links to risk selection and method selection (the rules `verification.by-risk`, `evidence.least-elaborate-method`); "Apply the recovery standard" (R287, G18); the verdicts and the per-run record (G48, the evidence entry; the rule's Verdicts paragraph repeats them so it reads whole); the model (R295, G47; the rule's Verdicts paragraph carries the role, the shipped-model choice and the alias recorded with its build unknown, R1 AF-4).

#### G23 · `rule:evidence.reuse-truthfully` (adds nothing)

**Already stated** by `framework.md`'s item: valid earlier evidence kept and only the proof a correction invalidated rerun, the reuse or invalidation recorded ("Broader evidence and acceptance evidence", "A bounded correction's review": R74c, R99d, R111c, R219); the six steps from the cited change's ledger through direct links, the owning record's terminal result, waivers within scope, a current owner decision recorded apart, and the stop on unresolved links, ownership, chronology or precedence ("Where a first plan starts", "What is never a pass", "Gaps stay limitations": R370, R371, R372, R373, R374, R375, R376, R377).

#### G24 · `rule:verification.proportionate-tests` (adds nothing)

**Already stated** by `framework.md`'s item: tests and apparatus built through the proportional rule with the cheapest faithful implementation, the whole lifecycle burden counted ("Tests earn their cost", "What each proposed test identifies": R86c, R123, R221, R224, R297); the testing guide created or reused when the threshold applies, consulted with the executable inventory, updated only when a family's purpose, risk, apparatus, trigger, limitation or reconsideration condition changes ("The testing guide": R86d, R163); related tests assessed together, fast runtime not making a check cheap ("Assess related tests together": R222); expensive groups with their claim, value, burden, trigger and retirement condition, prior cost and count no justification, investigation apparatus disposable ("Expensive groups": R226, R227, R228, R229, R230, R231); broad checks only for a named shared risk, no registry, score, quota or universal tier ("Tests earn their cost", "Cheap checks stay light": R98a, R109d, R233, R234); repository-shaped apparatus bounded, exact-text assertions only for stable machine-consumed contracts, fixtures and mocks never standing for the behaviour they represent, a pass proving only the represented contract ("Repository-shaped apparatus and text assertions", "Fixtures and harnesses": R164, R264, R265, R300, R303, R304, R305, R306).

#### G25 · `rule:verification.observable-completion` (adds: held item H-R3)

**Already stated** by `framework.md`'s item: nothing partial satisfies the outcome and work is not marked complete until the implementation and evidence exist ("What satisfies the outcome by itself", "What evidence says": R71b, R389); the real path for an integrated, runtime, workflow or user-facing claim, the anchor scenario and the minimum set of real-world observations ("Real paths and the anchor scenario": R380, R383); the early check when the user's burden is material ("When the user's burden is material": R379); the owner's observations sized to the visible claims, execution collecting supporting observations only, an earlier observation preserved ("Size the owner's observations": R384, R385); one honest terminal result and a waiver never a pass, "no behaviour change expected" being not applicable with why ("One honest terminal result": R268c, R269a, R386); what evidence says, the one authoritative review and acceptance entry referred to, the explanation when validation cannot run ("What evidence says": R382b, R387, R388).

**Surviving statement (H-R3).** Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.

**Rows (H-R3).** R86g, R146b. One sentence in "When the user's burden is material" (which already separates system-owned work from irreducible user actions); `Applies` unchanged; cited by `change.execute` (`are-the-tasks-done`).

#### G26 · `rule:verification.by-risk` (adds nothing)

**Already stated** by `framework.md`'s item: begin with the claim and the risk that could make it false, add a test only when it reduces that risk and earns its cost, never for count, coverage or ceremony, low-value tests identified for removal, and inspection, static checks, a real repository, runtime observation or human confirmation when stronger or cheaper (R194, R195, R196, R197, R198).

#### G27 · `rule:build.coding` (adds nothing)

**Already stated** by `framework.md`'s item: the smallest focused change that completely satisfies the approved behaviour, every changed line supporting the outcome with its documentation, evidence, migration and cleanup ("The smallest focused change": R73a, R117, R422, R423); the project's patterns ("Follow the project's patterns": R424); narrow interfaces, explicit dependencies, deterministic logic testable on its own without reshaping production design, deterministic checks apart from live services ("Boundaries and testability": R299, R301, R425, R426, R430); names, comments and visible failure ("Names, comments and errors": R427, R428, R429); cleanup and unrelated edits ("Cleanup and unrelated edits": R431, R432); the scope sentence as the Applies (R421).

**Cut.** "Change Boundaries' plan-relative BASELINE → CHALLENGE → RECONCILE procedure" (R73a: `planning.change-boundaries`, a planning rule the executor does not run; the comparison with the smallest credible implementation is the first sentence).

#### G28 · `rule:owner.authority` (adds: held item H-R1)

**Already stated** by `framework.md`'s item: the owner's current stops and limits applied at once ("Stops and limits apply at once": R6b); qualified owner direction may supply exact authority and an action may hold authority for a bounded correction ("Advisory, direction and existing grants": R64c, R115b); what an approval reaches, every correction within the listed files and the directly related rules, and when a new decision is needed ("What an approval reaches", "When a new decision is needed": R111a); no effect outside the envelope ("What an approval does not reach": R52a, R173a); only the plan's authorized research, prototypes, experiments and observations ("Research grants no permission": R118a); the commit permission local, no push, publication, deployment, destructive recovery or unrelated paths, accepted specs and other meaning untouched ("Commits and publication", "Publication": R97, R129c); the exact override that may continue past a failing check, named and disclosed, never a pass, and the check declaration edited only with exact approval ("Exact overrides", "What an override cannot do": R189, R256); the recovery standard granting no permission ("Evidence and settings grant no permission": R398b).

**Surviving statement (H-R1, the envelope as the grant).** The design's effect envelope, approved with the meaning or a later meaning correction, is execution's grant: every effect inside it, including the environment-readiness work it lists, needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check, a confirmed frame or plan prose outside the envelope is not a grant.

**Rows (H-R1).** R52a, R52c, R173a, R185. A paragraph after "What an approval does not reach"; `Applies` unchanged; the `change` item's envelope paragraph already defines the envelope's content and "Local delivery only". Cited by `change.execute` (`plan-executable`).

#### G29 · `rule:owner.continue-or-stop` (adds nothing)

**Already stated** by `framework.md`'s item: continue authorized work, including the routes it needs, without returning control while useful work can proceed; a checkpoint, a completed task or group, or a blocker affecting only some tasks is not a stop; separable safe work continues while one surface waits; the owner is not asked first; reporting never permits an early return; a move to the next action through the route command is a transition, not a control return ("Continue authorized work", "A fresh session is a transition": R77d, R82b, R84b, R93b, R102b, R109c, R177b).

#### G30 · `rule:owner.requests` (adds nothing)

**Already stated** by `framework.md`'s item: no further workflow-choice question when exact direction or existing authority covers the route, and a consequential decision asked exactly once at the step that can ask it (R6a, R144).

#### G31 · `rule:owner.clear-communication` (adds nothing)

**Already stated** ("Short and scannable": show what is changing as it changes; no template or log): R83 (narration based on the actual task and work, timely updates during long runs, no fixed narration template or status file).

#### G32 · `rule:planning.minimum-sufficiency` (adds nothing)

**Already stated**: no unnecessary complexity, generality, redundancy or unrelated work, and never the omission or redefinition of reviewed scope, safeguards or proof (R152).

#### G33 · `rule:planning.outcome-fidelity` (adds nothing)

**Already stated**: the confirmed outcome preserved in implementation choices and evidence, the plan's workflow checks carried out and recorded when the user's workflow or burden is material, and work the plan requires finished when scope and authority allow (R86f, R145, R146a).

#### G34 · `rule:records.privacy` (adds nothing)

**Already stated** ("What records exclude", "When sanitization limits a claim"): the diagnostics keep stage, status, a safe error class and a correlation identity and exclude credentials, private paths, personal data, unrelated logs, raw transcripts and unnecessary model content; a cause privacy prevents diagnosing is reported unresolved (R351, R352, R362).

#### G35 · `rule:roadmap.relationship` (adds nothing)

**Already stated**: no roadmap status, pointer repair, recurring read or delivery-caused roadmap write; strategy work stays separate and cannot retroactively invalidate change-owned meaning (R89b, R125b).

#### G36 · `rule:docs.one-owner` (adds nothing)

**Already stated** ("Planning drafts, execution applies", "One treatment per consumer"): the owning document and the affected links maintained, superseded or contradictory guidance removed, as the plan's documentation decision names them (R139b).

#### G37 · `rule:docs.quality` (adds nothing)

**Already stated** (`Applies: pasted` to every authored document): the documentation requirements applied by the author to each delivered document (R85b, R141a).

**Cut.** "as an author self-check" through the same-context rewrite (`superseded:M7`).

## Part E. Facts, commands, information, preamble

#### G38 · `fact:plan.progress` (adds: held item H-F1)

**Already stated** by `framework.md`'s item (C3): the counts of total, complete and remaining tasks, the next task's location and the CLI's state with its completion criteria, observed by `change.execute`'s command through `openspec-apply-instructions`; use always. R11a (the counts the lines post).

**Surviving statement (H-F1, every nested checkbox).** The counts include every nested checkbox, as the CLI reports them; the agent never parses a top-level task file itself. (R1, AF-7: pass 3 had claimed the item says "every nested checkbox counted"; it names the CLI's criteria without saying so.)

**Rows (held).** H-F1: R11a, R78a (G42's row, the CLI's report).

#### G39 · `command:admission` (adds nothing)

**Already stated**, by distribution (R1, AF-8: pass 3 had cited `admission` for all of it; K's `admission` is generic, the frame, the target's identity, the records and the transfer checkpoint, and holds none of the execution-specific content). By `admission`: run by every action and route command; no routing, stored mode or frame supplies admission and a frame entry grants no effect beyond the action's definition (R4b, R6c); the target's identity and root checked fresh per invocation (R107, R125a). By the record header's `execution-approved` property (preamble `record-header`, `framework.md` line 66: the approval recorded on the entry the boundary's step reads, applied and discharged when the boundary is reached) and schema §6b (an approval is not re-asked when what was approved is unchanged): the entry authority is the execution approval on review.planning's review entry, read by the command, for the plan at its reviewed commit, and resumption of a partly executed plan under the same approval (R16a, R51, R126b, R170b); a changed plan or a completed execution refuses at the command (the same rows). By review.planning's `envelope-and-sequence`: "dependencies are ready" (R51, R170b). By the routing layer's related-targets and the `change` item's overlap paragraph: "paths and overlap are safe" (R51). By `plan-executable`'s blocked cause (G3): "missing effect authority" (R170b). The archived own-branch change whose ledger records a `pre-integration-check` stop, admitted with its state conditions observed by the command and a failed one refusing with the exact state and no effect (R17, R20a, R21, R22, R23, R24, R188a, R435; KM-11, as review rows 97, 98 and 774), is KM-11's and held for A1c with the scope condition D4; the rows keep `command:admission` and are listed in the mapping's held rows.

**Cut.** The kit's active-change diagnostics as a separate mode (R17: one admission, with the archived scope a condition); "the roadmap relationship" (`roadmap.relationship`, G35).

#### G40 · `command:worktree` (adds nothing)

**Already stated** by `framework.md`'s item: at execution entry the change's one branch and worktree resolved or created once, reused across sessions and corrections, an absent branch created from the qualified default at the authorized checkpoint, an existing branch materialized at its exact checkpoint with a disclosed limitation when it was never published, no second branch or nested worktree and no recreation of an established change (R62, R122a, R157a); mutation only in the unique registered worktree for the canonical branch at the required checkpoint (R124); the Paseo-bound transfer before placement, provision or reuse of the exact workspace, no generic worktree as a substitute, an occupied foreign checkout never attached, the destination verifying its own placement (R50a, R159, R167, R168).

#### G41 · `command:session-launch` (adds nothing)

**Already stated** by `framework.md`'s item: the launch of a fresh session by the route command of every route whose target's Context is fresh, in the change's worktree, with the packet the command composes; the declined or unavailable launch returning the same packet as a copyable manual handoff; no direct provider start, model choice, conversation transfer or waiting for a replacement outside the command (R50b, R77c, R77e, R162, R169). For this workflow the launches are the delegate step's worker sessions (`delegate-tasks`, each unit with the worker's Context fresh) and, when the planner's session cannot take review.delivery, the route command's fallback; the blocked route to review.dispose launches nothing, since review.dispose runs in this session.

**Cut.** "`--entry osgk-plan-review`, using the plan's confirmed execution authority as the approval source" and "a `returned` result ends this session like a launch report" (the kit's escalation handoff; the blocked route is in-session, G8); "the project's `launch-approval` setting is `always-ask`" (the command's install-time setting, frame assumption A1).

#### G42 · `command:openspec-apply-instructions` (adds nothing)

**Already stated** by `framework.md`'s item (C3, owner decision T4): `openspec instructions apply --json` run by `change.execute`'s action command, pasting `plan.progress`, the schema-reported artifact paths and the action context preserved; status is OpenSpec's (R18a, R33a, R78a; R78a's "every nested checkbox" is H-F1's, on the fact, G38).

#### G43 · `command:openspec-preflight` (adds nothing)

**Already stated**: the ordinary existing-change preflight run by the action command before the first write (R33c; the frame's G34 places it at `change.write`'s command, and `change.execute`'s command runs the same helper, as the kit's Execute ran Operations' diagnostics before its first mutation).

#### G44 · `command:openspec-archive-rehearsal` (adds nothing)

**Already stated** by `framework.md`'s item and A1c's rows: the practice archive with `--run-integration-check` at change.complete (R248; change row 437, KM-11).

#### G45 · `command:integration-check` (adds nothing; redeclared in `catalogue-additions.md`)

**Already stated** by the declaration: the helper, its result record (status, checked tree id, declaration digest, command, exit code, duration, sanitized output tail), `pass` only on exit 0 within the timeout, a non-zero exit, timeout, start failure or dirty checkout `fail`, the "none declared" line (R242, R246, R258). Run by the tasks done route's command on the staged delivery (G7; change row 439a).

#### G46 · `command:integrate` (adds nothing)

**Already stated** by `framework.md`'s item (frame row 489): the published comparison base verified to contain the qualified branch base before a remote view is presented as bounded; a verified sufficient base current under every policy; only an insufficient or unknown relationship reported as unable to establish that the diff belongs to the change (R72b, R160a, R161).

#### G47 · `command:model-roles` (adds: held item H-K12)

**Already stated** by `framework.md`'s item: a role's pair resolved from the kit's role configuration and the project overlay; an owner-named pair overriding the role (R295's "unless the plan or owner names a pair").

**Surviving statement (H-K12, the `live-check` role).** The `live-check` role serves a live behaviour check's agent, its pair resolved like any role's from the kit's role configuration and the project overlay unless the plan or the owner names a pair. The shipped-model choice and the duty to record the alias used and that its underlying build is unknown are the rule's (G22, Verdicts) and the entry's (G48, H-I3). (R1, AF-4: pass 3 had claimed `framework.md`'s item declares the role and the alias record; it does neither, and the rule's citation dangled.)

**Rows (held).** H-K12: R295.

#### G48 · `information:change-ledger` (adds: held items H-I1, H-I2, H-I3; drafted whole in pass 4a from `drafts/review.md`'s text)

**Already stated** by `drafts/review.md`'s item (the adopted item plus the review's additions): the evidence entries record actual checks and observations per task proof with command or observation, result, path or commit and limitation, one honest terminal result per proof, a claim's evidence supported, contradicted, inconclusive or superseded, a permitted correction recorded in the affected entry with the failed run preserved, and the verification of a task's result as the Verification section of its evidence entry in the same run and commit (R88c, R110b, R112, R175b, R382a; the result vocabulary of item 14's shared-rule part); the entry concise (results, decision reasons, blocked conditions, replaced methods and limitations, not every attempt), bulky verbatim material as sanitized support files beside the entry, each cited with what it shows, never pasted inline (R88a, R88b, R175a; the `change` item's support material paragraph); every number unchanged from its first durable record (R86a, R136a); a documentation task's focused proof and its justified not-applicable results (R139c).

**Surviving statement (H-I1, the `task` property).** Each evidence entry carries the number of the task it proves as its `task` property, the number from the tasks entry, unchanged from the plan through evidence, review, acceptance and archive (HANDOFF §c item 8); the entry's Verification section carries `verify-units`' result for that task.

**Surviving statement (H-I2, the blocker entry's content; placement per H-K3).** The blocker entry the blocked route writes (schema §6) names the blocked task's number and its exact unmet condition, the step that stopped, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation; one consolidated request when new authority is needed; its `safety` mark when a privacy, permission, safety or containment failure stopped the work. `review.dispose`'s disposition entry names the blocker in its `of` (item 7's execute pair). Which ledger declares the entry is H-K3's question for A4b and is not redecided here.

**Surviving statement (H-I3, the outcome and result values).** Each evidence entry drafted by a worker or the supervisor states its outcome, done, partly done or blocked; a live behaviour check's entry, one per run, states the prompt, the verdict (pass, fail, invalid (setup) or not reproduced), the decisive state and tool-call observations quoted briefly and the model alias used with its underlying build recorded as unknown (R295), with failed and invalid runs kept; an experiment's entry states the generation's terminal state (complete, invalid, failed-safety), the requested, selected and observed runtime settings and the per-claim report; the pre-integration check's entry is the helper's result record, or "pre-integration check: none declared", written by the tasks done route's command, its checked tree the staged delivery before the entry. These values are item 14's execute part, carried by the template `change-ledger/evidence.md` (pass 4a).

**Rows (held).** H-I1: R86a, R88c, R136a, R175b. H-I2: R70c, R77b, R174b, R184a. H-I3: R283, R284, R295 (the alias; and the route rows R90a, R186, R250a of G7 for the check's entry). The whole-item rows: R88a, R88b, R110b, R112, R139c, R175a, R382a.

**Cut.** "create or continue the change-local `evidence.md`" and "the approved result and scope, implementation checkpoint" (the record header and the entry's base commit, M4); "labelled Automated Evidence obligation" and "the proposal's Evidence and Acceptance Plan" (the task's proof, M4); "later completion, archive … events" (the completion entry, A1c).

#### G49 · `information:change` (adds: held item H-I4)

**Already stated** by `framework.md`'s item (the tasks entry's write rules): each task's proof names the planned check and its expected result, each owner done item is named by a task's proof or marked for the owner's observation with the required observation, expected result and timing (R381c); the task order checks a thin working path early through short build, check and fix loops with the cheapest useful checks, the slow or costly checks following (R298); an approved repository-wide verification cleanup is plan content, its tasks carried out as written, the retention judgment `verification.proportionate-tests` (R86e, R165, R166; "What execution chooses": the plan settles the evidence strategy).

**Surviving statement (H-I4, the cleanup's task order).** An approved repository-wide verification cleanup's tasks first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family with current source and accepted behaviour; each family's reconciliation is a task whose proof records the before-and-after result, the affected evidence and the limitations, applying the approved retention criteria and keeping risk-justified coverage; not every family need change. (R1, AF-3: pass 3 had claimed `framework.md`'s item states the order; it does not, and nothing in the drafts or the tasks template carried it.)

**Rows (held).** H-I4: R86e, R165, R166.

#### G50 · `information:idea` (adds nothing)

**Already stated**: the owner's acceptance items are the intent's done items (M4); R381a (the kit's Evidence and Acceptance Plan, dissolved).

#### G51 · `preamble:blocked-route` (adds nothing)

**Already stated** by `framework.md`'s topic: a target or authority contradiction found at entry is a blocked cause returned by the default route, never resolved by the action (R4c; as review R87c).

#### G52 · `preamble:record-header` (adds nothing)

**Already stated** by `framework.md`'s topic: the state declaration's fields are the record header's (the writing action, the target, the authority, the base commit, the branch) on every entry the action writes, and the footer is the command's (R53, R54, R55, R56, R57, R58, R59, R60, R61; M4).

**Cut.** "Approved scope: exact implementation, documentation, evidence and record paths" (the design's listed files and the envelope; `plan.artifacts`); "Current workflow / gate" (the action field).

## Part F. Groups the earlier distillations hold for the execute actions (adjustment 1)

Each held group of the planning, frame, change and review distillations is cited (its reading is already in a group above and the draft carries it) or absorbed (a sentence of the surviving statement comes from it). Rows are the other ledger's; the 24 held rows the change and frame ledgers keep as `step:*` placeholders (change rows 225 to 235, 237 to 248; frame row 475b) are labelled in pass 4b with an `A1b:` Note.

- **planning G30** (row 558b, `action:change.execute/notes`): **absorbed** into G1 (purpose): execution prepares no acceptance and never requests, infers or records the owner's acceptance (the done items are the intent's and the ask is change.complete's).
- **frame G3, purpose** (row 1137): **cited** by G1: implement the tasks of the approved plan, supervising the loop.
- **frame G3, `route:blocked`** (rows 1196, 1197, 1198, 1206, 1234, 1235, 1238, 1239, 2011b): **absorbed** into G8 and G3: an unclear or ambiguous task, an error or blocker bounded recovery does not resolve, a design issue the implementation reveals, or work beyond the specs and tasks is a blocked cause, surfaced with the finding and never guessed at, absorbed, narrowed, deferred or simplified away; to review.dispose, which routes it as far back as it reaches, never to the owner directly.
- **frame G3, `route:tasks-done`** (rows 1171, 1192, 1205): **absorbed** into G7: every tracked task ticked and verified; the route commits the ticked tasks entry and the evidence once every unit's Verification is pass or corrected; the independent review is review.delivery's and the archive change.complete's.
- **frame G3, `step:*`** (row 475b): **absorbed** into G2: after the branch takes a default update, requalify only the affected meaning, scope, proof and authority; no conflict resolution or publication beyond the grant (the latter `integrate`'s). Labelled `are-the-tasks-done` in pass 4b.
- **frame G3, `step:are-the-tasks-done`** (rows 743a, 1240, 2011a): **absorbed** into G11 and G2: a task is done only when its specified behaviour is fully implemented and verified, never partial or deferred, and work the plan requires stays unfinished delivery work until done (G11, the worker's judgment; G6 ticks only then); for a documentation task the delivered relationships re-read and the focused factual, structural, link, generation and behaviour checks recorded in the evidence entry (G2).
- **frame G3, `step:plan-executable`** (rows 435b, 1168, 1199): **absorbed** into G3: a privacy, permission, safety or containment failure stops at once; a CLI blocked state and an error or blocker bounded recovery does not clear mean the plan cannot be executed as written, the blocked route to review.dispose, whose owner escalation it is.
- **frame G3, `step:next-tasks`** (rows 1187, 1194, 1232): **absorbed** into G4: for each pending task decide do or delegate; continue to the next task until all are done or the action is blocked.
- **frame G4, `route:return`** (row 1203): **absorbed** into G12: the drafts are the evidence entries for the tasks done in this session.
- **frame G4, `step:is-each-task-done`** (rows 1176, 1189, 1233): **absorbed** into G10: read the plan the tasks come from, passed on the delegate step, before starting; carry out each task exactly as the plan writes it.
- **change G10, `step:*`, the experiment run** (rows 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235): **cited** by G19 and G20 through the execute ledger's copies R339–R349 (the frozen setup, identities, assignments, one state per generation, the three terminal states, only complete admitting the comparison) and R344–R348 (the three runtime facts): the judgment is the rules', already stated in `framework.md`; running the generation is the worker's `do-task` (G10) and the entry's values are H-I3 (G48). Labelled `execute.worker/step:do-task` in pass 4b.
- **change G10, `step:*`, diagnostics and the per-claim report** (rows 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248): **cited** by G34 (237, 238, 248 through R351, R352, R362: `records.privacy`), G20 and H-R2 (239–246 through R353–R360: the per-claim report, the held addition to `evidence.validate-relative-to-claim`) and G19 (247 through R361: the preserved derivation). Labelled `execute.worker/step:is-each-task-done` in pass 4b (the entry the worker drafts).
- **change G10, `step:are-the-tasks-done`** (row 340a): **absorbed** into G2: execution applies the drafted documents and records the checks in the evidence entry (as frame 743a).
- **change, `out-of-scope:execute set`** (rows 191b, 192): **cited** by G21 and G25 through the execute ledger's copies R268b and R269a: each claim gets a live check unless a mechanical check faithfully proves it or the owner waives it (`evidence.least-elaborate-method`, "Agent behaviour claims"); a meaning-neutral rewording records "no behaviour change expected", not applicable with why (`verification.observable-completion`). The execute set now holds the live check's method (G22). The change rows stay `out-of-scope:execute set`, named here.
- **change KM-11, `route:tasks-done`** (row 439a): **absorbed** into G7: the route's command runs the declared check on the staged delivery before the commit and records the result as an evidence entry, the recorded tree the staged delivery before that entry.
- **review G34, `route:tasks-done`** (rows 93a, 295a, 300a, 586): **absorbed** into G7: the first completed delivery and every later completed correction hand automatically to review.delivery; the frozen result under the execution approval is sufficient entry authority, no owner invocation.

## Awaiting the owner

Superseded: the owner stop and the **Owner answers** in `for-owner.md` (Q1–Q4, then A3 and OA1 in Change Review round 1) replace this pass-3 section.

Nothing. `for-owner.md` raises no conflict; its question Q1 (the task progress lines as step text) and assumptions A1–A3 are drafted as recommended, so a yes changes nothing.

## Departures recorded in this pass

- **D1.** The card's "delegate → execute.worker, Kind: next" route becomes the delegate step `delegate-tasks`, and the same-context option gets the act step `do-here` (schema §3, invariant 7; as idea.research). G5.
- **D2.** `verify-units` produces the Verification section of the task's evidence entry, not a `change-ledger › review` entry; the action has no review entry (owner, A3 answer 6). G6.
- **D3.** No `re-entry` step: the revised plan is read at `are-the-tasks-done` from the revised tasks entry (schema §6b; the card's Notes left the step open). G2.
- **D4.** The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, not a step; pending A1c, as review D5. G2, G4, G7.
- **D5.** `execute.worker` gains the act step `do-task` before its judge step, so the worker changes the working tree in a step of its own (schema §3: an act step changes the working tree); the start line sits on it. G10.
- **D6.** The kit's task progress lines are step text (`do-task`, `verify-units`) and route information (the blocked route), not a sentence of `owner.clear-communication` (for-owner Q1; accepted by the owner on 2026-11-09, R2). G6, G8, G10.
- **D7.** The live behaviour check's method is a new rule, `evidence.live-behaviour-check` (for-owner A1). G22.
- **D9 (pass 4b).** `change.execute`'s review entry is conditional: written only when `verify-units` leaves a line open; a pass or corrected result is the evidence entry's Verification section (schema invariant 14 against A3 answer 6). G6, R439. Accepted by the owner on 2026-11-09 (for-owner Q2, R2).
- **D11 (R2, owner 2026-11-09, Q3).** A stopped worker session is inspected, treated as a blocked return and delegated once more after a temporary cause; the general rule is a held addition to `recovery.bounded` (H-R4; owner, 2026-11-09, Change Review count 2 round 1, OF1: it covers isolated reviewers too and is part of recovery). G5, R436.
- **D12 (R2, owner 2026-11-09, Q4; corrected in Change Review round 1, CR1).** A unit stopped by a plan revision: only its own uncommitted edits are discarded (`execution-stop`, held as H-K13; the delivered work, the ticks and the evidence entries stay for the transition commit), its drafted entry is kept, superseded where its task changed or went, and never verified, and drafted work that survived the stop is verified only against an unchanged task. G2, R64d, R151.
- **D8 (tooling).** The draft states the blocked route explicitly, repeating the preamble's default so its Information can carry the blocker's content and the drafts render clean (as review D9, tooling T4); A4b drops the repetition at adoption. G8.

## Counts

Rows grouped: 437 with an action, rule, fact, information, command, profile or preamble destination (433 after pass 2b, plus the three decision rows R436–R438 appended in pass 3 and R439 appended in pass 4b), plus 8 `routing-layer:` rows in G17 (Part C). Groups: G1–G52. Held items for A4b: H-R1 (`owner.authority`), H-R2 (`evidence.validate-relative-to-claim`), H-R3 (`verification.observable-completion`); H-I1, H-I2, H-I3 (`change-ledger`); the drafted templates are listed in `drafts/execute.mapping.md`. Part F cites or absorbs 59 held rows: planning 1, frame 27, change 27 (23 `step:*`, 340a, 191b, 192, 439a), review 4.
