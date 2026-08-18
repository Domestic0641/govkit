## Purpose

Defines a project-local experiment that inspects observable Git state and
previews an already-qualified exact-path new checkpoint without performing it
or making governance decisions.

## ADDED Requirements

### Requirement: Preview consumes an already-qualified create request
The experiment SHALL accept only a complete request that identifies the target
repository, lifecycle-prefixed commit message, exact ordered owned paths,
expected repository snapshot, and every caller-owned checkpoint fact required
for new checkpoint creation. It SHALL have no action selector, SHALL reject
amend or publication/dependency qualification inputs, and SHALL treat supplied
values as constrained unverified inputs rather than infer ownership, authority,
protected meaning, or lifecycle state.

#### Scenario: Complete qualified create request
- **WHEN** the caller supplies every required value with one exact ordered path set
- **THEN** the command inspects the repository against that request without requalifying its governance meaning

#### Scenario: Malformed or absent required input
- **WHEN** a required value is absent, duplicated, malformed, outside its closed vocabulary, or requests amend behavior
- **THEN** the command returns `failure` before producing a preview

### Requirement: Preview reports observable local Git facts
The experiment SHALL obtain only the contained allowlisted local Git facts
needed to describe a new checkpoint, including repository and branch state,
`HEAD` and tree identity where present, worktree and index paths, exact staged
state, diff integrity, and Git identity availability. Every reported fact SHALL
identify its observation class and distinguish observed, unavailable,
conflicting, and caller-supplied-unverified values.

#### Scenario: Observable facts are available
- **WHEN** every required local Git observation succeeds and remains stable
- **THEN** the result reports the exact observed identities and state used by the preview

#### Scenario: Acceptable caller-owned fact is unknown
- **WHEN** a syntactically complete request uses the allowed `unknown` value for a required caller-owned fact and no failure or conflict exists
- **THEN** the command returns `unresolved` and names that fact without inventing a value or favorable outcome

### Requirement: Exact paths and staged state remain faithful
The experiment SHALL preserve each owned path as an exact ordered string from
input through observation and output. It SHALL reject missing, additional,
duplicated, substituted, normalized, or consequentially reordered paths and
SHALL expose unrelated staged state before previewing an effect.

#### Scenario: Exact path set matches
- **WHEN** the supplied ordered paths and repository state match exactly
- **THEN** a preview repeats the same path strings in the same order

#### Scenario: Hidden or substituted staged path
- **WHEN** staged state contains an unlisted path or a supplied path differs from the observed target
- **THEN** the command returns `conflict` and no preview

### Requirement: Result uses one closed transition table
The experiment SHALL return exactly one typed `failure`, `unresolved`,
`conflict`, or `preview` result. Malformed or absent required input and
invocation, containment, resource, unsupported-environment, parsing, or Git
execution errors SHALL be `failure`. An explicit allowed caller-owned unknown
SHALL be `unresolved`. A supplied/observed contradiction, path conflict, or
relevant drift SHALL be `conflict`. Only acceptable caller-state vocabulary and
stable agreeing observations SHALL produce `preview`.

#### Scenario: Stable create preview
- **WHEN** all inputs use acceptable vocabulary and all observations agree through final revalidation
- **THEN** the command returns one non-authorizing preview bound to the exact current snapshot and intended create effect

#### Scenario: Repository drifts during inspection
- **WHEN** a relevant repository identity or path state changes before output
- **THEN** the command returns `conflict`, identifies the changed observation, and returns no usable preview

### Requirement: Operational command is structurally read-only and contained
The experiment SHALL rebuild its subprocess environment without inherited
`GIT_*` values, force no system/global configuration, system or explicit
attributes, replacement objects, lazy fetch, prompts, optional locks, hooks,
FSMonitor, or automatic maintenance, and reject callback-capable local
configuration or repository topology before preview observations. It SHALL NOT
stage, commit, amend, fetch, push, write refs, change configuration, invoke a
hook/filter/FSMonitor/external diff or text conversion, retrieve a missing
object, create a durable state file, contact an external system, or perform the
previewed effect.

