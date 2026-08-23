# Change Review findings

## Review setup

- **Entry:** Automatic handoff from Change Execute.
- **Coverage:** Effectively new first delivery, followed by bounded remediation.
- **Reviewer selection:** Owner-selected Producer `Sol low`; requested isolated
  Stage 1 reviewer `Sol medium`. The harness did not independently report its
  actual runtime configuration.
- **Delivery checkpoints:** initial `adcde701`; remediated `4a25bd2`.

## Review Finding 1: The shared diagnostic rule was incomplete

- **Stage 1 result:** Material and blocking. The shared method omitted diagnostic
  status and the required unresolved-cause behavior.
- **Disposition:** Accepted as a within-plan implementation correction with no
  roadmap or protected-plan effect.
- **Resolution:** `testing-and-evidence.md` now retains stage, status, safe error
  class, and correlation identity, and requires an unresolved cause when greater
  precision would weaken privacy. Focused assertions cover each field.
- **Recheck:** Passed.

## Review Finding 2: The maintenance proof overclaimed several behaviors

- **Stage 1 result:** Material and blocking. The first apparatus did not directly
  model all known answers, assignment ordering, exclusive terminal transition,
  failure modes, immutable predecessors, cumulative limits, or changed decisions.
- **Disposition:** Accepted as a within-plan implementation correction with no
  roadmap or protected-plan effect.
- **Resolution:** The fixture and test-local apparatus now directly model parsing,
  meaning comparison, aggregation, pre-dispatch assignments, exclusive terminal
  state, diagnostics/redaction, containment, final-redaction failure, quarantine,
  immutable predecessors, finite cumulative limits, and unchanged decisions.
- **Recheck:** Passed in 17 focused tests and the 109-test fast suite.

## Review Finding 3: The durable evidence trace needed correction

- **Stage 1 result:** Partly confirmed. Automated Evidence 2 lacked an explicit
  generating command. The reviewer's separate claim that the integration result
  was 37 rather than 13 was rejected after a direct rerun reported 13 tests.
- **Disposition:** Accept only the missing-command correction; preserve the
  observed integration count of 13.
- **Resolution:** Evidence now names the focused command and expanded tested-case
  inventory. The integration command/result pair remains `./osgk-test
  --integration`, 13 passed.
- **Recheck:** Passed.

No other material findings remain. Human Acceptance 1 was later passed by the
owner's explicit approval after reviewing the edited Kit files. That acceptance
does not grant completion, archive, publication, or Item 3 authority.

## Owner Feedback 1: The added standards writing was confounding

- **Source:** Owner feedback after stable Change Review.
- **Assessment:** Material. The new testing method compressed several distinct
  procedures into dense paragraphs and used its terms before explaining them.
- **Decision:** The owner directed a plain-language rewrite of both added
  standards sections. This was a wording and organization correction only; it
  changed no approved behavior, boundary, evidence obligation, or roadmap meaning.
- **Resolution:** The research handoff now states its purpose and inputs directly.
  The testing method defines apparatus, generation, and scored observation, then
  presents the method as five ordered steps. A Fresh Reader understood every
  requested concept and found one inconsistent terminal-state label. The label was
  normalized to `failed-safety`; this immaterial correction did not require another
  independent reading.
- **Recheck:** Seventeen focused tests, 109 fast tests, strict OpenSpec validation,
  and `git diff --check` passed.
