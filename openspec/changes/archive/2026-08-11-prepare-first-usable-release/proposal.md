## Why

The accepted Governance Kit can be installed, upgraded, and used through its
governed lifecycle, but the source tree is not yet a credible ordinary-use
release candidate: minimum-sufficiency and roadmap-fit behavior is incomplete,
product learning has no supported privacy-bounded reporting route, roadmap
review history is unwieldy, and the packaged bootstrap currently fails part of
the supported source suite. This final roadmap item closes those launch gaps as
one coherent `0.3.0` release-hardening outcome without adding post-launch
automation or repeating accepted installation and upgrade proof.

## What Changes

- Establish one canonical minimum-sufficiency doctrine and apply distinct,
  thin checks at roadmap shaping, change-outcome and plan shaping, and Plan
  Review, while requiring Execute to choose the smallest faithful
  implementation within—not instead of—the stable plan.
- Admit durable work against an applicable active roadmap by default while
  preserving an informed, explicit owner decision to proceed as a standalone
  change.
- Make unambiguous roadmap lifecycle synchronization part of the phase that
  causes it: Change Initiate activates the selected item and points to Change
  Execute, while completed Change Execute keeps it Active and points to Change
  Review. Strategic or ambiguous changes still route through Roadmap Develop.
- Preserve the existing proportional two-stage review architecture while
  making complete-pass batching, simpler-alternative challenge, consolidated
  return, and non-promoting capture of useful later opportunities explicit.
- Strengthen the canonical checkpoint instructions so one governed mutation,
  its automatic review, and bounded corrections retain one provisional working
  commit while amendment is safe. Add one decision table, distinguish a
  mentioned hash from an actual dependent commit, permit at most one
  consolidated successor when amendment is genuinely unsafe, and reserve
  `review:` for manual record-only review. Add no helper or executable
  enforcement mechanism.
- Distinguish ordinary operation of accepted project capabilities from work
  that changes governed product behavior, without creating a new phase or
  granting operational authority.
- Add a thin agent-facing `osgk-improvement-capture` skill and one dated
  improvement-proposal route for defects, documentation, usability,
  enhancements, and capabilities. Make it a proportional thinking and
  recommendation process: concise for a small defect, exploratory for a
  complex opportunity, and able to compose read-only OpenSpec Explore when
  deeper investigation is useful. Project packets remain project-owned; a
  sanitized Kit packet may enter `Domestic0641/openspec-governance-kit` only
  through a separately authorized branch and draft PR. Preparation performs no
  telemetry, automatic submission, merge, unapproved source mutation, or scope
  promotion; exact approval may create the dated local packet.
- Replace the complete Future Ideas infrastructure with active proposal folders
  and disposition archives. Migrate every useful legacy idea and support-brief
  passage without loss; default evidence into the proposal, split it only when
  length or structure warrants, and retain optional open-ended briefs and
  sanitized references after adoption so roadmaps and changes can link them.
- Keep the active roadmap-review record focused on current working context and
  move closed episodes into directly indexed durable history.
- Correct the packaged-bootstrap validation defect, reconcile product-facing
  documentation and the distribution inventory, and define a green `0.3.0`
  release-candidate gate tied to one immutable source commit.
- Harden the V0.1 documentation around the first-time owner: remove manual
  workflow counts and stale source-history claims, make the installed README a
  human front door, distinguish primary owner actions from automatic and
  correction transitions, and keep Getting Started focused on the three
  supported owner journeys while moving maintainer packaging to release
  readiness.
- Put one protected-planning confirmation rule in the planning standard and
  reference it thinly from Roadmap Develop, Change Initiate, and Change Update.
  Before any of those skills writes new or corrected protected meaning, the
  agent must summarize the proposed and preserved meaning, affected surfaces
  and consequences, proof impact, and authorized sequence for exact owner
  confirmation. Feedback-derived Plan Review must summarize the corrected plan
  and stop before Execute unless the owner already approved the exact meaning
  and sequence. Clarify agent-owned governance activation,
  objective-to-change-outcome terminology, human-first OpenSpec guidance, and
  direct package download/build plus agent prompts for new, existing, and
  upgrade installation paths.

## Capabilities

### New Capabilities

