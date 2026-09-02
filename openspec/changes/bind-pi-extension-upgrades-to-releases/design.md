## Context

The Pi extension is distributed from the repository root through an immutable
OSGK Git tag, while installed projects carry an exact compatibility contract.
`v1.9.0` changed the extension but retained `v1.5.4`, proving that ordinary
release qualification did not close that dependency. The preflight currently
collapses absent and mismatched packages into one status and emits no guidance
when its configured state is ready.

## Goals / Non-Goals

**Goals:**

- Make the project-required Pi action explicit at every relevant user entry point.
- Bind Pi-owned source changes to the ordinary candidate release.
- Preserve separate consent for repository changes and global Pi package changes.

**Non-Goals:**

- Automatically execute `pi install`, introduce a second release channel, or
  redesign Pi trust/authentication.
- Change Pi runtime/provider/model support or extension behavior.
- Publish `v1.9.1` during implementation.

## Decisions

### Use one shared compatibility result contract and human CLI renderer

The preflight will return a stable recommendation (`install`, `upgrade`,
`none`, or `indeterminate`) plus detected/required identities and an optional
exact instruction. Its normal CLI presentation is concise human-readable text;
an explicit structured-output mode and imported callers use the same result
object. This is preferred to raw JSON as the normal user interface or
caller-specific inference, which caused the current mismatch.

### Check once after Kit outcomes, without coupling success

One shared source-free post-operation hook will invoke the same read-only check
after `install`, `upgrade`, and `already-current`. Missing Pi is an explicit
skip; unreadable Pi state is an advisory limitation. The verified Kit outcome
is not rolled back because an optional separate user-level prerequisite is
absent. The check is not copied into the bootstrap adapters, installer engine,
and installed launcher.

### Gate changed Pi surfaces in release qualification

The release candidate already knows its canonical predecessor and candidate
tag. A focused check will diff only root `package.json` and
`.openspec-kit/pi/package/extensions/**`, the files that change the installed
Pi package runtime or its dependency declaration, then
require both the compatibility protocol's required tag and the extension's
embedded self-tag to equal the candidate only when that set changed. These are
the minimum independent values needed for a real handshake: an old installed
extension must not be allowed to trust a newer project's claimed requirement
as its own identity. Docs refer users to the preflight and tests inspect the two
authoritative values rather than owning copied release strings. Always forcing
the Pi pin to every OSGK tag was rejected because it creates meaningless
package upgrades; checking version text across documentation and fixtures was
rejected as brittle structural coupling that cannot add release truth.

### Correct through v1.9.1

The implementation will prepare protocol and guidance for candidate `v1.9.1`.
The release command must prove that identity dynamically against its selected
candidate. Publication and subsequent live Pi installation remain explicit
later gates.

## Risks / Trade-offs

- **`pi list` output may not distinguish source variants reliably** → parse only
  the supported exact canonical source forms and report `indeterminate` rather
  than guessing.
- **Post-operation advice could be mistaken for completed mutation** → label it
  as a recommendation and never invoke the command.
- **Either handshake identity can become stale if another tag wins the race** →
  release qualification compares both the protocol requirement and extension
  self-tag with its calculated candidate and refuses mismatch.

## Migration Plan

Implement and review the contract, publish `v1.9.1` only under separate owner
authority, upgrade a real older Pi package explicitly, then rerun compatibility
and a fresh Pi session. Rollback before publication is ordinary code revert;
after immutable publication, a defect requires a new patch tag.

## Verification Plan

- Extend the existing Pi preflight test with one table covering absent,
  mismatched, exact, unavailable, and unreadable observations plus aligned
  human/structured rendering.
- Extend the existing acquisition test with one injected shared-hook matrix;
  do not repeat full install, upgrade, and already-current Git journeys.
- Extend the existing release test with a named, table-driven candidate-binding
  check and run that focused pattern. Run the full release integration family
  only if publication, tag, push, or fresh-clone behavior changes.
- Extend existing documentation assertions semantically; do not bind prose or
  fixtures to copied release-version strings. Add no test file, tier, fixture
  framework, registry, score, or broad integration campaign.

## Documentation Plan

- `README.md` summarizes the optional Pi step and links to canonical details.
- `docs/getting-started.md` owns exact fresh-install Pi checking and action.
- `.openspec-kit/README.md` and `.openspec-kit/docs/getting-started.md` own the
  installed upgrade/check journey.
- `.openspec-kit/pi/package/README.md` explains install, upgrade, current, and
  removal semantics through the compatibility preflight without owning a
  duplicate release identity.
- `docs/release-readiness.md` explains the Pi-owned delta publication gate.

Each surface will name its audience and link rather than duplicate the complete
procedure. Materially revised instructions receive in-context writing review;
a Fresh Reader is required only if that review leaves journey ambiguity.
