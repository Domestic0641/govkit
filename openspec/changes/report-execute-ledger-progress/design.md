# Make ledger reporting part of the task loop

## Context

See [proposal](proposal.md) for the outcome and authority. At the approved base, the Execute Procedure step 2 puts reporting inside the pause-classification block; step 5 separately explains the authoritative CLI task ledger. The source investigation found generic narration without ledger-format reports and occasional batched completions. These observations support a focused instruction repair; the suspected causes are hypotheses, not established causal findings.

## Goals / Non-Goals

Make each reporting event visible at its point of action without changing Apply, authority, pause classification, evidence ownership or return gates. No second ledger or executor, persistent reporting machinery, Pi-specific prompt change, broad Execute rewrite or roadmap delivery.

## Decisions

### Put the existing rule at each ledger action

Remove the reporting paragraph from step 2. Add one short dedicated ledger-progress step immediately beside the existing CLI-tracked-ledger step, renumbering later steps mechanically. Keep CLI state ownership with the existing ledger step rather than copying its complete procedure.

The dedicated step must give this sequence:

1. Before starting a task, use the latest Apply instructions and post its start line, using the `tasks.md` label, not the CLI sequential `id`.
2. After completing one task, write its completion checkbox, refresh `openspec instructions apply --change <name> --json`, then immediately post that task's completion line before beginning another task. Do not collect several completed tasks into a range or substitute a group summary.
3. On each pause or reassessment, post the current task's status with authoritative counts and any blocked task labels and exact conditions. Preserve all existing pause/stop rules.
4. In the control-return report, give the status line and list every remaining and blocked task; explicitly state none when empty. Preserve the existing check for safe remaining work; a report never permits an early stop.

Preserve the example format `▶ 2.3 <task> — 7/15 done · 8 remaining · blocked: 4.1 (<condition>)` and use latest Apply `progress` for completed/total counts, not memory or a new parser. Event markers may distinguish starting from completing without changing the required information. Reports stay in the conversation, never in a separate status file. Existing durable proof still belongs in `evidence.md`.

A placement-only move is the credible smaller alternative, but leaves completion timing and batching ambiguous in practice. Explicit write–refresh–report ordering and one-line-per-task wording are retained to address the observed omissions. A hook or status-file solution adds machinery and cannot prove agent compliance; a generic Pi prompt change addresses a different surface.

### Preserve the specification boundary

Accepted owner `change-execution`, requirement “Execution reports progress from the tracked ledger” and both scenarios already cover the complete reporting contract. “Execution records progress so a resumed session can continue” and “Execution evidence stays concise with linked attachments” remain compatible: reports are conversational; durable proof is separate. “Control return is checked against remaining scope” and its scenarios remain unchanged: reporting does not authorize stopping. No other accepted behavior is intentionally changed, and no deltas are applicable. Stop and return to planning if delivery exposes a genuine behavior change rather than quietly retaining `skip_specs`.

## Local observation

Use one small disposable local fixture change with about four independently completable tasks and the edited skill. This protects the repository-level behavior of Execute emitting reports at actual CLI-ledger transitions, not ordinary prose presence.

At Execute entry, qualify the concrete local fixture location and the Pi launch route before running it. The fixture must be isolated from this worktree's governed records and from real project data. Use the existing owner-approved `session-handoff.mjs` route for a fresh session; do not use direct `paseo run` or `paseo send`. Planning approval does not authorize that launch: obtain the exact bounded launch approval if not already supplied. No Windows host, software installation, remote publication, credentials or real external service is needed.

Start from the normal Execute entry with the edited skill and a complete, reviewed fixture plan, not a special prompt restating the desired reporting behavior. The fixture's four tasks should make harmless local changes with cheap observable checks. Preserve normal Governance/admission and review boundaries; no fabricated Plan-Reviewed state or copied approval for a real change. Fixture setup is disposable proof support, not a second product change or a new permanent harness. If the existing local facilities cannot supply a legitimate bounded fixture, stop that observation for the precise permission or setup prerequisite rather than bypassing admission.

