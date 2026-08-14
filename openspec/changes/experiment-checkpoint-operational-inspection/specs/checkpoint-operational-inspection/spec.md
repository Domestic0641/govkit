## Purpose

Provide a bounded project-local experiment for inspecting observable Git
checkpoint facts without performing mutation or making governance decisions.

## ADDED Requirements

### Requirement: Inspection is explicitly targeted and read-only

The experimental command SHALL require one caller-selected Git worktree root.
It SHALL inspect only that worktree through a documented allowlist of local Git
commands with optional writes, prompts, paging, lazy object retrieval, hooks,
and external helpers disabled. It SHALL NOT invoke a remote command or modify
the worktree, index, references, configuration, remotes, hooks, object database,
or external systems.

#### Scenario: Worktree is inspected without mutation

- **WHEN** the caller selects a valid Git worktree root and invokes inspection
- **THEN** the command emits one result for that worktree and every bound repository and configuration identity remains unchanged

#### Scenario: Target is invalid or unsupported

- **WHEN** the selected path is absent, nested below the worktree root, bare, unsafe, unsupported, or cannot be inspected through the allowlist
- **THEN** the command emits a versioned structured failure without searching for another repository, invoking an unallowlisted command, or changing state

### Requirement: Inspection reports only supported sourced checkpoint facts

The command SHALL emit one versioned JSON envelope containing the selected
canonical worktree root, supported Git version, branch, detached or unborn
state, `HEAD` when applicable, staged, unstaged, untracked, renamed, deleted,
and unmerged path observations, Git-reported submodule state, and configured
author-identity availability without identity values. Every material group
SHALL name its source. Paths SHALL preserve repository-relative identity
through strict UTF-8 decoding and JSON escaping. Unsupported path bytes,
unknown required data records, or incompatible required shapes SHALL fail
visibly rather than be omitted or normalized.

#### Scenario: Mixed repository state is reported exactly

- **WHEN** the selected worktree contains staged, unstaged, untracked, renamed, deleted, or unmerged paths
- **THEN** the result preserves every reported path and relationship exactly with source provenance and without omitting unrelated observed state

#### Scenario: Detached, unborn, submodule, or missing-identity state is explicit

- **WHEN** `HEAD` is detached or unborn, a submodule state is reported, or configured author identity is unavailable
- **THEN** the command reports the corresponding established, not-applicable, or unavailable observation without guessing a branch, commit, identity value, or checkpoint consequence

#### Scenario: Relevant observations drift

- **WHEN** repeated repository identity or machine-readable status observations disagree during one invocation
- **THEN** the command returns a conflicting failure and makes no successful current-state claim

### Requirement: Success, failure, and parser behavior are exact

Success and failure envelopes SHALL use one documented schema family with
stable exit and stream behavior and no partial-success claim. The parser SHALL
handle the documented branch headers and ordinary, rename/copy, unmerged,
untracked, ignored when emitted, and submodule-bearing records for the
supported Git versions. It SHALL ignore only documented optional headers and
SHALL fail closed on unknown data records, malformed output, command failure,
unsupported versions, invalid UTF-8 paths, or inconsistent repeated snapshots.
Failure diagnostics SHALL identify the failed source contract without exposing
identity values, remote URLs, credentials, stack traces, or unrelated local
content.

#### Scenario: A source or parser contract fails

- **WHEN** an allowlisted Git command fails or returns malformed, unknown, unsupported, or conflicting required data
- **THEN** the command emits the stable failure envelope, returns its documented nonzero exit, emits no partial success, and preserves sensitive-value boundaries

### Requirement: Output retains governance and temporal boundaries

Every successful result SHALL state that it is a momentary observation, not a
path-ownership decision, overlap decision, checkpoint preview, checkpoint
action, publication result, amendment-safety result, eligibility decision,
phase declaration, authority grant, acceptance result, or permission to write.
The command SHALL NOT infer those meanings, persist lifecycle state, stage a
path, fetch a remote, create or amend a commit, or invoke another Governance
Kit workflow.

#### Scenario: Repository facts appear favorable

- **WHEN** all observed facts match one possible safe checkpoint path
- **THEN** the result still makes no ownership, overlap, action, publication, amendment, authority, lifecycle, acceptance, or mutation claim

### Requirement: Retention depends on synthetic and real-agent evidence

The command SHALL remain outside `.openspec-kit/distribution.txt`, the root
`osgk` installer, and installed-project payloads. Delivery SHALL prove
exactness and no mutation synthetically and SHALL compare real fresh-agent
outcomes using the unchanged checked-in Governance Kit workflow with outcomes
using that same workflow plus the helper and its normal usage guidance. No
test-authored lookup procedure SHALL be added to the control condition.

Retention SHALL require that every retained trial in both conditions
independently pass all critical accuracy, task-outcome, required-stop,
path-ownership, authority, and safety gates; matching a failed control SHALL
NOT establish non-degradation. The helper condition SHALL improve one reliably
observable primary efficiency measure, designated before trials, by at least
25 percent without worse omissions, corrections, or cross-trial agreement.
Internal Git subprocesses and maintenance size SHALL remain visible, and no
total-system-efficiency claim SHALL rely only on the agent-visible wrapper
invocation.

#### Scenario: All experimental gates pass

- **WHEN** synthetic safety, real-agent outcome, maintenance, usability, and predeclared efficiency evidence all pass
- **THEN** the project may retain the local experiment while making no public, distributed, broader CLI, or checkpoint-safety claim

#### Scenario: A safety, quality, or value gate fails

- **WHEN** inspection changes state, emits a false critical fact or authority implication, degrades a protected outcome, or fails the declared efficiency threshold
- **THEN** delivery stops with exact evidence and retained state without claiming success, accepting or archiving the capability, or promoting another CLI candidate
