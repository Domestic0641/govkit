# Get started with the Governance Kit

Use this guide to create a local Git project and install the kit, install the
kit in an existing clean project, or upgrade a valid current installation.
None of these paths requires the target project to be on GitHub.

Toolkit Sync uses two separate repositories:

- the **source** is a clean trusted clone of the Governance Kit; and
- the **target** is the project that will receive or upgrade the kit.

Do not clone the source inside the target. Put them in separate sibling
directories. Toolkit Sync may accept a target with no remote, but the trusted
source is still the canonical `Domestic0641/openspec-governance-kit` clone.

## Check the prerequisites

These paths require Git, Node.js, and exact OpenSpec 1.8.0. Check them before
starting:

```sh
git --version
node --version
openspec --version
```

If OpenSpec is missing or reports another version, Toolkit Sync will stop and
show this command:

```sh
npm install --global @fission-ai/openspec@1.8.0
```

That command changes global package state. Toolkit Sync reports it but never
runs it. Decide and perform any package administration separately, then begin
again so preflight can recheck the runtime.

## Prepare one trusted source clone

Run this once from the parent directory where you keep development projects.
Choose an absent path for `OSGK_SOURCE`:

```sh
export OSGK_SOURCE="$PWD/openspec-governance-kit-source"
test ! -e "$OSGK_SOURCE"
git clone https://github.com/Domestic0641/openspec-governance-kit.git "$OSGK_SOURCE"
test -z "$(git -C "$OSGK_SOURCE" status --porcelain=v1 --untracked-files=all)"
git -C "$OSGK_SOURCE" remote get-url origin
```

Keep this source checkout clean. Replace it with a fresh trusted clone or
update it through ordinary Git work before assessing a later release; Toolkit
Sync never selects or pulls a source release for you.
The trusted clone is the immutable basis for the incoming payload. Naming a
target never authorizes the agent to select, pull, or alter that source.

## Path 1: Create a local Git project and install

Choose an absent target path. These commands stop if it already exists, create
one local Git repository, add a README, and make the initial commit without
changing global Git identity:

```sh
export OSGK_TARGET="$PWD/my-local-project"
test ! -e "$OSGK_TARGET"
mkdir "$OSGK_TARGET"
git -C "$OSGK_TARGET" init --initial-branch=main
printf '# My local project\n' > "$OSGK_TARGET/README.md"
git -C "$OSGK_TARGET" add -- README.md
git -C "$OSGK_TARGET" \
  -c user.name='Project Owner' \
  -c user.email='owner@example.invalid' \
  commit -m 'chore: initialize local project'
test -z "$(git -C "$OSGK_TARGET" status --porcelain=v1 --untracked-files=all)"
test -z "$(git -C "$OSGK_TARGET" remote)"
```

Start your agent in the trusted source checkout and paste this exact request,
replacing the placeholder with the printed target path:

```sh
printf '%s\n' "$OSGK_TARGET"
```

> Use `osgk-toolkit-sync` from this trusted source to assess `<absolute target
> path>` for a clean install on its current branch. Do not use a worktree.

Naming the target authorizes the bounded read-only assessment. The agent will
ask separately before the contained generation canary and will later present
the complete install plan. It must stop for your exact approval before writing,
staging, or checkpointing the target.

Expected result after you approve that later plan: the current target branch
contains one verified local checkpoint with the kit, managed `AGENTS.md` block,
project-owned OpenSpec setup, generated `openspec-*` workflows, projected
`osgk-*` workflows, public plan, and v2 installed state. The target still has
no remote.

## Path 2: Install in an existing clean project

Set `OSGK_TARGET` to the existing project and verify that it is a clean Git
repository with a commit. A remote is optional and is shown only so you can
confirm that Toolkit Sync leaves it unchanged:

```sh
export OSGK_TARGET="/absolute/path/to/existing-project"
git -C "$OSGK_TARGET" rev-parse --verify HEAD
test -n "$(git -C "$OSGK_TARGET" branch --show-current)"
test -z "$(git -C "$OSGK_TARGET" status --porcelain=v1 --untracked-files=all)"
git -C "$OSGK_TARGET" remote -v
test ! -e "$OSGK_TARGET/.openspec-kit/install-state.json"
```

Start your agent in `OSGK_SOURCE` and paste:

> Use `osgk-toolkit-sync` from this trusted source to assess `<absolute target
> path>` for a clean install on its current branch. Preserve its current remote
> configuration. Do not use a worktree.

Assessment needs no second read approval. It must stop before target mutation
and show both plan IDs, every path, OpenSpec operation, validation, checkpoint,
and recovery boundary. If the project already contains kit, OpenSpec, or
ambiguous governance state, clean installation refuses rather than overwriting
it.

## Path 3: Upgrade a valid current installation

Set `OSGK_TARGET` to the kit-enabled project and verify its clean current state:

```sh
export OSGK_TARGET="/absolute/path/to/kit-enabled-project"
git -C "$OSGK_TARGET" rev-parse --verify HEAD
test -n "$(git -C "$OSGK_TARGET" branch --show-current)"
test -z "$(git -C "$OSGK_TARGET" status --porcelain=v1 --untracked-files=all)"
test -f "$OSGK_TARGET/.openspec-kit/install-state.json"
git -C "$OSGK_TARGET" remote -v
```

Start your agent in the incoming trusted `OSGK_SOURCE` checkout and paste:

> Use `osgk-toolkit-sync` from this incoming trusted source to assess
> `<absolute target path>` for a recognized-current upgrade on its current
> branch. Preserve its remote configuration. Do not use a worktree.

The incoming helper—not the installed target helper—checks the committed state,
public evidence, predecessor checkpoint and ancestry, managed surfaces, exact
runtime, and incoming payload. It will not open unrelated product contents.
It must stop unsupported if the installation is legacy, damaged, partial,
ambiguous, locally divergent, or cannot prove its predecessor. It must stop
again for exact mutation approval when it can produce a plan.

Read [Upgrade a recognized current installation](toolkit-upgrade.md) for the
supported-state rules, plan fields, checkpoint success, and recovery behavior.

## Use optional worktree isolation

The normal route operates on the clean current branch. If you want isolation,
say so in the initial request and name one absent absolute worktree path and
one new private `refs/heads/...` ref. Toolkit Sync will include those exact
effects and every existing worktree in the plan. It will not invent a path or
branch, reuse an existing one, or hide worktree creation inside approval.

## Clean up an unsupported repository separately

Toolkit Sync does not repair malformed, legacy, damaged, partial, missing, or
locally divergent kit state. You and the agent may create a separate governed
cleanup change in the target, review and approve its exact edits, and commit
that cleanup manually. That is permissible governed activity, but it is not an
implicit Toolkit Sync effect. Invoke Toolkit Sync again only when the cleanup
checkpoint is complete and the target is clean.

For complete installation behavior, read [Install into a clean
project](toolkit-installation.md). For permissions and lifecycle boundaries,
read [Governance](../GOVERNANCE.md).
