# Plan Review: stabilize release architecture

## Preflight

- **Entry provenance:** `automatic`, from Change Initiate working commit
  `14a23311dbc2194a4158aa91d2db5e9be63da026`.
- **Immutable run base:** `b3b8d78a05792b530e9f211285702a77da043c1e`.
- **Working tree:** `387d9592dac572217a2f41134cf7f00fce39faf3`.
- **Target and mode:** `stabilize-release-architecture`; standalone
  change-driven plan with no active roadmap relationship or roadmap effect.
- **Planning state:** OpenSpec 1.8.0 reports `isPlanningComplete: true`; proposal,
  three full-path delta specs, design, and tasks are complete and strict
  validation passes.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`,
  and delta specs at `specs/release-readiness/spec.md`,
  `specs/toolkit-installation/spec.md`, and
  `specs/toolkit-upgrade/spec.md` under this change.
- **Direct effects:** establish protected plan meaning for an annotated Git
  release selector, exact commit/tree authority, released-versus-development
  documentation, tagged-checkout setup, and later recognized-current upgrade.
  No implementation, roadmap, tag, remote, publication, or deployment effect
  has occurred.
- **Prior plan-review baseline:** none. The archived V1 roadmap and accepted
  installation, upgrade, and release-readiness specifications are primary
  product evidence, not a prior review of this plan.
- **Affected claims and evidence dependencies:** accepted exact source and
  predecessor proof; accepted `0.3.0` package-oriented release-readiness
  requirements; archived first-release boundaries; current tagless canonical
  remote; current clone-and-run guidance; and the owner-confirmed package-free,
  minimal Git-native outcome.
- **Preserved claims:** source and target qualification, clean canonical full
  clone, commit/tree identity, predecessor closure, recognized-current
  classification, already-current behavior, approval, staging, checkpoint,
  privacy, cleanup, and distribution safety.
- **Limitations and uncertainty:** the canonical remote has no tag; a real
  supported tag has not been created or pushed; detached-checkout compatibility
  is planned rather than observed; Git refs are policy-immutable rather than
  physically immutable; staging reported one trailing blank line at the end of
  each delta spec.
- **Overlap:** no unrelated staged, unstaged, deleted, or untracked path was
  present at Preflight.

### Coverage and rigor

- **Coverage:** `new`. The plan has no prior independent review baseline.
- **Scope:** bounded to one release-identity correction and three accepted
  behavior capabilities, with explicit package/service and remote-effect
  exclusions.
- **Risk:** moderate because an incorrect selector or release sequence could
  misidentify unsupported source, while existing exact qualification limits
  the security consequence.
- **Complexity:** low implementation machinery but consequential interaction
  among Git identity, accepted package-era requirements, documentation,
  upgrade proof, review, and acceptance.
- **Uncertainty:** material around package-era contract retirement and when a
  real canonical tag can exist without circular acceptance.
- **Reversibility:** planning artifacts are locally reversible; a pushed
  supported immutable tag would not be.
- **Credible alternatives:** lightweight tag, annotated tag, GitHub Release,
  raw commit, mutable stable branch, and architecture-only guidance. The plan
  rejects all but annotated tag with bounded rationale.
- **Direct provability:** local tag and CLI behavior are directly testable;
  canonical remote discoverability is not provable while remote tag creation
  remains excluded.
- **Rigor:** `Focused challenge`.
- **Stage 1 mode:** isolated read-only review, required for automatic `new`
  Focused Plan Review.

### Isolated profile record

- **Profile:** `stage-1-reviewer`; permissions `read-only`; fresh-context,
  bounded packet.
- **Producer:** Codex `gpt-5.6-sol`, reasoning `low`, recovered unambiguously by
  `codex-current-config.mjs` from current rollout turn context.
- **Harness:** Codex internal subagent.
- **Selected/requested reviewer:** `gpt-5.6-sol`, reasoning `medium`, from the
  authoritative Codex profile mapping.
- **Actual reviewer:** `gpt-5.6-sol`, reasoning `medium`.
- **Override/escalation:** none.
- **Fallback:** none.
- **Dispatch:** one isolated read-only Stage 1 reviewer; no redispatch or
  follow-up.

## Delta archive applicability

OpenSpec 1.8.0 `show --deltas-only` reports four ADDED requirements with eleven
scenarios. Their paths and operation shapes are structurally valid, and they
omit no scenario within a same-title accepted requirement. Semantic archive
applicability fails because additive release-readiness requirements would
preserve package-oriented accepted obligations that conflict with the proposed
package-free released-source architecture. Strict validation does not detect
that contradiction.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Additive deltas preserve conflicting package requirements

- **Source and severity:** isolated Stage 1; high.
- **Claim:** ADDED-only release-readiness deltas preserve accepted requirements
  for a supported `0.3.0` package build, manifest/integrity evidence,
  package-based disposable installation, and package acquisition/build
  Getting Started instructions. Those obligations conflict with the plan's
  package-free clone/tag/`./osgk` architecture and statement that the
  package/tarball acquisition path is retired or unnecessary.
- **Evidence:** accepted `openspec/specs/release-readiness/spec.md`; the four
  ADDED operations reported by OpenSpec 1.8.0; proposal exclusions; design
  non-goals; Automated Evidence 3.
- **Affected surfaces:** release-readiness delta and accepted archive result;
  proposal, design, tasks, documentation plan, evidence plan, and eventual
  accepted-spec synchronization.
- **Stage 2 assessment:** verified. The plan cannot be archive-applicable or
  internally coherent while both package-required and package-free release
  contracts remain normative.
- **Protected meaning:** the owner's confirmed minimum outcome expressly
  requires that no package/registry infrastructure be necessary and excludes
  introducing npm packaging or duplicate source identity. Removing obsolete
  package requirements preserves rather than expands that meaning.
- **Disposition:** `accept`; `plan correction`.
- **Required correction:** Change Update must compare every accepted
  release-readiness requirement and scenario, use complete MODIFIED or REMOVED
  operations for superseded package behavior, preserve still-valid green
  source/readiness and no-publication safeguards, and reconcile proposal,
  design, tasks, documentation, and evidence. It must also remove the three
  trailing blank lines and repeat strict validation and direct archive
  applicability.
- **Authority and route:** the owner-confirmed package-free intent covers this
  exact correction, but Change Update remains blocked until Finding 2's
  release sequence is decided so one coherent correction batch can return to
  Plan Review.

### Review Finding 2: Release proof and tag lifecycle are circular

- **Source and severity:** isolated Stage 1; high.
- **Claim:** The plan excludes real tag creation and push, says the eventual tag
  targets a final accepted/completed checkpoint, yet requires Human Acceptance
  before acceptance to discover and select that tag from a fresh canonical
  clone. A representative local tag proves mechanics but not canonical
  discoverability. Task 1.3 also cannot know a future accepted checkpoint
  during execution.
- **Evidence:** current canonical remote has no tags; proposal primary scenario
  and Human Acceptance 1; design release-operation boundary and migration;
  tasks 1.3, 4.2, and 4.4; archived first-release evidence that tagging and push
  were not authorized.
- **Affected surfaces:** release outcome, all four delta requirements, design,
  tasks, evidence and acceptance, permissions, external effects, rollback, and
  lifecycle sequence.
- **Stage 2 assessment:** verified. The current plan cannot honestly demonstrate
  a supported release selectable from the canonical clone.
- **Response alternatives:** (1) expand the outcome and authorized sequence to
  include a precisely gated real annotated-tag creation and canonical push
  against a stable reviewed source checkpoint, followed by fresh-clone proof
  and Human Acceptance; or (2) narrow this change to architecture/candidate
  guidance and require a separately governed successor release operation,
  which would not deliver the owner's requested primary proof in this change.
- **Recommendation:** choose option 1 because it preserves the requested
  released-source outcome. Change Update must define the non-circular
  checkpoint, review, external-effect approval, fresh-clone proof, acceptance,
  rollback/irreversibility, and completion sequence without treating the tag
  as a security or compatibility primitive.
- **Disposition:** `pending owner decision`; consequential scope and permission
  expansion.
- **Authority and route:** prior confirmation explicitly excluded tag creation,
  push, and publication, so review cannot infer authority. Exact approval of
  option 1 routes one consolidated correction through Change Update and back to
  Plan Review. Option 2 requires exact confirmation of the narrowed outcome and
  its successor boundary.

## Acceptance preview

- **Automated Evidence 1:** structurally useful for stable ref resolution but
  cannot prove canonical discoverability without resolving Finding 2.
- **Automated Evidence 2:** appropriately preserves exact source, target, and
  predecessor safety; detached-checkout behavior remains unobserved.
- **Automated Evidence 3:** blocked by Finding 1's contradictory accepted
  package requirements.
- **Human Acceptance 1:** blocked by Finding 2 because the canonical supported
  tag does not exist under the planned sequence.
- **Human Acceptance 2:** remains a valid proportionality decision after plan
  correction and stable review.
- **Acceptance status:** no item is passed, waived, delegated, or otherwise
  accepted during Plan Review.

## Current result

The initial plan was not stable. Review accepted two blocking findings and
stopped for one exact owner decision on the release-operation boundary.

## Owner decision and Change Update route

- **Decision source:** The owner asked where agent release instructions belong,
  whether release machinery is distributed, and why setup guidance is split;
  after receiving the recommended boundary, the owner replied `approve` on
  2026-08-12.
- **Confirmed protected meaning:** Keep release creation as a project-owned,
  non-distributable maintainer/agent procedure in
  `docs/release-readiness.md`, routed through the existing root `AGENTS.md` and
  docs index; add no skill or CLI; retain the existing distributable Getting
  Started, installation, and upgrade document split with only directly affected
  edits; replace conflicting package-era requirements; use an unpublished
  local candidate tag before review; require stable independent review and
  separate exact owner authority before one non-force canonical tag push; then
  prove discovery from a fresh canonical clone and obtain final acceptance.
- **Preserved meaning:** Exact commit/tree trust, complete source history and
  predecessor closure, source/target safety, recognized-current and
  already-current behavior, approval, privacy, checkpoint, distribution, and
  no package/registry/service architecture remain unchanged.
- **Direct consequences:** The proposal, release-readiness delta, design, tasks,
  documentation plan, evidence/acceptance plan, external-effect boundary,
  rollback, and release lifecycle sequence require correction. Toolkit
  installation and upgrade deltas retain their exact-source meaning.
- **Authority:** Exact planning correction only. It grants no implementation,
  local tag creation, canonical push, publication, acceptance, completion, or
  other external effect. Human Acceptance 1 retains the future exact release-
  operation gate.
- **Route:** Change Update applies one coherent correction batch and returns it
  automatically to Plan Review Preflight. The original isolated reviewer is
  not resumed or redispatched.
- **Implemented findings:** `Review Finding 1`, `Review Finding 2`.
- **Correction status:** applied to existing plan artifacts; pending automatic
  Plan Review recheck, validation, and checkpoint amendment.

### Correction checkpoint note

Concurrent unrelated work changed governance skills, the adaptive protected-
meaning explanation, shared review routing, improvement guidance, and tests
while this correction was in progress. Those paths remain unstaged and outside
this run. The changed planning/review rules were re-read and are compatible
with the inherited complete Stage 2 correction packet, confirmation, and
Update-to-Plan-Review sequence. Because unrelated worktree-state invariants make
amendment of `2475d09` unsafe, Operations requires one linked consolidated
`update:` successor for this correction rather than rewriting the reviewed
predecessor.
