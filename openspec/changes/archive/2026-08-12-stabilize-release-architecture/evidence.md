# Evidence: stabilize release architecture

## Evidence invalidation from owner-directed consolidation

The owner-directed replacement of two focused setup guides with one
`toolkit-setup.md` invalidates the current distributed payload/tree, local
candidate, documentation fresh-reader observation, documentation/link tests,
Automated Evidence 3, and any proof dependent on those paths. Exact-source CLI
behavior and the accepted installation/upgrade behavior contracts remain
preserved. Repeat only the invalidated evidence after stable Plan Review and
corrected delivery.

### Consolidated documentation delivery

- The distributed structure is now concise `getting-started.md` plus one
  detailed `toolkit-setup.md`. The superseded installation and upgrade guides
  are absent, and repository-wide active link inspection finds no stale
  consumer link to them.
- The setup reference covers source qualification, target classification,
  create/install, recognized-current upgrade, `already-current`, approval and
  replay, refusal/recovery, checkpointing, and exact source/predecessor
  evidence. It explicitly defers normative behavior to accepted OpenSpec specs.
- Fresh-reader profile `fresh-reader`, Codex internal subagent, requested and
  actual `gpt-5.6-terra` low, correctly reconstructed the two-document
  architecture. Its material findings—excess detail and a project-only link in
  Getting Started—were applied, along with explicit command and replay wording.
  Limitation: documentation-only review did not independently verify specs or
  implementation.
- Focused documentation/source/setup tests and the complete test suite pass.
  Strict accepted-spec, all-change, and selected-change validation pass, and
  `git diff --check` passes.
- **Replacement candidate after consolidation:** annotated tag object
  `89420df806ef4b7a5325b4ca09c87f92ecfb7267`, subject `OpenSpec Governance Kit
  v0.3.0`, resolves to source commit
  `e91fd322836160efe0289f0bc6161e911a910ea3` and tree
  `69504ec064c46c0c465122b2f594c13056cb9a3a`. The disposable normal full clone
  was clean, detached at this tag, and direct source qualification returned the
  same commit/tree. The canonical tag was absent before local creation.
- No canonical tag, branch, package, GitHub Release, or deployment effect
  occurred. Automated Evidence 1–3 are replaced and stable for the consolidated
  delivery; Automated Evidence 4 and Human Acceptance 1–2 remain pending.

### Originating Change Review return

- **Preflight:** automatic return from corrected Change Execute; `bounded`
  coverage over the consolidated guide, retired paths, active links, fixtures,
  fresh-reader findings, candidate identity, and dependent evidence.
- **Stage 1:** context-integrated verification found no new material issue.
  Getting Started is concise; `toolkit-setup.md` is the sole detailed
  distributable reference; accepted specs remain normative; release readiness
  remains project-owned; superseded active paths and links are absent; focused
  and complete tests and strict validation pass.
- **Stage 2:** Feedback Item 1 is implemented and stable. The revised local
  candidate resolves to the exact corrected source. Canonical publication and
  Human Acceptance remain unperformed and separately gated.

## Human Acceptance 1 and Automated Evidence 4

- **Human Acceptance 1:** On 2026-08-12 the owner replied `approve` to the exact
  preview naming annotated tag `v0.3.0`, tag object
  `89420df806ef4b7a5325b4ca09c87f92ecfb7267`, source commit
  `e91fd322836160efe0289f0bc6161e911a910ea3`, source tree
  `69504ec064c46c0c465122b2f594c13056cb9a3a`, canonical HTTPS remote, exact
  non-force tag-only push, and permanent never-move/delete consequence.
- **Canonical effect:** `git push origin
  refs/tags/v0.3.0:refs/tags/v0.3.0` created exactly the new canonical tag. No
  branch, package, GitHub Release, or deployment effect occurred.
- **Automated Evidence 4:** A new normal full clone from the canonical HTTPS URL
  discovered `v0.3.0`, detached cleanly, reported non-shallow and non-promisor
  history, and resolved the same tag object, commit, and tree. Direct source
  qualification returned the same exact commit/tree. Focused source,
  installation, upgrade, `already-current`, refusal, checkpoint, cleanup, and
  documentation tests passed from that fresh canonical clone.
- **Limitation:** Git policy, not the ref database, supplies immutability. The
  published supported tag must never be moved or deleted. A defect requires a
  separately governed superseding release.
- **Acceptance remaining:** Human Acceptance 2 remains pending for the owner's
  final judgment that the canonical released journey and documented
  two-document setup architecture are satisfactory.

## Human Acceptance 2

- **Owner observation:** On 2026-08-12 the owner supplied a transcript from a
  fresh canonical clone, detached at published `v0.3.0`, with Node 22.22.2 and
  OpenSpec 1.8.0. The clone resolved source commit
  `e91fd322836160efe0289f0bc6161e911a910ea3` and tree
  `69504ec064c46c0c465122b2f594c13056cb9a3a`.
- **Representative journey:** `./osgk` classified an existing clean repository
  as `install`, disclosed the exact 60-path plan and source identity, received
  explicit `approve`, and created verified target checkpoint
  `8e1da06a9202f2ddf337745666bdcfb6c2b1fce6`. The installed payload included
  the consolidated `.openspec-kit/docs/toolkit-setup.md`.
