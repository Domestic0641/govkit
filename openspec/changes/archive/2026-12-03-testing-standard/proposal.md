## Why

dagster-etl, the largest project the kit hosts, reached 20 to 40 minute test runs on a shared four-processor host, with each change paying for three to six full runs. No single bad decision caused it. It came from many reasonable local decisions with no number attached, and from tests that were never questioned. The kit has nothing that stops another project drifting the same way. It removed its old testing standard at the cutover (`v1-final:.openspec-kit/standards/testing-and-evidence.md`), so dagster-etl's rules now point at a file that no longer ships. Its current rule text has nothing on flaky tests, slow lanes, suite budgets or host load. This repository's test-suite contract lives in its own testing guide, which other projects do not install.

dagster-etl has since worked out practice that holds up, and the idea's research tested it against general practice and agentic coding evidence. This change turns that proven practice into one kit standard, scaled to the project's size.

## What Changes

Each part of the standard goes where the kit's placement model (`.openspec-kit/docs/placement-model.md`) puts it: what a command enforces in the command, the shape of a written document in a template, judgment several actions need in one shared rule, and what one action does, or ordered steps, on that action's card.

- **One shared rule, the Testing standard** (`verification.testing-standard`), in `.openspec-kit/framework.md`. It absorbs the existing rule `verification.proportionate-tests`, which reaches the same steps, so the judgment about tests has one home. It holds only framing and judgment, written as the other rules are, with no sources and no mechanics:
  - what the standard is for, and that each test earns its cost (the existing rule's first paragraph, the owner's wording, kept);
  - what only the owner decides: allowing a test over its time budget (a long test), raising a limit or budget, moving tests between lanes, deleting a quarantined test, and setting or changing the project's level. A large test (one that crosses into the network, real services or a whole system) is no longer an owner decision: it is justified only when no smaller test proves its claim, runs only in the slow lane, and its outside effects are already inside the change's approved effect envelope; planning and review check that;
  - how a project chooses its level: it starts at Start and moves up only when the next level's entry condition is met and measured, as the owner's decision;
  - Start, Growing and Large, each with its entry condition, its reason and the judgment it adds: each test proves one behaviour through the code's outside interface, at the cheapest level, small by default and passing from a clean checkout; the plan names the tests that prove the change works, and the executor adds a test for each new behaviour none of them checks, listing any it leaves untested; a fix is proven by a test that fails on the old code; a flaky test is fixed or quarantined, never rerun until it passes; only a hang fails a test, and slowness is reported; limits only go down; agents never run the slow lane; selection by changed path is trusted only once proven on real changes; a budget blocks only once its noise is low; a check that tightens gives changes already under way a grace period;
  - the existing rule's judgment on text assertions, broad runs and fixtures, kept;
  - what the standard leaves out.
- **The plan template** (`.openspec-kit/templates/change/tasks.md`) gains a `## Tests` section: each test that proves the change works, with its size and the task that commits it, before the task that changes the code; each large test named, with why no smaller test proves its claim; each item for the owner's decision; or "None" with the reason.
- **A new testing-guide template** (`.openspec-kit/templates/project/testing-guide.md`), organized by level, is the shape of a project's testing guide: its level, size definitions, lanes, budgets and timeouts, time target, failure reporting, limits list and how it quarantines a test; from Growing, its time classes, test map, lane-time printing, slow-lane record and cost-review threshold; at Large, its processor-time budgets, reference machine and size enforcement.
- **Cards:** plan writing writes the Tests section from the template; plan review checks it against the rule; the two executor cards leave a planned test unedited after its task, test each new behaviour no test checks or list it as untested with the reason, and quarantine a flaky test by skipping it with a follow-up that names it; delivery review alone does the cost review and checks the untested behaviour, with the changed lines no test runs as a signal from Growing. The existing card lines on large tests now say the plan names the large test, not that the owner allowed it.
- **One new kit check:** plan readiness refuses a plan whose `tasks.md` has no `## Tests` section with text. "None" with a reason passes. The completion step's large-test check stays as it is.
- **This repository's testing guide** (`docs/testing.md`) follows the template: it states that this repository is at Growing, with its own numbers, and its test-suite contract list is replaced by the template.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `test-suite-contract`:
  - the contract becomes a kit rule with three adoption levels, which every hosted project reads, and a testing-guide template that says what a project declares;
  - it adds the planned-test and untested-behaviour, plan Tests section, changed-line signal, proven selection and flaky-test requirements;
  - a long test, not a large one, needs the owner's decision;
  - the plan readiness check becomes a second blocking kit check.

## Impact

- `.openspec-kit/framework.md`: the new rule in place of `verification.proportionate-tests`, whose citations on five cards move to it; the card lines on plan writing, plan review, both executors and delivery review.
- `.openspec-kit/templates/change/tasks.md` and the new `.openspec-kit/templates/project/testing-guide.md`.
- `.openspec-kit/bin/lib/readiness.mjs` and its check, for the plan Tests section. Card weight limits change only if measured as needed.
- The kit's trace tables and the documents that name the old rule.
- `docs/testing.md` and `openspec/specs/test-suite-contract/`.
- Hosted projects get the rule and the templates on their next kit upgrade. dagster-etl is read and not changed.
- No new tooling.
