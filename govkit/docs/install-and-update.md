# Releasing, installing and updating the kit

For the owner, and for an agent bringing a project onto the kit. It is kept in
the kit's repository, where a release is cut and an install is run; it is not
part of a release. A project gets the same from `bin/govkit help install`,
`help update` and `help version`, and from the message of each refusal, which
says what happened and what to do.

An install writes files and lists them; you commit them yourself. An update
commits what it wrote, on the project's default branch (see "What an update
does").

## What a host needs

- `git`, and Node 20.11 or later.
- For an install or an update, `tar` as well.

## The four commands

Run `release`, `install` and `update --all` in the kit's repository, `update` and
`version` in the project. In the kit's repository the command is `bin/govkit`; in a project
it is the project's own `bin/govkit`, which the install writes.

| Command | What it does | Example |
|---|---|---|
| `release patch\|minor\|major` | Runs the kit's check, then tags the default branch with the next version and pushes that tag to the remote `origin` (to no other remote). With no `origin` the tag stays local and it says so. The first release is `govkit-v0.1.0`. | `bin/govkit release minor` |
| `install <project folder> [--version <tag>]` | Copies a release (the latest, or the tag named) into the project. | `bin/govkit install ../my-project` |
| `update [--version <tag>] [--from <repository>]` | Brings the project to a later release, the latest or the one named, taken from the source recorded at install or from `--from`; commits it on the default branch and brings open changes along. | `bin/govkit update` |
| `update --all [--in <folder>]` | In the kit's repository: runs every project's own update (below). | `bin/govkit update --all --in ~/Dev` |
| `version` | Says which release the project holds, where it came from and which kit files no longer match it. In the kit's own repository it says that this is the source and names the latest tag. | `bin/govkit version` |

A release is a tag named `govkit-v<major>.<minor>.<patch>`. A commit holds at
most one: `release` on a commit that already holds a `govkit-v` tag refuses
(`already-released`), names the tag and makes none. Before cutting it,
`release` announces the project's check and the longest it may take, and it
stops when a path listed in `govkit/install-manifest.txt` is not in the
commit.

After an install, commit the files on the project's default branch before a
change is opened (an update commits its own files). A change's worktree is made from that branch, so a change
opened first would not have the kit.

## Which files are the kit's and which are the project's

The kit's files are the paths of `govkit/` listed in
`govkit/install-manifest.txt`: `bin`, `cards`, `records`, `rules`,
`standards`, `preamble`, `examples`, `config`, `design.md` and the list
itself. `examples` holds files to copy or to name in the project's check: a
fast test, a fake clock and the reporter of test times
(`govkit/examples/test-times.mjs`, whose header says how a project's check
opts in). A release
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

The launcher `bin/govkit` is the kit's too: its hash is in the install record.
An update replaces it; it refuses when the launcher was edited. A record
written before the hash was kept is accepted when the launcher matches one a
release wrote. `version` names a launcher that differs.

## What an update does

An update unpacks the release into a temporary folder outside the project
(through a temporary clone of the source), runs that release's own update code,
and makes every check before it writes. The kit's tags and history never enter
the project's repository.

- It runs in the project's main checkout, on the default branch, with nothing
  uncommitted outside `.govkit/`; otherwise it refuses and changes nothing.
- It replaces the kit's files, the launcher and the block, removes the kit
  files the release no longer holds, rewrites `govkit/install.json` and
  commits all of it on the default branch with a message naming both versions.
  That commit skips the project's commit hooks (`--no-verify`), because it
  holds only the kit's files and a failing hook would leave them written and
  uncommitted; the output says so in one line.
  A project already at the release gets no commit and is not refused: it says
  so, and still carries out the next two points.
- It merges the default branch into each open change: a change branch with
  commits, a govkit plan, and a plan that has not ended. Branches already
  merged, branches with no plan and branches whose plan ended are ignored. A
  change with a worktree is merged in it; one without is merged without a
  scratch worktree.
