---
name: change-execute
description: Implement or resume one stable Plan-Reviewed OpenSpec change through complete delivery, evidence, checkpoint, and Change Review Preflight.
---

# Execute a change

## Eligibility and inputs

- Use for one complete stable Plan-Reviewed plan under exact execution
  authority. Route changed planning to Update, incomplete planning to Initiate,
  strategy to Roadmap Develop, and completed delivery to Change Review.
- Run `openspec status --change <name> --json` and `openspec instructions apply
  --change <name> --json`; compose installed `openspec-apply-change`.

## Load these rules

- Root `AGENTS.md` and Governance when required: execution authority,
  lifecycle route, canonical declaration, stops, and footer.
- `.openspec-kit/standards/change-boundaries.md`: stable plan boundary, correction identity,
  and same-session continuation.
- `.openspec-kit/standards/architecture-and-design.md` and
  `.openspec-kit/standards/coding.md`: structure,
  upstream composition, implementation quality, and smallest credible design.
- `.openspec-kit/standards/testing-and-evidence.md`: risk-based checks and stable evidence
  labels.
- `.openspec-kit/standards/documentation.md` and
  `.openspec-kit/standards/documentation-map.md`: planned writing,
  placement, and execution-owned fresh-reader check.
- `.openspec-kit/standards/isolated-agent-profiles.md`: `fresh-reader` selector and truthful
  configuration record only; fresh reading is not lifecycle Stage 1.
- `.openspec-kit/standards/review-and-response.md`: delivery scope packet and automatic
  Change Review handoff.
- `.openspec-kit/standards/roadmaps.md`: roadmap relationship and alignment effects.
- `.openspec-kit/standards/operations-and-handoffs.md`: overlap, records, working commit,
  exact handoff, and finalization.
- Installed `openspec-apply-change`: status, context discovery, task execution,
  and ledger mechanics.
- The stable plan, roadmap, records, delivery history, overlap, evidence
  dependencies, and project standards: exact delivery boundary and proof.

## Authority gate and declaration

Pass only when plan/checkpoint are unchanged and stable, dependencies are
ready, exact execution authority exists, progress is trustworthy, and paths
and overlap are safe. Before mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** execution
- **Lifecycle position / gate:** stable reviewed plan under execution
- **Approval evidence:** `<exact execution authority>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<exact implementation, documentation, evidence, and record paths>`
- **Checkpoint / commit:** `<trusted reviewed-plan base and current status>`

## Procedure

1. For partial work, compare Apply progress, evidence, findings, delivery, and
   history only far enough to establish remaining tasks.
   Preserve related input during unfinished execution. Apply within-plan
   Direction only when qualified authority covers it. Send plan-changing
   input to Plan Review Stage 2 for assessment; an authorized correction then
   runs Change Update and returns to Plan Review before execution resumes.
2. Follow upstream Apply through every approved implementation,
   documentation, cleanup, validation, evidence, and ledger task.
3. Run the documentation fresh-reader check for substantive writing, selecting
   `fresh-reader` through the neutral profile standard. Preserve the
   documentation-owned packet/rubric and record requested/actual settings,
   findings, dispositions, fallback, and limitations.
4. Record actual behavior and proof under stable evidence labels. Leave
   independent review and Human Acceptance pending.
5. Mark tasks complete only after implementation and required proof exist.
6. Create one `execute:` working commit through Operations and hand its exact
   delivery scope packet automatically to Change Review Preflight. Execute
   does not select isolated/bounded Stage 1 and never reviews or certifies.

## Correction boundary

- Apply a bounded implementation correction only when it preserves the stable
  plan and exact execution authority covers it. Use Change Update for every
  plan edit and resume only after stable Plan Review.
- Preserve stable Feedback/Review Finding labels. Continue separable safe work
  while one surface waits.
- Return completed task/finding labels, exact paths/direct effects,
  invalidated/preserved proof/risk claims, limitations, and `bounded run
  continuation`, `effectively new target — isolated Stage 1 required`, or
  `unbounded — requalification required`.

## Writes, validation, and checkpoint

- Write only approved implementation, documentation, cleanup,
  validation-support, tasks, evidence, conditional findings, and checkpoint
  paths. Do not edit accepted specs, roadmap, generated upstream skills,
  acceptance, completion, archive, push, publication, or deployment.
- Run narrow then broader risk-justified checks, strict OpenSpec validation,
  exact-scope inspection, and `git diff --check`.
- Follow Operations for the governed workflow run. Supply exact paths,
  dependencies, `execute:` message, handoff, and stops. Shared Change Review
  Stage 2 may amend review records into the safe working commit and route
  already-authorized remediation back to Execute for bounded recheck. Review
  every changed surface and repeat only proof whose evidence or assumptions
  changed.

## Stop and return

After every execution-owned task is complete, hand the frozen result to Change
Review Preflight. Stop earlier only for one exact decision or concrete safety,
access, external-state, or inseparable-overlap blocker. End with the Governance
footer.
