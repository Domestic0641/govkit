# Delivery evidence

## Delivery scope and prerequisite

The owner-readability predecessor completed at `7775616`. Execution re-read
its accepted result and found one plan-only distribution contradiction: the
plan named a nonexistent `.openspec-kit/skills/` mirror while the accepted
payload distributes `.agents/skills/osgk-*/` directly. The owner authorized a
bounded correction; bounded Plan Review stabilized it at `9b310f4` before
implementation resumed.

Delivery changed:

- `.openspec-kit/standards/research-and-decisions.md`;
- `.openspec-kit/standards/testing-and-evidence.md`;
- `.agents/skills/osgk-change-initiate/SKILL.md`;
- `.agents/skills/osgk-plan-review/SKILL.md`;
- `.agents/skills/osgk-change-execute/SKILL.md`;
- `.agents/skills/osgk-change-review/SKILL.md`;
- `.openspec-kit/docs/experiment-readiness.md`;
- `tests/experiment-readiness-fixtures.json`; and
- `tests/experiment-readiness.test.mjs`.

The existing `.openspec-kit/README.md` already links the installed walkthrough,
so no entry-point edit was necessary. No generated `openspec-*` skill, accepted
specification, roadmap, external system, historical experiment result, or
adaptive-repair authority changed.

## Automated Evidence 1: Decision-critical measures are useful and traceable

- **Result:** passed.
- **Checks:** The focused fixture defines direct and derived measures with
  meaning, unit, observation boundary, source, derivation, ambiguity handling,
  and a decision-changing result. Executable cases reject an undefined meaning
  and a decision-insensitive measure while allowing a useful measure to carry
  an apparatus source as a later readiness prerequisite. Separate admission
  cases accept sufficient privacy-safe provenance and reject an interaction
  count that conflicts with its raw event record or lacks its source trace.
- **Observed behavior:** The research standard now requires useful measurement
  meaning before experiment selection. The testing standard requires the
  smallest privacy-safe authoritative observation and an inspectable
  derivation, or blocks the dependent comparison while preserving narrower
  valid evidence.
- **Limitation:** The fixture establishes the written contract and one
  representative calculation. It does not prove universal future agent
  behavior or every project measurement apparatus.

## Automated Evidence 2: The checked path and final result use one contract

- **Result:** passed.
- **Command:** `node --test tests/experiment-readiness.test.mjs
  tests/evidence-driven-exploration.test.mjs
  tests/distribution-boundary.test.mjs`.
- **Observed behavior:** All 26 focused tests passed. The maintenance route
  admits the exact paired response and rejects malformed JSON, wrong types,
  missing and extra fields, contradictory values, incorrect derivation, and a
  comparison whose decision rule is absent from the checked scorer. It confines
  a partial adapter to its mapped field, distinguishes observed runtime evidence
  from a waiver, executes pre-build and pre-score stops, and permits only the
  exact formatting-repair pair without changing measurement meaning. Existing
  schedule, terminal-state, safety, diagnostic, and immutable-successor cases
  remain green.
- **Fixture identities:** apparatus `readiness-harness-v1`, setup `setup-v1`,
  generation `generation-v1`, and eligible successor `generation-v2`.
- **Limitation:** This is maintenance-only apparatus. It is not an installed
  runner, supported response schema, telemetry platform, or proof for every
  future experiment.

## Automated Evidence 3: Lifecycle enforcement stays proportional

- **Result:** passed.
- **Commands and results:**
  - `./osgk-test` passed 124 fast tests.
  - `./osgk-test --integration` passed 37 integration tests.
  - `openspec validate strengthen-experiment-evidence-qualification --strict`
    passed under OpenSpec 1.8.0.
  - `git diff --check` passed.
- **Observed behavior:** Change Initiate carries measures, prerequisite timing,
  executable coverage, runtime-setting claims, provenance, and exact recovery
  pairs. Plan Review challenges those claims and rejects manual scoring or
  disproportionate platform work. Change Execute applies pre-build and
  pre-score stops and admits only the qualified route. Change Review compares
  derived values with authoritative observations and preserves narrower valid
  evidence when a broader comparison fails.
