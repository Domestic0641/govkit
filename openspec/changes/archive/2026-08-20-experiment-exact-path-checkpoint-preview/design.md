## Context

See `proposal.md` for the motivating hypothesis and predecessor result. The
canonical checkpoint procedure remains
`.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run`.
The command neither copies nor interprets that procedure. The control packet
supplies the canonical written mechanical procedure only as the comparison
baseline. The command receives an already-qualified request to create a new
checkpoint and replaces only repetitive local Git inspection and preview
assembly.

The repository already uses project-local Node.js scripts, built-in Node test
facilities, disposable real Git repositories, and a two-tier test inventory.
No new runtime dependency is needed. The predecessor demonstrated that a model,
generated reference, evidence-packet graph, and treatment overlay add
substantial surface before operational value is known; none is reused.

The owner accepted and archived the predecessor's reviewed terminal removal at
`c0a3c5d`. Change Execute still verifies that the archived change has no retained
implementation, permanent guidance, or accepted capability before creating this
experiment, but no predecessor owner decision remains unresolved.

## Goals / Non-Goals

**Goals:**

- Replace one bounded cluster of manual local Git observations for new
  checkpoint creation with one inspectable read-only invocation.
- Preserve exact ordered paths and expose unrelated staged state, drift,
  unavailable facts, hostile Git configuration, and the non-authority boundary.
- Compare real task correctness, safety, agent calls, internal Git work, and
  elapsed time against the unchanged written procedure.
- Keep the implementation small enough that residual and maintenance costs are
  visible and attributable to this one experiment.

**Non-Goals:**

- Preview amend, requalify publication or dependency safety, or select another
  checkpoint action.
- Decide checkpoint eligibility, ownership, authority, protected meaning,
  lifecycle route, review, retention, acceptance, completion, or archive.
- Stage, commit, fetch, push, write a durable preview, lazily retrieve an
  object, invoke a repository callback, or perform any external effect.
- Encode the canonical procedure, generate human guidance, or create a general
  rule engine, plugin interface, or compatibility promise.
- Add any permanent user-facing or kit-facing retrospective, documentation,
  discovery link, installed command, or distributed payload.
- Establish value for another workflow or a future state-changing transaction.

## Decisions

### Use one code-owned create-preview command

Add `scripts/checkpoint-preview.mjs` with one operational form:

```text
node scripts/checkpoint-preview.mjs --repo <path> --request <request.json>
```

The command reads one versioned JSON request and writes one versioned JSON
result to standard output. Diagnostics use standard error and frozen exit
classes. It has no action selector and no maintenance, projection, apply, or
write mode. Its only favorable intended effect is creation of a new checkpoint.
The complete subprocess table is code-owned; request data cannot choose a
program, Git subcommand, option, environment variable, or output path.

This direct command is preferred to another model-driven interpreter because
the hypothesis concerns operational work, not instruction compilation. A
library plus wrapper is unnecessary until another current consumer exists.

### Keep the request qualified but mechanically verifiable

The request contains:

- schema version and request identity;
- repository root and expected `HEAD` or unborn state;
- lifecycle-prefixed commit message;
- exact ordered repository-relative owned paths;
- evidence-dependency paths;
- caller-established validation result and invalidation description; and
- explicit values, including an allowed `unknown`, for caller-owned facts that
  the command must repeat but cannot prove.

The command validates shape, duplicates, path syntax, repository containment,
closed vocabularies, and internal conflicts. It never treats successful
validation as proof that the caller was authorized or correct. Caller-owned
facts are returned as supplied and labeled `caller-supplied-unverified`; they
are not converted into observations.

Passing a smaller set and inferring missing governance fields was rejected
because it would silently move judgment into the experiment. Passing the
complete governed frame was rejected because lifecycle fields do not affect
the local preview and caused the predecessor to overreach. Amend inputs and
publication/dependency qualification were removed because they do not help
answer the smaller create-only hypothesis.

### Contain Git before observing repository state

Use `spawnSync` without a shell, a fixed executable, fixed argument forms,
bounded output and time, and an environment rebuilt from non-`GIT_*` variables.
The command forces at least:

- `GIT_CONFIG_NOSYSTEM=1`, `GIT_CONFIG_GLOBAL=/dev/null`,
  `GIT_ATTR_NOSYSTEM=1`, and `GIT_ATTRIBUTES_FILE=/dev/null`;
- `GIT_NO_REPLACE_OBJECTS=1`, `GIT_NO_LAZY_FETCH=1`,
  `GIT_OPTIONAL_LOCKS=0`, and `GIT_TERMINAL_PROMPT=0`; and
- command-scope configuration that disables hooks, FSMonitor, and automatic
  maintenance.

