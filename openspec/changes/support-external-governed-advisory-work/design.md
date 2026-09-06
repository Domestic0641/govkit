## Context

See `proposal.md` for the owner problem and intended outcome. Current OSGK
already has the important pieces: skills are canonical workflow procedures;
Operations owns detailed handoffs; Review owns contained read-only Stage 1 and
presiding Stage 2; Git commits identify inspectable state; and Markdown records
carry durable results. It lacks a rule for an owner to run eligible cognitive
work in an external advisory session and return that work without Codex
reconstructing it.

Current repository qualification found no duplicate active improvement. The
active deterministic Governance automation roadmap is related because it may
later automate task transport, but its current Item 4 is a typed shadow
`plan-review.preflight` contract with synthetic qualification. This change is
a usable manual protocol across five existing workflows, introduces no typed
contract or CLI, and applies no roadmap status, pointer, or sequencing effect.
The newly fetched Git-lineage improvement is also separate: it concerns
branch/worktree lifecycle, not cognitive handoff.

The current review contract requires human-triggered Stage 1 to remain in the
presiding context and forbids internal redispatch. The new route keeps that
invariant: the owner runs the external agent before returning to Codex, and
the presiding review admits the result as prior work after Preflight rather
than representing it as an internally isolated reviewer run.

## Goals / Non-Goals

**Goals:**

- Let an owner delegate expensive read-only thinking for exactly Improvement
  Capture, Roadmap Develop, Change Initiate, Plan Review, and Change Review.
- Preserve each actual skill as the semantic procedure and each existing
  workflow owner as the authority and mutation owner.
- Make a returned result reusable through exact provenance, a small consistent
  packet, current/local gap checks, and affected-part-only reopening.
- Keep the owner journey simple enough to perform manually today and useful as
  evidence for any later transport automation.
- Make the handoff usable from interfaces that cannot copy response text.

**Non-Goals:**

- No invocation automation, API, provider or model routing, subscription or
  pricing logic, orchestration, registry, lifecycle database, generic task
  contract, typed result schema, copied skill, workflow graph, CLI command,
  branch management, automatic or force-push behavior, telemetry, transcript capture, evaluation platform,
  broad test refactor, or sixth eligible workflow.
- No promise that private, dirty, unpushed, runtime-only, or otherwise local
  evidence is externally visible.
- No transfer of Governance qualification, mutation authority, Stage 2,
  acceptance, checkpointing, publication, or another governed effect to the
  external advisory agent.

## Decisions

### Put the complete reusable protocol in Operations

`.openspec-kit/standards/operations-and-handoffs.md` is the exact canonical
owner because the new behavior transports work between actors and preserves
checkpoint, responsibility, and continuation state. Add one section there
that owns owner selection, checkpoint qualification, the brief outbound
handoff, external boundaries, the returned packet, decision preservation,
local verification, affected-part reopening, and non-repetition.

The credible simpler alternative is a short prompt plus five skill notes. It
was rejected because different agents could return results without consistent
repository/checkpoint identity, authority boundaries, or remaining-local-work
information; Codex would have no reliable basis for reuse. Copying the shared
procedure into five skills was rejected because it creates immediate drift and
a second source of truth.

The canonical outbound prompt remains short: identify workflow, repository,
checkpoint, and target; tell the agent to read root `AGENTS.md`, the shared
rule, the actual skill, and that skill's triggered sources; perform the
eligible read-only work; avoid mutation and authority claims; and return the
packet. The prompt does not summarize the skill.

If the checkpoint is not externally visible, use one of two authority routes.
By default, prepare the handoff and ask the owner for the exact push. When the
owner already authorized the exact commit, push, verify, and handoff sequence,
continue without another prompt. In both routes, freshly fetch and qualify one
remote and branch ref, then bind authority to that destination and the exact
target and transport commits. Require the observed remote tip to be the
expected ancestor and allow only a non-overwriting push. Stop on ambiguous
destination facts, unexpected remote movement, unrelated content, or any need
to rewrite history. Push only the transport checkpoint, then verify both exact
commits through the externally reachable ref before providing the handoff.
Failure preserves the observed state and stops before handoff; it grants no
force-push, deletion, or alternate-destination authority. This is an owner-
controlled publication effect, not push automation or authority for the
external agent.

### Use one temporary file across all five workflows

Write the outbound prompt to project-root `EXTERNAL_AGENT_HANDOFF.md`. One
fixed path is the smallest file-backed route that works before an improvement,
roadmap, or OpenSpec change necessarily has its own directory. It avoids five
placement rules, a handoff directory, registry, or durable documentation
family. Refuse to replace the file when it represents another active handoff.

