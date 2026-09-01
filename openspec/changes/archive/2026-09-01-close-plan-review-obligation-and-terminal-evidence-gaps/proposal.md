## Why

A plan passed stable review even though it lacked two mandatory planning objects, described recovery too loosely, and summarized reused prerequisite evidence from a favorable intermediate state rather than its authoritative failed-and-waived terminal disposition. Change Initiate and Plan Review need explicit, non-vacuous checks so owners can rely on a complete plan and a truthful evidence history before execution.

## What Changes

- Require Change Initiate to verify that every first plan contains its mandatory Documentation Plan and Evidence and Acceptance Plan, including the stable labels required by evidence policy.
- Require Plan Review to reject a complete-plan candidate when either mandatory object or its required obligations is absent, rather than treating an empty set as reviewed.
- Apply finite-recovery review by semantic effect, including repair, correction, rerun, replacement, continuation, and successor paths, rather than only paths called retries.
- Require reused prerequisite evidence to identify and reconcile its authoritative terminal disposition, later review, waiver, completion, archive, and bounded supplements before its summary can support planning or stability.
- Add focused lifecycle-plan fixtures for missing mandatory objects, aliased recovery paths, and favorable intermediate summaries that conflict with terminal evidence.
- Keep the correction within existing lifecycle consumers and focused tests; do not add a phase, universal plan parser, keyword-only validator, schema extension, evidence judge, or adaptive recovery authority.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Make first-plan completeness and reused-prerequisite terminal reconciliation explicit Change Initiate obligations.
- `plan-review`: Make mandatory-object checks non-vacuous, apply recovery checks by effect, and require terminal-evidence reconciliation before stability.

## Impact

The change is expected to update the canonical governed-work and Plan Review requirements, the Change Initiate and Plan Review skills, directly related reusable standards only where canonical ownership requires it, and focused tests. It changes governance behavior but introduces no new OpenSpec schema, phase, runtime dependency, public API, deployment effect, or roadmap lifecycle effect.

The owner approved this standalone plan after being informed that the active deterministic-governance roadmap explicitly separates this defect from its task-contract work. The archived improvement packet remains advisory support; this proposal and its delta specifications will own the change requirements.

## Evidence and Acceptance Plan

### Automated Evidence 1: Mandatory plan structure fails closed

Run focused lifecycle-owned checks against the schema-reported design and proposal paths. The expected result is that Change Initiate and Plan Review explicitly reject absent, duplicate, misplaced, unreadable, or structurally incomplete Documentation Plan and Evidence and Acceptance Plan objects, while preserving policy-compliant stable labels and inapplicability. These checks prove the durable lifecycle contract and representative structure only, not universal interpretation or semantic plan quality. The optional Governance Qualification report remains advisory and unchanged.

### Automated Evidence 2: Lifecycle contracts cover recovery by effect

Run focused static requirement, skill, and canonical-link checks using representative recovery terms such as repair, correction, rerun, replacement, continuation, redrive, and successor. The expected result is that Change Initiate and Plan Review direct every operationally equivalent path to the one finite-recovery owner or an explicit terminal no-recovery stop. These checks prove the durable consumer contract and links, not universal agent interpretation of arbitrary prose.

### Automated Evidence 3: Terminal-evidence lookup is bounded and truthful

Run focused static contract checks for the lookup start, direct-link boundary, source ownership, terminal-disposition preservation, bounded supplements, separate current authority, conflict stop, and prohibition on unconstrained historical search. Exercise any deterministic helper only against its intentionally structured inputs. The expected result is a complete executable contract for representative cases; no fixture is represented as an automatic semantic evidence judge.

### Automated Evidence 4: Existing lifecycle contracts remain coherent

Run strict OpenSpec validation, direct archive-applicability comparison for every modified requirement and accepted scenario, the affected Governance Kit test suite, generated-projection and distribution checks where applicable, focused link checks, and `git diff --check`. The expected result is that accepted specifications, lifecycle skills, canonical standards, and focused tests agree without adding a parser, schema extension, new phase, or generalized evidence machinery.

### Human Acceptance 1: Maintainer confirms representative semantic behavior

After independent Change Review, the owner or delegated maintainer reviews the resulting skill behavior, requirements, and representative plan scenarios. Acceptance requires observing that an aliased recovery path is challenged by operational effect, an intermediate favorable prerequisite summary cannot override terminal failure or an archive-only waiver, current authority remains separate from historical evidence, and the correction remains proportional. This bounded observation does not establish universal interpretation and cannot replace Automated Evidence 1–4.
