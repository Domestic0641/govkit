# External advisory work

External Advisory lets an owner use an external agent with access to the repository to provide independent reasoning during an eligible OSGK lifecycle workflow. The cognitive assignment is read-only. Only Improvement Capture may later use its existing packet and draft-PR intake after exact owner authorization under the [improvement-proposal rules](improvement-proposals.md#choose-the-repository-before-capture).

It is particularly useful when a more capable or higher-reasoning model can materially improve research, exploration, planning, architecture, review, or significant documentation work.

The external advisor does not take over the governed workflow. The governed agent retains lifecycle admission, current-host validation, protected decisions, Stage 2, acceptance, and external effects outside that exact Improvement Capture intake.

A remote-only advisor consumes the exact handoff for target, authority boundary,
workflow, and inspected checkpoint. It does not run the project's local
`governance.confirm-frame` command or acquire a local frame. An advisor actually
operating in a qualified repository-local runtime follows the normal turn
entry. Neither actor gains mutation or acceptance authority from the handoff.

External Advisory is optional. The governed agent can perform every supported lifecycle workflow without it.

## When to use external advisory work

External Advisory is available for:

- [Improvement Capture](../../.agents/skills/osgk-improvement-capture/SKILL.md#external-advisory);
- [Roadmap Develop authoring and review](../../.agents/skills/osgk-roadmap-develop/SKILL.md#external-advisory);
- [Change Initiate](../../.agents/skills/osgk-change-initiate/SKILL.md#external-advisory);
- [Plan Review Stage 1](../../.agents/skills/osgk-plan-review/SKILL.md#external-advisory); and
- [Change Review Stage 1](../../.agents/skills/osgk-change-review/SKILL.md#external-advisory).

For Plan Review and Change Review, use an exact remotely accessible Git checkpoint containing the complete review target. For Improvement Capture, Roadmap Develop authoring, or Change Initiate, the target may not yet exist; use the exact project-context checkpoint and identify the proposed target or objective. An external advisor may be any capable chatbot or agent. A local checkout path, Paseo worktree, or unpublished branch is not a remotely inspectable source.

## Understand the composition

**Lifecycle work** is eligible read-only work already owned by the selected lifecycle skill. The external advisor follows that skill's `External Advisory` section and its materially triggered canonical methods rather than a copied advisory version of the lifecycle.

**Additional advisory realization** is detailed prospective work developed from that lifecycle work when evidence supports it. It may include artifact-ready planning substance, roadmap realization, correction or remediation, task decomposition, proof obligations, or a substantial document draft.

**Local boundary** is the part of the lifecycle that remains with the governed workflow or owner, including required confirmation, current-host qualification, Preflight, Stage 2, Human Acceptance, mutation, or other lifecycle authority. External reasoning grants none of these powers. The separately authorized Improvement Capture intake is the sole bounded write exception.

## Start external advisory work

There are two entry routes: the governed agent prepares the assignment, or the owner starts directly with the external advisor. Both establish the same assignment before substantive work begins. If the request and supplied materials clearly identify outbound assignment or inbound continuation, proceed without asking the owner to repeat the direction. Ask only when routing ambiguity remains material.

### Governed agent starts

1. Identify lifecycle workflow and phase, target or proposed target, repository, and exact checkpoint. Read the owning skill's `External Advisory` section for lifecycle-specific assignment facts.
2. Make required state remotely inspectable when needed. A clear, qualified owner Direction to prepare this governed-agent-first external assignment authorizes one safe ordinary non-force publication attempt when the exact checkpoint is not already remotely reachable; it does not authorize force, merge, retry, or another effect. Use [Operations' exact-state handoff](operations-and-handoffs.md#hand-off-exact-state-between-agents-or-environments) for destination, reachable history, ancestry, publication, and independent exact remote-ref verification. If transfer is unsafe, fails, or cannot be verified, report the blocker without an external handoff.
3. Establish the advisory assignment below.
4. Return the qualified External Governed Advisory Handoff as the whole final response. Preserve its existing start/end-delimited Passio Mobile transport contract. Do not put the handoff in a code fence or add introduction, trailing commentary, or a Governance footer. Runtime-required progress may precede the final response but is not part of it.

The handoff begins `# External Governed Advisory Handoff`, states that it grants read-only cognitive work and no lifecycle, mutation, acceptance, or publication authority by itself, gives the brief assignment and required packet return, and ends `— End of External Governed Advisory Handoff —`. For Improvement Capture, point to its later exact capture and remote-intake gates; do not imply that the handoff authorizes them. For Plan Review and Change Review, remind the advisor that rendering the packet does not finish the assignment: follow [Return advisory work](#return-advisory-work) through manual return or verified receiver handoff. The handoff is transient: do not write, version, publish, lock, or clean it up as a repository artifact. Its referenced committed checkpoint and remote ref are the inspectable sources. No outbound Issue is required.

### Advisor starts

1. Identify the repository and exact remotely inspectable checkpoint actually used.
2. Begin at root `AGENTS.md`; discover this standard and the owning `osgk-*` skill's `External Advisory` section.
3. Establish the assignment from owner Direction and repository evidence. A prior governed-agent handoff or automatic push is not required.
4. Ask only for genuine unresolved routing ambiguity. If a formal review target is not remotely inspectable at an exact checkpoint, identify that prerequisite rather than substituting a local path or vague branch state.

### Establish the advisory assignment

Establish the repository and checkpoint; target or objective; lifecycle workflow and phase; owning skill and its `External Advisory` section; lifecycle work; expected additional realization; local boundary; owner decisions or questions; and required [External Governed Work Packet](../docs/templates/external-governed-work-packet.md). Point to canonical methods rather than copying their procedures into the handoff. The packet is complete only when both lifecycle work and supported additional realization are complete.

## Perform advisory work

1. Verify the assignment, exact checkpoint, target, skill, and triggered shared procedures. A certified frame is input, not new authority; requalify it only for a concrete contradiction.
2. Perform the read-only lifecycle work named by the skill. Apply [Research & Decisions](research-and-decisions.md), [Planning & Exploration](planning-and-exploration.md), [Architecture & Design](architecture-and-design.md), [Change Boundaries](change-boundaries.md), [Testing & Evidence](testing-and-evidence.md), and [Review & Response](review-and-response.md) only when their triggers apply.
3. Develop additional advisory realization as far as repository, owner, and available external evidence support. Do not defer supportable investigation, architecture, alternatives, requirements, tasks, document structure, correction, remediation, or proof merely because the governed agent owns writes.
4. Identify host-only dependencies and the smallest faithful local checks. For each consequential dependency state the unknown fact, why it is unavailable externally, expected result when supportable, dependent conclusion, what remains settled if confirmed, and exactly what reopens if contradicted. Current-host checks are gap checks, not a second cognitive review.
5. Apply [downstream fidelity](#preserve-advisory-realization-through-downstream-work). Self-check assigned work, evidence, assumptions, limitations, checkpoint identity, local boundary, and absence of unavailable authority claims.
6. Enter [Return advisory work](#return-advisory-work). Packet composition alone does not complete an external Plan Review or Change Review return.

## Draft significant documents when useful

When a significant procedural, technical, architecture, planning, governance, or similar document is materially affected and evidence permits a faithful draft, consider producing the complete replacement document, a coherent replacement section, or detailed draft text. Do not stop at an outline or `reorganize these sections` when a faithful draft can be produced. Follow the [Documentation drafting method](documentation.md#draft-procedural-and-technical-documents-from-the-execution-path). The draft remains advisory and grants no mutation authority.

## Return advisory work

1. **Finish the result.** For an ordinary advisory return, compose one complete [External Governed Work Packet](../docs/templates/external-governed-work-packet.md) as ordinary Markdown, including Receiving Agent Requirements and the free-form lifecycle result. For external Plan Review or Change Review, also compose the faithful owner-facing [Executive Summary](review-and-response.md) and freeze the proposed packet text. This is **packet ready**, not return complete. The summary and publication negotiation are outside the Issue payload. When an assignment expressly asks for several independent packets, each may have its own copy-pastable Markdown code block; this is not the default. For an exactly authorized external Improvement Capture intake, follow the owning skill's candidate review and existing improvement-proposal procedure through its advisory-only receipt without prematurely writing the final canonical packet; the Issue steps below apply only if a separate Issue return is selected and authorized.
2. **Select a manual Issue return only for a concrete reason.** Manual-only owner Direction, a prior refusal, unavailable supported Issue transport, unsafe or unknown destination, unavailable publication authority, unsafe single-writer ownership or concurrency, or a concrete transport or verification limit may require manual return. Return the complete packet, state the reason, preserve its no-authority boundary, and stop. For a formal external Plan or Change Review, lack of a predesignated Issue is not a manual-return reason.
3. **Name the proposed destination.** For an eligible Issue-backed return, identify the repository and an expressly designated return Issue or propose one dedicated return Issue. Disclose whether publication Direction would also cover later conditional state-only closure; never infer closure authority.
4. **Show the owner the exact preview.** For external Plan or Change Review, present, in order, the faithful Executive Summary, complete exact agent-facing packet, and proposed repository/Issue destination. For another eligible Issue-backed return, present the complete packet and destination without inventing that review-only summary. Do not materially or editorially change the packet after preview without repeating this step.
5. **Ask the direct publication question.** Immediately after the preview and destination, ask whether the owner authorizes publication of this exact packet there. Refusal leaves the packet as a manual return and makes no Issue effect. Silence makes no Issue effect and leaves the displayed packet pending later Direction. Packet composition alone never ends an eligible formal-review owner interaction before this decision point.
6. **Reconfirm exact authority.** After affirmative Direction, check that the payload, repository, destination, and effect still equal the approved preview. A change returns to step 4 for a new preview and Direction.
7. **Bind the destination through Operations.** Invoke [Operations' Issue return procedure](operations-and-handoffs.md#return-an-external-advisory-packet-through-an-issue) for creation or binding, supported surface, identity, pre-write read, preservation, safe ownership, and ambiguity handling. Do not copy its mechanics here.
8. **Publish only the approved packet.** Operations writes the exact agent-facing payload with minimal assignment/provenance framing. Never publish the Executive Summary, negotiation, shortened or rewritten text, or unrelated metadata/effects.
9. **Verify the full result.** Operations independently reads back and compares the complete published response, identity, and preserved content. A receipt, fragment, or Issue number is insufficient. On failed, ambiguous, or incomplete verification, report actual remote state, retain the manual packet, emit no success handoff, and do not blindly retry.
10. **Return the receiver handoff.** Only after full verification, finish with `# Governed Advisory Receiver Handoff` using the field set below. A publication-success summary is not an alternative terminal response.
11. **Leave receiving and closure with their owners.** The governed receiver qualifies its frame, retrieves the complete Issue under [Receive returned advisory work](#receive-returned-advisory-work), performs host checks and its local decision, records disposition and source preservation, and follows separately qualified closure rules. The external advisor's verified handoff completes its return; it does not perform those receiving actions.

The outbound handoff envelope is not the normal return envelope for the work packet. After verified Issue publication and full read-back, finish with a compact `# Governed Advisory Receiver Handoff`. Include the repository and target, workflow and receiving point, exact Issue locator, advisor-inspected checkpoint, root `AGENTS.md` entry, owning skill, canonical branch/worktree and applicable Paseo session placement to qualify, the local applicability and governing decision still required, and the packet's lack of authority. Tell an Issue-backed receiver to retrieve the complete body **and all comments** under the rule below; point to the Issue for packet substance rather than repeating it. A publication receipt alone is not the successful return. Failed or unverified publication yields the actual result or manual packet return without a success handoff. Native Codex work remains complete without an advisor or Issue.

## Receive returned advisory work

For an Issue-backed return, first use [Operations' complete Issue read](operations-and-handoffs.md#read-a-complete-advisory-return-issue) to bind the exact repository and Issue, retrieve the current body and every comment page, and establish comment IDs, authors, timestamps, order, and completeness. Distinguish the published packet from later Issue conversation. Qualify each material addendum by source, authority, applicability, and lifecycle consequence; a comment does not edit the approved packet or supersede a prior finding merely because it is newer. If retrieval is partial or uncertain, report the gap and withhold any disposition or closure-ready claim that depends on complete receipt. Immediately before the first disposition write, recheck the full comment set, qualify newly arrived material, and record the body and comment IDs actually consumed. This is one freshness check, not polling or a new phase.

1. Qualify current frame, lifecycle position, target, route, authority, and owning workflow admission before treating the packet as prior work. A packet does not enter its named workflow or establish authority. If another workflow owns the current position, preserve reusable advice and route it there.
2. Check repository, target, workflow, checkpoint, procedure and skill basis, completed and remaining work, evidence, limitations, host dependencies, and authority claims. Reopen only a concrete mismatch or missing material output; do not rerun unchanged externally completed reasoning to test hidden thought.
3. Perform required current-host checks and governing local decisions. Adapt paths, syntax, and placement mechanically. A material contradiction reopens only dependent conclusions and downstream effects; unaffected realization remains settled. Owner decisions recorded in an applicable packet may satisfy the same decision when Governance accepts their source and scope.
4. Follow the owning skill's `External Advisory` receiving point. Record accepted, narrowed, rejected, or superseded substance and material reasons. Accepted realization becomes settled input after its gate; rejected material creates no task; narrowed material carries only its accepted portion and changed proof. Make consequential divergence visible.
5. Apply [downstream fidelity](#preserve-advisory-realization-through-downstream-work) before reporting durable incorporation complete. A session boundary before local incorporation requires the complete applicable packet or an already approved locator verified accessible by the destination; do not presume conversation context transfers.

For an authorized return Issue, supply Operations the recorded consumption, local preservation result, and applicable stable terminal-gate evidence before any eligible conditional closure. While resulting work is active or failed, leave the Issue open. Rejected, superseded, and no-mutation outcomes retain the separate closure-authority route. Closure proves neither acceptance nor lifecycle completion.

## Preserve advisory realization through downstream work

Applicable External Advisory work is not durably incorporated merely because its recommendation, finding, or disposition has been summarized.

Before reporting incorporation complete, preserve enough repository-local substance that later governed work can continue without retrieving the external return, Issue, or source conversation.

Preserve where material:

- accepted or narrowed substantive meaning;
- detailed realization needed for later planning, correction, implementation, documentation, or proof;
- material rationale and preserved boundaries;
- consequential assumptions and host checks;
- evidence and documentation consequences;
- rejected or superseded alternatives when their disposition prevents later reintroduction;
- revisit conditions;
- attribution; and
- the advisor-inspected checkpoint.

Use normal lifecycle-owned artifacts and records first. When those would become overloaded or would lose useful realization, use an existing lifecycle-appropriate support location. Do not require verbatim packet archival or create a universal External Advisory store.

When downstream tasks are created or revised from advisory realization, each task must contain the decision-bearing detail needed for execution or point unambiguously to the exact repository-local artifact, section, draft, review record, or support material that contains it. A remote Issue, source conversation, or advisory packet locator alone is not an adequate execution source.

Instructions such as `implement the recommendation`, `address the finding`, `apply the advisory feedback`, `update the documentation`, or `fix the review comments` are insufficient when a later agent would have to rediscover consequential meaning.

Before handing work downstream, apply a fresh-agent test. An agent with access only to the repository at the governed checkpoint must be able to determine what has already been decided; what it must change; where the complete realization lives; what must remain unchanged; what choices remain mechanical or local; what host checks remain; and how completion is proved.

If the agent would need to retrieve the advisory return, reconstruct recommendations, choose again between settled alternatives, redesign an accepted document, infer omitted task edits, or rediscover proof obligations, downstream fidelity has not been preserved.

## Authority boundary

External Advisory changes who performs eligible reasoning, not who owns the lifecycle. Repository access and transport credentials grant no lifecycle authority. A packet is reusable prior work, not an authority source. Local confirmation, Stage 2, Human Acceptance, publication, and closure remain with their named owners and exact qualified permissions. The sole write exception is an external Improvement Capture advisor who receives exact owner approval for the packet and separate exact remote Direction, then follows the existing [improvement intake procedure](improvement-proposals.md#choose-the-repository-before-capture) for only those approved effects. Other external workflows remain read-only; the exception grants no roadmap, change, merge, release, or acceptance power.
