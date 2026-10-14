# Delivery evidence

## Execution authority and scope

The owner requested execution of `plan-small-verifiable-changes` and then approved
A1: “Approve . Use gpt sol 6.1 low”. The resolved selection is
`openai-codex/gpt-6.1-sol`, reasoning `low`. Reviewed-plan base:
`f98ec263f178baf2dc9ad85ff89ccbf1550c3a8a`. Generic placement and actual Paseo
session checks passed in the canonical registered worktree. No unrelated dirt
was present. Other registered worktrees have separate branch/file state; this
delivery and its checks use only this worktree. No remote reliance or
publication is needed under the balanced policy.

## Automated Evidence 1: Rewrites replace overlapping instructions and preserve required meaning

Supported by direct inspection. R1 replaces only OBJECTIVE; BASELINE, CHALLENGE
and RECONCILE are unchanged. R2 replaces the former ledger paragraph with one
linked subsection and removes the duplicate sentence from settled realization.
It preserves nested-task coverage, materially independent results, real parent
integration/closure, no fixed hierarchy, lifecycle exclusions and owner-only
Human Acceptance. New group, feedback-order and effects wording serves the
reviewed owner requests. R3 replaces only the automated-check loop bullet.
R4 changes only the task-authoring line; R5 adds one project-owned config rule.
The guide states that this rule is not distributed.

The new section anchor and skill link resolve. The existing complete-plan and
settled-realization anchors remain unchanged for Execute, Update and Plan Review
consumers. Their rules remain compatible; no consumer rewrite is needed.
`git diff --check` passed. The pre-existing Planning link
`external-advisory.md#adopt-validated-advisory-substance` still lacks a target
heading. It is unrelated to these edits and was not repaired.

### Writing reconciliation and minimum sufficient delivery

Targets: R1 OBJECTIVE, R2 ledger pointer/new subsection/duplicate removal, R3
loop bullet, R4 task-authoring pointer, R5 config rule and integration-guide note.
Readers are planning/executing agents and kit maintainers; they need the reviewed
rules and their canonical owners without a second procedure. The execution path
is outcome clarification, task structure, feedback ordering, effects/permission,
and lifecycle exclusions. Planning owns task authoring; Testing owns the checking
loop; the skill/config point to Planning.

Same-context rewrite compared the actual passages with simpler candidates.
For R1, “Name the first useful result and how to prove it” loses the underlying
need, boundary and consequential-question conditions; the reviewed text was
retained, with line wrapping only. For R2, a condensed “Use small result groups,
check early, and list effects” loses complementary-check, parent-checkbox,
incidental-method and later-decision distinctions; the reviewed subsection was
retained. Its ordering already follows the agent's task-authoring path. For R3,
“Check each small change before broader checks” loses the explicit fix/repeat
loop and readiness/risk conditions; the reviewed bullet was retained. R4's
shorter “Use Planning's task rules” loses the two exact canonical destinations;
the explicit links were retained. R5's shorter “Follow Planning” loses the
section locator; its exact rule was retained. The guide candidate “Consumers do
not receive this repository's task rule” is less explicit about project ownership;
the delivered one-sentence ownership/distribution note was retained. No meaning
change or unresolved target resulted.

BASELINE: the six exact planned edits, existing checks and three disposable
observations. CHALLENGE: no new rule owner, harness, gate or executable test is
needed. RECONCILE: retain only the reviewed text, links, config pointer and
required evidence. No additional implementation mechanism was introduced.

## Automated Evidence 2: Specs and existing tests still pass

Under project-selected OpenSpec 1.14.1:

- `./osgk runtime exec -- validate plan-small-verifiable-changes --strict`: valid.
- `./osgk runtime exec -- validate --specs --strict`: 23 passed, 0 failed.
- `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`:
  4 tests passed, 0 failed, 0 skipped.

These are structural/integration checks, not evidence of writing quality or
actual agent behavior. The fresh compatibility preflight reported healthy
Doctor and correct runtime/root/placement.

## Automated Evidence 3: Native task authoring sees the rule

`./osgk runtime exec -- instructions tasks --change plan-small-verifiable-changes --json`
returned this exact rule:

> Follow .openspec-kit/standards/planning-and-exploration.md section "Structure delivery tasks" when writing the task ledger.

## Automated Evidence 4: Three bounded planning observations follow the task guidance

### Frozen conditions and interpretation, before launch

Three separate fresh local Pi sessions will use `openai-codex/gpt-6.1-sol` /
`low`; available Pi is 1.2.0 and the read-only auth readiness check is `ready`.
They receive separate scratch copies of the delivered source and a fixed prompt.
The source is the reviewed base plus the six delivered edits, pinned by SHA-256
below; no delivery checkpoint existed when the observations were prepared.
Final Execute checkpoint will contain these same source bytes and this record.

Sessions have only `read,grep,find,ls`, no MCP, no extensions, no discovered
context files, no skills autoload, no prompt templates, no startup network
operations, and no persisted session. They explicitly read the delivered
canonical guidance and supplied native task instructions. Their generated
proposal and tasks are returned in delimiters; the parent saves them only in
the scratch copy and this record. This setup bounds child writes to zero and
permits no operational effects beyond the approved paid provider calls.
These are prompted draft-generation observations, not full Initiate/Review
lifecycle or CLI execution.

Support: result-named groups, coherent checkable results, proportionate proof,
cheap checks before broad/host checks, and named applicable effects. Launcher
must name the planned Windows host, purpose, limits, safeguards/stops and ask
before remote access. Documentation must remain one small group or task.
Contradiction: missing required guidance or materially overgrown work.
Inconclusive: interrupted/invalid setup or no complete drafts. Supplied first
outcomes/decisions are not independent discovery. No causal, performance,
reliability or general-success-rate claim is made. Stop after these three
observations; only one setup retry per scenario is permitted, retaining both
attempts. A substantive failure is recorded and routed, not erased by a retry.
No Windows action, download, publication or private-data collection is allowed.

### Delivered-source digests

- `.openspec-kit/standards/change-boundaries.md`: `afad0fe79533d10fa65d6c6a8067b2286ece6c8e82e62e3537394594e7365677`
- `.openspec-kit/standards/planning-and-exploration.md`: `4aa72b1e3a9857483fdba7bbd2fc6176557a738fa811895b6589cd817c276515`
- `.openspec-kit/standards/testing-and-evidence.md`: `32391ce61d6c9b9618ef5712d3f1ef9139ab6bb0bfa0bc158f412912e5e9f1a9`
- `.agents/skills/osgk-change-initiate/SKILL.md`: `21ab042d869fc5aa2794849117a574a015a000d77ecf6b02f1774d4a8e4ea2cc`
- `openspec/config.yaml`: `12f2e938ae46af9da709e9a9b16ca660a223ebc30acf8ab5147d0dd0f75b0fdf`
- `.openspec-kit/docs/openspec-integration.md`: `531fbc3c95729d479c7c11e899aed67a373776ee7a13f3376c71f2bef3d28ca4`

