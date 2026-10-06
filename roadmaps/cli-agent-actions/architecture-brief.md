# CLI agent actions — architecture brief

This brief supports the [roadmap](roadmap.md). The roadmap owns active strategy; accepted specifications and reviewed changes own delivered behavior. The preserved [architecture advisory](references/2026-09-12-cli-agent-actions-architecture-source.md), [evidence brief](references/2026-09-12-cli-agent-actions-evidence-and-feasibility.md) and [review history](review-history/README.md) remain historical sources. The October 4 correction is prospective, not proof that the inspected runtime already behaves this way.

## The useful unit and supported route

A CLI action is bounded agent work with understandable inputs, a required judgment, an exact result and clear limits. It should reduce repeated context reconstruction while keeping owner decisions and workflow admission explicit.

Pi through the owner's existing Paseo orchestration is the initial target route for new OSGK runtime behavior, actions and telemetry. Pin and qualify the relevant versions and supported environment from actual evidence before claiming support; the roadmap selects a target, not a completed qualification. Keep action, frame, result and authority contracts harness-neutral behind a small Pi integration boundary. Standalone Pi, Codex parity and every platform/launch combination are not standing requirements. Existing platform safeguards remain where needed. Codex may maintain the transition under the currently qualified route; it supplies no Pi proof. Continue under the governing runtime until a reviewed, explicitly qualified cutover; never fabricate session identities or put Pi identities into Codex binding variables.

## Generic runtime and Governance ownership

The runtime loads finite action definitions, validates inputs and results, assembles bounded context, renders instructions and keeps inspectable private invocation history. One manageable YAML definition per action, a small family index, shared structural contracts and source-owned Markdown keep the action understandable to its owner.

Governance owns its semantic instructions, result meaning and context-selection policy. Suppliers report relevant current facts; neither suppliers nor the runtime decide permission or workflow eligibility. Each workflow owns its admission, scope, evidence, checkpoint and handoffs. Generic instruction delivery does not move those judgments into the runtime.

Item 1 delivers this generic serving/history capability and the Governance action family within `confirm-governed-frame`. It does not deliver the later production workflow actions. Mechanical effects must be declared and attributed separately from serving instructions. Pure catalog and preview inspection has no operational-history or session effects.

## One session's working memory

Each ordinary new turn receives applicable confirmation context: bounded prior-session context, current facts and canonical instructions. The agent decides whether its prior determination still applies or needs re-establishment. The four working modes are GOVERNED, OPERATE, DIRECT and READ-ONLY. Only GOVERNED carries the small target/authorized-entry/provenance frame. It is a launchpad for governed work, not an authorization object, lifecycle cursor or scope database. Formal declaration and footer rules remain with existing Governance.

Private invocation history is scoped to the actual Pi session and repository/worktree. A genuine resume can use matching same-session history as context. A new or forked session establishes its own determination from authentic applicable owner direction, durable workflow evidence and current facts. It cannot activate another session's frame, a Phoenix record or a tracked snapshot.

An unfinished confirmation may span an owner clarification without becoming two semantic confirmations. A direct answer continues the pending procedure; materially new or mixed direction requires ordinary turn qualification and a new invocation. The action-history representation must preserve this continuation without treating a missing second invocation as evidence that later work completed.

Changed determinations become new results. There is no reset/clear transition, separate mutable accepted-state store or observation-note store. Absence, interrupted confirmation and unavailable history are evidence conditions, not a fifth mode or a reason to invent permission. Healthy unchanged continuation takes one normal invocation; recording the served continuation does not attest that the agent obeyed it or completed later work.

## Authority and durable evidence

Authentic applicable owner direction remains the authority source. Durable workflow records and repository facts are qualification evidence, not additional permission sources. A canonical record may preserve authentic owner direction still applicable under Governance; a new session must establish its current frame and pass independent workflow admission and effect gates before acting. History, file presence, hashes, telemetry, tool output, external advice and generated continuations cannot grant permission. Restrictions, holds and revocations remain effective even when history is unavailable or a confirmation fails. An authorized entry identifies where to seek admission; the receiving workflow still checks all prerequisites and effects. The frame never stores lifecycle progress.

