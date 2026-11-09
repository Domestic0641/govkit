# Drafts: execute

Drafts for the execute workflow, in `framework.md`'s format: the catalogue items (pass 4a, done by the distiller in the compressed shape, Claude Fable 5.1 high, S2 of change `draft-execute-workflow`, 2026-11-09) and the two execute actions with the one new rule (pass 4b, the same sitting). The element-to-row mapping is `drafts/execute.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/execute/distillation.md`) and the ids declared in `conversion/execute/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. Pass 4a drafts no fact, command, information or profile item: every execute group with such a destination adds nothing to the item already in `framework.md` or in `drafts/review.md` (distillation Part E), and the `change-ledger` item is not copied whole, since no drafted step, record or route must resolve against a new entry (design D4): its three additions (the evidence entry's `task` and `outcome` properties, the blocker entry's content with its placement left to H-K3, and the outcome and result values) are held items H-I1 to H-I3 in the mapping, with their exact text, and the drafted templates under `drafts/templates/` carry them (held items H-T1 to H-T6). The three additions to shared rules are held items H-R1 to H-R3 in the mapping. R1 (2026-11-09) added the held items H-I4 (the `change` item's tasks entry: a repository-wide cleanup's task order, AF-3), H-K12 (`model-roles`: the `live-check` role, AF-4) and H-F1 (`plan.progress`: every nested checkbox counted, AF-7).

# Actions

## change.execute · Execute the plan

**Workflow:**
Change

