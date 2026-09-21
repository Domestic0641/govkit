# Delivery Evidence

## Automated Evidence 1: The OpenSpec change remains structurally valid

**Result: passed.** OpenSpec 1.8.0 reported one `ADDED` requirement with four
scenarios for `governed-work`. Direct comparison with the accepted capability
confirmed that archive will append that complete requirement without replacing
or omitting an accepted requirement or scenario. `openspec validate
make-external-advisory-packets-artifact-ready --strict` and `git diff --check`
passed.

## Automated Evidence 2: Existing triggered repository checks pass

**Result: passed.** The documented triggers selected
`documentation-target-review`, `distribution-boundary`, and
`osgk-release-bundle`. All 16 checks passed from the clean working commit. An
earlier pre-checkpoint run passed 15 checks and the built-bundle case stopped
with `release-source-dirty`, its intended source-cleanliness guard; the clean
checkpoint rerun resolved that sequencing condition.

No distributable mirror needed synchronization: `.openspec-kit/distribution.txt`
distributes `.openspec-kit/` and `.agents/skills/osgk-*/` directly. The changed
canonical files are already inside that declared boundary, and no file was
added outside it.

## Direct delivery inspection

The shared Operations rule owns the complete final-response boundary and the
unchanged admissibility, current-gap, preservation, and authority checks. The
template supplies the copy-ready shape. Getting Started explains the owner
action and distinguishes saving from canonical adoption or retention.

Improvement Capture, Roadmap Develop, Change Initiate, Plan Review, and Change
Review were inspected. Each already invokes the shared Operations procedure
and retains only its local workflow duties, so no consumer edit was justified.
Root managed guidance and existing navigation still lead to the same canonical
owner and template. No duplicate procedure, filename rule, registry, automatic
ingestion, typed schema, mandatory retention, lifecycle authority, or
publication authority was introduced.

Same-context rewrite covered the revised Operations passage (external producer
and presiding-agent readers), packet template (external producer), and Getting
Started passage (owner). All three were materially simplified around the
reader's action while retaining the exact delimiters, runtime-update exception,
responsibilities, safeguards, and authority boundaries. No meaning ambiguity
required Change Update.

## Human Acceptance 1: The returned response is directly preservable

**Result: pending owner judgment in Change Review.** Use this representative
eligible external-advisory final response:

```markdown
# External Governed Work Packet

## Keep the artifact-ready packet contract small and advisory

## Provenance

- **Workflow:** Change Review Stage 1
- **Repository:** `Domestic0641/openspec-governance-kit`
- **Exact inspected Git checkpoint:** `<delivered execute checkpoint>`
- **Target:** `make-external-advisory-packets-artifact-ready`

## Procedure basis

- **Shared external-advisory procedure:** Operations, “Reuse owner-operated external advisory work”
- **Governed skill:** `osgk-change-review`
- **Eligible work performed:** Read-only inspection of the delivered packet-return contract

## Responsibility

- **Work completed externally:** Assessed contract coherence and authority boundaries
- **Work remaining locally:** Presiding Change Review applicability, Stage 2, evidence verification, and acceptance
- **Local or governed-agent verification required:** Verify the exact checkpoint and triggered checks
- **Limitations:** Advisory review of the named checkpoint only; no repository mutation or lifecycle authority

## Evidence and decisions

- **Important evidence and assumptions:** Operations owns the rule; the template owns document shape; Getting Started owns the owner action
- **Owner decisions or confirmations:** None
- **Unresolved matters:** Human Acceptance remains with the owner

## Workflow result

The delivered guidance forms one coherent contract: an eligible external
agent returns one unfenced Markdown packet with a stable heading, descriptive
title, required provenance and limitations, and an explicit end marker. The
packet remains advisory and creates no retention, lifecycle, or publication
authority.

— End of External Governed Work Packet —
```

Acceptance prompt: save the representative response verbatim as a Markdown
file and inspect both its source and rendered form. Confirm whether it has one
clear packet boundary, a useful descriptive title and result, complete
provenance and limitations, and no suggestion that the saved artifact is
canonical, retained automatically, or authoritative. If any condition fails,
identify the concrete mismatch. No acceptance is inferred from delivery.

## Delivery reconciliation

The delivered files implement the additive delta and the complete
Documentation Plan without changing historical records. The retained advisory
source remains at `external-advisory.md`. Automated Evidence 1 and Automated
Evidence 2 are complete. Human Acceptance 1 remains pending for Change Review.
The change is standalone and has no roadmap effect.

## Change Review verification

At delivery checkpoint `950bad9cd84f949e0904af6674623a726e491120`,
the presiding reviewer independently observed:

- OpenSpec status and Apply instructions report the `spec-driven` schema,
  complete planning artifacts, and 12/12 tasks complete.
- `openspec show make-external-advisory-packets-artifact-ready --json
  --deltas-only` reports one `ADDED` `governed-work` requirement with all four
  planned scenarios. Direct comparison confirms no accepted requirement or
  scenario is replaced or omitted.
- `openspec validate make-external-advisory-packets-artifact-ready --strict`
  passed under OpenSpec 1.8.0.
- The triggered `documentation-target-review`, `distribution-boundary`, and
  `osgk-release-bundle` groups passed 16/16 checks.
- `git diff --check` passed and the worktree was clean before review-record
  mutation.

These observations support Automated Evidence 1 and Automated Evidence 2
within the recorded repository, runtime, and checkpoint conditions. They prove
structure, source relationships, and the selected test contracts; they do not
prove the owner's save-verbatim judgment.

External Stage 1 found no material delivery defect and identified only
CR-S1-001: use the actual returned external packet, rather than the prepared
specimen alone, for Human Acceptance 1. The packet's material reasoning and
limitations are preserved in `findings.md` and this evidence record; no second
packet copy is needed.

## Change Review Stage 2 owner correction

The owner subsequently identified a protected-plan defect: the plan replaced
the intended reasoning-transfer and faithful native-artifact realization
outcome with a save-verbatim Markdown-packet outcome. `findings.md` preserves
that input as CR-OWNER-001 under its original owner source and records its
accepted, blocking plan-correction disposition.

This changes the meaning of the earlier proof as follows:

- The observations and Automated Evidence results above remain truthful
  historical evidence for delivery checkpoint
  `950bad9cd84f949e0904af6674623a726e491120` and its conformance to the then
  stable plan.
- They do not prove the corrected owner outcome and do not support acceptance
  readiness after the plan defect was identified.
- Human Acceptance 1 for direct Markdown preservation is void. It must not be
  presented, inferred, or reused for the corrected plan.
- The external Stage 1 assessment remains useful only for its review of
  conformance to the rejected plan. It cannot establish that the governing
  plan selected the right outcome.
- The current `external-advisory.md` is evidence of the narrowed translation,
  not an authoritative substantive source for the replacement plan.

No delivery file, planning artifact, task checkbox, accepted specification,
roadmap, or implementation surface was changed during this Stage 2 action. In
particular, no source-level reversal of Operations, the packet template, or
Getting Started has occurred. Published checkpoint `950bad9c` and its history
remain preserved. Physical removal of rejected presentation-only behavior must
wait for Change Execute after a replacement plan passes Plan Review and the
owner separately authorizes execution.

The qualified next action is a replacement-level Change Update in the same
OpenSpec change, followed by an effectively-new Plan Review. The correction
must restore the original substantive external-advisory objective before
replanning; this review checkpoint grants no planning or implementation
authority.
