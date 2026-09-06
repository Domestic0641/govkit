## ADDED Requirements

### Requirement: Owner-operated external advisory work is reusable prior work

OSGK SHALL let an owner optionally select an external owner-operated advisory
agent for eligible read-only cognitive work named by Improvement Capture,
Roadmap Develop, Change Initiate, Plan Review, or Change Review. The
operations and handoffs standard SHALL own one shared procedure for preparing
the handoff, constraining the external role, receiving the result, and
continuing locally. Consumer skills SHALL state only their eligible delegated
work, their retained local responsibilities, and a reference to that shared
procedure.

The outbound handoff SHALL identify the requested workflow, target,
repository, and exact externally inspectable Git checkpoint. It SHALL briefly
direct the external agent to read root `AGENTS.md`, the shared external-
advisory procedure, the actual requested `osgk-*` skill, and the other sources
that skill requires for the assigned work. It SHALL direct the agent to
perform the eligible read-only portion substantially as the governed agent
would, discuss relevant clarifications or confirmations with the owner, make
no repository mutation or unavailable local effect, claim no lifecycle or
mutation authority, and return the canonical External Governed Work Packet.
It SHALL NOT paraphrase the complete workflow skill.

The Markdown packet SHALL record the workflow; repository and exact inspected
checkpoint; target; work completed externally; work remaining locally; a
free-form substantive workflow result; important evidence and assumptions;
owner decisions or confirmations made during the external session; unresolved
matters; local or Codex verification required; and limitations. It SHALL NOT
be a machine-readable task contract, generic field model for workflow
judgments, transcript, or chain-of-thought record. The packet and external
agent SHALL remain advisory and SHALL NOT create approval, lifecycle position,
mutation authority, acceptance, or an external effect.

When the owner supplies an applicable packet and directs Codex to continue the
named workflow, Codex SHALL treat the packet's substantive cognitive work as
completed prior work. Codex SHALL NOT repeat unchanged repository
investigation, alternative analysis, architecture reasoning, planning
development, or semantic review solely because another agent performed it.
Codex SHALL reopen only the affected part when a concrete mismatch exists,
including the wrong repository, workflow, target, or checkpoint; relevant
repository drift; unavailable required evidence; conflict with current
evidence; material local or environmental evidence; or a materially
incomplete or contradictory packet. A genuinely independent or non-delegable
determination required by the governing workflow remains local.

Codex SHALL proportionately inspect current local facts unavailable to the
external agent when they can materially affect the result, including relevant
HEAD, branch or worktree identity, dirty and untracked state, local or
unpublished commits, installed tool versions, harness configuration, platform
or runtime constraints, dependencies, private or generated artifacts, actual
test capability, and project configuration. This inspection SHALL be a gap
check rather than a second architecture review. Codex SHALL preserve
unaffected external work and SHALL NOT expose private local material merely to
remove the boundary.

Explicit owner decisions preserved in an applicable packet MAY satisfy the
same decision when current Governance accepts the decision source and the
owner directs continuation using the packet. Codex SHALL NOT ask the owner to
repeat an unchanged decision solely because it occurred externally. The
packet alone SHALL NOT manufacture authority. Formal reliance SHALL require an
identifiable externally visible checkpoint. When the governed checkpoint is
not yet visible, Codex SHALL either request owner permission for the exact
push or reuse an explicit owner-preauthorized commit, push, verify, and handoff
sequence. It SHALL freshly fetch and qualify one remote and branch ref; bind
authority to that destination and the exact target and transport commits;
require a non-overwriting push from the expected remote ancestor; and stop on
ambiguous destination facts, unexpected remote movement, unrelated content,
or any need to rewrite history. It SHALL push only the transport checkpoint,
verify that both it and its immutable target checkpoint are externally
inspectable from the intended ref, and only then provide the final handoff.
Failure or mismatch SHALL stop before handoff without authorizing a force-push,
remote deletion, or alternate destination. The external advisory
agent SHALL receive no mutation or publication authority. Local-only relevant
state SHALL otherwise use an already-supported frozen snapshot route when
applicable or wait for an externally inspectable checkpoint.

