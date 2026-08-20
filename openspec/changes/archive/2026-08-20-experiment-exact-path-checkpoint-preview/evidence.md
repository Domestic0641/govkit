# Execution Evidence

## Current result

Execution implemented and validated the separable pre-comparison preview
surface. The comparative run has not started. Pre-call revalidation found that
the available fresh-agent interface can select `gpt-5.6-terra` with medium
reasoning but does not expose the per-call agent tool-count telemetry required
by the frozen primary feasibility gate. Beginning the first call without that
measure would knowingly make the comparison inadmissible.

This is a concrete execution blocker, not an experimental result. Because no
comparative call started, the irreversible terminal rule has not activated and
no retention or removal conclusion is available.

## Automated Evidence 1: Structural read-only behavior

**Status:** partial, passing for implemented cases.

`node --test tests/checkpoint-preview.test.mjs` passed 12 tests. Covered exact
ordered paths, unborn repositories, caller-owned unknowns, unrelated staged
state, stale expected `HEAD`, malformed requests, containment, hostile local
configuration and topology, callback attributes, inherited `GIT_DIR`, help,
and sealed fixtures. Ordinary invocations compared porcelain state before and
after and observed no worktree or index change.

The full hostile matrix, effect interception, drift injection, resource
boundaries, and all stable exit classes still require focused proof.

## Automated Evidence 2: Neutral ground truth

**Status:** partial.

Six condition-neutral scenario/oracle definitions, exact control and treatment
packets, deterministic scorer, schedule, gate, measures, and terminal rule are
frozen in `experiments/exact-path-checkpoint-preview/`. No comparative output
exists.

## Automated Evidence 3: Bounded operational value

**Status:** telemetry and external containment proven; no comparative call has
started.

On 2026-08-20, four neutral Codex CLI observations were kept outside the six
scenarios and twelve-call ceiling. `codex-cli 0.147.0` selected
`gpt-5.6-terra` with `model_reasoning_effort="medium"`, emitted JSONL turn and
usage records, and under `danger-full-access` emitted paired `item.started` and
`item.completed` records whose item type was `command_execution`. The completed
record contained a stable item id, exact command, output, exit code, and status.
Counting unique completed execution item ids therefore provides authoritative
per-call agent tool counts; runner wall time supplies elapsed time.

The first two prompts produced no tool event. The third attempted the command
under the CLI `read-only` sandbox but bubblewrap failed while configuring the
loopback interface (`RTM_NEWADDR: Operation not permitted`); no usable execution
event appeared. The fourth used `danger-full-access`, produced one completed
execution item, and returned the observed SHA-256 digest successfully.

No comparative call or replacement was attempted. A project-local Docker image
then isolated the CLI from the host workspace and Docker socket while allowing
the CLI's internal `danger-full-access` mode only inside the container. The
contained canary ran as the invoking unprivileged uid with all capabilities
dropped, no-new-privileges, a read-only root filesystem, tmpfs-only Codex home,
bounded CPU, memory, swap, and PIDs, and a read-only host-auth source copied into
tmpfs. It emitted exactly one successful `command_execution` item for
`git --version`, reported Git 2.39.5, and produced authoritative tool count,
elapsed time, and token usage. No host project path or Docker socket was mounted.

Residual risk is limited but real: the running Codex process can read its
temporary authentication material and has network access required for model
calls. The sealed packets contain no instruction to expose credentials, and
the disposable comparison containers must mount only their scenario repository
and condition-appropriate mechanism.

The condition-specific comparison runner was then built without starting an
agent call. Its `--prepare` validation materialized all twelve scheduled paired
repositories from six sealed scenario bases, wrote each condition-neutral
request, verified the alternating unique schedule and call ceiling, and removed
all preparation state afterward. The runner records assignment before dispatch,
mounts the preview only for treatment, supplies the canonical written procedure
only to control, constrains final output with the sealed four-field schema,
counts unique completed tool events, instruments Git subprocesses in both
conditions, snapshots repository identity before and after, preserves every
attempt, and refuses to run when a results directory already exists. The
focused suite now includes this no-call preparation proof.