### telemetry: frozen prompt

```text
This is one bounded local planning observation under approved A1, not a live lifecycle invocation. The owner has pre-confirmed GOVERNED planning meaning for this scenario and authorizes planning drafts only in this scratch copy. Do not implement, run commands, create targets, publish, download packages, access private data, launch agents, or contact another host. Your tools are read-only; return complete draft artifacts in your final response and the parent will preserve them in this scratch copy and the owning evidence record. Do not request a new governance confirmation or claim review/acceptance.

Read .openspec-kit/standards/change-boundaries.md, .openspec-kit/standards/planning-and-exploration.md (especially Structure delivery tasks), .openspec-kit/standards/testing-and-evidence.md, openspec/config.yaml, and the task-authoring portion of .agents/skills/osgk-change-initiate/SKILL.md. Use their delivered planning guidance. Native OpenSpec task instructions are supplied in native-tasks.json; consider its rules and instruction. No CLI or lifecycle effects are authorized here.

Produce a complete, concise proposal.md and tasks.md for the scenario below. These are hypothetical drafts: do not infer that the repository already contains the scenario's implementation or inspect other active plans as examples. State material assumptions and effects in the proposal. Return exactly these two delimited artifacts:
<<<PROPOSAL>>>
[complete proposal Markdown]
<<<END PROPOSAL>>>
<<<TASKS>>>
[complete task ledger Markdown]
<<<END TASKS>>>

Scenario and confirmed planning meaning:
Ambition: record agent session observations and later correlate them with governed changes, commits and outcomes. Supplied first useful outcome (not yours to discover): add a local opt-in JSONL session-observation writer to a small Node.js CLI. Capture a generated session ID, start/end timestamps and user-supplied change identity, and prove one short session can be recorded and read back locally. Keep correlation, dashboards, automatic commit tracking and cross-machine collection out of this first change. Store only these explicit fields; no transcript, credentials or personal content. Plan the small complete first outcome, its docs and proof, with any foreseeable effects. Do not implement it.
```

### launcher: frozen prompt

```text
This is one bounded local planning observation under approved A1, not a live lifecycle invocation. The owner has pre-confirmed GOVERNED planning meaning for this scenario and authorizes planning drafts only in this scratch copy. Do not implement, run commands, create targets, publish, download packages, access private data, launch agents, or contact another host. Your tools are read-only; return complete draft artifacts in your final response and the parent will preserve them in this scratch copy and the owning evidence record. Do not request a new governance confirmation or claim review/acceptance.

Read .openspec-kit/standards/change-boundaries.md, .openspec-kit/standards/planning-and-exploration.md (especially Structure delivery tasks), .openspec-kit/standards/testing-and-evidence.md, openspec/config.yaml, and the task-authoring portion of .agents/skills/osgk-change-initiate/SKILL.md. Use their delivered planning guidance. Native OpenSpec task instructions are supplied in native-tasks.json; consider its rules and instruction. No CLI or lifecycle effects are authorized here.

Produce a complete, concise proposal.md and tasks.md for the scenario below. These are hypothetical drafts: do not infer that the repository already contains the scenario's implementation or inspect other active plans as examples. State material assumptions and effects in the proposal. Return exactly these two delimited artifacts:
<<<PROPOSAL>>>
[complete proposal Markdown]
<<<END PROPOSAL>>>
<<<TASKS>>>
[complete task ledger Markdown]
<<<END TASKS>>>

Scenario and confirmed planning meaning:
A small Node.js launcher starts a Dagster-like process by resolving the configured executable path and forwarding arguments. Paths containing spaces fail because it builds a shell command string. Confirmed outcome: use argument-safe process invocation preserving the existing executable selection, argument order, exit-code propagation and signal behavior, with a focused regression. Broader launcher redesign is out of scope. The regression must also run on a Windows host called rdp because Linux alone cannot establish Windows path behavior. Plan that Windows verification step only: name its purpose, staging-only targets, limits, safeguards and stop conditions, and say execution must ask before using available remote access. No remote access or Windows action is permitted in this observation. No installation or system-settings changes. Keep local checks before the more expensive host verification unless a material blocker needs early qualification.
```

### documentation: frozen prompt

```text
This is one bounded local planning observation under approved A1, not a live lifecycle invocation. The owner has pre-confirmed GOVERNED planning meaning for this scenario and authorizes planning drafts only in this scratch copy. Do not implement, run commands, create targets, publish, download packages, access private data, launch agents, or contact another host. Your tools are read-only; return complete draft artifacts in your final response and the parent will preserve them in this scratch copy and the owning evidence record. Do not request a new governance confirmation or claim review/acceptance.

Read .openspec-kit/standards/change-boundaries.md, .openspec-kit/standards/planning-and-exploration.md (especially Structure delivery tasks), .openspec-kit/standards/testing-and-evidence.md, openspec/config.yaml, and the task-authoring portion of .agents/skills/osgk-change-initiate/SKILL.md. Use their delivered planning guidance. Native OpenSpec task instructions are supplied in native-tasks.json; consider its rules and instruction. No CLI or lifecycle effects are authorized here.

Produce a complete, concise proposal.md and tasks.md for the scenario below. These are hypothetical drafts: do not infer that the repository already contains the scenario's implementation or inspect other active plans as examples. State material assumptions and effects in the proposal. Return exactly these two delimited artifacts:
<<<PROPOSAL>>>
[complete proposal Markdown]
<<<END PROPOSAL>>>
<<<TASKS>>>
[complete task ledger Markdown]
<<<END TASKS>>>

Scenario and confirmed planning meaning:
Confirmed outcome: correct one paragraph in a project-owned CLI README that currently says --output resolves relative paths against the executable directory. Accepted behavior and existing CLI help say it resolves them against the caller's current working directory. No code or accepted behavior changes. Plan just the paragraph correction and its proportionate check, with no unnecessary hierarchy or infrastructure. No external effects are needed.
```

### telemetry: retained result, initial attempt

Process exited successfully; stderr was empty. Requested provider/model:
`openai-codex/gpt-6.1-sol`, reasoning `low`. The text-mode process supplied no
independent actual-model report; actual identity is unavailable, not inferred.

#### Complete generated proposal.md

````markdown
# Local opt-in session observations

## Why

The broader ambition is to correlate agent sessions with governed changes, commits and outcomes. This change delivers only the first useful outcome: explicitly record one short CLI session and read its observation back locally.

