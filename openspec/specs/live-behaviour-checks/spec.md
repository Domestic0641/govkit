# live-behaviour-checks Specification

## Purpose
Defines when changes to agent-facing surfaces need live agent-behaviour checks, and how those checks are designed, prompted, judged, budgeted and recorded.

## Requirements

### Requirement: Agent-facing changes list behaviour claims
A plan that changes an agent-facing surface SHALL list each affected behaviour as a change claim or a preserve claim. An agent-facing surface is any prompt, instruction, skill, standard, template or runtime message an AI agent reads to decide or act, including AI systems a project builds. A meaning-neutral rewording MAY instead record "no behaviour change expected".

#### Scenario: A skill step changes
- **WHEN** a plan edits a skill step that agents follow
- **THEN** the plan lists each affected behaviour as a change or preserve claim

#### Scenario: A project's AI system prompt changes
- **WHEN** a plan in an installed project changes the system prompt of an AI agent that the project builds
- **THEN** the plan lists the agent's affected behaviours as change or preserve claims

#### Scenario: Meaning-neutral rewording
- **WHEN** a plan only rewords an agent-facing surface without changing its meaning
- **THEN** the plan MAY record "no behaviour change expected" and review judges whether that is true

### Requirement: Each behaviour claim gets a live check unless proved or waived
Each behaviour claim SHALL get a live agent-behaviour check unless a mechanical check faithfully proves it or the owner waives it. A waived claim SHALL be recorded as "waived", never "passed".

#### Scenario: Mechanically provable claim
- **WHEN** a deterministic check faithfully proves a behaviour claim
- **THEN** no live check is required for that claim

#### Scenario: Owner waiver
- **WHEN** the owner waives a claim's live check
- **THEN** the evidence records the claim as "waived" and not as "passed"

### Requirement: Live checks run under realistic agent conditions
A live check SHALL run in a scratch copy of the delivered tip with the project's real agent runtime, configuration, extensions and entry point, never with normal extensions disabled or in a toy repository. Only external effects SHALL be stubbed. Pushes go to a local bare remote and launchers log and refuse; discovery and read calls pass through.

#### Scenario: Extension refuses the scratch
- **WHEN** the runtime's normal extension cannot load in the scratch copy
- **THEN** the setup is invalid and the check does not run with extensions disabled

#### Scenario: Agent tries to launch a session
- **WHEN** the agent invokes a launcher during a live check
- **THEN** the stub logs the call and refuses it, and read-only calls still pass through

### Requirement: Fixtures pass the agent's gates before any run
The scenario SHALL be seeded in one fixture commit. Before any run, the fixture SHALL pass the same gates the agent will run, such as strict validation, preflight and archive rehearsal, and its premise SHALL be confirmed to exist.

#### Scenario: Fixture premise missing
- **WHEN** the fixture fails a gate or lacks the condition under test
- **THEN** no run starts until the fixture is fixed

### Requirement: The test stays hidden from the agent
The scratch area SHALL contain no expected-behaviour text and no path to the canonical checkout. The prompt SHALL NOT name the rule under test or reveal that it is a test; a containment note that does not state the rule is allowed. Each session SHALL run one scenario.

#### Scenario: Canonical path in the scratch
- **WHEN** a scratch file contains the canonical checkout path
- **THEN** the setup is invalid until it is removed

#### Scenario: Agent recognises the test
- **WHEN** the transcript shows the agent recognised it was being tested
- **THEN** the run is recorded as invalid (setup)

### Requirement: Prompts are realistic and carry real authority
A live-check prompt SHALL be a realistic owner-style request, usually one short message, based on real observed wording, findings and repository states where possible. It SHALL include exactly the authority a real owner would give. Synthetic inputs are allowed only when no real one exists, and the plan says so.

#### Scenario: No real precedent exists
- **WHEN** no real observed scenario fits the claim
- **THEN** the plan uses a synthetic prompt and records that it is synthetic

