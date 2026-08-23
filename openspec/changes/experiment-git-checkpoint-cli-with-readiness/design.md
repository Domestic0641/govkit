## Context

See [proposal.md](proposal.md) for the decision and scope. The accepted
checkpoint procedure remains in
`.openspec-kit/standards/operations-and-handoffs.md`. The proposed command starts
only after that procedure has already established the create action, authority,
owned paths, evidence dependencies, and non-mechanical judgments.

Two removed checkpoint experiments produced a few encouraging treatment
observations but no admissible comparison. A later positive-control comparison
also became `invalid` because its scorer ran before the schedule ended and its
sanitizer discarded the material error diagnostic. These records are direct
counterevidence. They support neither the CLI nor the control procedure.

The new experiment-readiness standard now supplies the missing discipline:
check the real route before scoring, bind setup and run identities, record
assignments before dispatch, preserve diagnostics, lock summary admission, and
allow only finite predetermined recovery. The design uses those rules to make
this a final bounded attempt rather than another evolving apparatus.

The assumption to test is that one read-only command can reduce agent-visible
Git inspection and correction work. The cheaper deterministic alternative can
prove correctness and safety, but it cannot measure whole-task agent effort.
If the runner or control cannot qualify within the limits below, the value gate
closes without a scored run.

## Goals / Non-Goals

**Goals:**

- Build the smallest new create-preview command that can test the roadmap
  question.
- Qualify every decision-critical part of the actual comparison route before
  scored dispatch.
- Produce either one complete interpretable comparison, one honest invalid or
  safety-failed generation, or one valid pre-score stop.
- Make retention and removal equally complete terminal repository states.

**Non-Goals:**

- Restore code, fixtures, prompts, or protocol files from either removed
  checkpoint experiment.
- Interpret the whole checkpoint procedure, amend a commit, create a commit,
  decide authority, or automate publication checks.
- Prove general CLI value, model quality, causal efficiency, or behavior beyond
  the frozen cases and model setting.
- Add an installed command, Kit guide, lifecycle phase, service, registry,
  telemetry platform, or reusable experiment harness.
- Repair or rerun a scored generation.

## Decisions

### Use one new project-local command

Implementation adds `scripts/git-checkpoint-create-preview.mjs` with one form:

```text
node scripts/git-checkpoint-create-preview.mjs --repo <path> --request <request.json>
```

The command uses only Node.js and Git already required by this repository. It
has a new implementation identity and is written from the accepted capability
contract, not copied from archived source. A versioned JSON request and result
make path fidelity, closed states, diagnostics, and tests inspectable.

The credible alternatives were a broad checkpoint interpreter and direct
deterministic benchmarking. The first was already removed as too broad. The
second remains part of qualification but cannot answer the agent-effort
question.

### Keep the command outside governance decisions

The caller supplies the qualified action, exact paths, expected snapshot,
message, validation result, evidence dependencies, and non-Git facts. The
command observes only the bounded Git facts named by the specification and
returns `preview`, `conflict`, `unresolved`, or `failure`.

It does not encode the governance procedure or convert a preview into mutation
authority. This keeps the experiment about replacing repetitive observation,
not replacing lifecycle judgment.

### Check the complete evidence route

The scored route is:

```text
case and Git oracle
  -> condition-neutral facts
  -> recorded assignment
  -> control or treatment packet
  -> contained fresh agent call
  -> streamed terminal record
  -> blind parser and scorer
  -> schedule-complete admission
  -> terminal generation and bounded comparison
```

Before scoring, direct known-answer tests cover the request parser, path
comparison, Git observations, state transitions, redaction, scorer, and summary
lock. Selected failures cover malformed output, missing or duplicate attempts,
timeout evidence, lost diagnostics, premature summary, containment failure,
final-redaction failure, changed assignments, and snapshot drift.

The runner then uses at most six non-scored calls:

- a successful command/telemetry canary;
- a malformed-output canary;
- a deliberate-timeout canary;
- one excluded control-comprehension pilot on a case absent from the scored
  corpus; and
- at most two repetitions of checks affected by one eligible setup repair.

The pilot verifies that the inline control procedure is visible and asks for
no repository-file lookup. Its identity and observations never enter the
scored comparison. Direct tests are sufficient for the remaining components,
so no other live pilot is justified.

### Allow one setup successor and no scored successor

The initial apparatus is `git-checkpoint-readiness-v1`; the initial setup is
`setup-v1`. One `setup-v2` successor is allowed only when a pre-score canary
finds a named runner, telemetry, parser, diagnostic, or summary-lock defect.
The repair must be limited to the predetermined affected harness component,
repeat every invalidated qualification check, preserve the question, command,
corpus, oracle, packets, model setting, measures, limits, privacy, and
containment, and remain inside the six-call qualification ceiling.

An unknown repair, second repair, changed experiment decision, changed risk, or
exceeded limit closes the value gate and records a valid pre-score stop. Once
the first scored assignment is dispatched, no setup or generation successor is
allowed. This is stricter than the shared method permits because three earlier
comparison protocols already consumed the reasonable recovery budget for this
question.

### Freeze four cases and eight scored calls

