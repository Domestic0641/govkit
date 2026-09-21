# External advisory work

Use an external advisory agent when separate, potentially more capable or more
expensive reasoning can materially improve investigation, planning, or review
while the governed agent retains repository access, current-host validation,
writes, and lifecycle authority.

The goal is leverage: complete as much useful reasoning as available evidence
permits, preserve it through later workflow steps, and avoid making the
receiving governed agent reconstruct it. External advice remains advisory until
the normal validation, protected-meaning, Stage 2, or authority gates adopt it.

The external advisory agent:

1. understands the assignment;
2. performs the supportable investigation and reasoning;
3. develops workflow-native realization where useful;
4. identifies host validations it cannot perform; and
5. returns the advisory work.

The receiving governed agent:

1. verifies that the advice applies;
2. performs material host validation;
3. applies minimum-sufficiency, safety, authority, evidence, and governing
   checks;
4. obtains protected-meaning confirmation or Stage 2 disposition where
   required;
5. adopts the applicable result;
6. faithfully materializes it; and
7. preserves substantial source reasoning when normal records would lose it.

## Why use external advisory work

The eligible workflows are Improvement Capture, Roadmap Develop, Change
Initiate, Plan Review Stage 1, and Change Review Stage 1. The named workflow
skill remains the workflow owner. The external advisory agent performs only
eligible read-only work and gains no write, Stage 2, acceptance, publication,
or lifecycle authority.

## Route external advisory work

### Governed-agent-first outbound assignment

The owner asks the governed agent to engage an external advisory agent. The
governed agent qualifies enough current state to prepare an accurate assignment
and returns the outbound handoff after any required exact-state transfer.

### External-advisory-agent-first

The owner starts directly with the external advisory agent. Begin at
repository-root `AGENTS.md`, follow its External Advisory link, identify the
eligible workflow named or implied by the owner's request, and read that
workflow's `osgk-*` skill before performing the assignment. If more than one
eligible workflow remains materially plausible, ask the owner rather than
inventing a route:

- a defect, improvement, usability issue, or capability opportunity uses
  `osgk-improvement-capture`;
- strategy requiring roadmap development or roadmap review uses
  `osgk-roadmap-develop`;
- development of the first complete plan for one change outcome uses
  `osgk-change-initiate`;
- read-only review of one complete plan uses `osgk-plan-review`; and
- read-only review of one completed delivery uses `osgk-change-review`.

For Improvement Capture, Roadmap Develop, or Change Initiate, a proposed
target may not yet exist. Bind the work to the repository, exact
project-context checkpoint actually inspected, proposed workflow, and proposed
target or objective. Do not create a target artifact or publish repository
state.

Formal Plan Review or Change Review requires an exact externally inspectable
checkpoint containing the review target. If the owner has not supplied one and
it cannot be established reliably through read-only inspection, identify that
missing prerequisite rather than relying on vague current-branch state or
inventing a checkpoint.

### Inbound continuation

The owner supplies a completed External Governed Work Packet and asks the
governed agent to continue. The receiving workflow validates and consumes the
applicable work without redispatching or repeating it.

When a session boundary occurs before Change Initiate has durably incorporated
material advisory work, the continuation carries the complete applicable
packet or one already-approved locator that the destination has verified it
can access. Never presume that source conversation context transfers. Label
the packet as prior inbound work; the destination validates and faithfully
materializes it without redispatch or reconstruction. Missing, truncated,
inaccessible, or materially inconsistent required input stops first-plan
writing.

### Genuinely ambiguous direction

Ask whether the owner wants outbound assignment or inbound continuation only
when the request and supplied material support multiple routes. Do not ask the
owner to repeat a route that is already clear.

## Governed agent: prepare an outbound assignment

Qualify only enough current or local state to identify:

- the workflow and target;
- the repository and exact inspectable checkpoint when repository state is
  needed;
- eligible external read-only work;
- authority limitations;
- required sources; and
- the required External Governed Work Packet return.