- `improvement-reporting`: Provide a discoverable proposal-development
  workflow and durable dated packet structure that investigate, deduplicate,
  recommend, classify, sanitize, preserve, disposition, and archive project or
  Governance Kit opportunities, including optional split evidence,
  open-ended support material, roadmap-fit advice, and an authorized Kit
  draft-PR handoff. The internal capability path remains stable while all
  owner-facing terminology uses “improvement proposal.”
- `release-readiness`: Establish the source, specification, distribution,
  documentation, package-identity, installation-canary, and immutable-commit
  checks required for the first usable `0.3.0` release candidate.

### Modified Capabilities

- `roadmap-development`: Apply minimum sufficiency at the objective sequence
  boundary, keep active roadmap-review context usable through directly
  locatable archived episodes, confirm the canonical protected-planning
  summary before strategy writes, and inspect/adopt only relevant active
  improvement packets while preserving their archived support value, and
  support owner-directed proposal-portfolio review and comparison before any
  adoption decision.
- `change-initiation`: Check a change outcome against its roadmap objective/item
  or legitimate standalone owner objective, inspect linked or clearly relevant
  improvement packets and their reusable research/support, return the
  canonical change-framing summary before
  scaffold or artifact writes, minimize the complete plan against that outcome,
  and require an informed explicit bypass when an applicable roadmap is not used.
- `change-execution`: For roadmap-linked delivery, advance only the selected
  item's canonical next-action pointer to Change Review in the same completed
  execution checkpoint without requiring a separate Roadmap Develop action,
  and choose the minimum sufficient implementation that completely satisfies
  the stable plan without re-scoping it.
- `plan-review`: Independently challenge outcome and plan sufficiency,
  including credible simpler alternatives, before declaring a plan stable;
  summarize protected-meaning corrections and stop before Execute without
  exact prior execution-sequence authority.
- `governed-review`: Complete the material review pass before returning one
  consolidated response, route consequential feedback through the canonical
  protected-planning confirmation rule, preserve useful nonblocking
  opportunities without allowing findings to promote themselves into active
  scope, and keep automatic mutation/review/correction records in one safe
  working commit.
- `governed-work`: Distinguish ordinary operation under an accepted
  project-owned contract from BUILD/CHANGE work that must enter Governance Kit
  qualification, without adding an operation phase or authority.
- `distribution-boundary`: Keep the canonical payload inventory and supported
  package-facing surfaces consistent with the verified release candidate.

## Impact

- Governance and standards: the shared change-boundary doctrine, canonical
  protected-planning confirmation rule, roadmap, review, operational-boundary,
  checkpoint decision table, evidence, and documentation guidance.
- Strategy support: the current roadmap's terminology only, without changing
  its objective, item identity, sequence, dependencies, status, or boundaries.
- Workflow surfaces: `osgk-roadmap-develop`, `osgk-change-initiate`,
  `osgk-change-update`, `osgk-change-execute`, `osgk-plan-review`,
  `osgk-change-review`, and the new thin
  `osgk-improvement-capture`, plus only
  the smallest directly affected shared review and managed-agent guidance.
- Product learning and documentation: dated improvement packet templates,
  legacy Future Ideas migration/removal, concise human trigger guidance,
  agent-facing capture and disposition routes, conditional maintenance-
  repository draft-PR handoff, simplified source and installed-user orientation, task-
  focused getting-started and validation guidance, OpenSpec-integration
  corrections, documentation indexes, and roadmap-review history/index paths.
- Release surfaces: `.openspec-kit/distribution.txt`, package metadata and
  pack/bootstrap utilities, compatibility and release-evidence inputs, and
  focused source, distribution, documentation, OpenSpec, and disposable-install
  checks. The existing package version remains `0.3.0`; tagging, push,
  publication, deployment, release automation, and registry work remain out of
  scope except for the separately authorized Kit-proposal branch push and draft
  PR defined above.

## Roadmap Trace

