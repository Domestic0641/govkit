# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Route Kit-owned improvement captures to the canonical source
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

Improvement Capture classifies a proposal's likely owner before durable
capture, but a Governance Kit-owned packet can still be checkpointed in the
consuming project before the separate Kit draft-PR gate resolves the canonical
source repository. This can leave the advisory packet in the wrong active
location and require a later copy and cleanup.

The desired outcome is for ownership classification to select one consistent
intake route before capture. Every Governance Kit-owned packet should route to
the canonical Kit source, use a dedicated branch and draft pull request even
when discovered in the Kit repository itself, and keep push and pull-request
effects separately authorized.

## Current understanding and evidence

The current Improvement Capture procedure correctly requires likely-owner
classification and stops when ownership is unresolved. Its generic write and
local-checkpoint steps then operate before its separate Governance Kit
draft-PR gate. Neither step explicitly requires the classified owner to select
the repository in which the active packet is first written.

In one directly observed capture:

1. the proposal was correctly classified as Governance Kit-owned;
2. the packet was written and committed in the consuming project;
3. the Kit submission gate later resolved the canonical source checkout;
4. the planned Kit copy would have created two active locations for the same
   advisory identity; and
5. owner review stopped the stale submission preview and required a separate
   project cleanup decision.

The observable consequences were an incorrect canonical location,
duplicate-identity risk, an invalidated PR preview, extra approval turns, and a
cleanup commit. No push or pull request occurred before the defect was caught.

The installed project already carried source identity for the Governance Kit,
and the canonical source checkout and authenticated GitHub route were
available. The failure was therefore not caused by missing destination
evidence; the workflow did not consume ownership as a destination decision
early enough.

Inspection of recent Kit history exposed a related consistency cost inside the
canonical repository. Improvement packets occupied three different intake
states: packets already submitted through draft pull requests, packets
committed only on local `main`, and packet work not yet committed. Between
August 10 and August 15, 2026, Git recorded 37 commits touching improvement
packets, while 13 improvement-related commits accumulated locally beyond the
remote default branch. Two dedicated improvement pull requests demonstrated
that a branch-and-draft-PR route was already viable, but it was optional and
depended on where the observation originated.

The mixed states made local checkpoints, unpublished intake, and reviewed
submission easy to conflate. They also left no single remote queue from which
an owner could discover, compare, review, defer, or disposition every active
Kit-owned proposal.

The cross-repository routing evidence comes from one owner-reviewed incident.
The Kit-local evidence comes from locally retained session records and Git and
GitHub history over a short recent period. Together they prove reachable
procedural and organizational inconsistency, but do not establish long-term
frequency across other installations, clients, devices, or maintainers. They
also do not justify unapproved remote mutation.

## Exploration, ideas, and options

- **Keep local-first capture and copy later:** preserves the current sequence,
  but makes duplicate identity and cleanup normal for Kit-owned packets.
- **Push Kit-owned packets automatically:** selects the right destination but
  improperly collapses local capture authority into remote publication.
- **Route before capture, then retain the existing remote gate:** resolve the
  canonical Kit source after owner classification, write and checkpoint there,
  present the exact branch/push/draft-PR preview, and require separate remote
  authorization.
- **Require the same dedicated-branch and draft-PR intake for Kit-local
  discovery:** creates one visible review queue and keeps local `main` from
  becoming an unpublished proposal backlog, at the cost of a small consistent
  branch and PR step for even narrow packets.
- **Use a manual handoff when canonical source is unavailable:** preserve a
  sanitized packet in conversation or an explicit manual packet without
  creating a competing active project proposal by default.
- **Add a cross-repository registry or controller:** unnecessary for the
  observed two-owner topology and inconsistent with repository-backed
  governance.

## Recommendation and likely value

Correct Improvement Capture so destination qualification follows ownership
classification and precedes durable packet writing:

1. For project ownership, capture in the qualified project repository.
2. For Governance Kit ownership, resolve and validate the canonical Kit source
   checkout before naming capture paths or requesting local-write approval.
3. Create or enhance the packet only on a dedicated branch in that source
   repository, including when the observation originated in the Kit repository
   itself; do not use local `main` as an unpublished intake queue.
4. Treat a draft pull request as the consistent Kit intake and review record.
   Automatically prepare its exact branch, push, title, body, and update
   preview, but preserve separate owner authorization for every remote effect.
5. Keep the pull request in draft while evidence, sanitization, duplicate
   checks, recommendation quality, or owner disposition remains unsettled.
6. If the source or authorized remote route is unavailable or ambiguous,
   return a sanitized manual
   handoff and stop without creating an active duplicate in the project.
7. If a packet was already misrouted, establish the canonical copy first, then
   use an explicit non-destructive correction to remove the wrong active copy
   while preserving Git history.

This would align active identity, ownership, and repository topology; prevent
duplicate proposals; provide one discoverable intake and review queue; prevent
local `main` from accumulating unpublished proposal state; reduce stale
previews and cleanup; and preserve the Kit's existing non-promotion and
remote-effect controls.

## Related proposals and roadmap fit

The archived
[Fuller improvement capture](../../archive/2026-08-10-fuller-improvement-capture/improvement.md)
packet anticipated possible maintenance-repository submission assistance but
was deprecated as too vague before repeated evidence existed. This packet is a
new, narrow defect backed by a concrete routing incident; it does not revive
the archived proposal's open-ended automation scope.

No active packet on the clean remote baseline owns this capture-destination
rule. No roadmap relationship is selected. Capture does not adopt the
correction or authorize a Governance Kit change.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references:
  - [Improvement Capture skill](../../../.agents/skills/osgk-improvement-capture/SKILL.md)
  - [Improvement proposal standard](../../../.openspec-kit/standards/improvement-proposals.md)

## Boundaries and limitations

- Automatic routing selects and prepares the correct destination; it does not
  authorize a branch push, pull request, issue, merge, roadmap adoption,
  change, implementation, release, or publication.
- The universal draft-PR route does not collapse local checkpoint approval into
  remote authority. Capture must still present the exact push and pull-request
  effects and obtain their separate authorization.
- Do not commit a Kit-owned packet directly to local `main`, even when it is
  discovered while working in the canonical Kit repository.
- Do not create a project-local active duplicate as an undocumented fallback.
- Do not assume a canonical Kit checkout, write permission, or GitHub
  authentication when those facts cannot be established.
- Do not introduce a registry, controller, telemetry, or hidden cross-repo
  state for this bounded correction.
- This packet records one incident and a proportional recommendation. It does
  not claim prevalence or implementation success.
