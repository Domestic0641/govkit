## Context

OSGK already has the needed owners: skills define workflow substance;
Operations owns handoffs; Review owns Preflight, Stage 1 composition, and
presiding Stage 2; Git checkpoints identify inspected repository state; and
Markdown records preserve durable results. The missing behavior is a manual
route for owner-operated external cognitive work that can begin either with
the presiding governed agent or directly with the external agent.

The earlier file-backed design confused two things. The repository checkpoint
an external agent inspects may require ordinary owner-controlled publication.
The outbound prompt merely tells that agent what to do and needs no commit,
publication, locking, or cleanup lifecycle.

## Goals / Non-Goals

**Goals:**

- Support equal governed-agent-first and external-agent-first entry for exactly
  Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1,
  and Change Review Stage 1.
- Preserve Operations as the shared procedure owner, each actual skill as the
  semantic workflow owner, and root `AGENTS.md` as the small discovery entry.
- Reuse a returned packet through observable procedure identity, evidence,
  applicability, current/local gaps, careful owner-decision preservation, and
  affected-part-only reopening.
- Preserve material external conclusions, reasoning, alternatives, boundaries,
  deferrals, limitations, and applicable owner decisions through faithful
  incorporation and conditional noncanonical source retention.
- Let new improvement, roadmap, or change ideas begin externally without a
  pre-existing canonical target artifact.
- Keep the manual owner journey small and avoid repeating unchanged reasoning.

**Non-Goals:**

- No invocation automation, API, provider or model routing, orchestration,
  registry, lifecycle database, typed packet schema, copied skill, CLI, prompt
  persistence, transport commit, special publication subsystem, handoff lock,
  cleanup lifecycle, transcript capture, evaluation platform, broad test
  refactor, or sixth workflow.
- No transfer of Governance qualification, mutation authority, Stage 2,
  acceptance, checkpointing, publication, or another governed effect to the
  external advisory agent.
- No claim about hidden model reasoning or requirement to prove that the model
  internally followed a particular thought process.
- No mandatory packet retention, universal packet store, registry, semantic
  comparison, fidelity score, transcript archive, or raw chain-of-thought
  retention.

## Decisions

### Keep the complete reusable protocol in Operations

`.openspec-kit/standards/operations-and-handoffs.md` remains the canonical
owner. It defines both entry routes, eligible workflows, external limits,
packet production and self-check, observable admission, owner-decision reuse,
local gap checks, affected-part reopening, and non-repetition. The five skills
state only eligible work, retained local responsibility, and a link.

### Mark governed-agent-first output as one transferable handoff

When the owner asks the presiding governed agent to prepare an eligible external assignment, the presiding governed agent
performs only the current/local qualification needed to make it accurate. Its
complete response is then the handoff: no preface, trailing explanation,
Governance footer, owner-only commentary, or instruction to extract part of
the response.

The handoff begins with the prescribed `External Governed Advisory Handoff`
heading and a short statement that the whole response is the external agent's
read-only assignment. It ends with the prescribed `End of External Governed
Advisory Handoff` marker. These external-facing boundaries replace the
ordinary Governance footer; they do not add lifecycle status or authority.

The handoff stays brief. It names the workflow, repository, exact checkpoint,
target, root `AGENTS.md`, the repository's external-advisory route, the
read-only/no-authority boundary, and the required External Governed Work
Packet. It points to the actual skill instead of copying it.

### Support external-agent-first discovery

The owner may start directly with an external owner-operated agent. That agent
identifies the repository and exact checkpoint it actually inspects, reads
root `AGENTS.md`, follows its link to Operations, reads the requested
`osgk-*` skill and applicable sources, performs the eligible read-only work,
interacts with the owner when that work needs clarification or confirmation,
self-checks the return, and supplies the packet.

Add one small routing instruction to the managed root `AGENTS.md` block. It
links rather than restating Operations. This makes discovery reliable without
adding another workflow owner.

For Improvement Capture, Roadmap Develop, or Change Initiate, the proposed
target may not yet exist as an artifact. The packet records the repository
checkpoint used for project context, the proposed workflow and target, and the
developed result. On return, the presiding governed agent performs normal routing qualification. If
local facts select another eligible workflow, it corrects only affected
routing or content and preserves reusable analysis. An external recommendation
does not establish the authoritative lifecycle route.

### Keep the packet small and observable

Retain `.openspec-kit/docs/templates/external-governed-work-packet.md` as
Markdown with a fixed envelope and free-form workflow result. Add only:

- repository checkpoint;
- external-advisory procedure;
- governed skill; and
- eligible work performed.