- **Canonical roadmap and item:** Item 11, “Prepare the first usable release,”
  in the [OpenSpec Governance Kit v1 roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** The noncanonical
  [support brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md) and
  [flowchart](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-flowchart.md), plus
  the project-owned [roadmap review record](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-review.md),
  preserve prior rationale and review evidence; the canonical roadmap controls
  if they differ.
- **Objective and intended outcome:** Reach the roadmap's first usable state by
  making the accepted kit safe for ordinary project use, disciplined against
  unnecessary scope, able to preserve evidence-backed product learning without
  self-modification, internally consistent, and ready for one first source
  release.
- **Closed dependencies:** Roadmap items 1–10 are Done. Installation, a real
  governed lifecycle, and recognized-current upgrade are accepted and
  archived. The strict-invalid zero-task `strengthen-project-exploration` plan
  was abandoned under the recorded owner authorization and is absent from the
  active change set.
- **Primary real-use proof:** Build the candidate and deterministically prove
  clean disposable installation, routing structure, ordinary-operation
  classification, invocation of the distributed improvement-capture skill,
  durable project and Kit packet routing, disposition/archive preservation,
  authorized-but-unmerged GitHub handoff fixtures, and immutable
  identity. After independent Change Review, Human Acceptance 1 separately
  owns the owner's real overbroad roadmap/change/plan walkthrough, informed
  standalone decision, and consolidated nonrecursive return.
- **Acceptance obligations:** Automated Evidence 1 through Automated Evidence
  9, Human Acceptance 1 through Human Acceptance 5, and Documentation
  Fresh-Reader Check 1 are defined below; their delivery preparation is traced
  in `tasks.md`.
- **Future boundary and non-goals:** Enhanced exploration, GitHub Issues,
  automatic GitHub submission or merge, telemetry, automatic promotion, generalized migration, review-context
  optimization outside roadmap history, release automation, tagging, release
  push, publication, and deployment remain outside this change. The one
  separately authorized Kit-proposal branch/draft-PR route is not release
  authority. This plan does not pre-implement post-launch learning items.
- **Canonical-layer transition:** The roadmap retains objective, item identity,
  sequence, dependencies, status, inter-item boundaries, and later-item
  relationships. This established change owns detailed requirements, design,
  tasks, documentation, evidence, and acceptance meaning.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Strict OpenSpec baseline

- **Check:** Record OpenSpec 1.8.0, strictly validate every accepted
  specification and supported active change, and prove the obsolete
  `strengthen-project-exploration` target is absent.
- **Expected result:** Every supported target passes and the obsolete target is
  absent.
- **Timing, stable input, and limitations:** Run at delivery completion against
  the evidence checkpoint; this proves only the recorded repository state.

#### Automated Evidence 2: Minimum sufficiency and roadmap admission

- **Check:** Run focused structural and behavioral fixtures over an overbroad
  proposal, one exact roadmap/objective/item selection across potentially
  applicable active roadmaps, legitimate no-roadmap work, informed bypass,
  uninformed-bypass stop, and an Execute choice between a minimal complete
  implementation and one that omits reviewed work.
- **Expected result:** Each lifecycle boundary minimizes only what it owns,
  preserves required closure, and stops before mutation without the required
  decision.
- **Timing, stable input, and limitations:** Run after workflow and doctrine
  edits against versioned fixtures; usability judgment remains Human
  Acceptance 1.

#### Automated Evidence 3: Review behavior

- **Check:** Run focused fixtures for the simpler-alternative challenge,
  nonpromoting later-opportunity disposition, protected-meaning confirmation
  packet across Roadmap Develop, Change Initiate, and Change Update, and
  feedback-derived Plan Review stop/summary, plus regression fixtures for
  complete-pass, consolidated-return, and bounded-follow-up behavior.
  Add structural cases proving one canonical checkpoint decision table, thin
  Change Update, Plan Review, and Change Review references, and no conflicting
  instruction that treats commentary/reference as dependency evidence or
  automatic review as a separate `review:` commit.
- **Expected result:** New behavior works without changing the proportional
  review architecture, accepted batching, or correction-cycle limits; exact
  prior approval is reused only when it already covers the complete summary.
- **Timing, stable input, and limitations:** Run after review edits against
  versioned fixtures; instruction-only structural checks do not certify that
  every agent or harness will comply and do not substitute for independent
  Change Review.

#### Automated Evidence 4: Operational boundary

- **Check:** Run fixtures classifying ordinary accepted API, data,
  notification, and output use; contract-changing work; and operation without
  project-owned authority.
- **Expected result:** Ordinary operation remains project-owned, BUILD/CHANGE
  enters governance, and missing authority stops without adding a phase or
  permission.
- **Timing, stable input, and limitations:** Run after guidance edits against
  representative versioned requests; Human Acceptance 2 covers clarity.

#### Automated Evidence 5: Privacy-bounded improvement lifecycle

- **Check:** Invoke the distributed `osgk-improvement-capture` skill with a
  concise defect and a complex capability opportunity. Inspect proportional
  diagnosis, ideas and recommendation, duplicate/related-packet handling,
  active-roadmap fit, optional read-only Explore composition, inline versus
  split evidence, open-ended support, the dated packet preview/approval
  boundary, type/ownership gate, unresolved stop, sanitization,
  disposition/archive route, roadmap/change linkage, and conditional Kit
  draft-PR handoff.
- **Expected result:** Each proposal contains proportional useful thinking and
  a recommendation without forcing ceremony; duplicates enhance the existing
  proposal when appropriate, roadmap fit produces advice rather than automatic
  promotion, and sensitive and unrelated details are absent. Local writes
  occur only after exact approval; adopted packets are
  archived intact and linked; the Kit handoff requires a separately authorized
  exact branch/draft-PR sequence; and no GitHub Issue, real remote write,
  merge, telemetry, or automatic scope promotion occurs.
- **Timing, stable input, and limitations:** Run after skill, guidance,
  templates, migration, and fixture edits with synthetic versioned inputs; it
  proves local behavior and the external-effect stop, not GitHub availability.

#### Automated Evidence 6: Roadmap-review history preservation

- **Check:** Compare before/after episode inventory, headings, immutable
  checkpoints, normalized moved text, index targets, current baseline, and a
  fixture for a future closed episode using the Roadmap Develop procedure.
- **Expected result:** Closed history remains directly locatable and unchanged
  in meaning, current context remains active, and future closure follows the
  same bounded route.
- **Timing, stable input, and limitations:** Run after migration and procedure
  edits against the recorded pre-move inventory; it does not generalize to
  other lifecycle records.

#### Automated Evidence 7: Source and distribution suite

- **Check:** Run the complete supported source suite and focused documentation,
  link, distribution, generated-integration, and identity checks. Verify that
  current human guidance uses structural workflow inventory, current install
  behavior, owner-first lifecycle orientation, direct package download/build,
  three copyable agent-assisted setup paths including a brand-new project,
  human-first OpenSpec guidance, and no current Future Ideas intake or retired
  change dependency.
- **Expected result:** All supported checks pass with no unexplained failure and
  all payload and identity surfaces agree.
- **Timing, stable input, and limitations:** Run before the source-ready
  checkpoint and repeat invalidated checks after correction.

#### Automated Evidence 8: Immutable package identity

- **Check:** From the clean immutable source-ready checkpoint, run the supported
  pack command and tarball verifier.
- **Expected result:** `@domestic0641/osgk@0.3.0`, source commit/tree,
  compatibility revision, bundle hash, refs, modes, and exact inventory all
  verify.
- **Timing, stable input, and limitations:** The package is bound only to that
  source-ready commit; later evidence or acceptance commits require an
  authorized rebuild/revalidation before any release effect.

#### Automated Evidence 9: Disposable package and deterministic fixtures

- **Check:** Install the verified package in a clean disposable Git project and
  run deterministic bootstrap, routing-structure, operation-classification,
  distributed improvement-capture, proportional recommendation, duplicate and
  roadmap-fit handling, exact-approved local packet creation, inline/optional
  split evidence, open-ended support, disposition/archive linkage, simulated Kit draft-PR
  effects, and cleanup fixtures without making owner decisions or using a real
  remote.
- **Expected result:** Installation and deterministic fixtures pass, local
  effects stay within the approved disposable packet, no Issue/real remote/
  merge/scope-promotion effect occurs, checkpoints are recorded, and only
  proved-owned disposable state is removed.
- **Timing, stable input, and limitations:** Run after Automated Evidence 8
  against its exact package; owner judgment and real workflow usability belong
  only to Human Acceptance 1. Accepted Finance evidence is reused whenever its
  claim and assumptions remain valid, and only invalidated proof is repeated.

### Human Acceptance

#### Human Acceptance 1: Scope discipline in a real governed workflow

- **Observation or decision:** The owner, using separately confirmed authority
  in a disposable project, exercises the representative overbroad outcome
  through Roadmap Develop, Change Initiate, Plan Review, an informed standalone
  bypass decision, and one consolidated return. The owner reviews the canonical
  pre-write summary when each planning mutation first establishes or changes
  protected meaning; intermediate checkpoints, limitations, and cleanup
  ownership are recorded.
- **Expected result:** The distinct decisions are understandable, preserve
  required closure, honor the owner's bypass choice, and create no recursive or
  unauthorized scope.
- **Timing:** After independent Change Review and before acceptance, against the
  exact reviewed delivery and package identity. Safe alternatives are to use a
  scripted walkthrough without approval effects, decline the bypass, retain
  the disposable project for diagnosis, or reject acceptance.

#### Human Acceptance 2: Ordinary use clarity

- **Observation or decision:** The owner reads and exercises representative
  OPERATE and BUILD/CHANGE cases under separately confirmed project authority.
- **Expected result:** It is clear what may proceed under the project contract,
  what requires governance, and that the classification grants no authority.
- **Timing:** After independent Change Review and before acceptance against the
  reviewed documentation. The safe alternative is to stop and request a
  narrower clarification or reject acceptance.

#### Human Acceptance 3: Useful improvement packet and disposition

- **Observation or decision:** The owner uses the reviewed skill first for a
  small defect and then for a more exploratory capability opportunity. The
  owner assesses the proportional diagnosis, brainstorming, recommendation,
  related-proposal and roadmap-fit handling, chooses inline or split evidence,
  approves a local project packet with an optional open-ended support brief,
  reviews its disposition/archive linkage, and—under a
  separate exact authorization for the destination and effects—submits one
  sanitized Kit packet through the reviewed branch/commit/push/draft-PR route.
- **Expected result:** One flexible template produces a useful concise or deep
  proposal without duplicate intake, automatic lifecycle promotion, or
  unnecessary ceremony. It is correctly typed and owned, free of private or
  unnecessary detail, remains available as linked support after
  adoption, and produces one unmerged draft PR while clearly distinguishing
  local approval, branch/push/draft-PR authority, merge authority, and lifecycle
  authority.
- **Timing:** After independent Change Review and before acceptance against the
  reviewed skill, guidance, templates, and fixture output. The safe alternative
  is to redact further, omit unshareable evidence, retain/defer the packet
  locally, or decline the external write and withhold acceptance of this claim.

#### Human Acceptance 4: Roadmap-history usability

- **Observation or decision:** The owner locates the current review baseline
  and a closed episode through the active record and index without Git-history
  reconstruction.
- **Expected result:** Current context is concise, archived meaning is intact,
  and the future close/archive procedure is discoverable.
- **Timing:** After independent Change Review and before acceptance against the
  reviewed delivery checkpoint. The safe alternative is to reject acceptance
  and retain the existing record layout until navigation is corrected.

#### Human Acceptance 5: Release identity and commands

- **Observation or decision:** The owner follows the reviewed release-readiness
  and Getting Started instructions from both an existing package and a clean
  maintainer checkout, then reviews the new-project, existing-project, and
  upgrade agent prompts and evidence summary.
- **Expected result:** Acquisition/build/verification commands and prompts are
  usable, the source-ready package identity is
  unambiguous, V0.1 is not represented as package `0.1.0`, and no tag,
  publication, push, or deployment is implied.
- **Timing:** After independent Change Review and before acceptance against the
  exact reviewed delivery identity. The safe alternative is to stop before any
  release effect and require corrected documentation or a rebuilt package.

### Documentation Fresh-Reader Check

#### Documentation Fresh-Reader Check 1: New and materially rewritten guidance

- **Check:** Give restricted packets covering minimum sufficiency and routing,
  review and operation boundaries, the improvement-capture skill plus its
  guidance/templates, archive adoption, Future Ideas retirement, and GitHub
  draft-PR stop/handoff; the canonical protected-planning summary and its three
  thin skill references; the checkpoint decision table and representative
  safe-amend, unsafe-successor, and manual-review interpretations; agent-owned
  activation and OPERATE exit; human-first
  OpenSpec/setup guidance; roadmap-history navigation; and release readiness
  to a reviewer using the `fresh-reader` semantic profile.
  Include representative compatible and incompatible requests for every
  routing procedure.
- **Expected result:** The intended installed owner, source maintainer, or agent
  can identify purpose, authority, route, stop, next action, and non-goals from
  the supplied passage and links; advisory comments and their dispositions are
  recorded separately from lifecycle review and Human Acceptance.
- **Timing, stable input, and limitations:** Run during execution after the
  relevant documentation is materially complete and before Change Review,
  against the exact reviewed passages. It is editorial evidence, not approval
  or an implementation finding.
