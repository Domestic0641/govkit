<!-- Generated from .openspec-kit/config/governance-qualification/rules.json; do not edit. -->
# Governance qualification fact catalog

This catalog defines the meaning, provenance, rationale, and limits of facts in contract `osgk-governance-qualification-report/v1` version `1.0.0`. It does not tell a lifecycle phase how to act on those facts. A future rule catalog may serve several lifecycle phases, and a lifecycle procedure may own narrower rules. No current Plan Review procedure consumes this report automatically.

Production observations are current-invocation only. The report is advisory: it does not establish phase, authority, approval, acceptance, quality, strategy, or readiness.

```mermaid
flowchart LR
  R[Explicit request] --> P[Existing OSGK preflight]
  P --> S[OpenSpec Status and Apply Instructions]
  S --> N[Neutral observations]
  N --> F[Fact definitions]
  F --> A[Advisory v1 report]
```

## Fact catalog

### Requested operation

- **Fact-definition ID:** `request-identity` (the v1 report retains this as `ruleId`).
- **Report field:** `request.identity`.
- **Meaning and rationale:** Preserve the explicit request without inferring authority.
- **Provenance:** Read `request.change`, `request.action`, `request.operation`, `request.frameRef` through `caller`; validate with `validated-request`. [Canonical source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Value shape:** `{change:string,action:string,operation:string,frameRef:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the explicit request values.
- **Limitation:** Presence and syntax do not prove authority.
- **Does not decide:** `phase`, `authority`, `approval`, `readiness`.

### OpenSpec runtime identity

- **Fact-definition ID:** `openspec-runtime` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.runtime`.
- **Meaning and rationale:** Report the admitted runtime identity.
- **Provenance:** Read `preflight.executable`, `preflight.version`, `preflight.requiredVersion`, `preflight.packageIdentity`, `preflight.repositoryIdentity`, `status.root.path`, `apply.root.path` through `osgk-preflight`; validate with `preflight-runtime`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
- **Value shape:** `{executable:string,version:string,requiredVersion:string,packageIdentity:string,repositoryIdentity:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Inspect the existing OSGK preflight diagnostic.
- **Limitation:** Runtime admission is not lifecycle admission.
- **Does not decide:** `authority`, `quality`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### OpenSpec health

- **Fact-definition ID:** `openspec-health` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.health`.
- **Meaning and rationale:** Preserve Doctor health and status.
- **Provenance:** Read `preflight.doctor.healthy`, `preflight.doctor.status` through `osgk-preflight`; validate with `preflight-health`. [Canonical source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Value shape:** `{healthy:boolean,status:array}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the existing OSGK preflight diagnostic.
- **Limitation:** Health does not establish plan quality.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### OpenSpec schema

- **Fact-definition ID:** `openspec-schema` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.schema`.
- **Meaning and rationale:** Report the selected schema identity.
- **Provenance:** Read `preflight.schema.name`, `preflight.schema.source` through `osgk-preflight`; validate with `preflight-schema`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `{name:string,source:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Resolve schema identity conflicts before relying on the packet.
- **Limitation:** Schema identity does not establish artifact quality.
- **Does not decide:** `quality`.

### OpenSpec templates

- **Fact-definition ID:** `openspec-templates` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.templates`.
- **Meaning and rationale:** Preserve every schema template identity.
- **Provenance:** Read `preflight.templates` through `osgk-preflight`; validate with `preflight-templates`. [Canonical source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Value shape:** `object<string,{path:string,source:string}>`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect missing template provenance.
- **Limitation:** Template identity does not validate authored content.
- **Does not decide:** `quality`.

### Change identity agreement

- **Fact-definition ID:** `change-identity` (the v1 report retains this as `ruleId`).
- **Report field:** `change.identity`.
- **Meaning and rationale:** Compare explicit and supplier change identities without precedence.
- **Provenance:** Read `request.change`, `status.changeName`, `apply.changeName` through `caller,status,apply`; validate with `compare-change-identity`. [Canonical source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Value shape:** `{requested:string,status:string,apply:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Resolve the identity conflict before relying on the packet.
- **Limitation:** Matching identity does not authorize an action.
- **Does not decide:** `authority`, `approval`.

### Plan schema agreement

- **Fact-definition ID:** `plan-schema` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.schema`.
- **Meaning and rationale:** Compare schema identities without precedence.
- **Provenance:** Read `preflight.schema.name`, `status.schemaName`, `apply.schemaName` through `osgk-preflight,status,apply`; validate with `compare-schema-identity`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `{preflight:string,status:string,apply:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Resolve the schema conflict before relying on the packet.
- **Limitation:** Matching schema identity does not prove readiness.
- **Does not decide:** `readiness`.

### Plan artifact paths

- **Fact-definition ID:** `plan-artifact-paths` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.artifactPaths`.
- **Meaning and rationale:** Preserve schema-reported artifact paths opaquely.
- **Provenance:** Read `status.artifactPaths` through `openspec-status`; validate with `status-artifact-paths`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Status contract diagnostic.
- **Limitation:** Paths do not establish content quality.
- **Does not decide:** `quality`.

### Plan artifacts and dependencies

- **Fact-definition ID:** `plan-artifacts` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.artifacts`.
- **Meaning and rationale:** Preserve schema-reported artifacts and dependencies.
- **Provenance:** Read `status.artifacts` through `openspec-status`; validate with `status-artifacts`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#preserve-the-generated-workflow-profile).
- **Value shape:** `array`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Status contract diagnostic.
- **Limitation:** Artifact status does not establish semantic sufficiency.
- **Does not decide:** `quality`.

### Planning completion

- **Fact-definition ID:** `planning-complete` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.isPlanningComplete`.
- **Meaning and rationale:** Report the upstream planning-completion fact.
- **Provenance:** Read `status.isPlanningComplete` through `openspec-status`; validate with `status-planning-complete`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `boolean`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Complete schema-required planning artifacts before substantive review.
- **Limitation:** True is structural only and does not prove readiness.
- **Does not decide:** `readiness`, `quality`.

### Plan action context

- **Fact-definition ID:** `plan-action-context` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.actionContext`.
- **Meaning and rationale:** Preserve action context opaquely.
- **Provenance:** Read `status.actionContext` through `openspec-status`; validate with `status-action-context`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Status contract diagnostic.
- **Limitation:** Action context cannot grant authority.
- **Does not decide:** `authority`.

### Task progress

- **Fact-definition ID:** `task-progress` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.progress`.
- **Meaning and rationale:** Preserve nested CLI progress.
- **Provenance:** Read `apply.progress` through `openspec-apply-instructions`; validate with `apply-progress`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Progress is not acceptance.
- **Does not decide:** `acceptance`.

### Task items

- **Fact-definition ID:** `task-items` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.items`.
- **Meaning and rationale:** Preserve CLI-reported tasks in order.
- **Provenance:** Read `apply.tasks` through `openspec-apply-instructions`; validate with `apply-tasks`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `array`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Task text is not parsed or judged.
- **Does not decide:** `quality`.

### Apply task state

- **Fact-definition ID:** `task-state` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.state`.
- **Meaning and rationale:** Report the upstream Apply state.
- **Provenance:** Read `apply.state` through `openspec-apply-instructions`; validate with `apply-state`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `string`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Apply state is not lifecycle readiness.
- **Does not decide:** `readiness`.

### Documentation Plan presence

- **Fact-definition ID:** `documentation-plan` (the v1 report retains this as `ruleId`).
- **Report field:** `planning.documentationPlan`.
- **Meaning and rationale:** Check the exact required Documentation Plan heading.
- **Provenance:** Read `status.artifactPaths.design`, `design exact heading` through `schema-reported-design`; validate with `exact-documentation-plan-heading`. [Canonical source](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).
- **Value shape:** `{artifactPath:string,heading:"## Documentation Plan",present:boolean}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Add or correct the required structural object through the owning planning workflow.
- **Limitation:** Presence does not establish completeness or quality.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).

### Evidence and Acceptance Plan presence

- **Fact-definition ID:** `evidence-acceptance-plan` (the v1 report retains this as `ruleId`).
- **Report field:** `planning.evidenceAcceptancePlan`.
- **Meaning and rationale:** Check the exact required Evidence and Acceptance Plan heading.
- **Provenance:** Read `status.artifactPaths.proposal or design`, `proposal/design exact heading` through `schema-reported-proposal-or-design`; validate with `exact-evidence-acceptance-heading`. [Canonical source](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).
- **Value shape:** `{artifactPath:string,heading:"## Evidence and Acceptance Plan",present:boolean}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Add or correct the required structural object through the owning planning workflow.
- **Limitation:** Presence does not establish sufficiency or quality.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).

### Reviewer configuration

- **Fact-definition ID:** `reviewer-configuration` (the v1 report retains this as `ruleId`).
- **Report field:** `reviewer.configuration`.
- **Meaning and rationale:** Validate an optional explicit isolated-reviewer configuration.
- **Provenance:** Read `status.artifactPaths.design`, `design exact Review configuration section`, `supportedReviewers` through `schema-reported-design`; validate with `exact-reviewer-configuration`. [Canonical source](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
- **Value shape:** `{status:not-configured|supported|invalid,artifactPath:string,model:string|null,reasoning:string|null}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Correct an explicit malformed or unsupported choice through the owning planning workflow.
- **Limitation:** Configuration does not select or dispatch a reviewer.
- **Does not decide:** `selection`, `dispatch`, `authority`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
