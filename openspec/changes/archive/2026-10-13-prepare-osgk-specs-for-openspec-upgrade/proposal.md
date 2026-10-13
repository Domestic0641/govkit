## Why

OSGK's accepted specifications pass strict OpenSpec 1.8.0 validation but fail the compared 1.14.1 validator. Prepare the whole accepted set in one change without weakening its requirements or activating the newer runtime.

## What Changes

- Prepare one meaning-preserving bulk conversion of the accepted specification set in isolated copies, with original-to-result mappings and complete scenario retention.
- Split each overlong requirement by behavior, following the 1.14.1 instruction to state one behavior per requirement: keep the original header and every original scenario, keep each behavior's conditions, exceptions, limits and stops together, and give every added requirement a scenario that exercises it. Do not satisfy the length check by deleting qualifications, moving obligations into notes or hiding them inside an artificial scenario.
- The result is 330 modified and 1,260 added requirements (1,645 in the projected accepted set). This size follows from the source text; it is not a target, and reducing it is separate strategic work.
- Existing source conditions are recorded, not corrected here: some accepted scenarios do not exercise their requirement, one requirement is about 23,000 characters, and parts of `governed-work` are written descriptively. Correcting them would change accepted meaning and needs its own change.
- Prepare accurate replacements for the two placeholder Purposes.
- Integrate requirement changes through reviewed OpenSpec deltas and the normal accepted completion transaction, not direct execution-time edits to accepted files.
- Use the owner-authorized completion exception only for the Purpose bodies in `governed-review` and `openspec-runtime-integration`, after independent review and explicit acceptance.

## Capabilities

### New Capabilities

None. No enduring migration capability, framework or command is introduced.

### Modified Capabilities

