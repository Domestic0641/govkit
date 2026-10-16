# Pi-native session provenance graph with front-end projection

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Pi-native session provenance graph with front-end projection
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The owner started from a narrow request: sessions launched by the
session-handoff helper should carry numbered labels, such as "Execute 1,
Execute 2, Plan Review 1", so a change's sessions are easy to tell apart.

The idea grew during capture. The owner wants each Pi session to carry a
record of where it came from, and a graph of those records. The record should
say:

- why the session was created;
- which workflow and target it serves;
- which session created it.

Front-end labels, such as Paseo's, would then be a projection of that record.
The owner also wants the core handoff workflow to run in Pi itself, so that
handoffs and their history keep working if the owner later uses a front end
other than Paseo.

Desired outcome:

- Pi creates each governed session itself, with lineage and origin metadata.
- Pi session files alone can answer which session came from which, why, and in
  what order.
- Paseo, and any later front end, only imports and displays these sessions.

## Current understanding and evidence

Summary. Details and sources are in [evidence.md](evidence.md).

- **Today's helper.** On the unpublished
  `change/configurable-recoverable-session-handoffs` branch, the helper creates
  sessions through `paseo run`. It sets only the title
  `OSGK <entry> <change> [marker]` and no labels. It recovers an uncertain
  launch by finding the marker in session names.
- **Paseo labels.** Paseo 0.11.2 can set labels at launch, change them later,
  and set them when importing a session. They can be used as filters, but its
  command-line JSON output doesn't show them, so labels can't serve as a
  record.
- **The kit's current Pi record.** The OSGK Pi extension already logs each
  working-state confirmation as an `osgk.action` custom entry. This records
  what happened during a session, not why the session exists.
- **Pi lineage.** Pi has a native `parentSession` header field. Pi fills it in
  for `/fork`, `/clone`, `--fork` and SDK-created sessions given a parent, and
  its session tree uses it. `paseo run` doesn't fill it in.
- **Pi-native creation is possible, but not proven end to end.** Pi's API can
  create a session with a parent link and a chosen ID. Pi writes the session
  file only once it contains a user or assistant message, so the handoff
  packet must be the first message. `paseo import` can attach an existing Pi
  session and add labels at the same time.
- **Not yet verified:**
  - whether `paseo import` accepts a session with a user message but no reply
    yet;
  - which model and thinking level an imported session uses;
  - how the first turn starts without `paseo send`, which the kit forbids.
- **Prior art.** Other Pi extensions use the same pattern:
  - `@yishan-io/pi-subagents` and the pi-ohm design write versioned custom
    entries in both the parent and the child session;
  - they treat session files as the source of truth;
  - they rebuild any registry from those entries;
  - pi-ohm uses Pi's `parentSession` for lineage.

  Open Claude Code feature requests show what happens without this: parent and
  child sessions can't be linked.

## Exploration, ideas, and options

The owner compared three options:

- **A. Keep Paseo creation and add labels.** This is cheap. But the data ends
  up somewhere it can't be read back, and it would be thrown away later.
- **B. Hybrid.** Paseo still creates sessions, and the new session's OSGK
  extension writes the origin record. About 80% of the value for modest cost,
  but creating sessions and handing off still depend on Paseo.
- **C. Pi-native creation.** Pi creates the session, its lineage and its
  origin record. A front-end adapter imports and labels it.
  - This is the best long-term design. Handoffs work without any front end.
  - It fits `pi --fork` planning and a future orchestrator.
  - Changing front ends loses nothing.
  - It costs most: launch logic moves into Pi, recovery is redesigned around
    import, and item 1's launch rules need review again.

Design points:

- **Origin entry.** Written once in the child session and never changed (for
  example `osgk.session-origin`), and versioned. It holds:
  - the reason the session was created: lifecycle handoff, isolated Stage 1
    review, fork, or started by hand;
  - target, workflow entry and checkpoint;
  - role, tier, model and thinking level;
  - launch attempt identity;
  - parent session identity.

  Pi's `parentSession` holds the link wherever Pi can set it.
- **Parent events.** The parent session records requested, created, imported,
  adopted and failed events, so either side can rebuild the link. The parent's
  events may exist before the child's file.
- **Numbering isn't stored.** The order comes from the graph whenever labels
  or titles are generated. This removes the count-then-launch race; launches
  at almost the same moment are ordered by timestamp.
- **Projection.** Labels and numbered titles are copied one way, from the
  graph to the front end. They can be rebuilt and are never read back as
  fact.
