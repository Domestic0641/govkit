# Releasing, installing and updating the kit

For the owner, and for an agent bringing a project onto the kit. It is kept in
the kit's repository, where a release is cut and an install is run; it is not
part of a release. A project gets the same from `bin/govkit help install`,
`help update` and `help version`, and from the message of each refusal, which
says what happened and what to do.

Nothing here commits anything. An install or an update writes files and lists
them; you commit them yourself.

## What a host needs

- `git`, and Node 20.11 or later.
- For an install or an update, `tar` as well.

## The four commands

Run `release` and `install` in the kit's repository, `update` and `version` in
the project. In the kit's repository the command is `bin/govkit`; in a project
it is the project's own `bin/govkit`, which the install writes.

| Command | What it does | Example |
|---|---|---|
| `release patch\|minor\|major` | Runs the kit's check, then tags the default branch with the next version and pushes that tag to the remote `origin` (to no other remote). With no `origin` the tag stays local and it says so. The first release is `govkit-v0.1.0`. | `bin/govkit release minor` |
| `install <project folder> [--version <tag>]` | Copies a release (the latest, or the tag named) into the project. | `bin/govkit install ../my-project` |
| `update [--version <tag>] [--from <repository>]` | Brings the project to a later release, the latest or the one named, taken from the source recorded at install or from `--from`. | `bin/govkit update` |
| `version` | Says which release the project holds, where it came from and which kit files no longer match it. In the kit's own repository it says that this is the source and names the latest tag. | `bin/govkit version` |

A release is a tag named `govkit-v<major>.<minor>.<patch>`. Before cutting it,
`release` announces the project's check and the longest it may take, and it
stops when a path listed in `govkit/install-manifest.txt` is not in the
commit.

After an install, commit the files on the project's default branch before a
change is opened. A change's worktree is made from that branch, so a change
opened first would not have the kit.

## Which files are the kit's and which are the project's

The kit's files are the paths of `govkit/` listed in
`govkit/install-manifest.txt`: `bin`, `cards`, `records`, `rules`,
`standards`, `preamble`, `config`, `design.md` and the list itself. A release
holds nothing else of this repository's `govkit/` folder (not `audit`, `docs`,
`PLAN.md`, `needs.md` or `trace.md`), and none of its tests. Do not edit a
kit file in a project: it changes only through `update`, which refuses when
one was edited.

Also the kit's: the part of `AGENTS.md` between the two markers
`BEGIN GOVKIT STATIC RULES` and `END GOVKIT STATIC RULES`, and
`govkit/install.json`, which records the version, where it came from, the
commit and a hash of each kit file and of the block.

The project's, never changed by an install or an update once they exist:
`govkit.yaml` (written with the defaults only when there is none),
`capabilities/`, the records branch, and the text of `AGENTS.md` outside the
markers. No documentation map is made. The install also adds `/.govkit/` to
`.gitignore` when it is missing, so that the kit's drafts and worktrees do
not show up as changes, and writes the launcher `bin/govkit`, which runs the
project's own `govkit/bin/govkit.mjs`.

An update unpacks the release into a temporary folder outside the project
(through a temporary clone of the source), runs that release's own update code,
and makes every check before it writes. The kit's tags and history never enter
the project's repository. The release replaces the kit's files and the block,
removes the kit files it no longer holds and rewrites `govkit/install.json`.

## Choosing models

A project chooses its models in its own `govkit.yaml`, under `models` (block
form, `<role>: model/thinking`), and the host in its own file,
`$XDG_CONFIG_HOME/govkit/model-roles.yaml` or `$HOME/.config/govkit/model-roles.yaml`.
Never edit the kit's `config/model-roles.yaml` for this: it is a kit file, so
an update refuses while it is edited. An update leaves `govkit.yaml` and the
host file alone. The levels, the options and the refusals are in
`govkit/docs/hand-over.md`, "Models".

## When a command refuses

A refusal changes nothing. The message names what to do; this is the list.

| The command says | What it means | What to do |
|---|---|---|
| `not-a-checkout-top` | The folder is not the top of a git checkout. | `git init` there, or give the project's top folder. |
| `not-the-kit` (install) | `install` was run outside the kit's repository. | Run it from the kit's repository. |
| `not-the-kit` (release) | `release` was run outside the kit's repository. | Run it there; a project uses `update`. |
| `target-is-the-kit` | The folder is the kit's own repository. | Give another project's folder. |
| `already-installed` | `govkit/install.json` exists. | Use `bin/govkit update`. |
| `old-kit` | The project holds the old kit (`.openspec-kit/` or an `osgk` launcher). | Moving a project off the old kit is a separate step, not done by install. |
| `govkit-not-the-kits` | `govkit/` exists and was not installed by the kit. | Move it away or remove it. |
| `launcher-not-the-kits` | `bin/govkit` exists and is not the kit's launcher. | Move it away or remove it. |
| `markers-broken` | `AGENTS.md` has one marker, or one twice. | Fix it by hand so that both markers appear once, or neither. |
| `update-refused` | A kit file or the rules block was edited or is missing, or a change is open. The message names each file and branch. | Restore the files (`git checkout -- <file>`); finish or drop the open change; then run it again. |
| `already-current` | The project is at that release. | Nothing to do. |
| `not-later` | The release named is earlier than the installed one. | Name a later one. |
| `not-installed` | The project has no `govkit/install.json`. | Install from the kit's repository. |
| `record-unreadable` | `govkit/install.json` is damaged. | Restore it from git. |
| `kit-unreadable`, `no-release`, `no-such-release`, `bad-version` | The source cannot be read, has no release, or has not the one named. | Check the address, give the right one with `--from`, or name a release it has. |
| `release-broken` | A release lists a path it does not hold. | Install another release. |
| `bad-kind`, `not-the-default-branch`, `uncommitted`, `check-failed`, `manifest-broken` (release) | The kind is not patch, minor or major; the checkout is not on the default branch or has uncommitted changes; the check failed; or the manifest lists a missing path. | Fix that and run `release` again; no tag was made. |