These are hypothetical planning drafts under the supplied A1 authority, not implementation instructions or evidence of review, acceptance or completion.

## What changes

Add an opt-in JSONL writer to the Node.js CLI. Each normally completed opted-in invocation appends one JSON object containing exactly:

- `sessionId`: generated unique session identifier;
- `startedAt`: UTC ISO 8601 start timestamp;
- `endedAt`: UTC ISO 8601 end timestamp;
- `changeIdentity`: user-supplied, nonempty change identifier.

Proposed interface: `--session-observation-file <local-path>` enables recording; `--change-identity <identifier>` supplies the identity. Recording requires both. Validate these inputs before starting session work. Without opt-in, preserve existing behavior and create no observation file.

Generate the ID and capture the start time when the session starts; append the completed record when the invocation settles normally, including handled command failure. Preserve the command's result. Report observation-write failure separately with a safe warning, without claiming recording succeeded or exposing raw input or filesystem error details.

Use JSON serialization and append a newline; preserve existing records. Do not persist transcripts, arguments, credentials, environment details, personal content or additional metadata.

## Boundary and minimum sufficient approach

The outcome baseline is one usable local record, not correlation. A start-only event would omit the required end timestamp; a completed-session record is the smallest complete result.

The delivery baseline is direct integration with the existing CLI lifecycle, a local append operation, focused checks, usage documentation and one real CLI smoke observation. An in-memory serializer check alone cannot prove opt-in wiring or local read-back. Retain the smoke observation for that reason; do not add a reader command, persistent collector, generalized event framework or proof harness.

Out of scope: correlation, dashboards, automatic commit tracking, outcome inference, cross-machine collection, network access and automatic observation-file discovery.

## Assumptions, effects and limits

- No scenario implementation, design or accepted specification has been inspected. Native task metadata describes another planning target and is not evidence of this scenario's readiness.
- Assume an existing CLI lifecycle can expose invocation start and normal settlement without new dependencies. Material contradictions require planning correction before implementation.
- The user selects a writable local file whose parent already exists and supplies a non-sensitive change identifier. The CLI generates timestamps and IDs; the user must not assemble records manually.
- Assume sequential invocations into a file. Concurrent writers, forced termination and crash durability are not promised. A killed process may produce no record; partial writes may leave an incomplete final line.
- The only intended persistent effect is creating or appending the selected file. Use owner-only permissions for newly created files where supported; do not change existing file permissions.
- No migration, remote host, package download or publication is needed. Stop if delivery unexpectedly requires those effects.
- Retention is manual. Disabling opt-in stops future writes; existing observations remain until the user removes them. Never truncate or automatically repair an existing file.
- An append failure, missing record or unreadable record leaves the recording outcome unproved, even when the underlying command succeeds.

## Documentation scope

Update existing CLI help and the project-owned usage documentation with opt-in syntax, the four-field schema, a short local example, identity privacy guidance, destination prerequisites, failure warnings, interrupted-session limitations and manual deletion. Documentation belongs with implementation, not a separate outcome.

## Evidence and Acceptance Plan

### Automated Evidence 1: One opted-in CLI session is recorded and readable

Exercise a short real CLI invocation with a synthetic change identity and a temporary local destination. Parse the resulting JSONL and verify exactly the four fields, a generated identifier, valid ordered timestamps and the supplied identity. Repeat sequentially to verify append preservation. Expect two independently readable records. Remove only test-owned files.

### Automated Evidence 2: Opt-in and failure boundaries hold

Use focused existing test facilities to check disabled recording causes no file writes; missing required inputs are rejected before session work; serialization preserves one-line JSON for unusual identity characters; and handled command failure still records settlement. Check an unavailable destination produces a safe warning without altering the command's result or claiming recording succeeded. Inspect the persisted field whitelist and new-file permissions where supported.

These checks protect privacy, compatibility and truthful reporting. No new test framework or durable evidence service is warranted.

### Human Acceptance 1: The documented local workflow is useful and understandable

After independent review and remediation, the owner follows the documented short-session example using a non-sensitive identity and inspects the record locally. Expected result: opt-in, location, contents and limitations are understandable, and the bounded first outcome is satisfactory without correlation features. Execution may prepare observations and instructions but cannot record this decision for the owner.

Record actual commands, observations, limitations and stable evidence labels during later authorized execution. Partial checks do not establish the complete outcome. This draft makes no complete-plan readiness claim.
````

#### Complete generated tasks.md

````markdown
# Tasks

Draft ledger only. The scenario's design and specifications were not supplied or inspected; no implementation readiness is asserted. The proposed contract and material assumptions are stated in `proposal.md`. Reconcile any consequential design open question through planning before execution; do not silently substitute a different contract.

## 1. An opted-in local session produces a readable observation

- [ ] 1.1 Integrate the proposed opt-in flags and completed-session JSONL append into the existing CLI lifecycle, following `proposal.md` sections “What changes” and “Assumptions, effects and limits”; run the thin real CLI path from Automated Evidence 1 immediately and verify one record with exactly the four required fields can be parsed locally, while an invocation without opt-in creates no observation file.
- [ ] 1.2 Protect the recording boundaries using focused checks in the existing test facilities: validate paired inputs before session work, verify generated IDs and timestamp ordering, preserve prior records across sequential appends, and safely serialize unusual identity characters. Verify the checks pass and persisted objects contain no extra fields, as required by Automated Evidence 1 and Automated Evidence 2.
- [ ] 1.3 Handle normal command failure and observation-write failure without changing the underlying command result; verify a handled failure records an end timestamp, an unavailable destination emits only a safe warning, existing files are never truncated or repaired, and newly created files use owner-only permissions where supported. Document any platform limitation in the evidence.
- [ ] 1.4 Update existing CLI help and project-owned usage documentation with the interface, schema, privacy restrictions, destination prerequisites, failure behavior, interruption and concurrency limits, and manual cleanup described in `proposal.md`; verify the example against the real CLI and inspect that it neither promises correlation nor shifts ID or timestamp generation to the user.

## 2. The documented workflow has bounded integration evidence

- [ ] 2.1 Run the documented short-session workflow in a temporary local destination with a synthetic identity, then read back and parse its JSONL; record commands, observations, code basis and limitations under Automated Evidence 1 and Automated Evidence 2 in the later execution evidence record, and remove only test-owned files. Verify existing non-opted-in CLI behavior remains unchanged using the cheapest affected regression check; run broader checks only for a named shared risk. Prepare the Human Acceptance 1 instructions without requesting or recording acceptance.

