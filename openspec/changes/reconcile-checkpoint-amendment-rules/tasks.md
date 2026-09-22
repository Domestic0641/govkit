## 1. Reconcile accepted checkpoint contracts

- [ ] 1.1 Compare the complete accepted `governed-work`, `governed-review`, `plan-review`, `change-review`, and `change-update` requirements and scenarios governing amendment, reliance, review baselines/results, successor corrections, and later acceptance.
- [ ] 1.2 Apply the complete `governed-review` `MODIFIED` requirement so reliance is decided before amendment, each authorized coherent batch can use its applicable linked successor, and ordinary non-reliance safety failures still fail closed.
- [ ] 1.3 Apply the complete `plan-review` `MODIFIED` requirement so each reviewed plan identity is preserved and a later independently authorized batch can use the next linked successor without creating commits per finding.
- [ ] 1.4 Verify `governed-work`, `change-review`, and Change Update’s separate “Change Update corrects the same governed lineage” requirement already express the intended preserved behavior and leave them unchanged unless direct accepted/delta comparison proves a gap.
- [ ] 1.5 Run the canonical archive-applicability protocol for all three modified requirements and reconcile any discrepancy before delivery is considered complete.
- [ ] 1.6 Apply the complete `change-update` `MODIFIED` delta for “Update interprets input and intended result” from Review Finding 1; preserve unaffected scenarios and authority boundaries while reconciling reliance, safe amendment, and later independently authorized coherent successor batches (Automated Evidence 1).

## 2. Reconcile canonical Operations mechanics

- [ ] 2.1 Align the relied-upon-checkpoint rule, checkpoint decision table, publication-check relationship, and numbered procedure around the ordered decision: meaningful reliance first, then every existing amendment-safety predicate.
- [ ] 2.2 Make substantive review baseline/result use immutable even when the checkpoint remains unpublished, dependency-free `HEAD`, while preserving provisional narration as non-reliance by itself.
- [ ] 2.3 Replace the lineage-wide one-successor stop with coherent successor batches: amend the current successor while provisional and safe, preserve it after reliance, and use the next linked successor only for later independently authorized work.
- [ ] 2.4 Preserve fail-closed behavior for ambiguous or unreliable base, tree, ownership, validation, publication, dependency, overlap, and current-state evidence.
- [ ] 2.5 Preserve the existing publication-evidence purpose and concurrency limitation without adding a post-amendment recheck or automatic race recovery.
- [ ] 2.6 Reconcile the first-plan special case so Change Initiate, Plan Review, and Change Update share an amendable working commit only until substantive review or another meaningful dependency relies on its identity.

## 3. Correct thin lifecycle consumers

- [ ] 3.1 Update Plan Review so substantive baseline/result use is an explicit reliance boundary and authorized correction uses the applicable coherent successor batch rather than one lifetime successor.
- [ ] 3.2 Update Change Review so automatic review records amend an `execute:` working commit only before substantive Change Review has fixed that identity and Operations still selects amendment.
- [ ] 3.3 Keep all three skills thin by linking to Operations instead of copying its decision table or Git procedure.
- [ ] 3.4 Inspect directly affected consumers and remove any remaining contradictory one-successor or post-review-amendment instruction.
- [ ] 3.5 Correct the Change Update skill’s step 7 and checkpoint section from Review Finding 1 to consume Operations’ shared rule, preserving local timing, correction limits, handoff, and stops (Automated Evidence 2).

## 4. Keep documentation and distribution proportional

- [ ] 4.1 Verify `.openspec-kit/docs/governed-git-lineage.md` remains accurate without modification.
- [ ] 4.2 Verify no README, onboarding, Governance kernel, CLI, hook, service, controller, or testing-guide change is required.
- [ ] 4.3 Verify every changed Operations and lifecycle-skill file remains inside the existing `.openspec-kit/` and `.agents/skills/osgk-*/` distribution boundary.

## 5. Prove the corrected rule

- [ ] 5.1 Record the Automated Evidence 2 cross-surface scenario matrix, including the `change-update` requirement and Change Update skill added for Review Finding 1, covering safe pre-reliance amendment, substantively reviewed unpublished identity preservation, provisional narration, a relied-upon successor followed by later authorized work, several findings in one batch, and unresolved non-reliance safety failure.
- [ ] 5.2 Reconstruct the `confirm-governed-frame` failure sequence and show that substantive Change Review reliance preserves the exact delivery identity and selects qualified successor continuation rather than amendment.
- [ ] 5.3 Run only affected existing inexpensive structural and distribution tests; do not recreate a broad checkpoint fixture unless delivery evidence proves a distinct regression value.
- [ ] 5.4 Run strict change validation, direct accepted/delta comparison, applicable link and anchor checks, and `git diff --check`.
- [ ] 5.5 Re-read the complete delivery for minimum sufficiency and remove any unrequired ledger, registry, controller, hook, helper, checkpoint service, commit-per-action behavior, or other machinery.
