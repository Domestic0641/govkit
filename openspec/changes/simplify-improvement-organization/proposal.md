## Why

Active improvement packets mix dates with identity and place unlike work in one
flat directory, making the active set harder to scan and implying that capture
date is part of a proposal's durable identity. The project needs a simpler
organization that separates feature opportunities from bugs and adds dates only
when a packet becomes historical.

## What Changes

- Organize active packets under exactly two initial classes:
  `improvements/features/<short-description>/` and
  `improvements/bugs/<short-description>/`.
- Remove dates from active packet paths and active proposal metadata; classify
  documentation and usability observations by whether their intended result is
  new/improved capability or correction of faulty behavior.
- Date packets only when an authorized disposition moves them intact to
  `improvements/archive/YYYY-MM-DD-<short-description>/`.
- Migrate the eight current active packets losslessly, update their direct
  links and orientation, and leave existing archived packet identity, dates,
  disposition meaning, and non-link historical content unchanged. Repair only
  archive-held link targets that would otherwise break after the migration.
- Update Improvement Capture, the human guide, proposal template,
  documentation map, dependent roadmap consumers, and risk-justified
  structural tests to use the same organization and naming contract.
- Keep a third `maintenance` class out of scope unless later evidence shows
  that the two-class model cannot express real proposals simply.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: Change active packet classification, paths, date
  semantics, capture disclosures, and archive naming while preserving advisory
  status, intact disposition, privacy, review, and checkpoint controls.
- `governed-review`: Preserve nonblocking improvement routing while removing
  the obsolete assumption that an authorized active packet is dated.
- `roadmap-development`: Preserve minimum-sufficiency disposition behavior
  while routing optional work to an owner-authorized active improvement packet
  under the new organization.

## Impact

- Governance Kit workflow and guidance under `.agents/skills/osgk-*` and
  `.openspec-kit/` that create, locate, adopt, or archive improvement packets.
- Project-owned active packet paths under `improvements/`, their direct links,
  and the improvement orientation file.
- Accepted `improvement-reporting`, `governed-review`, and
  `roadmap-development` behavior plus focused documentation, distribution,
  link, and capture-contract tests.
- No runtime dependency, external API, roadmap, push, publication, or existing
  archive-content change.

## Roadmap relationship

No active roadmap objective applies: the repository contains roadmap reference
and review indexes but no active objective roadmap. This is a legitimate
standalone owner outcome. It has no sequence dependency or roadmap lifecycle
effect, and the related operational-documentation proposal remains advisory
and unadopted.

## Planning confirmation

The owner first requested the two-folder organization, date-at-archive rule,
classification advice, and minimum complexity; after reviewing a real Change
Initiate trial, the owner stated that its Human Acceptance passed and then
directed `initiate simplify-improvement-organization`. That Direction confirms
the complete explanation and the Change Initiate-to-Plan Review sequence.
Planning authority covers only this change's first-plan artifacts, review
record, and local checkpoint. It excludes implementation, packet migration,
change completion, push, publication, and every external effect.