Keep the advisory target checkpoint immutable. Commit the file in a separate
child transport checkpoint through the qualified route above. Name the target
identity in the file and use the immutable file URL for the transport identity;
give the owner that link only after both commits are externally verified. When a usable returned packet has been
preserved, remove the temporary file in that record's next authorized
checkpoint. If the owner cancels, publication or verification fails, no usable
packet returns, or result preservation cannot complete, stop the advisory
route. The owner may authorize an exact cleanup checkpoint that removes only
the stale handoff file without treating the external work as completed. Until
preservation or cleanup completes, the path remains owned and another handoff
must not replace it. The substantive result continues to use its existing
owner: an improvement packet, roadmap support or review record, or OpenSpec
change record. The temporary file is transport, not a second source of
workflow state or evidence.

### Use one Markdown packet with a fixed envelope and free-form result

Add `.openspec-kit/docs/templates/external-governed-work-packet.md`. A durable
template is necessary because reuse depends on consistently recovering the
workflow, exact inspected state, completed and remaining work, evidence,
decisions, local verification, and limitations. Free-form messages alone make
those facts easy to omit and encourage Codex to reinvestigate.

The template contains only the fields required by the accepted contract. Its
substantive workflow result is free-form Markdown. Roadmap judgments, proposal
content, plans, and review findings keep their workflow-native structure; the
template does not model them as universal fields or list every optional
Roadmap Develop topic.

The still-simpler alternative—no template—was rejected because the route
cannot reliably distinguish completed work from remaining local duties or
bind a result to the inspected checkpoint. A machine-readable schema was
rejected because manual transfer and human inspection are the current need.

### Compose external review as prior work in the presiding review

Add one narrow composition rule to
`.openspec-kit/standards/review-and-response.md`. Roadmap Develop Review, Plan
Review, and Change Review reuse the existing frozen/contained Stage 1 inputs
where applicable. On return, Preflight verifies packet identity, checkpoint,
scope, evidence, limitations, and current applicability. Codex remains the
presiding context, fills only material local gaps, and moves the substantive
external result into Stage 2 without internal redispatch or duplicate semantic
review.

This preserves the existing human-entry rule instead of creating a parallel
review mode. The external result is attributed truthfully and is not labeled
an internally isolated OSGK run. Stage 2 and all record, correction,
acceptance, and authority effects remain with the existing review owner.

### Keep five skill changes thin

Each affected skill gets one local statement and a link to Operations:

- Improvement Capture: eligible investigation, research, alternative,
  recommendation, candidate-proposal, simplest-complete, and self-challenge
  work; retain local repository/privacy/fidelity checks, final capture
  presentation and approval, writes, validation, checkpoint, and remote gate.
- Roadmap Develop: eligible strategy development and roadmap-review work;
  retain current/local qualification, protected-meaning and mutation admission,
  roadmap/support/review writes, Stage 2, validation, checkpoint, lifecycle
  effects, and later routing.
- Change Initiate: eligible outcome, repository, architecture, alternative,
  boundary, dependency, evidence, acceptance, owner-choice, protected-meaning,
  and candidate-artifact work; retain local OpenSpec admission, schema paths,
  roadmap/improvement effects, writes, validation, checkpoint, and handoff.
- Plan Review: eligible substantive read-only Stage 1 plan assessment; retain
  Preflight applicability, local evidence, Stage 2, records, stability, and
  routing.
- Change Review: eligible substantive read-only Stage 1 delivery assessment;
  retain local/runtime evidence, Stage 2, records, acceptance, corrections,
  checkpointing, and governed effects.

No skill copies the outbound prompt, packet fields, applicability tests, local
gap list, decision rule, or non-repetition procedure.

### Preserve owner decisions without treating the packet as authority

The packet records decisions and confirmations made in the owner-operated
session. When the owner returns it and directs continuation, Codex may reuse an
unchanged decision if current Governance accepts its source and scope. The
packet alone cannot prove approval or create authority. A new choice, changed
scope, or incompatible Governance requirement returns through the existing
decision route.

This is required to avoid asking the owner to repeat the same choice while
preserving the existing authority invariant.

### Verify local differences without rerunning the analysis

Codex checks only local facts that can materially affect the packet: current
HEAD and worktree identity, dirt, local commits, tool/harness versions,
platform/runtime/dependencies, private or generated artifacts, test ability,
and project configuration as applicable. Agreement permits continuation. A
contradiction reopens the affected conclusion only. Private state is not
published merely to make the external view complete.

This mechanism is necessary because an exact GitHub checkpoint cannot contain
uncommitted, unpublished, private, or runtime-only evidence. Unapproved push
remains prohibited because publication is a separate owner effect; the two
explicit authority routes avoid an unusable handoff without hiding that effect.

## Risks / Trade-offs

- **A polished but weak packet could be over-trusted** -> Require exact
  identity, evidence and limitations, Preflight or workflow applicability, and
  the existing local authority gates; the packet remains advisory.