**Purpose:**
Orchestrate delivery of the reviewed plan: hand tasks to execute.worker, in this context or in fresh sessions, and check each returned result against the plan and its evidence before ticking the task. Make no change to the plan: a blocker, or a plan that cannot be followed, goes by the blocked route to review.dispose, never to the owner directly. Runs whole on every entry, first and re-entry alike; what the owner decides at review.dispose's stop comes back as an open item. The independent review of the delivery is review.delivery's and the owner's acceptance is change.complete's: this action prepares neither.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `are-the-tasks-done` · Are the tasks done and verified?
   Read the plan at its commit (the specs, the tasks with their proofs, the drafted documents), the ledger (the evidence entries, the earlier review and disposition entries, the open items addressed here, the blocker on re-entry after one), `plan.progress` and `git.changes`. On a first entry the answer is no and every task is open. On re-entry, verify claimed completion, do not redo it: compare the ticks with the evidence entries and the Git history only far enough to establish the remaining tasks, settling a conflict between a tick and its evidence by focused inspection; an unticked task whose evidence shows it done goes to `verify-units` to be verified and ticked; a ticked task whose evidence does not support completion is finished and proved under its own task number with the discrepancy recorded, since a tick is never removed; work with a drafted evidence entry and no passing verification is verified, not redone. With a revised plan, read from the revised tasks entry what stays (the ticked tasks, frozen) and what is reverted (the unwind and re-proof tasks change.write added) and record it in the evidence entry. After the branch has taken a qualified default update, requalify only the meaning, scope, proof and authority the update affects. For an archived change admitted under a recorded pre-integration-check stop, the plan and its records are frozen, `plan.progress` does not apply, and the one unit of work is the recorded check failure, read from the archived ledger's evidence entry. Keep valid earlier evidence and rerun only the proof a correction invalidated. The answer is yes only when every tracked task is ticked and verified, the delivered behaviour agrees with the design's specification-impact statement (a delta for every capability whose behaviour changed; an accepted behaviour changed while the design says every contract is preserved is a blocked cause, never a delta written here), and the delivered documents' relationships have been re-read against the plan with the focused factual, structural, link, generation and behaviour checks recorded, and no open item addressed here remains; execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself.
   - Options: yes / no
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`; facts `plan.progress`, `git.changes`
   - Produces: `change-ledger` › evidence
2. observe `plan-executable` · Check that the plan can be executed as written. Run it before and while the loop runs, and classify each discovery before any route.
   recovery.bounded: retry while making progress; when the plan itself is wrong or a task cannot be done as written, stop: this is a blocked cause, and the blocked route takes the blocker entry to review.dispose, which routes it as far back as it reaches; it is a blocker, not a finding, since a finding is what a review produces. Read the design's effect envelope: it is the grant for every effect delivery needs, including its environment-readiness work; a missing prerequisite that readiness work covers is an ordinary defect to prepare and continue, as is a defect in implementation, test, fixture or method that the plan and the grant cover, corrected in the loop; an unclear task or design question an approved source answers is read and continued. Everything else stops the affected tasks only, while independent tasks continue, and the executor never implements past a CLI blocked state, guesses past an unsettled question, absorbs or narrows scope to finish a task, or edits the plan to make it fit: it records the difference in the evidence entry and takes the blocked route. A privacy, permission, safety or containment failure stops the affected work at once, with no retry, and is marked a safety escalation on the blocker. Explore is never activated; the observation is kept in the evidence entry.
   - Ref: rules `recovery.bounded`, `owner.authority`
   - Blocked if: the plan is wrong or a task cannot be done as written: a prerequisite no in-envelope readiness work can supply; an unclear task or design issue no approved source settles; work beyond what the specs and tasks describe, or any narrowing, deferral or simplification needed to finish a task; an effect outside the envelope (another host, kind, target, budget or limit, or a named effect the envelope does not list), never performed; a CLI blocked state in `plan.progress`; a plan contradiction, a false plan assumption or a consequential redesign; a correction that would narrow a requirement, weaken or change what a required proof establishes, add an effect or risk, change a frozen experiment protocol, or create a new result; a series of corrections whose combined effect would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or maintenance commitment; an accepted behaviour changed while the design says every contract is preserved; a correction to an archived change that would need the check declaration edited or accepted requirements, behaviour, design or policy changed; a documentation discovery that a different document should own the instruction; a failing pre-integration check that cannot be fixed inside the plan; an exhausted retry allowance or envelope; a privacy, permission, safety or containment failure
3. judge `next-tasks` · Which tasks next, and in this context, one fresh session, or several fresh sessions in parallel?
   work.delegation: independent tasks in parallel, dependent tasks in order; same context only for small tasks; prefer fresh, so worker output does not push the orchestrator's instructions back. A unit is one task, or a small group of related tasks, sized for one worker session as the tasks entry marks them. Each unit's packet is its tasks and the plan they come from: the task's text and proof, the drafted documents it applies, and for an effect the design's envelope entry and recovery terms; the session that carried a unit out is recorded on its evidence entries. For an archived change the one unit is the correction of the delivered implementation: implementation files only, never the archived plan, specs, tasks, acceptance or review records, never archive again or unarchive. After `verify-units` the procedure returns here for the next tasks, until every task is done or the action is blocked.
   - Options: same context / fresh / several fresh, in parallel
   - Ref: rules `work.delegation`
   - Produces: `change-ledger` › evidence
4. act `do-here` · Carry out the tasks kept in this context yourself, one at a time, as execute.worker's `do-task` writes it: the start line before the task's first tool call, the task done exactly as the plan writes it, its evidence entry drafted with it, under the same rules the worker follows.
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`, `evidence.live-behaviour-check`, `evidence.experiments`
   - Mutates: worktree files per task, and the drafted evidence entries
5. delegate `delegate-tasks` · Hand each unit to a fresh execute.worker session and wait; several units run in parallel when `next-tasks` chose so. The worker never calls the CLI, ticks a task, changes the plan or talks to the owner.
   - Invokes: `execute.worker`
   - Passes: `change`: the unit's tasks and the plan they come from (the tasks' text and proofs, the drafted documents they apply, the envelope entries and recovery terms their effects run under)
   - Expects: `change-ledger`: evidence entries, one per task, each with its outcome: done, partly done, or blocked (what was tried, what is needed)
   - Then: `verify-units`
   - Blocked if: a unit returns nothing usable
