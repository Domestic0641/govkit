## Context

See [proposal.md](proposal.md) for motivation. The existing
`governance-qualify` path already obtains fresh deterministic structural facts
from OSGK preflight, OpenSpec Status and Apply Instructions, and narrow planning
checks. Its report is advisory and explicitly does not own semantic Plan Review
judgment or a Stage 1 handoff.

The canonical written Plan Review
[Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review)
and [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge)
remain authoritative. The candidate is shadow-only; Item 5 owns any later
genuine operational observation.

The current qualification manifest admits reviewer reasoning `max`, while the
canonical isolated-agent profile supports only `low`, `medium`, `high`, and
`xhigh`. This change retains the smallest prerequisite correction: remove
`max`, regenerate the existing projections, and make the existing test compare
the exact supported set.

## Goals / Non-Goals

**Goals:**

- Define one owner-readable five-field Preflight task candidate.
- Attribute every required Preflight fact to its actual governed-frame,
  mutation-handoff, qualification, named-inspection, or agent-judgment source.
- Keep maintained human-reviewed declarative artifacts in YAML and narrative
  evidence or guidance in Markdown.
- Keep the result itself as the single structural Stage 1 handoff.
- Validate interface integrity without duplicating semantic routing policy.
- Qualify the supervised translation and fixed synthetic behavior with the
  smallest checked apparatus.
- Leave a removable candidate with no runtime state.

**Non-Goals:**

- Activating or replacing written Preflight, Stage 1, or Stage 2.
- Genuine Plan Review shadow, effects, persistence, events, receipts,
  orchestration, telemetry, or transcripts.
- Rule bindings, stable task rule IDs, rule delivery, a typed governed frame,
  a task registry, common engine, generic runtime, generic projection system,
  or generic scoring framework.

## Decisions

### Use one narrow OpenSpec capability

Create `plan-review-preflight-task` as the owner of the shadow task definition,
candidate-specific prepare/agent/complete behavior, typed semantic result, and
Item 4 qualification. This is a new bounded consumer of
`governance-action-qualification`, not an expansion of the neutral fact owner.

The reviewer-reasoning correction remains implementation work against the
accepted qualification requirement that explicit configuration match the
canonical supported values. It needs no new qualification delta and must not
expand into catalog redesign.

### Keep exactly five task-definition fields

Store `.openspec-kit/config/governance-tasks/plan-review.preflight.v0.yaml`
with exactly:

1. `identity`: fixed task ID `plan-review.preflight` and version `0.1.0`;
2. `objective`: the bounded task result;
3. `inputs`: invocation, canonical mutation handoff, four projected
   qualification inputs, named inspection results, and conditional diagnostic
   declarations, limited to shape, source, availability, and limitation;
4. `procedure`: ordered owner-readable Markdown strings that reference each
   input where used and link normally to canonical Governance owners; and
5. `outputSchema`: the one canonical Preflight result schema.

No translation trace, rule binding, gate, action, transformation, or runtime
state becomes a sixth field.

### Accept the canonical mutation handoff

The caller supplies:

```yaml
change: <non-empty OpenSpec change name>
reviewEntryProvenance: automatic | human
mutationHandoff:
  target: {}
  baseline: {}
  changedScope: {}
  claimMap: {}
  evidenceDependencies: []
  limitations: []
  uncertainty: []
  overlap: []
  sourceLocators: []
```

The handoff is the factual packet already required by the canonical Operations
handoff and review Preflight procedures. It carries roadmap relationship,
authority evidence, record path, immutable base, current tree/checkpoint,
prior review checkpoint and claims, implemented labels, changed paths and
effects, affected surfaces, claim map, dependencies, limitations, uncertainty,
overlap, and locators. It is not a typed governed frame: it cannot establish
authority, activate a phase, persist invocation state, or replace the
presiding workflow's verified frame.

The candidate-specific command already knows its task ID and version. Prepare
adds those values internally. If the existing qualification adapter still
requires `frameRef`, prepare supplies a non-empty correlation label derived
from the fixed task identity, change, and entry provenance. The value is used
only as opaque report-source identity; it is never shown as authority,
dereferenced, persisted, or exposed as a caller responsibility.