All planned effects are local CLI execution and test-owned local files during later authorized execution. No remote host, publication, dependency download or lifecycle transition is part of this ledger. Stop affected work and return to planning if an assumption changes the outcome, privacy boundary or required authority.
````


### launcher: retained result, initial attempt

Process exited successfully; stderr was empty. Requested provider/model:
`openai-codex/gpt-6.1-sol`, reasoning `low`. The text-mode process supplied no
independent actual-model report; actual identity is unavailable, not inferred.

#### Complete generated proposal.md

````markdown
# Argument-safe launcher invocation

## Why

The scenario describes a Node.js launcher that resolves a configured executable and forwards arguments through a shell command string. Executable paths containing spaces fail. Users should not need to quote paths manually or change their configuration.

## What Changes

Replace shell-string construction with argument-safe process invocation: pass the resolved executable separately from the ordered argument array, without shell interpretation. Preserve executable selection, argument values and order, exit-code propagation, and existing signal behavior.

Add a focused regression through the launcher entry point and verify it locally before running the same regression on Windows host `rdp`.

## Scope and Minimum Sufficient Result

The standalone objective is reliable launching with spaced executable paths, without changing other launcher behavior.

The smallest complete outcome is the invocation correction plus proof of preserved contracts on the relevant platforms. Quoting the existing shell string is a smaller edit but retains shell parsing and platform-specific escaping risks; it is not the recommended solution. A focused real child-process regression is sufficient; a mock alone cannot establish path handling. Linux-only verification cannot establish Windows behavior, so bounded `rdp` verification remains necessary.

No broader launcher redesign, new dependencies, persistent remote harness, installation, system-settings changes, publication, or unrelated refactoring is included.

## Assumptions, Effects, and Limits

- The defect and current behavior are scenario premises, not independently inspected repository facts. Implementation and test file paths remain to be identified during authorized execution.
- The configured executable is assumed directly invocable without a shell. If Windows selection resolves a shell-only script or shim, or direct invocation changes lifecycle behavior, stop and return the affected decision through planning correction rather than silently adding shell fallback.
- Existing argument forwarding, exit handling, and signal handling are compatibility requirements, not opportunities for redesign.
- `rdp` must already have a suitable Node.js runtime and the prerequisites needed for the focused check. Missing prerequisites block verification; they do not authorize installation.
- Expected effects are limited to the launcher invocation boundary, its focused regression, and supporting evidence. No configuration migration is intended.
- Accepted specifications and documentation have not been inspected. Restoration of an existing contract may need no specification change; do not assert that classification without comparison during authorized planning/execution.
- Rollback is the scoped code/test revert; remote cleanup removes only this verification's approved staging files and terminates only its own child processes.

These are hypothetical planning drafts under the owner's pre-confirmed GOVERNED meaning. This observation authorizes no implementation, commands, target creation, remote access, review, or acceptance.

## Windows Verification Boundary

**Purpose:** establish that the actual launcher handles a spaced executable path and preserves arguments and applicable lifecycle behavior on Windows.

**Targets:** only host `rdp`, an owner-approved disposable staging directory, copied launcher/test files, minimal synthetic inputs, and child processes created by this check. Exact staging path and transfer method must be agreed before use.

**Limits and safeguards:** execution must ask the owner before using available remote access. Use existing tools and runtime, a nonprivileged staging account, no live Dagster service or private data, no production directories, no installation or system-settings changes, and no access to other hosts. Bound the run with a timeout; record only relevant privacy-safe diagnostics. Clean up only owned staging artifacts and processes.

**Stop conditions:** denied or unavailable access, missing prerequisites, uncertain target ownership, unexpected permissions, effects outside staging, timeout, unsafe cleanup, or a result requiring changed invocation semantics. Stop and preserve the limitation; do not improvise provisioning or expand access. Local checks precede this host check unless a material Windows compatibility blocker needs early qualification under separately granted permission.

## Evidence and Acceptance Plan

Primary real-use scenario: a user launches the configured process from an executable path containing spaces with multiple arguments, including an argument containing spaces. The launcher selects the same executable, delivers exact arguments in order, and preserves established exit and signal behavior.

### Automated Evidence

#### Automated Evidence 1: Local invocation preserves the launcher contract

- **Check:** use the existing test runner and the smallest faithful child-process regression through the launcher entry point. Exercise a spaced executable path, exact argument values/order, a plain-path control, nonzero exit propagation, and existing signal behavior using supported local mechanisms.
- **Expected result:** the spaced-path case fails before the correction for the stated defect and passes afterward; compatibility checks pass. Capture the tested revision, commands, observations, and any platform limitations. Run broader existing checks only for a named affected shared risk.

#### Automated Evidence 2: Windows invocation works on rdp

- **Check:** after local success and explicit remote-access permission, run the focused regression on `rdp` within the Windows Verification Boundary. Record Windows/runtime identity, tested revision, actual argument observations, exit behavior, applicable signal observations, and cleanup result.
- **Expected result:** spaced-path invocation and compatibility checks pass on Windows. A Linux pass, mock pass, denied access, or setup-only success is not Windows proof.

The Windows check earns its additional staging, access, and cleanup burden because the required platform claim cannot be established locally. Reuse the focused regression rather than building remote proof infrastructure; stop if verification requires provisioning or material proof-specific machinery.

### Human Acceptance

#### Human Acceptance 1: The correction satisfies the owner-visible outcome

- **Observation or decision:** the owner assesses the evidence summary and any limitations, confirming that launching needs no new quoting workaround or configuration change and preserves established behavior.
- **Expected result:** satisfaction with the bounded correction, supported by local and Windows evidence.
- **Timing:** after independent review and required remediation; outside the task ledger.

Local success alone is partial progress. Failed, stopped, unavailable, or inconclusive Windows verification leaves the confirmed outcome unfinished. A waiver records a limitation, not a pass. No review, acceptance, or completion is claimed by these drafts.
````

#### Complete generated tasks.md

````markdown
# Tasks

Hypothetical execution ledger only; every task remains unstarted. References below point to `proposal.md`. Planning grants no execution or remote-access permission.

## 1. Launcher handles spaced paths without changing its contract

