<!-- Generated from .openspec-kit/config/governance-qualification/rules.json; do not edit. -->
# Governance qualification rules

Contract `osgk-governance-qualification-report/v1` (version `1.0.0`) is generated from the plain-language rule manifest. Production observations are current-invocation only, use the four listed result classes, apply the three no-precedence identity comparisons, and follow the manifest's exhaustive failure mapping. The report is advisory: it does not establish phase, authority, approval, acceptance, quality, strategy, or readiness.

```mermaid
flowchart LR
  R[Explicit request] --> P[Existing OSGK preflight]
  P --> S[OpenSpec Status and Apply Instructions]
  S --> N[Neutral observations]
  N --> Q[plan-review.preflight rules]
  Q --> A[Advisory v1 report]
```

## Rule catalog

### `request-identity` — `request.identity`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve the explicit request without inferring authority. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `request.change`, `request.action`, `request.operation`, `request.frameRef`.
- **Value schema:** `{change:string,action:string,operation:string,frameRef:string}`.
- **Check / supplier:** `validated-request` through `caller`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Mechanical consequence:** Inspect the explicit request values.
- **Limitation:** Presence and syntax do not prove authority.
- **Excluded judgments:** `phase`, `authority`, `approval`, `readiness`.

### `openspec-runtime` — `openspec.runtime`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Report the admitted runtime identity. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `preflight.executable`, `preflight.version`, `preflight.requiredVersion`, `preflight.packageIdentity`, `preflight.repositoryIdentity`, `status.root.path`, `apply.root.path`.
- **Value schema:** `{executable:string,version:string,requiredVersion:string,packageIdentity:string,repositoryIdentity:string}`.
- **Check / supplier:** `preflight-runtime` through `osgk-preflight`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** No precedence: preserve all three identity observations and emit conflict on mismatch.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
- **Mechanical consequence:** Inspect the existing OSGK preflight diagnostic.
- **Limitation:** Runtime admission is not lifecycle admission.
- **Excluded judgments:** `authority`, `quality`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### `openspec-health` — `openspec.health`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve Doctor health and status. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `preflight.doctor.healthy`, `preflight.doctor.status`.
- **Value schema:** `{healthy:boolean,status:array}`.
- **Check / supplier:** `preflight-health` through `osgk-preflight`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Mechanical consequence:** Inspect the existing OSGK preflight diagnostic.
- **Limitation:** Health does not establish plan quality.
- **Excluded judgments:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### `openspec-schema` — `openspec.schema`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Report the selected schema identity. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `preflight.schema.name`, `preflight.schema.source`.
- **Value schema:** `{name:string,source:string}`.
- **Check / supplier:** `preflight-schema` through `osgk-preflight`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Resolve schema identity conflicts before relying on the packet.
- **Limitation:** Schema identity does not establish artifact quality.
- **Excluded judgments:** `quality`.

### `openspec-templates` — `openspec.templates`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve every schema template identity. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `preflight.templates`.
- **Value schema:** `object<string,{path:string,source:string}>`.
- **Check / supplier:** `preflight-templates` through `osgk-preflight`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Mechanical consequence:** Inspect missing template provenance.
- **Limitation:** Template identity does not validate authored content.
- **Excluded judgments:** `quality`.

