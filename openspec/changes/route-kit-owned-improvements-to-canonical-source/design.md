## Context

See `proposal.md` for the confirmed outcome. Ownership classification currently occurs before capture, but destination qualification occurs only at the later Kit submission gate. The skill also treats later enhancements as new durable writes, so the routing correction must govern both create and enhance paths before either write.

The accepted `improvement-reporting` specification already requires a Kit draft-PR route, and the shared standard owns rules consumed by Capture, Roadmap Develop, and Change Initiate. The implementation must preserve that ownership hierarchy and the exact separation between local and remote authority.

Quick external research used current GitHub documentation as discovery support. GitHub documents dedicated pull-request branches, fork-based pull requests when direct access is unavailable, draft pull requests, and continued commits to the same pull-request branch. These sources support feasibility but do not prove local Kit behavior or supply Governance authority:

- GitHub, “Pull requests,” accessed 2026-09-01: https://docs.github.com/en/pull-requests/reference/pull-requests
- GitHub, “Creating a pull request from a fork,” accessed 2026-09-01: https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork?apiVersion=2022-11-28
- GitHub, “Quickstart for pull requests,” accessed 2026-09-01: https://docs.github.com/en/pull-requests/get-started/pull-request-quickstart

## Goals / Non-Goals

**Goals:**

- Make classified ownership determine the repository before every new or enhanced packet write.
- Keep one active packet identity and one branch-and-draft-PR intake route for Kit-owned proposals.
- Preserve separate authorization for local writes, pushes, and draft-PR creation or updates.
- Provide fail-closed manual handoff and bounded misroute correction behavior.
- Keep shared rules canonical and distributable copies synchronized.

**Non-Goals:**

- Automating authorization, authentication, merge, publication, or roadmap promotion.
- Adding a registry, controller, telemetry, hidden state, or a GitHub-specific software integration.
- Reworking project-owned packet capture beyond the destination-selection decision.
- Claiming that GitHub conventions enforce Kit identity or authorization policy.

## Decisions

### Qualify destination immediately after ownership

The shared procedure will place destination qualification between ownership classification and related-packet/roadmap handling that could name a write path. Capture will consume that rule before developing the final capture preview or requesting approval.

This fixes the causal ordering defect rather than adding cleanup after local checkpointing. Keeping local-first capture was rejected because it normalizes duplicate identity and later cleanup.

### Apply one route to creation and enhancement

A Kit-owned enhancement must resolve the canonical packet plus its existing branch and draft-PR relationship before mutation. It remains a separately approved write and new local checkpoint, preserving the current no-amend rule, but updates the same intake route.

Treating enhancements as exempt was rejected because it recreates the same wrong-repository and local-default-branch failure after initial capture.

### Use repository-backed branch and draft-PR state

The repository-owned canonical identity must resolve exactly to `Domestic0641/openspec-governance-kit`; it takes precedence over local remote names, paths, packet text, or remembered state. The workflow will inspect both originating and canonical repositories and match packet path/slug, canonical base repository and branch, and head repository and branch. One matching open draft PR identifies an existing intake, zero permits a new-intake preview, and multiple or conflicting candidates stop without mutation.

A fork preview must name fork owner/head repository and branch, canonical base repository and branch, and the maintainer-edit setting. Enabling maintainer edits is separately authorized because it expands a permission-relevant effect. These are ordinary Git and GitHub facts, not a registry or hidden lifecycle state.

Automatic push was rejected because local capture authority does not grant an external effect. A cross-repository controller was rejected as disproportionate to the two-owner topology.

### Correct misroutes only after canonical establishment

A correction establishes canonical intake only after a validated canonical local checkpoint, separately authorized successful push, and open draft PR. Separate cleanup authority then creates a history-preserving commit that removes only the wrong active packet path; any cleanup push receives another exact preview and authorization. Withheld or failed push, PR, cleanup, or cleanup-push work preserves the last completed state and reports exact residual locations and effects.

Deleting first was rejected because failure during transfer could lose the only active packet. Calling cleanup “non-destructive” without qualification was also rejected: the working-tree removal is intentional, while history remains preserved.

## Documentation Plan

### Scope element: New and enhanced Kit-owned packet intake

- **Audience and lasting need:** Kit owners and agents need to know that ownership selects the repository before capture and that enhancements follow the same canonical route.
- **Document and location:** `.openspec-kit/standards/improvement-proposals.md` as canonical shared procedure; `.agents/skills/osgk-improvement-capture/SKILL.md` as the Capture-specific ordered route; `.openspec-kit/docs/improvement-proposals.md` as the owner journey.
- **Action:** UPDATE.
- **References to update:** Related local anchors and distributable guidance; no duplicate full rule in consumers.
- **Proof:** Focused assertions and link inspection confirm the shared owner, create/enhance coverage, ordering, and readable owner route. The documentation evaluation records the required Fresh Reader dispatch-or-skip decision and any result or limitation.

### Scope element: Accepted behavior contract

- **Audience and lasting need:** Maintainers and agents need the durable observable contract for routing, authority separation, fallback, and correction.
- **Document and location:** `openspec/specs/improvement-reporting/spec.md` through this delta.
- **Action:** UPDATE through normal completion synchronization.
- **References to update:** None during execution; completion owns accepted-spec synchronization.
- **Proof:** Strict OpenSpec validation and archive-applicability comparison.

## Risks / Trade-offs

- **[Existing packets may lack one identifiable draft-PR relationship]** → Apply zero/one/multiple candidate rules and stop with a manual handoff on conflict instead of inventing state.
- **[Fork maintainer edits can broaden modification and workflow exposure]** → Disable them unless the exact setting is separately previewed and authorized.
- **[Dedicated branches add small overhead for Kit-local observations]** → Accept the cost to provide one visible intake queue and consistent identity.
- **[Prose-only controls can regress in ordering]** → Add focused tests for semantic anchors and ordering without asserting complete prose.
- **[GitHub documentation can change]** → Treat it only as feasibility support; local tests and accepted requirements prove Kit behavior.
- **[Concurrent unrelated governance-qualification work is present]** → Restrict this run to its planning and packet-disposition paths; execution must recheck overlap before touching shared skills or tests.

## Migration Plan

1. Update the accepted-behavior delta, shared standard, Capture skill, owner guide, and focused tests in one governed execution.
2. Validate new, enhanced, unavailable-route, fork-fallback, and misroute-correction paths without performing remote effects.
3. Preserve existing active packet identities; do not bulk-migrate unrelated packets.
4. Roll back by reverting the execution commit if the route cannot be validated. Do not delete or rewrite packet history as rollback.
