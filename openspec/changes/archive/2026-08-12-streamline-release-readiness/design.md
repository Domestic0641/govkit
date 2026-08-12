## Context

The published `v0.3.0` release procedure is correct but operationally awkward.
It presents seven commands, runs focused test files and then repeats them in the
full wildcard suite, emits large successful validation JSON, and exercises two
interactive fixtures through fixed 15-second plus 5-second sleeps. Strict
OpenSpec validation itself measures under a second per command here; repeated
and deliberately delayed tests dominate the perceived wait.

`v0.3.0` is already canonical and immutable. Its owning
`stabilize-release-architecture` change must be accepted and archived before
this change executes and rebases its delta against the resulting accepted
specification. This work improves only a later explicit release. The owner's
later direction supersedes the earlier plan's no-release-CLI boundary only for
this project-owned successor.

## Goals / Non-Goals

**Goals:**

- Give maintainers one root `./osgk-release` entry point with automatic
  canonical version discovery and a visible, overridable bump policy.
- Run required proof once with visible phase timings and concise success output.
- Preserve complete actionable diagnostics on failure.
- Replace fixed PTY sleeps with prompt/event-driven coordination and bounded
  timeouts.
- Compose candidate preparation, stable review, exact publication approval,
  tag-only push, canonical verification, and final acceptance without merging
  their authority gates.

**Non-goals:**

- Changelog-derived bump inference, GitHub Release generation, package
  publication, stable branches, deployment, or modification of `v0.3.0`.
- A distributed release command. Release creation remains project-owned.
- Replacing OpenSpec or test-runner behavior with another orchestration system.

## Decisions

### Use one thin resumable root command

`osgk-release` accepts no positional tag. It reads canonical tags matching the
stable `vMAJOR.MINOR.PATCH` form, rejects ambiguous or malformed version state,
and calculates the next minor version by default. `--patch`, `--minor`, and
`--major` select the other explicit bump policies; the flags are mutually
exclusive. The command displays the latest canonical version, selected policy,
and exact candidate before creating anything. For `v0.3.0`, the default is
`v0.4.0`; patch is `v0.3.1`, and major is `v1.0.0`.

It then inspects local/canonical ref state and the clean source checkpoint to
determine only the mechanically eligible step. State never grants authority.
The invocation asks for the bump policy, qualifies the candidate commit/tree,
and creates the annotated tag only inside its disposable clone. It displays the
exact tag object and publication effect and waits for immediate confirmation.
Declining cleans the clone and leaves no new local state; confirming transfers
the tag and publishes it in the same invocation. It never infers approval from
Markdown, changelog contents, or commit messages and never uses a floating
version.

The final interaction is strict yes/no: after the complete disclosure it asks
`Publish now? [yes/no]:`. Only normalized `yes` proceeds; every other response
is a safe decline. Exactness comes from the immediately preceding immutable
facts, not from making the operator retype the version.

The command remains a small coordinator. Existing OpenSpec, Node test, Git, and
`osgk` behavior stay authoritative. It reports stable phase names, elapsed
duration, pass/fail, exact candidate facts, and the next retained gate.

### Build one nonduplicative release-check inventory

The command owns one ordered inventory: runtime/version, strict accepted specs,
strict active changes, all required Node test files exactly once, and diff
integrity. Focused labels may group or report files, but they do not schedule a
second invocation. Successful validator JSON is summarized; raw stdout/stderr
is retained and emitted for a failing phase.

This removes duplication without reducing coverage. Tests verify inventory
uniqueness and prove every required file is present.

### Separate fast feedback from release qualification

The ordinary repository suite runs deterministic contract, documentation,
policy, preflight, and release-coordinator tests and targets less than 30
seconds on the reference environment. Heavyweight setup tests that repeatedly
clone repositories, generate integrations, install, upgrade, create worktrees,
or exercise recovery live in an explicit integration tier.

Release qualification runs the fast tier once, then one focused integration
inventory. Repeated setup journeys may share only immutable prepared source
fixtures; each mutation or recovery risk retains an isolated target. One final
real `osgk` candidate journey proves end-to-end composition. A checked mapping
binds every test file and named release risk to exactly one tier.