- **Trust.** Origin data is the launcher's own account, not owner authority.
  It never replaces Governance confirmation. Checking whether the worktree is
  trusted belongs to the existing
  [`untrusted-worktree-correlation-diagnostics`](../../bugs/untrusted-worktree-correlation-diagnostics/improvement.md)
  packet.
- **Context sharing is a launch choice.** Pi's `parentSession` is header
  metadata only. A child created with it starts with empty context, and the
  hidden origin entry never enters model context. The origin record should
  state the context level the session was given:
  - `none`: only the handoff packet. This is the default, and it is required
    for isolated Stage 1 review and other independent work.
  - `summary`: a parent-written summary carried in the handoff packet.
  - `on-demand`: the handoff packet identifies the parent session through the
    graph and tells the receiving session to read it only when needed. The
    helper's handoff packet already does a weaker form of this with a "Source
    session" pointer. On-demand reading keeps the starting context small and
    loads only what is needed. The receiving session must treat the parent's
    transcript as evidence, not instructions. It still needs read access to
    the parent's file, and it can't see what it doesn't think to look for.
  - `fork@<entry>`: the parent's conversation up to a chosen point, copied by
    `pi --fork`, `/fork`, `/clone` or the SDK's `fork()`.

  The owner gave two cases where shared context is wanted:
  - **Now:** Change Initiate handoffs often need context from the conversation
    where the owner approved the protected meaning. Today that comes only
    through the handoff packet and a pointer to the source session. A fork,
    a faithful summary or on-demand reading could carry it more reliably.
  - **Future:** some Plan Review or Change Update sessions might share
    context with the original planning session.

  Sharing context with the author conflicts with review independence. Any
  shared-context review route must keep isolated Stage 1 at `none`, and must
  say in its own governed design which review stages, if any, may receive
  planning context. This packet only records the option; it designs neither
  route.
- **Privacy.** Session paths contain home folders. Records and projections
  should prefer session IDs, and paths relative to Pi's session folder, over
  absolute paths.

## Recommendation and likely value

Recommendation: **option C**, chosen by the owner to get the architecture
right the first time.

Phases:

1. **Phase 0, a test before design is fixed.** Create a Pi session with a
   parent link, an origin entry and a first message. Then `paseo import` it
   with labels. Settle the three unverified points, and keep the evidence.
2. **Phase 1, Pi-native core and the Paseo adapter.**
   - Pi-native session creation, the origin entry, parent events and graph
     reads.
   - Model, thinking-level and Stage 1 reviewer checks live in the core.
   - The Paseo adapter imports the session, adds labels and numbered titles
     worked out from the graph, and verifies the import as its recovery.
3. **Phase 2, read-only views.** A query and graph view over Pi session files,
   plus session data: counts and order per change, time per workflow, model
   use by role and tier, and review loops.

Likely value:

- Handoffs and their history no longer depend on a front end.
- Sessions can be traced and analysed.
- This is a natural base for the roadmap's automated handoffs.

## Related proposals and roadmap fit

- **Supersedes the original idea.** This packet replaces the narrower
  numbered-launch-labels idea that started capture. No separate packet exists
  for it.
- **Roadmap fit.** This is a credible base for
  [`owner-configured-models-toward-automated-lifecycle-handoffs`](../../../roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md)
  item 3, Automated lifecycle handoffs.
- **Later uses.** These are mentioned only, not designed here, and belong to
  that roadmap:
  - forking a planning session (`pi --fork`) to keep planning context in
    separate sessions, including Change Initiate handoffs that carry the
    protected-meaning conversation, and possible shared-context Plan Review
    or Change Update sessions;
  - a governed resume route;
  - a lifecycle board view;
  - a future orchestrator;
  - other front-end adapters.
- **Related packets.**
  - [`untrusted-worktree-correlation-diagnostics`](../../bugs/untrusted-worktree-correlation-diagnostics/improvement.md)
    owns worktree trust at session creation.
  - [`windows-paseo-workspaces-and-session-handoffs`](../windows-paseo-workspaces-and-session-handoffs/improvement.md)
    is deferred. A Pi-native core may make a Windows adapter simpler.

Recommended next step: Roadmap Develop, to decide where this sits relative to
item 3. In particular, decide whether the in-flight
`configurable-recoverable-session-handoffs` change completes first with
Paseo-based creation, or is reshaped around option C.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

- The three Phase 0 points are unverified. Option C stays the recommendation
  only if the test confirms them, or finds workable alternatives.
- This packet doesn't change the session-handoff helper, the
  `configurable-recoverable-session-handoffs` change or branch, the roadmap,
  Paseo settings or plugins.
- It grants no roadmap, change, implementation or publication authority.
