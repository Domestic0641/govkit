# Get started with the Governance Kit

Use one `osgk` command to create and install into a new local Git project,
install into an existing clean Git project, or upgrade a recognized current
installation. The target does not need a GitHub remote.

This release is an unpublished local npm tarball. As the Kit maintainer, use a
previously prepared `.tgz` plus its SHA-256 digest, or build and verify one from
a clean source checkout before continuing. The first usable product state is
V0.1 (released package version 0.3.0); its supported package identity is
`@domestic0641/osgk@0.3.0`, not a `0.1.0` package or tag.

## Check prerequisites and verify the package

You need Git, Node.js 22 or newer, npm, and exact OpenSpec 1.8.0:

```sh
git --version
node --version
npm --version
openspec --version
printf '%s  %s\n' '<expected-sha256>' '/absolute/path/to/domestic0641-osgk-0.3.0.tgz' | sha256sum --check -
```

Replace both placeholders in the last command. Do not continue unless it
reports `OK`. If OpenSpec is missing or has another version, install the exact
machine-wide prerequisite separately:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

`osgk` reports this command when needed but never runs it for you.

If no prepared artifact exists, from the clean Kit source checkout run:

```sh
node .openspec-kit/bin/pack-osgk.mjs . /absolute/path/to/package-output
sha256sum /absolute/path/to/package-output/domestic0641-osgk-0.3.0.tgz
```

The pack command verifies the tarball before returning its path, digest, and
source identity. Use that reported tarball and digest below. Package
construction requires a clean committed source tree and binds the artifact to
that commit.

## Understand approval before choosing a path

Every path uses the same command shape:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/project'
```

`npm exec --yes` lets npm use the verified local package without another npm
prompt. `--ignore-scripts` disables package lifecycle scripts. Neither option
approves repository changes.

The utility first performs bounded read-only package, runtime, and target
checks. Before any repository mutation, it displays the exact plan and asks
you to type `approve`. Your response applies only to that displayed plan; the
utility recomputes it immediately before mutation. Cancellation or unsupported
state stops without applying the plan.

## Path 1: Create a local Git project and install

Choose an absolute path that does not exist:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/new-project'
```

The utility asks once before creating the local project and again before
installing the Kit. Success produces two clean local commits—project creation
and Kit installation—and no remote. Failure before creation finishes leaves
the requested target absent.

Next, start a fresh selected-agent session in the new project and ask it to
initiate one authorized outcome. Use Roadmap Develop first only when the
objective genuinely needs several sequenced changes.

Copyable agent prompt:

> Create a brand-new local Git project at `/absolute/path/to/new-project` and
> install the Governance Kit from
> `/absolute/path/to/domestic0641-osgk-0.3.0.tgz`. First verify the package and
> prerequisites, show me every proposed effect, and stop for the exact approval
> required by the installer. Do not create a remote.

## Path 2: Install into an existing clean project

The target must be the root of a clean Git repository on a branch with at
least one commit. It must not already contain Governance Kit or OpenSpec state.
A safe remote is optional.

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/existing-project'
```

The utility recommends `install`, displays the complete plan, and applies it
only after `approve`. Success creates one verified local installation commit
and leaves the worktree clean. Cancellation leaves the target unchanged.

Next, start a fresh selected-agent session so it loads the installed
instructions, then ask it to initiate the authorized project outcome.

Copyable agent prompt:

> Install the Governance Kit from
> `/absolute/path/to/domestic0641-osgk-0.3.0.tgz` into the existing clean Git
> project at `/absolute/path/to/existing-project`. Verify prerequisites and
> target eligibility first, show the complete plan, and stop for the exact
> installer approval before mutation.

## Path 3: Upgrade a recognized current installation

Use the same command with a clean Kit-enabled repository:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/kit-enabled-project'
```

The utility recommends `upgrade` only when recorded evidence and Kit-managed
files prove a supported current installation. After `approve`, success creates
one verified upgrade commit. Repeating the same package against an exact
current v2 installation reports `already-current`, asks for no approval, and
writes nothing.

Next, start a fresh selected-agent session before beginning more project work.

Copyable agent prompt:

> Assess the clean Kit-enabled project at
> `/absolute/path/to/kit-enabled-project` against
> `/absolute/path/to/domestic0641-osgk-0.3.0.tgz`. Proceed only if it is a
> recognized-current upgrade, show the exact plan, and stop for the required
> approval. Do not repair unsupported or divergent state.

## Make editor synchronization stop on divergence

As a user-controlled defense against an editor Sync automatically merging
divergent local and remote histories, you may enable fast-forward-only pulls in
this repository:

```sh
git config --local pull.ff only
```

With this setting, `git pull` and editor synchronization stop visibly when a
fast-forward is impossible. Inspect the divergent refs and qualify recovery
before changing history. The Governance Kit does not run this command, change
Git configuration or branch protection, select a remote, push, or recover refs
for you. Fast-forward-only pull cannot prove a commit unpublished and does not
replace the workflow's fresh publication and amendment-safety checks. A push
from another clone may remain invisible until the next fetch; this setting
prevents that later discovery from becoming an automatic merge.

## If the utility stops

Do not remove governance files or repair an unsupported repository merely to
make installation continue. Read the focused [installation
contract](toolkit-installation.md) for target qualification, approval,
checkpoint, cleanup, and recovery details, or the [upgrade
contract](toolkit-upgrade.md) for recognized predecessors and replay.

Maintainers can find the full package-build and release-candidate evidence gate
in [Verify the first usable release candidate](../../docs/release-readiness.md).
