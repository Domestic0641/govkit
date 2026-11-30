# Disposition

- **Date:** 2026-10-28
- **Authority:** Owner approval of the active-packet reconciliation ("Agree except I think the windows handoffs proposal can be withdrawn", 2026-10-28)
- **Result:** Adopted
- **Destination:** [Item A4a of the action framework conversion roadmap](../../../roadmaps/archive/2026-11-30-action-framework-conversion/roadmap.md#a4a-adopt-the-planning-frame-and-change-drafts)
- **Source:** [`improvement.md`](improvement.md)

The packet was moved intact from
`improvements/features/documentation-family-authoring-in-planning/`, together
with its `evidence.md` and `support-brief.md`. Only relative link destinations
were adjusted.

The action framework design at `osgk-design-final` had already taken the
packet's substance. The conversion roadmap adopts that design into the kit.
A trace check before archiving found a home for every part of the
recommendation:

- **Parts 1 and 4, principles, the kit overlay and placement:** the rules
  `docs.one-owner`, `docs.quality` and `docs.agent-instructions`, which cite
  this packet as their source. They are adopted with the rules in A4a.
- **Parts 2 and 3, family planning and drafting the settled wording:** the
  `plan-documentation` step of `change.write` and the tasks template's
  Documentation section (design tasks D1 and D2; open item 26), adopted in
  A4a.
- **Part 5, enforcement:**
  - the rule that a test of a link between a source and its documents never
    requires copied text, in the testing rules;
  - the execution check of each referring document and the review comparison
    with the plan, in task D5's criteria for the execute and review actions
    (conversion A1a and A1b).
  The packet's four regression scenarios are the checks those criteria should
  meet.
- **Part 6, applying the principles to the kit's shared instructions:** the
  conversion replaces `workflow-rules.md`, `harness-workspaces.md` and the
  skills with action text and rules (A4a, A4b and the runtime cutover).
- **Part 7, `osgk-manage-documentation`:** the mapping brief's decision M7
  drops it as a workflow. Documentation duties go to `change.write`'s
  documentation decision and the tasks template.

The roadmap is the canonical strategy; this packet remains advisory support.
