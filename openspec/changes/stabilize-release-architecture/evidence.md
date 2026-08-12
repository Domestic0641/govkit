# Evidence: stabilize release architecture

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

## Automated Evidence 2 — exact-source behavior

- Current `osgk` source qualification already accepts a clean detached
  annotated-tag checkout. No CLI implementation correction was necessary.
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

- No canonical tag, branch, package, GitHub Release, or deployment effect
  occurred. Execution authority covers only the unpublished local candidate.
- The canonical remote was observed through its configured credential-free
  HTTPS identity. Network observation cannot prove a tag was never published
  historically, only that no matching canonical ref was visible at the stated
  check.
- Automated Evidence 4 remains pending until stable Change Review and separate
  exact owner authorization permit the non-force tag-only push. Human
  Acceptance 1 and 2 remain pending under their owning gates.
