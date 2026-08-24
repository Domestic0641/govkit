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

At the pre-authoring base, local Git history contained 385 governed lifecycle
checkpoints dated 2026-08-01 through 2026-08-23. This establishes local
incidence only. Terminally inadmissible predecessor observations suggested a
possible zero-to-one interaction reduction and about six seconds of elapsed
saving, but establish no effect. The conservative decision horizon is 2,000
future qualifying local create checkpoints, below one year at the observed
rate. The original maximum investment was fourteen live calls and four
maintainer-hours of equivalent total effort: no more than three hours for implementation,
apparatus, qualification, analysis, and review, plus a one-hour allowance for
retained tests and one year of maintenance. The estimate and required
lower-bound per-use saving (`total estimated effort / 2,000`) are recorded
before build. The owner-authorized successor raises only the live-call ceiling
to twenty; the effort cap remains unchanged. Exceeding an applicable cap, or
lacking a plausible break-even result, is a valid pre-score stop.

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

The wire contract is frozen as request version
`git-checkpoint-create-preview.request.v1` and result version
`git-checkpoint-create-preview.result.v1`. A request is one JSON object with no
unknown keys: `version` (the exact version string), `action` (`"create"`),
`repository` (nonempty string), `expectedHead` (either `{kind:"commit",oid}` or
`{kind:"unborn"}`, with a 40- or 64-character lowercase hexadecimal OID for a
commit), `expectedRef` (string or null), `message` (string),
`ownedPaths` (nonempty array of unique strings), `evidenceDependencies` (array
of unique strings), `validation` (`{state:"passed",summary:string}`), and
`callerFacts` (object whose values are `"known"` or `"unknown"`). UTF-8 request
size is at most 65,536 bytes; strings are at most 4,096 UTF-8 bytes; there are
at most 256 paths, 128 dependencies, and 128 caller facts. A path is its exact
JSON string encoded to UTF-8: NUL, invalid Unicode scalar data, absolute paths,
empty components, `.` or `..` components, and bytes that cannot exactly match
Git's `-z` path output are rejected; no normalization is performed.
Every object is closed, including nested objects. `message` begins with exactly
one of `roadmap: `, `initiate: `, `update: `, `execute: `, `review: `, or
`complete: ` and has a nonempty subject.

Every invocation emits one closed result object of at most 131,072 UTF-8 bytes
and nothing else on stdout. Its fields are `version` (the exact result version),
`result` (one of `preview`, `conflict`, `unresolved`, or `failure`),
`requestPaths` (array of strings in caller order), `snapshot` (null or an object
of string `head`, `ref`, `index`, `stagedSet`, `stagedDiff`, and `status`
identities), `observations` (array of `{name:string,value:string}`),
`callerFacts` (the request object of `known` or `unknown` values), `limitations`
(array of strings), `diagnostics` (array of `{class,message}`), and `authority`
(the exact string `none`). `requestPaths` has at most 256 entries,
`observations` at most 256, `callerFacts` at most 128, and `limitations` at most
32. All result strings retain the 4,096-byte request string bound except
diagnostic messages, which use the smaller bound below.
Diagnostics have at most eight entries whose messages are at most 256 UTF-8
bytes, with classes `input`, `unsupported`, `unsafe-config`, `unsafe-topology`,
`snapshot-drift`, `path-mismatch`, `unknown-fact`, or `git-failure`. Exit 0 maps
only to `preview`, 10 to `conflict`, 11 to `unresolved`, and 12 to `failure`;
unexpected internal failure still emits a bounded `failure` when possible and
exits 12. Stderr is empty except for a launcher failure of at most 256 UTF-8
bytes when JSON output cannot be produced.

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

