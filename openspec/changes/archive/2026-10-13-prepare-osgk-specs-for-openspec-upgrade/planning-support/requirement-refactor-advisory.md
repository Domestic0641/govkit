# Requirement-refactoring advisory request

## Purpose and authority

The owner requests advice on the correct way to refactor OSGK requirements, grounded in OpenSpec best practice and the CLI roadmap under development. The accepted specifications must remain useful behavioral contracts for agents and future OSGK development, not merely validator-compliant prose.

This is a targeted read-only advisory assignment during incomplete Change Initiate, not an admitted formal Plan Review or stability determination. Formal Preflight remains blocked by unresolved semantic/reference fidelity and overlap. No reviewer has been dispatched. No execution, publication, acceptance, roadmap mutation or refactoring authority is granted by this brief.

## Exact sources and limits

- Repository: this canonical checkout; branch `change/prepare-osgk-specs-for-openspec-upgrade`, HEAD `7ad3d59fe92046ed08381a5e0b53bbac604b5dee`. The native drafts and planning/support records are uncommitted: HEAD alone does not contain the review target. Inspect actual current files or require an exact frozen snapshot before independent transfer.
- Accepted behavior: `openspec/specs/`; accepted source integrated from `44fd84e111d61d6ff45e246d0d90f3eee82f2545`.
- Drafts: this change's `specs/`, proposal, design, tasks, plan-review, and `planning-support/initial-clause-map.json`.
- Strategy: `roadmaps/openspec-and-governed-workflows/roadmap.md` and linked migration support. Historical status/command pointers grant no authority.
- Owner-requested CLI strategy: `roadmap/cli-agent-actions` at `1c7ba88552891013728214b1d378e14dd97660ee`, especially `roadmaps/cli-agent-actions/roadmap.md`, `architecture-brief.md` and `review.md`. Its worktree disappeared during inspection, but the exact branch object remains locally available. Read that tree; do not assume this branch is current published or accepted strategy. Previously read worktree content cannot be assumed identical to the committed tree. Acquire any newer approved/uncommitted input separately before relying on it.
- Separate active overlap: `improve-governance-confirmation-performance-and-errors`; eight operations overlap migration sources. Owner delegated easiest ordering; recommendation is that change first, then affected migration refresh. No completion authority for that change is included.
- Runtime: selected 1.8.0 retained; candidate 1.14.1 for format compatibility only. Consult exact-version upstream authoring docs, templates, parser/validator behavior and real examples. Current upstream main is research, not exact-version authority.
- Upstream research starting points: https://github.com/Fission-AI/OpenSpec/blob/main/docs/writing-specs.md and https://github.com/Fission-AI/OpenSpec/blob/main/openspec/specs/openspec-conventions/spec.md . Verify actual passages and version applicability; search summaries are not primary proof.

## Questions the advisor must answer

1. What is the version-qualified OpenSpec guidance for capability boundaries, requirement granularity, normative descriptions, scenarios and supporting detail? Separate mandatory parser constraints from recommended practice and OSGK-specific choices.
2. Is splitting 325 descriptions into 325 MODIFIED plus 2,103 ADDED requirements justified? Compare a smallest coherent behavior-based split, faithful concise rewriting, and the current clause-by-clause approach. Do not equate one sentence or SHALL with one requirement. Do not meet the limit by moving obligations into nonnormative notes or hiding them in examples.
3. What makes these useful agent behavioral contracts? Identify actors, observable triggers/results, authority and prerequisite conditions, refusal/stopping behavior, exceptions, recovery and ownership. Distinguish externally observable agent/workflow promises from implementation instructions or explanatory rationale. OSGK governance behavior is itself product behavior: do not automatically discard procedural obligations as implementation detail.
4. Are scenarios meaningful witnesses for each requirement, or merely duplicated accepted examples? Preserve every original scenario and its meaning, but challenge copying irrelevant scenarios to make newly added clauses validate. Check actor antecedents, cross-requirement conditions and references after splitting.
5. How does the proposed structure support the CLI roadmap's specification-led Initiate qualification/preparation and independent behavioral evaluation without a second contract copy, universal command conversion or scope expansion? Separate accepted behavior from branch-local proposed strategy.
6. Which changes are mechanical meaning-preserving migration, and which would require a separately approved behavioral correction or strategic change? Existing source drift must not be represented as migration-created behavior.

## Required return

- Evidence-linked recommended refactoring method, including rejected alternatives and exact version limits.
- Three complete before/after worked examples: ordinary compound requirement; authority/stop/recovery-heavy requirement; cross-workflow ownership requirement. Include all resulting requirement descriptions and relevant scenarios, source-to-result obligations and why the split is minimal and coherent.
- Concrete corrections for proposal/design/tasks/maps/scenarios and proof consequences; distinguish advisory recommendations from authorized edits.
- Preserved versus invalidated evidence, affected owners/references, overlap/sequencing consequences and unresolved decisions.
- Material findings with stable labels, claim, primary evidence, limitation/confidence, smallest remedy and affected surfaces. Do not certify stability, acceptance or semantic fidelity from hashes, mapping or validation alone.

## Existing proof

`refreshed-applicability.json`, `source-refresh-structural-check.json` and `refreshed-rehearsal.json` show structural coverage and copied upstream applicability/archive equality, including strict whole-spec passes under both exact runtimes. They do not establish optimal granularity, behavioral quality or semantic fidelity. Preserve earlier failed predictions and identity-limited historical results.

## Receiving route

Return advisory findings to the presiding Change Initiate conversation. Reconcile the method and obtain any required protected-meaning confirmation before corrections. Complete first-plan readiness and its checkpoint before automatic ordinary Plan Review. This brief neither waives that gate nor authorizes an isolated Plan Review dispatch.