Before return, the external agent re-reads Operations and the applicable skill
work. It corrects missing assigned work, excess role or authority claims,
unclear completed-versus-local work, missing material evidence or limitations,
and missing checkpoint or skill identity. This is a producer self-check, not a
second reviewer or evaluation framework.

The presiding governed agent admits either route through observable packet content: repository,
target or proposed target, exact checkpoint, eligible workflow, procedure and
skill basis, workflow-specific result, completed and remaining work, evidence,
limitations, local verification, and authority boundaries. It does not test
hidden reasoning or rerun the workflow merely to verify compliance. One
missing or contradictory element reopens only that element.

### Keep target checkpoints separate from prompt transport

Formal Plan Review or Change Review reliance still identifies the exact
repository checkpoint containing the reviewed plan or delivery. New external-
first improvement or planning work records the exact checkpoint that supplied
its project context. That is ordinary repository evidence.

The outbound prompt has no Git identity or durable history. Remove
`EXTERNAL_AGENT_HANDOFF.md`, child transport checkpoints, prompt publication,
target/transport topology, locks, cleanup checkpoints, abandonment cleanup,
and transport-specific remote/ref behavior. If an actual review target is not
externally visible, use existing owner-controlled repository publication rules
as needed; do not add an external-advisory publication subsystem.

### Preserve useful reasoning without overloading canonical artifacts

When external work becomes a durable governed result, the presiding governed
agent preserves its material conclusions, reasons, credible alternatives and
trade-offs, boundaries, deferrals, limitations, applicable owner decisions,
and revisit conditions to the extent needed for the current decision and
reasonably foreseeable reuse. It may summarize freely when meaning survives.
When current evidence, Governance, or an owner decision changes a conclusion,
it preserves useful unaffected reasoning and makes the material divergence
visible.

Current constraints still belong in their normal canonical owner. Separately,
the presiding governed agent decides proportionately whether those owning
records retain the full useful texture of the source work. Normal records are
sufficient when they do. When substantial original reasoning would otherwise
be expensive to reconstruct, or would make the canonical artifact difficult
to use if included there, preserve the complete curated External Governed Work
Packet as a linked, attributed, checkpoint-bound, noncanonical source in an
existing support or reference boundary. Routine fully incorporated packets are
not retained merely because the external route was used. This choice uses the
workflow's existing record or support-material decision, not a new matrix,
registry, or permanent decision artifact.

### Preserve review composition and local responsibility

Returned external Plan Review or Change Review Stage 1 work remains prior work
in the presiding review. Preflight checks applicability and local gaps, records
the external source truthfully, and passes the substantive result to Stage 2
without redispatch or duplicated semantic review. Stage 2, records,
corrections, acceptance, checkpoints, and authority remain local.

All five workflows retain their previously settled local responsibilities.
The presiding governed agent still checks relevant HEAD, branch/worktree, dirt, unpublished commits,
versions, harness configuration, runtime/platform constraints, dependencies,
private/generated artifacts, test capability, and project configuration when
those facts can change the result. That remains a gap check, not permission to
repeat external analysis.

Owner decisions recorded in the packet may be reused when the owner supplies
the packet, directs continuation, and Governance accepts the decision source
and scope. The packet alone creates no authority.

Describe Review's composition in ordinary actor-and-action language. Review
can begin automatically after completed governed work or through eligible
human input. Stage 1 analysis can be performed in the presiding context, by a
qualified internally isolated reviewer after automatic entry, or externally
and then supplied by the owner through human entry. Those analysis sources do
not create additional review entry points or transfer the presiding governed
agent's Stage 2 responsibilities.

## Simplicity Challenge

Every remaining new mechanism directly supports manual governed-agent-first or
external-agent-first reuse today: one shared rule, one discovery link, five
thin consumers, one small packet, one return self-check, observable admission,
and existing review composition. Nothing remains that versions, persists,
routes, locks, publishes, or cleans up the outbound prompt. Possible future CLI
automation justifies no current mechanism.

## Risks / Trade-offs

- **A polished packet may be over-trusted** -> Require observable procedure
  identity, evidence, limitations, applicability, and existing local authority
  gates; the packet stays advisory.
- **External-first work may begin with the wrong route or no target artifact**
  -> Record the proposed workflow, target, and context checkpoint; qualify the
  route locally and preserve unaffected work.
- **The external agent may omit or overclaim** -> Require the small return
  self-check and admit only observable packet content.
- **The presiding governed agent may redo the work to establish confidence** -> Reopen only a named
  missing, contradictory, local, or non-delegable element.
