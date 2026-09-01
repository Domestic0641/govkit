## Context

The accepted improvement-reporting contract currently treats one open draft pull request as both a temporary review vehicle and a durable prerequisite for every later enhancement. The shared standard, owner guide, and focused structural test repeat that assumption. See [proposal.md](proposal.md) for the resulting failure.

## Goals / Non-Goals

**Goals:**

- Make canonical packet identity the durable enhancement prerequisite.
- Select either the existing open intake or a new enhancement intake with one small conditional rule.
- Keep local capture authority separate from push and pull-request authority.

**Non-Goals:**

- Tracking historical pull-request lineage or packet generations.
- Reopening merged or closed pull requests.
- Changing packet identity, disposition, advisory status, or remote authorization.
- Adding automation beyond the existing written procedure and structural tests.

## Decisions

### Use current canonical state, not historical intake state

Exactly one canonical active packet establishes the enhancement target. The workflow still searches for a matching open draft pull request to detect concurrent work: one match is reused, no match creates a new intake, and multiple or conflicting matches stop.

This keeps the existing single-identity and conflict controls without requiring a temporary review object to remain open indefinitely. Reopening old pull requests or adding intake-lineage metadata would introduce state that the decision does not need.

### Preserve the dedicated-branch boundary

The correction does not authorize writes to the default branch. A later enhancement starts from the current canonical default branch on a new dedicated branch when no open intake exists. The existing local-write confirmation and separate remote-effect approvals continue to apply.

### Change only canonical owners and direct consumers

Implementation will update the accepted specification, the shared procedure, its owner-facing guide, and focused assertions that encode the former prerequisite. Distributed copies will be kept consistent only where they are canonical payload surfaces already owned by this repository.

## Risks / Trade-offs

- **Concurrent enhancement work could create duplicate branches** → Continue checking for matching open draft pull requests and stop on multiple or conflicting matches before writing.
- **Simplified wording could accidentally imply direct default-branch capture** → Retain the explicit dedicated-branch and no-default-branch-intake requirements.
- **A broad rewrite could disturb misroute and remote-approval safeguards** → Modify only the enhancement candidate-selection sentences and directly coupled scenarios/tests.
