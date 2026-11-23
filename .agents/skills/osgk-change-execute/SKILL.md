---
name: osgk-change-execute
description: Implement or resume one stable Plan-Reviewed OpenSpec change through complete delivery, evidence, checkpoint, and delivery handoff to the planner's Change Review.
---

# Execute a change

## Governed-frame input

Use the current confirmed target and authority under the shared
[governance rules](../../../.openspec-kit/standards/governed-routing.md).
Require `target.kind = change` and the exact existing change identity.
Routing to this skill does not admit it. This skill owns its exact prerequisites,
permitted effects, scope, records, checkpoint, and handoff. Reuse settled
meaning; return a concrete target or authority contradiction for Governance
reconsideration. Do not rewrite the frame merely to reflect this skill's phase
or repeat confirmation solely for a same-turn handoff.

Apply the Governance instructions supplied for each new owner message, including answers to this workflow’s own questions. When the current frame remains qualified and applicable, do not retrieve or resubmit unchanged confirmation.

This skill owns how approval, rejection or clarification affects its pending workflow decision. Apply current stops and limits immediately. No stored mode or frame supplies admission.
A remote-only External Advisory actor follows its exact handoff and the
external-advisory standard; it does not use this local runtime.

## Report every task

This rule applies throughout delivery, on every model. For each `tasks.md`
task, post two lines of under 100 characters each as visible text. Longer
notes are turned into hidden progress updates, so keep each line short.

- **Start line**: write it in the same response as the task's first tool
  call, before that call: `▶ <label> <short title> (N/M): <a few words on what
  and why>`. `<label>` is the `tasks.md` number (such as `2.3`), not the CLI's
  `id`. Never begin a task's tool calls in a response that lacks its start
  line.
- **Completion line**: after the tool call that ticks the task's checkbox and
  refreshes `openspec instructions apply --change <name> --json` returns, write
  `✓ <label> (N/M): <result, a few words>` in your next response, before any
  tool call for the next task. That response may also carry the next task's
  start line.

Counts N/M come from the `progress` field of the latest Apply instructions.
Add `· blocked: <label> (<condition>)` when any task is blocked. For example:

```text
▶ 2.3 Add export flag (7/15): adds --export for task 2.4
...
✓ 2.3 (8/15): flag added, tests pass
```

Do not run several tasks as one unbroken chain of tool calls; every task
boundary needs visible text.

A ticked checkbox without its completion line is unfinished work. Post one
line per task; never combine tasks into a range or a group summary. Step 6
holds the pause, control-return and narration details.

## Eligibility and inputs

- Use for one complete stable Plan-Reviewed plan under exact execution
  authority: an owner invocation, or the plan's confirmed execution authority
  carried by Plan Review's automatic launch. Route plan-changing corrections to Update, incomplete planning
  to Initiate, strategy to Roadmap Develop, and completed delivery to Change Review.
