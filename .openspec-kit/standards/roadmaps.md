# Roadmaps

Use this standard when deciding whether work needs a roadmap or when creating,
revising, sequencing, supporting, or archiving one.

## Approve the complete conditional journey

At entry, inventory eligible residue using [Operations cleanup](operations-and-handoffs.md#assess-and-clean-integrated-residue).
Batch exact historical release/deletion into the existing approval when needed;
unknown or still-needed candidates remain retained without blocking unrelated
strategy. Preview authoring, checkpoint, review, conditional stable publication
and safe cleanup together. Reuse sufficient unchanged approval; local-only scope
never becomes publication permission. After stable review, invoke [shared direct
integration](operations-and-handoffs.md#integrate-approved-work-directly) with
B/R, exact reviewed paths and caller-qualified T, preserving published P and all
roadmap-owned packet checks. Required-PR/unresolved policy stops without fallback.
No change A/C/archive machinery enters this lane.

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

- its informational strategy snapshot: `Proposed` or `Done` (not lifecycle admission or authority);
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
During discovery, apply Improvement Proposals' [full scan and comparison](improvement-proposals.md#inspect-relevant-proposals-and-roadmaps)
and [planning dispositions](improvement-proposals.md#disposition-packets-used-in-planning).
Keep the scan record in the roadmap's `review.md`; detailed reads remain
bounded to relevant candidates. The roadmap confirmation names packet uses
and results, and the roadmap checkpoint carries their enumerated effects.
The improvement standard owns portfolio comparison and reconciliation.

## Read current published strategy

When strategy is actually needed, use Operations' unique repository/remote
resolution, observe the remote symbolic default and its current object ID, and
ensure that exact object is inspectable (only through an authorized fetch if
necessary). Read its tree, for example `git show <verified-sha>:<roadmap-path>`.
Topic roadmaps and local `main` are historical snapshots, not a current-view
fallback. Missing/ambiguous identity, ref or object stops only the affected
strategy-dependent action. Refresh the source before publication or the one-time
completion reconciliation; do not synchronize topic checkouts.

Publication establishes shared bytes, not completed Roadmap Review, owner
approval, accepted sequencing, satisfied dependency or effect permission.
Report actual review/approval state when acquiring decision-bearing strategy.
Pending strategy may inform only owner-authorized provisional planning with
source/checkpoint/limits; a necessary unresolved choice stops its dependent
action. Explicit owner authorization may designate reviewed unpublished input,
which remains attributable and unpublished. Neither route adds recurring
freshness/stability gates to an initiated change.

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

Roadmap Develop owns objective-realization, abandonment, supersession and any
intact collection archive on its separately qualified strategy lane. Change
Complete supplies accepted outcome evidence or a pending handoff, never moves
a roadmap in unrelated change history. Final accepted delivery is evidence,
not automatic objective-archive permission. Abandonment must not claim realization.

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

Before initiation, strategy owns candidate outcomes, rationale and sequencing.
Initiate captures verified roadmap/item/source checkpoint, relevant decisions,
real interfaces/constraints/dependencies and predecessor evidence in the change.
After initiation, change artifacts and authentic owner decisions own detailed
outcome, requirements, architecture, tasks, evidence, acceptance and actual
prerequisite gates. Origin remains attribution, not a second lifecycle cursor.
A later roadmap revision does not retroactively invalidate initiated meaning.
Do not mirror detailed plan corrections into strategy.

Proposed and Done are informational snapshots. Legacy Ready/Active labels and
historical next-command fields also neither qualify nor block planning,
execution, review or completion. Express independent parallel candidates
through their Dependencies, not through status labels. Existing legacy labels
remain informational until separately authorized Roadmap Develop work changes
them.
Initiate makes no status/command/link write; Execute makes no phase-caused
roadmap write. Complete may write only the origin item’s Done Status entry
linking the archived change, under its T-based preparation and rehearsal rules.
A stale Proposed item with real prerequisites and owner authority may be planned;
a legacy Ready label cannot satisfy a real dependency.
Early planning before a genuine prerequisite needs exact target, missing
prerequisite, reason, planning-only authority and later dependent-effect
condition. Never infer execution permission or launder missing evidence.

[Initiate](../../.agents/skills/osgk-change-initiate/SKILL.md) owns first-plan
admission; [Update](../../.agents/skills/osgk-change-update/SKILL.md) owns
approved plan correction. Later change workflows use change records, not fresh
roadmap-fit checks or pointer repair. [Complete](../../.agents/skills/osgk-change-complete/SKILL.md)
retains acceptance/archive/A/C/M safeguards and reconciles strategy once as
separate work. [Operations](operations-and-handoffs.md) owns Git safety and
[shared workflow rules](workflow-rules.md) own authority/stops.

## When a roadmap item may start and what happens to the next item

Actual owner authority and change-owned prerequisites decide the requested
effect, not snapshot labels. Initiate records genuine constraints and any
planning-only exception. No change workflow activates an item, selects a
successor, fixes a command or archives the objective. Those are separately
confirmed Roadmap Develop decisions, never implied by a completed task/phase.
The origin item’s completion-owned Done status is the only exception; it does
not select or activate the next item.

## Develop strategy separately

A strategic request from any context enters Roadmap Develop on the narrowly
qualified [roadmap-only workspace](harness-workspaces.md#isolated-roadmap-workspace).
Preserve source branch, files, dirt, checkpoint and session. Reuse existing
protected-strategy confirmation, Authoring, validation, roadmap: checkpoint and
two-stage Roadmap Review. Only stable reviewed strategy is eligible for
conditionally approved [roadmap publication](operations-and-handoffs.md#publish-reviewed-roadmap-only-work).
Unsupported movement returns an exact owner-started destination/return handoff;
a pending review/publication is not current strategy or a failed accepted change.
No branch synchronization, daemon or generic placement platform is needed.

## Reconcile completion once

At or after accepted completed delivery, Complete consults latest verified
published strategy once. Its prepared origin-item Done status is not itself a
material strategic difference. Record no strategic follow-up when none is
warranted. Changed priority, sequence, dependency, boundary or objective,
every item now Done, and a missing/ambiguous origin item or rehearsed status
conflict are material consequences.

Complete first finishes its own safe completion, integration and cleanup.
Then it continues in the same session into Roadmap Develop, without a manual
owner start, with accepted result/evidence, T and the roadmap checkpoint, exact
difference or unresolved origin, proposed scope and placement/publication
limits. Change Complete owns the required new frame submission and its
provenance. Roadmap Develop independently qualifies its destination and obtains
protected-strategy confirmation before writing, review and explicit publication
approval. The owner decides strategy and any intact objective archive; final
outcome is evidence, not archive authority. If that workflow cannot proceed,
report the pending input without reversing accepted change truth.

## Decide whether a review response changes the roadmap

Assess the initiated change's protected meaning, approval and actual prerequisites
without rereading strategy for every review. Choose the route by affected owner:

- **No roadmap change:** change-local correction or historical support mismatch;
  retain original attribution and correct only authorized owned surfaces.
- **Roadmap-layer effect:** an independent priority, sequence, objective or other
  strategic correction. Route separately to Roadmap Develop with its exact
  authority/scope, or retain pending input. Deferral neither makes the change
  standalone automatically nor invalidates accepted change meaning.
- **Actual change-layer effect:** changed requirements, real prerequisites or
  accepted result need the existing protected-plan/implementation correction
  and review route. A roadmap revision alone is not this effect.

Roadmap Review remains record-only and routes authorized strategy corrections
through Authoring and bounded Review. If independently authorized strategy and
change meaning both need correction, qualify each receiving workflow separately;
no mixed roadmap/change write set or automatic cascade of effects is permitted.