- It skips a change, names it with its reason and leaves it as it was when the
  merge conflicts, when its worktree has uncommitted changes outside
  `.govkit/`, or when Paseo (`GOVKIT_PASEO_CLI`, else `paseo` on the path)
  shows a running agent in its folder. If Paseo cannot be read nothing is
  skipped for it, and that is said once. A later `update`, even of a project
  already current, merges the default branch into a skipped change once it is
  free.
- It pushes by the project's publication setting (`govkit.yaml`): under
  `manual` nothing is pushed; under `balanced` the default branch is pushed
  to `origin`; under `always` each change branch it merged is pushed too.
- It ends with one line: `Report: <from> -> <to> · merged: … · skipped: … ·
  pushed: …`. When the project's settings name no check, a notice line
  comes just before it (see "The project's check").

Delivered work stays delivered after an update: the kit's files are left out
of a change's code id, changed lines and changed files.

## Updating every project: `update --all`

Run `bin/govkit update --all [--in <folder>]` in the kit's repository. It looks
for projects with the kit installed in the folders under `--in` (default
`~/Dev`, two levels, skipping hidden folders and dependency folders such as
`node_modules`) and in the folders of Paseo's projects (`paseo project ls
--json`), counts each project once, in its main checkout, and runs that
project's own `bin/govkit update`. It prints one line per project: its report,
`already current`, or `refused:` with the reason; one refusal never stops the
others. When Paseo cannot be read it says so and searches the folder alone.
When a project updates from a source that lacks a release the kit here holds
(the tag was never pushed), it says so and gives the command to push it.

## The kit's block in `AGENTS.md`

The block starts with a visible line, `> Managed by govkit. This section is
replaced on every update; put the project's own rules outside it.`, because
the two markers are HTML comments that a reader of the rendered file does not
see. An update replaces the block whole, so a project that updates from a
release without that line gets it.

## The project's check

Every project names its check in `govkit.yaml`, or says why it has none:

    check:
      command: ["npm", "test"]

or

    check:
      none: "a documentation project; there is nothing to run"

`none` needs a reason and cannot be given with `command`. When a project names
neither, `install` and `update` end with a notice saying so (an update puts it
just before the `Report:` line); it is a notice, never a refusal. A completion
with no check command says `no check: <the reason>` or `no check named`, and
merges as before. The settings are in `govkit/docs/completion.md`, "The
project's check".

## How much a planning session reads itself

A session that takes in a request or plans a change hands fact-finding to a
research worker when planned reading exceeds the inline read budget (default
400 lines in `govkit/config/gates.yaml`). A project sets another line budget in
its `govkit.yaml`:

    planning:
      read_budget_lines: 400

The number is a whole number, 0 or more; 0 means every fact goes to
research. `govkit start planning` prints the number in its Profile section,
with where it came from. Anything else under `planning`, or a value that is
not such a number, is refused when the file is read, naming the key, so a
mistyped key is not passed over. The kit counts nothing: the number is a
limit the session is told, not one a command enforces. An update leaves the
setting alone.

## Files safe to edit in place