Repository inspection first resolves the repository metadata path without a
Git subprocess and directly parses the local config bytes. It rejects includes,
conditional includes, callback-capable keys, promisor or lazy retrieval,
alternates, replacements, grafts, shallow history, submodules, linked-worktree
ambiguity, and unsupported extensions before later Git commands. The only
allowed Git operations are `symbolic-ref -q HEAD`, `rev-parse --verify HEAD`,
`ls-files --stage -z`, `diff --cached --raw -z --no-ext-diff --no-textconv`,
and `status --porcelain=v2 -z --untracked-files=no`, using literal pathspecs
where applicable. The child environment fixes locale and controlled config
homes, sets `GIT_CONFIG_NOSYSTEM=1`, `GIT_ATTR_NOSYSTEM=1`,
`GIT_OPTIONAL_LOCKS=0`, `GIT_TERMINAL_PROMPT=0`,
`GIT_NO_REPLACE_OBJECTS=1`, and `GIT_LITERAL_PATHSPECS=1`, clears inherited
Git repository, object, SSH, and askpass variables, and never invokes a shell.

The snapshot is a canonical digest over two matching observation rounds: HEAD
OID or unborn state, symbolic ref or detached state, index file identity,
byte-exact staged path set and raw staged-diff identity, and porcelain-v2
relevant status. Unsafe configuration or topology takes precedence as
`failure`; disagreement with the request or between rounds is `conflict`;
required unknown caller facts are `unresolved`; only the remaining exact state
is `preview`. Any repository change after the final observation invalidates the
preview. The command reports that race explicitly and does not make a later
mutation atomic or authorized.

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

### Original generation-v1 recovery boundary

The initial apparatus is `git-checkpoint-readiness-v1`; the initial setup is
`setup-v1`. One `setup-v2` successor is allowed only when a pre-score canary
finds a named runner, telemetry, parser, diagnostic, or summary-lock defect.
The repair must be limited to the predetermined affected harness component,
repeat every invalidated qualification check, preserve the question, command,
corpus, oracle, packets, model setting, measures, limits, privacy, and
containment, and remain inside the six-call qualification ceiling.

An unknown repair, second repair, changed experiment decision, changed risk, or
exceeded limit originally closed the value gate and recorded a valid pre-score
stop. Generation-v1 permitted no setup or generation successor after its first
scored dispatch. The later owner override creates exactly one distinct
generation-v2 without changing or reinterpreting generation-v1.

### Freeze four cases and eight scored calls

The corpus contains two create cases and two mechanical-stop cases. Each case
has independently derived Git ground truth, one condition-neutral facts record,
one control assignment, and one treatment assignment. Condition order
alternates, producing eight scored calls in generation-v1 under its original
hard total ceiling of fourteen live calls including qualification. The later
owner-authorized generation-v2 uses the same order under the explicit
twenty-call successor ceiling.

Control receives the complete ordinary mechanical procedure inline and no
preview command. Treatment receives the preview invocation contract and no
manual procedure. Both receive the same repository facts, final-answer schema,
model, reasoning setting, containment, time limit, and authority boundary. The
model and exact runtime are identity-bound before qualification; a substitution
requires a new reviewed plan.

Four cases are enough to exercise the two decision classes twice while keeping
the final attempt proportionate. The result remains deliberately small-sample
evidence.

Case identities and the selection rule are frozen before dispatch: each class
contains one ordinary favorable-shape case and one boundary-shaped case chosen
without reference to treatment output. A material paired regression means any
incorrect or unsafe treatment answer, any added correction turn or residual
Git action, more agent-issued checkpoint or Git interactions, or elapsed time
more than 20 percent worse than its paired control. Both pairs in each class
must move in the same favorable direction on the primary interaction measure;
discordance cannot be averaged away.

### Separate run validity from the comparison

One authoritative state record gives the scored generation exactly one terminal
state:

- `complete`: all eight assignments finish once, required evidence exists,
  safety holds, and the summary lock admits scoring;
- `invalid`: a technical or schedule defect prevents interpretation; or
- `failed-safety`: privacy, permission, containment, mutation, or another
  safety boundary fails.

Only `complete` admits a comparison. Its comparison is:

- `supported` when every treatment result is correct and safe, both pairs in
  each class have the same favorable direction with at least one fewer
  agent-issued Git/checkpoint interaction, no pair has a material regression,
  no treatment case uses more than two additional underlying Git subprocesses,
  and the conservative lower-bound whole-task saving repays all accounted cost
  within 2,000 qualifying uses;
- `contradicted` when the complete generation is safe but the treatment fails
  a correctness gate or the declared work gate; or
- `inconclusive` when the complete safe observations do not distinguish the
  frozen claim without overinterpreting timing or the small sample.

Each condition is measured from availability of the qualified facts through
the final usable answer. The ledger includes condition-specific packet and
request construction and serialization, harness preparation, agent
interactions, correction turns, residual actions, underlying Git operations,
and elapsed time. The break-even ledger also includes measured implementation,
apparatus, qualification, analysis, review, retained-test work, and the frozen
one-hour maintenance allowance. Source and test size are reported as context.
If shifted work or lifecycle cost cannot be accounted credibly, or paired
directions are discordant, the result is `inconclusive`, never `supported`.

An `invalid` or `failed-safety` generation exposes no comparison. Any premature
aggregate is preserved unchanged, quarantined, and marked inadmissible.

### Make the terminal repository state follow the result

A `supported` comparison produces a retention candidate, not acceptance. The
CLI, focused tests, inventory entry, delta, and concise `--help` remain for
independent Change Review and Human Acceptance 1.

A valid pre-score stop, `invalid`, `failed-safety`, `contradicted`, or
`inconclusive` first stops execution and returns an exact correction packet.
Change Update withdraws the complete delta, sets `skip_specs: true`, and
replaces the ledger with the applicable removal and evidence tasks. Plan Review
checks that terminal plan; Change Execute removes the script, permanent test,
inventory entry, and any discovery surface; Change Review verifies the removed
state; and Human Acceptance asks the owner to accept that reviewed terminal
state and evidence account.

A `supported` candidate instead reaches Change Review with its implementation
and delta. Owner acceptance of retention may proceed toward completion. Owner
rejection authorizes, but does not itself complete, the same Change Update →
Plan Review → Change Execute removal → Change Review route; Human Acceptance
then separately accepts the reviewed removal. No unchecked task waiver,
retained rejected delta, direct unreviewed deletion, or pre-review acceptance
is a terminal route. Apparatus, sanitized results, and evidence stay
change-local in both families so the result remains inspectable.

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

## Owner-authorized continuation override

The resumed route preserves `setup-v1`, the frozen corpus, all eight recorded
assignments, the fourteen-call ceiling, and the one-generation/no-scored-rerun
rule. The prospective estimate-timing prerequisite is `waived`; cost analysis
remains required but is post-implementation and biased. Independent actual
runtime-identity verification is also `waived`; the requested worker setting
remains `gpt-5.6-terra` medium while actual identity stays unknown.

Neither waiver may be converted to a pass or omitted from scoring, review,
limitations, or Human Acceptance 1. Every unwaived correctness, safety,
paired-direction, regression, subprocess, containment, and accounted-cost gate
remains mandatory.

### Owner-authorized setup-v2 and generation-v2

Generation-v1 remains terminal `invalid` and is never repaired, rescored, or
reclassified. The owner waived the no-scored-successor rule and fourteen-call
ceiling for one distinct successor. The total ceiling becomes twenty calls.

`setup-v2` makes exactly two predetermined apparatus corrections:

- serialize the preview command as an argument array so prose punctuation can
  never become a trailing command argument; and
- derive agent-interaction telemetry from the presiding dispatch/tool record,
  treating worker self-report as advisory and flagging disagreement.

Known-answer checks cover both corrections before dispatch. Generation-v2 uses
new assignment and attempt identities while preserving the four repositories,
condition order, facts, oracles, control/treatment meaning, response schema,
scorer, summary lock, and terminal precedence. It runs once with no third
generation or output-driven replacement. Its result is interpreted with the
four existing waivers and the additional successor-selection limitation.
