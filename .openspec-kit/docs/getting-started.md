# Get started with the Governance Kit

Clone the canonical Governance Kit repository normally, then run its root
`osgk` command with one explicit absolute target path. The same command creates
and installs into a new local Git project, installs into an existing clean Git
project, upgrades a recognized current installation, or reports
`already-current`.

One command selects the outcome: a missing path leads to create-and-install, a
clean Git repository leads to install, and a recognized current installation
leads to upgrade or `already-current`. “Recognized” means its committed state,
managed files, and predecessor evidence all pass validation.

## Prepare the source checkout

You need Git, Node.js 22 or newer, and exact OpenSpec 1.8.0:

```sh
git clone https://github.com/Domestic0641/openspec-governance-kit.git
cd openspec-governance-kit
git remote -v
git checkout --detach v0.3.0
git status --short
node --version
openspec --version
```

`v0.3.0` is the exact supported release selector. `main` is the moving
development line and an arbitrary checkout of it is not the supported release.
Use a normal full clone with exactly the canonical remote and a clean detached
checkout at that tag. Shallow or partial clones, missing predecessor objects, submodules,
Git callbacks, ambiguous remotes, and source/target nesting are refused. The
utility never fetches, repairs, or changes the source checkout. If OpenSpec is
missing or is not 1.8.0, install that machine-wide prerequisite separately:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

## Understand approval before choosing a path

Every supported path uses this command shape:

```sh
./osgk '/absolute/path/to/project'
```

The target is mandatory; there is no current-directory default or blanket
approval flag. Source qualification, the contained generation canary, and
target assessment are read-only. Before a repository mutation, the utility
shows the exact plan and asks you to type `approve`. It recomputes the plan
immediately before writing. Cancellation or unsupported state leaves the plan
unapplied.

If `osgk` refuses the source, stop and make a normal fresh full clone. Do not
fetch into or repair the refused checkout.

## Path 1: Create a local Git project and install

Name an absolute path that does not exist:

```sh
./osgk '/absolute/path/to/new-project'
```

The utility asks once before creating the project and again before installing
the Kit. Success produces two clean local commits—project creation and Kit
installation—and no remote. Failure before creation completes leaves the
requested target absent.

Next, start a fresh selected-agent session in the new project and ask it to
initiate one authorized outcome.

## Path 2: Install into an existing clean project

The target must be the root of a clean Git repository on a branch with at least
one commit and no Governance Kit or OpenSpec state:

```sh
./osgk '/absolute/path/to/existing-project'
```

The utility recommends `install`, displays the complete plan, and applies it
only after `approve`. Success creates one verified local installation commit
and leaves the worktree clean. Cancellation leaves the target unchanged.

## Path 3: Upgrade or confirm a recognized current installation

Use the same command with a clean Kit-enabled repository:

```sh
./osgk '/absolute/path/to/kit-enabled-project'
```

The utility recommends `upgrade` only when recorded evidence and Kit-managed
files prove a supported current installation. After `approve`, success creates
one verified upgrade commit. Repeating the exact source against an exact
current v2 installation reports `already-current`, asks for no approval, and
writes nothing.

## If the utility stops

For `source-identity-ambiguous`, `source-history-incomplete`,
`source-partial-clone-rejected`, or `predecessor-object-missing`, use a normal
fresh full clone; do not fetch into or repair the refused checkout. For target
refusal, do not delete governance files merely to make setup continue.

Read the focused [installation contract](toolkit-installation.md) for target
qualification, approval, checkpoint, cleanup, and recovery, or the [upgrade
contract](toolkit-upgrade.md) for recognized predecessors and replay.
Maintainers can verify an immutable source-ready checkout with [the release
readiness checklist](../../docs/release-readiness.md).
