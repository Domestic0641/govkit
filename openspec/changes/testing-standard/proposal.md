## Why

dagster-etl, the largest project the kit hosts, reached 20 to 40 minute test runs on a shared four-processor host, with each change paying for three to six full runs. No single bad decision caused it. It came from many reasonable local decisions with no number attached, and from tests that were never questioned. The kit has nothing that stops another project drifting the same way. It removed its old testing standard at the cutover (`v1-final:.openspec-kit/standards/testing-and-evidence.md`), so dagster-etl's rules now point at a file that no longer ships. Its current rule text has nothing on flaky tests, slow lanes, suite budgets or host load. This repository's test-suite contract lives in its own testing guide, which other projects do not install.

dagster-etl has since worked out practice that holds up, and the idea's research tested it against general practice and agentic coding evidence. This change turns that proven practice into one kit standard, scaled to the project's size.

## What Changes

- A new kit rule, the **Testing standard** (`verification.testing-standard`), in `.openspec-kit/framework.md`. It has two parts:
  - **Policy for the people who set and oversee it:** which rules, limits and records exist; that each project sets and measures its own numbers; and which decisions only the owner makes (allowing a large test, raising a limit or budget, moving tests between lanes, deleting a quarantined test, the project's level). The owner does not approve ordinary tests, as they do not approve code: planning and review check them.
  - **Guidance for agents, in three levels:** Start (every project with tests), Growing and Large. Each level has entry criteria and a reason. A project starts at Start. It moves up only when a measured trigger shows the need, and the move is recorded as an owner decision.
  - Each clause names its source: dagster-etl's practice or the research.
- **Start** (7 practices):
  - one behaviour per test, at the cheapest level that proves it, tested through the code's outside interface rather than its inner structure;
  - a size per test, by what it touches, small by default (a medium or large test says why no cheaper test proves its claim), and hermetic tests;
  - a bug fix comes with a test that fails on the old code; the tests that guard the design's claims are named in the plan, each in its own task before the code; unit tests are written by the executor with the code;
  - every plan has a Tests section naming those claim tests and anything that needs the owner's decision (a large test, a limit raise), or "None" with a reason;
  - timeouts only catch hangs, and slow tests are reported, never failed;
  - flaky tests are fixed or quarantined, never rerun until they pass;
  - the project writes down a time target for its everyday run.
- **Growing** (6 practices):
  - a time class per test, with long tests in a scheduled slow lane that agents never run;
  - tests by category, and selection proven on a sample of real changes before it is relied on;
  - review shows changed lines that no test runs, as a signal, never a gate;
  - limits only go down, and a move between lanes checks every limit;
  - lane time is printed on every run and watched as a trend;
  - delivery review records a cost review of flagged slow tests.
- **Large** (4 practices):
  - suite budgets in processor time, blocking only for selected suites and only once their noise is shown to be under half the headroom;
  - a named reference machine;
  - the runner enforces sizes mechanically;
  - a check that tightens gives changes already under way a grace period.
- One new kit check: plan readiness refuses a plan whose `tasks.md` has no `## Tests` section with text. "None" with a reason passes. The plan is written after approval, so a change already under way can add the section too.
- Short hooks on three cards (change.write, review.planning, review.delivery) that point to the rule and say what each step checks. The rule is the one home for the standard, and the cards only point to it.
- This repository's testing guide (`docs/testing.md`) states its own level and numbers under the standard. Its test-suite contract section points to the rule instead of restating it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `test-suite-contract`:
  - the contract becomes a kit rule with three adoption levels, which every hosted project reads;
  - it adds the claim-test, plan Tests section, changed-line signal, proven selection and flaky-test requirements;
  - the plan readiness check becomes a second blocking kit check.

## Impact

- `.openspec-kit/framework.md`: the new rule, and the hooks on the change.write, review.planning and review.delivery cards.
- `.openspec-kit/bin/lib/readiness.mjs` and its check, for the plan Tests section check. Card weight limits change only if the hooks need it, measured.
- `docs/testing.md` and `openspec/specs/test-suite-contract/`.
- Hosted projects get the rule on their next kit upgrade. dagster-etl is read and not changed.
- No new installed file and no new tooling.
