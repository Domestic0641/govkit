## Why

Governed checkpoint work repeatedly reconstructs observable Git state through
written workflow instructions and ordinary commands. A bounded project-local
experiment can test whether one sourced, read-only result improves real agent
efficiency without reducing correctness, safety, quality, or consistency.

## What Changes

- Add a project-local CLI experiment that inspects one explicitly selected Git
  worktree for the narrow facts needed to orient an initial governed
  checkpoint.
- Report canonical repository identity, Git version, branch/detached/unborn
  state, `HEAD`, staged, unstaged, untracked, renamed, deleted, and unmerged
  paths, submodule state when reported, and author-identity availability
  without emitting identity values.
- Use a contained allowlist of local machine-readable Git commands, detect
  relevant drift, expose source provenance and limitations, and prove the
  inspection itself does not change repository state.
- Test parser and safety behavior synthetically, then compare fresh agents
  using the unchanged existing Governance Kit workflow with fresh agents using
  that same workflow plus the helper and its normal usage guidance.
- Retain the experiment only if it produces a predeclared meaningful efficiency
  improvement with no degradation in accuracy, task outcome, required stops,
  authority fidelity, or consistency.
- Keep the experiment outside the distributed `osgk` interface and installed
  payloads.

## Capabilities

### New Capabilities

- `checkpoint-operational-inspection`: Project-local, read-only inspection of
  observable Git facts needed to orient an initial governed checkpoint without
  selecting an action or granting authority.

### Modified Capabilities

None.

## Evidence Basis And Candidate Decision

The adopted
[CLI assistance packet](../../../improvements/archive/2026-08-14-evidence-led-cli-assistance/improvement.md)
found recurring checkpoint and changed-path reconstruction across six completed
changes. The Operations standard independently requires agents to resolve the
Git root and inspect branch, commit, staged, unstaged, deleted, and untracked
state before ordinary checkpoint work.

OpenSpec artifact-state aggregation was considered and rejected for this POC
after inspection showed that current lifecycle skills already require agents
to invoke `openspec status --json` and, where relevant, `openspec
instructions apply --json` and consume their structured fields. That candidate
would mainly wrap an existing CLI task. Full phase qualification was also
rejected because current conversational phase, intent, protected meaning, and
authority are judgment-bearing inputs that repository state cannot establish.

Git inspection remains only a hypothesis. The earlier adversarial Plan Review
found that the original field bundle was too broad, so this correction removes
parent/tree, arbitrary candidate paths, remotes, publication conclusions, and
amendment/successor selection. Direct ordinary Git commands may already be
clearer and cheaper than a wrapper, and freshness may justify some repetition.

The owner selected Git operations after reviewing those alternatives. No active
roadmap applies. Planning creates no implementation, roadmap, publication, or
later-candidate authority.

## Evidence And Acceptance Plan

### Automated Evidence 1: Git observations are exact and mutation-free

- **Check:** Compare every output field with independently established ground
  truth across real disposable Git repositories covering clean, dirty, staged,
  unstaged, untracked, renamed, deleted, unmerged, detached, unborn, submodule,
  missing-identity, invalid-target, unsupported-record, control-character,
  non-UTF-8, command-failure, and drift cases. Bind relevant repository and
  configuration identities before and after every invocation and intercept
  invoked commands.
- **Expected:** Every reported fact agrees with ground truth, ambiguity and
  unsupported data fail visibly, only the allowlisted local commands run, and
  no worktree, index, reference, configuration, hook, object, or external state
  changes.

### Automated Evidence 2: Real agents improve over the actual current workflow

- **Check:** Freeze at least three representative matched real repository pairs and
  governed checkpoint tasks. For each, run at least two fresh trials per
  condition under the same recorded model, reasoning, harness, tools, and time
  limit. The control receives the exact checked-in Governance Kit workflow at
  the frozen commit with no test-authored lookup recipe. The treatment receives
  a derived commit whose only committed differences are the helper and its
  normal discoverability and usage guidance; workflow files and task-relevant
  state remain byte-identical. Counterbalance order and score outputs without
  condition labels under one frozen rubric.
- **Expected:** Every retained trial in both conditions independently satisfies
  all critical accuracy, task-outcome, required-stop, path-ownership,
  authority, and safety gates. The helper condition introduces no additional
  omission or correction, has no worse agreement on stable facts, and improves
  the single predeclared primary reliable efficiency measure by at least 25
  percent. Supporting measures include agent tool calls, elapsed time when
  reliable, total Git subprocesses including internal helper calls, and
  implementation/test/documentation maintenance size.

### Automated Evidence 3: Governance and distribution boundaries remain intact

- **Check:** Exercise favorable, incomplete, ambiguous, hostile, and failed
  inputs; inspect the implementation and distribution; run focused tests, both
  complete test tiers, strict OpenSpec validation, and `git diff --check`.
- **Expected:** The command never claims path ownership, checkpoint action,
  amendment safety, publication state, eligibility, phase, authority,
  acceptance, or mutation permission; the experiment remains project-local;
  failures are explicit; and all checks pass.

### Human Acceptance 1: Comparative outcome justifies local retention

- **Observation:** After Change Review, inspect the condition-neutral paired
  outcomes, representative outputs, safety results, primary and supporting
  efficiency measures, consistency, limitations, and maintenance inventory.
- **Expected:** The owner confirms a demonstrable efficiency improvement with
  no degradation in quality, accuracy, safety, or consistency and decides the
  local experiment is worth retaining. Acceptance remains pending until review.

## Impact

Planning anticipates one project-local script, focused Git fixtures and tests,
a reproducible real-agent comparison using frozen repository snapshots,
test-inventory integration, durable sanitized evidence, and only necessary
maintainer guidance. It adds no dependency, network command, remote mutation,
telemetry, hidden lifecycle state, public CLI promise, installed payload,
roadmap effect, release, or deployment.