If the receiving agent or environment cannot already inspect the required
state, use Operations' [exact-state handoff
procedure](operations-and-handoffs.md#hand-off-exact-state-between-agents-or-environments)
to make the qualified checkpoint reachable. External Advisory does not own Git
publication mechanics.

For the Passio Mobile outbound assignment, return this whole-response envelope:

```markdown
# External Governed Advisory Handoff

This entire response is the assignment for the external advisory agent. It
permits only read-only advisory work and grants no lifecycle, mutation,
acceptance, or publication authority.

<brief handoff content>

— End of External Governed Advisory Handoff —
```

The successful handoff is the complete final response, without introductory or
trailing prose. Runtime-required progress messages may precede it but are not
part of it. The fenced example above represents the structure; the actual
handoff is not wrapped in a Markdown code fence. The handoff is transient and
is not written, versioned, published, locked, or cleaned up.

## External advisory agent: perform the advisory work

Complete the assigned reasoning as far as available evidence permits. Do not
leave supportable investigation, architecture, alternatives, requirements,
task design, evidence design, correction design, remediation, or other
substantive reasoning for the receiving governed agent merely because that
agent owns repository writes.

When useful, provide workflow-native realization: proposed artifact content,
requirement or scenario meaning, task decomposition, roadmap content,
correction wording, remediation detail, evidence obligations, or other
material the receiving workflow can faithfully adopt.

Stop only where the issue genuinely requires current or unavailable host state,
actual current host behavior, private information unavailable externally,
owner authority, or an independently local determination required by
Governance or the owning workflow.

An external advisory agent performing Plan Review Stage 1 or Change Review
Stage 1 follows [Review & Response](review-and-response.md) for review-specific
composition. That standard owns Preflight, no redispatch, correction-ready or
remediation-ready findings, Stage 2 fidelity and disposition, owner briefing,
routing, and acceptance.

## Validate current host state and behavior

Host-state validation may cover versions, schema paths, current configuration,
accepted requirement ownership, branch or worktree state, generated or private
artifacts, and installed capabilities.

Host-behavior validation may execute a command, perform a smoke test, load a
generated artifact, exercise an integration, test runtime compatibility,
observe a UI or presentation result, exercise failure or recovery, or compare
actual generated output with the expected result.

When a material conclusion depends on a current host fact or behavior the
external advisory agent cannot establish, identify the smallest faithful local
validation needed. State:

- what is uncertain;
- why it cannot be resolved externally;
- the local validation to perform;
- the expected result where supportable;
- the conclusion that depends on it;
- what remains settled if validation succeeds; and
- exactly what dependent material reopens if it fails.

Apply Testing & Evidence's [least elaborate faithful
method](testing-and-evidence.md#select-the-least-elaborate-faithful-method).
Do not turn every assumption into an integration test.

## External advisory agent: return the advisory work

Return one complete [External Governed Work
Packet](../docs/templates/external-governed-work-packet.md) as ordinary
Markdown. The Passio Mobile whole-response envelope applies to the outbound
assignment, not normally to the returned packet. Do not add final-response-only
transport, response markers, or code fencing solely for copyability.

When an assignment explicitly requests several independent packets, return
each complete packet independently in its own copy-pastable Markdown code block
with only the minimum surrounding text needed to distinguish them. Do not
combine independent packets into one pseudo-packet, introduce a registry or
manifest, or make multi-packet output the default. This is transport behavior,
not a new schema.

Before returning, re-read this standard and the named skill. Correct omitted
assigned work, excess role or authority claims, unclear completed-versus-local
work, missing material evidence or limitations, and missing checkpoint or skill
identity. This is a producer self-check, not another review system.

## Governed agent: receive and validate advisory work

Verify that the returned advice applies to the repository, target, workflow,
checkpoint, assigned work, and current authority context. Then perform only
current-host checks that could materially change the result, including
validations identified by the external advisory agent and any additional
validation the governing workflow independently requires. Do not repeat
externally completed reasoning merely because another agent performed it.

For a mechanical difference—such as a path, schema syntax, accepted-spec
operation or placement, command, file location, or formatting—adapt the
mechanic and preserve substantive meaning.

When current state or behavior contradicts a material advisory assumption, a
substantive contradiction reopens only dependent material; unaffected advisory
work remains settled. Route any new consequential choice through the owning
workflow. An external recommendation does not establish the authoritative
lifecycle route.

## Adopt validated advisory substance

External advice remains advisory until the receiving workflow completes its
applicable validation and governing gates.

Advisory substance that survives those checks becomes the default proposed
meaning for the receiving workflow. The receiving agent does not independently
redesign it merely while translating it into local artifacts. Where owner
confirmation or Stage 2 disposition is required, that gate still controls
adoption. Once the substance is confirmed or accepted, faithfully materialize
it together with completed host-validation results and any explicit recorded
divergence.

Minimum-sufficiency, safety, authority, evidence, and protected-meaning checks
may reject unsupported complexity. They do not authorize silent redesign
merely because another solution is possible. Make any material divergence
visible and preserve unaffected reasoning.

## Preserve useful source reasoning

Canonical artifacts remain authoritative and should stay concise.

Preserve the material conclusions, rationale, alternatives, assumptions,
trade-offs, limitations, applicable owner decisions, and revisit conditions
needed for the current decision or reasonably foreseeable reuse.

If normal owning records preserve that meaning, record that no separate packet
retention is needed. If substantial source reasoning would otherwise be
expensive to reconstruct or would overload canonical artifacts, retain the
complete packet as linked, attributed, checkpoint-bound, noncanonical support.

Do not create a universal packet store, registry, completeness matrix,
semantic-diff system, fidelity score, transcript archive, or raw
chain-of-thought record.
