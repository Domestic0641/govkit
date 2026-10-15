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
2. After the task implementation and required proof exist, record its proof in evidence.md and write its completion checkbox, refresh `openspec instructions apply --change <name> --json`, then immediately post that task's completion line before beginning another task. Do not collect several completed tasks into a range or substitute a group summary.
3. On each pause or reassessment, post the current task's status with authoritative counts and any blocked task labels and exact conditions. Preserve all existing pause/stop rules.
4. Only when control actually returns to the owner, in the control-return report, give the status line and list every remaining and blocked task; explicitly state none when empty. Preserve the existing check for safe remaining work; a report never permits an early stop.

At the existing step 8 completion action, add a short cross-reference to this dedicated reporting step. Preserve the sequence: proof → checkbox → Apply refresh → individual completion line → next task. Keep the complete reporting rule in one place, not duplicated at both steps. The final task’s completion line is informational; the existing step 10 handoff continues immediately into Change Review Preflight without a terminal response or additional owner prompt.

### Add plain task narration (Feedback Item 1)

Within the same dedicated reporting step, directly below each start line, give at least one plain sentence saying what the agent will work on and why the task is needed; directly below a completion line, explain what it completed only after long or complex work or when issues arose; omit the extra sentence for routine tasks. A pause, reassessment or blocked report says in plain language what is blocked and why. Write these from the actual task text, plan and work; do not invent purpose or results. Beyond that minimum, give additional regular, timely updates where needed, especially during long runs or complex work, so the owner can follow without reading tool output. Narration does not replace or alter the status line, does not batch completions, and never permits an early stop or skipped proof. Use no fixed template or word count. Required start and paused/blocked narration has a one-sentence minimum; completion explanations are conditional as described above.

Preserve the example format `▶ 2.3 <task> — 7/15 done · 8 remaining · blocked: 4.1 (<condition>)` and use latest Apply `progress` for completed/total counts, not memory or a new parser. Event markers may distinguish starting from completing without changing the required information. Reports stay in the conversation, never in a separate status file. Existing durable proof still belongs in `evidence.md`.

A placement-only move is the credible smaller alternative, but leaves completion timing and batching ambiguous in practice. Explicit write–refresh–report ordering and one-line-per-task wording are retained to address the observed omissions. A hook or status-file solution adds machinery and cannot prove agent compliance; a generic Pi prompt change addresses a different surface.

### Preserve the specification boundary

The first delivery's restoration needed no delta. Feedback Item 1 adds new behavior, so `skip_specs` is removed and the change adds `change-execution` requirement "Execution narrates task progress in plain language" with start, completion, blocked/paused and long-work scenarios. The accepted "Execution reports progress from the tracked ledger" requirement and its scenarios stay unchanged; a separate requirement keeps each requirement focused. The original analysis below still describes the restored part:

Accepted owner `change-execution`, requirement “Execution reports progress from the tracked ledger” and both scenarios already cover the complete reporting contract. “Execution records progress so a resumed session can continue” and “Execution evidence stays concise with linked attachments” remain compatible: reports are conversational; durable proof is separate. “Control return is checked against remaining scope” and its scenarios remain unchanged: reporting does not authorize stopping. No other accepted behavior is intentionally changed, and no deltas are applicable. Stop and return to planning if delivery exposes a further behavior change beyond the corrected delta.

## Owner-run live acceptance

The owner will run another real change end to end with the updated kit. This replaces the disposable four-task fixture, its admission, extra session launch, cleanup, transcript-count exercise and retry budget. No test harness or special prompt restating the desired reports is needed. The real change follows its own normal Governance, planning, execution and review rules.

Before interpreting the result, establish which kit/skill revision the run actually loaded and identify the change and session. A run using the old skill cannot prove this repair. Installation or launching that run requires its own authority; neither is an implementing task of this change. The owner supplies the run/session locator and any relevant observations; the reviewer handles the evidence comparison rather than asking the owner to count messages manually.

Assess the relevant transcript against its task labels, proof/checkbox transitions and refreshed Apply progress. Compare each observed start/completion event with its individual report, ordering and counts; require start narration and conditional completion explanations; check timely updates during long or complex stretches; inspect actual pauses/reassessments, blockers and control returns. Distinguish normal Execute→Change Review continuation from an actual return to the owner. If the run never exercises a trigger, report that trigger as untested rather than constructing a synthetic failure or claiming coverage.

