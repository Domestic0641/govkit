# First-plan delta-reconciliation false-pass evidence

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Direct observations

### Item 5C producer controls existed before the observed plan

The Item 5C delivery added a complete-plan rule requiring Change Initiate to
reconcile actual schema-reported planning artifacts before freeze. It requires
each planned delta to identify its accepted requirement owner and complete
scenario set, select the intended operation, preserve still-valid scenarios,
and fail when direct comparison and validation disagree. Focused tests covered
representative addition, modification, retirement, rename, no-delta, and
scenario-loss cases.

The delivered wording is strongest when a delta already exists: it begins its
archive-applicability operation with each schema-reported or planned delta.
The Item 7 observation tests the different direction—whether a material plan
effect reaches every relevant accepted owner when one owner is absent from the
delta inventory.

### Item 7 first-plan session declared reconciliation complete

Local Codex session `01a08606-7991-7a83-8144-13c43ee2a837` performed Item 7
Change Initiate after the Item 5C delivery was present in the trusted base. The
session reported that the schema showed all four required artifacts complete,
with seven capability deltas and a delivery-only task ledger. It then froze and
published the plan for independent review.

This is evidence of the producer's observable completion claim and workflow
sequence. It does not reveal private reasoning or prove which accepted owners
the producer considered but did not record.

### Git shows the omitted affected owner

Published plan checkpoint
`7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8` states that seven accepted
capabilities are modified. Its delta tree has no
`specs/governed-review/spec.md`, although the plan changes when a review-used
checkpoint becomes immutable. The accepted `governed-review` requirement at
the trusted base separately governs whether an automatic review checkpoint is
amended or preserved.

Owner-operated external Plan Review session
`01a08772-6b52-7110-b427-5e5e26d2b6d4` inspected the exact published
checkpoint and identified the missing owner. The presiding Plan Review record
accepted the finding as blocking: without a `governed-review` delta, the
accepted amend rule and the proposed reliance rule would remain normative and
contradictory.

After the owner approved the correction, commit
`b87a34541b18e3499b4827e97dd6d202e86149ba` added
`openspec/changes/preserve-reviewed-checkpoints-and-trial-isolated-change-work/specs/governed-review/spec.md`.
The same commit reconciled proposal, design, tasks, other affected deltas, and
the Plan Review record. This Git addition confirms that the missing accepted
owner required real plan correction rather than an explanatory-only review
note.

### Later review found related scenario counterevidence

Owner-operated external Change Review session
`01a0879e-971d-72a3-ad8c-828127588e10` later found that the Item 7 Plan Review
modification carried overlapping scenarios with incompatible Stage 1 results.
The finding was classified as a pre-existing accepted-spec defect carried into
a changed specification and was corrected through the plan route. This is a
second counterexample to complete accepted-owner-and-scenario reconciliation,
though it is not another omitted delta file.

### Item 5C acceptance records the bounded result

Local-only Item 5C review checkpoint
`b8cb3c3e860053402017fdf1a7dba3d8239ed603` records both Human Acceptance
decisions as waived. It supports required-section
placement and the delivery-only ledger within the observed Item 7 run, marks
delta reconciliation contradicted, and leaves review-focus improvement
partially supported but inconclusive. A waiver is not a pass.

## Reproduction or comparison

The omission can be reconstructed without the native sessions:

1. Inspect the accepted `governed-review` checkpoint requirement at Item 7's
   trusted base `4db9632ef445f1e77ba1bfa8ab3da1a6d2331385`.
2. Inspect Item 7 plan checkpoint `7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8`
   and its `specs/` children.
3. Compare the proposed reliance behavior with the accepted amendment behavior
   and observe that no `governed-review` delta reconciles them.
4. Compare `7a06d60..b87a345` and observe the newly added
   `specs/governed-review/spec.md` plus the related planning corrections.

The local sessions corroborate when the producer declared completion, when the
external reviewer detected the omission, and how the owner-authorized
correction proceeded. Git and the durable Plan Review record establish the
artifact-level defect independently of session availability.

## Separate downstream completed-glob evidence

When Change Update attempted the approved correction, its generated OpenSpec
1.8.0 workflow allowed changes only to existing output paths and forbade the
new delta file under the already-completed `specs/**/*.md` artifact. The owner
waived that restriction for this one file before `b87a345` could be created.

That observation supports the separate
`allow-new-files-in-completed-glob-artifacts` packet at commit `c5e0180`. It
shows why the correction was blocked after discovery; it does not explain why
Change Initiate omitted the accepted owner before first-plan freeze.

## Provenance

- Repository: `Domestic0641/openspec-governance-kit`.
- Item 5C delivery and review records: active change
  `make-first-plans-review-ready` and local-only review checkpoint `b8cb3c3`.
- Item 7 plan and review records: active change
  `preserve-reviewed-checkpoints-and-trial-isolated-change-work`, published
  plan checkpoint `7a06d60`, correction `b87a345`, and later reviewed delivery
  history.
- Session evidence: the three local Codex session identifiers named above.
  Only observable user/assistant messages, commands, paths, and recorded
  results relevant to this defect were used.

## Limitations

- One Item 7 plan establishes a concrete false pass, not its frequency across
  projects, models, or harnesses.
- The evidence does not establish why the producer omitted the owner, what it
  privately considered, or that any wording change will guarantee compliance.
- Item 7 is a large cross-lifecycle plan. Its complexity may make omission more
  likely, but the evidence does not establish causation.
- The later incompatible-scenario finding reinforces the reconciliation gap
  but differs from the initial missing-file symptom.
- Static fixtures can protect the required effect-to-owner procedure and a
  representative omission case; they cannot perform universal semantic plan
  interpretation.
- The raw session archives are local operational evidence and are not copied
  into this packet. The durable Git and review records remain the primary
  re-inspectable sources.
