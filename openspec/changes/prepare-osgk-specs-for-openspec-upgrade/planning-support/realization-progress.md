# Realization progress

This record explains the current state of the native migration payload, how it was produced, and what remains before ordinary Plan Review. Current method: [design](../design.md#conversion-method). Current mapping: [behavior map](behavior-map.json).

## Current payload: behavior-unit re-split

The owner approved the requirement-refactor advisory's method with “YES apply it”. The clause-by-clause draft (325 MODIFIED, 2,097 ADDED) was replaced. Each overlong source requirement is now split by behavior: one actor, trigger or situation, and result, together with its conditions, exceptions, limits, stops and recovery.

- **Sources:** all 325 overlong requirements across 23 owners, against source checkpoint `7ad3d59fe92046ed08381a5e0b53bbac604b5dee`.
- **Result:** 325 MODIFIED and 1,226 ADDED requirements. The projected accepted set has 1,604 requirements.
- **Text:** 1,340 destinations are verbatim source sentences, regrouped. Every other destination records its edit, by class:
  - `antecedent-repair` (177): a subject pronoun replaced by the exact source actor, a list lead repeated, or a sentence end re-punctuated after a split.
  - `compression` (15): a minimal rewording needed for one behavior to fit in 500 characters, with every member and condition kept.
  - `keyword-normalization` (19, all in `governed-work`): see the pending decision below.
- **Scenarios:** every original scenario stays verbatim under its original header in the MODIFIED block. Each ADDED requirement carries original scenarios that exercise it (1,891 copies) or, where none does, a minimal derived scenario that adds no condition, outcome or route (61).
- **Measurement gaps:** none used. No `**Label**:` lines or inner headers appear in descriptions.

## Checks performed

- Mechanical authoring checks for every owner: complete source-sentence coverage, at most 500 characters per description, SHALL/MUST present, unique headers, a witness for every ADDED requirement, and no orphaned opening pronoun without a recorded repair.
- Strict change validation passes under OpenSpec 1.8.0 and the existing 1.14.1 candidate.
- [Disposable archive rehearsal](behavior-rehearsal.json): 1.8.0 archive applied 325 modified and 1,226 added operations in an owned copy. All 53 requirements outside the migration remain byte-identical. No original scenario is missing, and every mapped description is present. After the two Purpose patches were applied in the copy, all 23 projected specs pass strict validation under both 1.14.1 and 1.8.0.

These are structural and coverage results. They do not prove semantic preservation of the 211 non-verbatim edits or the 61 derived scenarios; those need semantic review.

## Keyword normalization (owner-approved)

Some `governed-work` requirements are written mostly as descriptive statements (“X requires Y”, “X remains Z”). Strict OpenSpec requires SHALL or MUST in every requirement. Wherever possible, descriptive sentences were grouped with a related SHALL sentence and left unchanged. In 19 places no host fits within 500 characters, so the draft adds SHALL to an existing statement without changing what it says. The advisory classed this as needing owner approval; the owner approved all 19 with “approve”. Each instance is recorded in the behavior map with class `keyword-normalization`.

## Historical records

These records describe the superseded clause-split payload. They remain as history, not current proof: [whole rehearsal](whole-rehearsal.md), [whole rehearsal data](whole-rehearsal.json), [refreshed applicability](refreshed-applicability.json), [refreshed rehearsal](refreshed-rehearsal.json) and [structural check](source-refresh-structural-check.json). The early eleven-operation known-answer probe and the failed blank-line equality comparison remain valid observations about 1.8.0 archive behavior.

[Source drift](source-drift.json) still records the overlap with `improve-governance-confirmation-performance-and-errors`. That change lands first. Afterwards, refresh the affected owners through the ordinary correction route.

## Remaining before ordinary Plan Review

1. Fresh readiness check, then the complete-plan checkpoint.
2. Automatic Plan Review, whose semantic review covers the non-verbatim edits and derived scenarios.
