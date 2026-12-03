## ADDED Requirements

### Requirement: The testing standard's policy part
The kit SHALL carry the testing standard as one rule, `verification.testing-standard`, in `.openspec-kit/framework.md`. Its policy part SHALL say which rules, limits and records exist, that each project sets its own numbers, that the owner does not approve ordinary tests, and which decisions only the owner makes: allowing a large test, raising a limit or budget, moving tests between lanes, deleting a quarantined test, and setting the project's level.

#### Scenario: An agent wants to raise a budget
- **WHEN** an agent finds a suite over its budget and wants to raise it
- **THEN** the rule says the raise is the owner's decision, with a measurement

#### Scenario: A plan adds only small and medium tests
- **WHEN** a plan's tests are all small or medium and raise no limit
- **THEN** the rule asks no owner decision about them; plan review checks them

### Requirement: The testing standard has three adoption levels
The rule's guidance part SHALL have three adoption levels, Start, Growing and Large, each with its entry criteria, its practices and the reason for them. A project SHALL start at Start and SHALL move up only on a measured trigger that the level names, recorded as an owner decision. Each practice SHALL name its source.

#### Scenario: A small project adopts the standard
- **WHEN** a small project with a few tests and no test tooling reads the rule
- **THEN** it can meet every Start practice without new tooling, and no Growing or Large practice applies to it

#### Scenario: A project's everyday run passes its time target
- **WHEN** a project at Start measures its everyday test run above the time target it wrote down
- **THEN** the rule names Growing as the level to consider, and moving to it is the owner's decision

#### Scenario: A large project maps onto the standard
- **WHEN** dagster-etl's current setup is compared with the rule
- **THEN** each of its practices maps to a practice of Large or a lower level

### Requirement: Claim tests are named in the plan and committed before the code
The rule SHALL require at every level that the tests guarding the design's claims (claim tests) are named in the plan and committed in their own task before the code they guard, and that a bug fix comes with a test shown failing on the old code. It SHALL NOT require test-driven development and SHALL state that this practice comes from research and is not yet proven in a hosted project.

#### Scenario: A plan for a bug fix
- **WHEN** a plan fixes a bug
- **THEN** it names the test that guards the fix and a task that commits it, shown failing on the old code, before the task that changes the code

### Requirement: Unit tests are the executor's
The rule SHALL leave unit tests, which follow how the code is decomposed, to the executor, written with the code. Each test SHALL be small by default and SHALL test through the code's outside interface; a medium or large test SHALL say why no cheaper test proves its claim.

#### Scenario: The executor splits a function
- **WHEN** the executor breaks new code into helpers while writing it
- **THEN** it writes their small tests with the code, and delivery review checks them against the per-test criteria and limits

### Requirement: Every plan has a Tests section
The rule SHALL require every plan's `tasks.md` to have a `## Tests` section that names the claim tests with their sizes and tasks, and anything that needs the owner's decision (a large test, a raised limit or budget), or says "None" with a reason. The plan readiness check SHALL refuse a plan whose `tasks.md` has no such section with text. The design SHALL NOT be required to list tests.

#### Scenario: A plan without the section
- **WHEN** a plan reaches plan readiness and its `tasks.md` has no `## Tests` section, or an empty one
- **THEN** plan readiness refuses it and says what to write

#### Scenario: A change that touches no tests
- **WHEN** a plan's Tests section says "None" with a reason
- **THEN** plan readiness accepts it

#### Scenario: A change already under way
- **WHEN** a change approved before the rule existed has its plan corrected
- **THEN** plan writing can add the Tests section to its `tasks.md`, since its frozen design need not change

### Requirement: Selection is proven and changed lines are shown
At Growing and above, the rule SHALL state that test selection is relied on only after it is proven on a sample of real changes, that an unmapped changed path runs its whole category, and that review shows changed lines no test runs as a signal, never as a gate or a whole-project coverage target.

#### Scenario: Changed lines no test runs
- **WHEN** a delivery at Growing or above changes lines no test executes
- **THEN** the review shows them as a signal and does not fail the delivery for them

### Requirement: Flaky tests and the slow lane
The rule SHALL state at Start that a flaky test is fixed or quarantined with a follow-up, never rerun until it passes, and deleted only with the owner's approval. At Growing and above it SHALL state that long tests run only in a scheduled slow lane that agents never run, and that a failed slow-lane run becomes a follow-up.

#### Scenario: A flaky test fails a change's run
- **WHEN** a test fails intermittently during a change
- **THEN** the rule tells the agent to fix or quarantine it with a follow-up, and not to rerun until it passes

## MODIFIED Requirements

### Requirement: The contract is guidance that the project enforces
The rule SHALL state that the standard is guidance that each project enforces with its own runner or check, and that the Kit workflow checks that block are two: the completion step's review of a change's added tests against the declared sizes (`change.complete`), and plan readiness's refusal of a plan with no Tests section; plan and change reviews also raise a finding for a large test the plan does not name.

#### Scenario: A project reads who enforces the contract
- **WHEN** a project's agent reads the rule
- **THEN** it finds that the project's own runner or check enforces it, that the Kit workflow checks that block are the completion step's review of added tests against the declared sizes and plan readiness's Tests section check, and that plan and change reviews also raise a finding for a large test the plan does not name

### Requirement: The testing guide defines which test-suite limits a project declares
The kit's testing standard SHALL define which test-suite limits a project declares: test sizes, time classes, the change and slow lanes, per-test and per-lane budgets each with a timeout of about twice the budget or a stated per-size floor if that is higher, the limits list, the only-down rule, running the change lane on the lowest runtime version the project supports, and failure reporting. Each project's testing guide, including this repository's `docs/testing.md`, SHALL state its level and its own numbers for the parts its level requires.

#### Scenario: A project adopts the contract
- **WHEN** a project's agent reads the rule to set up test limits
- **THEN** it finds each part it must declare at its level, and declares the numbers in its own testing guide

#### Scenario: A project states a timeout floor
- **WHEN** a project declares a 30-second floor for small tests with a 1-second budget
- **THEN** the contract accepts a 30-second small-test timeout

#### Scenario: Only a timeout fails a run
- **WHEN** a test or lane takes longer than its budget but less than its timeout
- **THEN** the contract says the run reports the overrun and does not fail for it

#### Scenario: A runner timeout covers more than one test
- **WHEN** a project's runner applies one timeout to a group of tests, as Node's `--test-timeout` does to a whole file
- **THEN** the contract tells the project to check what the timeout bounds before choosing its numbers

#### Scenario: Large tests stay out of the change lane
- **WHEN** a test is large
- **THEN** the contract places it only in the slow lane, never in the change lane

#### Scenario: A failure is visible in a kept output tail
- **WHEN** the project's declared test command fails
- **THEN** the contract requires it to name each failure in its last output lines and to print the path of its full log
