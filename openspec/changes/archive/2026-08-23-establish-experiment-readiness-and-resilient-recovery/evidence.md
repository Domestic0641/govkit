# Delivery evidence

## Automated Evidence 1: The written method is complete but remains proportional

- **Result:** passed.
- **Command:** `node --test tests/experiment-readiness.test.mjs tests/evidence-driven-exploration.test.mjs tests/distribution-boundary.test.mjs`
- **Observed:** 16 tests passed. The shared readiness owner, thin lifecycle links,
  proportional/no-platform boundary, terminal states, redaction, and finite
  recovery stops are covered.

## Automated Evidence 2: Technical failures cannot become experiment conclusions

- **Result:** passed.
- **Command:** `node --test tests/experiment-readiness.test.mjs`.
- **Apparatus:** `readiness-harness-v1`; setup `setup-v1`; generations
  `generation-v1` and `generation-v2`.
- **Observed:** independent known answers covered parsing, meaning-based comparison,
  aggregation, assignment ordering, redaction, and transitions. Complete schedules
  alone admitted a comparison. Missing, duplicate, malformed, and contradictory
  results became `invalid`; lost diagnostics retained an unresolved cause; privacy,
  containment, and final-redaction failures became `failed-safety`; comparisons
  were withheld and premature summaries quarantined. The only allowed successor
  was the named parser-timeout repair with repeated parser and route checks.
  Unknown repairs, changed decisions, result-driven changes, cumulative privacy or
  time overruns, mutable predecessors, and exhausted attempts stopped. The omitted
  live-service outage case is recorded in the fixture: the maintenance-only harness
  has no service boundary.

## Automated Evidence 3: Consumer installations exclude the example apparatus

- **Result:** passed.
- **Command:** `./osgk-test --integration`.
- **Observed:** 13 installation, qualification, rollback, archive, and package
  boundary tests passed. The unchanged include-only distribution roots install the
  `.openspec-kit/` method, lifecycle guidance, and walkthrough; `tests/`, fixtures,
  and this change evidence are outside those roots.

## Documentation reader check

- **Result:** passed.
- **Profile:** Fresh Reader, requested `gpt-5.6-terra` low, read-only fresh context.
- **Packet:** `.openspec-kit/docs/experiment-readiness.md` and the linked Kit README.
- **Observed:** no findings. The reader confirmed the finite-recovery/new-decision
  boundary, the proportional stop, and the maintenance-only limitation.
- **Limitation:** the reader intentionally inspected no workflow, test, or wider
  documentation surface.

## Validation and acceptance

- **Validation:** `openspec validate establish-experiment-readiness-and-resilient-recovery --strict`, `git diff --check`, `./osgk-test`, and `./osgk-test --integration` passed.
- **Change Review:** Isolated effectively-new Stage 1 found three material items.
  Bounded remediation corrected the shared diagnostic contract, expanded the
  apparatus proof, and added the missing Automated Evidence 2 command. Presiding
  Stage 2 rejected the reviewer's integration-count claim after a direct rerun
  confirmed 13 tests. The remediated result passed 17 focused tests, 109 fast
  tests, 13 integration tests, strict OpenSpec validation, and `git diff --check`.
- **Owner clarity correction:** The two newly added standards sections were
  rewritten in plain language without changing their requirements. A read-only
  Fresh Reader using requested `gpt-5.6-terra` low understood the value-to-readiness
  handoff, the three defined terms, five-step sequence, terminal states, diagnostic
  boundary, and finite recovery. Its only finding—one “safety-failed” phrase that
  conflicted with `failed-safety`—was corrected. The correction passed 17 focused
  tests, the 109-test fast suite, strict validation, and `git diff --check`.
- **Human Acceptance 1:** passed. After the clarity correction and its review,
  the owner stated, “I reviewed the edits to kit files and approve.” This is the
  explicit acceptance decision for the delivered readiness method, lifecycle
  guidance, installed walkthrough, and maintenance-only proof boundary. The owner
  did not restate each concept in that message; the acceptance is supported by the
  preceding specific comprehension feedback, directed rewrite, Fresh Reader result,
  and final review of the edited Kit files.
- **Checkpoint:** the `execute: establish experiment readiness` working commit; its
  immutable commit identity is the current `HEAD` at Change Review Preflight.

## Completion

- **Result:** passed.
- **Archive transaction:** OpenSpec 1.8.0 archived this change as
  `2026-08-23-establish-experiment-readiness-and-resilient-recovery` and
  synchronized 13 added requirements into `change-execution`,
  `change-initiation`, `change-review`, `evidence-driven-exploration`,
  `experiment-readiness`, and `plan-review`. It reported no modified, removed,
  or renamed requirements and no warnings.
- **Archive link check:** the proposal's roadmap link was adjusted for its new
  archived location; its same-directory proposal link remains valid.
- **Roadmap effect:** Item 2 is Done. Item 3 is Ready because its two declared
  dependencies are Done; it has not been initiated.
- **Validation:** strict OpenSpec validation, accepted-spec inspection, archive
  location inspection, focused roadmap and link checks, and `git diff --check`
  passed before the completion checkpoint.