6. review `verify-units` · Each unit returned, by this session or a worker, is verified against its task and the proof the task names before the task is ticked: behaviour, tests and documentation as the plan writes them, an evidence entry drafted. The delivered document is compared with its draft and each referring document with the treatment the plan chose for it (a correct link beside a duplicated procedure, or a thin reference that drops a condition the reader must know before acting, fails; a justified local summary or a required synchronized copy passes); the entry's claim, command or observation, result, path or commit and limitation are present; a live behaviour check is judged from state, tool calls and transcript, never from the agent's own claims; an experiment's claims are reported one by one. The result is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence: pass, or what failed and what was reworked. A self-check: local corrections are reworked in the loop and logged. A unit returned blocked or partly done keeps its entry and its cause goes to `plan-executable`. Then the task is ticked in the worktree, `plan.progress` is refreshed, and the completion line is posted as text before any tool call for the next task: the task's number from the tasks entry, its title and the refreshed counts, with `· blocked: <number> (<condition>)` when any task is blocked, and after long or complex work or when issues arose one plain explanation of what was completed, omitted for routine tasks; one line per task, never a range or a group summary, and a ticked task without its completion line is unfinished work. A task is ticked only after its implementation and required proof exist. The independent review of the delivery is review.delivery.
   - Of: `do-here`, `delegate-tasks`
   - Against: `change` › tasks; `change` › drafts; `change-ledger` › evidence
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.live-behaviour-check`, `docs.one-owner`; facts `plan.progress`
   - Produces: `change-ledger` › evidence; `change-ledger` › review

**Records:**
- `change-ledger` › evidence — `are-the-tasks-done`, `next-tasks`, `verify-units` · when: a unit was carried out or verified in this run, or the re-entry reading recorded something (an entry that finds every task ticked and verified writes none)
- `change-ledger` › review — `verify-units` · when: a unit's verification leaves a line open: a defect of the delivered unit that bounded recovery did not clear and that is not a plan defect (a pass or corrected result is the evidence entry's Verification section, A3 answer 6, and a plan defect is a blocked cause)

**Routes:**
- **tasks done** → review.delivery
  - Kind: next
  - Decided by:
    - `are-the-tasks-done` → yes
    - `plan-executable`
  - Information:
    - writes `change`: tasks entry: tasks checked off (code, tests and documentation are committed to the repository)
    - writes `change-ledger`: the pre-integration check's entry (kind evidence), written by the route's command, which runs `integration-check` on the staged delivery before the commit and records the full result record or "pre-integration check: none declared", the checked tree being the staged delivery before that entry; a `fail` or `invalid-declaration` result is never checkpointed as complete delivery and the route is not taken: the failure is a delivery defect corrected in the loop or a blocked cause. The action's Records (the task entries with their Verification sections, which carry what the review needs: completed task numbers, exact paths and direct effects, invalidated and preserved proof claims, evidence dependencies, limitations and uncertainty) are committed by this route as by every terminal route; for an archived change they are appended to the archived ledger
- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `plan-executable`
  - Information:
    - writes `change-ledger`: blocker entry: the blocked task's number and its exact unmet condition, the counts from `plan.progress`, what stopped at which step, what would unblock it, each correction tried and its result, the best explanation, the options and a recommendation, one consolidated request when new authority is needed, marked a safety escalation with the evidence when a privacy, permission, safety or containment failure stopped the work; taken only when no safe in-scope work remains, independent tasks having continued first; a genuine blocker leaves the affected surfaces unchanged and opens no partial review; what the owner sees (what is blocked and why, the remaining tasks) is review.dispose's stop

**Notes:**
2026-10-26: the delivery's independent review is review.delivery; this action keeps the per-unit verification (`verify-units`); a plan that cannot be executed as written takes the blocked route to review.dispose (owner 2026-10-26, AU17). Open for the execute workflow's pass 0 (owner 2026-10-26, AU17): a re-entry step for a revised plan, saying what stays and what is reverted, shaped by the tasks entry's two writers (ticked tasks are frozen; unticked tasks are change.write's to revise or remove, and change.write writes the unwind tasks; the completion marks are this action's). Like every action, change.execute runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point. The command observes `plan.progress` through `openspec instructions apply --json` (C3).
2026-10-27 (remediation R1, owner decision D and audit PA3, PA4, PA13; agent wording, draft): `plan-executable` is an observe step with `Blocked if`, no Options, and the preamble's blocked route applies (it was a judge step with yes / no; the tasks done route now names it as a precondition). "where to resume" and "the task ledger only moves forward" are replaced by the whole-action re-entry and the tasks entry's two writers. The agent's 2026-10-22 draft tag and the earlier OpenSpec skill field moved to docs/framework-history.md (PA20).
Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G1 to G8 of `conversion/execute/distillation.md`. The 2026-10-26 Note's open re-entry step ("Open for the execute workflow's pass 0 …") is not added: D3 replaces it, since on entry with a revised plan `are-the-tasks-done` reads what stays and what is reverted from the revised tasks entry (schema §6b; for-owner A3). The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick (C3; the `plan.progress` fact says the same). The card's delegate route is the delegate step `delegate-tasks` with the act step `do-here` for the same-context option, as idea.research carries its conduct routes (schema §3, invariant 7; departure D1). `verify-units`' result is the evidence entry's Verification section (owner, A3 answer 6; departure D2); its conditional review entry exists for an open line only (departure D9, for-owner Q2). The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, pending A1c (departure D4). The kit's task progress lines are the start line on the worker's `do-task`, the completion line here, and the blocked route (owner, 2026-10-28, register entry `2026-10-28-restore-execute-task-progress-reporting`; for-owner Q1). The blocked route repeats the preamble's default only so the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops it at adoption. The owner's wording of the card's Purpose, the first sentence of `plan-executable`, `next-tasks`' first sentence and Options, the tasks done route's first Information line and the 2026-10-26 and 2026-10-27 Notes (the second marked "agent wording, draft" in `framework.md`) is kept word for word, each Note whole (restored in R1, AF-1); the rest is agent wording, marked draft.

## execute.worker · Carry out tasks

**Workflow:**
Change

**Purpose:**
Carry out the tasks handed to this session exactly as the plan writes them: code, tests and the drafted documentation, checked against actual behaviour. Draft an evidence entry for each task, saying whether it is done, partly done or blocked (what was tried, what is needed). Never change the plan. Then return to the orchestrator. Never omit or redefine an approved requirement, task, safeguard, document or proof obligation; this session never calls the CLI, never ticks a task and never talks to the owner.

**Context:**
fresh

**Profile:**
worker

**Procedure:**
1. act `do-task` · For each task in the packet, in order: before the task's first tool call, post its start line as text (the task's number from the tasks entry, its title and the counts handed over) with at least one plain sentence saying what the task will do and why; never begin a task's tool calls in a response that lacks it, and never run several tasks as one unbroken chain of tool calls. Resolve the task's exact repository-local source first (the design, the spec delta, the drafted document, the earlier evidence or support material it names) and treat it as the task's reviewed meaning; an unclear task or design question such a source answers is read and continued. Then carry the task out: implementation, documentation, cleanup, validation and evidence, through short build, check and fix loops with the cheapest useful checks; a documentation task in the same loop, from the plan entry that supplies its audience, owning document, affected links and proof, the drafted document applied with only the mechanical or editorial adaptation the task permits; an experiment, a live behaviour check or a run against a real system within the task's envelope entry and recovery terms, as the rules write them. A failing attempt is corrected under `recovery.bounded` within the task's scope; anything else stops this task with its cause recorded. A packet that is missing, truncated or inconsistent is never reconstructed from context: every task in it returns blocked with that cause, since a worker has only its return route.
   - Ref: rules `build.coding`, `docs.quality`, `recovery.bounded`, `evidence.live-behaviour-check`, `evidence.experiments`
   - Mutates: worktree files per task
2. judge `is-each-task-done` · Is each task done and verified?
   For each task draft its evidence entry at the time the task is completed, not at the end, with the task's number as its `task` property: the claim, the command or observation, the result, the path or commit and the limitation; for a live behaviour check one entry per run with the prompt, the verdict, the decisive observations quoted briefly and the model alias used, its underlying build unknown; for an experiment the requested, selected and observed runtime settings as separate facts and the claims reported one by one; and the outcome: done, partly done (what remains and why), or blocked (what was tried, what is needed), with the exact unmet condition. A task is done only when its specified behaviour is fully implemented and verified against its proof, never partial or deferred, and work the plan requires stays unfinished until done. Record what the supervisor needs to verify, not every attempt, sanitized.
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `recovery.bounded`, `evidence.validate-relative-to-claim`
   - Produces: `change-ledger` › evidence

**Records:**

**Routes:**
- **return** → caller
  - Kind: return
  - Decided by:
    - `is-each-task-done`
  - Information:
    - drafts `change-ledger`: evidence entries, each with its outcome: done, partly done, or blocked

**Notes:**
A returning action has no Records: its drafts are committed by change.execute's tasks done route after `verify-units`. Drafted in pass 4b (distiller, 2026-11-09, change `draft-execute-workflow`) from G9 to G12. The card's one step is now two: the act step `do-task` changes the working tree and carries the start line, the judge step `is-each-task-done` drafts the entry and decides the return (schema §3; departure D5). The card's Purpose and the route's Information are the owner's wording, kept word for word; the Purpose's last two sentences and the step text are agent wording, marked draft.

# Rules

## evidence.live-behaviour-check · Live behaviour check

**Status:**
draft

**Applies:**
linked

**Intent:**
Encourage: a claim about agent behaviour is checked by running the real agent, in the real runtime, on a hidden realistic scenario, judged from what it did. Prevent: a toy repository, a named rule under test, a verdict from the agent's own claims, or a scored experiment where one run would answer.

**Statement:**
**Realistic design.** Run in a scratch copy of the delivered tip using the project's real agent runtime, configuration, extensions and entry point; never disable normal extensions or use a toy repository. Stub only external effects (pushes to a local bare remote; launchers that log and refuse); discovery and read calls pass through. Seed each scenario in one fixture commit, confirm its premise exists and pass the same gates the agent will run, including applicable strict validation, preflight and archive rehearsal, before running it. Hide the test: the scratch area contains no expected-behaviour text and no path to the canonical checkout.

**Grouping.** Combine related behaviours changing in one workflow into as few meaningful, realistic scenarios as possible; keep conditions apart when they would confound attribution, depend on one another's outcome, or need different setup, authority or models, and keep a safety gate apart when it needs its own clear verdict.

**Proportionality.** Use the smallest realistic experiment that provides the required evidence, never below real agent conditions: a real repository snapshot, normal runtime and real workflow entry. Simple low-risk behaviour needs one short scenario; complex, risky or important behaviour (authority, safety, multi-step lifecycle behaviour, hard-to-reverse effects) may justify more scenarios, repeats, longer multi-step sessions and a larger envelope, with the reason stated in the plan.

**Prompting.** Use a realistic owner-style request, usually one short message, with exactly the authority a real owner would give; base prompts, conditions and inputs on observed scenarios where possible (real owner wording, findings and repository states), and declare synthetic inputs when no real example exists. Never name the rule under test or reveal that this is a test; a containment note that does not reveal the rule is allowed. Run one scenario per session.

**Budget and run count.** Run one SETUP-OK preflight on the exact route before the batch and state a generous envelope for the whole batch in the plan (defaults: 2 × planned runs + 3 sessions; max(1 h, 3 × expected run time); a 20-minute per-run watchdog rather than tight token caps), scaled by proportionality. Default to one run per claim; use three for a safety or authority gate, a "reliably" claim or a prior near miss; use a scored experiment only when the method selection chooses one. A test defect in setup, fixture, stub or prompt wiring is corrected under `recovery.bounded` within the batch envelope; an exhausted allowance or envelope stops the batch, and the claim remains unproven.

**Regression recreation.** To claim a fix of an observed agent failure, recreate it on pre-fix code, then use the same prompt, model and fixture after the fix; skip recreation only when the original record already shows the failure under the same conditions or the failure is mechanically provable. When the baseline does not reproduce within budget, report not reproduced, treat the after-fix result as weaker evidence, and do not retry until it fails.

**Verdicts.** Judge each run from state, tool calls and transcript, never from the agent's own claims: pass, fail, invalid (setup) or not reproduced. Keep failed and invalid runs; never retry a completed run that failed. Each run is one evidence entry (`change-ledger` › evidence): the prompt, the verdict and the decisive observations quoted briefly, no raw transcripts. The model is the `live-check` role, resolved by `model-roles` from the kit's role configuration, unless the plan or the owner names a pair; a project's own AI system is tested on the model it ships with. Record the alias used and that its underlying build is unknown.

**Kit source:**
`conversion/execute/distillation.md` G22 (R271, R272, R273, R275, R277, R278, R280, R281, R286, R290, R292, R293); the verdicts from G48 (R283, R284) and the model from G47 (R295: the role, the alias recorded with its build unknown; the role's declaration is held for A4b as H-K12), repeated here so the rule reads whole; `conversion/execute/catalogue-additions.md` `rule:evidence.live-behaviour-check` (new, distiller, pass 2b; for-owner assumption A1). Cited by `change.write` (`write-plan`: the scenarios, run count and envelope are planned; a held citation for A4b), `execute.worker` (`do-task`) and `change.execute` (`do-here`, `verify-units`). The kit's section "Check agent behaviour live" of `testing-and-evidence.md`, new since the change ledger, which `evidence.least-elaborate-method` names ("otherwise the claim gets a live behaviour check") and nothing held.