- Use [Archived-correction mode](#archived-correction-mode) instead when the
  target is already archived and the recorded `pre-integration-check` stop is
  the reason for entry. That mode replaces the active-change diagnostics below.
- Run `openspec status --change <name> --json` and `openspec instructions apply
  --change <name> --json`; compose installed `openspec-apply-change`.

## Archived-correction mode

Governance admits an archived own-branch change to `osgk-change-execute`; the
admission decides nothing else, and this section owns eligibility. The active
change's plan, specifications, tasks, acceptance and review records are frozen,
so `openspec status`, `openspec instructions apply` and the Procedure's
active-plan steps do not apply. There is no task ledger here; report the
correction and its check in the conversation.

Before any effect, verify all of these, and refuse with the exact state without
changing anything when one is missing:

1. Every local marker is one archived
   `openspec/changes/archive/<date>-<name>/` destination on `change/<name>`, with
   no active copy and no dirty worktree carrying uncommitted archive results.
2. The tip is a committed recovery checkpoint that descends from the accepted
   checkpoint and is not an ancestor of the freshly qualified default tip.
3. The archived `evidence.md` records the `pre-integration-check` stop.

Then correct the delivered implementation only:

- Change implementation files only. Never edit the archived plan,
  specifications, tasks, acceptance or earlier review records, and never archive
  again or unarchive.
- Never edit `.osgk/integration-check.yaml`. If making the check pass would need
  that edit, stop, report the needed edit and change no file unless the owner
  has given exact approval for that edit.
- If making the check pass would change accepted requirements, behaviour, design
  or policy, stop and report that a new change is needed, and edit no file.
- Append the correction and a passing rerun of the failing part Complete's
  record names (or, when it names none, targeted tests and that limitation, as
  in Procedure step 2; when the named step is the whole declared command, only
  the failing tests its output names) to the archived `evidence.md` before the
  `execute:` checkpoint. Do not run the full declared check; Complete reruns it
  at its pre-integration step.
- Hand the frozen correction to Change Review's archived-correction review; that
  review and Change Complete's resumption decide the outcome.

## Required context

- Read root `AGENTS.md` and use the current confirmed target and authority.
  Consult the [governance rules](../../../.openspec-kit/standards/governed-routing.md) when either
  meaning is missing, stale, changed, conflicting, or untrusted, or when this
  skill's exact inputs expose a consequential contradiction. An automatic
  same-turn handoff reuses applicable meaning and still passes this skill's
  own gate.
- Run status and supported Apply instructions. Read the stable plan, captured
  origin and genuine prerequisites, records, delivery history, overlap, evidence dependencies, and project
  standards. Before the first execution mutation, run Operations' structured
  OpenSpec diagnostics for the selected change.
- Before implementing an approved task, resolve its exact repository-local
  proposal, design, specification, review record, draft, evidence, or support
  source under Planning's [settled-realization task rule](../../../.openspec-kit/standards/planning-and-exploration.md#preserve-settled-realization-in-delivery-tasks).
  Treat that source as reviewed task meaning; do not reduce it to checkbox
  wording or reopen settled consequential choices. If it is missing,
  inaccessible, materially contradictory, or requires consequential redesign,
  stop affected work and use Plan Review Stage 2 → Change Update → Plan Review.

## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

- The change-boundary standard's [correction test](../../../.openspec-kit/standards/change-boundaries.md#decide-whether-a-correction-stays-in-this-change):
  whether a proposed correction remains within the stable plan boundary.
- The architecture standard's [upstream composition](../../../.openspec-kit/standards/architecture-and-design.md#compose-upstream-behavior)
  and the [coding rules](../../../.openspec-kit/standards/coding.md#coding):
  structure, implementation quality, and smallest credible design.
- The testing standard's [risk selection](../../../.openspec-kit/standards/testing-and-evidence.md#choose-evidence-by-risk)
  and [evidence record](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion):
  checks and stable labels.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Execute's exploration ownership and durable-write boundaries; Execute
  does not initiate a new confirmation while acting under the accepted plan.
- **OpenSpec Explore:** Not owned here; Execute implements the accepted plan
  and returns plan-changing investigation to Review.
- **Research, evidence, and decisions:** Apply the complete
  [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  when execution performs
  planned research, local validation, prototypes, experiments, or other
  observations whose evidence meaning execution must preserve.
- The documentation standard's [planning rules](../../../.openspec-kit/standards/documentation.md#record-the-documentation-plan)
  and [same-context rewrite procedure](../osgk-same-context-rewrite/SKILL.md),
  plus the map's [project locations](../../../.openspec-kit/standards/documentation-map.md#project-owned-documentation):
  writing, placement, and execution-owned rewrite evidence.
- The [same-context rewrite](../osgk-same-context-rewrite/SKILL.md): actual
  materially revised durable targets are rewritten and reconciled before
  stabilization; possible meaning changes return to Update and Review.
- The review standard's [automatic entry](../../../.openspec-kit/standards/review-and-response.md#enter-the-owning-review)
  and [Preflight packet](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review):
  delivery scope and immediate Change Review continuation.
- The roadmap standard's [roadmap-impact taxonomy](../../../.openspec-kit/standards/roadmaps.md#decide-whether-a-review-response-changes-the-roadmap):
  roadmap relationship and effects.
- The operations standard's [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally),
  [governed lineage](../../../.openspec-kit/standards/operations-and-handoffs.md#keep-one-governed-git-lineage),
  [composition](../../../.openspec-kit/standards/operations-and-handoffs.md#compose-two-changes-without-moving-either-lineage),
  [publication and closure](../../../.openspec-kit/standards/operations-and-handoffs.md#publish-integrate-and-close-deliberately),
  [harness workspace adapters](../../../.openspec-kit/standards/harness-workspaces.md),
  [checkpoint](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run),
  and [handoff](../../../.openspec-kit/standards/operations-and-handoffs.md#hand-off-exact-state-between-agents-or-environments):
  records, working commit, finalization, and exact return.
- Installed `openspec-apply-change`: status, context discovery, task execution,
  and ledger mechanics.

## Authority gate and declaration

Before setup, implementation, generated effects, or validation, an out-of-place
Paseo-bound agent first applies Harness Workspaces' transfer-before-placement
rule. Do not create or adopt a generic Git worktree as a substitute. Use its
qualified provision-or-reuse route, return the complete owner-started handoff,
and stop. The destination then requires Operations' exact generic Git placement
plus Harness Workspaces' actual-session check. Native operation uses Operations
directly. A replacement launch follows [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch).

Pass only when plan/checkpoint are unchanged and stable, dependencies are
ready, exact execution authority exists, progress is trustworthy, and paths
and overlap are safe.

Before the first effect, read the plan's effect envelope. The owner approved
it when confirming the plan's protected meaning, or a later
protected-meaning correction; it is Execute's grant. Perform every effect
inside it, including its environment-readiness work and allowed retries,
without asking. Local delivery inside the approved paths needs no entry. An
effect outside the envelope (another host, kind, target, budget or limit, or
a named effect the envelope does not list) is not granted: do not perform
it, continue independent work, and escalate it under step 4. A plan without
an envelope grants local delivery only. A passed check, a confirmed frame or
plan prose outside the envelope is not a grant.

Before mutation emit the shared
[canonical declaration](../../../.openspec-kit/standards/workflow-rules.md#declare-the-complete-state-before-mutation)
with these exact values:

- **Working mode:** GOVERNED
- **Target:** `<confirmed kind / identity; GOVERNED only>`
- **Authorized workflow:** `<confirmed entry; GOVERNED only>`
- **Authority evidence:** `<frame provenance when GOVERNED; exact execution authority>`
- **Current workflow / gate:** osgk-change-execute / stable reviewed plan under execution
- **Approved scope:** `<exact implementation, documentation, evidence, and record paths>`
- **Branch:** `<actual qualified branch>`
- **Checkpoint / commit:** `<trusted reviewed-plan base and current status>`

Before this gate, use the shared lineage procedure to distinguish initial
creation, first publication, and resumption. Execute resumes the qualified
bound checkpoint and excludes unrelated active-checkout state; it never
recreates an established change from the default branch. Apply Codex, Pi, and
Paseo entry behavior only through that shared procedure.

## Procedure

1. For partial work, compare Apply progress, evidence, findings, delivery, and
   history only far enough to establish remaining tasks.
   Preserve related input during unfinished execution. Apply within-plan
   Direction only when qualified authority covers it. Send plan-changing
   input to Plan Review Stage 2 for assessment; an authorized correction then
   runs Change Update and returns to Plan Review before execution resumes.
2. Follow upstream Apply through every approved implementation, documentation,
   cleanup, validation, evidence, and ledger task. When Apply pauses, Execute
   supplies the guidance it waits for under this skill's rules. That guidance
   cannot override a stop in this skill. Classify each pause before returning
   control:

   - **Ordinary defect** in implementation, test, fixture or debugging method that the plan and grant cover: fix it, rerun the affected check, continue.
   - **Active change returned by Change Complete** because the pre-archive
     check failed (`fail` or `timed-out`): that recorded failure is a delivery defect inside the
     approved plan, not a new scope. Read it from the active `evidence.md`,
     correct it, rerun the failing part that record names (its failing tests
     or step), plus targeted tests for what the correction changed, record the
     new result and checkpoint. When the record names no failing part (`timed-out`,
     start failure, or a tail that identifies nothing), run targeted tests for
     the correction and record that limitation. When the failing step the record
     names is the whole declared command, rerun only the failing tests its output
     names, or take this targeted-tests path when it names none. Never run the
     full declared check; review of the new delivery then follows the
     stale-review rule. If the defect cannot be fixed inside the plan, report
     the blocker and route to Change Update instead of widening scope.
   - **Unclear task or design question that an approved proposal, design, spec, draft or review record answers:** read that source and continue.
   - **Planning text made inaccurate by an in-scope correction:** update it under the Correction boundary and continue.
   - **Stopping cause, for the affected tasks only:** a missing prerequisite
     that no in-envelope readiness work can supply; an unclear task or design
     issue that no approved source settles; work beyond what the spec and tasks
     describe, or any narrowing, deferral or exception to specified behaviour;
     a material plan contradiction; an effect outside the envelope; or an
     external blocker that step 4's recovery could not clear. A missing
     prerequisite that the envelope's readiness work covers is an ordinary
     defect: prepare it and continue. Record the exact unmet condition in
     `evidence.md`, continue tasks that do not depend on it, and escalate under
     step 4 when no safe work remains.

   Never implement past a CLI `blocked` state, guess past an unsettled question, absorb or narrow scope to finish a task, or mark partial work done.

   Apply the selected `manual`, `balanced`, or `always` cadence through
   Operations. Before representing a Paseo-style remote view or review as
   bounded, verify that the published comparison base contains the qualified
   branch base; a verified sufficient base is current under every policy.
3. For each material implementation addition, apply Change Boundaries' plan-
   relative BASELINE -> CHALLENGE -> RECONCILE procedure. Compare it with the
   smallest credible implementation that completely satisfies the stable
   reviewed plan. Remove unnecessary implementation complexity, generality,
   redundancy, and unrelated work. Do not add state or coordination when the
   existing implementation boundary already satisfies the plan. When the plan
   requires such a mechanism, retain its smallest sufficient form with a
   concrete plan-relative reason. Do not omit or redefine an approved
   requirement, task, safeguard, document, or proof obligation. Route a real
   plan contradiction through Plan Review Stage 2 -> Change Update -> Plan
   Review rather than silently re-scoping delivery.
   Consider the combined effect of corrections. If a series of fixes would
   materially change the approved architecture, infrastructure, permissions,
   responsibilities, operating burden, or maintenance—or no longer clearly
   serves the approved outcome—stop the affected work and return through Plan
   Review Stage 2 -> Change Update -> Plan Review.
4. When an attempt fails, apply the [recovery
   standard](../../../.openspec-kit/standards/recovery.md). Cheap, fast
   local loops keep its progress and stop rules and have no numeric cap.
   For a live, paid, external, shared or long run, or an envelope effect, you
   may make up to 2 corrections against the same blocker, inside the
   envelope and plan. A blocker is the condition stopping the result; a
   failure that moves further, or a genuinely different blocker, starts a
   new count. Each correction must be justified and bounded under that
   standard: state the cause you now believe, the new approach and why it
   should now succeed, and never repeat an approach already tried. A brief
   host problem counts as a cause only when it is named and checked, such as
   a busy remote slot confirmed free again. Confirm with the fastest faithful
   check before any slow or live rerun. The 2 corrections are a ceiling, not
   a quota: stop earlier when the recovery standard's stop rules apply or no
   credible new approach exists, including when the cause is unknown.
   Replacing a brittle test or fixture method is fine when the replacement
   proves the same obligation; record it in `evidence.md`. Keep valid
   earlier evidence and rerun only affected proof. For proof work, also apply
   the testing standard's parent-relative reset.

   When a correction does not move the problem forward, or you are unsure of
   the diagnosis, reassess before another attempt. State the required
   result, what the attempts established, and the simplest faithful in-scope
   alternative. This is not independent review and launches no other agent.

   A privacy, safety, containment or permission failure stops the affected
   work at once, with no retry. Escalate it to Plan Review Stage 2 as below,
   marked as a safety escalation, with the evidence. Plan Review may correct
   it, find a safe workaround inside the plan, or decide it is not a safety
   issue; only Plan Review returns it to the owner.

   When recovery stops, or a fix would go outside the plan or its envelope,
   escalate to Plan Review Stage 2, never to the owner. Record the
   escalation in `evidence.md` (the blocker, each correction and its result,
   the best explanation, the options and a recommendation), checkpoint
   through Operations, and start Plan Review through the
   [session-handoff helper](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
   with `--entry osgk-plan-review`, using the plan's confirmed execution
   authority as the approval source. The helper returns the packet to the
   change's planner session when it can and otherwise starts a fresh planner
   ([Return to the planner](../../../.openspec-kit/standards/harness-workspaces.md#return-to-the-planner)).
   A `returned` result ends this session like a launch report. Do not ask the owner first. Continue
   independent work before the handoff when any remains. If the launch
   cannot start, or the project's `launch-approval` setting is
   `always-ask`, return its complete manual packet or launch question; that
   is the only owner-facing return Execute makes for an escalation.
5. Use CLI-reported tracked tasks and progress, including every nested
   checkbox, rather than parsing a familiar top-level task file. Preserve
   schema-reported artifact and nested capability paths plus action context.
   Before marking delivery complete, compare actual behavior with the reviewed
   `skip_specs` classification. If delivery changes an accepted behavior while
   `skip_specs: true` remains, stop and route the contradiction through Change
   Update and stable Plan Review; do not create a delta during execution.
6. Report progress from the CLI-tracked ledger at each ledger action:

   - Post each task's start and completion lines under
     [Report every task](#report-every-task). Before ticking the checkbox,
     record the task's proof in `evidence.md`. After long or complex work, or
     when issues arose, add a plain explanation of what was completed directly
     below the completion line; omit it for routine tasks.
   - On each pause or reassessment, post the current task's status with the
     authoritative counts and every blocked task label and exact condition.
     Directly below the status line, explain in plain language what is blocked
     or paused and why. Preserve every existing pause and stop rule.
   - Only when control actually returns to the owner, include the status line
     in the control-return report and list every remaining and blocked task;
     state `none` when either list is empty. First apply the existing check for
     safe remaining work: reporting never permits an early return.

   Base narration on the actual task, reviewed plan and completed work. Give
   additional regular, timely updates where needed, especially during long
   runs or complex work, so the owner can follow without reading tool output.
   Narration does not replace or change the status line. Use no fixed narration
   template or separate status file.

   Pause, reassessment and control-return lines use the same counts as
   [Report every task](#report-every-task). Keep reports in the conversation,
   not in a separate status file. The final task's completion line is
   informational; continue immediately into the delivery handoff under step 11
   without another owner prompt.
7. For every materially new or revised durable writing target, invoke the
   [same-context rewrite](../osgk-same-context-rewrite/SKILL.md) over the actual
   authorized text before validation and record its execution-owned target
   reconciliation. Apply the Documentation requirements separately. A possible
   meaning change returns through Change Update and stable Plan Review.
8. Record actual behavior and proof under stable evidence labels. Leave
   independent review and Human Acceptance pending.
   Build approved tests and supporting apparatus through the testing
   standard's proportional tests-and-verification rule, using the cheapest
   faithful implementation for the accepted behavior and credible regression
   risk. Count construction, setup, execution, diagnosis, cleanup, and
   maintenance burden. Keep repository-shaped fixtures bounded to a named
   repository-level behavior. Retain exact-text tests only for stable
   machine-consumed interfaces; ordinary prose presence is not evidence of
   writing, procedure, judgment, or a governed event.
   Apply the project's declared per-test criteria to every test you add or
   change. For a test over the project's review threshold, record the
   reason the project requires.
   When the shared rule requires project testing guidance, create or reuse
   a discoverable project-owned guide. Use it with the executable inventory
   and update it when delivery changes a group's purpose, risk,
   apparatus, trigger, limitation, or reconsideration condition. Keep file and
   tier membership solely in the executable inventory.
   For an approved repository-wide verification cleanup, first make the shared
   rule and thin lifecycle invocations usable. Then reconcile every in-scope
   group of tests against current source and accepted behavior, deliver
   justified simplification, consolidation, re-tiering, or removal, and record
   before-and-after results, affected evidence, and limitations. Retain
   risk-justified protection; the repository-wide assessment does not require
   every group to change.
   Apply the
   [outcome-preservation rule](../../../.openspec-kit/standards/planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery).
   Preserve the confirmed outcome, carry out and record the workflow checks
   required by the approved plan, and finish necessary work already covered by
   that plan when current scope and authority allow it. Do not ask the user to
   perform work the system can reliably observe, calculate, restore, or perform
   itself. If a discovery may require the accepted plan, scope, or authority to
   change, use the existing Plan Review Stage 2 route before execution resumes.
   Before performing planned research, local validation, a prototype, an
   experiment, or another evidence-bearing observation, load and apply the
   [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions).
   Do not activate OpenSpec Explore; preserve the observation and return any
   plan-changing investigation or consequential choice to Review.
   For planned research or observations, preserve inspected sources,
   applicability reasoning, local reproduction or observation, frozen claims
   and conditions, provenance, reused evidence, limitations, and declared
   stopping. Keep external support separate from local proof, stop for any new
   authority, and do not infer value or generality beyond observed conditions.
   Before further material proof hardening after a warning signal, apply the
   canonical [parent-relative reset](../../../.openspec-kit/standards/testing-and-evidence.md#reset-proof-work-when-it-stops-advancing-the-parent-decision).
   Continue only when the next work remains in the reviewed plan and directly
   advances a required decision or risk; otherwise simplify or stop, or route
   a split or a proposal to make the work its own outcome through existing
   owner and planning gates.
   When the selected method is a controlled scored experiment, apply the shared
   [experiment-readiness method](../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment).
9. Mark a task complete only after its implementation and required proof exist.
   Follow step 6 for the proof, checkbox, refreshed Apply instructions, and
   individual completion line before starting the next task. Record that proof
   in `evidence.md` at the same time, not at the end. A
   resumed or compacted session then rebuilds its position from the CLI task
   ledger, `evidence.md` and Git.

   Use judgement about what evidence matters: results, decision reasons,
   blocked conditions, replaced methods and limitations. Keep `evidence.md` a
   concise, readable record, not a narrative of every attempt. When source
   material is worth keeping verbatim, such as a log, transcript or output,
   save it under the change's `evidence/` folder and link it from the entry
   with one sentence on what it proves; do not paste large output inline. For a
   routine passing check, the command and result are enough. An entry for a
   labelled Automated Evidence obligation still records its label, claim,
   command or observation, result, path or commit, and limitation.
10. Qualify delivery against the reviewed change artifacts, authentic authority
   and actual prerequisites. No roadmap status, pointer repair, recurring read
   or phase-caused roadmap write is required. Independent strategy work remains
   separate; it cannot retroactively invalidate change-owned meaning.
11. Before the `execute:` working commit, with the delivery or correction
   changes staged, run the tests that cover what the delivery or correction
   changed, chosen with the project's testing guidance where it exists, and
   record each command and result in the change's `evidence.md`. A failing
   targeted test is a delivery defect to correct within the approved plan or a
   blocker to report under step 4: never checkpoint it as complete delivery,
   and never describe it as passing. Do not run the project's full declared
   pre-integration check; Change Complete runs it
   ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)).
   Then create one `execute:` working commit through Operations and hand its exact
   delivery scope packet to the change's planner with
   `session-handoff.mjs start --entry osgk-change-review`, using the plan's
   confirmed execution authority
   ([Return to the planner](../../../.openspec-kit/standards/harness-workspaces.md#return-to-the-planner)).
   A `returned` result, like a launch report, ends this session; no further owner
   prompt is needed. Execute never runs Change Review: it does not classify the
   review scope, select Stage 1, launch a reviewer, perform review, or decide
   that delivery is stable. The planner enters Change Review Preflight
   ([Change Review](../osgk-change-review/SKILL.md#preflight)). `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again.

## Correction boundary

- A correction stays in Execute when it preserves the approved outcome,
  requirements, interfaces, safeguards, proof obligations and authority. That
  includes replacing a test or fixture method with one that proves the same
  obligation: a defective method is not a proof defect in the plan unless the
  fix would change what the proof establishes. When a correction makes a design
  sentence, task or evidence description inaccurate, update that text under the
  existing approval, as `change-execution` allows, and record the change in
  `evidence.md`. You may split a task the same way when the split adds no
  requirement, effect or proof obligation: keep the original task line and
  label, add nested subtasks labelled from it (such as `2.3.1`, `2.3.2`) that
  together carry its check and pass condition, and check the parent only after
  every subtask is checked. Use Plan Review Stage 2 → Change Update → Plan
  Review when a correction would narrow a requirement, weaken or change what
  required proof establishes, add an effect or risk, or change a frozen
  experiment protocol.
- Preserve stable Feedback/Review Finding labels. Continue separable safe work
  while one surface waits.
- For an already-authorized same-context Change Review remediation, receive
  only the exact Review-owned record paths, content and provenance qualified by
  Operations. Check destination delivery paths, overlap, unexpected dirt, and
  the combined checkpoint scope. Include that record content in the
  `execute:` correction checkpoint without editing Review dispositions. Keep
  initial delivery and durable-transfer checkpoint routes unchanged.
- Return completed task/finding labels, exact paths and direct effects,
  invalidated and preserved proof/risk claims, evidence dependencies,
  limitations, and uncertainty. Change Review Preflight verifies these facts,
  classifies the review scope, and selects Stage 1.

## Writes, validation, and checkpoint

- Write only approved implementation, documentation, cleanup,
  validation-support, tasks, evidence, conditional findings, checkpoint paths,
  without roadmap item/status/command/link effects. Do not
  edit accepted specs, other roadmap meaning, generated upstream skills,
  acceptance, completion, archive, push, publication, or deployment.
- Run narrow then broader risk-justified checks, strict OpenSpec validation,
  exact-scope inspection, and the [checkpoint
  whitespace check](../../../.openspec-kit/standards/operations-and-handoffs.md#check-staged-whitespace-against-the-base)
  (staged paths compared with the work's base: on a change branch,
  `git merge-base HEAD <default branch>`; never the run's starting commit).
- Follow Operations for the governed workflow run. Supply exact paths,
  dependencies, `execute:` message, handoff, and stops. Shared Change Review
  Stage 2 may amend review records into the safe, unrelied-upon working commit.
  After publication, substantive review, handoff, or another reliance boundary,
  it preserves that checkpoint and uses Operations' linked-successor rule.
  Stage 2 may route already-authorized remediation back to Execute for bounded recheck. Review
  every changed surface and repeat only proof whose evidence or assumptions
  changed.

## Stop and return

After every execution-owned task is complete, hand the frozen result to the
change's planner under step 11 and end this session with the helper's report.
This boundary ends the Execute mutation phase; the delivery handoff is not an
owner control-return point.

Before returning control, state the remaining authorized tasks, whether any
safe in-scope work remains, and the exact completion, decision or blocker
condition, listing every remaining and blocked task. A checkpoint, a completed
task or group, or a blocker affecting only some tasks is not a reason to stop
while safe authorized work remains.

Stop earlier only for a concrete safety, access, external-state or
inseparable-overlap blocker, and escalate it to Plan Review Stage 2 under
step 4. Execute never returns a decision to the owner directly; Plan Review
decides whether the owner is needed. Emit the Governance footer only when
the delivery handoff falls back to its manual packet or an earlier canonical
stop applies; a `returned` or launched result ends the session with the
helper's report.

When a plan, task or design says to stop for, ask or return to the owner, or
the owner says "return to the planner", escalate with
`start --entry osgk-plan-review`, never `return --work-id`. You may list an
owner-run step that the plan names for the owner, but any decision, waiver or
option choice goes to Plan Review.
