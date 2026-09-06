## ADDED Requirements

### Requirement: Owner-operated external advisory work is reusable prior work

OSGK SHALL support equal governed-agent-first and external-agent-first entry for eligible
read-only cognitive work named by Improvement Capture, Roadmap Develop, Change
Initiate, Plan Review Stage 1, or Change Review Stage 1. No other workflow SHALL
be eligible under this requirement. Operations SHALL own one shared procedure;
the named `osgk-*` skill SHALL remain the semantic workflow owner. Consumer
skills and the managed root `AGENTS.md` block SHALL contain only the local
action and a reference to the shared procedure.

For governed-agent-first entry, the presiding governed agent SHALL perform only the current or local
qualification needed to prepare an accurate assignment. Its complete response
SHALL be the external-agent handoff, with no introduction, trailing commentary,
Governance status, or instruction to extract part of the response. The brief
handoff SHALL identify the workflow, repository, exact repository checkpoint,
target, root `AGENTS.md`, the shared route, the external read-only and
no-authority boundary, and the required External Governed Work Packet. It SHALL
NOT copy the workflow skill.

For external-agent-first entry, the owner MAY start directly with an external
owner-operated agent. The external agent SHALL identify the repository, resolve
and record the exact Git checkpoint it actually inspects, read root
`AGENTS.md`, follow the shared external-advisory route, read the requested
`osgk-*` skill and its applicable sources, perform only eligible read-only
work, obtain relevant owner clarification or confirmation when the workflow
requires it, perform the shared return self-check, and return the packet. A
prior governed-agent-created session or handoff SHALL NOT be required.

For external-first Improvement Capture, Roadmap Develop, or Change Initiate,
the proposed target MAY be absent from the repository. The packet SHALL record
the context checkpoint, proposed workflow, proposed target or objective, and
developed result. On receipt, the presiding governed agent SHALL perform normal current workflow and
routing qualification. When local facts require a different eligible route,
the presiding governed agent SHALL preserve reusable analysis and correct only affected routing or
content. An external recommendation SHALL NOT establish the authoritative
lifecycle route.

The Markdown packet SHALL record the workflow; repository and exact inspected
checkpoint; target or proposed target; work completed externally; work
remaining locally; a free-form substantive workflow result; important evidence
and assumptions; owner decisions or confirmations; unresolved matters; local
verification required; and limitations. Its small procedure basis SHALL name
the repository checkpoint, shared external-advisory procedure, governed skill,
and eligible work performed. It SHALL NOT become a typed schema, transcript,
chain-of-thought record, large source manifest, or generic field model for
workflow judgments.

Before return, the external agent SHALL re-read the shared requirements and the
named skill's applicable work and correct observable defects: omitted assigned
work; work outside the eligible read-only role; a claim to Stage 2, lifecycle,
mutation, acceptance, publication, or other unavailable authority; unclear
completed versus remaining work; omitted material evidence, assumptions,
limitations, unresolved matters, or local checks; or missing checkpoint and
skill identity. This SHALL be a producer self-check, not another reviewer or
evaluation system.

When the owner supplies either packet and directs continuation, the presiding governed agent SHALL
check proportionately the repository, target or proposed target, exact
checkpoint, eligible workflow, procedure and skill basis, required workflow-
specific output, completed and remaining work, evidence, limitations, local
verification, and authority claims. These observable facts SHALL be the
admissibility surface. The presiding governed agent SHALL NOT attempt to prove hidden reasoning or
rerun the workflow merely to test whether the external agent followed it.

The presiding governed agent SHALL treat applicable substantive work as completed prior work and
SHALL NOT repeat unchanged investigation, alternatives, architecture,
planning, or semantic review solely because another agent performed it. It
SHALL reopen only the affected element for a concrete mismatch, including the
wrong repository, workflow, target, or checkpoint; relevant drift; unavailable
required evidence; conflicting current evidence; material local or
environmental evidence; a missing required output; improper authority claim;
or a materially incomplete or contradictory packet. A determination required
to be independent or local remains local.

When incorporating external work into a durable governed result, the presiding
governed agent SHALL preserve material conclusions, supporting reasons,
credible alternatives and trade-offs, boundaries, deferrals, limitations,
applicable owner decisions, and revisit conditions to the extent needed for
the current decision and reasonably foreseeable reuse. It MAY simplify or
summarize when meaning is preserved. When current evidence, Governance, or an
owner decision changes an external conclusion, it SHALL preserve useful
unaffected reasoning and make the material divergence visible.

