# Restore Execute ledger progress reporting

## Why

Execute already must report task starts, completions, pauses, reassessments and control returns, but recent Pi sessions often omitted those reports. Make the existing rule easy to follow at the ledger actions that trigger it; this restores accepted behavior rather than introducing a new reporting contract.

## What Changes

- Move the status-line rule from the pause-handling block into a short dedicated ledger-progress step beside the CLI-tracked-ledger step in `.agents/skills/osgk-change-execute/SKILL.md`.
- Tie reports to task starts, each completion write followed by refreshed Apply instructions, pauses/reassessments and control return. Emit one completion line per task, never a batched range.
- Preserve the existing example, task labels, counts from Apply `progress`, blocked-task information and return-report obligations.
- Prepare owner-run live acceptance: the owner will run another separately authorized change end to end using the updated kit; assess the resulting Execute transcript against the reporting contract. No disposable fixture or extra test session is planned.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: accepted `change-execution` already requires every trigger, authoritative counts, blocked tasks, remaining-task reporting and no separate status file. A range replacing individual completion lines violates that existing requirement. No delta specifications will be created.

## Impact

Only the distributable Execute skill changes outside this change's delivery evidence. No Pi prompt, runtime, generated integration, hooks, separate status files or enforcement scripts. No Windows actions, publication, installation or implementation authority comes from this plan.

## Origin and authority

The owner requested evidence-first Initiate for unreliable Execute ledger updates, then approved the complete protected-meaning preview with **“proceed.”** Source: Pi session `01a14048-2436-7206-ac20-c481d47c75c1`, `2026-10-15T15-57-12-119Z`, in the `offer-paseo-session-handoffs` session directory. [Planning context](planning-context.md) preserves the exact approved explanation and sequence. This continuation's launch approval covers planning only.

The owner explicitly chose base `c468e16e029949884d8749dd3592b093cef74ac0` from `change/offer-paseo-session-handoffs`, not the default branch. The resulting branch inherits that unmerged work; this plan does not review or authorize it again.

## Standalone relationship and boundaries

The owner approved the disclosed standalone route despite overlap with roadmap `openspec-and-governed-workflows`, Item 5 `make-governed-execution-incremental`. At published `origin/main` checkpoint `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`, Item 5 remains Proposed and depends on Items 3 and 4. This small restoration need not wait for those broader changes. It edits the same skill and risks later merge/rebase conflicts; Item 5 must preserve the restored rule. No roadmap status, command, link or lifecycle effect is included.

The archived `2026-09-02-pi-progress-visibility` packet remains unchanged. It addressed generic Pi narration, not task-ledger reporting; it is context, not newly adopted scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: The skill preserves the accepted reporting contract

During Execute, inspect the actual skill against `change-execution` requirements “Execution reports progress from the tracked ledger”, “Execution records progress so a resumed session can continue”, and “Control return is checked against remaining scope”, including their scenarios. Record the moved rule, all triggers, authoritative counts, task labels, no batching, return coverage and preserved surrounding stops. Run strict change validation, focused link/structure checks and `git diff --check`. Expected: no omitted accepted obligation or unrelated behavior change. This is direct inspection with cheap checks, not a prose-presence test or proof of future compliance.

### Human Acceptance 1: Execute progress is useful during a real change

After delivery review, the owner will run another separately authorized change end to end using the updated kit. Follow [the real-change observation](design.md#owner-run-live-acceptance). Record the exact kit/skill revision, change and session locator, relevant ledger transitions, Apply snapshots and a concise event-to-report assessment in evidence.md; retain sanitized excerpts only when needed. Expected: one line per task start and completion, proof before completion marking, completion line after checkbox/Apply refresh and before the next task, counts matching Apply progress, and reports for actual pauses/reassessments. On an actual return to the owner, list all remaining and blocked tasks with conditions. Normal completion continues into Change Review without an extra terminal response.

Ask the owner whether task identity, counts, remaining work and blockers are easy to follow without reading tool output. Keep acceptance pending until both the live observation is assessed and the owner accepts the result. If a trigger is unobserved, report it as untested; do not infer coverage, causation or future reliability. Failures return through the existing correction workflow rather than being hidden by another run. Automated Evidence 1 proves only the inspected instruction and checks, not live compliance.

This plan neither chooses nor authorizes the other change, kit installation, session launch or external effects. Those require their own existing workflow authority. The owner supplies the real run; the presiding reviewer assesses the supplied transcript and acceptance through this change's review/evidence records. No fixture-only admission exception is needed.