- **Distribution:** `.agents/skills/osgk-*/` is the direct skill payload. No
  `.openspec-kit/skills/` source mirror or generated `openspec-*` edit exists.
- **Recovery boundary:** Recovery remains optional, exact, finite, immutable,
  and pair-specific. The separate bounded adaptive experiment authority
  proposal was assessed but not adopted because it would add unpredicted-repair
  authority and materially change this plan.
- **Limitation:** Structural lifecycle assertions do not certify universal
  agent compliance.

## Delta archive applicability

OpenSpec reports 11 deltas across six capabilities: nine `MODIFIED` and two
`ADDED`. Direct comparison found every modified accepted requirement and all
accepted scenarios present in its delta: 28 accepted scenarios preserved and
54 total scenarios in the modified blocks. The two added experiment-readiness
requirements contain seven scenarios, and both requirement names are new.
Strict validation and direct comparison agree.

## Change Review verification

- **Stage 1:** One isolated, read-only `Sol medium` reviewer inspected the whole
  first delivery. The owner supplied Producer `Sol low`; the harness exposed no
  actual producer or reviewer setting, so both configuration records remain
  selected/requested rather than observed.
- **Initial disposition:** Automated Evidence 1 and 2 were inconclusive because
  the original fixture did not execute several cases claimed by tasks 5.2, 5.4,
  and 5.5. Automated Evidence 3 was supported within tested conditions. The
  reviewer also found inaccurate archive scenario counts but no archive
  contradiction, distribution defect, adaptive recovery authority, standards
  defect, or walkthrough readability defect.
- **Bounded correction:** The missing executable cases were added only to the
  existing maintenance fixture and test. No installed production apparatus,
  plan meaning, capability contract, roadmap, or experiment authority changed.
- **Reverification:** The corrected focused suite passed 26 tests, the fast suite
  passed 124, the integration suite passed 37, strict OpenSpec validation passed,
  and `git diff --check` passed. Automated Evidence 1–3 are now supported within
  their recorded tested conditions. Structural checks still do not prove
  universal future agent behavior.

## Documentation writing evaluation

- **Owner correction:** The owner found that the first reviewed walkthrough was
  still too technical. Human Acceptance remained pending while the guide was
  rewritten in shorter sections around one practical question: whether the
  result is trustworthy enough to use.
- **In-context result:** passed after correction. The guide now introduces each
  necessary term only when the reader needs it and follows the work in order:
  decide what result matters, check what must exist before building, prove the
  complete path before scoring, preserve enough evidence, record runtime facts,
  freeze the run, and limit recovery.
- **Fresh Reader decision:** dispatched again because this was a material
  rewrite of owner guidance that must work without authoring context.
- **Profile:** `fresh-reader`.
- **Requested configuration:** `gpt-5.6-terra`, low reasoning.
- **Actual configuration:** not exposed by the harness.
- **Reader result:** The reader correctly reconstructed the pre-build and pre-
  score checks, raw-to-derived trace, runtime limitation-versus-stop rule,
  manual-score rejection, exact repair boundary, and absence of experiment or
  adaptive-repair authority. It found four remaining phrases that assumed
  specialist context: control/treatment pairing, parser-and-route checks,
  containment, and successor generations. All four were rewritten with direct
  explanations.
- **Reader limitation:** The packet covered only the guide and writing rules;
  it did not assess cross-document governance or real-world apparatus quality.
- **Rerun:** not required. The post-reader edits directly simplify the four
  cited phrases and introduce no new route, permission, stop, or concept.
- **Validation:** Fifteen focused experiment-readiness tests and 124 fast tests
  passed. Strict OpenSpec validation and `git diff --check` passed. The earlier
  37-test integration result remains valid because the correction changed only
  documentation and review records.

### Whole-addition rewrite after owner feedback

- **Owner observation:** The guide rewrite alone was insufficient. The owner
  could not readily understand the additions to the testing standard and asked
  for every affected addition to be rewritten.
