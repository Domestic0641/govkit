## Why

The normal governed lifecycle is intentionally phase-separated, but that makes
a small, already-resolved change expensive when the owner wants one continuous
delivery action. The kit needs an explicitly chosen fast lane that preserves a
specific durable contract, independent verification, and final owner control
without repeating initiation, execution, review, and completion ceremony.

## Standalone Trace

- **Roadmap:** None — change-driven.
- **Dependency:** Implement `simplify-governance-controls` first so
  `change-fast` can consume global owner override, outcome-scoped remediation,
  proof-aware overlap, delivery-only task ledgers, and proportional acceptance
  rather than redefining them.
- **Outcome:** Add one explicitly authorized `change-fast` workflow that turns
  an agreed recommendation into a compact plan, implements it, dispatches
  independent review, remediates within the approved outcome, and returns once
  for owner satisfaction and archive authority.
- **Primary real-use scenario:** Use `change-fast` on a new non-roadmap
  surgical change whose recommendation names exact targets, current and
  required behavior, exclusions, and proof; observe plan, execution, and review
  checkpoints; then answer one satisfaction/archive question and verify
  synchronized specs plus archive.
- **Human acceptance:** The owner can explicitly enter the fast lane, inspect
  a recommendation nearly as specific as the task ledger, see that review came
  from a fresh pinned context, choose remediation or waiver, and retain final
  control over archive.
- **Non-goals:** Automatic fast-lane inference, ordinary roadmap delivery,
  removal of the normal lifecycle wrappers, a second OpenSpec artifact engine,
  automatic archive without owner satisfaction, or direct implementation from
  a vague chat idea.

## What Changes

- Add the governed `change-fast` skill and composite `fast change` phase.
- Require explicit invocation or direct approval of an exact `change-fast`
  offer; brainstorming alone never starts execution.
- Start vague requests in upstream Explore and require a recommendation
  contract whose “Specific Changes” entries are nearly the eventual task
  ledger: exact target, current behavior, required result, exclusions, and
  proof.
- Add a project-local and distributable `fast-change` OpenSpec schema with the
  artifact graph `proposal -> specs -> tasks`, omitting `design` because
  unresolved design makes a target ineligible for the fast lane.
- Compose only current upstream OpenSpec functions for schema discovery,
  artifact creation, Apply, Update, Verify, Sync, and Archive. Do not invoke or
  restate the governed `change-initiate`, `change-execute`, `change-review`, or
  `change-complete` wrappers.
- Dispatch a fresh read-only Codex subagent to verify the exact execution
  checkpoint; return remediation to the parent and re-dispatch a fresh reviewer
  after any correction.
- Create stable plan, execution, review, and completion checkpoints rather than
  committing every artifact edit or waiting until the entire action returns.
- After passing review, ask once whether the owner is satisfied and whether to
  sync/archive. Support remediation, leave-active, and explicit waiver
  dispositions.
- Allow an existing active change to enter the fast lane at its trustworthy
  current stage without changing its schema. Roadmap-linked changes remain
  ineligible by default; an exact global owner override may waive that
  protection but does not silently grant roadmap mutations.

## Capabilities

### New Capabilities

- `change-fast`: Defines recommendation qualification, explicit entry,
  compact-schema planning, upstream-only lifecycle composition, stable
  checkpoints, independent subagent review, bounded remediation, existing
  change entry, and the final satisfaction/archive gate.

### Modified Capabilities

- `governed-work`: Adds the composite `fast change` phase and its explicit
  entry and stage-reporting semantics.
- `distribution-boundary`: Distributes the new skill and only the project-local
  `fast-change` schema while keeping ordinary project OpenSpec maintenance
  state outside the kit payload.

## Impact

- Adds `.agents/skills/change-fast/SKILL.md`.
- Adds `openspec/schemas/fast-change/schema.yaml` and its proposal, spec, and
  tasks templates; the project default remains `spec-driven`.
- Updates `.openspec-kit/distribution.txt`, governance, documentation map,
  managed root routing, kit orientation, and accepted specifications.
- Must reconcile the active `add-documentation-management` plan's delivered
  skill count, documentation duties, and distribution wording before either
  overlapping implementation is finalized.
- Introduces no runtime service, dependency, controller, hidden phase state,
  automatic roadmap transition, or replacement for upstream OpenSpec
  mechanics.

## Approval Status

Pending. Invoking `change-execute add-change-fast-workflow` for this complete
unchanged checkpointed plan constitutes plan-and-execute approval.
