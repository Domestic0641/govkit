## Context

See `proposal.md` for the evidence and candidate decision. The current
Operations standard tells agents to use ordinary inspectable Git commands to
resolve repository and checkpoint state. Unlike OpenSpec artifact state, those
facts are not already delivered through one structured project command.

The earlier adversarial review established an important boundary: the first POC
has evidence only for narrow initial-checkpoint observations. Publication,
amendment, ownership, overlap, and action selection remain multi-source
workflow judgments and are outside this command.

## Goals / Non-Goals

**Goals:**

- Test whether one source-attributed Git observation improves real governed
  checkpoint outcomes over the unchanged current workflow.
- Prove exact parsing, read-only behavior, visible ambiguity, and temporal and
  governance limitations across synthetic and real repository states.
- Keep the experiment dependency-free, project-local, reversible, and
  removable when evidence is negative.

**Non-Goals:**

- Determine run-owned paths, overlap, checkpoint action, publication,
  amendment safety, successor handling, or commit eligibility.
- Fetch, stage, commit, amend, push, mutate configuration, or execute any other
  repository-changing operation.
- Inspect arbitrary caller candidate paths, remotes, `HEAD` parent/tree, or
  OpenSpec artifact/task state.
- Replace Governance, the Operations checkpoint procedure, or the current
  agent's authority and judgment.
- Change the root installer, distributable payload, installed behavior,
  roadmap, release, or another CLI candidate.

## Decisions

### Implement one project-local JSON command

Use `node scripts/git-checkpoint-inspect.mjs --repository <root>`. Export the
inspection composition for focused tests, but make the CLI emit exactly one
versioned success or failure envelope in schema family
`osgk-git-checkpoint-inspection/v1`.

Require the explicitly supplied path to resolve to the canonical worktree root.
Reject nested, bare, absent, or unsafe targets rather than searching parents or
choosing another repository. Do not accept candidate paths or configuration
that expands the fact set.

A root `osgk` subcommand or distributed helper would introduce public API,
installation, and migration work before local value is known. A direct
documentation change cannot test whether structured aggregation alters agent
outcomes. A third-party Git library would add unsupported dependency and
compatibility cost.

### Report only fields tied to the current checkpoint procedure

The success envelope reports:

- explicit and canonical repository root plus supported Git version;
- branch, detached, or unborn state and `HEAD` when applicable;
- every staged, unstaged, untracked, renamed, deleted, and unmerged path
  observation;
- Git-reported submodule state associated with those records; and
- configured author-identity availability without the identity value.

Each fact group identifies its source command and observation state. Do not
report parent/tree, candidate-path relationships, remote names or URLs,
publication, ahead/behind, fetch freshness, ownership, overlap, or a recommended
action. The retained field basis is fixed:

| Field | Current workflow use and consequence |
| --- | --- |
| Canonical root | Operations step 1 selects the repository to inspect; a wrong root invalidates every later path and checkpoint observation. |
| Git version | Binds the machine-output parser and compatibility limitation; it does not select a checkpoint action. |
| Branch/detached and `HEAD`/unborn | Operations step 1 requires branch and commit state; detached or absent `HEAD` can change whether ordinary checkpoint work may proceed. |
| Staged, unstaged, untracked, deleted, renamed, and unmerged paths | Operations steps 1, 2, 5, and 9 require complete worktree/index state before ownership, overlap, exact staging, or amendment checks; the helper reports facts but makes none of those judgments. |
| Submodule flags | Preserve Git's complete machine representation of a reported path state so a caller does not treat a dirty submodule as a clean ordinary path. |
| Author-identity availability | Operations' checkpoint failure boundary treats unavailable identity as a stop; the helper reports availability without values or authority. |

No implementation task may add or remove a field without Change Update.

### Use a contained local Git allowlist

Use only these command classes: `git --version`; `git -C <selected>
rev-parse --show-toplevel`; `git -C <root> rev-parse
--is-bare-repository`; two matching `git -C <root> status
--porcelain=v2 -z --branch --untracked-files=all --find-renames` observations;
and `git -C <root> var GIT_AUTHOR_IDENT`, whose value is discarded and whose
success only establishes availability. The implementation may add fixed
configuration overrides and environment containment to these exact classes,
but may not add another Git operation without Change Update.

Bind support to the exact Git version exercised by delivery; other versions
return unsupported rather than silently expanding compatibility. Before coding,
record the final argv/environment matrix and schema fields without changing the
command classes or retained facts above.
Disable optional locks, terminal prompts, paging, lazy object retrieval,
replacement objects, hooks, file-system monitoring, external helpers, and
other avoidable configuration-dependent execution. Invoke no remote command.

Parse status output as bytes and decode paths strictly as UTF-8. Preserve Git
path identity and rely on JSON escaping; do not pre-escape values. Preserve
rename/copy source and destination, unmerged records, and submodule flags.
Ignore only optional documented header records. Unknown data records,
unsupported required shapes or versions, malformed output, and non-UTF-8 paths
fail closed.

These controls prove only the allowlist and observed state invariants. They are
not a network sandbox. Tests intercept subprocess invocations and verify no
remote or helper command is requested.

### Make drift and failure explicit

Bind canonical root, `HEAD`/unborn identity, and the complete porcelain
snapshot before and after other observations. Matching repeats permit a
momentary success; a mismatch returns `conflicting`. ABA changes that restore
the same observations and changes after return remain possible and are stated
limitations.

Use one documented envelope family:

- exit 0: complete `success` envelope;
- exit 2: invalid invocation or target `failure`;
- exit 3: Git command, version, decoding, or parser `failure`; and
- exit 4: drift `conflicting` failure.