- **Changed reader surfaces:** The added passages in the research standard,
  testing standard, Change Initiate, Plan Review, Change Execute, Change Review,
  and the installed guide were evaluated together. The standards now explain
  the practical action before naming a necessary technical part. The lifecycle
  skills use questions and ordered checks that point back to the shared method.
- **Fresh Reader:** A context-isolated reader using the requested/selected Terra-
  low profile explained the practical owner outcome, each lifecycle duty, both
  timing gates, the response-to-result path, calculated-result evidence, runtime
  truth, manual-score rejection, and exact retry boundary. Actual runtime
  configuration was not exposed and is not claimed.
- **Reader findings:** Four phrases still assumed specialist context. “End-state
  rule” now says the final status rule and summary decision. “Control or
  treatment” now says baseline and new-approach results. “Independent signal”
  now says a separate source such as a service audit record. The adaptive-repair
  sentence now says directly that an unexpected failure or result cannot justify
  an invented repair.
- **Rerun decision:** No second reader was dispatched. The four post-reader edits
  directly simplify the cited phrases and add no new rule, permission, route, or
  concept.
- **Focused result:** The combined experiment-readiness, evidence-exploration,
  and distribution suite passed all 26 tests. Assertions now check the plain
  wording without weakening the behavior checks.
- **Broader result:** All 37 integration tests passed. Strict OpenSpec validation
  and `git diff --check` passed.
- **Fast-suite limitation:** The fast suite passed 123 of 124 tests after the
  published baseline advanced to merge `8d60a1a`. The unrelated
  `active improvement packets use the reviewed two-class migration` test fails
  because `improvements/bugs/preserve-user-outcomes-through-delivery/improvement.md`
  uses `` `bug` `` while the test requires plain `bug`. The failure reproduces
  in the isolated four-test file. Neither the packet nor its test is part of this
  correction.
- **Separate baseline resolution:** The owner authorized only the exact
  classification-format correction. Commit `74df4c8` removed the backticks
  without changing the advisory proposal's meaning or status. Its four focused
  tests passed, and a fresh full fast-suite run then passed all 124 tests.

## Human Acceptance 1: An owner can apply the evidence boundary

- **Result:** passed by explicit owner decision.
- **Acceptance source:** The owner selected “Accept Human Acceptance 1” after
  the guide, both standards, and all four lifecycle additions were rewritten,
  independently read, corrected, and revalidated.
- **Stable walkthrough:** `.openspec-kit/docs/experiment-readiness.md`.
- **Raw-to-result example:** The guide defines `correctly_triaged`, derives
  `accuracy_percent` from accepted test issues, preserves the safe observation
  and calculation, and accepts the comparison only through the checked scorer.
- **Acceptance question:** Can the owner explain what must exist before build
  and before scoring, how observations support derived values, when an
  unavailable runtime fact is a limitation or a stop, why manual scoring is
  rejected, and when recovery requires another decision?

This acceptance applies only to Human Acceptance 1 for this reviewed delivery.
It grants no completion, archive, experiment, publication, external-effect, or
next-change authority.

## Completion

- **Authority:** The owner explicitly authorized Change Complete after Human
  Acceptance 1 passed.
- **Archive transaction:** `openspec archive
  strengthen-experiment-evidence-qualification --json --yes` succeeded once
  under OpenSpec 1.8.0.
- **Specification result:** Six accepted capabilities were synchronized. The
  transaction reported nine modified requirements, two added requirements, and
  no removals or renames.
- **Archive result:** The active change was removed and preserved at
  `openspec/changes/archive/2026-08-24-strengthen-experiment-evidence-qualification/`.
- **Roadmap result:** Not applicable. This was a standalone change and no
  roadmap mutation was authorized or applied.
- **Link result:** The archived proposal's link to the adopted improvement
  packet gained the one extra parent step required by its archived location.
  The destination exists.
- **Validation:** The 26 focused tests and all 124 fast tests passed after the
  archive. `openspec validate --all --strict` passed all 19 reported items, and
  `git diff --check` passed.
- **Limitations:** Completion does not prove universal future agent behavior and
  grants no push, publication, experiment, external effect, or execution of a
  successor change.