No Git frame snapshot is required. Existing lifecycle owners still commit required plans, review decisions, evidence, acceptance and changes. Preserve old snapshot bytes and historical results as history. Durable frame/action-to-mutation receipts remain a demonstrated-need option; they are not included here.

Item 2 returns a read-only exact proposal. Item 3 separately consumes explicitly identified approved content and current authority. Same-session history may help locate that content, but cannot be its only source across a new session: re-present or preserve canonical content and freshly establish Governance. A hash alone cannot imply approval. Item 4 carries canonical results and permission into independent Plan Review after accepted predecessors; it adds no scheduler or broader loop.

## Telemetry is an observational copy

The separately owned `collect-agent-session-telemetry` capability owns authorized native Pi capture, policy/filtering, one retained source store, product views and structured copies of OSGK action observations. Qualified Pi/Paseo/public collector interfaces bound its support. It owns neither runtime authority nor current-context lookup and creates no second action-state store.

Telemetry remains optional during operation. A stable CGF candidate can be built and mechanically reviewed without Phoenix. For the initial paired CGF comparison, the roadmap's [evaluation dependency](roadmap.md#evaluation-dependency--separately-owned-telemetry) requires sufficient observations for the decision, not full telemetry qualification. Native Pi evidence may suffice; Phoenix may supplement it and is required for telemetry-specific claims. Missing necessary observations leave the affected decision unresolved, but a missing Phoenix record alone does not invalidate an interpretable comparison. Full telemetry qualification stays with its own change; the measured Change Initiate dependencies remain unchanged. An unavailable collector never removes Governance authority or runtime availability. Telemetry acceptance does not depend reciprocally on CGF acceptance.

## Failure, recovery and proof

Keep needed private-file, containment, binding and result-validation safeguards. Missing or interrupted history must be reported truthfully; never silently import another session's determination or reconstruct permission. Recovery uses authentic direction, canonical workflow evidence and current facts under the qualified route. A new invocation is not permission for an undeclared mechanical effect.

CGF's later source at `40984bd52bfd2cd5dae4e502ec83028c9a4bb791` tightened the older fallback advice: immutable Git sources may support diagnosis or review, but cannot substitute for successful local Governance qualification or authorize mutation. Confirmation failure stops dependent governed work; there is no alternate trusted-source operating mode. Preserve that boundary during plan correction.

Repeat deterministic and actual Pi-through-Paseo evidence affected by the revised contracts. Old state/reset/note/generation/snapshot proof and Codex journeys do not qualify the new Pi acceptance claim. Preserve historical failures and unchanged narrower evidence with their limits. Keep mechanical review, Human Acceptance, comparative evaluation and default rollout distinct. Qualify observation and freeze paired protocols before model dispatch; use the same qualified harness for baseline and treatment so a harness migration cannot masquerade as a Governance improvement.

## Placement and later infrastructure

Existing Operations and Harness Workspaces checks remain mandatory. Generalized placement is conditional: promote bounded transfer only when a useful action is materially blocked and existing safe placement/manual handoff is insufficient. Destination sessions establish their own authority; source history never becomes a portable grant.

Do not promote durable mutation attribution, additional harnesses, enforcement hooks, model orchestration, result pinning or generic infrastructure without demonstrated need. Item 2 may request bounded facts/rules expansion, action authoring guidance or result reuse only for its actual consumer outcome; `verify-snapshot` is not a prerequisite. Items 3–4 link shared canonical rules as wrappers migrate rather than copying them.

## Historical source limits

The [CWS source and local dispositions](https://github.com/Domestic0641/openspec-governance-kit/tree/5a274e37e70571e3a25c222eb578c908a9498ca4/openspec/changes/confirm-governed-frame) preserve earlier change-layer drafts, observations and proof journeys. The [sequential-session correction](https://github.com/Domestic0641/openspec-governance-kit/blob/816284052ca163a8d690b1848867a123cefb8c1f/openspec/changes/confirm-governed-frame/findings.md#minimum-sequential-session-transport--revised-stage-2-recommendation-2026-10-01) preserves the old private-note decision and limitation. These are truthful history, not the new action-history design. The October 4 owner direction supersedes their conflicting prospective mechanisms without rewriting their original evidence or Governance prose.