- **Codex could call ordinary verification a reason to redo everything** ->
  State the concrete reopening reasons and affected-part-only rule in the
  shared owner and require the real-use observation to detect repetition.
- **The external agent may miss local-only facts** -> Require the proportional
  local gap check and preserve private-state boundaries.
- **Publication could target the wrong state or ref** -> Require exact owner
  authority, remote and ref qualification, exact-checkpoint push, and a
  visibility check before handoff; stop on mismatch or failure.
- **A shared temporary path could overwrite concurrent work or become stale**
  -> Refuse overlap with another active handoff, bind the file to its exact
  workflow and checkpoints, remove it after result preservation, and use an
  exact owner-authorized cleanup-only checkpoint after cancellation or failure.
- **Review terminology could imply a new isolated-review mode** -> Keep human
  entry presided locally, describe external work as prior work, reuse contained
  inputs where applicable, and record the source truthfully.
- **Five consumers could accumulate duplicated policy** -> Put the complete
  protocol in Operations and require a producer self-correction pass before
  presentation.
- **The manual route may prove too burdensome** -> After implementation review
  is stable, use one real owner-operated Roadmap Develop Review handoff through
  Preflight and Stage 2 as the decisive observation; do not build automation
  before that evidence exists.

## Migration Plan

This is an additive optional workflow. Existing in-context and sanctioned
isolated-review paths continue unchanged. Delivery adds the shared rule,
template, review composition, five thin skill references, owner discovery,
and delta-backed validation together so no consumer points to a missing
contract. Rollback removes those same surfaces and restores the former
owner-operated workflow without data migration.

## Documentation Plan

### Shared external-advisory procedure

- **Scope element:** Optional manual handoff, packet return, local gap check,
  decision reuse, and non-repetition behavior.
- **Audience and lasting need:** Maintainers and agents need one executable
  rule that remains stable across the five workflows.
- **Document and location:**
  `.openspec-kit/standards/operations-and-handoffs.md`.
- **Action:** UPDATE.
- **References to update:** The five consumer skills, review standard,
  template, and Getting Started example.
- **Proof:** Producer ownership/non-redundancy pass, focused link inspection,
  and the representative Roadmap Develop Review handoff.

### External Governed Work Packet

- **Scope element:** Consistent human-readable return envelope.
- **Audience and lasting need:** Owners and external advisory agents need a
  copyable packet that preserves provenance and remaining responsibilities.
- **Document and location:**
  `.openspec-kit/docs/templates/external-governed-work-packet.md`.
- **Action:** ADD.
- **References to update:** Operations and Getting Started.
- **Proof:** Inspect every required field, confirm the workflow result is
  free-form, and use the template in the representative handoff.

### Review composition

- **Scope element:** Admission of returned external Stage 1 work without
  internal redispatch or duplicate review.
- **Audience and lasting need:** Review maintainers and presiding agents need
  the external route reconciled with existing Preflight, Stage 1, and Stage 2.
- **Document and location:**
  `.openspec-kit/standards/review-and-response.md`.
- **Action:** UPDATE.
- **References to update:** Roadmap Develop, Plan Review, and Change Review
  skills.
- **Proof:** Focused comparison with existing human-entry and contained-packet
  rules plus strict delta validation.

### Workflow-local eligibility and retained responsibilities

- **Scope element:** Five workflow-specific delegation boundaries.
- **Audience and lasting need:** Agents need to know what may be external and
  what they still own locally.
- **Document and location:** The existing `osgk-improvement-capture`,
  `osgk-roadmap-develop`, `osgk-change-initiate`, `osgk-plan-review`, and
  `osgk-change-review` skill files.
- **Action:** UPDATE.
- **References to update:** Each skill links the Operations section; review
  consumers also link the review composition where necessary.
- **Proof:** The producer pass confirms each consumer has only its local action
  and link, with no copied shared procedure.

### Owner discovery

- **Scope element:** Plain instruction for choosing the external route.
- **Audience and lasting need:** Owners need to know the practical request and
  return journey without reading internal architecture.
- **Document and location:** `.openspec-kit/docs/getting-started.md`.
- **Action:** UPDATE.
- **References to update:** Link the shared rule and packet template; no new
  guide or documentation-index entry is needed.
- **Proof:** Producer reading confirms the page leads with a request such as
  “Develop roadmap X using an external owner-operated advisory agent,” then
  explains that Codex prepares the handoff and continues from the returned
  packet after local checks.

### Accepted behavior

- **Scope element:** Shared reuse, five workflow contracts, and review
  composition.
- **Audience and lasting need:** Maintainers and future changes need the
  accepted behavior to remain explicit after archive.
- **Document and location:** Existing accepted capabilities through this
  change's delta specs.
- **Action:** UPDATE.
- **References to update:** None beyond the normal OpenSpec archive route.
- **Proof:** Direct delta-to-accepted-spec comparison and strict validation.
