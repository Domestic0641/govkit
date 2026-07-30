# Feedback and corrections

Use this standard when owner input, reviewer feedback, or a delivery discovery
may require a correction. It owns protected approved-plan meaning, impact
reconciliation, correction classes, human judgment, durable response records,
and lifecycle correction routing.

The [governance contract](../GOVERNANCE.md) owns input classification,
mutation authority, scope, safety, and stops. The
[planning and exploration standard](planning-and-exploration.md) retains the
current independent-review method. Lifecycle skills own their local gates,
writes, validation, checkpoints, and handoffs.

## Protect the complete approved plan

Protected approved-plan meaning includes every settled consequential element:

- outcome, audience, requirements, and behavior;
- architecture, ownership, interfaces, state, and data flow;
- tools, packages, protocols, services, mechanisms, and dependencies;
- sequence, security, permissions, privacy, migration, and operations;
- failure, recovery, rollback, compatibility, and deployment;
- documentation ownership and workflow;
- validation, evidence, and acceptance;
- constraints, non-goals, assumptions, rationale, and rejected alternatives.

A correction is material when it changes a settled element and can materially
affect one or more of those consequences. A low-level choice deliberately left
open remains phase-owned discretion when credible alternatives are materially
equivalent.

Classify the result as:

- **No change:** the input does not warrant a correction.
- **Within-plan correction:** improves expression or aligns delivery with
  unchanged protected plan meaning and adds no material consequence.
- **Material plan change:** changes a settled consequential element and
  requires complete impact reconciliation and coherent Change Update before
  delivery aligns with it.
- **Strategic change:** changes a roadmap objective, item, sequence,
  dependency, boundary, or planned proof and routes to Roadmap Develop.
- **Independent outcome:** has its own present value, risk, proof, or
  safe-delivery boundary and routes to a separate change.

Whether the intended result changes is one consequence, not the complete
materiality test. Replacing a settled mechanism or package can preserve the
high-level result while changing dependency ownership, permissions,
compatibility, failure, recovery, proof, or acceptance.

## Reconcile the impact

Use the same analysis for possible material Feedback and Direction:

1. State the concern, requested change, or alternative.
2. Identify the approved decisions it may affect.
3. Recover relevant evidence, rationale, assumptions, constraints, and
   rejected paths.
4. Inspect current implementation and current primary evidence only where it
   can change the answer.
5. Trace every affected requirement, behavior, architecture, implementation,
   documentation, dependency, operation, security, migration, failure,
   recovery, rollback, validation, evidence, acceptance, roadmap, active-work,
   and risk surface.
6. Classify the result using the classes above.
7. Form one governing recommendation and exact lifecycle route.
8. Determine what current authority permits and what owner decision remains.
9. Produce the exact affected-surface set for mutation, validation, and later
   review.

The affected-surface set names the changed and directly affected:

- requirements and settled decisions;
- implementation and documentation;
- dependencies and operations;
- security, migration, failure, recovery, rollback, and risk;
- validation, evidence, and acceptance;
- roadmap trace and overlapping active work; and
- records and checkpoints that must remain coherent.

This documented list bounds authorized planning edits and identifies what
delivery, validation, evidence, and later review must reconsider. It is an
output of assessment before it becomes a mutation boundary.

Feedback stops after assessment and recommendation. Direction permits mutation
only when its exact result and material effects are already qualified and
current authority covers them. Material Direction normally returns for
approval after reconciliation. Another approval is unnecessary only when the
original Direction authorized the exact material result and complete sequence
and reconciliation exposes no new material choice, risk, effect, or scope.

## Decide whether owner judgment is required

Owner judgment is required only when all of these are true:

- evidence, requirements, standards, and existing owner decisions do not
  determine one authorized response;
- more than one credible response remains; and
- the choice can materially affect the outcome, scope, architecture,
  behavior, permissions, risk, external effects, proof, acceptance, or another
  consequential boundary.

A resolvable fact, a correction determined by an accepted rule, or an action
already covered by clear authority does not require the owner to decide it
again.

When judgment is required, present:

- the exact decision;
- credible options;
- material consequences and trade-offs;
- relevant evidence and uncertainty;
- one recommendation and its reason; and
- what remains blocked without the answer.

Record the owner's decision separately from feedback, reviewer advice, and the
governing recommendation.

## Record the response

Before execution, use `openspec/changes/<change>/plan-review.md` for material
human feedback about a complete plan and independent-review activity. Once
execution begins, use `findings.md` for material owner input or actionable
review findings and `evidence.md` for actual correction and validation proof.

Preserve the source and stable full label:

- `Feedback Item <number>` for owner or other supplied feedback;
- `Review Finding <number>` for an additional independent-review defect.

Each durable item records its source and checkpoint, input or finding,
evidence and assessment, governing disposition, recommendation, owner decision
when needed, exact affected-surface set, correction route, status, resolution,
validation, and limitations. The governing workflow writes the record.
Reviewers remain read-only.

## Route the correction

- **No plan or incomplete first plan:** Change Initiate retains planning
  ownership and its selected upstream artifact-creation workflow.
- **Complete pre-execution plan:** Change Update assesses or coherently edits
  the plan; direct Plan Review findings enter Update as Feedback.
- **Active unfinished execution:** Change Execute remains the parent. It
  assesses related input against the plan and delivery, applies only qualified
  within-plan implementation corrections, and embeds Change Update for every
  required planning edit.
- **Completed delivery awaiting assessment or review:** Change Review owns the
  read-only assessment and finding dispositions.
- **Implementation correction after completed delivery:** Change Review routes
  an authorized within-plan correction to Change Execute.
- **Planning correction after completed delivery:** Change Review routes
  through Change Update and then Change Execute when delivery must change.
- **Strategic change:** Roadmap Develop.
- **Independent outcome:** a separate change under its own authority.

Update returns a coherent correction checkpoint and the exact affected-surface
set to its planning, execution, or review parent. It does not certify its own
correction. Execution resumes only when the corrected plan is coherent and
applicable authority covers the remaining delivery.

Do not choose a route from conversation continuity alone. Use the confirmed
target, lifecycle position, protected plan meaning, authority, and checkpoint.

## Preserve current independent-review ownership

Independent-review output is Feedback. A reviewer finds problems, supplies
evidence or confidence, suggests a remedy, and returns a verdict. The reviewer
does not direct, disposition, approve, authorize, mutate, or write records.

The governing workflow verifies only the material claims needed, records
`accept`, `reject`, `defer`, or `pending owner decision`, forms its own
recommendation, and applies only authorized changes. Follow the
[single-round review rule](planning-and-exploration.md#prevent-recursive-independent-review);
review findings never trigger another independent reviewer.

This standard does not change current Plan Review or Change Review mechanics
or finding-disposition ownership. A separately invoked post-remediation Change
Review is a later lifecycle action, not recursive plan review.
