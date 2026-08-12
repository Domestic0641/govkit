## Context

See `proposal.md` for motivation. Active proposals currently occupy eight dated
top-level folders under `improvements/`; capture guidance, templates, standards,
skills, and tests encode that convention. Archived packets already use dated
folders and must retain their identity, dates, disposition meaning, and
non-link historical content. Archive-held link targets may be repaired only
when an active packet move would otherwise break navigation.

## Goals / Non-Goals

**Goals:**

- Make the active set immediately scannable by intended result.
- Give active packets stable, date-free identities and assign historical dates
  at disposition.
- Perform one lossless migration with explicit collision and link checks.
- Keep all capture, review, privacy, advisory, and checkpoint protections.

**Non-Goals:**

- Adding a generic taxonomy or configurable class registry.
- Introducing `maintenance`, `documentation`, or `usability` folders.
- Reorganizing existing archive history or rewriting its non-link content.
- Adopting any migrated packet into a roadmap or change.

## Decisions

### Use two active directories as the complete initial taxonomy

`features/` owns ideas for new or improved behavior; `bugs/` owns corrections
to faulty, broken, misleading, or regressed behavior. Documentation and
usability are subjects, not independent outcome classes, so they follow the
same intent test. This is simpler than retaining five metadata types as folder
classes or adding `maintenance` preemptively.

Packet slugs are repository-wide unique across both folders. This keeps the
flat archive identity deterministic without adding class names to historical
paths. Capture and disposition fail closed on a conflicting source or target;
an owner can then choose a distinct slug through the ordinary exact-write
confirmation route.

### Keep classification in metadata but remove active dates

The proposal template replaces `Date` and the five-value `Type` with
`Classification: feature | bug`. The parent directory and metadata reinforce
each other, while the packet slug remains its stable active identity. Likely
owner and status remain unchanged.

### Assign the date at disposition

The adopting or dispositioning workflow moves an intact active packet to the
existing flat archive using the disposition date. It preserves classification
in the packet and records date, authority, disposition, and destination in
`disposition.md`. Existing archives retain their identity, dates, disposition
meaning, and non-link historical content; only link targets broken by the
active migration may be repaired.

### Migrate the current active set explicitly

The implementation uses this reviewed mapping:

- `2026-08-10-cli-assistance` -> `features/cli-assistance`
- `2026-08-10-completion-representation-recovery` ->
  `bugs/completion-representation-recovery`
- `2026-08-10-enhanced-project-exploration` ->
  `features/enhanced-project-exploration`
- `2026-08-10-evaluated-writing-quality` ->
  `features/evaluated-writing-quality`
- `2026-08-10-harness-experiments` -> `features/harness-experiments`
- `2026-08-10-variant-upgrades` -> `features/variant-upgrades`
- `2026-08-12-evidence-led-development` ->
  `features/evidence-led-development`
- `2026-08-12-operational-documentation-architecture` ->
  `features/operational-documentation-architecture`

Before moving, implementation must verify every source, destination, and
inbound link, and stop on collision or ambiguous classification. After moving,
it updates packet metadata and all affected repository-relative links, then
checks that the old active paths have no remaining references.

### Update canonical owners and thin consumers together

The accepted capability, Improvement Capture skill, human guide, proposal
template, documentation map, improvement orientation, roadmap/adoption
consumers, and focused structural tests form one contract surface. Consumers
should reference the canonical classification and archive rule rather than
invent local variants.

## Risks / Trade-offs

- **Ambiguous intent classification** -> State the feature/bug intent test in
  the canonical guide and require the capture confirmation to name the chosen
  class before writing.
- **Feature and bug share a slug** -> Enforce repository-wide active slug
  uniqueness and stop before capture or disposition on any source or archive
  collision.
- **Move loses content or breaks links** -> Inventory sources, destinations,
  file hashes or equivalent lossless evidence, and inbound/outbound links
  before the move; resolve every repository-relative Markdown target after the
  move, including links held in archived packets, and stop on any mismatch.
- **Date provenance becomes unclear** -> Use the disposition date in both the
  archive path and disposition record; do not preserve capture date as active
  identity.
- **Two classes prove insufficient later** -> Capture concrete counterexamples
  and use a separate authorized change; do not add speculative taxonomy now.
- **Tests overfit prose** -> Assert path/classification behavior and canonical
  ownership, not whole messages or exact explanatory wording.

## Migration Plan

1. Inventory all eight active packets, their files, classifications, and links;
   verify destination paths are absent.
2. Update canonical capture, template, guide, map, and disposition contracts,
   then their thin workflow consumers.
3. Move the eight packets according to the reviewed mapping, update metadata
   and links, repair only archive-held targets broken by those moves, and
   verify losslessness and absence of stale live active paths.
4. Update focused structural and documentation tests; run strict OpenSpec,
   link, distribution, full Node, and diff checks.
5. Roll back the complete in-scope change if collision, content mismatch, or
   unresolved link breakage prevents a coherent migration; do not leave a
   mixed active layout.

## Evidence and Acceptance Plan

### Automated Evidence 1: Active packet organization and migration are exact

Run focused structural checks over the active improvement tree and migration
inventory. They must prove that exactly `features/` and `bugs/` contain active
packets, active paths and metadata contain no dates, all eight source packets
arrive at their reviewed destinations with their complete file sets, and the
old active paths are absent.

### Automated Evidence 2: Capture and disposition contracts stay coherent

Run focused Improvement Capture, documentation, roadmap-consumer, distribution,
and link checks. They must prove that capture discloses the selected class and
date-free path, documentation/usability use the intent test, archival adds the
disposition date, existing archive identity, dates, disposition meaning, and
non-link content remain unchanged, and no stale live active-path contract or
broken repository-relative link remains.

### Automated Evidence 3: OpenSpec and repository validation pass

Run compatibility preflight, Delta Show and direct archive-applicability
comparison, strict OpenSpec validation, the full Node suite, applicable
managed-block/distribution checks, and `git diff --check`. Record commands,
observable results, paths, and limitations in `evidence.md` during execution.

### Human Acceptance 1: The active organization is easy to understand and use

After independent Change Review, the owner inspects the migrated active tree
and one representative feature and bug capture explanation. Acceptance passes
when the two classes are understandable without extra taxonomy, active names
are date-free, and the chosen destination is predictable.

### Human Acceptance 2: Archive dating and migration preserve trust

After independent Change Review, the owner inspects one representative archive
preview plus the migration evidence. Acceptance passes when the date clearly
means disposition time, packet history/content and links are preserved, and
existing archives have not been rewritten.