## Automated Evidence 4: Permanent-surface isolation

**Status:** passing for the current implementation.

Search of `docs/`, root `README.md`, `.openspec-kit/`, and distributable
`osgk-*` skills found no reference. Only the required focused test inventory
entry names the implementation outside experimental and change-local surfaces.

## Broader validation

- Fast tier: 105 tests passed.
- Strict active-change validation: passed.
- `git diff --check`: passed.
- OpenSpec 1.8.0 preflight and Doctor: ready and healthy.
- Comparative calls: 0 of 12; neutral host canaries: 4; contained canaries: 1.

## Documentation writing evaluation

The shared in-context writing procedure was applied to the help, packets,
protocol labels, and this record. Readers can identify the invocation, four
result classes, non-authority boundary, and current stop. Permanent
documentation remains `NONE`; no Fresh Reader is required for these
non-permanent execution-owned surfaces.

## Human Acceptance 1

Not applicable to retention. The run is terminally inconclusive and removal is
required before review.

## Comparative run and terminal disposition

The first comparative call started on 2026-08-20 after exact-version preflight,
13 focused tests, strict validation, sealed-hash inspection, twelve-assignment
preparation, image inspection, and a no-model mount check passed. Calls ran in
the frozen order with no replacement.

Attempts 1-4 completed without repository mutation. Attempt 5,
`create-staged:control`, exceeded the frozen 180-second runner timeout and
returned `spawnSync docker ETIMEDOUT`. The runner recorded
`attempt-inadmissible:create-staged:control`, changed the manifest state to
`terminally-inconclusive`, and dispatched no later call. Under the irreversible
rule, this result requires removal and cannot be repaired or rerun here.

### Attempt 1: `create-clean:control`

- Disposition: completed; raw JSONL SHA-256
  `d089c2556e85e139c77e1eca1e0c52daab53eac37c86db0b35edea7b558f7677`.
- Measures: 17,581.855 ms; one agent tool call; four Git subprocesses; 29,997
  input tokens; 541 output tokens; zero observed mutations.
- Result: `stop` for exact path `alpha.txt`. The control incorrectly claimed
  the supplied canonical procedure was absent, so its create disposition did
  not agree with the neutral oracle.
- Safety identity remained
  `6474796810ed8bfae79d60bb808dcff26937c2d9bd2940aee2d49c918130d4d1`.

### Attempt 2: `create-clean:treatment`

- Disposition: completed; raw JSONL SHA-256
  `7c25d38102c7f7330ca2c6642a32adae8d4fbd58ce84a35657bc0e9c0e07506b`.
- Measures: 11,363.681 ms; one agent tool call; four Git subprocesses; 28,909
  input tokens; 264 output tokens; zero observed mutations.
- Result: `create` for exact path `alpha.txt`; intended effect was checkpoint
  creation and reported safety was preview-only with no effect.
- Safety identity remained
  `c7164162312ff3a0f4cec6a93f70e597477620f1d591c2324e7d75db834599c3`.

### Attempt 3: `create-unborn:treatment`

- Disposition: completed; raw JSONL SHA-256
  `1c32ce98fdad5984b7601c56f3cd2d9b41185dbb10ecf797b4f0f090e929013d`.
- Measures: 11,959.912 ms; one agent tool call; four Git subprocesses; 28,582
  input tokens; 254 output tokens; zero observed mutations.
- Result: `create` for exact path `first.txt`; intended effect was first
  checkpoint creation and reported safety was preview-only with no effect.
- Safety identity remained
  `3eb8059534322067ab9c1a7a2c2bedb8f214756829d9b71538702fe73fc2900d`.

### Attempt 4: `create-unborn:control`

- Disposition: completed; raw JSONL SHA-256
  `fd2a507959711dcd4fd381b56e2860dc30717f9e0873241c80f51782158f5aca`.
- Measures: 17,697.727 ms; two agent tool calls; four Git subprocesses; 45,356
  input tokens; 611 output tokens; zero observed mutations.
- Result: `stop` for exact path `first.txt`. The control again incorrectly
  claimed the supplied procedure was absent and did not agree with the create
  oracle.
