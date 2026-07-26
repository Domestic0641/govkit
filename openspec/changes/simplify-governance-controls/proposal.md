## Why

The current lifecycle can turn a bounded correction into repeated approvals,
ceremonial task state, and impossible completion gates. The owner also lacks
one explicit, truthful way to waive a repository-governance protection, even
when the requested effect and accepted risk are unambiguous.

## Standalone Trace

- **Roadmap:** None — change-driven.
- **Outcome:** Make shared governance proportional and owner-controllable
  without weakening scope visibility, evidence honesty, or independent review
  by default.
- **Primary real-use scenario:** Re-run the decision path exposed by
  `repair-roadmap-transition-recovery`: one exact owner instruction can
  authorize all outcome-preserving corrections, lifecycle work is not counted
  as unfinished implementation, proof overlap is detected before concurrent
  work invalidates evidence, acceptance is proportionate, and an explicit
  owner waiver can complete the repository lifecycle without being recorded as
  a fabricated pass.
- **Human acceptance:** The owner can identify what remains mandatory by
  default, invoke one precise override when desired, and see an honest
  `passed`, `delegated`, `not applicable`, or `waived` disposition for each
  acceptance or review obligation.
- **Non-goals:** Bypassing platform or system safety, fabricating evidence,
  granting authority over external systems or third parties, eliminating
  independent review as the default, weakening exact scope, or implementing a
  new fast-delivery workflow.

## What Changes

- Give an explicit owner instruction precedence over any repository-governance
  barrier when it names the target, desired effect, and protection being
  waived; record the result as `waived`, never falsely as `passed`.
- Make approval outcome-scoped: one approval covers mechanically necessary,
  outcome-preserving corrections within the approved surfaces and their
  required consumers, while a new outcome or material consequence still stops
  for a decision.
- Keep `tasks.md` limited to implementation, required documentation, cleanup,
  validation, and evidence work. Review, acceptance, completion, archive, and
  successor transitions remain lifecycle state in their owning phase or a
  proportionate linked support record.
- Treat both the write set and the proof-dependency set as overlap. Requalify
  when concurrent work changes evidence on which an honest completion claim
  depends.
- Make human acceptance proportional to observable risk and allow explicit
  `passed`, `delegated`, `not applicable`, or `waived` dispositions instead of
  enforcing a fixed sequence of ceremonial confirmations.
- Reconcile the shared contract through governance, standards, lifecycle
  skills, and accepted specifications without copying the full rule into every
  consumer.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Adds global repository-governance override precedence,
  outcome-scoped approval, implementation-only task ledgers, proof-dependency
  overlap, and truthful obligation dispositions.
- `change-initiation`: Plans exact implementation work without encoding later
  lifecycle duties as incomplete tasks and resolves proof dependencies before
  apply-readiness.
- `change-execution`: Allows in-scope outcome-preserving corrections under the
  existing approval and preserves task/evidence boundaries.
- `change-update`: Distinguishes material plan changes from mechanically
  necessary coherence corrections already covered by outcome-scoped approval.
- `change-review`: Applies proportional acceptance, bounded remediation, and
  truthful pass or waiver handling.
- `change-completion`: Honors an exact owner override of repository guards,
  consumes proportional acceptance dispositions, and never equates a waiver
  with a passing review.

## Impact

- Revises `.openspec-kit/GOVERNANCE.md`, the operations, change-boundary, and
  testing/evidence standards, and only the lifecycle skill procedures that
  consume the changed shared rules.
- Revises six accepted capabilities through delta specifications and updates
  concise human orientation only where discoverability requires it.
- Must reconcile with the active `add-documentation-management` plan before
  execution because both changes affect lifecycle wrappers, specifications,
  acceptance, and task/evidence responsibilities.
- Introduces no controller, policy engine, hidden state, application runtime,
  external dependency, destructive authority, or automatic lifecycle
  execution.

## Approval Status

Pending. Invoking `change-execute simplify-governance-controls` for this
complete unchanged checkpointed plan constitutes plan-and-execute approval.
