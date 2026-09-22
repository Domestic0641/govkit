## Why

OSGK can currently replace a checkpoint after substantive review has relied on its identity. The shared reliance rule says to preserve that checkpoint, but later operative instructions can still select amendment when Git reports an unpublished, dependency-free `HEAD`. Those instructions can also treat one correction successor as the end of the lineage, contrary to the accepted rule that a relied-upon successor remains immutable and later authorized work continues in another coherent linked batch.

The active [source improvement](../../../../improvements/archive/2026-09-21-reconcile-checkpoint-amendment-rules/improvement.md) records an observed Change Review incident in which a substantively reviewed delivery checkpoint was replaced by amendment. This standalone correctness repair restores the already-established checkpoint model without joining or changing the active Plan Review CLI roadmap.

## What Changes

- Reconcile the canonical Operations reliance rule, decision table, publication check, and numbered Git procedure so meaningful reliance is decided before amendment safety.
- Preserve the distinction between merely narrating a provisional hash and substantively using that identity as a review baseline or result.
- Define successors per coherent, independently authorized batch: amend the current successor while it remains provisional and safe, preserve it after reliance, and use the next linked successor for later authorized work.
- Reconcile the accepted `governed-review`, `plan-review`, and `change-update` contracts with that behavior while preserving their complete applicable scenario inventories.
- Make Plan Review, Change Review, and Change Update thin consumers of Operations so none can amend an identity after substantive review has relied on it.
- Add focused semantic, structural, OpenSpec, and owner-readable acceptance evidence without recreating a broad Git fixture suite.

The change does not add commit-per-action, commit-per-review, or commit-per-finding history; a checkpoint registry or ledger; a helper, service, controller, state machine, hook, sidecar, daemon, runtime, or CLI; automatic race recovery; a new review stage; or a lineage-wide successor quota.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`: Make reliance-before-amendment explicit and remove the false one-successor lifetime ceiling while preserving fail-closed safety and lifecycle authority.
- `plan-review`: Preserve every substantively reviewed plan identity and express post-reliance correction as coherent successor batches rather than one lifetime successor.
- `change-update`: Make amendment conditional on no meaningful reliance and all remaining safety checks; preserve reviewed successors and use linked successors for later independently authorized coherent batches.

## Impact

Delivery will update the canonical checkpoint instructions in `.openspec-kit/standards/operations-and-handoffs.md` and the thin consumers in `.agents/skills/osgk-plan-review/SKILL.md`, `.agents/skills/osgk-change-review/SKILL.md`, and `.agents/skills/osgk-change-update/SKILL.md`. It will verify, but is expected not to change, `.openspec-kit/docs/governed-git-lineage.md`, root entry-point documentation, `.openspec-kit/GOVERNANCE.md`, `governed-work`, and `change-review`.

No production runtime, dependency, API, branch topology, publication policy, or roadmap state changes. The change remains inside existing distribution roots.

## Evidence and Acceptance Plan

### Automated Evidence 1: Delta operations preserve accepted checkpoint behavior

For `governed-review`, `plan-review`, and `change-update`, directly compare each complete `MODIFIED` requirement with its current accepted owner and full scenario inventory, run the archive-applicability protocol, inspect `openspec show reconcile-checkpoint-amendment-rules --json --deltas-only`, and run strict validation. Compare Change Update’s separate “Change Update corrects the same governed lineage” requirement and retain its already-correct preservation behavior. The resulting accepted contracts must preserve unaffected scenarios while removing only the false successor ceiling and conflicting amendment ordering.

### Automated Evidence 2: Canonical and consumer surfaces agree on six checkpoint cases

Inspect the actual meaning of Operations, `governed-review`, `plan-review`, `change-update`, preserved `governed-work` and `change-review`, and all three affected lifecycle skills against six cases: safe pre-reliance amendment; unpublished but substantively reviewed identity preservation; provisional narration without reliance; a relied-upon successor followed by later authorized work; several findings consolidated into one batch; and an unresolved non-reliance safety failure that still fails closed.

### Automated Evidence 3: Existing structural and distribution protections remain valid

Confirm the current test inventory and run only affected inexpensive checks, expected to include `node --test tests/distribution-boundary.test.mjs tests/documentation-target-review.test.mjs`. Do not recreate the retired broad Git-lineage fixture or use ordinary prose-presence assertions as semantic proof.

### Automated Evidence 4: OpenSpec and repository validation pass

Run change-specific strict OpenSpec validation, required accepted/delta comparisons, applicable link and anchor checks, and `git diff --check`. Run broader checks only if delivery changes a shared assumption those focused checks cannot cover.

### Automated Evidence 5: The observed failure class selects preservation

Reconstruct the `confirm-governed-frame` sequence as a reasoning/evidence scenario: an `execute:` checkpoint becomes the substantive Change Review baseline, review records then need checkpointing, and Git still reports unpublished dependency-free `HEAD`. The corrected rules must preserve the reviewed delivery identity and select a qualified successor rather than amendment.

### Human Acceptance 1: The checkpoint lineage is understandable and proportional

After independent Change Review, present a compact lineage `P0` -> substantive review -> `S1` -> substantive re-review/reliance -> later authorized correction -> `S2`, alongside a safely amended pre-reliance provisional checkpoint. Acceptance passes when the owner confirms that review freezes the exact identity it uses, publication is not required for reliance, narration alone does not freeze a tip, relied-upon successors do not exhaust continuation, coherent batches do not create commits per finding, and no new checkpoint machinery was introduced.

## Source Preservation

The proposal, design, complete deltas, tasks, and evidence plan preserve the external advisory packet's material conclusions, rationale, alternatives, assumptions, limitations, and host-validation obligations. No separate support record is needed because those native artifacts can retain the decision-relevant meaning without becoming overloaded.