- **A concise synthesis may discard expensive source thinking** -> Preserve
  material meaning during incorporation and conditionally retain the complete
  curated packet as a noncanonical source when normal records are insufficient.
- **Packet preservation may create redundant archives** -> Keep no separate
  packet when its useful content is fully represented in the owning records.
- **The external agent may miss local-only facts** -> Preserve the
  proportional current/local gap check and private-state boundary.
- **Root discovery may duplicate policy** -> Keep one short link and action in
  the managed block; Operations owns the procedure.

## Migration Plan

Remove the delivered file-backed prompt transport, publication, locking, and
cleanup instructions and their focused assertions. Add external-first
discovery, governed-agent-first whole-response behavior, packet procedure basis,
self-check, observable admission, and two-route acceptance. Existing packets,
five skill boundaries, review composition, and unaffected evidence remain
usable. No data migration is required.

## Documentation Plan

### Shared external-advisory procedure

- **Scope element:** Both entry routes, return self-check, observable packet
  admission, faithful incorporation, conditional source-packet preservation,
  target/prompt distinction, and removal of Git prompt transport.
- **Audience and lasting need:** Agents and maintainers need one executable
  rule for preparing or independently discovering reusable external work.
- **Location:** `.openspec-kit/standards/operations-and-handoffs.md`.
- **Action:** UPDATE for both entry routes, self-check, observable admission,
  incorporation fidelity, proportional source preservation, target/prompt
  distinction, and removal of Git prompt transport.
- **References to update:** Managed discovery, packet template, Getting
  Started, five consumer skills where needed, and Review composition.
- **Proof:** Integrated ownership and simplicity pass plus focused source
  checks and the two acceptance observations.

### Managed discovery entry

- **Scope element:** External-agent-first entry and the narrow governed-agent-first
  whole-response presentation exception.
- **Audience and lasting need:** External agents need a reliable root entry;
  the presiding governed agent needs an unambiguous exception to otherwise mandatory final footers.
- **Location:** `.openspec-kit/templates/agents-block.md` and the source
  repository's managed root `AGENTS.md` block, plus `.openspec-kit/GOVERNANCE.md`.
- **Action:** UPDATE with one linked external-agent instruction and one
  presentation-only footer exception.
- **References to update:** Operations, Getting Started, and the governed-work
  delta's complete modified footer requirement.
- **Proof:** Focused discovery, footer-exception, synchronization, and
  non-duplication checks.

### External Governed Work Packet

- **Scope element:** Minimal observable procedure identity and free-form result.
- **Audience and lasting need:** External agents and receiving governed-agent sessions
  need attributable, reusable work without a typed or exhaustive schema.
- **Location:** `.openspec-kit/docs/templates/external-governed-work-packet.md`.
- **Action:** UPDATE with the minimal procedure basis and return self-check
  expectation; keep the workflow result free-form.
- **References to update:** Operations and Getting Started.
- **Proof:** Focused field and structure checks plus both acceptance routes.

### Owner discovery

- **Scope element:** Plain examples for governed-agent-first and external-agent-first use.
- **Audience and lasting need:** Owners need to start either route without
  learning internal lifecycle architecture.
- **Location:** `.openspec-kit/docs/getting-started.md`.
- **Action:** UPDATE with short governed-agent-first and external-first examples.
- **References to update:** Shared Operations procedure and packet template.
- **Proof:** In-context writing pass and focused link checks.

### Workflow consumers and review composition

- **Scope element:** Workflow-local external-first eligibility and admission of
  returned external Stage 1 as prior work.
- **Audience and lasting need:** Workflow agents and review maintainers need
  local action at the point of use without copied shared procedure.
- **Locations:** The existing five `osgk-*` skills and
  `.openspec-kit/standards/review-and-response.md`.
- **Action:** UPDATE only if needed to state external-first local eligibility
  or keep review admission coherent; do not copy shared procedure.
- **References to update:** Operations and the complete modified human-entry
  requirements for governed, roadmap, plan, and change review.
- **Proof:** One-owner and thin-consumer inspection.

### Accepted behavior

- **Scope element:** Both entry routes, discovery, packet identity and
  self-check, observable admission, incorporation fidelity, conditional source
  preservation, review composition, and footer exception.
- **Audience and lasting need:** Maintainers and later changes need the
  corrected behavior to remain explicit after archive.
- **Location:** The seven existing delta specifications.
- **Action:** UPDATE additive requirements and add complete `MODIFIED` deltas
  for affected human-entry and final-footer behavior.
- **References to update:** None beyond normal archive synchronization.
- **Proof:** Direct delta-to-accepted comparison and strict validation.
