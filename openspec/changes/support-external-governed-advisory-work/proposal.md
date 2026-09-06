## Why

Owners sometimes have access to an external advisory agent with substantially
more reasoning capacity than the repository-operating Codex session. OSGK has
no governed way to hand eligible read-only work to that agent and reuse the
returned result, so owners either improvise an authority-ambiguous handoff or
pay for Codex to reconstruct the same investigation, planning, or review.

## What Changes

- Add one optional owner-selected external advisory route for eligible
  read-only cognitive work in Improvement Capture, Roadmap Develop, Change
  Initiate, Plan Review Stage 1, and Change Review Stage 1.
- Give the route one canonical shared owner for the exact-checkpoint handoff,
  read-only and no-authority boundary, returned work packet, local gap checks,
  preserved owner decisions, and the rule against repeating unaffected
  cognitive work.
- Let Codex publish the exact governed checkpoint before the handoff when the
  owner approves that push separately or preauthorizes the exact
  commit-to-handoff sequence; verify external visibility before returning the
  handoff.
- Deliver the outbound prompt through one temporary project-root
  `EXTERNAL_AGENT_HANDOFF.md` that works across all five workflows, refuses
  overlap with another active handoff, and is removed after the returned work
  is preserved in its normal owning location.
- Add one simple Markdown packet template with a fixed provenance and
  responsibility envelope and a free-form workflow result.
- Amend the canonical review-mode rule narrowly so an applicable returned
  external packet can supply eligible Stage 1 work without forcing Codex to
  repeat it; keep Preflight, current qualification, local-only evidence,
  Stage 2, records, acceptance, and governed effects with the presiding
  workflow.
- Add only workflow-local delegation boundaries and links in the five affected
  skills, plus one short owner-facing example in the existing Getting Started
  guide.
- Exclude invocation automation, APIs, provider or model routing, registries,
  typed schemas, copied skills, CLI commands, branch or push automation,
  telemetry, transcripts, evaluation infrastructure, and broad test changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Define the shared manual external-advisory handoff and
  returned-work consumption contract.
- `improvement-reporting`: Allow eligible Improvement Capture investigation
  and proposal development to arrive through the shared route while retaining
  local capture ownership.
- `roadmap-development`: Allow eligible strategic development and roadmap
  review substance to arrive through the shared route while retaining local
  roadmap authority, writes, review disposition, and routing.
- `change-initiation`: Allow eligible planning substance to arrive through the
  shared route while retaining local planning admission, writes, validation,
  checkpointing, and lifecycle handoff.
- `governed-review`: Reconcile the contained Stage 1 architecture with an
  owner-operated external reviewer and preserve presiding Stage 2 ownership.
- `plan-review`: Define the Plan Review work that an external Stage 1 packet
  may supply and the responsibilities that remain local.
- `change-review`: Define the delivery-review work that an external Stage 1
  packet may supply and the responsibilities that remain local.

## Impact

The change affects the shared operations/handoff and review standards, five
OSGK skills, one installed Markdown template, the existing Getting Started
guide, and the accepted behavior specifications named above. It adds no
runtime dependency, executable interface, automatic external effect, or
roadmap lifecycle effect. It adds one owner-controlled publication effect
through existing Git and remote-safety rules. The active deterministic Governance automation
roadmap remains unchanged: its typed `plan-review.preflight` contract and CLI
experiments are related future work, not prerequisites or scope for this
manual protocol.

## Evidence and Acceptance Plan

### Automated Evidence 1: Changed contracts have one canonical shared owner

Inspect the changed standards, five skills, template, guide, and delta specs.
Confirm that `operations-and-handoffs.md` contains the complete reusable
external-advisory procedure; the review standard contains only its review-mode
composition; and consumer skills and owner guidance contain only their local
action and a useful link. Confirm no new guide, generic schema, registry, CLI,
or copied skill exists.

### Automated Evidence 2: Planning and repository checks pass

Run exact-version OpenSpec admission, strict validation, focused link and
distribution-boundary checks, repository tests only where a changed source or
ownership contract makes them applicable, and `git diff --check`. Expected:
the change remains Apply-ready, all links resolve, distributed kit files stay
inside the existing payload boundary, and the project-root handoff remains a
temporary workflow record rather than kit payload or durable guidance.
Focused checks also confirm that publication requires exact authority and that
the handoff follows successful external-visibility verification.

### Automated Evidence 3: Producer self-correction is recorded

Before any changed instruction or owner-facing text is presented as ready,
inspect every changed durable surface for canonical ownership,
non-redundancy, and plain owner-readable writing. Record the surfaces checked,
duplication or clarity defects found, corrections made, confirmation that each
reusable rule has one owner, and the conditional Fresh Reader decision. This
is a focused producer proof, not a score, banned-word test, generic linter, or
second writing-review framework.

### Human Acceptance 1: One owner-operated handoff works without repeated reasoning

After implementation review is stable, the owner uses Roadmap Develop Review
as the representative eligible workflow under its own qualified review-only
authority. Codex prepares the brief handoff; the owner runs it with an
external agent against the named checkpoint; the agent reads the actual
Roadmap Develop skill and its required repository sources, inspects the
current repository, relevant improvements, changes, and roadmap, reviews the
proposed strategy with the owner, and returns the External Governed Work
Packet. The owner then gives that packet back to Codex with a direction to
continue. Roadmap Develop Preflight verifies the packet, records its source
truthfully, performs only necessary local-gap inspection, does not redispatch
or repeat the semantic review, and carries the result through presiding Stage
2. Any review-record effect, overlap, and checkpoint must pass that workflow's
existing authority and safety gates.

When the checkpoint is not yet externally visible, observe one of the two
approved routes: Codex requests permission for the exact push, or reuses an
owner-preauthorized commit, push, verify, and handoff sequence. In either
case, Codex qualifies the remote and ref, pushes only the governed checkpoint,
verifies that exact commit is externally inspectable, and then provides the
handoff. The external agent receives no mutation or publication authority.
The handoff is supplied as a link to the committed project-root
`EXTERNAL_AGENT_HANDOFF.md`, avoiding dependence on chat-copy behavior. The
review target stays immutable; a separate child transport checkpoint contains
only the handoff. Only a freshly qualified non-overwriting push may publish it,
and Codex verifies both exact commits externally before providing the link.
After the packet returns, Codex preserves it in the workflow's existing record
location and removes the temporary file through that record's next authorized
checkpoint. Cancellation or failure stops the route; an exact owner-authorized
cleanup checkpoint may remove only the stale file so it cannot block future
handoffs indefinitely.

Acceptance observes whether the handoff stayed brief, the external agent could
follow the canonical skill, the packet was sufficient, Codex checked material
local or environmental gaps, contradictions and unchanged owner decisions were
handled correctly, material cognitive work was not unnecessarily repeated,
Preflight and Stage 2 retained their proper responsibilities without internal
redispatch, the external source was recorded truthfully, the governed workflow
remained correct, the instructions were understandable, shared rules were not
duplicated, and the route was materially easier or less costly than the current
improvised workflow. The owner then makes the formal Human Acceptance decision;
execution-time preparation is not represented as the observed result.
