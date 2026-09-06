## Why

Owners sometimes have access to an external advisory agent with substantially
more reasoning capacity than the presiding governed-agent session. OSGK needs
a governed way to reuse that agent's eligible cognitive work without making the
owner repeat decisions or making the presiding governed agent reconstruct unchanged reasoning.

## What Changes

- Support two equal manual entry routes for exactly Improvement Capture,
  Roadmap Develop, Change Initiate, Plan Review Stage 1, and Change Review Stage
  1: governed-agent-first and external-agent-first.
- Keep Operations as the shared procedure owner and each `osgk-*` skill as the
  semantic workflow owner. Add only a small discovery route to the managed
  root `AGENTS.md` block.
- Make a governed-agent-first response entirely transferable to the external
  agent. Give it a prescribed external-handoff heading, authority statement,
  and end marker, with no surrounding owner commentary or ordinary Governance
  footer.
- Let an external agent begin from a new idea with no pre-existing target
  artifact, record the repository checkpoint it used for context, follow the
  named skill, self-check its return, and produce the same External Governed
  Work Packet.
- Add a small procedure-basis section to the Markdown packet and admit either
  route through observable completeness, applicability, evidence, limitations,
  authority, and current/local gap checks.
- Treat the outbound prompt as transport, not governed state. Remove the
  handoff file, transport commit, special publication, locking, and cleanup
  design and its transport-only tests and acceptance steps.
- Preserve the existing five thin skills, review composition, owner-decision
  handling, affected-part reopening, and non-repetition behavior. Add faithful
  incorporation and a proportional choice to retain the returned packet as a
  noncanonical source reference when substantial useful reasoning would
  otherwise be lost.
- Exclude invocation automation, APIs, provider or model routing, registries,
  typed schemas, copied skills, CLI commands, orchestration, transcripts,
  evaluation infrastructure, and broad test changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Define both manual entry routes, discovery, return
  self-check, packet admissibility, incorporation fidelity, conditional source
  preservation, and transport/state separation.
- `improvement-reporting`: Accept externally developed Improvement Capture
  work, including a new candidate opportunity, while retaining local capture
  ownership.
- `roadmap-development`: Accept externally developed or reviewed strategy,
  including a new candidate objective, while retaining local roadmap authority.
- `change-initiation`: Accept externally developed planning for a new idea
  while retaining local route qualification and planning admission.
- `governed-review`: Explain plainly that review has two ways to begin and
  three possible sources of Stage 1 analysis, without changing presiding Stage
  2 ownership.
- `plan-review`: Define eligible external Plan Review Stage 1 work and retained
  local responsibilities.
- `change-review`: Define eligible external Change Review Stage 1 work and
  retained local responsibilities.

## Impact

The change affects Governance's final-response presentation rule, the shared
Operations and Review standards, the managed `AGENTS.md` block, five OSGK
skills, the existing Markdown packet template,
Getting Started, focused source checks, and the seven accepted behavior
capabilities above. It adds no runtime dependency, executable interface,
special publication subsystem, automatic external effect, or roadmap effect.
Ordinary repository checkpoint and owner-controlled publication rules still
apply when the actual reviewed state must become externally inspectable.

## Evidence and Acceptance Plan

### Automated Evidence 1: Shared ownership and both entry routes are coherent

Inspect the changed standards, managed `AGENTS.md` source, five skills, packet,
guide, and delta specs. Confirm one complete procedure in Operations; thin
discovery and consumer references; exactly five eligible workflows; governed-agent-first
whole-response purity; external-first discovery and new-idea handling; packet
procedure basis and self-check; observable admissibility; and no prompt-
transport Git machinery or second source of truth.

### Automated Evidence 2: Planning and focused repository checks pass

Run exact-version OpenSpec admission, direct delta applicability comparison,
strict validation, focused link, discovery, packet, review-selection,
distribution, and ownership checks, plus `git diff --check`. Remove assertions
that protect only the retired handoff-file, transport-commit, publication,
locking, or cleanup behavior. Do not add a behavioral evaluator or run broader
tests without a concrete dependency.

### Automated Evidence 3: Producer self-correction preserves simplicity

Perform one integrated ownership, non-redundancy, plain-writing, and simplicity
pass across every new or materially revised instruction. Confirm that every
remaining mechanism is required for manual governed-agent-first or external-first reuse
today. Remove anything that persists, versions, routes, locks, or cleans up the
outbound prompt. Record corrections and the conditional Fresh Reader decision;
do not add scoring, banned-word checks, generic lint, or another review system.

### Human Acceptance 1: Both manual entry routes reuse external work

After implementation review is stable, perform two short observations within
one acceptance item.

For governed-agent-first, the owner asks the presiding governed agent for an eligible external advisory
handoff. The presiding governed agent's complete response is the handoff, with no text before or after
it. The external agent follows repository instructions and returns a valid
packet. The presiding governed agent accepts the applicable work after current/local checks without
repeating unaffected reasoning.

For external-agent-first, the owner starts directly with an external agent.
It discovers the route through root `AGENTS.md`, reads Operations and the
actual skill, records the checkpoint and procedure basis, performs its return
self-check, and returns a valid packet without a prior governed-agent-created session or
pre-existing target artifact. The presiding governed agent applies the same admissibility,
current/local, authority, routing, and remaining-work checks.

Acceptance observes direct transfer, reliable discovery, correct workflow
output, packet completeness, careful owner-decision reuse, local-gap-only
inspection, no improper authority claim, no unnecessary repeated reasoning,
and a materially easier manual journey. For substantial work, it also observes
that important conclusions and reasoning remain recoverable after durable
incorporation and that the complete returned packet is retained as a linked,
noncanonical source when a concise owning artifact cannot preserve that useful
thinking. For one simple result whose useful content is fully incorporated, it
observes that no redundant permanent packet is created. It requires no prompt commit,
publication trace, transcript analysis, experiment harness, scoring mechanism,
or behavioral evaluator. Human Acceptance remains explicit.
