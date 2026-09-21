## Why

An External Governed Work Packet is meant to be reusable source material, but
the current return contract does not make the response itself a clean Markdown
artifact. Owners and presiding agents can therefore receive useful advisory
work wrapped in conversational text, without a stable packet title or a clear
document boundary, which makes exact preservation needlessly manual and
error-prone.

## What Changes

- Make the returned External Governed Work Packet a self-contained Markdown
  artifact with a descriptive title, complete provenance, and an explicit end
  marker.
- Require the external agent's final response to contain only that artifact,
  while preserving runtime-required transient progress updates outside it.
- Keep the packet free-form where workflow judgment belongs, and retain the
  existing read-only, advisory, no-authority, and proportional-preservation
  boundaries.
- Update the shared template, Operations procedure, user guidance, and the five
  eligible workflow skills so producers and consumers follow one artifact-ready
  return contract.
- Add focused contract coverage for source and installed copies, without
  introducing a packet registry, typed packet schema,
  automated ingestion, filename protocol, or mandatory permanent retention.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: External advisory work returns as one self-contained,
  directly preservable Markdown artifact without changing its advisory status
  or the presiding workflow's authority.

## Impact

The change affects the canonical external-work-packet template, the shared
Operations procedure, getting-started guidance, the five eligible `osgk-*`
consumer skills, accepted requirements, distributable payload copies, and
focused documentation/contract tests. It changes no runtime API,
dependency, publication authority, lifecycle gate, or roadmap state.

This is a standalone owner objective. The active CLI-experiment roadmap uses
external advisory as a supporting method but does not own this bounded
usability correction or depend on it. The owner approved standalone treatment
after disclosure of that relationship, so this plan creates no roadmap
transition, sequencing dependency, or synchronization effect. OpenSpec reports
no other active change, so there is no current change overlap to coordinate.

The owner-supplied inbound External Governed Work Packet is retained at
[`external-advisory.md`](external-advisory.md) as attributed,
checkpoint-bound, noncanonical change support. The plan carries its current
constraints in their normal owners; the retained packet remains advisory and
grants no planning, implementation, review, acceptance, or publication
authority.

## Evidence and Acceptance Plan

- **Automated Evidence 1: Canonical packet contract is coherent.** A focused
  source-contract test will verify the stable packet heading and end marker,
  descriptive-title instruction, final-response-only boundary, permitted
  transient updates, shared Operations ownership, thin eligible-skill
  composition, and retained no-authority/no-storage constraints. It will test
  stable tokens and relationships rather than snapshotting ordinary prose.
- **Automated Evidence 2: Installed and accepted surfaces agree.** Distribution
  and release-bundle checks will verify required source/mirror agreement;
  documentation link checks will verify navigability; strict OpenSpec
  validation will verify the accepted delta; and the full repository suite plus
  `git diff --check` will catch shared-surface regressions and whitespace
  defects.
- **Human Acceptance 1: The returned response is directly preservable.** The
  owner will receive one representative eligible external-agent final response,
  save it verbatim as Markdown, and inspect source and rendered forms. Acceptance
  requires one clear start and end, a useful descriptive title, complete
  provenance, responsibility, substantive result and limitations, no wrapper
  prose or code fence, and no implication that artifact form makes the packet
  canonical or grants authority.

Static checks prove the repository contract, not every external chat host.
The representative acceptance check proves the intended owner workflow once;
it is not a host compatibility matrix or controlled experiment.
