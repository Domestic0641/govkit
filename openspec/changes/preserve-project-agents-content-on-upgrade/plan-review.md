# Plan Review

## Preflight

- **Entry:** Automatic handoff from Change Initiate.
- **Review target:** Complete first plan at working checkpoint `6b57b2a`, based
  on immutable run base `cce616e8b5da9e466252d770b214560b4d0ad54c`.
- **Mode and relationship:** Change-driven standalone defect correction. The
  active deterministic-action-packets roadmap does not apply. The broader
  variant-upgrades packet remains active, advisory, and unadopted.
- **Coverage:** New. This plan has no prior independent review baseline.
- **Rigor:** Focused challenge. The outcome is narrow and reversible before
  release, but v1/v2 provenance, replay, fail-closed recognition, byte
  ownership, and real-project evidence create bounded interacting risks.
- **Stage 1:** One isolated, terminal, read-only reviewer.
- **Owner selection provenance:** Current owner Direction: “Use sol medium.”
- **Selected/requested reviewer:** `gpt-5.6-sol`, medium reasoning.
- **Actual reviewer:** Unavailable; no independent harness observation exposed
  actual runtime model or reasoning, so selected and requested values are not
  treated as actual.
- **Overlap:** Concurrent untracked
  `openspec/changes/shadow-qualify-plan-review-preflight-report/` is outside
  this plan and review record. It changes no reviewed artifact, accepted
  requirement, implementation evidence, or target-specific validation claim.
- **Primary evidence:** The plan, accepted `toolkit-upgrade` requirement,
  installer recognition and writer code, focused sync tests, the established
  root-instruction ownership rule, the advisory variant-upgrade boundary, and
  the privacy-bounded Dagster ETL observation.

## Review Finding 1: Writer can alter project-owned final-newline state

- **Source:** Isolated Stage 1 at plan checkpoint `6b57b2a`.
- **Concern:** The plan states that the existing writer preserves the prefix
  and suffix exactly, but the current writer appends a final newline whenever
  the reconstructed file lacks one.
- **Affected surfaces:** Proposal preservation claim, design Decisions 3,
  implementation task 1.3, v1/v2 compatibility evidence, and Automated
  Evidence 1 and 4.
- **Evidence:** `.openspec-kit/bin/toolkit-sync.mjs` reconstructs the file from
  its prefix, incoming block, and suffix, then conditionally appends `\n`. A
  supported project commit can place the end marker at EOF without a final
  newline, making that newline project-owned suffix state.
- **Confidence and limitation:** High from direct source inspection. Other
  byte-level surrounding-content cases were not exhaustively executed.
- **Disposition:** Accept as an exact within-plan correction. It preserves the
  confirmed managed-block-only outcome and adds no new external effect.
- **Correction:** State that the writer also requires correction; require
  byte-exact prefix and suffix preservation; and add v1/v2 regression cases
  for an end marker at EOF, no final newline, and noncanonical surrounding
  whitespace.
- **Authority and route:** Existing owner planning authority covers this
  necessary same-outcome correction. Change Update returns automatically to
  bounded Plan Review.

## Review Finding 2: Documentation scope names a nonexistent path

- **Source:** Isolated Stage 1 at plan checkpoint `6b57b2a`.
- **Concern:** The proposal and tasks name
  `.openspec-kit/docs/toolkit-setup.md`, which does not exist.
- **Affected surfaces:** Proposal impact, documentation task 3.1, and operator
  guidance validation.
- **Evidence:** The canonical detailed guide is `docs/toolkit-setup.md`, linked
  from `docs/getting-started.md` and `docs/README.md`.
  `.openspec-kit/docs/getting-started.md` is a short installed-copy pointer and
  contains no current whole-file drift statement.
- **Confidence and limitation:** High from direct tree and link inspection.
- **Disposition:** Accept as an exact within-plan correction with no roadmap or
  behavior consequence.
- **Correction:** Replace the nonexistent path with `docs/toolkit-setup.md`,
  assess `docs/getting-started.md` as the related operator entry point, and
  touch the installed pointer only if its actual text needs revision.
- **Authority and route:** Existing owner planning authority covers this
  factual path correction. Change Update returns automatically to bounded Plan
  Review.

## Preserved meaning and correction packet

- **Outcome preserved:** Recognized-current upgrade owns only the marked block,
  permits later project-owned surrounding edits, preserves those bytes during
  apply, and continues to reject block or other managed-surface drift.
- **Design preserved:** Existing v1/v2 records remain supported; checkpoint
  identities retain historical-result meaning; current block validation is
  content-scoped; exact replay binds the complete input; no repair or variant
  migration is added.
- **Affected paths:** Existing `proposal.md`, `design.md`, and `tasks.md`, plus
  this review record. The delta requirement already demands preservation and
  needs no semantic correction.
- **Validation:** Re-read complete plan coherence; strict OpenSpec validation;
  direct delta applicability; focused path/link checks; `git diff --check`.
- **Evidence dependencies:** Accepted `toolkit-upgrade` requirement, current
  writer behavior, actual documentation topology, and the frozen Dagster
  failure shape.
- **Return route:** Change Update -> Plan Review. The return is bounded and
  context-integrated unless correction evidence proves a wider effect.

## Bounded correction return and stable result

- **Coverage and mode:** Bounded, context-integrated Stage 1. Only the factual
  writer premise, byte-preservation task detail, regression cases, and
  documentation paths changed. The outcome, requirement, state-compatibility
  decision, provenance/replay model, refusal boundary, acceptance claim, and
  roadmap relationship remain unchanged. No second isolated reviewer or model
  choice is eligible.
- **Review Finding 1:** Resolved. Design and tasks now require correcting the
  writer rather than assuming it already preserves every surrounding byte.
  The plan explicitly covers noncanonical surrounding whitespace and an end
  marker at EOF without a final newline for both v1 and v2 predecessors.
- **Review Finding 2:** Resolved. The plan now names
  `docs/toolkit-setup.md` and `docs/getting-started.md`; the installed pointer
  is conditional on an actual textual need.
- **Delta applicability:** Passed. The one modified `toolkit-upgrade`
  requirement retains all four accepted scenarios and adds three focused
  scenarios for project-owned surrounding edits, managed-block drift, and
  other managed-surface drift.
- **Validation:** Exact OpenSpec 1.8.0 preflight is healthy; structured Status
  reports every schema artifact complete; strict selected-change validation
  and `git diff --check` pass. The planning-artifact writing check found the
  corrected result understandable without another meaning change.
- **Overlap and checkpoint:** Commits `a962be1` and `4f7c145` were created after
  plan checkpoint `6b57b2a`. They do not change this plan's artifacts or its
  accepted-specification, installer, test, ownership-rule, or documentation
  evidence. Because they depend on `6b57b2a`, that plan commit is preserved;
  the corrections and this review record use one exact linked `update:`
  successor.
- **Evidence and acceptance preview:** Automated Evidence 1–4 remain feasible
  and now cover the writer edge case and real operator entry path more
  faithfully. Human Acceptance 1 remains a post-delivery owner decision and is
  not inferred by this review.
- **Result:** Stable and Apply-ready. Implementation, release publication, and
  the actual Dagster ETL upgrade require their separately qualified authority
  and gates.
