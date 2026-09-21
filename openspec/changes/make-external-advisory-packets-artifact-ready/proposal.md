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
- Update the shared template, Operations procedure, and user guidance; inspect
  all five eligible workflow skills and change only consumers with a
  demonstrated local need.
- Use triggered structural checks, direct review, and one representative Human
  Acceptance journey. Do not introduce a packet registry, typed packet schema,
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
Operations procedure, getting-started guidance, any eligible `osgk-*` consumer
that inspection shows must change, accepted requirements, and actual
distributable copies. It changes no runtime API,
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

- **Automated Evidence 1: The OpenSpec change remains structurally valid.** Run
  strict OpenSpec validation, compare the additive delta directly with its
  accepted owner and archive result, and run `git diff --check`.
- **Automated Evidence 2: Existing triggered repository checks pass.** Run only
  current documentation/link, distribution, or release-bundle checks whose
  established trigger is affected by the delivered files. Do not add a
  prose-presence test or require the full repository suite without a named
  invalidated shared assumption.
- **Human Acceptance 1: The returned response is directly preservable.** The
  owner will receive one representative eligible external-agent final response,
  save it verbatim as Markdown, and inspect source and rendered forms. Acceptance
  requires one clear start and end, a useful descriptive title, complete
  provenance, responsibility, substantive result and limitations, no wrapper
  prose or code fence, and no implication that artifact form makes the packet
  canonical or grants authority.

Automated checks prove structure and OpenSpec consistency; they do not prove
that an external model follows human-facing instructions. Change Review must
inspect the delivered Operations, template, and consumer guidance directly for
coherence, ownership, authority boundaries, and duplicated procedure. Human
Acceptance establishes the intended owner workflow once; it is not a host
compatibility matrix or controlled experiment.
