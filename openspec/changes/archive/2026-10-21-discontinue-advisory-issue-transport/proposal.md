# Proposal

## Why

External advisors can currently return work by publishing it to a GitHub
Issue. Receivers must then read the Issue body and every comment page, recheck
comments before writing, and follow conditional closure rules. That transport
adds owner questions, verification steps and open-Issue upkeep, while manual
return already carries the complete packet. The repository has 30 open Issues
whose titles mark them as advisory returns from earlier work (observed
2026-10-21).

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
- **Owner decision after Plan Review (this session, 2026-10-21):** the owner
  replaced the "leave Issues untouched" decision: "just remove all the issues.
  dont bother rveivewing htem. approve." Asked to choose between closing and
  deleting, the owner answered "delete them." This authorizes permanent
  deletion of the 30 open advisory return Issues without reviewing them, and
  approves Change Execute.
- **Improvement packet scan:** the active packets under
  `improvements/features/` (require-minimal-live-behaviour-checks,
  cross-platform-line-endings, documentation-family-authoring-in-planning,
  windows-paseo-workspaces-and-session-handoffs,
  optimize-harness-context-compaction, add-bounded-cheap-classifier; six
  packets) were checked. None concerns advisory return transport; none is used and none
  changes.

## What Changes

- **BREAKING (procedure):** External Advisory returns work only by manual
  handoff. The ordered Issue-publication steps are removed from
  `.openspec-kit/standards/external-advisory.md`: destination, publication
  preview, direct publication question, binding, publication, read-back and
  `# Governed Advisory Receiver Handoff`.
- External Plan Review and Change Review returns keep the faithful Executive
  Summary followed by the complete packet. Returning both finishes the
  advisor's work.
- The Issue-backed receiving rule is removed: complete body and comment read,
  pre-write recheck and conditional closure. A receiver consumes the complete
  pasted packet. Given only an Issue link, it asks the owner for the packet.
- Operations' "Return an external advisory packet through an Issue" and "Read
  a complete advisory return Issue" sections are removed.
- Skills, Review & Response, Documentation, the packet template and the
  remaining "Issue transport is unchanged" sentences are updated to match.
- Accepted specifications are updated:
  - `governed-work` gains a manual-only requirement. Two requirements are
    replaced under new names without their Issue scenarios. Four are modified
    and seventeen Issue-transport requirements are removed.
  - In `governed-review`, the Executive Summary requirement now forbids
    duplicating the owner briefing in the packet. The publication-based
    presentation requirement is removed, and the "share one finding set"
    requirement is replaced without its publication wording.
- **Irreversible:** the 30 open advisory return Issues are deleted without
  review, at the owner's direction: #69, #70, #72, #74, #75, #76, #77, #78, #79, #80, #81, #82, #83, #84, #85, #86, #87, #88, #89, #90, #91, #92, #95, #96, #97, #98, #99, #100, #101, #102. Any unconsumed advice in them
  is lost.

## Non-goals

- No replacement transport or migration tool. No Issue is reviewed, closed or
  edited; the only Issue effect is deleting the 30 listed open Issues.
- No effect on closed Issues or on Issues opened after 2026-10-21.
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

- `governed-work`: advisory return becomes manual-only. Issue publication,
  receipt and closure requirements are removed. Preservation, credential and
  receiving requirements stop naming Issues.
- `governed-review`: external review presentation and authority rules no
  longer refer to publication.

## Impact

- Kit standards: `external-advisory.md`, `operations-and-handoffs.md`,
  `review-and-response.md`, `improvement-proposals.md`,
  `harness-workspaces.md`, `documentation.md`.
- Kit docs: `.openspec-kit/docs/templates/external-governed-work-packet.md`,
  `.openspec-kit/docs/improvement-proposals.md`.
- Skills: `osgk-improvement-capture`, `osgk-roadmap-develop`,
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`,
  `osgk-change-update`.
- Specs: `openspec/specs/governed-work`, `openspec/specs/governed-review`
  (applied at archive).
- No code or test changes are expected. `tests/external-advisory-publication`
  covers outbound checkpoint transfer only and stays as it is.

## Evidence and Acceptance Plan

- **Automated Evidence 1: No live advisory-return Issue wording remains.**
  Search `.openspec-kit/standards`, `.openspec-kit/docs`,
  `.agents/skills/osgk-*` and `openspec/specs` with
  `grep -rnE "Issue|publication|publish|return surface|receiver handoff|Receiver Handoff|closure|comment"`.
  For specs, check the accepted specs together with this change's delta: every
  hit in a requirement the delta removes, replaces or modifies is resolved by
  the delta. Every other hit is listed in `evidence.md` with its reason, for
  example generic "issue", outbound checkpoint publication, commit
  publication, or "capture never uses Issues".
- **Automated Evidence 2: The listed Issues are deleted.** For each of the
  30 numbers, `gh issue view <n>` reports that the Issue cannot be found, and
  `gh issue list --state open` lists none of them. The result is recorded in
  `evidence.md`.
- **Automated Evidence 3: The plan and kit stay valid.**
  `openspec validate discontinue-advisory-issue-transport --strict`,
  `node --test tests/documentation-target-review.test.mjs` (anchor resolution;
  two Operations anchors are removed), the full `node --test tests/` suite,
  the practice archive and `git diff --check` pass.
- **Automated Evidence 4: A pasted packet is received completely without an
  Issue.** The Change Review session for this change, started by the normal
  Change Execute handoff at the delivery checkpoint, receives a pasted
  External Governed Work Packet written for a current eligible target: a
  Change Review Stage 1 packet for this change at that checkpoint, with at
  least one finding. Complete receipt means the session qualifies its
  workflow, checks the packet's applicability, reaches Stage 2 disposition of
  each finding, and takes no Issue retrieval, comment or closure step. That
  session records its session ID and the observed steps in `evidence.md`.
  This evidence stays pending at handoff until that session observes it.
- **Human Acceptance 1: The pasted-packet journey matches the owner's use.**
  At Change Review the owner reads the Automated Evidence 4 record and
  confirms that pasting a return into a session is the route they want, with
  no remaining Issue step. The agent records the owner's answer and does not
  infer it.
