# B1 design inputs

These are the design inputs from the B1 hand-rendered card run
([report](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/report.md),
sections 5 to 7, and
[evidence 3.4](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/evidence.md)).
This page records each input for the item that owns it. It does not redesign
anything. Items in the
[conversion roadmap](../2026-11-30-action-framework-conversion/roadmap.md) take these
inputs through that roadmap's own update.

## The owner's approval principle

The owner's guidance, from evidence 3.4, verbatim: "review only needs to human
intervention if there are substantive changes.... if the changes are updtes
within the boundaries of hte xisting approval then its fine. in general human
approval is for the overall intent/shape and not every last written detail...
that is a key princple of osgk . that the human approves an understanding of
intent, and the agnet records that in written artifacts.. corections /changes
to the artifacts are ok so long as the overall intent is not affected. so for
objective there may need to be more guidance around what the agent dceides vs
what hte human decides."

Where it goes:

- **Not a new principle.** It is the existing `planning.protected-meaning`
  rule in the design, and the protected-meaning rules in v1's planning
  standard. This roadmap's principle says the runtime enforces it.
- **Conversion A3, then A4a:** applying that rule to `idea.intent`: the guidance on what the
  agent decides and what the owner decides for objectives. It also covers
  folding the run's two stops into one: present one finished objective with
  recommended defaults, run `review-objective` first, and stop again only
  for a substantive change. B1b's H1 tests this on the card.
- **The current kit (v1):** this roadmap does not change it. Applying the
  principle to v1's workflows is a kit change and needs its own improvement
  capture.

## Questions for conversion A3, then A4a

- Preamble topics lack the bold lead-ins and a one-line summary field like
  the rules' `Intent`.
- "How to work this action" and "How to read a step" have no design source.
- Whether always-on rules and the preamble belong in `AGENTS.md` rather than
  on every card (B1b's H3).
- The definition of `idea.summary`.
- Whether `idea.intent` compares the objective with specs, or reads specs
  only when one bears on it.
- Whether the action's Notes are for the agent.
- The default `findings` route and the open-line stop have no preamble
  topic.
- There is no glossary of step types and fields for the agent.
- Whether to serve an action as structured data or a schema excerpt (H7). It
  needs its own design.
- **Card-only text:** each piece written only for B1's card needs a design
  source. The proof wording "reproduces B1's card", in A4a and in this
  roadmap's C1, may need to change to the card B1b accepts.

## Questions for conversion A6, then R2

- A related-targets view that shows ideas and changes together.

The questions for C1, C2 and C3 are recorded on those items in the
[roadmap](roadmap.md).