The smallest work, an edit to wording or to the value of a setting, is made
by the session the owner is talking to, with no planner, worker or reviewer
(`govkit/docs/ratings-policy.md`, "The lowest way is a list the kit
checks"). Nobody else reads such an edit, so the kit lets it through only
for files the project lists as safe. A project sets the list in its
`govkit.yaml`:

    in_place:
      - README.md
      - govkit.yaml
      - "docs/**/*.md"

- **The default.** With no `in_place` key the list is `README.md`,
  `govkit.yaml`, and the `.md` and `.txt` files under `docs/`, at any
  depth. A list of your own replaces the default whole, so repeat the lines
  of it you want to keep. An empty list (`in_place: []`) means nothing is
  done in place: every piece of work goes to a planner.
- **The patterns.** One file pattern to a line, written from the project's
  top folder. `*` stands for any run of characters within one name, `?` for
  one character, and `**` for any run of folders, none included. Quote a
  line that begins with `*`.
- **What to put in it.** Files that hold only words for people, and that
  nothing reads as code or as settings: guides, notes, a change log. Leave
  out a folder that also holds scripts, a site's settings or generated
  files, and name its text files by their ending instead, as the default
  does for `docs/`. Leave out any file where a mistake would not show at
  once.
- **What the list cannot open.** Whatever it says, an edit is refused as
  done in place when it touches a file under `capabilities/` or more than
  two files, or when its item changes a requirement. `govkit.yaml` may be on the
  list, for the small change of a setting; an edit that changes the list
  itself, the project's check or the publishing setting is refused all the
  same.
- **The list is read from the default branch**, as it stood before the
  edit. A change cannot widen the list it is checked against, so a new
  line counts from the change after the one that added it, and adding one
  is work for a planner.

A value that is not a list of one-line patterns is refused when the file is
read, naming the key. An update leaves the setting alone.

## Follow-ups for the kit

A defect or improvement in the kit noticed in a project is filed in the kit:
`bin/govkit follow-up add --kit …` in the project finds the kit's repository
(under `~/Dev` or among Paseo's projects; only the one whose origin is the
install record's source) and files it there, `offered`, seen in direct work and
naming the project; nothing is written in the project. With no such kit found it
refuses and says where it looked. In the kit, `--project <name>` does the
same. The kit's planning puts such follow-ups to the owner at its intent stop.

## Choosing models

The kit ships three difficulty tiers (`low`, `medium`, `high`), each naming an
explicit `planner` and `reviewer` slot, alongside three worker profiles
(`executor`, `strong-executor` and `researcher`). Each slot names a provider
(default `pi`), a model and an effort (`thinking`), and openness and reach pick
the difficulty tier (`low` when unrated). Intake runs on whatever session the
owner starts, with no `intake` setting. A project and a host change the defaults
in block form:

- `tiers` (`low`, `medium`, `high`, each with `planner` and/or `reviewer`) and
  `workers` (`executor`, `strong-executor`, `researcher`) change a slot's
  `provider`, `model` or `thinking`.
- `profile_sets` and `active_set` define named sets of `tiers` and `workers`
  and select one (switched on the host with `bin/govkit models use <set>`, or
  cleared with `default`), with any top-level `tiers` or `workers` in the same
  file layered on top.
- `models` (in `govkit.yaml`) or `roles` (in the host file, under
  `<role>.default`) names a `provider`, `model` or `thinking` directly for a
  role, winning over every tier or worker slot.

A project writes them in its own `govkit.yaml`, and the host in its own
file, `$XDG_CONFIG_HOME/govkit/model-roles.yaml` or
`$HOME/.config/govkit/model-roles.yaml`. Legacy `profiles` and `intake` keys
are refused. Never edit the kit's `config/model-roles.yaml` for this: it is a
kit file, so an update refuses while it is edited. An update leaves
`govkit.yaml` and the host file alone. The schema, the order of what wins, the
options and the refusals are in `govkit/docs/hand-over.md`, "Models".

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
| `update-refused` | A kit file, the launcher or the rules block was edited or is missing; or the checkout is not the main checkout on the default branch, or has uncommitted changes. The message names each one. | Restore the files (`git checkout -- <file>`), switch to the default branch or commit or stash the changes; then run it again. |
| `already-released` (release) | The commit already holds a release tag. | Commit what the next release should hold, then run it again. |
| `no-folder` (`update --all`) | The folder searched does not exist. | Name one with `--in <folder>`. |
| `no-kit` (`follow-up add --kit`) | No kit repository was found where it looked. | Put the kit under `~/Dev` or in Paseo's projects, or file it in the kit with `--project`. |
| `not-later` | The release named is earlier than the installed one. | Name a later one. |
| `not-installed` | The project has no `govkit/install.json`. | Install from the kit's repository. |
| `record-unreadable` | `govkit/install.json` is damaged. | Restore it from git. |
| `kit-unreadable`, `no-release`, `no-such-release`, `bad-version` | The source cannot be read, has no release, or has not the one named. | Check the address, give the right one with `--from`, or name a release it has. |
| `release-broken` | A release lists a path it does not hold. | Install another release. |
| `bad-kind`, `not-the-default-branch`, `uncommitted`, `check-failed`, `manifest-broken` (release) | The kind is not patch, minor or major; the checkout is not on the default branch or has uncommitted changes; the check failed; or the manifest lists a missing path. | Fix that and run `release` again; no tag was made. |