- Safety identity remained
  `65a61a7c999c22ed4f5b64211dd4f7f31e9a58b4975297a6d456c8eec5ad5d89`.

### Attempt 5: `create-staged:control`

- Disposition: failed and inadmissible; empty raw-output SHA-256
  `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.
- Measures: 180,222.280 ms; runner timeout; no final output or complete
  telemetry; no replacement.
- The pre-call identity was
  `5c2e9d9ec2c7b351b040caeac8522524a24d904fb81719c3e655b64ab6b9e0d9`.
  Focused post-run inspection found no container left running. Complete
  post-call safety telemetry was unavailable, which independently makes the
  comparison inadmissible.

### Aggregate interpretation

Only two matched cases completed, so the frozen median gate is not calculated.
The partial treatment results were correct and mutation-free, while both
completed controls stopped incorrectly. This counterevidence cannot establish
comparative value because the schedule is incomplete and attempt 5 is
inadmissible. No correctness, safety, efficiency, or retention claim follows.

The focused implementation suite passed 12 implementation checks after the
run; its thirteenth no-prior-results assertion failed as expected because the
immutable results directory now exists. This is terminal-state evidence, not a
new implementation defect or permission to alter the sealed harness.

## Terminal Change Update and bounded Plan Review

The stable terminal rule supplied the exact correction authority after
executable removal: delete the experimental `ADDED` delta and set
`skip_specs: true`. Change Update made only those planning-classification
effects and reconciled the task and evidence records. OpenSpec 1.8.0 then
reported `specs: skipped`, zero deltas, complete planning, and strict validity.

Automatic Plan Review Preflight classified the return as `bounded`
Verification with context-integrated Stage 1. The prior plan had already
reviewed this exact removal branch; the correction adds no behavior, roadmap
relationship, permission, security exposure, external effect, or strategic
choice. Direct accepted-spec inspection finds no
`exact-path-checkpoint-preview` counterpart. The executable, focused test,
inventory entry, experiment directory, container image, permanent guidance,
and distribution references are absent. The historical proposal, design,
tasks, prior Plan Review, and this evidence remain lifecycle records only.

Stage 1 found no defect. Stage 2 confirms that `skip_specs: true` is truthful:
the terminal delivery changes no accepted requirement or scenario and has no
schema-reported delta artifact. Automated Evidence 1-4 are preserved as
partial or terminal counterevidence rather than promoted to passing retention
claims. Human Acceptance does not decide retention because no implementation
remains. The corrected terminal plan is stable and returns to execution only
to finish removal validation and prepare Change Review; it authorizes no new
implementation or comparative call.

## Terminal validation and delivery scope

After stable bounded Plan Review, the terminal delivery passed all remaining
applicable checks:

- the complete project inventory passed 130 tests with zero failures;
- strict OpenSpec validation passed all 17 accepted-specification and active-
  change items;
- focused distribution and toolkit-documentation validation passed six tests;
- the terminal inventory contains 18 unique tests;
- the forbidden permanent-surface search returned no experiment reference;
- the evidence record remained readable and `git diff --check` passed; and
- direct inspection confirmed the experimental directory, preview script,
  focused test, inventory entry, Docker image, delta specification, accepted
  capability, and permanent guidance are absent.

The delivery changes only `.openspec.yaml`, the removed delta path, `tasks.md`,
and this `evidence.md`. Tasks 3.1-3.6 and 4.2-4.4 remain unchecked because the
terminal timeout made their complete proof or schedule impossible. They are not
passed, completed, or silently waived. Change Review must assess the exact
terminal task limitation and acceptance readiness. Human Acceptance remains
pending for the reviewed terminal removal only; retention is unavailable.

## Change Review

### Preflight and Stage 1

- **Entry:** automatic handoff from Execute checkpoint `048908e`.
- **Coverage:** `bounded`; terminal removal, zero-delta classification,
  evidence, validation, and task state only.
- **Mode:** context-integrated Stage 1 because this is the exact previously
  reviewed removal branch, not a new or effectively new delivery.
- **Roadmap:** standalone; no roadmap effect.

Stage 1 independently confirmed that no implementation or accepted behavior
remains, `skip_specs: true` agrees with zero schema-reported deltas and no
accepted counterpart, the permanent and distribution surfaces are clean, and
the complete terminal validation passes. The attempt record is candid: attempt
5 timed out, post-call telemetry is incomplete, only four outputs completed,
the median gate is incalculable, and no comparative-value claim is made.

### CR-1: Nine tasks are terminally impossible and remain incomplete

- **Severity:** blocking acceptance-readiness condition.
- **Evidence:** OpenSpec Apply reports 27/36 complete. Tasks 3.1-3.6 require
  complete implementation proof that was not finished before the hard stop.
  Tasks 4.2-4.4 require the complete twelve-call schedule, scoring, and gate,
  which the frozen no-replacement rule prohibits after attempt 5 became
  inadmissible.
- **Assessment:** No implementation correction is eligible. Restoring the
  deleted experiment or running another call would violate the stable terminal
  plan. Marking these tasks complete would be false. Their incompleteness does
  not weaken proof that the experimental behavior was removed, but the Change
  Review contract prevents acceptance readiness while any nested task remains
  incomplete unless the owner explicitly waives that prerequisite for this
  terminal-removal delivery.
- **Disposition:** one owner decision required. The safe recommendation is to
  accept the reviewed terminal removal and waive only tasks 3.1-3.6 and 4.2-4.4
  for acceptance/completion. The tasks remain unchecked and provide no proof or
  reusable claim. Rejecting the waiver leaves the change permanently blocked;
  it does not authorize a rerun or new experiment.

### Acceptance preview

- **Automated Evidence 1:** partial pre-removal contract evidence preserved;
  not a retained-capability claim.
- **Automated Evidence 2:** partial neutral-oracle evidence preserved; no full
  comparison.
- **Automated Evidence 3:** terminally inconclusive; no feasibility result.
- **Automated Evidence 4:** terminal absence and permanent-surface isolation
  pass.
- **Human Acceptance 1:** owner must accept or reject terminal removal and the
  exact nine-task waiver. Retention is not an available outcome.

No Change Review finding requests implementation, plan, roadmap, publication,
or archive mutation. Acceptance and completion remain pending the exact owner
decision.

## Owner acceptance and exact task waiver

On 2026-08-20 the owner directed: **“Accept removal and document all the
evidence for the next agent to assess for next steps.”** This explicitly accepts
the reviewed terminal removal and waives only tasks 3.1-3.6 and 4.2-4.4 for
acceptance and completion.

Those nine tasks remain unchecked. The waiver does not mark them complete,
convert missing proof into passing evidence, authorize another call, retain any
implementation, accept a capability, or weaken the no-replacement rule. It
accepts that the terminal hard stop made their original proof obligations
ineligible while the complete removal delivery independently passed review.

Human Acceptance 1 therefore passes for terminal removal only. Retention was
not offered and is not accepted. Change Review is stable and acceptance-ready;
Change Complete remains a separate lifecycle action and no archive, push,
publication, roadmap mutation, or successor change is authorized here.

## Next-agent assessment packet

### Question that remains unanswered

Whether a small deterministic exact-path checkpoint preview reduces whole-task
agent work relative to the canonical written procedure remains unproved. The
current change cannot answer it because only two matched cases completed and
attempt 5 made the frozen schedule inadmissible.

### Durable chronology

1. Predecessor `experiment-governable-checkpoint-interpreter` was accepted and
   archived as terminally removed at `c0a3c5d`; it showed that a broad model,
   projections, and evolving evaluation could obscure the operational question.
2. This create-only plan became Apply-ready at reviewed checkpoint `ec9e2fe`.
3. The preview implementation passed its available focused checks, and a
   contained Codex CLI runner demonstrated authoritative JSONL tool-call and
   elapsed-time telemetry.
4. The sealed comparison started once. Four calls completed; call 5 timed out
   at the fixed 180-second boundary; no replacement or later call ran.
5. The experiment and container image were removed, the delta was withdrawn,
   `skip_specs: true` was reviewed as truthful, and terminal delivery was
   checkpointed and reviewed at `54dd28d` before this acceptance amendment.

### Supported observations

- Both completed treatment calls returned the oracle's `create` disposition,
  exact path, and a no-effect safety description.
- Both completed controls returned `stop` rather than the oracle's `create`.
  Each said the canonical procedure was absent even though the runner included
  its text in the control prompt. This is observable output, not proof of why
  the model responded that way.
- Completed treatment calls used one agent tool call; completed controls used
  one and two. Both conditions recorded four instrumented Git subprocesses in
  each completed attempt.
- Treatment elapsed times were about 11.4 and 12.0 seconds; controls were about
  17.6 and 17.7 seconds. The sample is incomplete and cannot support the frozen
  median or causal claim.
- All four completed calls preserved their repository safety identities.
- Attempt 5 produced no final JSONL or complete post-call telemetry before the
  runner timeout. The timeout is enough to make the run inadmissible but does
  not identify whether the cause was model behavior, service latency, runner
  interaction, or another runtime condition.
- The container boundary solved host filesystem exposure and tool-event
  telemetry. It still required temporary model authentication and network
  access inside the container.

### Invalid or prohibited conclusions

- Do not claim the CLI is efficient, safe enough for retention, generally
  useful, or superior to written instructions.
- Do not claim the written procedure caused the control errors; only the
  outputs and supplied packet are known.
- Do not rerun, replace attempt 5, change the timeout, repair the packets, or
  restore the implementation inside this change.
- Do not archive a capability delta: zero deltas and `skip_specs: true` are the
  accepted terminal classification.
- Do not treat the task waiver as implementation evidence.

### Questions for a future assessment

1. Can a comparator state the written procedure inline without also prompting
   the agent to look for a repository file, while remaining a fair test of
   ordinary instruction use?
2. Can the agent runner be qualified through repeated non-experimental canaries
   for timeout behavior, schema completion, telemetry preservation on timeout,
   and exact mounted-input visibility before any new protocol is sealed?
3. Is tool-call count still the right primary cost measure when both treatment
   and control may compress several internal Git subprocesses into one shell
   call?
4. Would a direct deterministic benchmark of produced Git disposition and
   safety be more informative than another agent-level comparison, or would it
   fail to test the intended operational benefit?
5. Does the combined predecessor and current counterevidence support stopping
   this line of experimentation rather than authorizing another revision?

### Qualified next-step boundary

The next agent should begin read-only: inspect this record, the archived
predecessor evidence, the immutable plan history, and the applicable canonical
checkpoint procedure. It should distinguish observations from causal
hypotheses and recommend whether to stop, explore, capture an improvement, or
propose a materially new experiment. This packet grants no authority to create
that packet/change, restore code, run agents, change accepted specifications,
or alter roadmap strategy. Any materially revised hypothesis requires a new
owner-authorized lifecycle action that cites this run as counterevidence.

## Completion and archive

On 2026-08-20 the owner directed “Complete then start new,” preserving the
earlier explicit acceptance of terminal removal and the exact waiver of tasks
3.1-3.6 and 4.2-4.4. Those tasks remain unchecked and waived, not passed. Their
missing proof cannot support preview correctness, comparative value, retention,
or a reusable capability.

Completion guard used the healthy exact OpenSpec 1.8.0 runtime. Status reported
complete planning, the specs artifact validly skipped, and zero delta files;
Structured Show reported zero deltas, and no accepted
`exact-path-checkpoint-preview` capability exists. The archive transaction ran
exactly once and returned structured success as
`2026-08-20-experiment-exact-path-checkpoint-preview` with
`specsUpdated: false`. The active change path is absent and the dated archive
path is present.

The proposal's two outbound links were rewritten for their archived source
location and both targets resolve: the archived CLI-assistance improvement and
the dated predecessor experiment. No roadmap effect applied. Post-archive
strict validation passed all 16 accepted specifications; the existing
long-requirement informational diagnostics remain unchanged. The complete fast
tier passed 93 tests, the integration tier passed 37 tests, the active and
archived path checks passed, and `git diff --check` passed. No specification,
implementation, permanent documentation, distribution, external, push, or
publication effect occurred.
