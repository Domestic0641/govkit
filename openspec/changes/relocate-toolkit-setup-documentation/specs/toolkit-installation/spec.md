## MODIFIED Requirements

### Requirement: Command-first quickstart routes each target state honestly
The source repository SHALL provide `docs/getting-started.md` as the complete
command-first setup procedure, linked from the source README and source
documentation index. The distributable kit SHALL retain
`.openspec-kit/docs/getting-started.md` as a concise installed-kit entry point
that identifies the canonical source repository, instructs the maintainer to
make a normal full clone and automatically select its highest stable annotated
semantic-version tag, warns that moving `main` is not supported, names the
root Getting Started path in that checked-out release, and provides enough
local prerequisite and stop information to fail safely when the source or
guide is unavailable.

The complete root guide SHALL instruct the maintainer to use one copyable
`./osgk /absolute/path/to/project` command, with documented target-selection
behavior, expected result, approval boundary, and next step for three pathways:

1. create a genuine local Git project with an initial commit and no hosted
   remote, then install from the separate trusted source clone;
2. install from that source into an existing clean Git project with no kit or
   OpenSpec state; and
3. assess and upgrade an existing valid recognized-current kit installation
   from that source.

The third pathway SHALL also document repeat invocation against a fully valid
v2 installation of the exact incoming source: it reports `already-current`,
exits successfully, requests no mutation approval, writes nothing, and creates
no checkpoint.

The new-project route SHALL fail if the chosen target exists, avoid
overwriting files, and make the initial commit with command-scoped Git identity
instead of changing global configuration. Commands SHALL keep source and
target distinct, require no package build, tarball, digest transfer, npm
invocation, environment variable, or internal helper argument, use the exact
clean current branch as normal topology, present optional worktree isolation
explicitly, perform assessment under invocation authority, and stop before
every separately required target mutation. They SHALL NOT create or require
GitHub target state. Tests SHALL invoke the actual root command in disposable
repositories and exercise assessment/apply mechanics through the same
coordinator and Toolkit Sync engine.

#### Scenario: Owner starts a local project
- **WHEN** a reader invokes `./osgk` from the qualified clone, selects a genuinely absent local-project path, and accepts the recommended creation/install route
- **THEN** it safely creates a committed local target with no remote, keeps the trusted source separate, and reaches read-only installation assessment without implying write approval

#### Scenario: Owner installs into an existing clean project
- **WHEN** a reader invokes the same root command for an existing clean committed target
- **THEN** it reaches the same read-only clean-install assessment on its exact current branch with optional worktree isolation and an exact later approval stop

#### Scenario: Owner has existing kit state
- **WHEN** the same root command finds a valid recognized-current installation
- **THEN** it reaches read-only upgrade assessment without another read approval and stops before exact mutation approval

#### Scenario: Owner repeats the exact installed release
- **WHEN** the same root command finds a fully valid v2 installation whose source commit and tree equal the qualified clone
- **THEN** the quickstart identifies the successful `already-current` no-op, no mutation prompt, and unchanged target as the expected result

#### Scenario: Owner has unsupported kit state
- **WHEN** the target is legacy, damaged, partial, ambiguous, Roadmap Kit based, locally divergent, or otherwise unsupported
- **THEN** the guide reports that messy migration is outside this release and stops without installation or upgrade mutation

#### Scenario: Installed owner needs setup or upgrade guidance
- **WHEN** an installed-kit reader needs to install elsewhere, upgrade, or diagnose setup but does not have a qualified source checkout
- **THEN** the local entry point provides canonical clone and stable-tag selection, rejects moving `main` as normative, and directs the reader to the complete root guide in that exact checkout

#### Scenario: Documented commands are tested
- **WHEN** automated documentation evidence invokes the copyable root command in disposable repositories
- **THEN** evidence matches source qualification, target selection, Git state, assessment class, recommendation, topology, approval stop, and result without constructing or consuming a package artifact
