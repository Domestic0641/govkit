## Context

See [proposal.md](proposal.md) for motivation. Today the outbound assignment
has an exact response envelope, but the inbound result template only describes
packet sections. The five eligible workflows share the Operations procedure
and the same template, while repository tests protect installed copies. The
retained [external advisory](external-advisory.md)
contains the source analysis and remains noncanonical.

The confirmed outcome is that an owner can save the external agent's final
response verbatim as a useful Markdown source artifact. The outcome does not
change who decides admissibility, preservation, planning, review, acceptance,
or publication.

## Goals / Non-Goals

**Goals:**

- Define one human-readable final-response boundary for every eligible
  External Governed Work Packet.
- Preserve all information needed to attribute, qualify, consume, and, when
  separately selected, retain the packet.
- Keep shared semantics in Operations and the template, with thin
  workflow-specific consumers.
- Provide proportionate automated contract evidence plus a representative
  human check of the actual saving workflow.

**Non-Goals:**

- No packet registry, universal storage location, filename protocol, parser,
  importer, export service, metadata sidecar, or semantic-fidelity score.
- No mandatory packet retention and no change to the existing proportional
  preservation decision.
- No typed replacement for the free-form workflow result and no transcript or
  hidden-reasoning capture.
- No expansion beyond the five eligible workflows, no new external-agent
  authority, and no automatic publication or other remote effect.
- No roadmap change and no implementation during initiation.

## Decisions

### 1. Treat the final response as the artifact boundary

The external agent returns one unfenced Markdown document as its final
response. It starts with `# External Governed Work Packet` and ends with
`— End of External Governed Work Packet —`. A descriptive `##` result title near
the start makes a saved packet distinguishable without changing the stable
packet class.

This reuses the outbound handoff's clear boundary and lets the owner
save the response without stripping prose or a code fence. A required filename
was rejected because the external agent cannot decide the consuming workflow's
local support location or retention outcome.

### 2. Keep the packet's semantic shape small and free-form

The existing provenance, procedure basis, responsibility, evidence and
decisions, and workflow-result sections remain. The template will clarify
which text is the artifact and require the title/end marker; it will not add a
large field inventory. Workflow-specific analysis stays under the free-form
result shaped by the named skill.

JSON/YAML, a typed Markdown schema, and a generated manifest were rejected:
they would optimize machine ingestion that is neither required nor authorized,
while making advisory judgments less readable.

### 3. Put the normative rule in Operations and accepted behavior

Operations owns the cross-workflow response boundary. The template provides
the copy-ready structure. Each of Improvement Capture, Roadmap Develop, Change
Initiate, Plan Review, and Change Review keeps only the local instruction to
return or consume the shared artifact and its own remaining duties. The
getting-started guide explains the owner-visible result.

Changing only the template would leave the normative
behavior implicit. Duplicating the full rule in all five skills was rejected
because it would create six competing owners.

### 4. Preserve response transport and lifecycle distinctions

Higher-priority runtime-required progress updates may appear before the final
response, but they are not part of the packet. The final response contains no
introductory or trailing prose, footer, extraction instruction, or Markdown
fence. Artifact readiness does not make a packet canonical or retained; the
presiding workflow still validates it and records the existing proportional
source-preservation result.

This distinction prevents a usability correction from silently changing
authority, lifecycle, or archival policy.

### 5. Use focused contract checks and one real-use acceptance check

The existing source-oriented test style is sufficient for stable
machine-consumed delimiters and distribution relationships. Extend the nearest
focused tests to assert the shared owner, canonical heading/end marker,
descriptive-title instruction, final-response-only rule, and retained
no-authority/no-storage constraints across source and generated/distributed
surfaces. Avoid broad exact prose snapshots. The proposal owns the complete
Evidence and Acceptance Plan.

Human Acceptance begins where the owner actually starts: receive a
representative eligible external-agent final response, save it without editing,
and confirm the file is a coherent Markdown packet with clear provenance,
responsibility, substantive result, limits, and end boundary. This is a cheap
one-time workflow check, not durable experiment machinery.

## Documentation Plan

- **Audience and purpose:** Owners need to know that the final returned packet
  can be saved verbatim; external agents need an exact producer contract;
  presiding agents need the unchanged qualification and retention boundary.
- **Canonical owners:** Operations owns normative cross-workflow behavior;
  `.openspec-kit/docs/templates/external-governed-work-packet.md` owns the
  reusable document shape; `.openspec-kit/docs/getting-started.md` owns the
  short owner workflow; the five `osgk-*` skills own only their local actions.
- **Related set:** Update those source files, their distributable mirrors where
  required by `.openspec-kit/distribution.txt`, the accepted `governed-work`
  specification through this delta, and existing navigation only if the
  current links stop being sufficient.
- **Rewrite and verification:** Rewrite materially revised passages for their
  actual readers while preserving exact identifiers and delimiters. Check
  local links, source/mirror agreement, template readability, and that no
  historical archive record was rewritten.
- **Non-documentation:** No separate packet-storage guide or new navigation
  hierarchy is justified for this bounded change.

## Dependencies and Sequencing

The shared Operations rule and accepted delta establish semantics first. The
template and eligible skills then compose that rule; user guidance describes
the resulting workflow. Focused tests follow the final source locations, after
which generation/distribution checks and the broader suite can run. Delivery
prepares the candidate evidence and prompt; Change Review presents Human
Acceptance to the owner.

No external dependency, migration, remote publication, or roadmap transition
is required. The current OpenSpec 1.8.0 schema and repository test tooling are
sufficient.

## Risks / Trade-offs

- **Some chat clients may visually decorate or copy responses differently** →
  Define the contract at the Markdown content boundary and verify one supported
  real workflow through Human Acceptance; reopen transport only on concrete
  incompatibility.
- **Exact delimiter tests can become brittle** → Assert only the stable
  machine-consumed heading and end marker plus semantic source anchors, not
  whole-document prose.
- **A descriptive title could be confused with a filename** → Keep it as
  document content and explicitly avoid a filename protocol.
- **Thin skill edits may drift from the shared owner** → Test that they
  reference the canonical procedure/template and do not duplicate its full
  contract.
- **Artifact-ready may be mistaken for automatically retained** → Preserve
  the existing qualification and proportional preservation language in both
  Operations and the accepted requirement.

## Migration Plan

This is a forward-only documentation and workflow-contract update. Existing
historical packets remain valid and unchanged. New packets use the
artifact-ready boundary after the updated kit is installed. Rollback is the
ordinary reversal of the source and generated/distributed documentation
changes; no stored data or runtime migration is involved.