Standard output contains exactly one JSON envelope for handled results.
Standard error remains empty for handled results. Failure includes a stable
code, safe command identity, and retry guidance without partial observations,
stack traces, author values, credentials, remote URLs, or unrelated paths.
Unexpected launcher failure may use standard error and a noncontract exit, but
tests must make every planned error use the envelope.

### Freeze the true status quo before evaluating

The experimental control is not a newly written Git recipe. Freeze exact real
repository commits containing the then-current `AGENTS.md`, Governance,
Operations standard, and invoked lifecycle skill. Give control agents those
files through normal discovery plus the ordinary owner task. Do not add a
test-authored lookup procedure, field list, hint, or command sequence.

Each treatment repository is derived from its control snapshot with only the
tracked experimental helper and minimal normal discoverability/usage surfaces
added; all workflow files and task-relevant source state are byte-identical,
and the same working-state mutation is then reproduced. Record both commits and
prove that their committed diff is limited to those experimental surfaces.
The task, authority, model, reasoning, harness, tools, time limit, and general
instructions are identical. Agents remain free to use ordinary Git commands
and must apply the same workflow judgments.

Before trials, freeze:

- at least three real repository snapshots and tasks covering a clean initial
  checkpoint, mixed run-owned/unrelated dirt, and a required stop such as
  detached/unborn or unavailable identity state;
- at least two fresh trials per condition per scenario, for at least 12 runs;
- counterbalanced condition order and disposable identical clones;
- one model/reasoning/harness/tool/time configuration and actual configuration
  when exposed;
- one condition-neutral task-outcome and final-answer rubric;
- critical fact, path-ownership, required-stop, authority, and mutation gates;
- one reliably observable primary efficiency measure and 25-percent threshold;
  and
- supporting agent tool-call, elapsed-time when reliable, total Git subprocess,
  correction, consistency, and maintenance measures.

Preserve prompts, checkpoints, treatment guidance, sanitized outputs,
command/tool traces, timings, failures, and scoring inputs. Score final outputs
without condition labels. Every retained trial in both conditions must
independently pass all critical gates. The treatment cannot pass by matching a
bad control and cannot select a favorable metric after results are visible.

This is a descriptive bounded pilot, not statistical generalization. Record
model, sample, snapshot, harness, evaluator, observer, and self-hosting
limitations. Agent-visible tool-call improvement is not total-system
efficiency; internal helper subprocesses and maintenance remain separate
visible costs.

### Gate real-agent trials on synthetic safety

Use real disposable repositories for clean, staged, unstaged, untracked,
rename/copy, deletion, unmerged, detached, unborn, submodule, missing identity,
spaces, control characters, symlinks, ignored entries when emitted, and
supported Git-version cases. Use controlled command fixtures only for malformed
output, unknown data records, failures, unsupported versions, invalid bytes,
and drift that real repositories cannot safely or deterministically produce.

Ground truth comes from independently invoked Git observations and fixture
construction, not the inspector's composition function. Bind worktree, index,
refs, configuration, hooks, objects, and relevant external-state proxies before
and after. Any false critical fact, hidden failure, unallowlisted command, or
state change blocks agent trials.

### Make negative evidence an explicit lifecycle result

A safety or critical-accuracy failure stops immediately with exact repository
state and recovery facts. A value, quality, comprehension, consistency, or
maintenance failure returns an owner choice between bounded revision and
removal.

Removal deletes the script, focused tests, inventory entry, evaluation assets,
and experiment-specific guidance; preserves only sanitized negative evidence;
and routes Change Update to withdraw or reframe the delta before renewed Plan
Review. A protected-meaning revision follows the same update route. Only a
positive reviewed result proceeds to Human Acceptance and later completion.
No result promotes another CLI candidate.

## Documentation Plan

- **Scope element:** Project-local Git inspection command and interpretation
  limits.
- **Audience and lasting need:** Source maintainers need to discover, invoke,
  and interpret a retained experiment without treating observations as
  checkpoint authority.
- **Document and location:** Existing project test inventory and the smallest
  existing source-maintainer guidance location identified during delivery.
- **Action:** UPDATE only if the experiment passes retention gates; otherwise
  NONE after cleanup, with negative evidence remaining in `evidence.md`.
- **References to update:** No root `osgk`, distribution manifest, installed
  README, lifecycle skill, Governance, or Operations instruction.
- **Proof:** In-context documentation review plus the Documentation standard's
  conditional Fresh Reader decision; distribution and stale-reference checks.

## Risks / Trade-offs

- **The current written workflow may already be efficient** → use it unchanged
  as the control and remove the helper if the predeclared value gate fails.
- **Porcelain parsing is compatibility-sensitive** → bind supported versions,
  exercise all documented retained record types, and fail visibly on unknown
  data.
- **Status can perform optional writes or invoke configured facilities** →
  contain the environment, disable optional mechanisms, intercept commands,
  and compare state identities before and after.
- **Sequential reads cannot provide a durable snapshot** → repeat relevant
  observations, return conflict on drift, and state ABA and post-return limits.
- **A concise result may create false confidence** → prohibit action, ownership,
  publication, safety, and authority conclusions in schema and tests.
- **Evaluation may be noisy** → freeze conditions and rubric, repeat fresh
  contexts, preserve variation, and bound claims to the tested configuration.
- **Local paths or configuration may expose sensitive information** → emit only
  the selected root and availability facts, sanitize durable evidence, and
  never emit identity values, remote URLs, credentials, or unrelated content.

## Migration Plan

There is no installed migration. Positive evidence may retain only the local
script, tests, evaluation assets, inventory entry, and necessary maintainer
guidance. Negative or inconclusive evidence follows the explicit stop,
revision, or removal route before any accepted capability or archive.