- **Owner decision:** `looks good to me`; Human Acceptance 2 passes.
- **Packaging:** The owner noted that no package was produced. This is expected:
  the accepted Git-native release architecture requires a canonical full clone,
  supported annotated tag, and root `osgk` command, with no package, registry,
  or GitHub Release artifact.
- **Limitation:** This human observation directly covered installation into an
  existing repository. Automated Evidence 4 covers the fresh-clone source,
  upgrade, `already-current`, refusal, checkpoint, cleanup, and documentation
  claims not repeated manually.
- **Acceptance status:** Human Acceptance 1 and 2 pass. The delivery is
  acceptance-ready; Change Complete and archive remain separately gated.

## Release identity and source-checkpoint rule

- **Automated Evidence 1 — release identity and fixed local candidate:** The
  archived V1 roadmap, accepted release-readiness specification, archived
  first-release records, current documentation, and local/canonical refs agree
  on release identity `0.3.0`. V0.1 is only a product-state label. The one
  human-readable annotated selector is therefore `v0.3.0`; no competing local
  or canonical tag existed at execution admission.
- The local candidate targets the first clean `execute:` source commit that
  contains the release behavior, tests, and release-facing documentation.
  Later evidence or review-record-only successors preserve it because they do
  not change the distributed payload, behavior, release documentation, or proof
  assumptions. Any successor that changes one of those surfaces invalidates
  the candidate; the unpublished local tag must then be deleted, recreated at
  the replacement source, and every affected check repeated.
- Commands: `git tag --list`, `git ls-remote --tags origin`, `git rev-parse
  HEAD^{tree}`, and the focused detached-tag test in
  `tests/osgk-bootstrap.test.mjs`.
- **Superseded local candidate:** annotated tag object
  `320e8bd6c9455111bc11ccaf0c0f05a37a0a1618`, subject `OpenSpec Governance
  Kit v0.3.0`, resolves to source commit
  `2e2180e1ac03f5b920102159e34e30f68548b35f` and tree
  `87179c8ce6aed6567a856275531e6b6afd7f6dff`. The source worktree and disposable
  clone were clean; the clone was full (`false` from
  `rev-parse --is-shallow-repository`) and detached at the candidate.
  Change Review Finding 1 invalidated its test-proof assumption, so execution
  deleted only this unpublished local ref before correcting the fixture. It was
  never canonical or supported.

## Automated Evidence 2 — exact-source behavior

- Current `osgk` source qualification already accepts a clean detached
  annotated-tag checkout. No CLI implementation correction was necessary.
- Direct qualification in the disposable candidate clone returned exactly
  commit `2e2180e1ac03f5b920102159e34e30f68548b35f` and tree
  `87179c8ce6aed6567a856275531e6b6afd7f6dff`.
- Focused coverage creates an annotated `v0.3.0`, advances `main`, detaches at
  the tag, proves the candidate commit/tree remain fixed, and verifies that an
  additional tag name does not change qualification. Existing focused coverage
  continues to prove clean installation, recognized-current upgrade,
  exact-source `already-current`, unsupported predecessor refusal, missing
  predecessor refusal, target safety, approval, checkpoint, and cleanup.
- Commands: `node --test tests/osgk-bootstrap.test.mjs
  tests/toolkit-documentation.test.mjs` and `node --test
  tests/toolkit-sync.test.mjs`. Result: pass.

## Automated Evidence 3 — contracts and documentation

- `openspec show stabilize-release-architecture --json --deltas-only` reports
  nine intended operations: release-readiness has two ADDED, three MODIFIED,
  and two REMOVED requirements; toolkit-installation and toolkit-upgrade each
  have one ADDED requirement. Direct comparison retains applicable scenarios
  and explicitly replaces package-era obligations.
- Strict accepted-spec, all-change, and selected-change validation pass under
  OpenSpec 1.8.0. Focused documentation, source, installation, upgrade, and
  distribution tests pass, as does the complete `tests/*.test.mjs` suite.
- The documentation fresh-reader used semantic profile `fresh-reader`, Codex
  internal subagent harness, requested and actual `gpt-5.6-terra` low, with a
  restricted documentation-only packet. It reconstructed the maintainer and
  ordinary-owner routes correctly. Four bounded editorial findings were
  applied: safe absent-ref conditionals, explicit unpublished replacement,
  definition of the Change Execute checkpoint, and visible remote inspection.
  Limitation: the reader did not assess implementation, planning, or unrelated
  repository context.
- Documentation-neighborhood inspection confirms root `AGENTS.md` routes via
  `docs/README.md` to the project-owned release procedure; installed users get
  only selector/consumption guidance. Arbitrary `main` is not described as the
  supported release, release creation is not distributed, and no package,
  registry, GitHub Release, branch-push, or deployment requirement remains.

## Effects and limitations

- Immediately before local creation, `git show-ref --verify --quiet
  refs/tags/v0.3.0` reported no local ref and `git ls-remote --exit-code --tags
  origin refs/tags/v0.3.0` reported no canonical ref. No canonical tag, branch,
  package, GitHub Release, or deployment effect occurred. Execution authority
  covers only the unpublished local candidate.
