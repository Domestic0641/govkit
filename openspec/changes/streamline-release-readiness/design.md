## Context

The published `v0.3.0` release procedure is correct but operationally awkward.
It presents seven commands, runs focused test files and then repeats them in the
full wildcard suite, emits large successful validation JSON, and exercises two
interactive fixtures through fixed 15-second plus 5-second sleeps. Strict
OpenSpec validation itself measures under a second per command here; repeated
and deliberately delayed tests dominate the perceived wait.

`v0.3.0` is already canonical and immutable. This change can improve only a
later explicitly named release and must not move or delete the published tag.

## Goals / Non-Goals

**Goals:**

- Give maintainers one root `./osgk-release <explicit-tag>` entry point.
- Run required proof once with visible phase timings and concise success output.
- Preserve complete actionable diagnostics on failure.
- Replace fixed PTY sleeps with prompt/event-driven coordination and bounded
  timeouts.
- Compose candidate preparation, stable review, exact publication approval,
  tag-only push, canonical verification, and final acceptance without merging
  their authority gates.

**Non-goals:**

- Latest-version discovery, automatic version increments, changelog or GitHub
  Release generation, package publication, stable branches, deployment, or
  modification of `v0.3.0`.
- A distributed release command. Release creation remains project-owned.
- Replacing OpenSpec or test-runner behavior with another orchestration system.

## Decisions

### Use one thin root command with explicit modes derived from durable state

`osgk-release` accepts exactly one explicit tag. It inspects local/canonical ref
state, the clean source checkpoint, and durable change evidence to determine
whether it may prepare a local candidate, must stop for review/approval, or may
perform an exactly authorized publication and canonical verification. It never
uses a floating or inferred version.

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

### Replace PTY sleeps with output-triggered interaction

Interactive root-command tests spawn the child process and wait for the actual
approval prompt in its output. They write `approve` immediately, close input at
the correct boundary, and use a bounded timeout that fails with captured output.
No arbitrary post-response sleep remains. If the platform cannot expose prompt
events reliably, execution must record the limitation and choose the smallest
bounded fallback rather than hiding a fixed delay.

### Keep release gates explicit and resumable

Candidate preparation may create only an absent unpublished annotated tag after
green proof and a clean source checkpoint. The command records tag object,
commit/tree, remote absence, timings, and limitations, then stops. Independent
Change Review and exact owner approval remain external authority facts.

Only when the exact tag, commit/tree, canonical remote, non-force push command,
and immutable consequence have durable approval may the command push
`refs/tags/<tag>:refs/tags/<tag>`. It then uses a fresh normal canonical clone
for identity, source qualification, installation, upgrade, and
`already-current` proof. Final Human Acceptance remains outside automation.

## Documentation Plan

- Replace command transcripts in project-owned `docs/release-readiness.md` with
  `./osgk-release <explicit-tag>`, its phases, output, stops, and resume gates.
- Mention the command from `docs/README.md` only if its existing release route
  needs a clearer label.
- Do not add the command or release-creation procedure to distributable
  `.openspec-kit/` documentation.

## Evidence and Acceptance

- **Automated Evidence 1:** benchmark current and corrected release checks;
  record phase timings, unique test inventory, and the removed fixed-delay
  floor without promising a machine-independent absolute runtime.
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