Automated ownership is unique across layers. Compact toolkit-sync fixtures own
one install/upgrade/already-current lifecycle, one optional-worktree operation,
and injected recovery boundaries. Bootstrap tests own source qualification,
public disclosure, checkpoint diagnostics, and CLI argument refusal without
repeating full setup journeys. The final real candidate journey and Human
Acceptance prove public-command composition once.

### Replace PTY sleeps with output-triggered interaction

Interactive root-command tests spawn the child process and wait for the actual
approval prompt in its output. They write `approve` immediately, close input at
the correct boundary, and use a bounded timeout that fails with captured output.
No arbitrary post-response sleep remains. If the platform cannot expose prompt
events reliably, execution must record the limitation and choose the smallest
bounded fallback rather than hiding a fixed delay.

### Keep release gates explicit and resumable

Candidate preparation records the intended tag, commit/tree, remote absence,
timings, and limitations. Tag construction remains disposable until the exact
publication prompt. Independent Change Review and exact owner approval remain
external authority facts that the operator must possess before confirming.

Only when the exact tag, commit/tree, canonical remote, non-force push command,
and immutable consequence have external governance approval may the command
offer publication confirmation. Contained argv-based Git validates the exact
endpoint, disables hooks and ambient configuration, uses `--no-follow-tags`,
and pushes only `refs/tags/<tag>:refs/tags/<tag>`. It compares canonical refs
before and after, then uses a fresh normal canonical clone
for identity, source qualification, installation, upgrade, and
`already-current` proof. Post-push failure preserves the immutable tag, reports
the exact partial success and diagnostics, and stops for a superseding release.
Final Human Acceptance remains outside automation.

### Prefer one resumable command over alternatives

One interactive command is preferable to hidden local-tag state or a second
invocation: it asks for version policy, performs qualification, and makes the
consequential publication transition visible in one exact final prompt.

## Documentation Plan

- Replace command transcripts in project-owned `docs/release-readiness.md` with
  `./osgk-release [--patch|--minor|--major]`, its automatic selection policy,
  phases, output, stops, and resume gates.
- Mention the command from `docs/README.md` only if its existing release route
  needs a clearer label.
- Do not add the command or release-creation procedure to distributable
  `.openspec-kit/` documentation.

## Evidence and Acceptance

- **Automated Evidence 1:** benchmark current and corrected release checks;
  record default, integration, and end-to-end timings, tier coverage, unique
  inventory, and the removed fixed-delay floor. Require the default suite to
  complete within 30 seconds on the reference environment.
- **Automated Evidence 2:** exercise prepare success, phase failure, existing
  local/canonical tag refusal, dirty source, invalid tag, and no-authority stop
  in disposable repositories with no canonical writes.
- **Automated Evidence 3:** prove prompt-driven interactive tests respond on the
  observed event and fail with diagnostics on bounded timeout.
- **Automated Evidence 4:** after stable review and separate exact authority,
  exercise the real tag-only publication and fresh canonical-clone path for the
  later release.
- **Human Acceptance 1:** maintainer judges one-command preparation, progress,
  timing, failure output, and next-gate clarity before publication.
- **Human Acceptance 2:** owner approves or rejects the exact later tag push.
- **Human Acceptance 3:** owner judges the fresh canonical released journey
  before completion.

## Risks / Trade-offs

- A wrapper can obscure failing commands; preserve exact phase command and raw
  failure output while summarizing only success.
- Automatic state inference can blur authority; require durable exact review
  and approval facts and fail closed on ambiguity.
- Event-driven PTY handling can vary by platform; use observable output with a
  bounded timeout and test failure diagnostics.
- A smaller wall-clock time can tempt reduced proof; inventory uniqueness must
  prove deduplication rather than omission.

## Migration Plan

1. Implement the event-driven interactive harness and unique release-check
   inventory with focused tests.
2. Implement `osgk-release` preparation and failure/refusal behavior.
3. Replace the release-readiness transcript and run a fresh-reader check.
4. Benchmark and validate in disposable repositories without remote mutation.
5. Complete Change Review and Human Acceptance 1.
6. Obtain separate exact Human Acceptance 2 before the later tag-only push.
7. Run canonical verification and Human Acceptance 3 before completion.