- The canonical remote was observed through its configured credential-free
  HTTPS identity. Network observation cannot prove a tag was never published
  historically, only that no matching canonical ref was visible at the stated
  check.
- Automated Evidence 4 remains pending until stable Change Review and separate
  exact owner authorization permit the non-force tag-only push. Human
  Acceptance 1 and 2 remain pending under their owning gates.

## Change Review

- **Preflight:** automatic provenance; first delivery with `new` coverage.
  Scope spans all ten delivered paths, exact source/tag effects, evidence, and
  acceptance boundaries. Risk is moderate, cross-surface complexity is
  bounded, the local tag is replaceable, canonical publication is irreversible
  and remains gated, and the claims are directly inspectable.
- **Isolated profile:** `stage-1-reviewer`, read-only, Codex internal subagent.
  Producer `gpt-5.6-sol` low was recovered unambiguously by the current-config
  helper. Requested and actual reviewer: `gpt-5.6-sol` medium. No override,
  fallback, redispatch, or follow-up.
- **Stage 1 result:** Review Finding 1 invalidated the post-candidate focused
  and complete-suite claims because the disposable fixture inherited the real
  `v0.3.0` tag and attempted to recreate it. Strict OpenSpec validation,
  archive applicability, tag object/commit/tree identity, and canonical tag
  absence remained reliable.
- **Stage 2 disposition:** accepted as one bounded implementation-only
  correction with no protected-meaning or roadmap effect. Automated Evidence
  2–3 and Tasks 4.1–4.3 are pending repeat proof until the correction returns.

## Bounded remediation of Review Finding 1

- The detached-candidate test now uses fixture-only tag
  `fixture-candidate-v0.3.0`, so a real inherited release tag cannot collide
  with deterministic setup. The fixture still proves annotated-tag resolution,
  fixed commit/tree identity while `main` advances, detached qualification, and
  tag-name independence.
- Focused source/documentation and Toolkit Sync tests pass. Strict accepted-
  spec, all-change, and selected-change validation pass. The complete
  `node --test tests/*.test.mjs` suite passes, as does `git diff --check`.
- The replacement candidate and its exact object facts are recorded below
  after the corrected source checkpoint is frozen.
- **Replacement candidate:** annotated tag object
  `7b6955011cd3d5cd53431521784db89ff92e904e`, subject `OpenSpec Governance Kit
  v0.3.0`, resolves to corrected source commit
  `ad41367f8d2a18422decaf0439f82d7c95c4a161` and tree
  `f143ea425e26c0fea9fd086ee4ad5d4c64b6d63e`. A disposable full clone was
  clean and detached at this tag; direct source qualification returned the same
  commit/tree. The canonical ref remained absent immediately before and after
  local creation.
- Focused and complete suites were rerun with the real replacement candidate
  present and passed. Review Finding 1 is resolved; no other changed claim or
  evidence dependency was exposed.
- **Bounded Change Review return:** coverage is `bounded` to the fixture tag,
  invalidated test claims, replacement local candidate, and dependent evidence.
  Context-integrated Stage 1 verified the collision-free fixture, exact tag
  resolution, post-tag focused/full-suite pass, clean worktree, and unchanged
  authority boundaries. Stage 2 accepts the resolution with no new finding.
  Automated Evidence 1–3 are stable. Automated Evidence 4 and Human Acceptance
  1–2 remain pending.

## Completion

- **Authority:** The owner invoked `osgk-change-complete for
  stabilize-release-architecture` after Human Acceptance 1 and 2 passed, then
  retried completion after concurrent runtime contention cleared.
- **Archive transaction:** Exact OpenSpec 1.8.0 command `openspec archive
  stabilize-release-architecture --json --yes` succeeded without warnings. It
  added four requirements, modified three, removed two, and renamed none.
- **Synchronized accepted capabilities:** `release-readiness`,
  `toolkit-installation`, and `toolkit-upgrade`. Direct post-archive inspection
  confirms the Git-native source/tag requirements, consolidated setup guidance,
  supported-tag installation, and recognized-current tagged upgrade contracts;
  obsolete package requirements are absent.
- **Archive:** The active change is absent and the complete record exists only
  at `openspec/changes/archive/2026-08-12-stabilize-release-architecture/`.
- **Roadmap and links:** The change is standalone, so no roadmap effect applies.
  Its Markdown inventory required no archived-location rewrite. Active product
  documentation links only the consolidated `toolkit-setup.md` reference.
- **Validation:** Strict accepted-spec and all-item OpenSpec validation pass.
  `git diff --check` passes after removing transaction-added trailing blank
  lines from the three synchronized specs.
- **Limitations:** Published tag `v0.3.0` remains immutable at source commit
  `e91fd322836160efe0289f0bc6161e911a910ea3`. The separately planned
  `streamline-release-readiness` successor is not initiated, executed, or
  otherwise advanced by completion. Unrelated `simplify-improvement-
  organization` archive work remains outside this completion checkpoint.
