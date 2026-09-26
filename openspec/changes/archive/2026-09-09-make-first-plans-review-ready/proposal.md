## Why

Recent substantive first plans reached review with required planning sections
missing or misplaced, specification delta operations that did not match their
accepted requirement owners, and delivery ledgers that mixed independently
completable work or later lifecycle duties into one checkbox. These defects
survived structural OpenSpec completion and caused avoidable correction at the
independent-review boundary.

This is Roadmap Item 5C in
[`deterministic-governance-action-packets`](../../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md#5c-make-first-plans-review-ready).
It adopts the archived
[`reconcile-required-plan-sections-before-freeze`](../../../improvements/archive/2026-09-09-reconcile-required-plan-sections-before-freeze/improvement.md),
[`reconcile-spec-deltas-with-accepted-owners-before-freeze`](../../../improvements/archive/2026-09-09-reconcile-spec-deltas-with-accepted-owners-before-freeze/improvement.md),
and the delivery-ledger outcome of
[`decompose-composite-delivery-tasks`](../../../improvements/archive/2026-09-09-decompose-composite-delivery-tasks/improvement.md)
as advisory support.

The owner confirmed the protected plan with “approve” after receiving the
producer and independent-review boundaries, the two-capability specification
classification, the excluded machinery, acceptance approach, exact planning
paths, and planning-only lifecycle sequence. Item 5B remains incomplete, so
this exception authorizes only planning Item 5C. The item stays Proposed and
implementation-blocked until Item 5B completes.

## What Changes

- Before freezing a first plan, make Change Initiate reconcile the actual
  schema-reported artifacts: required governance sections exist exactly once
  in their canonical locations and use full stable labels; every delta
  operation matches its accepted requirement owner and scenarios; and every
  tracked task is coherent delivery work that can complete and be proved
  without hiding materially independent unfinished work.
- Make Plan Review repeat the applicable producer-boundary checks
  independently before substantive review and before any isolated Stage 1
  packet is dispatched.
- Keep the complete-plan and delivery-ledger rules in Planning and Exploration,
  keep delta archive applicability in Operations, and add only thin,
  authority-correct lifecycle invocations.
- Add focused conforming and nonconforming cases for canonical section
  placement, delta-operation classification, coherent delivery task units,
  later-lifecycle leakage, and review ordering. These cases protect the
  published instruction contract without claiming universal agent compliance.
- Preserve existing OpenSpec Status, Instructions, Show, validation, artifact
  paths, delta inventory, and nested-task mechanics instead of recreating
  them.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: Require a visible producer-side reconciliation of the
  complete first-plan artifacts, accepted-owner delta operations, and coherent
  delivery-only task units before checkpointing.
- `plan-review`: Require independent verification of those first-plan
  boundaries before substantive assessment or isolated review dispatch.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Canonical ownership and thin lifecycle routing are preserved

- **Check:** Inspect Planning and Exploration, Operations, Change Initiate,
  Plan Review, their direct links, and focused ownership tests.
- **Expected result:** Complete shared rules remain with their existing owners;
  lifecycle skills state only their local timing, action, consequence, and
  stop, with no new skill, schema, checklist artifact, or duplicate procedure.

#### Automated Evidence 2: Required planning objects are reconciled before review

- **Check:** Run focused conforming and nonconforming cases for missing,
  duplicate, misplaced, unreadable, shorthand-labeled, and correctly placed
  Documentation Plan and Evidence and Acceptance Plan objects.
- **Expected result:** Change Initiate cannot freeze a nonconforming first plan,
  and Plan Review repeats the deterministic check before substantive review or
  isolated dispatch.

#### Automated Evidence 3: Delta operations match accepted requirement ownership

- **Check:** Run representative cases for a genuine addition, complete
  modification, supported retirement or rename, and no specification change;
  exercise OpenSpec Show, direct accepted-scenario comparison, strict
  validation, and archive-applicability rehearsal.
- **Expected result:** The producer selects an operation from the intended
  archive effect rather than title similarity or validator success, preserves
  every still-valid accepted scenario, and fails closed on disagreement.

#### Automated Evidence 4: The task ledger reports truthful delivery work

- **Check:** Run focused cases for a coherent leaf task, materially independent
  work hidden in one checkbox, useful selective subtasks, a ceremonial parent
  checkbox, and review, acceptance, completion, archive, or roadmap work placed
  in `tasks.md`.
- **Expected result:** Each tracked checkbox can complete and be proved without
  leaving a materially independent part unfinished; selective subtasks remain
  available, and later lifecycle duties remain outside delivery.

#### Automated Evidence 5: The repository and distributed kit remain coherent

- **Check:** Run strict OpenSpec validation, focused and complete source tests,
  documentation and link checks, managed/distributed synchronization checks,
  distribution validation, and `git diff --check`.
- **Expected result:** The two capability deltas and their three modified
  requirements archive cleanly, and
  all affected source and distributed surfaces agree, with any unrelated
  baseline failure recorded rather than absorbed into this change.

### Human Acceptance

#### Human Acceptance 1: A post-delivery first plan reaches meaningful independent review

- **Observation or decision:** Inspect the first genuine substantive Change
  Initiate run performed after Item 5C is delivered.
- **Expected result:** The required sections are correctly placed and labeled,
  delta operations are reconciled against accepted owners and scenarios, the
  ledger contains coherent delivery-only work, and independent review does not
  need to correct those three defect classes.
- **Timing:** After Item 5C delivery and independent Change Review, when the
  first qualifying later initiation occurs. Preserve the obligation as pending
  if no such run has occurred. This Item 5C initiation is baseline evidence
  only and may separately inform Item 5B Human Acceptance 1.

#### Human Acceptance 2: The producer checks improve review focus without adding ceremony

- **Observation or decision:** Review the delivered rules, focused evidence,
  and one genuine governed first-plan result, then decide whether the producer
  boundary lets independent review concentrate on consequential choices.
- **Expected result:** The owner finds the plan-review handoff materially more
  reliable without a new artifact, stage, service, semantic classifier, or
  task-management system.
- **Timing:** After independent Change Review and any required remediation.

## Impact

The likely implementation surface is the canonical Planning and Exploration
complete-plan rule, thin Change Initiate and Plan Review instructions,
corresponding `change-initiation` and `plan-review` accepted contracts, focused
fixtures, directly affected generated or distributed copies, and only the
owner-facing guidance made inaccurate by the correction.

The change adds no skill, schema, checklist artifact, parser, semantic
classifier, task graph, review stage, registry, service, hook, or persistent
state. It does not activate or implement Item 5C, complete or accept Item 5B,
implement Items 6–8, broaden task hierarchy, or move semantic judgment out of
independent Plan Review. After this plan is reviewed, control returns to Item
5B Change Review; Item 5C execution remains unavailable until Item 5B is Done
and the owner separately invokes Change Execute.
