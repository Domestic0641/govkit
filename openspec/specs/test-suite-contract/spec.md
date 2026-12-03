# test-suite-contract Specification

## Purpose
Define the test-suite contract in this repository's testing guide (`docs/testing.md`): which limits a project declares for its tests, that each project chooses its own numbers, and that limits only go down without an owner-approved planning decision.

## Requirements

### Requirement: Each project chooses its own numbers
The contract SHALL fix which limits exist and SHALL leave every number to the project, chosen from its own measurements on a named reference machine. Any number the Kit shows SHALL be marked as an example.

#### Scenario: A project considers copying OSGK's numbers
- **WHEN** a project's agent reads the guide while choosing budgets
- **THEN** it is told to measure on its own named reference machine and that OSGK's numbers are an example only

### Requirement: Test-suite limits only go down without an owner-approved planning decision
The testing standard SHALL state that only the owner, on a measurement, raises a limit or budget or allows a test over its time budget, which is an entry in the project's limits list; an ordinary change may only lower or remove limits and limits-list entries. A decision the approved design does not hold SHALL leave the plan through the meaning check.

#### Scenario: A change lowers a limit
- **WHEN** a change lowers a limit or removes an entry
- **THEN** the standard allows it with no further approval

#### Scenario: A change raises a limit without approval
- **WHEN** a change raises a limit, adds an entry or widens an exemption, and the approved design does not hold the owner's decision with the reason and the measurement
- **THEN** the standard does not allow it, and the change may not bypass the check

#### Scenario: An owner-approved raise
- **WHEN** the approved design holds the owner's decision on why a limit must rise and the measurement behind the new value
- **THEN** the standard allows the raise

### Requirement: The contract is guidance that the project enforces
Each project SHALL enforce the testing standard with its own runner or check. The kit's workflow checks that block SHALL be two: the completion step's refusal of an added large test that the plan's Tests section does not name (`change.complete`), and plan readiness's refusal of a plan with no Tests section. Plan and delivery reviews SHALL also raise a finding for a large test the plan's Tests section does not name.

#### Scenario: A project reads who enforces the contract
- **WHEN** a project's agent asks what enforces the testing standard
- **THEN** the project's own runner or check enforces it, the kit blocks only at plan readiness's Tests section check and at the completion step's check of added large tests, and plan and delivery reviews raise a finding for a large test the plan does not name

### Requirement: Projects that share a host share one test lock
This repository's testing guide (`docs/testing.md`) SHALL state, as guidance each project enforces, a host test lock rule for projects whose heavy test runs share a host that has `flock`: only heavy runs take `/tmp/host-test.lock`, and one hold covers at most one test group (one runner invocation bounded by its own declared timeout) with no automatic expiry.

#### Scenario: A quick run does not queue
- **WHEN** an agent runs one test file, a fast tier or an ad-hoc run while another project's heavy check holds the lock
- **THEN** the rule says the run does not take the lock and the agent does not wrap it in `flock` by hand

#### Scenario: Heavy runs take the lock
- **WHEN** a project runs its change lane, integration check, or a completion or slow-lane check
- **THEN** the rule says that run takes the lock and waits for it by blocking, never by polling

#### Scenario: A long check lets others in
- **WHEN** a project's completion check runs several test groups
- **THEN** the rule says it releases the lock between groups, and its wait for each group does not count toward its time

#### Scenario: A project alone on its host
- **WHEN** a project's heavy runs never share a host with other projects
- **THEN** the rule says the project need not add the lock

### Requirement: The host test lock keeps its waits and files
The host test lock rule in the testing guide SHALL also state that waits block and never count toward lane or group time, and that the lock file, holder note, `OSGK_HOST_TEST_LOCK` marker and missing-`flock` warning stay unchanged.

#### Scenario: A host without flock
- **WHEN** a project runs its heavy tests on a host without `flock`, such as Windows or macOS
- **THEN** the rule says the run warns once and continues without coordination

### Requirement: The slow-lane record and release rule are conditional
This repository's testing guide (`docs/testing.md`) SHALL define a slow-lane result record holding the commit, pass or fail, the duration, the machine and the known failures, and SHALL require it only of a project that has large tests. It SHALL require a project to run the slow lane before each release only when the project has both a release process and large tests. Size limits and the lane timeout SHALL apply to every project. The guide SHALL NOT define where the slow lane runs.

#### Scenario: A project without large tests
- **WHEN** a project has no large tests
- **THEN** the guide requires no slow lane and no slow-lane result record

#### Scenario: A project without a release process
- **WHEN** a project with large tests has no release process
- **THEN** no release rule applies, while the slow-lane result record still does

### Requirement: The testing guide defines which test-suite limits a project declares
The kit's testing-guide template SHALL define which test-suite limits a project declares: test sizes, time classes, the change and slow lanes, per-test and per-lane budgets each with a timeout of about twice the budget or a floor for each size if that is higher, the limits list, the everyday run's time target on the lowest runtime version the project supports, and failure reporting.