### `change-identity` — `change.identity`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Compare explicit and supplier change identities without precedence. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `request.change`, `status.changeName`, `apply.changeName`.
- **Value schema:** `{requested:string,status:string,apply:string}`.
- **Check / supplier:** `compare-change-identity` through `caller,status,apply`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** No precedence: preserve all three identity observations and emit conflict on mismatch.
- **Canonical source:** [source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Mechanical consequence:** Resolve the identity conflict before relying on the packet.
- **Limitation:** Matching identity does not authorize an action.
- **Excluded judgments:** `authority`, `approval`.

### `plan-schema` — `plan.schema`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Compare schema identities without precedence. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `preflight.schema.name`, `status.schemaName`, `apply.schemaName`.
- **Value schema:** `{preflight:string,status:string,apply:string}`.
- **Check / supplier:** `compare-schema-identity` through `osgk-preflight,status,apply`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** No precedence: preserve all three identity observations and emit conflict on mismatch.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Resolve the schema conflict before relying on the packet.
- **Limitation:** Matching schema identity does not prove readiness.
- **Excluded judgments:** `readiness`.

### `plan-artifact-paths` — `plan.artifactPaths`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve schema-reported artifact paths opaquely. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.artifactPaths`.
- **Value schema:** `object`.
- **Check / supplier:** `status-artifact-paths` through `openspec-status`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Inspect the Status contract diagnostic.
- **Limitation:** Paths do not establish content quality.
- **Excluded judgments:** `quality`.

### `plan-artifacts` — `plan.artifacts`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve schema-reported artifacts and dependencies. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.artifacts`.
- **Value schema:** `array`.
- **Check / supplier:** `status-artifacts` through `openspec-status`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#preserve-the-generated-workflow-profile).
- **Mechanical consequence:** Inspect the Status contract diagnostic.
- **Limitation:** Artifact status does not establish semantic sufficiency.
- **Excluded judgments:** `quality`.

### `planning-complete` — `plan.isPlanningComplete`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Report the upstream planning-completion fact. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.isPlanningComplete`.
- **Value schema:** `boolean`.
- **Check / supplier:** `status-planning-complete` through `openspec-status`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Complete schema-required planning artifacts before substantive review.
- **Limitation:** True is structural only and does not prove readiness.
- **Excluded judgments:** `readiness`, `quality`.

### `plan-action-context` — `plan.actionContext`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve action context opaquely. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.actionContext`.
- **Value schema:** `object`.
- **Check / supplier:** `status-action-context` through `openspec-status`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Inspect the Status contract diagnostic.
- **Limitation:** Action context cannot grant authority.
- **Excluded judgments:** `authority`.

### `task-progress` — `tasks.progress`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve nested CLI progress. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `apply.progress`.
- **Value schema:** `object`.
- **Check / supplier:** `apply-progress` through `openspec-apply-instructions`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Progress is not acceptance.
- **Excluded judgments:** `acceptance`.

### `task-items` — `tasks.items`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Preserve CLI-reported tasks in order. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `apply.tasks`.
- **Value schema:** `array`.
- **Check / supplier:** `apply-tasks` through `openspec-apply-instructions`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Task text is not parsed or judged.
- **Excluded judgments:** `quality`.

### `task-state` — `tasks.state`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Report the upstream Apply state. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `apply.state`.
- **Value schema:** `string`.
- **Check / supplier:** `apply-state` through `openspec-apply-instructions`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Mechanical consequence:** Inspect the Apply Instructions diagnostic.
- **Limitation:** Apply state is not lifecycle readiness.
- **Excluded judgments:** `readiness`.

### `documentation-plan` — `planning.documentationPlan`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Check the exact required Documentation Plan heading. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.artifactPaths.design`, `design exact heading`.
- **Value schema:** `{artifactPath:string,heading:"## Documentation Plan",present:boolean}`.
- **Check / supplier:** `exact-documentation-plan-heading` through `schema-reported-design`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).
- **Mechanical consequence:** Add or correct the required structural object through the owning planning workflow.
- **Limitation:** Presence does not establish completeness or quality.
- **Excluded judgments:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).

### `evidence-acceptance-plan` — `planning.evidenceAcceptancePlan`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Check the exact required Evidence and Acceptance Plan heading. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.artifactPaths.proposal or design`, `proposal/design exact heading`.
- **Value schema:** `{artifactPath:string,heading:"## Evidence and Acceptance Plan",present:boolean}`.
- **Check / supplier:** `exact-evidence-acceptance-heading` through `schema-reported-proposal-or-design`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).
- **Mechanical consequence:** Add or correct the required structural object through the owning planning workflow.
- **Limitation:** Presence does not establish sufficiency or quality.
- **Excluded judgments:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).

### `reviewer-configuration` — `reviewer.configuration`

- **Applies to:** `plan-review.preflight`; contract `1.0.0`.
- **Purpose / first-slice use:** Validate an optional explicit isolated-reviewer configuration. Provide one admitted structural fact, diagnosis, blocker, or semantic boundary.
- **Inputs:** `status.artifactPaths.design`, `design exact Review configuration section`, `supportedReviewers`.
- **Value schema:** `{status:not-configured|supported|invalid,artifactPath:string,model:string|null,reasoning:string|null}`.
- **Check / supplier:** `exact-reviewer-configuration` through `schema-reported-design`.
- **Possible results:** `fact`, `unknown`, `conflict`, `deterministic_blocker`.
- **Precedence:** Use only the named authoritative supplier; no cross-source precedence applies.
- **Canonical source:** [source](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
- **Mechanical consequence:** Correct an explicit malformed or unsupported choice through the owning planning workflow.
- **Limitation:** Configuration does not select or dispatch a reviewer.
- **Excluded judgments:** `selection`, `dispatch`, `authority`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
