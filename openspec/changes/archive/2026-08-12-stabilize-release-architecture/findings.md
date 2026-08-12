# Findings: stabilize release architecture

## Feedback Item 1: Consolidate the distributable setup reference

- **Source:** owner Direction during stable Change Review.
- **Request:** keep concise `getting-started.md`, replace separate installation
  and upgrade guides with one `toolkit-setup.md`, and keep accepted OpenSpec
  specs normative.
- **Stage 2 assessment:** accepted as a plan correction. It changes the reviewed
  documentation architecture and delivery paths but preserves release,
  behavior, trust, safety, authority, and roadmap meaning.
- **Route:** Change Update -> Plan Review -> Change Execute -> originating
  Change Review. The unpublished local candidate is invalidated because the
  distributed payload and release documentation will change.

## Review Finding 1: Candidate tag makes the release test suite fail

- **Source and severity:** isolated Change Review Stage 1; high confidence,
  high severity.
- **Claim:** `sourceClone()` copies the real local `v0.3.0` candidate into its
  disposable clone, while the new fixed-candidate test unconditionally creates
  the same tag. The recorded test command is therefore non-repeatable after
  candidate creation and its post-tag evidence claim is invalid.
- **Affected surfaces:** `tests/osgk-bootstrap.test.mjs`; Automated Evidence
  2–3; Tasks 4.1–4.3; candidate readiness and later canonical-clone proof.
- **Stage 2 assessment:** verified. Direct rerun with the local candidate
  present fails with `fatal: tag 'v0.3.0' already exists`. The release
  architecture, tag identity, commit/tree trust, documentation ownership, and
  authority gates remain correct.
- **Protected meaning and roadmap impact:** a collision-free fixture preserves
  the stable plan and all protected meaning. This standalone change has no
  roadmap relationship or roadmap effect.
- **Disposition:** `accept`; bounded implementation-only correction. Use a
  fixture-only tag name that cannot collide with the real release selector,
  rerun focused and complete proof while the candidate exists, correct the
  evidence, replace the invalidated unpublished candidate at the corrected
  source checkpoint, and return automatically to bounded Change Review.
- **Authority:** the original exact Change Execute invocation covers this
  within-plan correction and unpublished candidate replacement. It grants no
  canonical push, branch push, package, GitHub Release, deployment,
  acceptance, completion, or archive effect.