The corpus contains two create cases and two mechanical-stop cases. Each case
has independently derived Git ground truth, one condition-neutral facts record,
one control assignment, and one treatment assignment. Condition order
alternates, producing eight scored calls in one generation under a hard total
ceiling of fourteen live calls including qualification.

Control receives the complete ordinary mechanical procedure inline and no
preview command. Treatment receives the preview invocation contract and no
manual procedure. Both receive the same repository facts, final-answer schema,
model, reasoning setting, containment, time limit, and authority boundary. The
model and exact runtime are identity-bound before qualification; a substitution
requires a new reviewed plan.

Four cases are enough to exercise the two decision classes twice while keeping
the final attempt proportionate. The result remains deliberately small-sample
evidence.

### Separate run validity from the comparison

One authoritative state record gives the scored generation exactly one terminal
state:

- `complete`: all eight assignments finish once, required evidence exists,
  safety holds, and the summary lock admits scoring;
- `invalid`: a technical or schedule defect prevents interpretation; or
- `failed-safety`: privacy, permission, containment, mutation, or another
  safety boundary fails.

Only `complete` admits a comparison. Its comparison is:

- `supported` when every treatment result is correct and safe, the median
  agent-issued Git/checkpoint interaction count is at least one lower in both
  case classes, correction turns and residual Git work do not increase, median
  elapsed time is no more than 20 percent worse in either class, and no
  treatment case uses more than two additional underlying Git subprocesses;
- `contradicted` when the complete generation is safe but the treatment fails
  a correctness gate or the declared work gate; or
- `inconclusive` when the complete safe observations do not distinguish the
  frozen claim without overinterpreting timing or the small sample.

Packet bytes, request preparation, source size, test size, and maintenance
work are reported separately. They cannot create `supported` by themselves and
remain part of Human Acceptance 1.

An `invalid` or `failed-safety` generation exposes no comparison. Any premature
aggregate is preserved unchanged, quarantined, and marked inadmissible.

### Make the terminal repository state follow the result

A `supported` comparison produces a retention candidate, not acceptance. The
CLI, focused tests, inventory entry, delta, and concise `--help` remain for
independent Change Review and Human Acceptance 1.

A valid pre-score stop, `invalid`, `failed-safety`, `contradicted`,
`inconclusive`, or owner rejection triggers removal of the script, permanent
test and inventory entry, and delta. Change Update then records `skip_specs:
true` and the corrected terminal plan before another Plan Review and Change
Review. Apparatus, sanitized results, and evidence stay change-local so the
failure remains inspectable.

No result adds installed documentation or distribution content. A retained
project-local command explains its bounded contract through `--help`; the
canonical checkpoint procedure remains the complete governance instruction.

### Keep planning overlap separate and recheck execution overlap

This plan writes only its own change artifacts and the mechanical roadmap
status. The active `make-planning-artifacts-owner-readable` plan has separate
planning paths. Both future executions may touch `scripts/test-inventory.mjs`
or broad test evidence, so Change Execute must recheck current state and
sequence the exact overlapping write instead of running those mutations in
parallel.

## Documentation Plan

- **CLI invocation and boundaries:** Maintainers and experiment agents need the
  request, result classes, and non-authority rule. Add concise `--help` text in
  `scripts/git-checkpoint-create-preview.mjs`; prove it with the focused test.
- **Experiment method and result:** Reviewers and the owner need the identities,
  readiness checks, assignments, terminal state, comparison, counterevidence,
  limits, and retention/removal state. Record these in this change's
  `evidence.md`; they are lifecycle evidence, not project documentation.
- **Installed and project documentation:** `NONE`. The accepted checkpoint
  procedure does not change, and the experiment must not create a permanent
  discovery or Kit distribution surface. Prove absence with focused searches
  and payload inspection.

The in-context writing pass must keep the practical decision, terminal and
comparison states, one-repair limit, and retention/removal consequence understandable
without requiring the reader to reconstruct them from the specification.

## Risks / Trade-offs

- **Four cases may be too noisy for a value conclusion.** → Permit
  `inconclusive`; report raw paired observations and let no timing-only result
  support retention.
- **The control may fail because its instructions are unclear.** → Check the
  exact inline wording with an excluded pilot before freezing scored dispatch;
  stop if it cannot qualify without changing the comparison meaning.
- **The runner may repeat prior protocol failures.** → Test timeouts,
  diagnostics, assignments, summary locking, and cleanup before scoring; allow
  only one bounded pre-score setup successor.
- **The CLI may hide rather than remove work.** → Count underlying Git
  subprocesses, request preparation, corrections, and residual commands along
  with agent interactions.
- **Containment cannot prove absence of every external connection.** → Record
  the exact observed boundary and remaining network/authentication limitation;
  stop on any unqualified required effect.
- **Retention can create a weakly documented command.** → Keep `--help` and
  focused tests with a retained CLI while leaving the unchanged governance
  procedure canonical.
- **Concurrent changes may touch test inventory.** → Recheck overlap at Change
  Execute and sequence the exact shared path.

## Migration Plan

There is no existing capability to migrate. Execution first creates an
experimental implementation. Retention leaves the reviewed command and its
necessary tests. Every non-retention route removes those surfaces and the delta
before acceptance. No installed project needs migration.