Codex SHALL keep the advisory target checkpoint immutable and write the
outbound prompt to one temporary project-root `EXTERNAL_AGENT_HANDOFF.md` in a
separate child transport checkpoint. It SHALL provide an immutable externally
visible link rather than depend on chat-copy behavior. The file SHALL identify
its workflow, target, repository, and target checkpoint; the immutable file
URL SHALL identify the transport checkpoint. The file SHALL contain the brief
handoff owned by this procedure. Codex SHALL NOT replace
another active handoff at that path. After the returned packet is preserved in
the workflow's existing owning record, Codex SHALL remove the temporary file
through that record's next authorized checkpoint. If the owner cancels,
publication or verification fails, no usable packet returns, or result
preservation cannot complete, the route SHALL stop and MAY remove only the
stale handoff through a separately exact owner-authorized cleanup checkpoint.
Until preservation or cleanup completes, another handoff SHALL NOT take the
path.
The file SHALL NOT become durable guidance, kit payload, a registry, or a
second source of workflow state or evidence.

#### Scenario: Owner selects the external route
- **WHEN** an eligible governed workflow has substantial read-only cognitive work and the owner selects an external owner-operated advisory agent
- **THEN** Codex prepares the short canonical handoff against an exact externally inspectable checkpoint and grants no mutation or lifecycle authority

#### Scenario: Applicable packet returns
- **WHEN** the owner supplies a complete packet for the same workflow, target, repository, and still-applicable checkpoint and directs Codex to continue
- **THEN** Codex checks material current and local gaps, preserves applicable owner decisions, and continues without reconstructing the completed cognitive work

#### Scenario: One conclusion conflicts with local evidence
- **WHEN** a local gap check contradicts one conclusion in an otherwise applicable packet
- **THEN** Codex reassesses only the affected conclusion and preserves the packet's unaffected work

#### Scenario: Relevant state is not externally inspectable
- **WHEN** material target state exists only in an unpushed or dirty local worktree and no supported frozen snapshot exposes it safely
- **THEN** Codex requests exact publication authority or uses an applicable preauthorized sequence, and otherwise formal external reliance waits

#### Scenario: Owner separately approves the push
- **WHEN** Codex has prepared the handoff but the qualified governed checkpoint is not externally visible and no push authority exists
- **THEN** Codex presents the exact remote, ref, checkpoint, and publication effect, then pushes, verifies, and provides the handoff only after owner approval

#### Scenario: Owner preauthorizes publication and handoff
- **WHEN** the owner directs the exact commit, push, verify, and handoff sequence against a qualified remote and ref
- **THEN** Codex performs that sequence without another confirmation and stops before handoff if the push or visibility check fails

#### Scenario: Publication is safe and externally verified
- **WHEN** the authorized transport checkpoint is a fast-forward of the freshly observed destination and contains only the target plus temporary handoff
- **THEN** Codex pushes without rewriting history, verifies both exact commits from the intended external ref, and only then provides the immutable handoff link

#### Scenario: Publication state is unsafe or ambiguous
- **WHEN** the remote moved unexpectedly, the destination is ambiguous, unrelated content entered the sequence, or publication would require rewriting history
- **THEN** Codex stops without handing off, force-pushing, deleting remote state, or choosing another destination

#### Scenario: Owner interface cannot copy the handoff
- **WHEN** the owner uses an interface that cannot copy the outbound prompt reliably
- **THEN** Codex commits the prompt as project-root `EXTERNAL_AGENT_HANDOFF.md` through the authorized publication route and provides its externally visible link

#### Scenario: Another handoff already owns the temporary path
- **WHEN** project-root `EXTERNAL_AGENT_HANDOFF.md` represents another active handoff
- **THEN** Codex stops for overlap resolution instead of replacing it

#### Scenario: Returned work is preserved
- **WHEN** the external packet has been preserved in the named workflow's existing owning record
- **THEN** Codex removes the temporary handoff file through the next authorized checkpoint without relocating the durable result

#### Scenario: Handoff is abandoned or cannot complete
- **WHEN** the owner cancels, publication or verification fails, no usable packet returns, or the result cannot be preserved
- **THEN** the advisory route stops and the file remains reserved until an exact owner-authorized cleanup checkpoint removes only the stale handoff

#### Scenario: Packet is mistaken for authority
- **WHEN** a returned packet records advice or an alleged owner decision but current Governance cannot establish applicable authority
- **THEN** Codex preserves the useful advisory work but obtains or requalifies the missing authority before any governed effect

#### Scenario: An unlisted workflow is proposed
- **WHEN** external advisory execution is requested for a governed workflow outside the five initially supported workflows
- **THEN** the shared rule grants no eligibility and the workflow is not added merely for architectural completeness
