<!-- Generated from .openspec-kit/config/governance-qualification/rules.json; do not edit. -->
# Governance qualification fact catalog

This catalog defines the meaning, provenance, rationale, and limits of facts in contract `osgk-governance-qualification-report/v1` version `1.0.0`. It does not tell a lifecycle phase how to act on those facts. Change Initiate and Plan Review consume these structural facts before checkpointing or substantive review; each lifecycle procedure still owns semantic judgment and routing.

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
- **Meaning and rationale:** Identify the exact change and operation the caller asked to examine so governed work does not silently switch targets.
- **Provenance:** Read `request.change`, `request.action`, `request.operation`, `request.frameRef` through `caller`; validate with `validated-request`. [Canonical source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Value shape:** `{change:string,action:string,operation:string,frameRef:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use these values to confirm that later observations concern the intended request and investigate any mismatch.
- **Limitation:** A well-formed request identifies intent only; it does not supply authority, approval, phase, or readiness.
- **Does not decide:** `phase`, `authority`, `approval`, `readiness`.

### OpenSpec runtime identity

- **Fact-definition ID:** `openspec-runtime` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.runtime`.
- **Meaning and rationale:** Show which OpenSpec executable and version produced the structural observations so incompatible tooling is not mistaken for project state.
- **Provenance:** Read `preflight.executable`, `preflight.version`, `preflight.requiredVersion`, `preflight.packageIdentity`, `preflight.repositoryIdentity`, `status.root.path`, `apply.root.path` through `osgk-preflight`; validate with `preflight-runtime`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
- **Value shape:** `{executable:string,version:string,requiredVersion:string,packageIdentity:string,repositoryIdentity:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Compare the observed identity with the required runtime and use the existing OSGK preflight diagnostic to resolve a mismatch.
- **Limitation:** A compatible runtime proves only tool admission; it does not admit any lifecycle action or establish plan quality.
- **Does not decide:** `authority`, `quality`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### OpenSpec health

- **Fact-definition ID:** `openspec-health` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.health`.
- **Meaning and rationale:** Show whether OpenSpec Doctor found the selected project root healthy enough for structured diagnostics, preventing silent reliance on a broken supplier.
- **Provenance:** Read `preflight.doctor.healthy`, `preflight.doctor.status` through `osgk-preflight`; validate with `preflight-health`. [Canonical source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Value shape:** `{healthy:boolean,status:array}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** If health is false or unclear, inspect the preserved Doctor status through the existing OSGK preflight diagnostic before relying on dependent facts.
- **Limitation:** Tool and project health do not establish plan quality, lifecycle readiness, or authority.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/docs/openspec-integration.md#troubleshoot-safely).

### OpenSpec schema

- **Fact-definition ID:** `openspec-schema` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.schema`.
- **Meaning and rationale:** Identify the workflow schema that defines the plan's artifact model so consumers interpret its structure against the correct contract.
- **Provenance:** Read `preflight.schema.name`, `preflight.schema.source` through `osgk-preflight`; validate with `preflight-schema`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `{name:string,source:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the identity to select the matching schema expectations and resolve any cross-source conflict before relying on the packet.
- **Limitation:** Knowing the schema does not establish that authored artifacts are complete, sufficient, or ready.
- **Does not decide:** `quality`.

### OpenSpec templates

- **Fact-definition ID:** `openspec-templates` (the v1 report retains this as `ruleId`).
- **Report field:** `openspec.templates`.
- **Meaning and rationale:** Identify the resolved templates behind each schema artifact so consumers can trace the structural form expected from the installed workflow.
- **Provenance:** Read `preflight.templates` through `osgk-preflight`; validate with `preflight-templates`. [Canonical source](../../../.openspec-kit/standards/operations-and-handoffs.md#use-structured-openspec-diagnostics).
- **Value shape:** `object<string,{path:string,source:string}>`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Inspect missing or unexpected template provenance before using template-based structural assumptions.
- **Limitation:** Template identity describes an authoring source; it does not validate the content or judgment in an artifact.
- **Does not decide:** `quality`.

### Change identity agreement

- **Fact-definition ID:** `change-identity` (the v1 report retains this as `ruleId`).
- **Report field:** `change.identity`.
- **Meaning and rationale:** Show whether the caller, Status, and Apply Instructions all refer to the same change, preventing evidence from different targets being combined.
- **Provenance:** Read `request.change`, `status.changeName`, `apply.changeName` through `caller,status,apply`; validate with `compare-change-identity`. [Canonical source](../../../.openspec-kit/GOVERNANCE.md#understand-the-governed-frame).
- **Value shape:** `{requested:string,status:string,apply:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Treat any disagreement as an unresolved identity conflict and establish the correct target before relying on the packet.
- **Limitation:** Agreement identifies one change only; it does not authorize work or prove that the change is ready.
- **Does not decide:** `authority`, `approval`.

### Plan schema agreement

- **Fact-definition ID:** `plan-schema` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.schema`.
- **Meaning and rationale:** Show whether preflight, Status, and Apply Instructions agree on the plan schema so their structural observations can be composed safely.
- **Provenance:** Read `preflight.schema.name`, `status.schemaName`, `apply.schemaName` through `osgk-preflight,status,apply`; validate with `compare-schema-identity`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `{preflight:string,status:string,apply:string}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. No precedence: preserve all three identity observations and emit conflict on mismatch.
- **If attention is required:** Resolve any disagreement before applying schema-specific expectations or using the packet for navigation.
- **Limitation:** Schema agreement proves consistency of identity only, not artifact quality or lifecycle readiness.
- **Does not decide:** `readiness`.

### Plan artifact paths

- **Fact-definition ID:** `plan-artifact-paths` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.artifactPaths`.
- **Meaning and rationale:** List the schema-resolved locations of planning artifacts so consumers can navigate the reported files without guessing conventional paths.
- **Provenance:** Read `status.artifactPaths` through `openspec-status`; validate with `status-artifact-paths`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use these paths for scoped inspection; if they are absent or malformed, inspect the Status contract diagnostic.
- **Limitation:** A resolved path proves neither that its file is trustworthy nor that its content is complete or correct.
- **Does not decide:** `quality`.

### Plan artifacts and dependencies

- **Fact-definition ID:** `plan-artifacts` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.artifacts`.
- **Meaning and rationale:** Show which artifacts the schema expects, their structural state, and their declared dependencies so missing prerequisites are visible.
- **Provenance:** Read `status.artifacts` through `openspec-status`; validate with `status-artifacts`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#preserve-the-generated-workflow-profile).
- **Value shape:** `array`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the list to locate incomplete or dependency-blocked planning work and inspect Status when the structure is unavailable.
- **Limitation:** An artifact marked done is structurally present only; its meaning, coherence, and sufficiency still require review.
- **Does not decide:** `quality`.

### Planning completion

- **Fact-definition ID:** `planning-complete` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.isPlanningComplete`.
- **Meaning and rationale:** State whether every schema-required planning artifact is structurally complete so an unfinished artifact set is visible.
- **Provenance:** Read `status.isPlanningComplete` through `openspec-status`; validate with `status-planning-complete`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `boolean`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** When false, use the artifact inventory to identify which schema-required planning work remains.
- **Limitation:** True means the required artifact set exists; it does not prove semantic completeness, quality, approval, or readiness.
- **Does not decide:** `readiness`, `quality`.

### Plan action context

- **Fact-definition ID:** `plan-action-context` (the v1 report retains this as `ruleId`).
- **Report field:** `plan.actionContext`.
- **Meaning and rationale:** Expose OpenSpec's declared root, edit boundary, and action constraints so consumers can avoid applying repository-local facts to the wrong context.
- **Provenance:** Read `status.actionContext` through `openspec-status`; validate with `status-action-context`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the context to bound navigation and edits, and inspect Status if the relationship or constraints are unclear.
- **Limitation:** Action context describes where the workflow operates; it cannot grant permission, authority, or lifecycle entry.
- **Does not decide:** `authority`.

### Task progress

- **Fact-definition ID:** `task-progress` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.progress`.
- **Meaning and rationale:** Report the CLI's complete nested task counts so remaining delivery work is not hidden by a top-level ledger summary.
- **Provenance:** Read `apply.progress` through `openspec-apply-instructions`; validate with `apply-progress`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `object`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the counts to orient implementation progress and inspect Apply Instructions when they are unavailable or inconsistent.
- **Limitation:** Task completion measures ledger state only; it is not proof, review, acceptance, or lifecycle completion.
- **Does not decide:** `acceptance`.

### Task items

- **Fact-definition ID:** `task-items` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.items`.
- **Meaning and rationale:** Present the ordered task records supplied by Apply Instructions so consumers can follow the schema-owned delivery sequence without reparsing Markdown.
- **Provenance:** Read `apply.tasks` through `openspec-apply-instructions`; validate with `apply-tasks`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `array`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the records for navigation and progress tracking, and inspect Apply Instructions if the task stream is unavailable.
- **Limitation:** The packet reproduces task records but does not interpret their meaning, judge their adequacy, or prove their completion.
- **Does not decide:** `quality`.

### Apply task state

- **Fact-definition ID:** `task-state` (the v1 report retains this as `ruleId`).
- **Report field:** `tasks.state`.
- **Meaning and rationale:** State whether upstream Apply reports its task mechanics as ready, blocked, or complete so consumers do not infer that condition from prose.
- **Provenance:** Read `apply.state` through `openspec-apply-instructions`; validate with `apply-state`. [Canonical source](../../../.openspec-kit/docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
- **Value shape:** `string`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Use the value to understand upstream task mechanics and inspect the Apply diagnostic when the state is unknown.
- **Limitation:** Apply state governs upstream task mechanics only; it does not establish governance authority, review readiness, or acceptance.
- **Does not decide:** `readiness`.

### Documentation Plan structure

- **Fact-definition ID:** `documentation-plan` (the v1 report retains this as `ruleId`).
- **Report field:** `planning.documentationPlan`.
- **Meaning and rationale:** Report whether exactly one Documentation Plan occurs in the canonical design artifact and none occurs in the proposal.
- **Provenance:** Read `status.artifactPaths.design`, `status.artifactPaths.proposal`, `exact heading counts` through `schema-reported-plan`; validate with `canonical-documentation-plan-object`. [Canonical source](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).
- **Value shape:** `{artifactPath:string,heading:"## Documentation Plan",canonicalCount:number,misplacedCount:number}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** A missing, duplicate, misplaced, or unreadable object is a deterministic blocker for the lifecycle consumer.
- **Limitation:** Canonical placement and count do not establish that documentation choices are complete, accurate, well written, or approved.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/documentation.md#plan-documentation-during-a-governed-change).

### Evidence and Acceptance Plan structure

- **Fact-definition ID:** `evidence-acceptance-plan` (the v1 report retains this as `ruleId`).
- **Report field:** `planning.evidenceAcceptancePlan`.
- **Meaning and rationale:** Report whether exactly one Evidence and Acceptance Plan occurs in the canonical proposal, none occurs in design, and both stable label families are nonempty and sequential.
- **Provenance:** Read `status.artifactPaths.proposal`, `status.artifactPaths.design`, `exact heading and stable-label structure` through `schema-reported-plan`; validate with `canonical-evidence-acceptance-object`. [Canonical source](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).
- **Value shape:** `{artifactPath:string,heading:"## Evidence and Acceptance Plan",canonicalCount:number,misplacedCount:number,labels:{automatedCount:number,humanCount:number,sequential:boolean}}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** A missing, duplicate, misplaced, unreadable, or structurally incomplete object is a deterministic blocker for the lifecycle consumer.
- **Limitation:** Canonical placement, count, and stable-label shape do not establish that evidence is sufficient, feasible, truthful, or accepted.
- **Does not decide:** `quality`, `readiness`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion).

### Reviewer configuration

- **Fact-definition ID:** `reviewer-configuration` (the v1 report retains this as `ruleId`).
- **Report field:** `reviewer.configuration`.
- **Meaning and rationale:** Show whether an explicitly requested isolated-reviewer model and reasoning level are supported, preventing an invalid setting from being silently substituted.
- **Provenance:** Read `status.artifactPaths.design`, `design exact Review configuration section`, `supportedReviewers` through `schema-reported-design`; validate with `exact-reviewer-configuration`. [Canonical source](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
- **Value shape:** `{status:not-configured|supported|invalid,artifactPath:string,model:string|null,reasoning:string|null}`.
- **Possible structural outcomes:** `fact`, `unknown`, `conflict`, `deterministic_blocker`. Use only the named authoritative supplier; no cross-source precedence applies.
- **If attention is required:** Treat a malformed or unsupported explicit choice as invalid; this fact does not prescribe a correction route or dispatch decision.
- **Limitation:** A supported configuration records an eligible request only; it does not select, dispatch, authorize, or prove the identity of a reviewer.
- **Does not decide:** `selection`, `dispatch`, `authority`.
- **Safe next lookup:** [canonical guidance](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer).
