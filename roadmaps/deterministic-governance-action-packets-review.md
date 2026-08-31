# Minimum viable task-contract architecture roadmap review

This project-owned record holds the current reviewed baseline for the
[incremental deterministic Governance automation roadmap](deterministic-governance-action-packets-roadmap.md).
It is operational evidence, not canonical strategy or lifecycle authority.
The complete review episode is preserved in the
[roadmap review archive](reviews/archive/2026-08-31-minimum-viable-task-contract-architecture-review.md).

## Current reviewed baseline

- **Result:** Stable after automatic bounded Focused Roadmap Review, no Stage 1
  findings, scoped validation, and a passing isolated Fresh Reader.
- **Immutable base:** `0107645d423f6bf1331834aac9d0be7f78ed3eda`.
- **Frozen authoring checkpoint:**
  `cb9ec07e10d4c52e1a11b210129ca3e0bf50de5f`; the final `roadmap:`
  checkpoint is reported by the Roadmap Develop handoff.
- **Minimum contract:** v0 contains only identity, objective, inputs,
  owner-readable prose or Markdown procedure, and output schema.
- **Runtime boundary:** Candidate-specific preparation gathers declared inputs
  and renders the packet; completion validates candidate-result identity and
  schema/integrity and returns the validated task result.
- **Rule use:** The procedure uses ordinary Markdown links or source anchors to
  canonical owners. Item 4 adds no binding or mechanically resolved rule-
  delivery subsystem.
- **Governed frame:** Governance remains responsible for the visible reliable
  frame. Existing `--frame-ref` is opaque provenance/correlation plumbing, not
  a dereferenceable authority-bearing frame artifact.
- **Migration and qualification:** Candidate/shadow authority, complete bounded
  Preflight ownership, Stage 1 semantic breadth, proportional synthetic
  qualification, and Item 4 then Item 5 sequencing remain unchanged.
- **Deferred architecture:** Richer gates, rule identities and delivery, typed
  frame interfaces, transformations, actions, receipts, graphs, and common
  runtime extraction are possible later work, not Item 4 requirements.
- **Engine boundary:** Common machinery remains ineligible until at least two
  activated contracts demonstrate materially similar needs.
- **Current lifecycle state:** OpenSpec change
  [`define-preflight-task-contract`](../openspec/changes/define-preflight-task-contract/proposal.md)
  now holds the stable reviewed Item 4 plan. No implementation, task contract,
  runtime, automatic consumption, operational shadow, promotion, or Item 5
  work has been authorized or begun.

## Next governed action

The roadmap's Item 4 lifecycle state was later found stale after Change
Initiate and stable Plan Review completed for
[`define-preflight-task-contract`](../openspec/changes/define-preflight-task-contract/proposal.md).
Owner Direction entered this human, bounded, context-integrated roadmap review.
Stage 2 confirmed a mechanical roadmap-layer correction only: Item 4 is
`Active`, its active-change link is explicit, and the next-action pointer is
separately owner-authorized Change Execute for that change. The objective,
item outcome, sequence, dependencies, boundaries, qualification proof, Item 5
gate, and execution authority are unchanged. Focused link/status inspection
and `git diff --check` passed; no isolated reviewer was dispatched for this
clerical lifecycle synchronization.

The exact next action is separately owner-authorized Change Execute for
`define-preflight-task-contract`. This review and correction do not authorize
or begin it.