#### Scenario: A project adopts the contract
- **WHEN** a project's agent reads the template to set up test limits
- **THEN** it finds each item it must declare at its level, and declares the numbers in its own testing guide

#### Scenario: A project states a timeout floor
- **WHEN** a project declares a 30-second floor for small tests with a 1-second budget
- **THEN** the template accepts a 30-second small-test timeout

#### Scenario: Only a timeout fails a run
- **WHEN** a test or lane takes longer than its budget but less than its timeout
- **THEN** the rule says the run reports the overrun and does not fail for it

#### Scenario: A runner timeout covers more than one test
- **WHEN** a project's runner applies one timeout to a group of tests, as Node's `--test-timeout` does to a whole file
- **THEN** the template asks the project to state what the timeout bounds

#### Scenario: Large tests stay out of the change lane
- **WHEN** a test is large
- **THEN** the rule places it only in the slow lane, never in the everyday run

#### Scenario: A failure is visible in a kept output tail
- **WHEN** the project's declared test command fails
- **THEN** the template asks the project to state how it names each failure in its last output lines and prints the path of its full log

### Requirement: The owner's decisions on tests
The kit SHALL carry the testing standard as one rule, `verification.testing-standard`, in `.openspec-kit/framework.md`, in place of `verification.proportionate-tests`. The rule SHALL state that the owner does not approve ordinary tests, and that only the owner decides to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level, each on a measurement.

#### Scenario: An agent wants to raise a budget
- **WHEN** an agent finds a suite over its budget and wants to raise it
- **THEN** the rule says the raise is the owner's decision, with a measurement

#### Scenario: A plan adds only small and medium tests
- **WHEN** a plan's tests are all small or medium and raise no limit
- **THEN** no owner decision is asked about them; plan review checks them

#### Scenario: A plan needs a decision the design does not hold
- **WHEN** writing a plan shows that it needs a long test or a raised limit that the approved design does not hold
- **THEN** the plan does not take the decision; it leaves through the meaning check, so that the owner decides it with the meaning

### Requirement: Large tests are judged against criteria
The rule SHALL state that a large test is justified only when no smaller test proves its claim, runs only in the slow lane, and stays inside the change's approved effect envelope. A large test SHALL NOT need the owner's decision: the plan's Tests section SHALL name it with why no smaller test proves its claim, a change SHALL add no large test its plan does not name, and plan and delivery review SHALL judge it against these criteria.

#### Scenario: A plan adds a large test
- **WHEN** a plan adds a test that calls a real service
- **THEN** its Tests section names the test and why no smaller test proves its claim, plan review judges it, and the owner is not asked to approve it

#### Scenario: A delivery adds a large test the plan does not name
- **WHEN** a delivery adds a large test that the plan's Tests section does not name
- **THEN** delivery review records a finding, and the completion step refuses to archive the change

### Requirement: The testing standard has three adoption levels
The rule SHALL have three adoption levels, Start, Growing and Large, each with its entry condition, the reason for it and the judgment it adds. A project SHALL start at Start, a project whose testing guide names no level SHALL be at Start, and a project SHALL move up only when the next level's entry condition holds and is measured, as the owner's decision.

#### Scenario: A small project adopts the standard
- **WHEN** a small project with a few tests and no test tooling reads the rule
- **THEN** it can meet every Start judgment without new tooling, and no Growing or Large judgment applies to it

#### Scenario: A project's everyday run passes its time target
- **WHEN** a project at Start measures its everyday test run above its time target
- **THEN** the rule names Growing as the level to consider, and moving to it is the owner's decision

#### Scenario: A large project maps onto the standard
- **WHEN** dagster-etl's current setup is compared with the rule and the testing-guide template
- **THEN** each of its practices maps to a judgment or a declared item of Large or a lower level, or is named as left out with a reason

### Requirement: The rule holds only framing and judgment
The rule SHALL hold only the framing and judgment that several actions need. What a command enforces, the shape of a record or document, and a step only one action takes SHALL be in the command, the template or that action's card. The rule SHALL name no source; the sources are in its Kit source and the change's trace.

#### Scenario: A reader looks for how the Tests section is enforced
- **WHEN** a person reads the rule to learn what blocks a plan without a Tests section
- **THEN** the rule does not say; the plan readiness check refuses such a plan, and the plan template gives the section's form

### Requirement: The plan names the tests that prove the change
The rule SHALL state at every level that there is one kind of test, and that the tests proving the change does what it promises belong to the plan, are each committed before the code they prove and are changed afterwards only by a plan correction, and that a bug fix is proven by a test that fails on the old code. It SHALL NOT require a test-first method.

#### Scenario: A plan for a bug fix
- **WHEN** a plan fixes a bug
- **THEN** its Tests section names the test that guards the fix, which fails on the old code, and the task that commits it, before the task that changes the code