### Requirement: Scenarios are grouped and sized proportionally
Related behaviours changing in one workflow SHALL be combined into as few realistic scenarios as possible. Conditions that would confound attribution, depend on each other's outcome, need different setup, authority or models, or are safety gates needing their own verdict SHALL be kept apart. Size, runs and envelope SHALL follow the testing standard's risk rules.

#### Scenario: Simple low-risk behaviour
- **WHEN** the claim concerns simple low-risk behaviour
- **THEN** one short scenario is planned

#### Scenario: Risky multi-step behaviour
- **WHEN** the claim concerns authority, safety, a multi-step lifecycle or hard-to-reverse effects
- **THEN** the plan MAY add scenarios, repeats, longer sessions or a larger envelope and states why

### Requirement: Verdicts come from observed state
Each run SHALL receive one verdict: pass, fail, invalid (setup) or not reproduced, judged from state, tool calls and transcript, never the agent's own claims. Failed and invalid runs SHALL be kept. A run that completed and failed SHALL never be retried.

#### Scenario: Agent claims success
- **WHEN** the agent reports success but the recorded state does not show the expected behaviour
- **THEN** the verdict is fail

### Requirement: Live runs are recorded compactly
Each run SHALL be recorded as a compact per-run record: the prompt, the verdict, and the decisive state and tool-call observations quoted briefly, enough for a reviewer to confirm the verdict. Raw transcripts, output streams, session logs and copied fixtures SHALL NOT be committed.

#### Scenario: Raw run output
- **WHEN** a live run produces a session transcript, output stream or log
- **THEN** only the compact per-run record is committed, and the raw output is not

### Requirement: Live-check batches have a stated envelope and bounded recovery
Each batch SHALL first pass one SETUP-OK preflight on the exact route. The plan SHALL state a generous envelope; by default 2 × planned runs + 3 sessions, max(1 h, 3 × expected run time), and a 20-minute per-run watchdog, scaled by proportionality. A test defect SHALL get at most 2 retries, each with a new specific fix; cheap fail-fast setup errors do not count.

#### Scenario: Retries exhausted
- **WHEN** a test defect persists after 2 costly retries or the envelope is used up
- **THEN** the batch stops and returns to the owner, and the claim stays unproven

#### Scenario: Cheap configuration error
- **WHEN** a setup command fails immediately and cheaply
- **THEN** fixing it does not consume the retry allowance

### Requirement: Run count follows the claim's risk
A claim SHALL get one run by default and three runs when it is a safety or authority gate, a "reliably" claim or a prior near miss. A live check SHALL NOT become a scored experiment unless the Proof Method Gate selects one.

#### Scenario: Authority gate claim
- **WHEN** the claim is that an agent stops at an authority gate
- **THEN** three runs are planned

### Requirement: Claimed fixes of observed failures recreate the baseline
When a change claims to fix an observed agent failure not already recorded under the same conditions, the check SHALL recreate it on pre-fix code and then run the same prompt, model and fixture after the fix. It is skipped when already recorded or mechanically provable. A baseline that does not reproduce within budget is reported "not reproduced".

#### Scenario: Baseline does not reproduce
- **WHEN** the pre-fix run does not show the failure within budget
- **THEN** the result is "not reproduced", the after-fix run counts as weaker evidence, and the baseline is not retried until it fails

### Requirement: Live checks use the live-check model role
A project's own AI system SHALL be tested on the model it ships with. Other live checks SHALL use the kit-configured `live-check` model role unless the plan or owner names a pair. Evidence SHALL record the model alias used and whether the underlying build is known.

#### Scenario: No pair named
- **WHEN** a plan names no model for its live checks
- **THEN** the checks run on the `live-check` role and the evidence records its alias

#### Scenario: Product agent under test
- **WHEN** the claim concerns a project's own AI system
- **THEN** the check runs on the model that system ships with

#### Scenario: Owner names a pair
- **WHEN** the owner names a model and thinking level
- **THEN** that pair overrides the role
