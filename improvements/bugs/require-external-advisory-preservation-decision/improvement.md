# Require an explicit external-advisory preservation decision

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Require an explicit external-advisory preservation decision
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Before completing durable incorporation, the external-advisory procedure
requires the presiding governed agent to decide whether normal owning records
preserve the packet's useful source reasoning. If not, the agent must retain
the complete curated packet as a linked, attributed, checkpoint-bound,
noncanonical source.

In a representative Roadmap Develop Review, an external packet contained
substantial technical findings, counterexamples, alternatives, evidence
requirements, limitations, and a detailed source index. The presiding agent
summarized its strategic conclusions into the roadmap collection, declared the
workflow complete, and only recognized afterward—when the owner asked directly—
that the full source reasoning had not been preserved.

Every workflow consuming external advisory work should make and record this
decision before reporting durable incorporation complete.

## Current understanding and evidence

- Operations already requires faithful incorporation of material conclusions,
  reasons, alternatives, trade-offs, boundaries, deferrals, limitations,
  applicable owner decisions, and revisit conditions.
- The accepted `governed-work` specification separately requires a
  proportional decision about whether normal records preserve useful source
  reasoning. It requires complete curated packet retention when substantial
  reasoning would otherwise be expensive to reconstruct or would overload the
  canonical artifact.
- The existing `external-governed-work.test.mjs` check verifies that these
  requirements appear in Operations and that one example packet has the
  expected labels. It does not verify that a consuming workflow treats the
  preservation decision as a completion condition or records the selected
  result.
- The observed Roadmap Develop Review preserved the main conclusions and local
  dispositions, but not the packet's full decision-support value. The roadmap
  remained intentionally concise, making the procedure's packet-retention
  branch directly applicable.
- The defect was detected only after completion through an owner question.
  This is evidence of a workflow-compliance and coverage gap, not evidence that
  every external packet must be retained.

The originating project identity and private session location are unnecessary
to reproduce the failure mode and are intentionally omitted. The observation
is limited to one session, but the missing completion check applies to all five
eligible external-advisory consumers.

## Exploration, ideas, and options

Leaving the procedure unchanged and relying on agent attention preserves the
current failure mode: the retention rule is easy to overlook near the end of a
long shared procedure.

Making every external packet permanently retained would be simpler to test but
would contradict the accepted proportional rule and create redundant records
for routine results whose useful meaning is already fully preserved.

A registry, completeness matrix, fidelity score, transcript archive, or
semantic comparison system would add machinery that the observed defect does
not require.

The minimum complete correction is to make the existing two-way decision an
explicit completion condition at each consuming workflow's incorporation
boundary. The workflow should record one of two results in its existing record
or support-material decision:

1. normal owning records preserve the packet's useful source reasoning, so no
   separate packet is retained; or
2. substantial reasoning would otherwise be lost or expensive to reconstruct,
   so the complete curated packet is retained and linked from the owning
   record.

Focused behavioral tests should cover both branches, including one substantial
Roadmap Develop packet and one routine result. Structural checks that merely
find the governing words are insufficient evidence of the completion behavior.

## Recommendation and likely value

Make the preservation decision an explicit completion condition in the
accepted requirement, Operations procedure, and five consuming workflow
skills. Keep the shared rule in Operations; consumer skills should state only
their local completion consequence instead of copying the full procedure.

Require the selected result and, when retained, the packet locator to appear in
the workflow's existing review, planning, or support-material record. Add
focused tests that fail when a consumer can complete without either decision.

This should preserve expensive external reasoning when it matters, avoid
redundant retention when normal records are sufficient, and make the existing
accepted contract harder to skip without adding a new record system.

## Related proposals and roadmap fit

No active proposal duplicates this defect. The active
`durable-agent-session-provenance` proposal concerns optional lookup from Git
checkpoints to retained native harness sessions; it does not govern whether an
External Governed Work Packet must be preserved during durable incorporation.

The active deterministic-governance-action-packets roadmap does not clearly own
this correction. The packet should remain standalone advisory input unless an
authorized Roadmap Develop or Change Initiate workflow later adopts it.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize implementation, specification changes,
roadmap adoption, or external publication. It does not require retention of
every packet, preserve raw transcripts or chain-of-thought, create a packet
registry, or replace the canonical ownership of current constraints.

The observed failure establishes that the present instruction and structural
test did not reliably produce the required decision in one Roadmap Develop
Review. It does not establish the frequency of the defect or prescribe the
exact future test harness beyond the two decision-bearing cases.
