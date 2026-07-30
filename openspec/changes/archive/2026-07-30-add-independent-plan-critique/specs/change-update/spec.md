## ADDED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
whether feedback arrives in the same session. It SHALL leave incomplete
artifact creation with `change-initiate` and its selected upstream creation
workflow. It SHALL retain the active parent phase when embedded and SHALL NOT
edit implementation or authorize delivery.

#### Scenario: Complete pre-execution plan needs correction

- **WHEN** authorized feedback requires an edit to an existing complete plan before execution
- **THEN** Change Update owns the planning revision and returns to the plan approval or execution-readiness boundary without beginning execution

#### Scenario: Incomplete plan needs another artifact

- **WHEN** a required Apply-ready planning artifact is missing or incomplete
- **THEN** the request remains with Change Initiate and its upstream artifact-creation workflow rather than entering Change Update

#### Scenario: Active execution needs a plan correction

- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent-phase identity, embeds Change Update, and resumes only when authority covers the corrected plan and remaining delivery

#### Scenario: Delivery needs only implementation alignment

- **WHEN** an execution correction aligns delivery to the unchanged approved plan
- **THEN** the correction routes directly to Change Execute without invoking Change Update

### Requirement: Update composes upstream OpenSpec Update

Change Update SHALL explicitly invoke or follow `openspec-update-change`.
Upstream Update SHALL own schema inspection, discovery of existing planning
artifact paths, artifact instructions and dependencies, and coherent revision
of existing planning artifacts. The Governance Kit wrapper SHALL own lifecycle
qualification, phase identity, feedback interpretation, authority, records,
applicable standards, strict validation, checkpoint, handoff, and
execution-resumption rules. The wrapper SHALL NOT duplicate upstream
artifact-reconciliation mechanics.

#### Scenario: Existing artifacts need coherent revision

- **WHEN** an authorized correction changes one or more existing planning artifacts
- **THEN** Change Update uses upstream Update to discover and reconcile every affected existing artifact and applies Governance Kit validation and checkpoint rules around that work

#### Scenario: Upstream proposes another planning edit

- **WHEN** upstream Update discovers a consequential additional planning change outside the exact authorized result
- **THEN** the wrapper records the consequence and obtains the required owner decision before including that change

#### Scenario: Implemented behavior no longer matches

- **WHEN** upstream Update reports that implemented work may no longer match the revised plan
- **THEN** the wrapper routes the authorized correction back to Change Execute under the applicable lifecycle authority

### Requirement: Update interprets input and intended result

Change Update SHALL apply the shared feedback-and-corrections standard.
Feedback SHALL receive assessment and a governing recommendation before
mutation. Clear direction SHALL authorize only its smallest bounded result.
Ambiguous material input SHALL be clarified. The governing agent SHALL
classify a requested correction as either within the existing intended result
or a substantive change to that intended result, then separately assess
consequence and authority.

#### Scenario: Feedback identifies an apparent defect

- **WHEN** the owner or an advisory reviewer supplies an observation without directing correction
- **THEN** Update verifies material claims as needed, dispositions the input, and recommends no change or one exact correction before editing planning artifacts

#### Scenario: Direction corrects expression within existing intent

- **WHEN** the owner clearly directs a planning correction that improves clarity or accuracy without changing the intended result and no unresolved consequential choice remains
- **THEN** Update applies the smallest authorized correction through upstream Update

#### Scenario: Direction changes intended result

- **WHEN** owner input changes what the plan is intended to achieve
- **THEN** Update states the changed intent, affected artifacts, delivery consequence, and exact recommendation and proceeds only with authority for that substantive change

#### Scenario: Approach changes without changing intended result

- **WHEN** a proposed architecture or approach change preserves the intended result but has a consequential effect not covered by existing authority
- **THEN** Update treats it as within intent but requests the required human judgment before mutation

#### Scenario: Evidence resolves possible human judgment

- **WHEN** focused investigation shows that requirements, standards, evidence, and existing owner decisions determine one authorized response
- **THEN** Update resolves the item without asking the owner to decide it again

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to record material
human feedback, supplied independent-review output, governing dispositions,
owner decisions, revisions, validation, and status. Once execution begins, it
SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write these records; an
independent reviewer SHALL remain read-only.

#### Scenario: Human feedback changes a pre-execution plan

- **WHEN** Change Update assesses or applies human feedback before execution
- **THEN** it records the input, disposition, decision, affected planning artifacts, and result in `plan-review.md`

#### Scenario: Plan correction occurs during or after execution

- **WHEN** Change Update is embedded after execution has begun
- **THEN** it preserves the correction and routing in `findings.md` and records revision and validation proof in `evidence.md`

### Requirement: Update permits one nonrecursive independent-review round

Change Update SHALL NOT run more than one independent-review round for a
particular Update. It MAY run that one round only when human feedback initiated
the Update and the supplied input does not already contain an independent-review
result. Findings from
`plan-review` or `change-review` SHALL NOT trigger another independent
reviewer. After review, Update SHALL use governing assessment, coherent
revision, validation, and truthful recording instead of focused, full, or
correction-verification review.

#### Scenario: Human feedback initiates Update without independent review

- **WHEN** human feedback initiated Update, independent challenge is warranted, and no independent-review result was supplied
- **THEN** Update may run one independent-review round and then dispositions and reconciles the result without another reviewer

#### Scenario: Direct Plan Review supplies findings

- **WHEN** direct Plan Review sends actionable independent-review findings to Update
- **THEN** Update assesses and recommends or applies the authorized response without launching another independent review

#### Scenario: Post-execution Change Review supplies findings

- **WHEN** Change Review sends a plan-changing finding to Update
- **THEN** Update revises the authorized plan without launching another independent plan review

#### Scenario: Correction changes a consequential surface

- **WHEN** an authorized correction materially changes architecture, scope, proof, or another reviewed surface
- **THEN** Update records the consequence and validates the coherent current plan but does not recurse through a focused or full independent review
