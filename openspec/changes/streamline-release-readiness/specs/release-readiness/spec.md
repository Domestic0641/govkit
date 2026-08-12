## ADDED Requirements

### Requirement: One project-owned command prepares and verifies a release

Release maintainers and agents SHALL use one project-owned root command with
one explicit candidate tag to perform the supported release-readiness journey.
The command SHALL validate the explicit tag and source, execute every required
OpenSpec and project check without deliberately repeating the same test file,
report concise phase progress and elapsed timing, preserve actionable failure
diagnostics, prepare or verify the unpublished annotated local candidate, and
produce exact commit/tree and evidence output. It SHALL NOT infer a latest
version, modify a published tag, push a branch, publish a package or GitHub
Release, deploy, or bypass independent review, exact publication authority,
fresh canonical-clone proof, or final Human Acceptance.

#### Scenario: Maintainer prepares a later candidate with one command
- **WHEN** a maintainer invokes the root release command with an explicit unused human-readable tag from a clean qualified source
- **THEN** the command runs each required check once, reports phase timings, creates or verifies only the matching unpublished local annotated candidate, and stops with exact evidence before canonical publication

#### Scenario: A validation or test phase fails
- **WHEN** any required release-readiness phase returns a failure or produces an unexplained inconsistent result
- **THEN** the command exits nonzero, identifies the failing phase, preserves its actionable diagnostics and elapsed time, and performs no canonical publication effect

#### Scenario: Publication authority is absent
- **WHEN** local candidate preparation succeeds but stable independent review and exact owner approval for the named tag, commit/tree, remote, command, and immutable consequence are not both present
- **THEN** the command stops before push and reports the remaining gate without inferring authority from successful checks

#### Scenario: Exact publication and canonical verification are authorized
- **WHEN** stable independent review exists and the owner separately authorizes the exact non-force tag-only publication operation for the prepared candidate
- **THEN** the command may push only that tag, verify it from a fresh normal full canonical clone, record exact identity and supported setup results, and stop for final Human Acceptance

### Requirement: Release checks avoid fixed-delay and duplicate-suite friction

Release-readiness automation SHALL use observable readiness or process events
instead of fixed-duration sleeps for interactive test coordination wherever the
system exposes such an event. The release command SHALL maintain one explicit
nonduplicative test selection so focused confidence and the complete required
coverage do not rerun the same test file merely because separate documented
commands overlap. Any retained wait or repeated test SHALL have a documented
risk-based reason and bounded timeout.

#### Scenario: Interactive fixture becomes ready early
- **WHEN** the child process exposes the expected approval prompt before its timeout
- **THEN** the test responds immediately without waiting for a fixed sleep interval

#### Scenario: Required test inventory overlaps
- **WHEN** focused and broader release-check groups contain the same test file
- **THEN** the release command schedules that file once while retaining the intended aggregate coverage

#### Scenario: Readiness never arrives
- **WHEN** an interactive fixture does not expose the expected event within its bounded timeout
- **THEN** the test fails with the observed output and timeout reason rather than sleeping indefinitely or silently continuing