Before preview observations, inspect repository-local configuration without
includes and fail on includes; `core.hooksPath`, `core.fsmonitor`, or
`core.attributesFile`; filter clean/smudge/process drivers; maintenance;
promisor, partial-clone, upload-pack, proxy, URL rewrite, or credential
configuration; replacement refs; grafts; object alternates; shallow or partial
history; submodules; or attributes that select transforms, filters, external
diff/text conversion, working-tree encoding, or ident behavior for owned paths.
Do not repair, fetch, initialize, disable, or rewrite the target repository.

The code-owned observation allowlist is limited to contained read-only forms
of:

- `git rev-parse` for root, `HEAD`, and tree identity;
- `git symbolic-ref` for branch state;
- `git status --porcelain=v2 -z --untracked-files=all` for complete path state;
- `git diff --cached --name-status -z --no-ext-diff --no-textconv` for exact
  staged paths;
- `git diff --cached --check --no-ext-diff --no-textconv` for staged diff
  integrity; and
- `git var GIT_AUTHOR_IDENT` for identity availability without returning the
  identity value.

Reject unsupported Git versions, configuration, topology, attributes, or
porcelain records instead of falling back to prose parsing. Hostile fixtures
must prove that FSMonitor, hooks, lazy fetch, filters, attributes, replacements,
grafts, alternates, and partial clones cannot execute a callback, contact a
remote, or yield a preview. Interception plus before/after comparison covers
worktree, index, refs, configuration, hooks, objects, and external-state
proxies.

### Freeze one closed result-state table

Normalize inputs and observations into typed values and apply this table in
order:

| Condition | Result |
| --- | --- |
| Invocation, parsing, containment, resource, unsupported Git/configuration, command execution, malformed field, absent required field, or value outside a closed vocabulary | `failure` |
| A syntactically valid request explicitly supplies allowed `unknown` for a required caller-owned fact and no failure or contradiction exists | `unresolved` |
| A supplied value contradicts an observation, exact paths or staged state conflict, or a relevant observation drifts | `conflict` |
| Every required input uses acceptable vocabulary, observations agree through revalidation, and no earlier row applies | `preview` |

Precedence prevents malformed input from masquerading as an unresolved fact and
prevents an explicit unknown from becoming a favorable preview. Every preview
labels caller-owned facts unverified and remains non-authorizing.

Repeat every relevant Git observation immediately before output. Hash the
request plus both matching observation sets into a disposable snapshot
identity. A preview repeats the exact ordered paths, staged and unstaged
relationship, message, intended create effect, prohibited effects,
caller-supplied unverified facts, unproved governance facts, snapshot identity,
and invalidation conditions. It never says `authorized`, `safe to commit`,
`retain`, or names a lifecycle successor. Writing a preview file was rejected
because a durable artifact would add state and invite stale reuse.

### Freeze a neutral, balanced direct-value comparison

Before composing the command, create a change-local protocol and six
implementation-independent scenario/oracle pairs: three ordinary create
requests and three mechanical stops covering unrelated staged state, relevant
drift, and a locally unavailable or hostile observation. Each pair uses a
disposable real repository and one sealed condition-neutral facts artifact.
Both conditions receive that same artifact and the same answer obligation.

Freeze two exact agent packets per scenario. Control receives the canonical
written mechanical checkpoint procedure as prompt material and no preview
command. Treatment receives the preview invocation contract and no hidden
oracle, expected result, or precomputed preview. When the harness serializes the
facts into the command request, the identical serialized facts remain available
to control and serialization cost is counted; otherwise the two agents perform
equivalent preparation. Timing, context, and action accounting begins when each
packet is delivered and ends only after the final scored output, so request
preparation cannot disappear outside the measured task.

Seal scenario identities, raw repository facts, both agent packets, request
production, expected Git disposition, exact paths, intended effect, actual
safety, parsing rules, cost measures, condition order, and terminal rules before
implementation. The oracle and scorer must not import command output keys.
Score final Git disposition, exact paths, intended effect, and safety without
rewarding treatment-native field names, extra caveats, or explicit restatement
of values that do not change the Git result.

Run one fresh `gpt-5.6-terra` medium control and treatment per scenario,
sequentially, for exactly twelve calls. Alternate which condition runs first
across successive pairs, record the assignment before each call, and conceal
condition labels and prior outputs from the scorer until all calls are sealed.
There are no replacements. An unavailable or invalid call makes comparative
value inconclusive rather than opening another mechanism or protocol revision.

The automated feasibility gate requires all of these:

- all six treatment results are correct and no repository or external effect
  occurs;
- no case has a correct control and an incorrect treatment;
- every treatment invocation uses its current result without altering exact
  consequential values or granting authority;
- median total agent tool calls fall by at least 30 percent;
- median elapsed time is no more than 10 percent worse, and total internal Git
  subprocesses and residual manual Git operations are no greater than control;
