## Why

The current lifecycle can turn a small correction into several approval stops
and can make finished delivery work look unfinished because review or archive
has not happened yet. It also lacks a clear, honest way for the repository
owner to waive a governance check for one named result.

## Roadmap Trace

- **Roadmap:** [`OpenSpec Governance Kit v1 roadmap`](../../../roadmaps/openspec-governance-kit-v1-roadmap.md),
  item 4, **Simplify governance controls**.
- **Outcome:** Make governance match the work and risk and let the owner
  control it directly, while keeping the approved limits clear, evidence
  honest, and independent review as the default.
- **Primary real-use scenario:** Re-run the decision path exposed by
  `repair-roadmap-transition-recovery`: one exact owner instruction can
  cover all corrections needed to produce the already approved result.
  Delivery work should not remain open only because review or archive is still
  pending. Concurrent work that could make existing evidence unreliable
  should trigger the smallest necessary recheck. An explicit waiver should be
  recorded as a waiver, never as a pass.
- **Human acceptance:** The owner can tell which checks still apply, waive a
  named check when desired, and see one honest result for each review or
  acceptance obligation: `passed`, `delegated`, `not applicable`, or `waived`.
- **Dependencies:** The accepted and archived governance-core, planning,
  delivery, and transition-recovery changes.
- **Sequence:** This change must be accepted before
  `add-documentation-management`, which must be accepted before
  `add-change-fast-workflow`.
- **Non-goals:** Bypassing platform or system safety, fabricating evidence,
  granting authority over external systems or third parties, eliminating
  independent review as the default, allowing work outside the approved result
  and files, or implementing a new fast-delivery workflow.

## What Changes

- Let an exact owner instruction override a repository-governance check when
  it names the target, requested result, and check being waived. Record the
  result as `waived`, never falsely as `passed`.
- Let one approval cover corrections needed to produce the same approved
  result within the listed files and directly related rules. Stop when a
  correction would create a new result or an important new effect or risk.
- Keep `tasks.md` limited to implementation, required documentation, cleanup,
  validation, and evidence work. Review, acceptance, completion, archive, and
  successor transitions remain with the workflows that perform them or in a
  short linked record.
- Check for overlap in both the files an action changes and the files or state
  its evidence relies on. Re-run affected checks when concurrent work makes
  that evidence unreliable.
- Match human acceptance to visible risk and record each obligation as
  `passed`, `delegated`, `not applicable`, or `waived` instead of requiring a
  fixed series of confirmations.
- Define each shared rule once in governance or a shared standard. Keep the
  lifecycle skills short and consistent by linking to those rules.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Adds exact owner waivers, approval that covers corrections
  needed for the same result, delivery-only task lists, evidence-aware overlap
  checks, and honest final results for review and acceptance obligations.
- `change-initiation`: Plans delivery work only and identifies the files and
  state that its evidence depends on before the plan is ready to execute.
- `change-execution`: Uses the existing approval for corrections needed to
  deliver the same result and keeps tasks separate from later workflow work.
- `change-update`: Separates plan wording fixes required by an authorized
  correction from changes that introduce a new result or important effect.
- `change-review`: Matches acceptance to visible risk, routes in-scope
  corrections directly, and records passes and waivers honestly.
- `change-completion`: Honors an exact owner waiver of repository checks, uses
  the recorded acceptance results, and never treats a waiver as a passing
  review.

## Impact

- Revises `.openspec-kit/GOVERNANCE.md`, the operations, change-boundary, and
  testing/evidence standards, and only the lifecycle skills that use the
  changed shared rules.
- Revises six accepted capabilities through delta specifications and updates
  concise human guidance only where people need it to find the changed rules.
- Must preserve the accepted transition-recovery behavior.
- Must execute before `add-documentation-management`; that later change will
  build its documentation duties on these accepted rules.
- Must be accepted before `add-change-fast-workflow`, which will use these
  rules rather than redefine them.
- Introduces no controller, policy engine, hidden state, application runtime,
  external dependency, destructive authority, or automatic lifecycle
  execution.

## Plan Update

- **Reason:** The owner requested a full plain-language review after finding
  terms such as “shared control contract,” “proof dependencies,” and
  “synchronized guidance” difficult to understand.
- **Approved revision:** Rewrite the proposal, design, tasks, and six delta
  specifications in direct language without changing their intended behavior.
  Replace the stale standalone trace with roadmap item 4 and record the
  accepted transition-recovery dependency and the documentation/fast-workflow
  sequence.
- **Permission:** Plan only. This update does not authorize implementation.

## Approval Status

Pending. Invoking `change-execute simplify-governance-controls` for this
complete unchanged checkpointed plan constitutes plan-and-execute approval.
