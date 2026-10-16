# Change Review findings

## Stage 1 source

Isolated `paseo-session: contained (pi-reviewer)` session
`d3899862-0d5d-4e67-82eb-65acebae81f5`, target `18c6afcf`, baseline
`ba687c05`. Owner first selected Astra low, then replaced that selection with
“actually opus 5.5 low.” before dispatch. Requested and observed:
`claude-bridge/claude-opus-5-5`, reasoning `low`, provider `pi-reviewer`.
Helper returned completed, cleanup true, post-check completed and no format
problems. Result admitted as usable. Configured read-only access and repository
post-check are not an OS sandbox and cannot detect pushes or outside writes.
The reviewer did not rerun checks and did not fully inspect completion guards.

## Review Finding 1 — stale roadmap inspection rule

Stage 1 identified `standards/roadmaps.md:96–98` (under `.openspec-kit/`):
“Inspect only linked or clearly relevant” and archive-on-adoption only.
Stage 2 directly verified this contradiction with the approved full scan and
partial-use outcome. **Accept / plan correction, blocking now:** agents loading
both standards receive opposing instructions. The Documentation Plan omitted
this consumer. Proposed correction: replace this rule with the canonical scan
and planning-disposition references, retaining bounded detailed reads.
Authority: review records only; expanded delivery awaits owner approval.

## Review Finding 2 — publication excludes partial-use remainders

Stage 1 identified `standards/operations-and-handoffs.md:432–454` and
`:482–489`. Stage 2 verified the publication gate admits only separately
approved adoption/disposition and enumerates only archive-related paths.
**Accept / plan correction, blocking now:** the published execution path must
admit the approved partial-use remainder and confirmation-based authority.
Reconcile publication and directly affected accompanying-history checks with
the existing delta requirements; preserve exact paths, unrelated-content
protection, non-force integration and all existing safety gates.

## Review Finding 3 — placement authority conflicts

Stage 1 identified `osgk-roadmap-develop/SKILL.md:164–166`; Stage 2 verified
“separately authorized” packet effects remain there, and the linked
`standards/harness-workspaces.md` isolated-roadmap section enumerates only
adoption/archive effects. **Accept / plan correction, blocking now:** reconcile
these exact placement consumers with confirmed-plan packet authority and
explicit remainder enumeration. No new workspace mechanism or effect grant.

## Review Finding 4 — deferred drift check has no completion invocation

Stage 1 raised a medium-confidence gap: Initiate does not integrate a plan
separately, so the default-packet drift check needs an explicit consuming step
at final integration. Stage 2 inspected Change Complete's integration entry
and found no named used-packet comparison. **Accept / plan correction,
blocking now:** define the check at Change Complete before integration and
verify the existing integration scope admits only enumerated packet effects.
Do not presume a code defect: inspect the guards and change them only if the
approved correction establishes that they reject the required effect. Any
new code requirement must be planned explicitly before implementation.

## Review Finding 5 — evidence scope is too strong

Stage 1 challenged the claim that the six surfaces are sufficient. Stage 2
accepts the limitation: the recorded checks passed for the planned write set,
but do not establish the complete workflow through placement/publication.
**Accept / plan correction with evidence correction, blocking now:** extend
Manual Check 1 through those gates after the expanded documentation work.
Preserve the passing structural check results as scoped evidence, not proof
of complete behavioral delivery. No acceptance is inferred.

## Consolidated route and owner decision

Delivery is **not stable**. The defects are omissions in the reviewed plan,
not permission for Review to edit implementation. Proposed route:
owner approves exact expanded correction → Change Update → Plan Review →
Change Execute under qualified authority → originating Change Review.
Expand the Documentation Plan/tasks to the named standards and skill sections,
plus `.openspec-kit/docs/governed-git-lineage.md` if its packet-publication
summary repeats the obsolete restriction. Reconcile relevant spec deltas only
where needed to realize the already confirmed outcome. No new classifier,
command, integration mechanism, backlog cleanup, packet mutation, roadmap
strategy write, Windows action, publication or acceptance is authorized.
Owner approval pending; no correction applied.

## Owner correction approval

After the explanation of conflicting old rules and the proposed expanded
plan/review/execution route, the owner answered “approve.” This approves the
consolidated correction above, preserving the outcome and listed exclusions.
Change Update realizes this packet in proposal/design/tasks; no delivery
mutation occurs before stable Plan Review.
