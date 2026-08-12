## Why

The Governance Kit's supported setup path says it is one command, but a
maintainer must first freeze the source, build and hash a bespoke npm tarball,
then compose a long `npm exec` invocation. The sole maintainer explicitly
waived the final packaging walkthrough for the first usable release because
that release machinery made the ordinary create, install, and upgrade jobs too
hard to perform.

The accepted target-safety engine already provides the valuable behavior. The
smallest useful correction is to make a clean canonical repository clone the
trusted source and expose one repository-root command, while retiring the
portable package boundary that no current consumer needs.

This is a standalone owner objective. The V1 roadmap is complete and archived;
no active roadmap applies. The active messy/variant-upgrades improvement is a
separate migration outcome and remains unchanged.

## What Changes

- Add one executable repository-root `./osgk` entry point. From a clean full
  clone of `Domestic0641/openspec-governance-kit`,
  `./osgk /absolute/path/to/project` creates and installs into an absent local
  project, installs into a clean existing project, upgrades a valid
  recognized-current installation, or reports `already-current`.
- Modify the bootstrap coordinator to qualify and use its containing source
  checkout directly. It binds the clean source commit and tree, verifies the
  canonical remote identity and required predecessor objects, keeps source and
  target distinct, and continues to delegate assessment and mutation to
  Toolkit Sync.
- Preserve target classification, bounded reads, exact interactive mutation
  approval, pre-write replay, clean-branch and optional-worktree topology,
  project-owned content preservation, installed-state-last behavior,
  checkpoint verification, safe failure reporting, and refusal of unsupported
  legacy, damaged, partial, ambiguous, or divergent installations.
- **BREAKING:** Retire the locally packed `@domestic0641/osgk` tarball as a
  supported setup and release interface. Remove its package template, packer,
  embedded Git bundle and manifest acquisition path, artifact digest and
  inventory contract, npm invocation guidance, and package-only tests.
- Replace package-oriented getting-started and release-readiness guidance with
  clone-and-run instructions and evidence. The supported release identity is
  the exact clean source commit/tree rather than a locally packed npm version.
- Explicitly accept the loss of a portable self-contained artifact,
  independent tarball-digest verification, installation without a source
  clone, and npm-registry readiness. Reintroducing a distributed package would
  require a later governed change.
- Require a non-shallow source with every predecessor object needed by the
  recognized-current compatibility contract. Missing objects stop before
  target mutation with actionable full-clone guidance; they never weaken
  upgrade recognition.

The owner confirmed this protected meaning and the planning sequence by
replying `agree. approve` on 2026-08-12 after reviewing the complete
remove/keep/modify analysis and consequences. That confirmation authorizes
this first plan, its `initiate:` checkpoint, and automatic Plan Review
Preflight only. It grants no implementation, target mutation, publication,
release, push, acceptance, completion, or legacy-migration authority.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-installation`: Replace the packed npm bootstrap contract with a
  repository-root clone-and-run contract while preserving installation,
  approval, preservation, validation, checkpoint, and recovery guarantees.
- `toolkit-upgrade`: Obtain the exact incoming source from the qualified local
  clone rather than an embedded package bundle, require the predecessor object
  closure locally, and replace packaged real-use proof without weakening
  recognized-current upgrade behavior.

## Impact

- Add a root `osgk` launcher and simplify
  `.openspec-kit/bin/osgk.mjs` around direct source qualification.
- Remove `.openspec-kit/bin/pack-osgk.mjs` and
  `.openspec-kit/package/package.json`; remove package-specific bootstrap code
  while retaining the coordinator, Toolkit Sync engine, distribution
  manifest, release-evidence graph, and source/target safety checks.
- Rewrite package-centric coverage in `tests/osgk-bootstrap.test.mjs`,
  `tests/toolkit-documentation.test.mjs`, and
  `tests/first-usable-release.test.mjs`; retain and adapt route, approval,
  replay, failure, upgrade, and checkpoint cases.
- Update `README.md`, `.openspec-kit/README.md`,
  `.openspec-kit/docs/getting-started.md`, focused installation/upgrade guides,
  `docs/README.md`, and `docs/release-readiness.md` so the root command is the
  only supported front door and the retired package is not implied.
- Update accepted installation and upgrade contracts at completion. No
  roadmap, improvement packet, external target, registry, remote, tag, push,
  deployment, or release state is changed by this plan.

## Evidence and Acceptance Plan

### Automated Evidence 1: Direct source qualification is exact and read-only

- **Check:** Exercise a canonical clean full clone plus dirty, wrong or
  ambiguous identity, shallow, partial/promisor, missing-predecessor,
  submodule/callback, unsafe nested, and source-equals-target cases. A promisor
  fixture records attempted remote contact and source object state.
- **Expected result:** Only the qualified full clone reaches target assessment.
  Every refused source stops before target inspection or mutation, network
  access, lazy fetch, or source object growth and gives a privacy-safe remedy.

### Automated Evidence 2: The root command produces every supported outcome

- **Check:** Invoke the actual root command in disposable repositories for
  create-and-install, clean install, recognized-current v1/v2 upgrade,
  `already-current`, and one optional-worktree install or upgrade.
- **Expected result:** Each route has the exact expected commits, paths,
  installed-state blob, clean status, topology, and `HEAD`; the worktree case
  preserves the primary checkout and existing registrations.

### Automated Evidence 3: Retained approval and failure safeguards still hold

- **Check:** Exercise unsupported classification, both cancellation gates,
  noninteractive and blanket approval refusal, plan/source/target drift,
  runtime failure, terminal escaping, and representative after-write failure.
- **Expected result:** Unapproved effects remain unchanged; approved failures
  retain the exact allowlisted ledger, missing-checkpoint truth, privacy, and
  documented recovery boundary.

### Automated Evidence 4: Package retirement and documentation are coherent

- **Check:** Verify current implementation, configuration, tests, and user
  documentation have no supported npm-package, tarball, bundle, or package
  identity dependency; treat accepted specs pending completion sync, this
  active change, and archived history as explicit lifecycle/history
  exceptions. Run a restricted-packet fresh-reader check, focused links and
  distribution checks, the full suite, strict OpenSpec validation, delta
  applicability, and `git diff --check`. After completion sync, separately
  verify accepted specs contain only the clone-and-run contract.
- **Expected result:** The executable and human entry path are singular and
  understandable, intentional historical/lifecycle references are accounted
  for, fresh-reader comments are dispositioned, and completion leaves no
  accepted package contract.

### Human Acceptance 1: The clone-and-run workflow is usable and safe

- **Observation:** After stable Change Review and under separately authorized
  disposable-target operations, the owner follows documented
  `./osgk <target>` flows for an absent project and recognized-current project,
  observes one representative cancellation and one safe failure, and reviews
  prerequisites, route selection, approval, result, and recovery language.
- **Expected result:** No package build, digest transfer, npm command,
  environment variable, or manual helper sequence is required; successful,
  cancelled, and failed outcomes are understandable and preserve their stated
  effects.
- **Timing:** After stable Change Review and before acceptance. Automated and
  fresh-reader evidence cannot infer this owner decision.
