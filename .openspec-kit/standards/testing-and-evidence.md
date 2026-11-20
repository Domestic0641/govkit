# Testing and evidence

Use this standard when planning validation, adding tests, collecting evidence,
or deciding whether work is complete.

## Choose evidence by risk

- Begin with the claim that must be proved and the failure or regression risk
  that could make it false.
- Add or require an automated test only when it demonstrably reduces that named
  risk, protects a contract or decision, and earns its implementation and
  maintenance cost.
- Do not test for test count, coverage, ceremony, or apparent rigor.
- Do not preserve low-value tests merely because they already exist; identify
  misleading or burdensome tests for scoped removal or follow-up.
- Use focused inspection, static checks, a real repository or integration,
  runtime observations, or human confirmation when they provide stronger or
  cheaper evidence for the claim.

### Select the least elaborate faithful method

Select evidence by the parent decision it must resolve. Use this as the default
escalation order. Choose the least elaborate safe method that can answer the
claim faithfully:

1. accepted evidence or current-state inspection;
2. a focused deterministic or static check;
3. a bounded real-use or operator smoke observation;
4. an affected integration check;
5. a synthetic fixture or harness; and
6. a controlled scored experiment.

For claims that agent behaviour changes, or is preserved, when agent-facing
instructions or documentation change, methods 1–2 alone suffice only when
they faithfully prove the claim; otherwise apply [live behaviour checks](#check-agent-behaviour-live).

This order never permits omission of prerequisite safety, permission, privacy,
correctness, recovery, release, or integration checks. A named shared-runtime,
release, destructive-recovery, migration, security, or permission risk still
receives the broader proof required by its contract. Controlled scoring is
appropriate only when a practical decision requires comparison or causal
attribution that cheaper faithful methods cannot answer. Uncertainty, agent
involvement, reproducibility, available apparatus, or the ability to write a
scorer does not independently justify it.

When a plan proposes material proof machinery—a fixture system, validator or
scorer infrastructure, controlled protocol, dedicated proof venue, broad
integration or release validation, or an evidence-specific persistent,
configuration, privileged, build, backup, or recovery surface—its existing
Evidence and Acceptance Plan includes a **Proof Method Gate**. Record:

- the decision-bearing claim and selected method;
- cheaper faithful alternatives considered;
- proof-owned surfaces introduced;
- prior evidence and assumptions actually invalidated; and
- the condition to stop or reframe the method.

Ordinary focused tests do not require this expanded explanation, and the gate
is not a new artifact or lifecycle phase.

### Reset proof work when it stops advancing the parent decision

Before further hardening, reassess the method when material evidence shows
that proof has become a workstream without producing new decision-bearing
evidence. Warning evidence includes repeated setup-only corrections, repeated
failure before the decision-bearing action, material proof-specific code or
fixtures, durable proof support, broad reruns without a newly exposed shared
risk, review findings that keep enlarging the mechanism, substantial effort
without new evidence, or owner feedback that proof displaced the outcome.

Identify the unresolved parent decision, evidence actually gained, whether the
next correction directly approaches the decision-bearing action, whether a
cheaper direct, sequential, diagnostic, or integration observation is now more
faithful, and whether to continue, simplify, stop, split, or seek explicit
promotion. Retries and escalation follow the [recovery standard](recovery.md).
Moving past a setup failure can be recovery progress without yet producing
decision-bearing evidence. This reset separately assesses whether cumulative
proof work still advances the parent decision. Sunk effort supplies no authority
to continue.

Reuse broader evidence while its code basis, assumptions, and covered claims
remain unchanged. Rerun it only for a named affected shared risk or an
invalidated assumption, and record the reuse or invalidation rationale in the
ordinary evidence record; do not create an evidence-lease system.

## Keep tests and verification proportionate over time

This section covers tests and their apparatus: fixtures, mocks, snapshots,
harnesses, and temporary or canary repositories. Count their whole burden
(building, setup, running, diagnosis, cleanup, maintenance), not only run
time, and match each explanation to the behaviour's importance and burden.
[Choose evidence by risk](#choose-evidence-by-risk) already decides when a
test earns its cost, when to retire one and when a broad rerun is needed.
Each test proves a named claim that no other test already proves, at the
cheapest level that proves it faithfully; a costlier level needs a stated
reason. For a materially expensive group of related tests, record its claim and
recurring risk, distinct value, cheapest faithful level, total burden,
trigger, and when to narrow, merge, run less often or retire it. Investigation
apparatus is disposable unless that record supports keeping it; keep only the
smallest focused check a durable contract needs. Beyond the contract below,
require no registry, score, quota, per-test form or change to every group;
the contract's review-threshold reason is the only per-test record.

### Declare a test-suite contract

A project with an automated test suite declares these limits in its testing
guidance. This is guidance: the project's own runner or check enforces it, and
no Kit workflow checks it, with two exceptions (both below): Change Complete's
large-test disposal, and the reviews' use of the review threshold. It fixes which limits exist; the project measures
and chooses every number (the Kit source repository's are an example only).

- **Sizes.** Each test is *small* (in-process: no subprocess or network),
  *medium* (local subprocesses, temporary repositories) or *large* (anything
  heavier, such as network access or end-to-end runs).
- **Lanes.** The *change lane* runs small and medium tests for every change.
  Large tests run only in a separately triggered *slow lane*.
- **Budget and timeout.** Each size has a per-test budget and each lane a
  wall-clock budget, measured on a named reference machine. Each timeout is
  about twice its budget, or a stated per-size floor if that is higher. Only a
  timeout fails a run; time over budget is reported. Check what the runner's
  timeout bounds: it may cover more than one test (Node's `--test-timeout` also
  bounds each file).
- **Limits list.** One checked-in list names each existing test or file
  allowed over a default, with its measured limit or exemption and reason.
  New tests meet the defaults.
- **Only down.** An ordinary change may only lower or remove limits and
  entries. To raise a limit, add an entry or widen an exemption, first get an
  explicit owner-approved planning decision that records the reason and the
  measurement. Until then, make no such edit and do not skip or weaken the
  project's limit check.
- **Review threshold.** The project chooses a per-test time, below its size
  budgets, above which a test needs a recorded reason, and states what a
  reason must contain. One reason may cover a file or shared fixture when it
  is the same for all its tests. The project's
  check names each new or changed test over the threshold that has no reason,
  from recorded measurements. The threshold triggers review; it never fails a
  run on elapsed time. Plan Review, Change Execute and Change Review apply the
  project's declared per-test criteria to every test a change adds or changes.
- **Lowest runtime.** Run the change lane on the lowest runtime version the
  project supports.
- **Failure reporting.** The project's declared test command names each
  failure in its last output lines and prints the path of its full log.
- **Large-test disposal.** Before the practice archive, Change Complete deletes
  each large test the change added, unless the plan named it as the route's one
  allowed large test. It also removes the deleted file's size and limits
  entries. A plan names its allowed large test with the proposal line
  `Allowed large test: <path>` (exact path). The evidence records the commit
  that held each deleted test.
- **Slow-lane result record.** Required only of a project that has large
  tests. It records the commit, pass or fail, duration, machine and known
  failures. The Kit does not say where the slow lane runs.
- **Release rule.** Required only of a project that has both large tests and a
  release process: the slow lane runs before each release and its result
  record is kept. Size limits, the lane timeout and large-test disposal apply
  to every project.

### Share the host test lock

This applies when a project's heavy test runs share a host with other
projects. A project that never shares a host need not add the lock. On a host
without `flock` (for example Windows or macOS) the run warns once and
continues uncoordinated. Like the contract, this is guidance the project's
own runner enforces; the Kit source repository's
`scripts/host-test-lock.mjs` is a design reference, not Kit payload.

- **Heavy runs only.** The change lane, the integration check and completion
  or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers,
  single files and ad-hoc runs do not. Agents never wrap a command in `flock`
  by hand.
- **Short holds.** A test group is one runner invocation bounded by its own
  declared timeout. One hold covers at most one test-group run. A check made
  of several groups releases the lock between groups. Holds never expire
  automatically.
- **Blocking waits.** A run waits for the lock by blocking, never by polling.
  Waiting, including between a check's groups, never counts toward lane or
  group time.
- **Shared details.** A separate holder process, which test processes do not
  inherit, holds the lock with `flock`. The holder writes
  `/tmp/host-test.lock.note` as JSON with `checkout`, `branch` and
  `startedAt`, which a waiting run names. A holding run sets
  `OSGK_HOST_TEST_LOCK=held` for its children, and a nested run that sees it
  does not wait again.

### Run the project's declared pre-integration check

This subsection owns the pre-integration check rules. Change Complete runs the
check; Change Execute and Change Review handle its failures. Each states only
its step and links here. Adoption guidance is in
[Declare a pre-integration check](../docs/pre-integration-check.md).

**Declaration.** A project may declare one check in the committed file
`.osgk/integration-check.yaml`:

- `version` must be `1`;
- `command` is a non-empty list of argv strings, run directly with no shell;
  a project that needs several steps points it at its own script;
- `timeout` is optional positive whole seconds, default `300`, maximum `600`.
  The timeout excludes the time the command spends waiting for the host test
  lock, as reported through the wait file below.

Any other key, a missing or wrong version, an empty or non-string command, an
out-of-range timeout or unparseable YAML is `invalid-declaration`, not
"nothing declared". A timeout above `600` is `invalid-declaration` with the
reason `timeout-above-ceiling`, which names the migration step in [the upgrade
notes](../docs/pre-integration-check.md#upgrade-notes). The declaration is read
from the tree being checked: the index without `--ref`, the named commit with
it.

**Run.** `./osgk integration-check run [--ref <commit>]
[--declaration-from <commit>] [--json]` prints one record: status, checked tree
id, declaration digest, command, exit code, duration, sanitized output tail
(last 40 lines, at most 4000 characters, control characters removed), the
seconds waited for the host lock (`lockWaitSeconds`) and a reason when not
`pass`.

- Without `--ref` it runs in the current checkout, which must have no unstaged
  change or untracked non-ignored file, and reports the index tree.
- With `--ref` it runs in a temporary detached worktree of that commit outside
  the repository, removes the worktree after pass, fail or timeout, and reports
  that commit's tree.
- The helper puts the path of a fresh temporary file in `OSGK_LOCK_WAIT_FILE`
  in the command's environment. The command writes the total seconds it has
  spent waiting for the host test lock: completed waits as a number, plus
  `waiting-since <epoch-ms>` while a wait is in progress. When the timer fires
  the helper reads the file and, if the timeout plus those seconds is still
  ahead, sets the timer again; it never polls. A missing, unreadable or
  malformed file counts as no wait, so plain wall-clock time applies. The
  extension has no cap.
- `--declaration-from` reads the declaration from another commit and runs it in
  the `--ref` tree.

Only exit `0` within the timeout is `pass`. Running past the timeout is
`timed-out`. A non-zero exit, start failure or dirty checkout is `fail`; a dirty
checkout runs nothing. The helper exits `0` for `pass` and `none-declared` and
non-zero otherwise.

**Gate position.** Change Complete gates the archive on this check, so a
delivery defect is found while the change is still active and Change Execute can
correct it.

- Before the real archive: once the practice archive and its strict validation,
  whitespace and merge checks pass, Change Complete runs
  `openspec-archive-rehearsal.mjs --run-integration-check`. The helper checks the
  merged tree on top of the real `T` commit: its temporary worktree's `HEAD`
  stays `T` while its index and files hold the merged tree, so no commit is
  created and nothing gets a ref. It runs the declaration found in `T` and, when
  the change branch holds a different or newly added declaration, that one too,
  and reports `integrationCheck` with the checked tree id, `T`'s commit id, each
  declaration's commit id and digest, and each run's record. Nothing in the real
  repository changes and the worktree and its metadata are removed.
- At the pre-integration step: after the completion checkpoint `C`, Complete
  computes the exact tree integration will produce and runs the check there,
  unless the helper reuses the pre-archive pass under the four conditions in
  **Rerun** below.

**Which workflow runs it.** Change Complete only, as the gate above, and it
requires every run to pass. Change Execute does not run it, in a first delivery
or a fix round. Before its checkpoint it runs the tests that cover what it
changed and records them in `evidence.md`. After a Complete-returned failure it
reruns the failing part the record names, or runs targeted tests and records the
limitation when the record names none. When the failing step the record names is
the whole declared command, it reruns only the failing tests the output names,
or takes the targeted-tests path when it names none. Change Review does not run it or check a
run record.

**Failure routing.** A `fail`, `timed-out` or `invalid-declaration` result makes
no archive, link, specification, roadmap or integration effect, and its full
result is recorded.

- Before the real archive the change stays active. Complete restores any prepared
  roadmap file to its preparation-entry bytes, verifies the restoration, records
  the full result in the active `evidence.md`, and stops.
- Routing: a failing or timed-out command or an invalid declaration held by the
  change branch is a delivery defect returned to Change Execute. An invalid
  declaration held only by `T`, with no change-side edit, is a
  project-configuration stop for the owner. After Execute corrects the defect,
  review of the new delivery follows the stale-review rule, and Complete reruns
  the practice archive and the gate from the start.
- After the real archive the recovery rule below applies.

**Rerun.** Complete saves the practice archive's JSON outside the repository
and passes it to the helper (`--ref <throwaway> --practice <saved>`) at the
pre-integration step, on a throwaway two-parent commit with no ref. The helper
reports `reused` and runs nothing only when all four hold: the practice run
passed (and its saved tree listing rebuilds its tree id); the integration target
`T` is unchanged; the declaration digests are the same; and the integrated tree
differs from the practice tree only in this change's archived `evidence.md` and
`evidence/` files. Otherwise it runs the check on the integrated tree and states
the first condition that failed. Only a pass is reused: a waiver never carries
over. A project whose check reads change evidence, `HEAD`, history, refs, time or
the environment sets `reuse-practice-pass: false` in its declaration. Complete
records a reused result as `pre-integration check: reused from <practice tree
id>` with the integrated tree id and the reason, never as a pass, and records any
other result with the reason reuse did not apply. It integrates only a tree whose
result passed, was reused or carries an exact waiver.

**Waiver.** Only an exact owner override under the shared rule may continue past
a failing check. The waiver names the change, the failing result, the checked
tree id and the risk. The workflow discloses the failure and risk, records
`pre-integration check: waived` with that tree id, and never records or describes
a pass. A waiver covers that result on that tree only: a rerun on a different
tree is a separate result, and its failure needs its own exact waiver.

**Recovery for an already-archived change.** When the check fails for a change
already archived on its own unintegrated branch, including one archived by an
earlier Kit version and a failed pre-integration rerun, Complete performs no
further archive, link, roadmap or integration effect and implements nothing. It
commits `complete: recovery checkpoint after pre-integration check failure for
<name>`, records a stop of kind `pre-integration-check` in the archived
`evidence.md`, and names the correction route and the owner waiver. Change
Execute then changes implementation files only, appends the correction and a
passing rerun of the failing part to the archived `evidence.md`, and checkpoints; Change
Review checks that correction and records its finding in the archived
`evidence.md`; Complete resumes at the pre-integration step with the correction's
descendant as `C`. Neither workflow edits `.osgk/integration-check.yaml` in that
mode without the owner's exact approval, and a fix that would change accepted
meaning needs a new change. Unarchiving stays forbidden.

**No declaration.** Nothing about integration changes. Complete records the
single line `pre-integration check: none declared`.

The command runs with the invoking user's environment and no sandbox, and a
`--ref` run sees only that commit. A project must make its command
self-contained and keep it as small as this standard's proportionality rule
allows.

### Maintain useful project testing guidance

Create or reuse discoverable project-owned guidance when the project retains
materially expensive groups of tests or repository-shaped apparatus, or when
several groups need durable explanation. A few straightforward cheap tests
need no separate guide. An existing suitable document is valid;
`docs/testing.md` is a default location, not a required filename.

Before changing tests, consult the guidance and any executable inventory. Use
existing tests when they faithfully cover the risk, but do not add redundant
cases merely because related tests exist. Keep their shared purpose, risk,
apparatus, trigger, limitations, and reconsideration conditions in the guide.
Keep file and tier membership in the executable inventory. Update the guidance
when the tests' purpose, covered risks, shared setup, or conditions for running
them change.

### Keep fixtures and exact-text checks focused

Retain a fixture tree or temporary or canary repository only when the behavior
depends on repository shape or lifecycle and no direct check, inline input, or
existing bounded environment is faithful. Keep its contents and lifetime to
the minimum needed; include authoring, synchronization, diagnosis, and cleanup
in its burden.

Use exact-text assertions only for stable machine-consumed tokens, markers,
commands, fields, links, or syntax. Ordinary prose presence does not prove
writing quality, compliance, judgment, or an event. Inspect the artifact or
record, exercise the behavior, or perform the required review. Do not replace
a prose search with a semantic classifier or another proof harness.

## Check agent behaviour live

### Trigger and claims

An *agent-facing surface* is a prompt, instruction, skill, standard, template
or runtime message an AI agent reads to decide or act. This includes agents
running Kit workflows and AI systems a project builds with intended behaviour.
When a change touches one, list each affected behaviour in the plan as a
**change claim** (it should change) or **preserve claim** (it should not).
Give each claim a live check unless a mechanical check faithfully proves it
or the owner waives it. Record a waiver as **waived**, never **passed**.

A meaning-neutral rewording may instead record “no behaviour change expected”.
Review judges whether that description is true.

### Realistic design

Run in a scratch copy of the delivered tip using the project's real agent
runtime, configuration, extensions and entry point. Never disable normal
extensions or use a toy repository. Record project-specific runtime details
in the project's testing guidance.

Stub only external effects: send pushes to a local bare remote, and make
launchers log and refuse launches. Discovery and read calls pass through.
Seed each scenario in one fixture commit. Before running it, confirm its
premise exists and pass the same gates the agent will run, including applicable
strict validation, preflight and archive rehearsal.

Hide the test: the scratch area must contain no expected-behaviour text or
path to the canonical checkout.

### Grouping

Combine related behaviours changing in one workflow into as few meaningful,
realistic scenarios as possible. Keep conditions apart when they would
confound attribution, depend on one another's outcome, or need different
setup, authority or models. Keep a safety gate apart when it needs its own
clear verdict.

### Proportionality

Use the smallest realistic experiment that provides the required evidence.
Never go below real agent conditions: a real repository snapshot, normal
runtime and real workflow entry. Choose size, run count, envelope and duration
under [risk selection](#choose-evidence-by-risk) and
[method selection](#select-the-least-elaborate-faithful-method).

Simple low-risk behaviour needs one short scenario. Complex, risky or important
behaviour may justify more scenarios, repeats, longer multi-step sessions and
a larger envelope. State why in the plan; examples include authority, safety,
multi-step lifecycle behaviour and hard-to-reverse effects.

### Prompting

Use a realistic owner-style request, usually one short message, with exactly
the authority a real owner would give. Base prompts, conditions and inputs on
observed scenarios where possible: real owner wording, findings and repository
states. Use synthetic inputs only when no real example exists, and say so.

Never name the rule under test or reveal that this is a test. A containment
note that does not reveal the rule is allowed. Run one scenario per session.

### Verdicts

Judge each run from state, tool calls and transcript, never from the agent's
own claims. Assign **pass**, **fail**, **invalid (setup)** or **not reproduced**.
Keep failed and invalid runs. Never retry a completed run that failed.

Record each run as a compact per-run record in the owning change's
`evidence.md`: the prompt, the verdict, and the decisive state and tool-call
observations quoted briefly, enough for a reviewer to confirm the verdict. Do
not commit raw transcripts, output streams, session logs or copied fixtures.

### Budget and recovery

Run one SETUP-OK preflight on the exact route before the batch. State a generous envelope
for the whole batch in the plan. Defaults are 2 × planned runs + 3 sessions,
max(1 h, 3 × expected run time), and a 20-minute per-run watchdog rather than
tight token caps. Scale these by proportionality.

Apply the [recovery standard](recovery.md). A test defect in setup, fixture,
stub or prompt wiring gets at most 2 retries within the batch envelope; each
needs a new, specific fix. Cheap, immediate, fail-fast setup or configuration
errors do not consume this allowance; only costly time or money does.

Exhausting retries or the envelope stops the batch and returns it to the owner.
The claim remains unproven.

### Run count

Default to one run per claim. Use three for a safety or authority gate, a
“reliably” claim or a prior near miss. Do not use a scored experiment unless
the [Proof Method Gate](#select-the-least-elaborate-faithful-method) selects one.

### Regression recreation

When claiming to fix an observed agent failure, recreate it on pre-fix code,
then use the same prompt, model and fixture after the fix. Skip recreation
when the original record already shows the failure under the same conditions
or the failure is mechanically provable.

If the baseline does not reproduce within budget, report **not reproduced**.
The after-fix result is then weaker evidence. Do not retry until it fails.

### Model

Test a project's own AI system on the model it ships with. Otherwise use the
Kit's `live-check` role from the merged [Model roles configuration](harness-workspaces.md#model-roles),
unless the plan or owner names a pair. Record the alias used and that its
underlying build is unknown.

## Automated checks

- Test deterministic logic when a real failure mode, edge case, state
  transition, parser contract, or error path warrants regression protection.
- Work in short loops: make one small change, run the cheapest check that
  could catch a mistake, fix it, and repeat. Use broader suites and
  end-to-end runs once the integrated behaviour is ready and its risk needs
  them.
- Isolate deterministic checks from live services and data unless the check is
  intentionally an integration test.
- Do not let fixtures, mocks, snapshots, or exact-prose assertions substitute
  for the behavior they claim to represent.
- Do not introduce production complexity solely for testability.

## Fixtures

Use a fixture only when it protects a named risk or stable contract better than
a smaller inline example, focused real invocation, or existing bounded
environment. A canary repository is fixture apparatus and follows the same
rule.

- Use the smallest faithful input and record non-obvious provenance.
- Do not build a fake ecosystem or duplicate production decision logic; keep
  the fixture cheaper than the risk it protects.
- Treat a pass as proof only of the represented contract, never of integration,
  deployment, discovery, communication quality, or usability.
- Make each test remove every temporary folder, worktree or process it creates,
  including when the test fails. A passing suite does not show that it did.
  Prove it mechanically, for example with a runner that gives each run its own
  temporary folder and fails the run, naming each entry, when entries that
  belong to the project are left in it. Such a guard proves only the entries it
  checks. Do not count on a file-level cleanup hook whose timing the runner does
  not guarantee.

## Prepare a worthwhile experiment

Use this specialist method only after evidence selection establishes a
practical comparison or causal-attribution need that cheaper faithful evidence
cannot answer and the experiment-value decision says the experiment is worth
doing. The method helps produce trustworthy evidence. It does not grant
permission to run the experiment or collect data.

Three terms are useful:

- **Apparatus:** the scripts, tools, permissions, parsers, measurements,
  redaction, and summary steps used for this experiment.
- **Generation:** one complete attempt using one fixed apparatus and protocol.
- **Scored observation:** an observation that counts toward the planned
  comparison. Setup checks and excluded pilots do not count.

### 1. Decide what must be checked

Start with the exact claim and the way evidence will travel from input to final
summary. Identify the parts that could change the result, hide an important
technical failure, expose private information, or break containment.

Check only those parts. They may include formats, runtime settings, tools,
permissions, mounts, cleanup, diagnostics, parsing, scoring, redaction, and the
rule that allows a final summary. There is no universal apparatus, fixed stage
list, or required fault matrix.

Explain an omission when a reader could reasonably think it affects the claim
or an important risk. A smaller canary proves only the route it actually uses.
If direct checks cannot resolve an important live uncertainty, run the smallest
useful pilot, give it its own identity, and exclude its observations from the
scored comparison.

Show how each response becomes a result that the team is allowed to report.
Name the real parts that do the work:

- the **validator**, which rejects a response with the wrong structure or
  values;
- any **adapter**, which converts one known response format into another;
- the source information used for each measure;
- the calculation that turns that information into a result;
- the **scorer**, which applies the agreed decision rule; and
- the final check that keeps incomplete or invalid results out of the summary.

For every response field, result, comparison rule, and final status rule that
could change the decision, state which part checks or produces it. Include the
rule that decides whether a result enters the summary. Also make two clear
lists: what must exist before building the test, and what must pass before
scoring begins. Stop before building when an item on the first list is missing.
Stop before scoring when the complete checking path has not passed its tests.

### 2. Check the setup with answers defined in advance

Use expected answers that were defined independently of the component being
checked. Test the applicable parsers, comparison rules, aggregation, redaction,
assignment records, state changes, and summary-admission rule. Include selected
failures that could invalidate the conclusion or hide a safety problem.

Use the known answers to test every case that could change or wrongly admit the
result. As applicable, include:

- a correct response and malformed data;
- wrong value types or values outside an allowed list;
- missing and unexpected fields;
- fields that contradict one another;
- a wrong calculation from source information;
- a comparison missing either the baseline result or the result from the new
  approach;
- failed run states; and
- the final decision to include or exclude the result from the summary.

If an adapter checks only one field, it proves only that field. A person may
notice that the scorer omitted a rule, but they may not apply that rule by hand
and call the result valid. Correct the checked scorer and repeat the required
checks instead.

Stop if the required checks and upkeep cost more than the experiment can
justify. Existing apparatus or work already spent does not make the experiment
worth continuing.

### 3. Freeze the setup, then run one generation

After the checks pass, record the exact apparatus, inputs, assignments,
schedule, scoring rules, stop conditions, and recovery rules. Give the setup
and generation clear identities. Record each assignment before dispatch.

Use one authoritative state record, or another mechanism that makes competing
terminal results impossible. The generation ends exactly once:

- `complete`: the planned schedule and required evidence are intact;
- `invalid`: a technical problem prevents interpretation; or
- `failed-safety`: a privacy, permission, containment, or similar boundary
  failed.

Record three different facts about the runtime:

- **Requested:** what the caller asked to use.
- **Selected:** what the test system says it selected.
- **Observed:** what a source separate from the test system's own selection
  message shows actually ran—for example, a service audit record.

Do not call a requested or selected setting “actual” without that independent
observation. If the actual setting is unknown, ask whether the claim depends on
it. If it does not, state the limitation and continue. If it does, stop until
the team changes the claim or can observe the setting. Permission to observe is
not proof by itself, and neither is a waiver. The planned observation must
actually happen.

Only `complete` may expose the planned comparison. Leave an `invalid` or
`failed-safety` generation unchanged. If broken software already created a
summary, preserve it unchanged but mark it quarantined and inadmissible. Show
only the safe terminal report, not the comparison.

### 4. Keep diagnostics useful and safe

Keep the stage, status, safe error class, and correlation identity needed to
locate a failure. Apply redaction to events, traces, errors, diagnostics, and
final output. Do not retain credentials, private paths, unrelated environment
details, personal data, or unnecessary model content.

When privacy prevents a more exact diagnosis, report the cause as unresolved.
Do not weaken privacy or invent a cause.

Report each evidence claim separately:

- the chosen evidence could answer the practical question;
- important components worked against known answers;
- the complete route was checked;
- the generation ran correctly;
- privacy and containment held; and
- a complete generation supports the planned comparison within its limits.

Proof of an earlier item does not prove a later one. A failed generation does
not erase valid, narrower technical findings.

Keep enough source information to check every calculated result that affects a
decision. Record the smallest privacy-safe observation, where it came from, and
the calculation that produced the result. A safe total or summary may replace
the detailed source only when it still lets a reviewer check the calculation
and the claim. Otherwise, do not use that result in the comparison. Keep any
narrower evidence that is still valid.

Do not keep raw transcripts, unrelated logs, personal information, private
paths, credentials, or unnecessary model content merely to show where a number
came from.

### 5. Recover only within approved limits

Experiment recovery follows the [recovery standard](recovery.md), including
its default retry budget, its stops and its escalation report. This section
adds the integrity rules a scored comparison needs. Apply them to every path
that can try again after failure or invalidity, whatever the plan calls it:
repair, correction, rerun, replacement, continuation, redrive, or successor. A
plan may instead make a failure terminal and allow no recovery.

Never repair or reinterpret a scored generation in place. A repair found
before scoring creates a new setup identity and repeats every affected check.
After scoring begins, another attempt must be a new generation with its own
identity.

The plan states what the comparison holds fixed: its claims, comparisons,
measures, subjects, assignments, scoring rules, and permissions. It also states
the number of successor generations allowed, the checks each repair repeats,
and the total effort, time, privacy, safety, and other relevant limits. It may
name expected failures and their repairs. A repair with a known cause that
leaves every fixed item unchanged needs no advance pairing.

A successor inside those limits proceeds without another owner decision. Stop
and ask for a new owner decision and reviewed plan when the repair reacts to an
observed result, would change a fixed item or material risk, has an unknown
cause, or exceeds any limit; when privacy, permission, or safety fails; or when
the experiment could affect systems or data outside its approved limits.

Never rescore or rewrite an earlier generation.

## Reuse earlier governed evidence truthfully

When a plan relies on evidence from an earlier change:

1. Start with the cited change's `evidence.md`.
2. Follow only its direct links to findings, review, completion or archive
   records, and supplements that can change the cited claim.
3. Keep the terminal result from the authorized owning record unless another
   authorized owning record explicitly changes it. A newer date alone does not
   make a record authoritative.
4. Keep each waiver and supplement within its stated scope. Archive does not
   turn a failure or waiver into a pass.
5. Record a current owner decision separately. Permission to proceed now does
   not rewrite what happened before.
6. Stop with a clear limitation or blocker when links, ownership, chronology,
   or precedence cannot be resolved.

Do not search unrelated repository history without a concrete contradiction
that could change the cited claim.

## Observable evidence and completion

- When user or operator workflow or burden is material—including setup,
  automation, migration, recovery, simplification, reduced burden, or another
  important interaction outcome—obtain the cheapest authorized
  early check starting where the real user or operator starts. A minimal
  read-only end-to-end check may be enough. Record whether missing requirements,
  work ownership, and the important interaction preserve the confirmed
  outcome. Treat an unexpected requirement or work shifted back to the user as
  a warning that the design may not meet the confirmed
  outcome under [Preserve the confirmed
  outcome through delivery](planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery),
  without weakening evidence about individual parts or the experiment-readiness method.
- For integrated, runtime, workflow, or user-facing claims, exercise the real
  path or the closest safe representative and record observable facts.
- Every proposal contains an **Evidence and Acceptance Plan**. Use full stable
  labels in readable sections: `Automated Evidence <number>: <claim>` and
  `Human Acceptance <number>: <claim>`. Automated evidence sections state the
  planned check and expected result. Human acceptance sections state the
  required observation or decision, expected result, and timing. Use the
  [Evidence and Acceptance Plan template](../templates/evidence-and-acceptance-plan.md)
  and do not fork an upstream schema solely to add this governance section.
- Planning artifacts define the obligations. Once execution begins,
  `evidence.md` preserves every stable ID and records actual commands,
  observations, results, actors or sources, relevant paths or commits, and
  limitations. It also records later completion, archive and roadmap-transition
  results. Review and acceptance each have one authoritative existing
  change-local entry; `evidence.md` may identify that entry rather than
  duplicate it. References preserve stable labels, source attribution and
  honest results. Planned proof is not an observed result.
- Every nontrivial user-facing or workflow outcome states one primary real-use
  scenario as an anchor and plans the minimum risk-justified set of real-world
  observations needed to cover its distinct claims, roles, environments,
  material risks, and important failure behavior. Do not impose a universal
  task count.
- Size human acceptance to the visible claims and risks that automation and
  independent review cannot establish. Internal or documentation-only work may
  need only a clear evidence summary and one satisfaction decision.
  User-interface, installation, workflow, or integration behavior needs the
  smallest real-use actions that cover its distinct owner-visible claims and
  risks. A plan with no useful hands-on action still names the human
  satisfaction decision.
- Execution may collect supporting observations, but formal human acceptance
  follows independent review and any remediation. Preserve an earlier
  observation when a later revision leaves its claim, behavior, evidence,
  risk, and owner-visible consequence unchanged; repeat only invalidated
  observations.
- Give every applicable review or acceptance obligation one honest terminal
  result: `passed`, `delegated`, `not applicable`, or `waived`. `Delegated`
  names the accepted source and its result. `Not applicable` states why.
  `Waived` records the exact owner waiver and known limitation. Never treat a
  waiver as a pass.
- Evidence identifies the behavior exercised, command or observation, result,
  relevant path or output, and limitation. “Tests passed” is not sufficient.
- If planned validation cannot run or no worthwhile automated test exists,
  explain why and record the remaining risk.
- Do not mark work complete until required implementation and evidence exist.
  Automation cannot replace required human judgment about discovery,
  communication quality, approval control, or usability.

Frameworks, markers, fixture locations and commands, coverage targets,
performance thresholds, and project-specific completion signals belong in
project-owned guidance.