### Compose the handoff, four qualification inputs, and named inspection

Prepare calls the existing production qualification path so freshness,
supplier ownership, result classes, diagnostics, and fail-closed behavior stay
with that capability. It then performs fixed candidate-specific extraction:

1. `targetIdentity`: requested change and agreement among caller, Status, and
   Apply identities;
2. `planStructure`: schema agreement, schema-reported artifact paths and
   states, structural planning completion, and action context;
3. `requiredPlanningObjects`: structural states for Documentation Plan and
   Evidence and Acceptance Plan; and
4. `reviewerConfiguration`: absence or exact supported structural state of an
   explicit reviewer choice.

This grouping is smaller than exposing the underlying report fields. It does
not claim that OpenSpec plan structure supplies lifecycle authority, roadmap
relationship, Git state, mutation effects, affected surfaces, claim maps,
overlap, or evidence dependencies. Those facts remain in the separately named
mutation handoff. Prepare verifies its immutable base, current checkpoint, and
working-tree claims with named read-only Git commands. The agent follows the
canonical procedure to judge eligibility, sufficiency, coverage, rigor, and
mode. Each fact remains labeled as governed-frame, mutation-handoff,
qualification, named-inspection, or agent-judgment evidence.

Runtime identity and Doctor health appear only to diagnose supplier/runtime
failure. Template identity appears only to diagnose schema/template conflict.
Detailed task progress/items/state appear only when a Preflight step cannot
reconstruct implemented labels or task state from the selected structure.
Detailed source provenance appears only for an unknown, conflict, blocker, or
challenged observation. Prepare includes only the activated diagnostic, source,
and limitation. It does not provide a generic query or projection API.

### Render one five-section prepared packet

Prepare returns an ephemeral object with the task definition's five keys:

```yaml
identity: {id: plan-review.preflight, version: 0.1.0}
objective: ...
inputs:
  invocation: {change: ..., reviewEntryProvenance: automatic}
  mutationHandoff: {}
  qualification:
    targetIdentity: {}
    planStructure: {}
    requiredPlanningObjects: {}
    reviewerConfiguration: {}
  inspection: {}
  diagnostics: []
procedure: [...]
outputSchema: {}
```

There is no run ID, persisted invocation, receipt, hash binding, or database.
Maintained task definitions, traces, review packets, synthetic fixture inputs,
expected answers, and retained typed evidence responses use YAML. Narrative
evidence and guidance use Markdown. Commands may emit transient JSON for
machine interchange, but no person is asked to inspect or approve a maintained
JSON artifact. The candidate uses one fixed-shape, candidate-specific YAML
loader and does not create a generic YAML framework or new dependency.

### Translate written Preflight under human supervision

Freeze the authoritative Preflight source checkpoint and add one fixture-local
`preflight-translation-trace.yaml`. It maps every source obligation to one or
more procedure steps and every procedure step back to a source obligation or
necessary local prepare/inspect/render/validate action. Each mapping records the source
anchor, step identity, actual governed-frame, mutation-handoff, qualification,
named-inspection, or agent-judgment source, ordinary canonical reference,
stop, and output destination. A linked instruction is not treated as proof
that its required fact is available.

Before behavioral qualification, the owner or explicitly designated
Governance maintainer reviews the frozen source, procedure, input projections,
trace, result schema, omissions, deferrals, and static results. Absence,
rejection, or ambiguous acceptance stops qualification. The trace and decision
are change evidence, not task fields, runtime inputs, or policy owners.

### Use one result as the structural handoff

The result has one canonical representation:

