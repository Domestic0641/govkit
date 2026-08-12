## ADDED Requirements

### Requirement: One project-owned command prepares and verifies a release

After the preceding Git-native release architecture is accepted and archived,
release maintainers and agents SHALL use one project-owned root command to
perform the supported release-readiness journey. The command SHALL discover
the latest unambiguous canonical stable semantic-version tag, display the exact
patch, minor, and major candidates, ask the operator to select one with minor
as the default, and accept mutually exclusive `--patch`, `--minor`, or
`--major` preselection overrides. It SHALL validate the calculated
tag and source, execute every required
OpenSpec and project check without deliberately repeating the same test file,
report concise phase progress and elapsed timing, preserve actionable failure
diagnostics, qualify and report the candidate while keeping its tag disposable,
and in the same invocation ask whether to publish it. Only exact publication
confirmation SHALL transfer the annotated tag locally and push it. It
SHALL produce exact commit/tree and evidence output and SHALL NOT infer a bump
class from changelogs or commits, silently select or mutate a candidate, modify
a published tag, push a branch, publish a package or GitHub
Release, deploy, or bypass independent review, exact publication authority,
fresh canonical-clone proof, or final Human Acceptance.

The final prompt SHALL ask `Publish now? [yes/no]:`; only `yes` authorizes the
disclosed publication, while `no`, blank input, or any other response cancels
without transferring or publishing the disposable tag.

#### Scenario: Maintainer prepares the default later candidate with one command
- **WHEN** the latest canonical stable tag is `v0.3.0` and a maintainer invokes the root release command without a bump flag from a clean qualified source
- **THEN** the command displays patch `v0.3.1`, minor `v0.4.0`, and major `v1.0.0`, asks for a selection with minor as default, runs each required check once, and asks whether to publish the exact selected candidate

#### Scenario: Maintainer selects another bump policy
- **WHEN** a maintainer invokes the command with exactly one of `--patch`, `--minor`, or `--major`
- **THEN** the command deterministically calculates and displays all three next versions, clearly marks the selected candidate, and uses it for the same invocation's publication decision

#### Scenario: Version selection is unsafe
- **WHEN** canonical version state is missing, malformed, ambiguous, or the selected calculated candidate conflicts locally or canonically
- **THEN** the command exits nonzero with exact version diagnostics and performs no candidate or publication mutation

#### Scenario: A validation or test phase fails
- **WHEN** any required release-readiness phase returns a failure or produces an unexplained inconsistent result
- **THEN** the command exits nonzero, identifies the failing phase, preserves its actionable diagnostics and elapsed time, and performs no canonical publication effect

#### Scenario: Publication authority is absent
- **WHEN** read-only candidate qualification succeeds but stable independent review and exact owner approval for the named tag, commit/tree, remote, command, and immutable consequence are not both present
- **THEN** the command stops before push and reports the remaining gate without inferring authority from successful checks

#### Scenario: Exact publication and canonical verification are authorized
- **WHEN** stable independent review exists and the owner separately authorizes the exact non-force tag-only publication operation for the prepared candidate
- **THEN** the same invocation displays and obtains immediate confirmation for the exact disposable annotated tag and a contained argv-based push with `--no-follow-tags`, hooks disabled, and exact endpoint/ref comparison, transfers and pushes only that tag after confirmation, verifies it from a fresh normal full canonical clone, records exact identity and supported setup results, and stops for final Human Acceptance

#### Scenario: Canonical verification fails after a successful push
- **WHEN** the exact approved tag push succeeds but fresh-clone identity, qualification, setup behavior, or cleanup verification fails
- **THEN** the command reports the exact successful canonical effect and failing phase, preserves the immutable published tag without moving or deleting it, retains diagnostics and cleanup state, stops before final acceptance, and requires a separately governed superseding release

### Requirement: Release checks avoid fixed-delay and duplicate-suite friction

Release-readiness automation SHALL use observable readiness or process events
instead of fixed-duration sleeps for interactive test coordination wherever the
system exposes such an event. The release command SHALL maintain one explicit
nonduplicative tiered test selection: a fast default repository suite,
heavyweight integration qualification, and one final real release journey.
The default suite SHALL exclude repeated clone/install/upgrade/worktree/recovery
journeys and target completion within 30 seconds on the reference environment.
The release path SHALL retain mapped complete risk coverage without rerunning
the same test file merely because tiers overlap. Any retained wait or repeated
test SHALL have a documented risk-based reason and bounded timeout.

#### Scenario: Interactive fixture becomes ready early
- **WHEN** the child process exposes the expected approval prompt before its timeout
- **THEN** the test responds immediately without waiting for a fixed sleep interval

#### Scenario: Required test inventory overlaps
- **WHEN** focused and broader release-check groups contain the same test file
- **THEN** the release command schedules that file once while retaining the intended aggregate coverage

#### Scenario: Maintainer requests ordinary repository feedback
- **WHEN** a maintainer runs the documented default test command
- **THEN** deterministic repository coverage runs without heavyweight setup journeys and completes within 30 seconds on the reference environment

#### Scenario: Release qualification needs heavyweight proof
- **WHEN** the release command qualifies a candidate
- **THEN** it runs the fast tier once, the mapped integration tier once, and one real candidate journey while preserving every named release risk

#### Scenario: Readiness never arrives
- **WHEN** an interactive fixture does not expose the expected event within its bounded timeout
- **THEN** the test fails with the observed output and timeout reason rather than sleeping indefinitely or silently continuing