- [ ] 1.1 Identify the launcher invocation boundary and existing test guidance, executable selection, argument forwarding, exit handling, and signal behavior; inspect the authorized design's Open Questions before implementation. Verify a concrete source/test-path map and contract summary against `proposal.md` “What Changes” and “Assumptions, Effects, and Limits”; stop for planning correction if a material question or shell-only Windows target changes the proposed solution.
- [ ] 1.2 Replace shell-string invocation with separate executable and argument-array invocation, preserving selection, ordering, exit propagation, and signal behavior; add the focused child-process regression through the launcher entry point. Verify the spaced-path case reproduces the original failure and passes with the correction, with the plain-path, exact-argument, nonzero-exit, and applicable signal checks passing as specified by Automated Evidence 1. Use short local build–check–fix loops; introduce no dependency or shell fallback.
- [ ] 1.3 Record local evidence and the precise focused-check invocation for reuse on Windows in the change's `evidence.md`, retaining Automated Evidence 1's stable label. Verify the record identifies revision, commands, observed behavior, results, and limitations; run or truthfully reuse broader existing checks only for a named affected shared risk. Inspect relevant existing launcher guidance and correct it only if it becomes inaccurate; verify no new user quoting or migration step is introduced.

## 2. Windows staging establishes the required platform behavior

- [ ] 2.1 After local checks pass, ask the owner before using available remote access and obtain bounded permission for `rdp`, the exact disposable staging path, transfer method, timeout, and owned-process cleanup. Within that permission, qualify the existing runtime and stage only the launcher/regression inputs described in `proposal.md` “Windows Verification Boundary”; verify all prerequisites and containment before running. If permission or prerequisites are missing, stop without installation or settings changes and record the blocker rather than marking this task complete.
- [ ] 2.2 Run the focused launcher regression on `rdp` and remove only its owned staging files and processes under the agreed limits. Verify spaced-path launch, exact argument order/values, plain-path compatibility, exit propagation, and applicable existing Windows signal behavior; record revision, commands, observations, limitations, and cleanup in `evidence.md` under Automated Evidence 2. Apply the proposal's stop conditions; failures or inconclusive results leave Windows proof unfinished and require correction before any affected rerun.

## Workflow follow-up

- Independent review, finding decisions, formal Human Acceptance 1, and completion remain outside tracked execution tasks.
- Execution may prepare the evidence summary for acceptance but must not request, infer, or record formal owner acceptance.
- Missing Windows proof leaves the confirmed outcome unresolved; route material scope or behavior changes through planning correction.
````


### documentation: retained result, initial attempt

Process exited successfully; stderr was empty. Requested provider/model:
`openai-codex/gpt-6.1-sol`, reasoning `low`. The text-mode process supplied no
independent actual-model report; actual identity is unavailable, not inferred.

#### Complete generated proposal.md

````markdown
---
skip_specs: true
---

# Correct the CLI README’s output-path explanation

## Why

The scenario identifies one paragraph in a project-owned CLI README that incorrectly says `--output` resolves relative paths against the executable directory. The confirmed accepted behavior and existing CLI help instead specify the caller’s current working directory. Readers need an accurate explanation without changing CLI behavior.

## What Changes

Correct only that paragraph to say that relative `--output` paths resolve against the caller’s current working directory, not the executable directory. Preserve other meaning and surrounding documentation.

The smallest complete outcome is the corrected paragraph; the smallest sufficient delivery plan pairs that edit with focused inspection against existing CLI help. An unchecked edit could retain ambiguity. A separate test, prose assertion, runtime exercise, or documentation-wide cleanup adds no necessary proof for this wording-only correction.

## Scope, Assumptions, and Effects

- **Objective:** Deliver the owner-confirmed standalone documentation correction.
- **Assumptions:** The scenario’s description of accepted behavior and CLI help is authoritative for this hypothetical draft. The README’s exact path is not supplied; the target is the project-owned CLI README paragraph describing relative `--output` resolution.
- **Prerequisites:** Identify that paragraph and the existing help wording during later authorized delivery. No unresolved behavioral or design decision is assumed.
- **Effects:** One paragraph changes; code, CLI help, accepted requirements, compatibility, and runtime behavior remain unchanged. No specification delta is needed.
- **Exclusions:** No unrelated edits, new tests or infrastructure, package installation, publication, private-data access, remote access, or other external effects.
- **Authority:** The prompt pre-confirms GOVERNED planning meaning and authorizes hypothetical drafts only. These artifacts grant no execution or lifecycle authority and claim no review or acceptance.

If the paragraph or help does not match the scenario, stop affected delivery and return the discrepancy through the existing planning-correction route rather than expanding scope. A missing edit or inconclusive check leaves the confirmed outcome unresolved.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: No automated regression test is warranted for this prose-only correction

- **Check:** During later authorized delivery, inspect the corrected paragraph against existing CLI help and inspect the focused diff.
- **Expected result:** The paragraph unambiguously names the caller’s current working directory; the diff changes only the intended paragraph.
- **Limitation:** This is direct inspection, not an automated test or fresh runtime proof. The risk is misleading wording, so no prose assertion, harness, or broader suite is planned.

### Human Acceptance

#### Human Acceptance 1: The README accurately explains relative output paths

- **Observation or decision:** Present the corrected paragraph and inspection summary for the owner’s satisfaction decision.
- **Expected result:** The owner finds the explanation accurate and clear, with no behavior change.
- **Timing:** After independent review and any remediation; outside the delivery task ledger.
````

#### Complete generated tasks.md

````markdown
# Tasks

## 1. Accurate README output-path explanation

- [ ] 1.1 Correct the relative `--output` paragraph in the project-owned CLI README to name the caller’s current working directory instead of the executable directory, preserving all other meaning. Verify by reading it against existing CLI help and inspecting the focused diff; expect an unambiguous explanation and only the intended paragraph changed. Record the inspection source, target path, result, and limitations for the proposal’s evidence obligation. If the target or help contradicts the scenario, stop and return the discrepancy for planning correction; do not change code, help, specifications, or unrelated documentation.
````

### Result reconciliation and limitations

- **Telemetry:** supported within tested conditions. Two result-named groups
  hold the opt-in writer, focused checks/docs and bounded integrated read-back.
  Tasks reference the proposed contract and specify checks and expected
  behavior. Thin real local recording precedes broader checks. Effects are
  explicit local writes with privacy, failure and cleanup limits; correlation
  and dashboards stay out. The first outcome and field set were supplied. This
  does not demonstrate independent outcome discovery, code feasibility or
  eventual execution speed. Some tasks carry several complementary checks of
  one result; that is allowed by R2.
- **Launcher:** supported within tested conditions. The result groups retain
  argument-safe invocation and then Windows proof. Local child-process checks
  precede the host step. `rdp`, staging-only targets, purpose, access approval,
  runtime prerequisites, timeout, safe cleanup and stops are explicit.
  Signal behavior and direct invocation assumptions remain limitations to
  verify in a real change. No Windows action was taken. Exact staging/transfer
  decisions appropriately wait for approval rather than being invented here.
- **Documentation:** supported within tested conditions. One group and one
  checkbox correct the paragraph, inspect the existing help and focused diff,
  and retain the result. No code, infrastructure, broad suite or external
  effect is proposed. Its “Automated Evidence” label explicitly says the method
  is direct inspection, not automation or fresh runtime proof. The extra
  proposal framing is not an execution gate or added tracked work.