Capture task start/completion events, checkbox writes, refreshed Apply `progress` and conversational status lines. Produce a short table mapping each event to its report and count source. Distinguish extra narrative updates from status lines and completion lines from starts. Compare reporting order and individual labels directly; a total count alone cannot establish correctness. Also report tool-call count, assistant text count, ledger-format-line count and maximum consecutive tool calls without assistant text, as in the source investigation. These are descriptive diagnostics, not a score or pass threshold.

Inspect any naturally occurring pause/reassessment. Do not force unauthorized effects merely to obtain a blocked case. If a trigger is unobserved, say so and retain direct contract inspection as the narrower evidence for it. On normal return, check the remaining/blocked listing even when both are empty.

Hold fixed the reporting obligation, task identities, count source and observation claim. Allow ordinary fixture/setup corrections under the recovery standard, at most two additional attempts and 30 minutes total for the local observation. Stop sooner on privacy, permission or containment failure, the same failure after a targeted correction, or two corrections without progress. Keep every failed/invalid observation in the evidence; never rerun until a favorable result appears. A reporting failure returns the specific skill defect through the existing correction route. A single successful exploratory observation is not an experiment establishing causal improvement or future reliability.

The executor handles setup, capture, analysis and cleanup; the owner supplies only necessary launch/effect approval and later acceptance. Keep sanitized useful excerpts under this change's `evidence/`, link them from concise `evidence.md`, and remove only run-owned disposable fixture files/processes. No durable analyzer, registry, exact-text regression suite or new testing guide is justified for these few cheap checks and one bounded observation.

## Documentation Plan

- **Execute skill:** Agents executing a reviewed plan need reporting instructions where they update the ledger. Canonical owner and sole product target: `.agents/skills/osgk-change-execute/SKILL.md`, Procedure. Move the rule out of pause handling into the dedicated adjacent step described above; remove the old paragraph, retain the example, and mechanically renumber. The sequence and boundaries in “Put the existing rule at each ledger action” govern delivery; there is no accepted full replacement draft. Editorial adaptation may improve followability without changing triggers, counts, scope or stops. Prove with Automated Evidence 1 and 2 in proposal.md. Task 1.1 owns the edit and inspection.
- **Accepted specification:** `openspec/specs/change-execution/spec.md` remains the behavior owner; `NONE` because its requirements and complete relevant scenarios already specify the restored behavior. No duplicated normative explanation or delta.
- **Direct consumers:** The generic Pi prompt and generated `openspec-*` skills remain accurate and unchanged (`NONE`); this is not a Pi integration or upstream Apply change. The archived Pi visibility packet remains historical (`NONE`). No new guide, README, navigation entry or synchronized copy is needed: the existing Execute skill entry point is unchanged.
- **Delivery evidence:** Maintainers and reviewers need the actual local observation, limitations and cleanup result in this change's `evidence.md`, with linked bulky attachments only when useful. Tasks 1.2–1.3 own capture and concise handoff. These records report proof, not a competing progress status file.

## Risks / Trade-offs

- **Instructions cannot guarantee compliance** → bound claims to one exploratory observation, preserve failures, retain Human Acceptance.
- **Extra lines could be noisy** → keep the existing short format and only accepted event triggers; do not replace them with generic narration.
- **Later roadmap Item 5 edits the same skill** → preserve the restored contract during later reconciliation; no roadmap writes here.
- **Inherited unmerged branch work** → compare this change against its exact approved base, not the default branch or Paseo's potentially incomplete comparison view.

## Migration Plan

Deliver only the skill edit and change-local proof through normal Execute and Change Review. No runtime/data migration or install is required for this source change. If the repair proves unsuitable, restore only this change's skill edit through an authorized correction, preserving inherited branch work and evidence. Completion, archive and publication remain separate workflows.