The [baseline inventory](baseline.md#accepted-owner-inventory) identifies all 23 affected owners. Their required behavior stays unchanged, but their rewritten text still needs concrete `MODIFIED`/`ADDED` deltas for normal synchronization. `skip_specs` is absent because this migration must update accepted specifications.

The initial checkpoint and initial Plan Review deferred concrete deltas under an exact owner waiver; retain those historical incomplete/missing-delta results as **waived, not passed**. External Review Finding 1 exposed an inadmissible later Execute/Update authoring sequence. The owner replied “Yes” to completing native deltas during resumed Change Initiate, performing bounded existing-runtime temporary-copy checks, checkpointing the complete corrected plan and returning automatically to ordinary Plan Review. No later readiness gate is waived.

Native `specs/**/*.md` files are the sole integration payload. Complete every accepted owner and source scenario during planning; Execute verifies reviewed realization only after separate authority. The complete planning payload is a projected migration; schema Status and strict delta validation do not establish actual accepted completion. `skip_specs` remains absent. No placeholder capability, duplicate authoritative payload or direct requirement write substitutes for completion.

## Impact

Roadmap `openspec-and-governed-workflows`, Item 2, remains the owner of sequencing and boundaries. Item 1 is accepted and archived; its runtime-selection meaning must be preserved. This change is not Item 3 runtime adoption. Existing 1.8.0 compatibility metadata, generated skills, implementation and global tooling remain unchanged.

Dagster belongs to a separately admitted change, provisionally `prepare-dagster-specs-for-openspec-upgrade`. Its source specifications are not OSGK delivery files. The common method may be reused; its approvals, checkpoints, review, acceptance and recovery remain independent.

## Confirmed planning authority

The owner approved the disclosed planning approach with “Approve”, then authorized the narrowly described completion-time Purpose exception with “Authorize exception”. The authorized planning surfaces are this change's proposal, design, tasks and necessary planning support, plus only Item 2's eligible Ready-to-Active status and execution pointer. The owner subsequently replied “Approve” to the exact initial delta-deferral request: OSGK’s initial planning checkpoint and Plan Review may defer concrete delta realization/applicability, including only their resulting completeness and missing-delta validation failures. Task authoring, the waived checkpoint and automatic Plan Review are authorized; execution, publication, activation and acceptance are not.

The confirmed approach is: one OSGK roadmap Item 2 change and one separate Dagster change; conversion in temporary copies; strict 1.14.1 checks plus semantic comparison; integration through repository-qualified routes. The two-Purpose exception waives the ordinary prohibition on direct completion-time Purpose replacement for those exact bodies only. It is not a pass of that prohibition or an exception for requirement edits. The risk is an additional manual specification write outside the upstream transaction; verify exact body-only scope, record original/replacement blobs and revalidate the actual result before any successful completion claim.

Authorized corrected sequence: resume Change Initiate → early semantic/Purpose and actual 11-plus-operation native proof in owned temporary copies → complete native deltas, mappings and whole-payload rehearsal → ordinary complete-plan checkpoint → automatic Plan Review. The owner approved this timing correction and local-copy effects; no package download/install, paid/model dispatch, publication, actual archive, accepted-spec write, activation or execution authority is included. Initiate Dagster independently in its repository. This initial plan must not be accepted or archived as if the prepared payload had already become canonical specifications.

The owner approved Stage 2 corrections C1–C7, including the exact `f8cb1762` accepted-source merge, with “approve.” The merge is preserved at `ae58074b`. Change Update refreshes existing planning artifacts and returns to Plan Review; this approval grants no Execute, actual archive, accepted-spec write or publication effect. [The Stage 2 record](plan-review.md#accepted-correction-realization-for-change-update) carries the exact correction scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: Frozen baseline and correct validators

Record the source checkpoint, per-spec blob hashes, full requirement/scenario inventory, applicable active deltas and authoritative strict findings. Qualify exact package, CLI and Node identity for 1.8.0 and 1.14.1. Expected: reproducible baseline and complete failure inventory; candidate validation never changes the project pin. Current observations in [baseline](baseline.md) are diagnostic, not migration success.

### Automated Evidence 2: Representative conversion preserves meaning

Convert an early bounded batch containing a compound rule, authority exception, multiple scenarios and a placeholder Purpose in a temporary copy. Retain original headers/scenarios and map every obligation, condition, exception, responsibility and reference to its destination. Run targeted strict candidate validation and inspect the semantic mapping. Expected: no structural warning and no missing, weakened or invented obligation in that batch. A mapping assertion alone is not semantic proof. Before broad scaling, separately parse, strictly validate and actually archive a legitimate more-than-ten-operation native payload under 1.8.0 in an owned copy against a predetermined target. An identity/no-update probe is insufficient; the small feasibility check cannot replace whole-payload proof.

### Automated Evidence 3: Complete bulk result and integration payload agree

Check all accepted owners, every source requirement and scenario, cross-references and incoming active deltas against the complete payload. Validate the whole projected set strictly under both versions. In a safe disposable repository, apply the concrete bulk deltas through 1.8.0's actual archive route, then apply only the two Purpose repairs and compare all resulting spec bytes with the reviewed target. Expected: zero strict warnings/errors, exact target equality and no out-of-scope changes. This temporary exercise proves the projection, not canonical acceptance or archive.

### Automated Evidence 4: Actual accepted result retains runtime and scope

After complete native-plan review, independent delivery review, explicit acceptance and separately authorized completion, validate the actual accepted set strictly with 1.14.1 and the retained 1.8.0 runtime. Verify compatibility/configuration/generated integration are unchanged and final accepted bytes match the reviewed target. Expected: all accepted specs pass, no dropped scenario or meaning, and operational 1.8.0 remains selected. Completion owns this observation; it is not an Execute checkbox and cannot be marked passed from a temporary-copy result.

### Human Acceptance 1: The bulk conversion is faithful and ready for later upgrade

After independent Change Review and remediation, the owner assesses the original-to-result mapping, complete strict results, actual write route, outstanding overlap and recovery summary. Expected decision: accept the complete meaning-preserving conversion and exact two-Purpose repairs, with runtime activation still excluded. No production ETL run or host activation is required to make this specification-only satisfaction decision. Partial conversion, an unincorporated payload, a skipped strict check or an unresolved semantic mapping does not satisfy acceptance.

### Proof Method Gate

The decision is whether the converted set preserves accepted meaning and can be integrated by the existing route. Use direct semantic inspection, the actual pinned validators and one disposable archive exercise. Validator success alone cannot detect weakened rules; a diff alone cannot prove upstream applicability. The temporary repository is necessary because archive changes files and lifecycle state. Keep only copied specs/config, this change's eventual delta inputs and minimal Git state; no fake consumer ecosystem, scored experiment, new tests, registry or permanent proof harness. Stop/reframe if proof requires real-project activation, production data, a replacement archive transaction or growing generic apparatus.