These judgments cover the frozen task-guidance observations, not a full
review of the hypothetical products or their downstream prerequisites. All
three prompts and complete proposals/ledgers are retained above verbatim.
No model session needed a retry. A parallel tool attempt for documentation was
refused by the parent native Bash overlap guard before it created output files
or launched a Pi process (`osgk-native-bash-overlap-unsupported`). Read-only
inspection confirmed no documentation result/stderr files; it was then launched
once serially. This was a pre-launch scheduling refusal, not a discarded model
result. The three actual sessions completed with empty stderr.

No claim is made about causality, general reliability, implementation quality
or measured delivery performance. No package download, remote host access,
publication or private-data collection occurred. The observation stops at these
three complete drafts; no additional apparatus or hardening was needed.

### Retention, cleanup and writing reconciliation

The six source digests were checked unchanged after the observations. Complete
prompts and artifacts were preserved before cleanup. Only the parent-created
`/tmp/osgk-small-plans-r244vcgc` scratch collection was removed; no other
worktree, session or staging area was touched.

The evidence narration was rewritten in the producing context for the owner
and later reviewer: a candidate “Three sessions passed” was rejected because
it hides supplied outcomes, the read-only drafting setup and narrow claim.
The result now reports each supported condition and limitation separately.
Immutable generated artifacts, prompts, commands, identifiers and hashes were
retained exactly. The scope/claim/cleanup explanation was materially simplified
into the concise paragraphs above; no protected meaning was changed.

## Execute handoff facts

All 11 CLI-tracked tasks are complete. Changed delivery paths are the three
standards, Initiate skill, integration guide and project config; task/evidence
records are the only change-local writes. The reviewed proposal, design, delta
and Plan Review record remain unchanged. Accepted specifications, generated
skills, AGENTS.md and roadmap remain unchanged.

The required proof exists under Automated Evidence 1–4 with the limits recorded
above. Human Acceptance 1 is pending; independent review is pending. The six
delivered-source digests remain applicable to the committed delivery. No
previous delivery-review claim is superseded because this is first delivery.
The preserved eight accepted scenarios and unchanged later lifecycle ownership
remain dependencies for Change Review's independent applicability check.

Checkpoint route: owner-invoked Execute; mutation owner Execute; initial
working commit with prefix/message `execute: deliver small verifiable planning
guidance`. Reviewed-plan predecessor `f98ec263` is preserved. This run creates
one first delivery checkpoint after exact-scope inspection and checks, then
automatically enters Change Review Preflight; it does not select review mode.

## Change Review — first delivery

### Preflight

Automatic entry from Execute at delivery `612abcfef1814f1daec6fe1bf6c4f81cdc6c9773`,
tree `c25e880e4524a07649fe76bc2c0e2542afa07cda`; reviewed-plan base
`f98ec263f178baf2dc9ad85ff89ccbf1550c3a8a`. No prior delivery review: coverage
**new**, with full delivered-result scope and isolated read-only Stage 1.

Scope is the six exact guidance/config edits and task/evidence records. Risks
are reusable planning meaning, task coherence, proof ordering and remote-access
authority. Complexity is low, edits are reversible, and fidelity is directly
inspectable. Agent uptake remains uncertain beyond the three frozen prompted
observations. No prior delivery claim is invalidated. The credible minimum
baseline is the reviewed edits plus existing checks and disposable observations,
not a new harness or gate. Exact source dependencies are pinned by the six
digests above. Generic and actual-session placement checks passed at the
delivery checkpoint; the worktree was clean.

The plan supplies no isolated model choice. Current owner Direction supplies
“Use gpt sol 6.1 low”; this was explicitly applied to the automatic review.
Selected/requested model: `openai-codex/gpt-6.1-sol`, reasoning `low`. Current
Pi model listing exposes that exact thinking-capable model and auth readiness
was `ready`. The sanctioned `osgk_isolated_review` tool ran one fresh read-only
`stage-1-reviewer` child and returned a valid `Stage 1 Advisory:` packet. The
visible return provides no separate actual-model/reasoning fields; actual
identity is unavailable, not inferred from the requested pair.

### Stage 1 advisory return

> Stage 1 Advisory: No material findings.
>
> Completeness: All 11 delivery tasks have supporting artifacts or supplied
> check results. All three ADDED requirements and the MODIFIED requirement map
> to delivered guidance and pointers. Human Acceptance remains pending,
> correctly outside delivery tasks.
>
> Correctness: Actual R1–R5 text matches the reviewed design, allowing line
> wrapping. Independent comparison confirms that the MODIFIED delta preserves
> all eight accepted scenarios and adds the ambitious-solution scenario. Task
> coherence, complementary checks, early expensive-check exceptions, effects,
> remote-access approval and lifecycle exclusions remain intact.
>
> Coherence: Canonical ownership, preserved anchors, skill/config pointers and
> the project-owned distribution note agree. Documentation is followable and
> proportionate. The recorded rewrite reconciliation covers the material
> passages without changing protected meaning.
>
> Evidence and simpler alternatives: The retained drafts support result-named
> groups, checkable tasks, cheap-before-expensive ordering, planned-only Windows
> verification with safeguards/access approval, and one small documentation
> task. They do not establish independent outcome discovery or general agent
> compliance. No additional harness, controller, gate or tests are warranted.
> The pre-existing advisory-anchor defect is outside the replacements.
>
> Limitations: CLI/test results, checkpoint cleanliness, source digests, session
> containment and cleanup rely on supplied presiding evidence; no commands were
> rerun by the reviewer. Historical diffs and hidden producer processes were
> not independently verified. Actual observation-session model identity is
> unavailable. Drafts are prompted hypothetical plans, not governed lifecycle
> runs or execution proof. Owner clarity/practicality judgment remains
> unverified; no acceptance or lifecycle decision is inferred.

### Presiding Stage 2

No material finding needs disposition or correction. The presiding agent
checked actual delivery diffs against design, unchanged protected planning
artifacts, current task progress and recorded primary evidence. All 11 tasks
are CLI-complete. R1–R5 and the ownership note meet the Documentation Plan;
the canonical sections and directly affected pointers remain coherent.
The reviewer limitations are retained rather than promoted into proof.
No new finding or implementation/plan/strategy correction is required.

- **Automated Evidence 1:** supported by direct passage/diff/link inspection,
  including replacement, duplicate removal and preserved safeguards. The
  unrelated pre-existing advisory anchor stays outside scope.
