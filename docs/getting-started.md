# Get started with the Governance Kit

Clone the canonical Governance Kit repository normally, then run its root
`osgk` command with one explicit absolute target path. The same command creates
and installs into a new local Git project, installs into an existing clean Git
project, upgrades a recognized current installation, or reports
`already-current`.

One command selects the outcome: a missing path leads to create-and-install, a
clean Git repository leads to install, and a recognized current installation
leads to upgrade or `already-current`. “Recognized” means its committed state,
managed files, and predecessor evidence all pass validation. For root
`AGENTS.md`, only the marked Governance Kit block is managed; project-owned
instructions before or after that block may change after installation.

## Prepare the source checkout

You need Git, Node.js 22 or newer, and exact OpenSpec 1.8.0:

```sh
git clone https://github.com/Domestic0641/openspec-governance-kit.git
cd openspec-governance-kit
git remote -v
OSGK_TAG="$(git for-each-ref --sort=-version:refname --format='%(refname:short) %(objecttype)' refs/tags | awk '$2 == "tag" && $1 ~ /^v[0-9]+\.[0-9]+\.[0-9]+$/ { print $1; exit }')"
test -n "$OSGK_TAG"
git checkout --detach "$OSGK_TAG"
git status --short
node --version
openspec --version
```

`OSGK_TAG` resolves the highest stable SemVer annotated tag in the canonical
full clone. This keeps installation exact without embedding a version that
must be manually updated. `main` is the moving development line and an
arbitrary checkout of it is not the supported release. Use exactly the
canonical remote and a clean detached checkout at the resolved tag. If OpenSpec
is missing or is not 1.8.0, install that
machine-wide prerequisite separately:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

## Understand approval before choosing a path

Every supported path uses this command shape:

```sh
./osgk '/absolute/path/to/project'
```

The target is mandatory. Assessment is read-only. Before a repository
mutation, the utility shows the exact plan and asks you to type `approve`.
Cancellation, refusal, or unsupported state leaves that plan unapplied.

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
files prove a supported current installation. It validates the marked block in
root `AGENTS.md`, preserves every surrounding project-owned byte, and refuses
missing, duplicate, malformed, or changed block boundaries. After `approve`,
success creates one verified upgrade commit. Repeating the exact source against
an exact current v2 installation reports `already-current` and asks for no approval,
then writes nothing.

## If the utility stops

Read the consolidated [setup reference](toolkit-setup.md) for source and target
qualification, installation, recognized-current upgrade, `already-current`,
approval and replay, refusal, checkpointing, cleanup, and recovery.
