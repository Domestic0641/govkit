---
name: change-execute
description: Implement or resume one stable Plan-Reviewed OpenSpec change through complete delivery, evidence, checkpoint, and Change Review pre-flight.
---

# Execute a change

## Eligibility and inputs

- Use for one complete stable Plan-Reviewed plan under exact execution
  authority. Route changed planning to Update, incomplete planning to Initiate,
  strategy to Roadmap Develop, and completed delivery to Change Review.
- Read root instructions, Governance when required, change-boundary,
  architecture, operations, coding, testing/evidence, documentation/map,
  review/response, project standards, complete plan, roadmap, records,
  delivery history, overlap, and evidence dependencies.
- Run `openspec status --change <name> --json` and `openspec instructions apply
  --change <name> --json`; compose installed `openspec-apply-change`.

## Authority gate and declaration

Pass only when plan/checkpoint are unchanged and stable, dependencies are
ready, exact execution authority exists, progress is trustworthy, and paths
and overlap are safe. Declare `Phase: execution`, lifecycle position, exact
authority, mode, change/roadmap item, approved paths, and checkpoint.

## Procedure

1. For partial work, compare Apply progress, evidence, findings, delivery, and
   history only far enough to establish remaining tasks.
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
   delivery scope packet automatically to Change Review pre-flight. Execute
   does not select isolated/bounded Stage 1 and never reviews or certifies.

## Correction boundary

- Apply a bounded implementation correction only when it preserves the stable
  plan and exact execution authority covers it. Use Change Update for every
  plan edit and resume only after stable Plan Review.
- Preserve stable Feedback/Review Finding labels. Continue separable safe work
  while one surface waits.
- Return completed task/finding labels, exact paths/direct effects,
  invalidated/preserved proof/risk claims, limitations, and `bounded run
  continuation`, `new review version requires isolated Stage 1`, or `unbounded
  - requalification required`.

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
  already-authorized remediation back to Execute for bounded recheck.

## Stop and return

After every execution-owned task is complete, hand the frozen result to Change
Review pre-flight. Stop earlier only for one exact decision or concrete safety,
access, external-state, or inseparable-overlap blocker. End with the Governance
footer.
