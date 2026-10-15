# Restore Execute ledger progress reporting

## Why

Execute already must report task starts, completions, pauses, reassessments and control returns, but recent Pi sessions often omitted those reports. Make the existing rule easy to follow at the ledger actions that trigger it; the first delivery restores that accepted behavior. After observing it in a real run, the owner asked for plain narration so they can follow the work: a sentence saying what each task will work on and why, and a completion explanation only after long or complex work or when issues arose, what is blocked and why, and further timely updates during long or complex work. That correction adds new accepted behavior.

## What Changes

- Move the status-line rule from the pause-handling block into a short dedicated ledger-progress step beside the CLI-tracked-ledger step in `.agents/skills/osgk-change-execute/SKILL.md`.
- Tie reports to task starts, each completion write followed by refreshed Apply instructions, pauses/reassessments and control return. Emit one completion line per task, never a batched range.
- Preserve the existing example, task labels, counts from Apply `progress`, blocked-task information and return-report obligations.
- **Correction (Feedback Item 1):** directly below each start line, give at least one plain sentence saying what the task will work on and why; below a completion line, explain what was completed only after long or complex work or when issues arose; omit the extra sentence for routine tasks; for a pause, reassessment or blocker, say what is blocked and why. Base these on the actual task, plan and work. Beyond that minimum, give additional regular, timely updates where needed, especially during long runs or complex work. The status line and its information, counts, completion lines and stop rules stay unchanged.
- Prepare owner-run live acceptance: the owner will run another separately authorized change end to end using the updated kit; assess the resulting Execute transcript against the reporting contract. No disposable fixture or extra test session is planned.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-execution`: add requirement "Execution narrates task progress in plain language" for the narration and timely updates above, with start, completion, blocked/paused and long-work scenarios. The accepted "Execution reports progress from the tracked ledger" requirement stays unchanged. `skip_specs` was removed by the Feedback Item 1 correction; the first delivery's restoration alone needed no delta.

## Impact

Only the distributable Execute skill and the `change-execution` delta change outside this change's delivery evidence. No Pi prompt, runtime, generated integration, hooks, separate status files or enforcement scripts. No Windows actions, publication, installation or implementation authority comes from this plan.

## Origin and authority

The owner requested evidence-first Initiate for unreliable Execute ledger updates, then approved the complete protected-meaning preview with **“proceed.”** Source: Pi session `01a14048-2436-7206-ac20-c481d47c75c1`, `2026-10-15T15-57-12-119Z`, in the `offer-paseo-session-handoffs` session directory. [Planning context](planning-context.md) preserves the exact approved explanation and sequence. This continuation's launch approval covers planning only.

The owner explicitly chose base `c468e16e029949884d8749dd3592b093cef74ac0` from `change/offer-paseo-session-handoffs`, not the default branch. The resulting branch inherits that unmerged work; this plan does not review or authorize it again.

### Correction authority

During Change Review, after observing Execute session `01a14096-4c8c-72e9-b276-2648daf65a11`, the owner asked for one sentence below each task-start line and then confirmed the correction: "agree... at minimum one sentence with task begin and completion... they should anounce what tehy will be working on at task start/what they completed at task end (or what was blocked) ... and then they can p[rovide additional updates where needed. epseially for long runs or complex work". [Findings](findings.md#feedback-item-1--owner-readable-task-narration) record the disposition. This authorizes planning correction only; execution resumes after stable Plan Review.

## Standalone relationship and boundaries

The owner approved the disclosed standalone route despite overlap with roadmap `openspec-and-governed-workflows`, Item 5 `make-governed-execution-incremental`. At published `origin/main` checkpoint `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`, Item 5 remains Proposed and depends on Items 3 and 4. This small restoration need not wait for those broader changes. It edits the same skill and risks later merge/rebase conflicts; Item 5 must preserve the restored rule. No roadmap status, command, link or lifecycle effect is included.

The archived `2026-09-02-pi-progress-visibility` packet remains unchanged. It addressed generic Pi narration, not task-ledger reporting; it is context, not newly adopted scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: The skill implements the reporting contract

During Execute, inspect the actual skill against `change-execution` requirements “Execution reports progress from the tracked ledger”, “Execution records progress so a resumed session can continue”, and “Control return is checked against remaining scope”, including their scenarios and this change's `change-execution` delta. Record the moved rule, the start/completion/blocked narration and timely-update guidance, all triggers, authoritative counts, task labels, no batching, return coverage and preserved surrounding stops. Run strict change validation, focused link/structure checks and `git diff --check`. Expected: no omitted accepted obligation or unrelated behavior change. This is direct inspection with cheap checks, not a prose-presence test or proof of future compliance.

### Human Acceptance 1: Execute progress is useful during a real change

Session `01a14096-4c8c-72e9-b276-2648daf65a11` showed correct start lines for the first delivery but predates the narration correction; it is supporting evidence for the line contract only. After corrected delivery review, the owner will run another separately authorized change end to end using the updated kit. Follow [the real-change observation](design.md#owner-run-live-acceptance). Record the exact kit/skill revision, change and session locator, relevant ledger transitions, Apply snapshots and a concise event-to-report assessment in evidence.md; retain sanitized excerpts only when needed. Expected: one line per task start and completion, each start followed by its plain what-and-why sentence; completion explanations only after long or complex work or when issues arose, plain blocked explanations when blockers occur, timely updates during long or complex work, proof before completion marking, completion line after checkbox/Apply refresh and before the next task, counts matching Apply progress, and reports for actual pauses/reassessments. On an actual return to the owner, list all remaining and blocked tasks with conditions. Normal completion continues into Change Review without an extra terminal response.

Ask the owner whether task identity, purpose, results, counts, remaining work and blockers are easy to follow without reading tool output. Keep acceptance pending until both the live observation is assessed and the owner accepts the result. If a trigger is unobserved, report it as untested; do not infer coverage, causation or future reliability. Failures return through the existing correction workflow rather than being hidden by another run. Automated Evidence 1 proves only the inspected instruction and checks, not live compliance.

This plan neither chooses nor authorizes the other change, kit installation, session launch or external effects. Those require their own existing workflow authority. The owner supplies the real run; the presiding reviewer assesses the supplied transcript and acceptance through this change's review/evidence records. No fixture-only admission exception is needed.

## Conditional completion narration (Feedback Item 2)

Keep every completion status line. Add an explanation of what was completed only after long or complex work or when issues arose; omit it for routine tasks. Task-start explanations, plain paused/blocked explanations, additional timely updates, labels, Apply counts, proof ordering and all stop/return rules stay unchanged. This owner-approved correction supersedes earlier unconditional completion-narration wording, including historical completed tasks.

The existing Execute skill remains the sole product owner. Tasks 3.1–3.2 apply this change to step 6 and refresh Automated Evidence 1 and Human Acceptance 1. Live acceptance must check both routine completions without extra explanation and qualifying completions with explanation; unobserved cases remain untested. No extra run, installation or acceptance is authorized.
