# Get started with the Governance Kit

Use one `osgk` command to create and install into a new local Git project,
install into an existing clean Git project, or upgrade a valid current
installation. The target never needs a GitHub remote.

This release is provided as a local npm tarball; it is not published to an npm
registry. You need that `.tgz` file before running `npm exec`. A kit maintainer
normally supplies the tarball and its SHA-256 digest—the expected checksum. If
you maintain this source repository, create the tarball with the command in
[Package a source checkpoint as a maintainer](#package-a-source-checkpoint-as-a-maintainer);
that command prints the exact path and digest to use.

The first usable product state is V0.1; the supported package identity is
`@domestic0641/osgk@0.3.0`. V0.1 does not name a `0.1.0` package or tag.

`npm exec` does not create or discover the tarball. The `--package` value in
each command below is the path to the local file you received or created. npm
uses that file in its own temporary or cache location to run `osgk`; the
package itself remains at the path you supplied. The package contains an
immutable Git bundle; `osgk` creates its source checkout in the operating
system's temporary directory, never inside the target, and removes it after
the run only after verifying that it is still the complete tree it created.

## Check prerequisites and verify the package

The command requires Git, Node.js 22 or newer, npm, and exact OpenSpec 1.8.0:

```sh
git --version
node --version
npm --version
openspec --version
printf '%s  %s\n' '<expected-sha256>' '/absolute/path/to/domestic0641-osgk-0.3.0.tgz' | sha256sum --check -
```

Replace both placeholders in the final command with the digest and absolute
tarball path supplied by the maintainer. Do not continue unless it reports
`OK`.

If OpenSpec is missing or is not version 1.8.0, `osgk` stops and reports:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

That is separate machine-wide package administration. The utility never runs
it for you.

## Path 1: Create a local Git project and install

Choose an absolute path that does not exist, then run:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/new-project'
```

The utility first shows the exact new-project operation: an unpredictable
same-filesystem sibling, a minimal README, branch `main`, command-scoped commit
identity, initial commit, no remote, and final atomic rename. Type `approve` to
create it. The utility then assesses that real clean checkpoint, shows the
exact kit installation plan, and asks for a second `approve` before installing.

Expected result: the target has two clean local commits—project creation and
kit installation—and no remote. Failure before the atomic rename leaves the
target absent.

## Path 2: Install in an existing clean project

The existing target must be a clean Git root on a branch with at least one
commit and no Governance Kit or OpenSpec state. Here, *clean* means no
uncommitted changes, and *Git root* means the repository's top-level directory.
Governance state includes markers such as `.openspec-kit/`, the managed
Governance Kit block in `AGENTS.md`, or a legacy kit skill. If any such state
exists, run the command and let its read-only assessment classify the target;
do not assume this first-install path or remove the state yourself. A safe
remote is optional.

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/existing-project'
```

The utility recommends `install`, performs its bounded read-only assessment,
and displays every operation, plan identity, validation, checkpoint, and
failure/recovery boundary. Type `approve` to install and create one verified
local checkpoint. Cancellation leaves the target unchanged.

## Path 3: Upgrade a recognized supported prior installation

Use the same command with the clean kit-enabled repository:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/kit-enabled-project'
```

The utility recommends `upgrade` only for a recognized current installation:
a prior supported kit install whose recorded evidence and kit-managed files
still match a committed checkpoint in the repository's history. The detailed
guide calls the two supported tool-owned installation-record formats `v1` and
`v2`; you do not identify or edit them yourself. Type `approve`
to replay the displayed plan and create one verified upgrade checkpoint.
Legacy, damaged, partial, ambiguous, locally divergent, or otherwise
unsupported state stops without mutation; the utility does not attempt messy
migration.

If that valid v2 installation already records the exact source commit and tree
in the package, the utility instead reports `already-current` and exits
successfully. It shows no mutation plan, asks for no approval, writes nothing,
and creates no checkpoint. This is the expected result when you repeat the
same package command after a successful install or upgrade.

After a successful upgrade, start a fresh selected-agent session so it loads
the new kit instructions. Do not begin subsequent project work until the owner
authorizes it.

Read [Upgrade a recognized current installation](toolkit-upgrade.md) for the
supported-state and recovery details.

## Understand the two different `yes` decisions

`npm exec --yes` tells npm not to ask whether it may use the already verified
local tarball. `--ignore-scripts` prevents package lifecycle scripts. Neither
option approves repository changes. The `osgk` program rejects its own
`--yes`, piped approval, and noninteractive mutation. Repository mutation
requires typing `approve` at each displayed plan in an interactive terminal.

The utility escapes control characters in paths and other displayed Git text.
It binds your plain `approve` response to the displayed plan internally and
recomputes that plan immediately before mutation; you do not copy a plan ID.

## Select the target interactively or request a worktree

Omit the final target argument to have `osgk` offer the current directory:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk
```

Direct mutation of the clean current branch is normal. Optional worktree
isolation requires both an absent absolute root and a new private branch ref:

```sh
npm exec --ignore-scripts --yes --package='/absolute/path/to/domestic0641-osgk-0.3.0.tgz' -- osgk '/absolute/path/to/project' --worktree-root '/absolute/path/to/absent-worktree' --worktree-ref 'refs/heads/osgk/upgrade'
```

Those topology effects appear in the plan and receive the same exact approval.

## Handle cleanup or unsupported state

The utility removes only temporary trees whose root and every descendant still
have the expected regular type, device, and filesystem identity. If cleanup
cannot be proved safe, it retains the uncertain temporary root and prints its
escaped private path for manual inspection. npm's ordinary cache is separate
and is not deleted by `osgk`. The utility never edits target ignore rules.

Do not use this utility to repair an unsupported repository. Instead, use the
kit's normal change-planning workflow with the owner to inspect the problem,
approve the cleanup, make and review a manual cleanup commit, and then invoke
`osgk` again only when the repository is clean. Read [Install into a clean
project](toolkit-installation.md) for the full assessment, approval, payload,
checkpoint, and recovery contract.

## Package a source checkpoint as a maintainer

After committing and verifying an immutable clean source checkpoint, create an
unpublished local artifact in a separate output directory:

```sh
node .openspec-kit/bin/pack-osgk.mjs . '/absolute/path/to/package-output'
```

The command reports the tarball path, SHA-256 digest, source commit/tree, and
bundle digest. It does not publish, push, change source refs, or commit the
generated bundle, manifest, or tarball.
