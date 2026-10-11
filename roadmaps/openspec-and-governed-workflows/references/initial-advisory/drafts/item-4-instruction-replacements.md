# Item 4 — candidate post-upgrade instruction replacements

These are newly reconciled section candidates, based on the preserved V5 wording. They are not approved patches and must be shown against the actual accepted post-upgrade source. The full original V5 remains unchanged. Preserve unrelated text, newer accepted requirements and valid links.

## A. Change Boundaries — replace OBJECTIVE only

Target: `.openspec-kit/standards/change-boundaries.md`, step 1 in “Choose the minimum sufficient result.”

> 1. **OBJECTIVE:** Identify the underlying need, governing roadmap or standalone objective, current change boundary, and result needed now. When the ambition or success criteria are unclear, help the owner identify a first useful complete outcome, how to demonstrate its value, and what counts as done. Use known context; ask only consequential questions.

This retains V5’s settled drafting substance. Do not rewrite BASELINE, CHALLENGE or RECONCILE merely to fit this addition.

## B. Planning and Exploration — replace the complete overlapping task section

Target: `.openspec-kit/standards/planning-and-exploration.md`, existing delivery-task coherence passage. Preserve the separate settled-realization section immediately after it.

### Structure delivery tasks

Use OpenSpec’s numbered task groups for multi-step work. Name each group for a coherent, verifiable working result or necessary prerequisite. Complete the tests and documentation its work needs within that group. Add a separate integration task only when the combined result needs further proof.

Each tracked checkbox, including an indented subtask, owns one independently completable and verifiable result. Split materially distinct work. State the deliverable, simplest faithful check and expected result, or give an exact local design or evidence reference that supplies them. Existing evidence or inspection may suffice. Reserve parent checkboxes for genuine integration or closure, not summaries of their children.

Groups can support bounded delegation without requiring one agent context or a fixed nesting depth. Keep independent review, finding disposition, Human Acceptance, completion, archive and roadmap transitions outside the delivery ledger. Execute may prepare review evidence, but must not request, infer or record the owner’s Human Acceptance.

### Plan for fast feedback and anticipated effects

Order work so a small faithful working path can be checked early. Keep routine build–check–fix cycles short; run expensive suites and operational checks when the affected work is ready and their evidence is needed. Do not delay a check needed for a material integration risk, safety or permission. Define required proof without unnecessarily fixing incidental test, fixture or debugging methods.

Where delivery foreseeably needs sensitive access, downloads, paid calls, external changes or production operations, identify the effects, targets, limits, safeguards and stop or recovery conditions in the existing plan. Distinguish effects that could receive one bounded approval at Execute entry from those needing a later decision. Planning proposes these boundaries; it grants no permission.

**Changes from V5:** refers to native numbered groups instead of repeating exact syntax; retains hierarchy, task proof, group-owned tests/docs and lifecycle boundaries; explicitly includes downloads from the owner’s supplemental instructions; removes the repeated intermediate-results/acceptance sentence because group/lifecycle boundaries already state it. These are editorial/coverage recommendations for owner review, not a claim that different wording has already been accepted.

## C. Change Initiate — two point-of-use instructions

At “Develop the intended planning meaning,” immediately after establishing the owner-visible outcome and boundaries:

> Apply Change Boundaries’ OBJECTIVE step during this conversation, before treating an ambitious proposed solution as the settled change outcome.

At the current task-authoring step:

> Apply Planning’s [delivery-task structure](../../../.openspec-kit/standards/planning-and-exploration.md#structure-delivery-tasks) and [fast-feedback/effect guidance](../../../.openspec-kit/standards/planning-and-exploration.md#plan-for-fast-feedback-and-anticipated-effects) when authoring `tasks.md`. Keep the required settled design and evidence references with each task.

Check relative paths and section anchors in their actual target file. These are short invocations, not an additional readiness checklist or gate. Preserve the current source-to-accepted-spec reconciliation and other intervening accepted changes.

## D. Native `openspec/config.yaml` — residual rule, not a duplicate framework

Use the adjoining YAML fragment only after the adopted upstream schema and actual installed config are inspected. Merge into existing `rules.tasks`; do not replace unrelated schema/context/rules. It replaces overlapping historic bridge rules only if they were actually installed. It is not a command to create a custom schema or distribute consumer configuration.

The proposed residual instruction points the artifact author to the canonical OSGK sections. This is a request for the agent to apply local guidance, not an automatic CLI include operation. Verify that the generated task plan actually reflects it.

A smaller no-config-delta can be proposed only if the native workflow plus existing wrapper proves the same behaviour and that narrower plan is explicitly accepted. Do not silently omit this surface after the owner specifically requested native OpenSpec task-authoring guidance.

## E. Delivery fidelity

Before finalizing Item 4, preserve this accepted draft and original V5 locally, produce exact current-source redlines for the changed full documents where needed, and map every implementing task to its target and governing draft portion. Keep original-to-new rationale in the existing design/support record. No generated OpenSpec skill or AGENTS rewrite is proposed.