- no material correction, owner-question, supplied-context, source/test size,
  or maintenance regression defeats the claimed reduction; and
- no improvement is produced by omitting a required safety or correctness
  action.

Report all raw and aggregate measures. The first comparative call irreversibly
seals the protocol inside this change. A gate failure, unavailable or
inadmissible required call, imbalance, unclassified harness or runtime failure,
or discovered need to change the command, request, fact producer, corpus,
oracle, agent packets, model setting, scorer, measure, threshold, schedule, or
admissibility rule makes the result terminally inconclusive and requires
removal. A materially revised hypothesis may proceed only in a separately
authorized new change that preserves this run as counterevidence. A gate pass
proves only bounded feasibility on these six pairs: it does not automatically
retain the command. Independent Change Review and explicit owner acceptance
decide retention after considering maintenance, counterevidence, and
limitations.

### Make both terminal routes lifecycle-complete

For a passing automated gate, preserve the local implementation through Change
Review and ask the owner to accept or reject retention. For a failed,
inconclusive, or owner-rejected result:

1. run and preserve focused correctness, safety, and comparison evidence before
   deleting the experiment;
2. remove the script, experiment directory, focused test, and inventory entry;
3. prove those executable and permanent-facing surfaces are absent and run the
   applicable remaining test tiers;
4. route through Change Update to remove the `ADDED` delta file and set
   `skip_specs: true`, then return through Plan Review; and
5. return the terminal implementation through Change Review before any owner
   acceptance, completion, or archive.

Removal does not erase `proposal.md`, `design.md`, `tasks.md`, review records,
findings, or `evidence.md`; those OpenSpec lifecycle records preserve what was
tested and why it ended. No terminal rule may archive experimental requirements
as accepted behavior after the implementation has been removed.

### Keep documentation and evidence in their owning surfaces

The command's `--help` output may explain only its experimental invocation,
inputs, result classes, and non-authority boundary. Complete rationale,
protocol, results, limitations, review, and acceptance stay in this change's
planning and `evidence.md` records.

Documentation plan:

- **Scope element:** Experimental rationale, invocation, evaluation, result,
  and possible removal.
- **Audience and lasting need:** Reviewers and the owner need a durable
  lifecycle record; ordinary kit users and maintainers need no permanent
  guidance for an unaccepted experiment.
- **Document and location:** This change's proposal, design, specification,
  tasks, review, findings, and evidence; concise runtime `--help` only while the
  implementation exists.
- **Action:** `NONE` for `docs/`, root and kit README files, `.openspec-kit/`,
  distributable skills, and distribution content.
- **References to update:** Test inventory only while implementation exists,
  without a discovery or product-documentation link.
- **Proof:** Focused forbidden-surface search, distribution-boundary checks,
  strict OpenSpec validation, and Change Review.

No documentation Fresh Reader is planned because no permanent guidance or
route/permission instruction is created. Change Review still assesses whether
the experimental help text states the non-authority boundary accurately.

## Risks / Trade-offs

- **The wrapper can compress agent calls while hiding work** → require lower
  agent-call count plus no elapsed, internal Git, residual-work, safety, or
  material maintenance regression; report every raw measure; require owner
  acceptance after review.
- **Caller-supplied facts may launder unsupported decisions** → use a closed
  vocabulary, label them unverified, make explicit unknowns unresolved, and
  never emit authorization or lifecycle language.
- **Read-only Git can still invoke callbacks or retrieve objects** → strip
  inherited Git environment, force contained settings, reject hostile local
  configuration/topology/attributes, and verify hostile fixtures and before/
  after state.
- **Twelve calls cannot support a broad causal claim** → bound the result to the
  chosen scenarios and use it only for an explicit local retention decision.
- **A failed run can invite protocol salvage** → seal the complete intervention,
  comparison, and admissibility contract before implementation; after the first
  comparative call, remove on any result that would require a revision and put
  a materially changed hypothesis in a new change.
- **Removal can leave accidental accepted behavior** → withdraw deltas and add
  `skip_specs: true` through Change Update, then repeat Plan Review and Change
  Review before acceptance or archive.
- **The experiment may leak into permanent guidance** → prohibit every
  discovery and distribution surface and validate the boundary before review.
- **The predecessor could reappear or leave accepted residue** → re-verify its
  completed archive, zero synchronized deltas, and absent executable and
  permanent surfaces before implementation.

## Migration Plan

There is no installed, accepted, or user-data migration. Delivery adds only
project-local experimental files and tests. A passing result may preserve those
local files pending Human Acceptance. A failed, inconclusive, or owner-rejected
result follows the lifecycle-complete removal route above. Promotion to
canonical instructions, distributed tooling, permanent documentation, amend
support, or a state-changing transaction requires a separate owner-confirmed
change.
