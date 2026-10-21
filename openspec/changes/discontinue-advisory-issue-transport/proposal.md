# Proposal

## Why

External advisors can currently return work by publishing it to a GitHub
Issue. Receivers must then read the Issue body and every comment page, recheck
comments before writing, and follow conditional closure rules. That transport
adds owner questions, verification steps and open-Issue upkeep, while manual
return already carries the complete packet. The repository has 30 open return
Issues from that route (observed at `25154c6b`), all from earlier work.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/direct-integration-and-clean-branches/roadmap.md`,
  item 4, `discontinue-advisory-issue-transport` (Proposed), read at the
  default-branch checkpoint `25154c6bb07e9898d3e128a3fb0a20e59fa5d1d6`.
- **Item outcome:** external advisors return work only by manual handoff; Issue
  return, complete-Issue read, closure requirements, procedures and receiving
  rules are removed.
- **Primary real use scenario:** an external review returns as a pasted packet
  and is received completely with no Issue.
- **Dependency:** item 1 (advisory pull-request intake removal) is Done.
- **Item boundaries:** check for open return Issues before discontinuing; no
  change to advisory packet content rules.
- **Owner confirmation:** in Pi session `01a15fa5-6f8c-7197-bc31-2ca76217277f`
  the owner asked to plan this item and answered "yes" to the plan-only scope
  and to leaving existing Issues untouched as legacy records. Implementation,
  Issue changes, acceptance, archival and integration were excluded from that
  approval. The confirmed sequence is: qualify an isolated change workspace,
  write and validate the plan, checkpoint it, then continue into Plan Review.
- **Improvement packet scan:** the active packets under
  `improvements/features/` (require-minimal-live-behaviour-checks,
  cross-platform-line-endings, documentation-family-authoring-in-planning,
  windows-paseo-workspaces-and-session-handoffs,
  optimize-harness-context-compaction, add-bounded-cheap-classifier; six
  packets) were checked. None concerns advisory return transport; none is used and none
  changes.

## What Changes

- **BREAKING (procedure):** External Advisory returns work only by manual
  handoff. The ordered Issue-publication steps (destination, preview for
  publication, direct publication question, binding, publication, read-back
  and `# Governed Advisory Receiver Handoff`) are removed from
  `.openspec-kit/standards/external-advisory.md`.
- External Plan Review and Change Review returns keep the faithful Executive
  Summary followed by the complete packet; returning both finishes the
  advisor's work.
- The Issue-backed receiving rule (complete body and comment read, pre-write
  recheck, conditional closure) is removed. A receiver consumes the complete
  pasted packet; given only an Issue link it asks the owner for the packet.
- Operations' "Return an external advisory packet through an Issue" and "Read
  a complete advisory return Issue" sections are removed.
- Skills, Review & Response, the packet template and the remaining
  "Issue transport is unchanged" sentences are updated to match.
- Accepted specifications in `governed-work` and `governed-review` are
  updated. `governed-work` gains a manual-only requirement, two requirements
  are replaced under new names without their Issue scenarios, three are
  modified and sixteen Issue-transport requirements are removed.
  `governed-review` replaces its publication-based presentation requirement.
- The 30 open legacy return Issues are left unchanged. Before the procedures
  are removed, execution confirms that no active change, roadmap or improvement
  still depends on unconsumed advice in them.

## Non-goals

- No replacement transport, migration tool, Issue closure or Issue edit.
- No change to packet content rules, the outbound handoff envelope (including
  its Passio Mobile start/end delimiters) or outbound exact-checkpoint
  publication.
- No rewrite of archived changes, archived roadmaps or review-history records
  that mention Issues.
- No change to the Improvement Capture rule that capture never uses Issues.
- No Windows host work.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: advisory return becomes manual-only; Issue publication,
  receipt and closure requirements are removed; preservation and receiving
  requirements stop naming Issues.
- `governed-review`: the external review presentation rule no longer refers to
  publication.

## Impact

- Kit standards: `external-advisory.md`, `operations-and-handoffs.md`,
  `review-and-response.md`, `improvement-proposals.md`,
  `harness-workspaces.md`.
- Kit docs: `docs/templates/external-governed-work-packet.md`,
  `docs/improvement-proposals.md`.
- Skills: `osgk-improvement-capture`, `osgk-roadmap-develop`,
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`.
- Specs: `openspec/specs/governed-work`, `openspec/specs/governed-review`
  (applied at archive).
- No code or test changes are expected. `tests/external-advisory-publication`
  covers outbound checkpoint transfer only and stays as it is.
