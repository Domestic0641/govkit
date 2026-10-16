# Item 2 — meaning-preserving specification migration

**Status:** prospective advisory approach, not revised specifications. Sources: E04, E08, U01, U06, U12 and U13 in the [source register](../sources/source-register.md).

## Outcome and why this remains separate

Prepare the relevant accepted OSGK specifications for the newer strict validator without changing the behaviour they require. This is directly necessary upgrade work, not unrelated cosmetic cleanup, and it should not be deferred indefinitely while new debt accumulates. The owner proposed bounded agent revision followed by original-to-revised meaning review. That approach is retained.

Separating it from runtime selection keeps two different risks visible: executable selection and shared installation versus loss or addition of protected meaning. Item 2 may finish while the accepted operational runtime remains 1.8.0. It does not itself activate the candidate or migrate consumers. Item 1 will already have made deliberate runtime-contract changes; Item 2 preserves the accepted post-Item-1 baseline rather than restoring historical global-only wording.

## Historical inventory and its limits

The paired host assessments report the same copied OSGK source set: 21 specifications pass strict validation under 1.8.0; all 21 fail under 1.14.1 because 249 long-description findings become warnings and two purposes are placeholders. Normal validation passes. Windows separately reports 64 Dagster specifications: all pass strict under 1.8.0, while 37 pass and 27 fail under 1.14.1, with 115 long-description and three placeholder-purpose warnings. These are host-reported results on exact copied baselines, not tests run by this advisor.

Those counts are a reason to plan the work, not a permanent quota. Re-inventory the actual accepted baseline and affected active changes when Item 2 starts. Record which findings were introduced, removed or already resolved by preceding accepted work. Do not turn 249 findings into 249 owner approvals or a single massive “fix all specs” checkbox.

## What upstream actually requires

The candidate treats requirement descriptions longer than 500 JavaScript UTF-16 units as warnings in accepted specifications and newly ADDED requirements. Strict validation fails on warnings; normal validation and upstream archive do not have identical strict behaviour. MODIFIED requirement descriptions are not length-checked within the change itself, because they must preserve the existing block. A successful change-delta check therefore does not establish that the resulting accepted specification is ready.

The documented existing-requirement procedure is explicit: in an owner-requested change for that purpose, retain the existing requirement header and every scenario under MODIFIED, reduce the description to one behaviour without loss of meaning, and carry each extracted behaviour into an ADDED requirement with its own scenarios. Do not casually trim a MODIFIED block or silently drop its conditions. The upstream example is evidence for the format, not proof of this repository’s semantic preservation.

## Bounded authoring method

1. Freeze the actual accepted source and candidate CLI identity. Inventory the relevant spec files, exact requirement headers, full descriptions, existing scenarios and incoming active deltas that may rely on those names.
2. Group related requirements by coherent capability and shared meaning. Keep batches small enough for a reviewer to understand the before/after obligations, not a fixed number or arbitrary file quota.
3. For each affected requirement, identify the behavioural obligations, conditions, exceptions, responsible actor, authority limits and cross-references. Preserve this mapping in an existing change-local design/evidence/support location, not a new permanent governance database.
4. Retain the original header and every original scenario in the MODIFIED block. Move examples or edge cases to appropriate scenarios where faithful; when the description covers separate behaviours, preserve those behaviours as explicitly named ADDED requirements with corresponding scenarios. Avoid conflating “shorter” with “weaker.”
5. Check original-to-revised meaning. Every original obligation must have an identifiable destination; every newly added obligation must be justified as preservation, not a feature quietly introduced. Trace cross-reference/name consequences and update only those that actually require it.
6. Run the cheapest structural checks on the affected batch, then inspect the combined resulting specification form and relevant delta/archive applicability. Preserve any failed or corrected attempt and repeat only the affected proof.
7. Review the complete integrated result against the frozen source before adoption. Structural success is necessary but insufficient for unchanged meaning. Independent review remains the normal lifecycle review, not an extra gate after every checkbox.

Ordinary mechanical corrections covered by the approved migration may continue under that scope. Actual semantic ambiguity, a missing source scenario, an irreconcilable active delta, or a change in required behaviour is a consequential decision and must not be guessed away.

## Purpose placeholders and accepted-spec ownership

The historical OSGK placeholders are `governed-review` and `openspec-runtime-integration`. Write accurate purposes grounded in their accepted content; do not invent broader capability. The receiver must confirm the currently supported mechanism for updating an existing Purpose. Upstream guidance distinguishes a new capability’s Purpose from an existing accepted file; adding a Purpose to an existing delta is not necessarily a mutation of the accepted header.

Resolve this ownership route in the plan. If the current OSGK executor may not directly edit accepted specifications, name the workflow and exact permitted operation that owns the purpose repair and final spec integration. Do not silently bypass the accepted write boundary or add a meaningless new requirement to change a heading. This is a known planning dependency, not work to leave unexplained to Execute.

## Verification and completion

Use a representative small batch early, including a long compound rule with authority exceptions and multiple scenarios. Compare the original and rewritten meaning before scaling the same method. That tests the hardest preservation issue without constructing a generic rewrite validator.

For completion, distinguish candidate validation of active deltas, validation of the projected/merged accepted specifications and validation of the actual accepted result after its owning lifecycle step. Any mutation in a temporary copy is evidence only and cannot replace canonical integration. Preserve standard checks for scenario loss, duplicate/renamed requirements and stale MODIFIED content. Do not disable strict validation, grandfather all old warnings or mistake untested/skipped checks for passes.

No ETL production run is inherently required to prove a faithful specification-only split. If inspection reveals an actual behavioural change, stop calling it preservation and route that change explicitly. Reuse application evidence for unchanged behaviour rather than rerunning expensive operational jobs for documentation formatting.

## Consumer and active-work boundaries

Dagster’s specifications remain project-owned. Item 2 does not rewrite them or assume that OSGK source cleanup migrates consumer projects. Retain its complete failure inventory as future planning evidence. Item 3 must explain that a consumer is not upgrade-ready until its own specification and integration gates are met.

Existing active changes may contain MODIFIED blocks referencing pre-split requirements. Identify conflicts and arrange explicit scoped reconciliation, a safe sequencing decision or a held affected surface. Do not demand that all historical archives be rewritten or unrelated work stop. A frozen archived evidence record is not a current normative surface to shorten.

## Definition of done and recovery

The projected and ultimately accepted in-scope OSGK specification set meets the selected candidate’s strict rules, every preserved obligation/scenario is mapped, purpose corrections are accurate, dependent active content is reconciled or explicitly bounded, and the existing operational runtime remains usable. The work leaves a clear source-to-result checkpoint.

Retain the source baseline and mapping. Before reliance, normal governed restoration can undo a failed draft; after acceptance or downstream reliance, correction uses the normal successor route. A specification rollback must not unintentionally revert Item 1’s already accepted runtime behaviour. No package or host-environment rollback is performed merely by reverting a spec file.
