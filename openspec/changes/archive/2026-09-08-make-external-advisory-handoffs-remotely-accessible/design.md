## Context

See [proposal.md](proposal.md) for motivation and the [`governed-work` delta](specs/governed-work/spec.md) for the behavior contract. The shared Operations procedure currently forbids any special publication route for an outbound prompt, while the handoff must name an externally inspectable commit. Existing checkpoint rules already resolve publishing remotes conservatively, but they assess publication evidence for amendment safety rather than perform an outbound handoff push.

The design must preserve a crucial distinction: the prompt remains transient transport, while its referenced commit becomes remotely inspectable. The active CLI-experiment roadmap treats external advisory as an existing method, so this change has no roadmap transition.

## Goals / Non-Goals

**Goals:**

- Make the exact outbound checkpoint available at one verified remote branch before the handoff is returned.
- Reuse ordinary Git and existing conservative remote-topology concepts.
- Resolve outbound versus inbound intent only when the request is genuinely unclear.
- Keep failures safe and visible without weakening the external agent's read-only role.
- Keep the final response directly transferable as the external assignment while respecting higher-priority runtime progress requirements.

**Non-Goals:**

- Publishing or storing the prompt or returned packet.
- Building a Git wrapper, publication service, branch manager, or new lifecycle phase.
- Force-pushing, merging, opening a pull request, publishing a release, or changing inbound external-first work.
- Guaranteeing an external agent's credentials; the workflow verifies the remote ref and the real-use acceptance check confirms external inspectability.

## Decisions

### 1. Consume authority from an explicit outbound-handoff Direction

The canonical Operations rule will state that a clear, qualified owner Direction to produce an outbound handoff authorizes exactly one safe non-force publication attempt necessary to expose the referenced checkpoint. The workflow consumes that authority; it does not authorize itself. The agent will not request a second publication approval or retry a failed or ambiguous attempt without renewed qualification, and every other remote effect remains separately governed.

Alternative: stop and request manual push approval for every handoff. Rejected because it preserves the current owner burden and does not meet the confirmed outcome.

### 2. Publish an existing committed checkpoint, never working-tree content

The handoff path will qualify the current attached branch and one publishing remote using the repository's existing precedence and ambiguity stops. It will inspect the commits that would become reachable, reject unintended or sensitive committed history, require a non-force-safe update, push the exact checkpoint to the same named remote branch, and verify the remote ref resolves to that hash before composing the response. Dirty files are neither included nor silently cleaned.

Alternative: create a transport commit or snapshot branch. Rejected because it adds durable prompt machinery and a second checkpoint identity.

### 3. Keep direction detection semantic and minimal

An explicit request to send work to an external agent is outbound. A supplied External Governed Work Packet with a direction to continue is inbound. Only wording or materials compatible with both routes trigger one owner clarification before either packet operation. This avoids a mandatory confirmation ceremony for clear requests.

Alternative: always ask for direction. Rejected because it adds friction without reducing ambiguity in explicit cases.

### 4. Keep Operations canonical and consumers thin

The shared external-advisory section will own classification, publication, verification, stops, and response composition. Governance, Getting Started, and eligible skills will change only where needed to expose or avoid contradicting that owner. Focused structural tests will enforce ownership and observable clauses; existing Git publication tests will be reused where they faithfully cover mechanics.

### 5. Make the final response, not the whole interaction, transferable

After publication and exact-ref verification succeed, the final response will contain only the canonical external-agent handoff. No introduction, trailing commentary, Governance footer, or extraction instruction belongs in that final response. Transient progress updates are allowed only when higher-priority runtime instructions require them; they do not replace, alter, or become part of the transferable final handoff.

Alternative: require the whole interaction to contain no progress output. Rejected because the active runtime requires progress messages for tool-using work, while publication and verification necessarily use tools. That wording would make the approved push-and-verify workflow impossible without improving checkpoint accessibility.

## Risks / Trade-offs

- **[A push can irreversibly expose committed ancestors that were previously local]** → Inspect the proposed reachability change and stop on unintended or sensitive history; never infer safety merely from a clean worktree. Prevention is the primary recovery control because deleting a ref cannot retract objects already fetched.
- **[A remote ref can change after verification]** → Record and hand off the exact hash and ref, use non-force semantics, and make the timing limitation explicit rather than claiming permanent reachability.
- **[Remote existence does not prove external credentials]** → Verify repository/ref reachability locally and reserve actual external access for the primary human acceptance scenario.
- **[Automatic publication makes the working commit immutable under checkpoint rules]** → Finish and validate the checkpoint before the push; later corrections use the existing safe successor rules.
- **[Shared files may overlap the active writing-workflow change]** → Recheck changed paths and protected assumptions before execution and stop or sequence overlapping work.
- **[Runtime progress output can be confused with handoff content]** → Define the final response as the transferable handoff boundary and prohibit extra material inside that response; allow transient progress only when a higher-priority runtime instruction requires it.

The current active `replace-writing-evaluation-with-same-context-rewrite` plan names `.openspec-kit/GOVERNANCE.md` and shared workflow consumers. Execution of this standalone change therefore depends on that change reaching a stable checkpoint or on a later overlap check proving the exact write sets and assumptions separable.

## Migration Plan

1. Update the accepted `governed-work` behavior and canonical Operations procedure together.
2. Reconcile thin Governance, owner-guide, eligible-skill, distribution, and test consumers.
3. Validate focused behavior, documentation links, OpenSpec deltas, and the release bundle.
4. Roll back local source through ordinary Git before acceptance when needed. A completed remote push is not fully reversible: ref deletion is a separate destructive external effect requiring its own authority and cannot retract objects already fetched. Prevention, exact pre-push inspection, and fail-before-handoff behavior are the primary recovery controls. After acceptance, any relaxation or expansion of the publication boundary requires another governed change.

## Documentation Plan

- **Canonical durable need:** The complete outbound/inbound classification, bounded owner authority, safe publication sequence, verification, and stop behavior belongs in `.openspec-kit/standards/operations-and-handoffs.md` for governed agents and maintainers.
- **Owner guidance:** `.openspec-kit/docs/getting-started.md` will explain that an explicit outbound request automatically publishes the exact checkpoint before returning the assignment, while inbound packets continue locally and ambiguous requests require one direction confirmation.
- **Thin consumers:** `.openspec-kit/GOVERNANCE.md`, `.openspec-kit/templates/agents-block.md`, synchronized root `AGENTS.md`, and the five eligible `osgk-*` skills will change only where current wording would contradict the canonical rule. They will link to Operations rather than copy its procedure.
- **Distribution and navigation:** `.openspec-kit/distribution.txt` already includes the canonical kit tree, so no new distribution entry or navigation page is needed. The tracked release archive will be rebuilt after source validation. `README.md` and `docs/README.md` require no change because existing navigation already reaches Getting Started and the standards.
- **Verification:** Focused tests will check canonical ownership, consumer links, owner wording, final-response presentation, selector precedence, the absent-selector stop, and distribution consistency. The documentation pass will follow the path from root guidance through Getting Started to Operations and confirm that outbound publication, inbound continuation, ambiguity, failure, presentation, and authority boundaries remain understandable without duplicated procedure text.