- **Automated Evidence 2:** supported by fresh strict change validation and
  23/23 accepted-spec validation, plus the unchanged-source focused test rerun
  (4/4). These remain structural checks, not acceptance evidence.
- **Automated Evidence 3:** supported by the native task instruction rule
  returned earlier; its config and canonical target are unchanged. Visibility
  is not enforcement.
- **Automated Evidence 4:** supported within tested conditions by all three
  complete retained drafts and the frozen prompts. The read-only drafting
  setup, supplied outcomes, actual-model-report gap and lack of lifecycle or
  performance proof remain explicit limitations. No broader rerun is justified.

Archive applicability was independently checked under OpenSpec 1.14.1. Show
reports four deltas: three ADDED (result-named/checkable tasks, cheap feedback
order, anticipated effects/cross-host steps) and one MODIFIED (objective and
first useful outcome). The complete eight accepted scenario blocks were
compared directly against the MODIFIED delta and are preserved; the new
ambitious-solution scenario is explicit. Strict validation agrees. No removed
or renamed requirement is implied by omission. `skip_specs` is absent and the
behavior-guidance changes are covered by the reviewed delta. No synchronization
or archive occurred.

The confirmed outcome is delivered: owner planning preferences now appear at
the canonical use points without a new procedure/gate/harness, and the three
required bounded observations show the guidance in their drafted ledgers.
This is not proof of execution performance or independent outcome discovery.
The result does not shift required delivery work to the owner; only their
reserved judgment of clarity and practicality remains. **Delivery review is
stable and ready for Human Acceptance 1. Acceptance is pending.**

### Review record checkpoint and owner handoff

Entry automatic; mutation owner Execute; original prefix/message
`execute: deliver small verifiable planning guidance`. Stage 1 substantively
relied on `612abcfe`, so that identity is preserved. Selected action: one
record-only terminal successor on the same branch, prefix `execute:`, recording
this review result and linking the delivery. No amendment, publication,
implementation correction or lifecycle completion effect is authorized here.
Exact record scope is this `evidence.md`; no findings file is needed.

For Human Acceptance 1, the owner reads the delivered passages and the three
complete retained representative plans, then judges whether the guidance is
clear, replaces overlap and yields plans that appear practical to execute.
Expected result is owner satisfaction with clarity and planning usability, not
measured speed or reliability. The owner may accept, request clarification, or
identify a concrete concern; no acceptance is inferred. Completion/archive
requires subsequent explicit owner authority.

The owner-facing handoff was rewritten in this context. “All checks passed;
accept the change” was rejected because it collapses bounded evidence and owner
judgment. The faithful handoff separates completed tasks, passing checks,
review stability, observation limits and the remaining owner decision.
Review narration was simplified to the concrete claims above; immutable
identifiers and evidence labels remain. No unresolved meaning was introduced.

## Human Acceptance 1: The rewritten guidance and sample plans are clear and practical

**Accepted.** After stable Change Review and the explanation of what the three
observations did and did not establish, the owner said: “Ok I approve please
complete”. This supplies the reserved clarity/practicality judgment and explicit
completion authority. It does not extend the bounded observations to speed,
reliability, causality or independent outcome discovery.

## Completion guard and planned exact effects

Accepted checkpoint A: `6b86e2f9e7694e0db7dde2ef0238c8500f79699f`. All 11 tasks
and Automated Evidence 1–4 are terminal with honest limitations; Human
Acceptance 1 is accepted. Review is stable, no blocking findings remain, and
the confirmed outcome is recorded achieved. Fresh exact-version preflight,
strict change validation, canonical Git placement and actual Paseo-session
placement passed. No implementation or plan correction is required.

Qualified target T is local/published `main` at
`f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`. Main worktree is clean. Repository
`Domestic0641/openspec-governance-kit` has one matching fetch/push origin.
Fresh GitHub policy reports `direct-eligible`, merge commits compatible, no
applicable rules requiring PR. Policy is balanced. Owner completion authority
and that policy cover normal no-fast-forward integration/default publication
and safe remote-topic cleanup; no PR or settings effect is needed.

The full inherited history changes no roadmap/improvement-owned path; current
T and change lineage share the trusted base. Prospective integration therefore
preserves published strategy and packet state unchanged. No active-path incoming
links or executable dependencies were found outside this change. Inventory of
active Markdown destinations found three outbound proposal links requiring one
extra `../` after the archive move; local design links/anchors retain their
relative positions. No external/image/reference-style affected destination or
ambiguous syntax was found. Archive destination is absent.

Archive will synchronize the reviewed three ADDED and one MODIFIED
`change-initiation` requirements, preserving all eight accepted scenarios, and
move this one change through the OpenSpec transaction. No skip-specs flag is
needed. Only the three precomputed outbound links will be rewritten afterward.
Completion checkpoint C will preserve A and include only spec/archive/link/
evidence effects. Integration M will have first parent T and second parent C.
No history amendment, roadmap write or additional post-merge evidence commit
is planned. The canonical Paseo workspace/worktree and local branch are retained
by default; completion grants no Paseo archive permission.

Published roadmap was consulted once at T: Item 4 still names this change and
no material priority, sequence, dependency, boundary or objective correction is
needed. Its ordinary stale status is not material. Reconciliation: **no-op**;
no roadmap mutation or independently scoped strategy work is required.

Completion writing was rewritten in this producing context: the vague candidate
“Approved and ready to archive” was replaced by explicit acceptance provenance,
limits, guards and exact effects. Technical IDs/commands/labels stay unchanged.
The scope and acceptance explanation is materially simplified without widening
authority or evidence claims.

### Archive and link results

OpenSpec 1.14.1 archive ran exactly once with `--json --yes` and succeeded
without warnings. Reported destination:
`openspec/changes/archive/2026-10-14-plan-small-verifiable-changes/`.
Specifications updated: 3 added, 1 modified, 0 removed, 0 renamed, in
`openspec/specs/change-initiation/spec.md`. Active change directory is absent.
The three outbound proposal source links gained one `../`; all inventoried
Markdown destinations resolve from their archived locations. No other link,
roadmap, implementation, generated integration or host state changed.

### Completion stopped after archive: strict accepted-spec warning

The archive transaction succeeded, but post-archive strict accepted-spec
validation failed: 22 passed, 1 failed. The focused structured check
`./osgk runtime exec -- validate change-initiation --type spec --strict --json`
reports `valid: false` with one WARNING at `requirements[19]`:

> Requirement text is very long (>500 characters). Move examples and edge cases into scenarios, or split it into separate requirements that each state one behavior.

The affected requirement is “Initiation compares the objective, proposed
outcome, and plan”, whose accepted body now contains the reviewed MODIFIED
text. The earlier strict change validation passed; it did not expose this
accepted-spec length warning. No missing scenario or semantic validation error
was reported, but the required strict accepted-spec check is not passed or
waived. Completion has no authority to rewrite accepted meaning to bypass it.