#### Scenario: A planned test is edited during execution
- **WHEN** a delivery changes a planned test after the task that committed it, with no plan correction
- **THEN** delivery review records a finding

### Requirement: The executor tests new behaviour no test checks
The rule SHALL state that the executor tests each new behaviour of its code (anything a caller could notice, error paths included) that no planned or existing test would catch if it broke, and adds none where one would; code with no behaviour of its own needs none; untested new behaviour is listed with the reason. A test that would not fail if the behaviour broke SHALL NOT count. No per-line test or mapping SHALL be required.

#### Scenario: The executor adds an error path a planned test already checks
- **WHEN** the executor's code refuses a bad input, and a planned test fails if that refusal breaks
- **THEN** the executor adds no test for it

#### Scenario: The executor splits a function and adds an error path
- **WHEN** the executor breaks new code into helpers while writing it, and one helper adds an error path no planned or existing test would catch if it broke
- **THEN** it adds a small test for that error path with the code, and delivery review checks it against the project's criteria and limits

#### Scenario: New behaviour left untested
- **WHEN** a delivery adds behaviour no test would catch if it broke, and the executor did not list it with a sound reason
- **THEN** delivery review records a finding

### Requirement: Each test proves one behaviour, small by default
The rule SHALL state at every level that each test proves one behaviour no other test already proves, through the code's outside interface, and is small unless it says why no small test proves its claim.

#### Scenario: A test reaches into a helper's internals
- **WHEN** a delivery adds a test that checks a private helper's inner steps rather than what a caller sees
- **THEN** delivery review records a finding against the project's criteria

### Requirement: Every plan has a Tests section
Every plan's `tasks.md` SHALL have a `## Tests` section in the form of the kit's plan template (`.openspec-kit/templates/change/tasks.md`): the tests that prove the change works, with sizes and tasks, each large test, and each owner decision, or, when it names none of these, "None" with the reason. Plan writing SHALL write it and plan review check it. Plan readiness SHALL refuse a plan whose `tasks.md` has no such section with text. The design SHALL NOT be required to list tests.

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
At Growing and above, the rule SHALL state that selecting tests by changed path is relied on only once real changes show that it runs a test for every changed path, and delivery review SHALL record the changed lines no test runs as a signal, never as a gate or a whole-project coverage target.

#### Scenario: Changed lines no test runs
- **WHEN** a delivery at Growing or above changes lines no test executes
- **THEN** the review records them as a signal and does not fail the delivery for them

### Requirement: Flaky tests and the slow lane
The rule SHALL state at every level that a flaky test is fixed or quarantined, never rerun until it passes, and at Growing and above that long tests run only in the slow lane, which agents never run. The executor cards SHALL quarantine a flaky test by skipping it with a follow-up that names it.

#### Scenario: A flaky test fails a change's run
- **WHEN** a test fails intermittently during a change
- **THEN** the agent fixes it, or skips it with a follow-up that names it, and does not rerun it until it passes

#### Scenario: A flaky planned test
- **WHEN** the flaky test is a planned test or a task's proof
- **THEN** the executor does not skip it; the task is blocked

### Requirement: A testing-guide template
The kit SHALL ship a testing-guide template, `.openspec-kit/templates/project/testing-guide.md`, organized by level, that gives the shape of a project's testing guide: its level, and what it declares at every level, from Growing and at Large. Plan writing SHALL write a project's guide in that form when a plan sets the project's level or changes what the guide declares.

#### Scenario: A project at Start writes its guide
- **WHEN** a plan sets a project's level to Start
- **THEN** the guide it writes has the template's level and "Every level" sections, with the project's own numbers: sizes, lanes, budgets and timeouts, time target, failure reporting, limits list and quarantine method

#### Scenario: A project moves to Growing
- **WHEN** the owner moves a project to Growing
- **THEN** its guide adds the template's Growing items: time classes, the limits check, tests by changed path, lane time, slow-lane record, cost-review threshold and how changed lines are seen

### Requirement: The rule and each project's guide state the limits
The rule SHALL state that limits only go down and that only a hang fails a test. Each project's testing guide, including this repository's `docs/testing.md`, SHALL state its level and its own numbers for the items its level requires.

#### Scenario: A project's guide states its level and numbers
- **WHEN** a project's agent reads the project's testing guide
- **THEN** it finds the project's level and the project's own number for each item that level requires

#### Scenario: The rule states the two limit rules
- **WHEN** an agent reads the rule
- **THEN** it finds that limits only go down and that only a hang fails a test

### Requirement: This repository's check refuses raised limits
This repository's testing guide SHALL state that its check refuses an added entry, a raised limit or a widened exemption compared with the merge base, and that no change may bypass the check by itself.

#### Scenario: A change adds a limits-list entry here
- **WHEN** a change to this repository adds a limits-list entry, raises a limit or widens an exemption compared with the merge base
- **THEN** the guide says the check refuses it, and that the change may not bypass the check by itself