```text
result
  identity
    schema
    taskId
    taskVersion
    change
    reviewEntryProvenance
  status                 ready_for_stage_1 | blocked
  blockers[]
  coverage               new | bounded | effectively new | unbounded
  rigor                  Verification | Focused | Deep | Adversarial
  stage1Mode             context-integrated | isolated | none
  reviewPacket
    target
      change
      roadmapRelationship
      authorityEvidence
      reviewRecordPath
    baseline
      immutableBase
      currentCheckpoint
      workingTreeState
      priorReviewCheckpoint
      priorCoveredClaims[]
    changedScope
      implementedLabels[]
      changedPaths[]
      directEffects[]
      affectedSurfaces[]
    claimMap
      invalidated[]
      preserved[]
    evidenceDependencies[]
    limitations[]
    uncertainty[]
    overlap[]
    packetSufficiencyRationale
    sourceLocators[]
  stage1ProcedureRef
```

`reviewPacket` exists once. There is no parallel `preflight.*` copy and no
second `stage1Handoff`. `stage1Mode` also exists only once. The result itself is
what Stage 1 would receive structurally.

`stage1ProcedureRef` is the ordinary canonical Stage 1 source anchor. The
procedure and result state that this structural packet does not narrow or
replace the complete authoritative Stage 1 procedure. No second enumeration of
Stage 1 semantic duties is stored. The mixed case is the principal proof that
the reference preserves semantic breadth.

### Complete against the prepared packet

Use:

```text
complete(preparedPacket, candidateResult)
```

Candidate-specific completion validates only:

- prepared packet and result task/schema identity;
- result change and entry provenance against the actual prepared inputs;
- required fields and declared enum values;
- uniqueness where the contract requires it, such as changed paths;
- blocked status has at least one blocker;
- ready status has no blocker and has the structurally required review packet;
- `unbounded` cannot claim ready status or a dispatchable Stage 1 mode; and
- the canonical Stage 1 reference is the declared reference.

It does not recompute whether the agent chose the correct coverage, rigor, or
Stage 1 mode for the canonical routing rule. The agent applies that linked
procedure; fixed cases and the independent verifier test correctness. Valid
output is returned unchanged. Completion performs no transformation, effect,
persistence, transition, or receipt.

### Use one small qualification checker

Keep the roadmap-required evidence in this order:

1. static definition, input-selection, translation, link, schema, and
   read-only verification;
2. explicit human translation acceptance;
3. one fresh-agent comprehension canary;
4. one ordinary synthetic case;
5. one structural blocker or conflict case;
6. one mixed structural/semantic case;
7. one fresh written-procedure Stage 1 run on the mixed case; and
8. one independent verification.

Implement one candidate-specific `qualification-check.mjs`, or equivalent
local functions in the task module, that validates each small typed response,
compares only its decision-relevant frozen answers, rejects missing/malformed/
contradictory evidence, confirms the seeded semantic defect was found, records
whether the independent verifier found a material defect, and returns one
`pass`, `fail`, or `inconclusive` result.

Tests cover only failures that could wrongly admit Item 4 or conceal a material
failure: missing/malformed evidence, contradictory result/status, missed seeded
defect, material verifier defect, and attempted pass with an unmet mandatory
stage. There are no separately abstracted scorers, broad Cartesian malformed
matrix, recovery generations, or generic harness.

Requested, selected, and observed agent settings remain separate. Each fresh
assignment runs once. Evidence retains packet/fixture identities, typed
responses or stable locators, checked outcomes, and concise rationale—not
transcripts. A pass supports only an Item 5 owner decision.

### Documentation, migration, and removal

Update `.openspec-kit/docs/governance-qualification.md` with a short candidate
section explaining selected projections, prepare/agent/complete, semantic and
authority boundaries, the canonical Stage 1 reference, synthetic-only status,
and removal. Update broader entry points only if otherwise inaccurate.

The candidate does not migrate or replace written Plan Review. Existing kit
distribution includes `.openspec-kit/`; focused distribution checks confirm
the new files are carried.

Rollback removes the candidate definition, candidate-specific bin/lib/checker,
fixtures/tests, documentation section, and unaccepted new capability delta.
The reviewer-value correction can be restored independently through Git if
required. No stored data or compatibility shim exists.

### Keep later architecture deferred