#### Scenario: Successful preview performs no effect
- **WHEN** the command returns a preview
- **THEN** the worktree, index, refs, configuration, hooks, objects, and external state remain unchanged

#### Scenario: Repository can invoke a callback or lazy object retrieval
- **WHEN** local configuration, attributes, replacement refs, grafts, alternates, shallow or partial history, or submodules can invoke or redirect behavior
- **THEN** the command returns `failure` before the callback, retrieval, or favorable observation can occur

### Requirement: Preview grants no governance, retention, or mutation authority
The experiment SHALL state that input validation and mechanical agreement do
not prove ownership, authority, protected meaning, lifecycle eligibility, or
net operational value. It SHALL NOT produce a lifecycle route, retention,
acceptance, completion, archive decision, or permission to apply the preview.

#### Scenario: Mechanically valid but unproved authority
- **WHEN** repository facts support a preview but authority has not been independently established
- **THEN** the preview remains explicitly unverified and non-authorizing

### Requirement: Retention depends on bounded direct operational value
The experiment SHALL compare a control supplied with the canonical written
mechanical procedure and no preview command against a treatment supplied with
the preview invocation contract and no hidden oracle or precomputed preview on
one frozen matched set of three create and three mechanical-stop cases. Both
conditions SHALL receive the same condition-neutral qualified facts and answer
obligation. The experiment SHALL count facts serialization and request
preparation without giving treatment uncounted harness work, SHALL measure from
packet delivery through final scored output, SHALL balance condition order, and
SHALL score blindly and deterministically. Automated feasibility SHALL require
no correctness, safety, authority, or path regression, at least 30 percent lower
median agent tool calls, no more than 10 percent worse median elapsed time, no
increase in internal Git subprocesses or residual Git work, and no material
context, request-preparation, correction, intervention, maintenance, or
omitted-action regression. Retention SHALL additionally require independent
Change Review and explicit owner acceptance.

#### Scenario: Treatment demonstrates bounded feasibility
- **WHEN** the frozen comparison satisfies every automated correctness, safety, and operational-cost gate
- **THEN** the local implementation proceeds to Change Review and an explicit owner retention decision without claiming general efficiency or automatic retention

#### Scenario: Comparative value fails or remains inconclusive
- **WHEN** a gate fails or the comparison cannot produce an admissible result
- **THEN** the experiment follows the terminal removal and delta-withdrawal route without revising the mechanism into the same retained result

#### Scenario: A sealed protocol element needs revision after comparison starts
- **WHEN** the first comparative call has started and completing or interpreting the experiment would require changing the command, request, fact production, corpus, oracle, agent packets, model setting, scorer, measures, thresholds, schedule, or admissibility rules
- **THEN** the result is terminally inconclusive for this change and any materially revised hypothesis requires a separately authorized new change that preserves this run as counterevidence

### Requirement: Terminal removal withdraws experimental behavior
The experiment SHALL preserve focused evidence before deletion. After a failed,
inconclusive, or owner-rejected result it SHALL remove the script, experiment
directory, focused test, and inventory entry; prove those executable surfaces
absent; route through Change Update to remove this `ADDED` delta and set
`skip_specs: true`; and repeat Plan Review and Change Review before acceptance,
completion, or archive.

#### Scenario: Experimental implementation is removed
- **WHEN** the automated gate fails, is inconclusive, or the owner rejects retention
- **THEN** no experimental executable or accepted capability remains, while change-local lifecycle evidence preserves the result

### Requirement: Experiment remains outside permanent kit-facing surfaces
The experiment SHALL keep rationale, plans, results, and retrospective meaning
inside OpenSpec lifecycle records. It SHALL NOT add a permanent reference to
the command or experiment in `docs/`, root or kit README files,
`.openspec-kit/`, distributable skills, or the distribution payload.

#### Scenario: Experimental implementation exists locally
- **WHEN** the experiment is under implementation or evaluation
- **THEN** only change-local records, experimental source, a project-local entry point, and focused tests name or depend on it

#### Scenario: Experiment is removed
- **WHEN** its terminal removal route completes
- **THEN** no permanent user-facing or kit-facing guidance, discovery, accepted specification, or executable surface remains from the experiment
