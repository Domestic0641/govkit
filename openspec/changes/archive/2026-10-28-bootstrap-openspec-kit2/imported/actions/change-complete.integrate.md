---
id: change-complete.integrate
title: "Complete the change"
workflow: change-complete
status: accepted
owner:
  - "Conflict or reserved publication"
routes:
  - id: completed
    to: done
    context: same
---
# Complete the change

## Purpose
Archive, integrate and publish accepted work, then close the tracked matter. One action under the single acceptance-and-completion approval.

## Invoked when
You have accepted the delivery and approved completion.

## Input
The acceptance record.

## On invocation
A new session opens on the completion profile, in the change's worktree.

## Facts
- The acceptance record and the commit it covers.
- The default branch tip and the remote.
- The publication policy.

## Rules
- `rule.git-lineage`: archive and checkpoint.
- `rule.integration-publication`: how to integrate and when publishing needs you.
- `rule.roadmap-items`: roadmap status is reconciled separately.

## Procedure
1. Check the acceptance covers the commit you're completing.
2. Sync specs, archive, validate, and commit (`complete:` checkpoint).
3. Integrate into the default branch by the configured route.
4. Publish as the policy allows.
5. If specs don't sync, integration conflicts, or the policy reserves this publication, **ask you**, showing exactly what's blocked.
6. Close the tracked matter.

## Dispositions
- **completed**: archived, integrated, published within policy, matter closed → done. Payload: default-branch commit and remote ref.

## Spec
### Requirement: Completion runs only from a resolved acceptance
The agent SHALL verify the acceptance entry resolves at the current checkpoint before any effect.

### Requirement: Specs are synced and the change archived in one checkpoint
Delta specifications SHALL be synced into accepted specifications, the change archived, validated and checkpointed; a sync conflict stops for the owner.

### Requirement: Integration follows the configured route and preserves history
The agent SHALL integrate by the configured route, never rewrite relied-upon commits, report conflicts rather than resolve them silently, and remove the change workspace after verification.

#### Scenario: Conflict with the default branch
- **WHEN** integration cannot apply cleanly
- **THEN** merge.conflict is emitted with the paths and nothing is forced

### Requirement: Publication obeys the policy and the matter is closed
The agent SHALL publish only what the policy permits, ask when it reserves publication, close the intake record with its reason, and leave roadmap reconciliation to Roadmap Develop.

#### Scenario: Balanced policy, ordinary change
- **WHEN** the policy permits publication of integrated changes
- **THEN** the remote is updated and the intake record reads closed

## Open questions
- None yet.
