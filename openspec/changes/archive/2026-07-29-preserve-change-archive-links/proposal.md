## Why

Moving an OpenSpec change under `openspec/changes/archive/` adds one directory
level. Repository-local relative links from change records to paths outside the
change tree can therefore stop resolving even though the archive move succeeds.
The completed `add-change-delivery-actions` archive demonstrates the defect:
four roadmap links now resolve under `openspec/roadmaps/` instead of the
repository's `roadmaps/` directory.

## What Changes

- Require change completion to identify repository-local relative links in the
  change tree before archive, preserve each link's intended target across the
  move, and verify the resulting archived links.
- Continue using the installed upstream OpenSpec Archive workflow for the
  actual move. Add only the governance-specific link inventory, planned
  rewrite, validation, evidence, and recoverable-failure behavior.
- Treat unresolved pre-archive links, ambiguous destinations, and unapproved
  link effects as completion guards rather than guessing at a destination.
- Classify inline and reference-style Markdown link and image destinations.
  Preserve internal change-tree destinations, fragments, and external URLs
  without unnecessary rewriting while checking that repository-local targets
  retain their identity.
- Authorize completion of this change to repair exactly four known historical
  references in the archived `add-change-delivery-actions` proposal and
  research record. The repair changes `../../../roadmaps/...` to
  `../../../../roadmaps/...` and changes no historical prose, decisions,
  labels, or evidence.
- Sequence execution after `improve-feedback-routing-and-records` has completed
  and archived. Requalify its accepted completion, documentation, record, and
  evidence conventions before implementation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: Preserve repository-local relative link targets across
  change archive moves, validate the archived result, report recoverable
  partial failure, and allow only an exactly authorized historical link repair.

## Impact

- **Likely distributable implementation surfaces:**
  `.agents/skills/change-complete/SKILL.md` and the minimum directly related
  link-move guidance under `.openspec-kit/standards/`.
- **Accepted capability surface:** `openspec/specs/change-completion/spec.md`.
- **Upstream boundary:** `.codex/skills/openspec-archive-change/SKILL.md`
  remains generated, source-worktree-only, and unchanged. Upstream Archive
  continues to own the move.
- **Historical completion effect:** Only
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/proposal.md`
  lines 22-23 and `research.md` lines 12-13 are eligible for repair, and only
  during authorized completion of this change.
- **Dependency:** `improve-feedback-routing-and-records` must pass review,
  acceptance, completion, and archive before this change executes because both
  affect completion and shared operational workflow surfaces.
- **Roadmap:** None — change-driven.
- No external API, runtime service, deployment, generated OpenSpec integration,
  broad archive rewrite, link-graph service, or upstream Archive fork is added.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Archive preserves repository-local link targets

- **Check:** Exercise the completed procedure on the smallest faithful
  temporary change fixture containing inline and reference-style links and
  images, repository-local outbound and change-local targets, a fragment, and
  external URLs. Record every destination's classification and every
  repository-local target before and after the archive move.
- **Expected result:** Every repository-local link that resolved before the
  move resolves to the same target afterward; internal links, fragments, and
  external URLs remain valid without unnecessary changes.

#### Automated Evidence 2: Archive link failures remain guarded and recoverable

- **Check:** Exercise an unresolved pre-archive link, an ambiguous target, and
  a simulated post-move validation failure against the completion procedure.
- **Expected result:** Pre-archive defects stop before mutation, ambiguity is
  returned for an exact decision, and a post-move failure preserves and reports
  the precise archived partial state without destructive rollback or a false
  completion claim.

#### Automated Evidence 3: The four historical repairs are exact

- **Check:** Resolve the four current links from the archived delivery
  proposal and research record, then resolve the planned one-level-deeper
  replacements and inspect the completion-owned diff.
- **Expected result:** The four current links fail under
  `openspec/roadmaps/`; the four replacements resolve to the canonical roadmap
  and support brief; no other historical content changes.

#### Automated Evidence 4: Completion composes upstream Archive

- **Check:** Compare the implemented completion workflow with the installed
  upstream Archive instructions, the accepted completion specification, the
  distribution boundary, strict OpenSpec validation, focused Markdown link
  checks, and `git diff --check`.
- **Expected result:** Upstream Archive still owns the move; the wrapper adds
  only link preservation, validation, evidence, and recovery behavior; the
  generated `.codex/skills/` integration and unrelated files remain unchanged.

### Human Acceptance

#### Human Acceptance 1: The archive link plan is understandable and safe

- **Observation or decision:** Review one representative completion preview
  and result showing the archive destination, outbound link targets, required
  rewrites, unchanged link classes, and the four separately authorized
  historical repairs.
- **Expected result:** The owner can tell what will move, which links will
  change, where each link will lead afterward, and what will happen if
  validation fails, without needing to understand path-depth arithmetic.
- **Timing:** After independent review
