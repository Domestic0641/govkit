# Roadmaps

Use this standard when deciding whether work needs a roadmap or when creating,
revising, sequencing, supporting, or archiving one.

## Choose a roadmap

Use a roadmap for one functional outcome with an identified audience when
delivery needs multiple sequenced OpenSpec changes and decisions must remain
durable across them.

Do not create a roadmap merely because one coherent change contains substantial
research, architecture, or implementation complexity.

## Define bounded items

Apply the [simplest-complete-result rule](change-boundaries.md#choose-the-minimum-sufficient-result)
to the objective and proposed sequence. Keep items that each deliver a useful,
complete outcome needed to achieve the objective. Supporting work that is not
useful on its own may remain a separate item only when combining it with other
work would create a material authority, safety, permission, recovery, delivery,
risk, or proof problem. Retain necessary safety, documentation, and proof.
Preserve useful optional work only through a separately authorized active
improvement packet.

Before asking the owner to approve the roadmap, compare the recommended
sequence with a credible simpler sequence that could still achieve the
objective. Make the practical difference visible, reject a simpler approach
that omits necessary work or safeguards, and remove or separately
route attractive deferrable work. A candidate item's existence is not evidence
that it has independent value.

Use the [change-boundary standard](change-boundaries.md) to propose the
smallest sequence that can reach the objective. Each item must still fit one
coherent governed execution. Do not add items for ceremony or combine work
that exceeds the change boundary.

Each roadmap item is a candidate OpenSpec change. State:

- its lifecycle status: `Proposed`, `Ready`, `Active`, or `Done`;
- its coherent outcome;
- why it belongs at that point in the sequence;
- important dependencies and boundaries; and
- the primary real-use scenario that will show the outcome works.

When supporting work needs a separate item for one of those material delivery
reasons, record the original objective and make clear that the item still
serves it. Use Change Boundaries' [rule for supporting work and separate
outcomes](change-boundaries.md#keep-supporting-work-tied-to-the-objective-that-needs-it).

Do not prewrite the item's proposal, requirements, design, or tasks.

## Sequence real dependencies

Sequence items when their outcomes, write sets, decisions, proof, or safe
delivery depend on one another. A roadmap is not a global concurrency lock.
Independent dependency-ready items may be active together, but each governed
action still targets one change. Resolve material overlaps before parallel
work.

## Preserve important reasoning

Before writing project-owned artifacts, `osgk-roadmap-develop` decides whether the
roadmap can preserve its important background concisely. When research,
recommendations, trade-offs, rejected paths, or architecture decisions would
overload the roadmap or be lost, propose an exact support-brief path for owner
approval.

A support brief:

- is optional and has no mandatory template;
- distinguishes facts, assumptions, recommendations, decisions, rejected
  paths, sources, limits, and revisit triggers when relevant;
- may reuse an existing source only when that source records the developed
  reasoning and is explicitly linked as canonical; and
- must not be an empty placeholder or a copy of a controlling source.

An unrelated but useful opportunity may be recorded under `improvements/`
only through Improvement Capture's conversational durable-write confirmation
after its proportional same-context review and owner-approved exact local
effects. That review is not independent and the packet does not enter the
active sequence.
Inspect only linked or clearly relevant active packets during roadmap work.
When the owner adopts one, archive its intact folder with a disposition and
link that archived support from the roadmap.
An explicit owner request to compare a named proposal set or proposals matching
one bounded outcome criterion makes that set relevant. Use summary-first
comparison, identify duplicate and reinforcing ideas, and load detailed briefs
only for credible candidates before proposing owner-controlled dispositions.

## Own and preserve roadmap files

The kit ships blank templates, not a live project roadmap.
`osgk-roadmap-develop` creates one date-free active collection at
`roadmaps/<roadmap-name>/` only after examining relevant project evidence and
receiving owner approval. Use `roadmap.md` for the canonical strategy and
`review.md` for the current dedicated review record. Revise those files while
the objective remains active; Git preserves their history.

Keep roadmap-owned support in that same collection. Use directly named files
when one brief or diagram is sufficient, `references/` for multiple owned
sources, and `review-history/` for closed roadmap-review episodes. Create no
empty optional directory. Do not place roadmap-owned material in a shared
active holding directory under `roadmaps/`.

Folder membership follows ownership, not relevance. Material belongs in the
collection when the roadmap lifecycle creates or maintains it as strategy
support or needs it to reconstruct roadmap review. An improvement packet,
OpenSpec change, accepted specification, or project document remains with its
own canonical owner and is linked rather than copied or moved merely because
the roadmap uses it. Keep active improvement proposals under `improvements/`
and dispositioned packets under `improvements/archive/`.

The roadmap is the only canonical roadmap-layer state. A linked support brief
may preserve reasoning and a manually maintained flowchart may help readers,
but both are noncanonical snapshots. Correct them when they are factually
wrong or misleading; do not rewrite them merely to mirror every roadmap edit.

When the final accepted roadmap item realizes the objective, the completion
workflow may mechanically archive the roadmap collection after final
acceptance and link checks. When the owner abandons or supersedes an objective,
`osgk-roadmap-develop` owns the strategic decision, replacement or terminal
disposition, and the same archive operation. Do not require a final change to
pretend an abandoned objective was realized.

### Archive one roadmap collection intact

The owning workflow performs one exact move; it does not construct an archive
from separately discovered files.

1. Resolve exactly one active source at `roadmaps/<roadmap-name>/` and the
   dated destination `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/`.
2. Inventory the source and any legacy loose candidates. Classify each item as
   owned by this roadmap or linked from another canonical owner. Stop when
   ownership is ambiguous.
3. Inventory every affected repository-local inbound and outbound link and
   name the unrelated roadmap collections that must remain unchanged.
4. Stop if the source is missing or ambiguous, the destination exists, or any
   required link effect is unresolved. Do not merge or overwrite a collection.
5. Move the complete source folder to the destination, then apply only the
   precomputed link updates.
6. Verify the destination contains the complete source inventory, affected
   links resolve from their final locations, the exact active source no longer
   exists, no roadmap-owned active residue remains, and unrelated collections
   are unchanged.

If a move partially succeeds or the source remains nonempty, preserve and
report the exact recoverable state. Do not delete residual material, retry with
a broader target, or claim the archive completed.

## Move from an item to a change

Before initiation, the roadmap item is canonical for the candidate outcome and
its position in the objective. After Change Initiate establishes the OpenSpec
change, that change is canonical for detailed outcome, requirements, design,
tasks, documentation, evidence, and acceptance. The roadmap remains canonical
only for objective, item identity and link, sequence, dependencies, lifecycle
status, inter-item boundaries, and later-item relationships. Do not mirror
change-layer detail back into the roadmap.

The [change-initiate
skill](../../.agents/skills/osgk-change-initiate/SKILL.md) owns eligibility and
procedure for turning one item into an apply-ready change. The [change-update
skill](../../.agents/skills/osgk-change-update/SKILL.md) owns approved material
corrections that retain the roadmap item and coherent change.
The [change-complete
skill](../../.agents/skills/osgk-change-complete/SKILL.md) owns the guarded
mechanical transition after accepted delivery, including final-item objective
archive when its proof is genuine.

The [shared workflow rules](workflow-rules.md) own shared approval and stop rules.
The [operations and handoffs
standard](operations-and-handoffs.md) owns checkpoint and handoff procedure.

## When a roadmap item may start and what happens to the next item

Before `osgk-change-initiate` starts planning:

- **The item is Ready or Active:** use the normal target and approval checks.
- **The item is Proposed only because a status update was missed:** change it
  to Ready only when the accepted and archived predecessor evidence and the
  current roadmap show all of the following:
  - it is the one declared next item;
  - every dependency is Done;
  - no owner decision or important conflict blocks it; and
  - only its status or next-action pointer is stale.
  Update that item and pointer, then continue with the normal start.
- **The owner approves planning before one dependency is complete:** the
  instruction must name the item, incomplete dependency, reason, planning-only
  effect, and condition that must be met before activation. Keep the item
  Proposed and leave the normal next-action pointer and dependency gate in
  place.

When roadmap-linked `osgk-change-initiate` completes an eligible plan, it owns
the unambiguous mechanical transition that marks only the selected item Active
and sets its canonical next-action pointer to `change-execute <change>` in the
same planning checkpoint. When roadmap-linked `osgk-change-execute` completes
delivery, it leaves the selected item Active without changing any other item's
state and advances its canonical next-action pointer to
`change-review <change>` in the same delivery checkpoint. A standalone change
receives neither roadmap effect.

These phase-caused transitions do not require a separate Roadmap Develop
action. Stop before roadmap mutation and use `osgk-roadmap-develop` if the
applicable roadmap, selected item, required status, pointer, or consequence is
missing, conflicting, or strategically ambiguous. Neither workflow may change
the objective, sequence, dependencies, scope, another item's state, accepted
completion, or successor selection through this mechanical rule.

When `osgk-change-complete` finishes an item:

- **The roadmap declares one Proposed next item:** mark it Ready only when
  every dependency is Done and no owner decision, required plan revision, or
  important conflict blocks it. Update the next-action pointer in the same
  reviewed edit.
- **The declared next item is already Ready or Active through a separate
  approved checkpoint:** verify that checkpoint and confirm the pointer
  matches the item's current state. Leave both unchanged.

Use `osgk-roadmap-develop` when facts are missing or conflict, more than one next
item is credible, or the objective, outcome, sequence, dependency, boundary,
planned proof, or acceptance must change. These rules explain the permitted
roadmap state; they do not by themselves authorize planning, completion, or
the next lifecycle action.

## Decide whether a review response changes the roadmap

Stage 2 uses this taxonomy when an accepted response could change plan or
roadmap meaning. Its purpose is to decide whether the canonical roadmap must
change and, if so, which governed workflow owns that change. Plan Review first
uses Stage 1 to inspect plan-to-roadmap alignment, then applies this taxonomy
in Stage 2. Change Review preserves that reviewed alignment unless delivery or
new evidence invalidates it, then applies the taxonomy to every material Stage
2 response. Consumers link this section rather than copying the classes.

Choose one classification:

- **No roadmap change:** the canonical roadmap remains accurate. This includes
  a stale noncanonical brief, flowchart, or other support document. Correct a
  misleading support document through its owner, but do not edit the roadmap
  merely to synchronize it.
- **Roadmap-layer effect:** the objective, item identity/link, sequence,
  dependency, lifecycle status, inter-item boundary, or later-item relationship
  changes or remains uncertain. Recommend Roadmap Develop and ask whether to
  `update now` or `defer/skip`. `Now` routes the exact effect to Roadmap
  Develop. `Defer/skip` records the divergence, makes the change standalone,
  claims no current roadmap fit, and applies no roadmap pointer, status,
  dependency, completion, or later-item effect.

Roadmap Develop Review is record-only. When Stage 2 finds an authorized local
roadmap correction, it routes the exact result to Roadmap Develop Authoring;
Authoring applies it and returns the changed paths, direct effects, and
invalidated or preserved claims for bounded Review recheck.

When the owner chooses `update now` for a roadmap-layer effect on an active change,
Stage 2 records one recommended end state and routes Roadmap Develop -> Change
Update -> Plan Review -> Change Execute -> Change Review. A material
roadmap-and-plan correction necessarily changes the execution surface. If
execution authority is unavailable, stop before Change Execute; never return
directly to Change Review without correcting delivery.
