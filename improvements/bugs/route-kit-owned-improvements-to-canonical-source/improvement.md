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

The desired outcome is for ownership classification to select the durable
repository before capture. Governance Kit-owned packets should route to the
canonical Kit source and prepare the Kit submission path automatically, while
push and pull-request effects remain separately authorized.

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

This evidence comes from one owner-reviewed incident. It proves a reachable
procedural gap and its direct costs, but does not establish frequency across
other installations or harnesses. It also does not justify unapproved remote
mutation.

## Exploration, ideas, and options

- **Keep local-first capture and copy later:** preserves the current sequence,
  but makes duplicate identity and cleanup normal for Kit-owned packets.
- **Push Kit-owned packets automatically:** selects the right destination but
  improperly collapses local capture authority into remote publication.
- **Route before capture, then retain the existing remote gate:** resolve the
  canonical Kit source after owner classification, write and checkpoint there,
  present the exact branch/push/draft-PR preview, and require separate remote
  authorization.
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
3. Write and checkpoint the packet only in that source repository.
4. Automatically prepare the exact Kit branch, push, and draft-PR preview, but
   preserve the separate owner authorization for every remote effect.
5. If the source is unavailable or ambiguous, return a sanitized manual
   handoff and stop without creating an active duplicate in the project.
6. If a packet was already misrouted, establish the canonical copy first, then
   use an explicit non-destructive correction to remove the wrong active copy
   while preserving Git history.

This would align active identity, ownership, and repository topology; prevent
duplicate proposals; reduce stale previews and cleanup; and preserve the Kit's
existing non-promotion and remote-effect controls.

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
- Do not create a project-local active duplicate as an undocumented fallback.
- Do not assume a canonical Kit checkout, write permission, or GitHub
  authentication when those facts cannot be established.
- Do not introduce a registry, controller, telemetry, or hidden cross-repo
  state for this bounded correction.
- This packet records one incident and a proportional recommendation. It does
  not claim prevalence or implementation success.