Every current governing constraint SHALL remain in its canonical owning
artifact. Separately, before completing durable incorporation, the presiding
governed agent SHALL decide proportionately whether normal owning records
preserve the packet's useful source reasoning. When they do, no separate packet
retention SHALL be required. When substantial original reasoning would
otherwise be expensive to reconstruct, or would overload the canonical
artifact if included there, the complete curated packet SHALL be retained as a
linked, attributed, checkpoint-bound, noncanonical source in an existing
workflow-appropriate support or reference boundary. This decision SHALL NOT
create a universal packet store, registry, completeness matrix, semantic-diff
process, fidelity score, transcript archive, or raw chain-of-thought record.

The presiding governed agent SHALL proportionately inspect relevant local HEAD, branch or worktree,
dirty or untracked state, unpublished commits, installed versions, harness or
provider configuration, platform or runtime constraints, dependencies, private
or generated artifacts, actual test capability, and project configuration when
those facts can change the result. This SHALL remain a gap check rather than a
second cognitive review, and SHALL NOT expose private state merely to erase the
boundary.

Owner decisions recorded in an applicable packet MAY satisfy the same decision
when the owner supplies the packet, directs continuation, and Governance
accepts the decision source and scope. The presiding governed agent SHALL NOT ask the owner to repeat
an unchanged decision solely because it occurred externally. The packet SHALL
NOT manufacture authority.

The exact repository checkpoint the external agent inspected SHALL remain
distinct from the outbound prompt. Formal Plan Review or Change Review reliance
SHALL identify an inspectable checkpoint containing the reviewed plan or
delivery. New external-first work SHALL identify the checkpoint used for
project context. The outbound prompt SHALL require no Git identity, repository
write, commit, push, lock, cleanup, or durable history. When actual target state
is not externally visible, existing owner-controlled repository publication
rules MAY apply; this procedure SHALL NOT create a special publication system
for the prompt.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner asks the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow
- **THEN** the presiding governed agent returns one complete response intended only for the external agent and containing the brief canonical handoff

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

#### Scenario: Local qualification selects another eligible route
- **WHEN** current repository facts show that the packet's proposed route should be another of the five eligible workflows
- **THEN** the presiding governed agent corrects affected routing or content and preserves unaffected external analysis

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner and retains the complete packet as a linked noncanonical source in an existing appropriate reference boundary

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent completes incorporation without creating a redundant permanent packet

#### Scenario: Current evidence changes one external conclusion
- **WHEN** current evidence, Governance, or an owner decision changes one conclusion in an otherwise useful packet
- **THEN** the presiding governed agent makes that divergence visible and preserves unaffected reasoning

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external agent cannot inspect
- **THEN** the existing repository publication or frozen-snapshot route applies as separately authorized, without versioning or publishing the outbound prompt

#### Scenario: Unlisted workflow is proposed
- **WHEN** external advisory execution is requested for a workflow outside the five named workflows
- **THEN** this requirement grants no eligibility

## MODIFIED Requirements

### Requirement: State declarations use the canonical point-form presentation

Every pre-mutation state declaration SHALL render the complete canonical
declaration as one Markdown bulleted list in canonical field order. Every field
SHALL occupy its own bullet, use its canonical label in bold followed by a
colon, and place its lifecycle-specific value on that same line. A skill SHALL
link this shared schema and supply exact values rather than restating the
fields as prose or a comma-separated instruction.

The declaration SHALL contain `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Approved scope`, and `Checkpoint /
commit`, in that order. The final footer SHALL use the same point-form
presentation and order for its shared fields, omit `Approved scope`, add `Next
recommended action`, and retain the separate `Control returned because` line.

The sole presentation exception SHALL be a governed-agent-first response whose
complete purpose is to transfer one qualified external-agent handoff. That
response SHALL contain only the brief handoff required by the shared external-
advisory procedure. It SHALL begin with the prescribed external-handoff
heading and read-only authority statement, end with the prescribed external-
handoff marker, and omit the ordinary Governance footer and all owner-only
commentary. The exception changes presentation only; it SHALL NOT omit
qualification, expand authority, or apply to any other final response.

#### Scenario: A governed phase begins mutation
- **WHEN** a lifecycle skill has qualified exact mutation authority and is ready to change state
- **THEN** it emits every declaration field as one bold-labeled Markdown bullet in canonical order before the mutation

#### Scenario: A prompt-driven documentation write begins
- **WHEN** a bounded documentation-only write uses `Phase: None`
- **THEN** its declaration uses the same point-form schema with exact prompt-driven values

#### Scenario: Control returns from a governed action
- **WHEN** a final response reports the current frame and is not solely a qualified external-agent handoff
- **THEN** its footer preserves the same bullet-and-label presentation while applying the footer-specific field set

#### Scenario: Complete response is the external-agent handoff
- **WHEN** the presiding governed agent has qualified a governed-agent-first external-advisory assignment and returns the transferable handoff
- **THEN** the entire response is bounded by the prescribed external-handoff heading, read-only authority statement, and end marker and omits the ordinary Governance footer without changing any authority or qualification rule