Deferred: mechanically resolved rule delivery; rule bindings and IDs; rule
repositories, registries, resolvers, and projections; self-contained rule
packets; richer entry gates; typed governed-frame interfaces or stores;
transformations; effectful actions; durable invocation state; receipts; events;
task/fact/rule graphs; a task registry; common engine/runtime; orchestration;
general persistence; telemetry; transcripts; generic input projection;
generic qualification/scoring; control arms; blind comparisons; repeated runs;
recovery generations; operational shadow; activation; Stage 1; and Stage 2.

None is needed to understand, prepare, execute, validate, qualify, or hand off
this first candidate. Common extraction remains ineligible until at least two
activated tasks demonstrate the same need.

## Risks / Trade-offs

- **[Risk] Grouped projections hide useful diagnostics** → Preserve exact
  conditional diagnostic delivery with source and limitation; test every
  admitted trigger and omission of irrelevant fields.
- **[Risk] YAML loading grows into generic configuration machinery** → Support
  only the fixed candidate schema with one candidate-specific loader, reject
  unsupported YAML constructs visibly, add no dependency or reusable parser
  abstraction, and test round-trip meaning for every maintained YAML artifact.
- **[Risk] A trace label overstates fact availability** → Require every
  obligation to name its actual source class and verify that the named field,
  inspection, or judgment can produce the claimed output; procedure prose by
  itself never proves availability.
- **[Risk] Typed fields are mistaken for deterministic judgments** → State the
  semantic boundary in objective, procedure, docs, fixtures, and independent
  verification; keep complete structural.
- **[Risk] Canonical routing is applied incorrectly** → Test fixed known cases
  and independent verification instead of duplicating the routing matrix.
- **[Risk] The human trace becomes a second policy source** → Keep it
  fixture-local, bidirectional, non-runtime, and anchored to the frozen
  authoritative procedure.
- **[Risk] Candidate-specific code is later duplicated** → Accept this small
  cost; extract only after demonstrated reuse.

## Migration Plan

1. Correct the existing reviewer-reasoning value and regenerate its projections.
2. Add the YAML five-field task, canonical mutation handoff, candidate-specific
   qualification projections, named Git inspection, and prepared packet.
3. Add the single result/handoff and structural completion.
4. Freeze and obtain human acceptance of the source-attributed YAML
   translation trace and review packet.
5. Run the fixed qualification and record the final checked outcome.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Shadow task usage and boundaries | Maintainers need to inspect and run the candidate without mistaking it for active policy | `.openspec-kit/docs/governance-qualification.md` | UPDATE | Existing qualification entry point | Focused link/test and writing evaluation |
| Five-field candidate contract | Maintainers and verifiers need the exact task definition | `.openspec-kit/config/governance-tasks/plan-review.preflight.v0.yaml` | ADD | Qualification guide | Static shape/link checks |
| Human-supervised translation | Owner or designated maintainer must validate translation completeness | Fixture-local YAML trace and review packet plus change `evidence.md` | ADD | Frozen Preflight source and task definition | Bidirectional fact-source checks and recorded human acceptance |
| Reviewer values | Maintainers need generated facts to match the canonical profile | Existing manifest and generated projections | UPDATE | Generated qualification reference | Exact-set and drift tests |
| Written Plan Review | Installed users continue to follow the authoritative procedure | Existing review standard | NONE | None | Diff confirms no replacement or activation |

### Produce the Proposal evidence obligations

The Proposal is the sole owner of the stable evidence and acceptance claims.
The implementation produces them as follows without creating a second claim
list: contract, interface, link, read-only, distribution, and architecture
checks establish Automated Evidence 1; the frozen bidirectional trace and
recorded supervision establish Automated Evidence 2; the canary, three fixed
cases, and local checker establish Automated Evidence 3; fresh authoritative
Stage 1 on the mixed case establishes Automated Evidence 4; and the existing
projection regeneration plus exact-set checks establish Automated Evidence 5.
Execution records commands, source and fixture identities, supervision,
requested/selected/observed agent settings, typed results, checked outcomes,
and limitations under those IDs in `evidence.md`. Human Acceptance 1 remains
the owner's post-Change-Review decision and cannot activate the candidate or
authorize Item 5.