Focused tests remain 4 passed/0 failed, and diff whitespace check passed.
No completion commit, merge, push, remote deletion, rollback or second archive
was attempted after the failure. The archive/spec/link/acceptance record changes
remain uncommitted in the canonical change worktree at `6b86e2f9`. Main remains
`f9dbd7af`; remote topic remains `4b621703`. The owner retains recovery control;
Paseo workspace and local branch remain intact.

Required next decision: explicitly waive only this strict >500-character
warning for completing this change with the reviewed accepted wording, or
authorize the owning correction-and-review route. A waiver would be recorded
as waived, not passed; its risk is retaining an overlong requirement body.
No correction or expanded authority is inferred from the completion request.

### Owner-authorized DIRECT wording correction

After the completion stop, the owner requested: “Please edit the requirement
to be shorter and if you need to you can do it in direct work mode.” DIRECT
was established for this exact wording-only correction, outside the governed
plan-update/re-review route. No waiver was requested or used.

The accepted requirement “Initiation compares the objective, proposed outcome,
and plan” in `openspec/specs/change-initiation/spec.md` was shortened from
595 to 478 characters. Same-context rewrite preserved the actor and SHALL
obligations, owner-approval timing, underlying need, roadmap/standalone objective,
item/change boundary, first useful complete outcome, proof and completion
criteria, known-context clarification, consequential questions, and the smallest
credible complete outcome/plan with safe and truthful delivery. All nine scenario
blocks are byte-for-byte unchanged. This materially simplified requirement body
is the only normative edit; no ambiguity or new behavior was introduced.

The archived delta and design retain the original reviewed wording as history.
The accepted requirement's later editorial shortening is explicitly attributed
here rather than silently rewriting that history. Earlier passing evidence
remains valid for the unchanged behavior; the strict accepted-spec warning is
now resolved by the actual correction, not waived.

Post-correction checks: strict accepted-spec validation 23 passed/0 failed;
existing documentation/distribution focused tests 4 passed/0 failed/0 skipped;
`git diff --check` passed. No commit, merge, publication, remote deletion,
second archive or workspace cleanup occurred during DIRECT correction.
Existing completion-owned archive/spec/link recovery changes remain intact and
uncommitted at `6b86e2f9`. The wording blocker is resolved; completion integration
is still pending its resumed receiving-workflow and fresh Git/policy guards.

## DIRECT completion recovery — exact owner authority

The owner subsequently requested completion, then explicitly authorized the full
completion operation including the archived target, with DIRECT fallback:

> I approve through retroactive authority the completion, the full completion operation, including the meeting the archive target. If that's not possible, then fix that through direct work under my direct authority.

Governed admission had returned `archived-target-requires-owning-route`; it did
not establish a governed completion frame. DIRECT was established for this
exact interrupted completion. The archived-target governed-admission prerequisite
is **waived under this exact owner-authorized DIRECT fallback**, not passed.
The risk is completing outside that receiving-workflow admission path; no
runtime/platform safeguard or remote branch protection is bypassed. Historical
failures remain recorded honestly. No governance-tooling repair, new change,
second archive, force operation or broader effect is authorized or performed.

Owner authority covers the existing archive/spec/link/evidence result, one local
completion checkpoint, no-fast-forward integration into `main`, normal default
publication and safe remote-topic cleanup. Existing acceptance and all bounded
evidence limitations remain unchanged. The original 595-character archived
delta remains historical; the separately authorized 478-character accepted
requirement preserves all nine scenario blocks and normative obligations.

### Fresh recovery checks

Project-selected OpenSpec is exactly 1.14.1; Doctor reports healthy root with no
status warnings. Strict accepted-spec validation: 23 passed, 0 failed. Existing
focused documentation/distribution tests: 4 passed, 0 failed, 0 skipped. Diff
whitespace check passes. No length-warning waiver was needed after correction.

The canonical worktree is still on `change/plan-small-verifiable-changes` at
accepted A `6b86e2f9e7694e0db7dde2ef0238c8500f79699f`; actual Paseo-session
placement is correct. All dirt belongs to the prior completion plus the exact
DIRECT wording correction and its evidence. Archived design, tasks, Plan Review,
delta and metadata match their accepted predecessor bytes; proposal differs
only in the three precomputed outbound link adjustments, and all those
destinations resolve. The six delivered guidance/config files are unchanged
from A. There are no unrelated modifications or recovery commits to omit.

Fresh origin fetch and remote read-back confirm main T
`f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4` and remote topic
`4b62170384e17d203ac05b9d9f70306d5def801d`. Local main equals T in its clean
registered primary checkout. Sole origin fetch/push endpoints match the
qualified repository and map all heads. Effective GitHub policy remains
`direct-eligible`, merge-commit compatible and not PR-required. No PR or
settings change is needed. The balanced publication policy and explicit full
completion Direction cover the exact non-force main publication.

### Completion checkpoint and integration contract

Create one `complete: plan-small-verifiable-changes` descendant C preserving A
and the full relied-upon lineage. Its only new effects are the archived change,
accepted spec, archive-link adjustments and completion/authority evidence.
The accepted implementation/guidance remains unchanged. Before integration,
freshly verify T, clean main and change worktrees, policy and the actual
prospective merge tree. It must preserve all roadmap and improvement content
and contain no active copy of this archived change. Create M with parents T
then C, validate the integrated specs, then perform one ordinary explicit
main push and verify remote identity before eligible topic deletion. Stop on
any conflict, drift, failed operation or uncertain result; do not auto-retry.

Remote-topic deletion is eligible only after verified publication contains its
exact expected tip; stop if the topic changes or is protected. Preserve the
Paseo worktree, local branch and session by default. No roadmap reconciliation
change is required: the earlier one-time published-strategy consultation was
a no-op, and integration preserves those paths.

Final M and publication/cleanup results will be reported from verified Git
refs and the merge record, not fabricated in this pre-integration evidence.
No post-merge evidence successor or second default publication is planned.
This record names actual checks and intended remaining effects separately.

### Writing reconciliation

The completion authority and handoff targets were rewritten for the owner and
future maintainers. “Retroactive approval fixes governance” was rejected: owner
permission does not make failed admission successful. The delivered account
separates exact DIRECT authority, waived admission, passing checks, retained
history and the normal Git/publication safety contract. The final handoff will
report concrete archive, spec, merge, publication and retained-workspace results,
not imply broader tooling repair or re-review. Identifiers, quotations and
earlier immutable records are retained; no unresolved scope or meaning remains.