Record a concise assessment under Human Acceptance 1 in evidence.md, with exact revision/session provenance, result, limitations and any linked sanitized excerpts. The owner then decides whether progress is understandable without reading tool output. Acceptance remains pending until the observation is assessed and accepted; completion/archive cannot treat a prepared prompt or passing static checks as acceptance. A missing run is pending evidence, not failure or implicit approval. A failed reporting observation remains visible and follows the existing correction route. One real run supplies useful live evidence but does not establish causation or guarantee future compliance.

This check adds no Windows operations, permanent analyzer, fixture exception, new guide, or authority over the other change. The burden is smaller than the fixture plan and uses real work the owner already intends to run.

## Documentation Plan

- **Execute skill:** Agents executing a reviewed plan need reporting instructions where they update the ledger. Canonical owner and sole product target: `.agents/skills/osgk-change-execute/SKILL.md`, Procedure. Move the rule out of pause handling into the dedicated adjacent step described above; remove the old paragraph, retain the example, cross-reference the reporting step at the existing step 8 proof/completion action, and mechanically renumber. Preserve immediate continuation into review at step 10. The sequence and boundaries in “Put the existing rule at each ledger action” govern delivery; there is no accepted full replacement draft. Editorial adaptation may improve followability without changing triggers, counts, scope or stops. Check with Automated Evidence 1 and later Human Acceptance 1 in proposal.md. Task 1.1 owns the restoration edit; task 2.1 adds the narration from "Add plain task narration" to the same step.
- **Accepted specification:** `openspec/specs/change-execution/spec.md` remains the behavior owner. This change's delta `specs/change-execution/spec.md` adds "Execution narrates task progress in plain language" for the narration correction; archive applies it. No duplicated normative explanation elsewhere.
- **Direct consumers:** The generic Pi prompt and generated `openspec-*` skills remain accurate and unchanged (`NONE`); this is not a Pi integration or upstream Apply change. The archived Pi visibility packet remains historical (`NONE`). No new guide, README, navigation entry or synchronized copy is needed: the existing Execute skill entry point is unchanged.
- **Delivery evidence:** Maintainers and reviewers need direct inspection results, the prepared acceptance check, and later real-run assessment and limitations in this change's `evidence.md`, with linked bulky attachments only when useful. Task 1.2 owns the prepared handoff; Review later owns live assessment and the acceptance decision record, outside the task ledger. These records report proof, not a competing progress status file.

## Risks / Trade-offs

- **Instructions cannot guarantee compliance** → keep live acceptance pending until the owner-run observation is assessed; preserve failures and untested triggers.
- **Extra lines could be noisy** → keep the short status line and require start narration and explain completions only after long or complex work or when issues arose, with further updates by judgment where they help the owner follow long or complex work.
- **Later roadmap Item 5 edits the same skill** → preserve the restored contract during later reconciliation; no roadmap writes here.
- **Inherited unmerged branch work** → compare this change against its exact approved base, not the default branch or Paseo's potentially incomplete comparison view.

## Migration Plan

Deliver only the skill edit and change-local proof through normal Execute and Change Review. No runtime/data migration or install is required for this source change. If the repair proves unsuitable, restore only this change's skill edit through an authorized correction, preserving inherited branch work and evidence. Completion, archive and publication remain separate workflows.

## Conditional completion narration (Feedback Item 2)

Keep every completion status line. Add an explanation of what was completed only after long or complex work or when issues arose; omit it for routine tasks. Task-start explanations, plain paused/blocked explanations, additional timely updates, labels, Apply counts, proof ordering and all stop/return rules stay unchanged. This owner-approved correction supersedes earlier unconditional completion-narration wording, including historical completed tasks.

The existing Execute skill remains the sole product owner. Tasks 3.1–3.2 apply this change to step 6 and refresh Automated Evidence 1 and Human Acceptance 1. Live acceptance must check both routine completions without extra explanation and qualifying completions with explanation; unobserved cases remain untested. No extra run, installation or acceptance is authorized.
