# Change Review Findings

## Review Finding 1: Stray end marker can precede a valid managed block

- **Source:** Isolated Change Review Stage 1 at delivery checkpoint `bd11064`.
- **Concern:** The boundary helper accepts `END … BEGIN … canonical block … END`
  because it finds the last end marker but does not reject the earlier one.
- **Affected surfaces:** Task 1.2, the exactly-one-block requirement, managed-
  block refusal behavior, Automated Evidence 2, and v1/v2 recognition including
  `already-current`.
- **Evidence:** `.openspec-kit/bin/toolkit-sync.mjs` checks for a second end
  marker only after the selected last marker. Existing reversed and duplicate-
  block tests do not exercise an extra end marker before a later valid block.
- **Confidence and limitation:** High from direct control-flow inspection; the
  isolated reviewer remained read-only and did not construct a fixture.
- **Disposition:** Accept as an exact implementation-only correction within the
  reviewed plan. Require exactly one occurrence of each marker and begin before
  end, then add the missing stray-end regression.
- **Authority and route:** The original execution Direction covers this exact
  within-plan correction. Return to Change Execute, repeat affected proof, and
  return to the originating Change Review without another isolated reviewer.

## Review Finding 2: EOF fixture claim exceeds implemented coverage

- **Source:** Isolated Change Review Stage 1 at delivery checkpoint `bd11064`.
- **Concern:** Task 2.1 and Automated Evidence 1 require v1 and v2 fixtures with
  the end marker itself at EOF without a final newline, but the delivered
  fixtures put project-owned suffix text after the marker.
- **Affected surfaces:** Task 2.1 completion and Automated Evidence 1 accuracy.
- **Evidence:** The new sync and bootstrap cases prove byte-exact suffix and
  no-final-newline preservation, but no delivered case ends the complete file
  at the end marker.
- **Confidence and limitation:** High from complete inspection of the changed
  tests and a search of existing coverage.
- **Disposition:** Accept as an exact implementation-only correction within the
  reviewed plan. Add explicit v1 and v2 end-marker-at-EOF cases while preserving
  the existing suffix cases.
- **Authority and route:** The original execution Direction covers this exact
  task completion. Return to Change Execute, repeat affected proof, and return
  to the originating Change Review without another isolated reviewer.

## Stage 2 correction packet

- **Protected meaning preserved:** Upgrade owns only one marked block, accepts
  project-owned surrounding edits, preserves every surrounding byte, binds the
  complete input to replay, and rejects block or other managed drift.
- **Exact correction surfaces:** `.openspec-kit/bin/toolkit-sync.mjs`,
  `tests/toolkit-sync.test.mjs`, and this change's `evidence.md`; `tasks.md`
  remains complete only after the corrected proof passes.
- **Evidence dependencies:** Focused v1/v2 sync fixtures, strict selected-change
  validation, `git diff --check`, and existing unaffected bootstrap, full-suite,
  documentation, and disposable Dagster evidence.
- **Roadmap impact:** None. The change remains standalone and the correction
  neither changes its outcome nor creates strategy.
- **Return route:** Change Execute -> originating Change Review. Coverage on
  return is bounded to the parser, exact refusal/EOF tests, and dependent
  evidence claims.

## Stage 1 configuration and limitations

- **Owner selection source:** Current owner Direction, “Use sol medium for
  reviewer.”
- **Selected and requested:** `gpt-5.6-sol`, medium reasoning.
- **Actual runtime:** Unavailable; the harness exposed no independent runtime
  identity.
- **Unaffected observations:** The reviewer independently confirmed the frozen
  tree, strict validation, delta scenario inventory, accepted-scenario
  retention, `git diff --check`, and focused sync result. Full-suite and Dagster
  claims were assessed from committed evidence rather than rerun in isolation.

## Bounded correction return

- **Coverage and mode:** Bounded, context-integrated Stage 1. Only the shared
  marker boundary routine, focused sync fixtures, and dependent evidence record
  changed. No second isolated reviewer is eligible.
- **Review Finding 1:** Resolved. The routine now counts both marker types and
  accepts only one begin, one end, and begin-before-end ordering. The exact
  stray-end-prefix case reports `managed-block-ambiguous`.
- **Review Finding 2:** Resolved. The v1 fixture applies an incoming block when
  the predecessor end marker is the final byte, and the v2 fixture performs a
  second upgrade under the same EOF condition. Both assert byte-exact output
  without an appended newline.
- **Validation:** `node --test tests/toolkit-sync.test.mjs` passed 11/11;
  `openspec validate preserve-project-agents-content-on-upgrade --strict
  --json` passed; `git diff --check` passed.
- **Proof scope:** Earlier full-suite, documentation, bootstrap, and disposable
  Dagster results remain valid because the correction only rejects an
  additional malformed input and adds focused coverage. The accepted behavior,
  state formats, valid-path output, approval, recovery, and remote boundaries
  are unchanged.
- **Stage 2 result:** Stable and acceptance-ready. Both review findings are
  resolved, all Automated Evidence labels pass within their recorded limits,
  and Human Acceptance 1 remains the only unresolved lifecycle decision.
