# Releasing, installing and updating the kit

For the owner, and for an agent bringing a project onto the kit. It is kept in
the kit's repository, where a release is cut and an install is run; it is not
part of a release. A project gets the same from `bin/govkit help install`,
`help update` and `help version`, and from the message of each refusal, which
says what happened and what to do.

An install writes files and lists them; you commit them yourself. It also
writes the starter host file when the host has none, and never replaces an
existing one. An update commits what it wrote, on the project's default branch
(see "What an update does").

## What a host needs

- `git`, and Node 20.11 or later.
- For an install or an update, `tar` as well.

## The four commands

Run `release`, `install` and `update --all` in the kit's repository, `update` and
`version` in the project. In the kit's repository the command is `bin/govkit`; in a project
it is the project's own `bin/govkit`, which the install writes.

| Command | What it does | Example |
|---|---|---|
| `release patch\|minor\|major` | Runs the kit's check and its whole feature set, then tags the default branch with the next version and pushes that tag to the remote `origin` (to no other remote). With no `origin` the tag stays local and it says so. The first release is `govkit-v0.1.0`. | `bin/govkit release minor` |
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
holds nothing else of this repository's `govkit/` folder (not `docs`), and
none of its tests. Do not edit a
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
  to `origin`; under `always` each change branch it merged is pushed too
  (unless `records.remote` is set, in which case merged change branches stay
  local and one line says so).
- It ends with one line: `Report: <from> -> <to> · merged: … · skipped: … ·
  pushed: …`. When the project's settings name no check, a notice line
  comes just before it (see "The project's check").

Delivered work stays delivered after an update: the kit's files are left out
of a change's code id, changed lines and changed files.

## Updating from `govkit-v0.5.0`

Before running `bin/govkit update` on a project at `govkit-v0.5.0`, check for
two old-form records that the update does not list or report:

- **A live change in the old form:** a `change/` branch with commits not on the
  default branch whose plan folder holds `plan.md` and no `change.md`. List them
  with:

      git for-each-ref --format='%(refname:short)' refs/heads/change/ | while read b; do
        p=plans/${b#change/}
        git merge-base --is-ancestor "$b" HEAD && continue
        git cat-file -e "$b:$p/plan.md" 2>/dev/null && ! git cat-file -e "$b:$p/change.md" 2>/dev/null && echo "$b"
      done

  Before the update, withdraw each one with the project's installed kit, on the
  owner's word, from the change's worktree:

      bin/govkit start planning <name>
      bin/govkit route planning <name> withdrawn --owner "<their words>"

  Then file a follow-up to plan it afresh (`bin/govkit follow-up add`). The
  branch and its code are kept, so the list above still names it; `bin/govkit
  status` then says `ended with withdrawn`.

- **Old queued items:** the names under `Wanted items` in `bin/govkit status`.
  Note them before the update: no command lists them afterwards. Their files
  stay in `items/` on the `records` branch, beside those of finished items. After the
  update, run a strategy review to decide for each whether to save it as a
  queued Intent, keep it as a follow-up pointing to the old file, or drop it.

Follow-ups need no change: their format is unchanged and they continue to open.
Research entries in `research.md` on the `records` branch are split into one
file per entry by the update itself.

An update from `govkit-v0.5.0` commits on the default branch, which is pushed
according to `publication` in `govkit.yaml`. When the `records` branch holds a
`research.md`, the update also commits its split there and does not push it. A
project without that file gets no commit on `records`, and nothing is wrong.

## Refactors already under way

A cleanup (Kind `simplify`) agrees the modules it ends with before it is built.
After an update, an open one is asked for this target shape only when its Intent
is edited; a queued one is asked when it opens, even with its yes already given.
Each module agreed as pure needs a rule in the project's own check that stops
I/O imports: the check must be able to hold that rule, and the first task adds it.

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
merges as before.

`check.timeout` is the time budget of that run, in seconds. A run over it is
shown with the slowest tests and does not fail on time alone; only a hang,
past `check.ceiling`, stops it.

`check.quick` is optional and names a command that passes in under 10 seconds:
the linter and structure rules, and the fast tests when they fit. The kit adds
it to the proof of each task that changes more than Markdown files: the worker
runs it before it returns, and a loop runs it again. It is stopped at 10
seconds and then holds nothing up. The full check still runs at delivery.
Without it nothing extra runs after a task.

    check:
      command: ["node", "tools/check.mjs"]
      quick: ["node", "tools/check.mjs", "--quick"]

## The project's plan check

A project can check a plan in its own way before it is reviewed, for a fault
seen in this project that a search or a count can find. The kit's own plan
checks run in every project; this command only adds to them:

    check:
      command: ["npm", "test"]
      plan: ["node", "tools/plan-check.mjs"]

`govkit advance` runs the command once `# Plan` is written and the kit's own
checks pass, with `--check` as well, and again when a plan review is handed
over. It runs in the change's folder and gets the path of the plan's `change.md`
as its last argument. Exit 0 passes. Any other exit, or more than 60 seconds,
stops the plan and shows the output, so let the command say what to change. It
must be fast and write nothing. The setting is read from the default branch, and
only beside `command`, not beside `none`.

## Feature tests

Slower tests run only when a folder they cover changes, and all of them at a
release. Each key of `sets` is a test path added to the command; `none` lists
folders that need no set. A change to a file that is not listed runs every set.
A task proof that equals a due set command (with exit 0 and no stated output)
is covered when that set runs and passes in the same check, instead of running
twice. A set with a pattern such as `*` does not qualify, and the proof must be
that one command only.

    check:
      command: ["npm", "test"]
      timeout: 60
      feature:
        command: ["node", "--test"]
        timeout: 600
        sets:
          tests/feature/billing:
            - src/billing
          none:
            - tests/everyday
            - docs

## The cleanup offer

Without this setting there is no offer. With it, `govkit next` (with no name)
and `start planning` at Intent offer one cleanup change once either figure is
reached: accepted changes, or net new lines of code and tests. Set one or both.
Counting starts at the last accepted change of Kind `simplify`, or else at the
commit that added the setting. Nothing is blocked.

    cleanup:
      changes: 20
      growth: 5000

## Starter files

`govkit/examples/python/` holds settings, a check script, a guard for everyday
tests and a Dagster example. Copy them once; they are then the project's own.
The header of `pyproject.tools.toml` says which file goes where. For example,
with the check script copied to `tools/check.py`:

    check:
      command: ["uv", "run", "--locked", "python", "tools/check.py"]

For Node, `govkit/examples/everyday-guard.mjs` is loaded with `--import`.
An install, and the first update that brings these files, say so once.

## How much a planning session reads itself

A session that takes in a request or plans a change hands fact-finding to a
research worker when planned reading exceeds the inline read budget (default
4,000 lines in `govkit/config/gates.yaml`). A project sets another line budget in
its `govkit.yaml`:

    planning:
      read_budget_lines: 4000

The number is a whole number, 0 or more; 0 means every fact goes to
research. Anything else under `planning`, or a value that is not such a
number, is refused when the file is read, naming the key, so a mistyped key
is not passed over. The kit counts nothing: the number is a limit the session
is told, not one a command enforces. An update leaves the setting alone.

## Files that need a higher rating

A project can name files that need at least a given reach or risk. A change
that writes one cannot be rated lower without the owner's words. In
`govkit.yaml`, with `middle` or `high` under `reach` and `risk`:

    rating_minimums:
      reach:
        high:
          - src/core/router.js
      risk:
        high:
          - db/migrations/

End a folder with a slash. A path covers that file, or everything under it
when it is a folder. The setting is read from the default branch, so a
change cannot loosen its own minimum, and an update leaves it alone. Another key or level, an empty or
wrong value, and a path that is absolute, holds `..` or `*` or names the
whole project are refused, naming the key. Nothing warns when a named file
is renamed: its entry then does nothing. Use the setting only once the kit
version that knows it is on the default branch; an earlier one refuses it.
Choose few files: `govkit rule ratings` says how.

`govkit framework gates` shows every entry beside the kit's own protected
paths: what each asks for, who set it, since when an entry is listed, how many
accepted changes wrote its file since then, and whether the file is gone. It
cannot say that an entry is still needed or can go, or that a file is missing
from the list. When reach or risk was raised after the plan was first
committed, the acceptance ask says so and names the files the change wrote
that no entry covers, so you can be offered the one that was the reason.
Nothing is added without your yes.

## Archiving completed plans

By default an accepted plan's folder (`plans/<name>/`) stays on the default
branch. A project can move it to the `records` branch instead:

    records:
      archive_plans: true

When on, accepting a change commits every file of its plan folder to `records`
and leaves the folder out of the merge, so the default branch carries the code
and requirements only. The plan still counts as delivered for items that depend
on it. If the records commit fails, acceptance is refused with nothing changed
on the default branch.

To keep `records` off `origin`, set `records.remote` to another remote's name
or to `none`:

    records:
      remote: private

Setting `records.remote` turns plan archiving on without needing
`archive_plans: true`, and refuses `archive_plans: false` beside it. `origin`,
empty text and non-text values are refused. With `none`, `records` stay on this
machine; with a named remote, acceptance pushes `records` there separately from
`main` and refuses a missing remote, one with multiple push addresses, or one
whose push address matches any address of `origin`. Addresses are compared as
written: an SSH alias for the same repository is not recognised. The acceptance
says where `records` went, or why they stayed on this machine.

With `none`, this machine holds the only copy: a fresh clone has no records.

A `private.md` file, written with the next records commit, keeps `records` off
`origin` even if `records.remote` is removed later. Delete it only to publish
them. After the setting is removed, plans accepted later stay on the default
branch and are pushed with it, unless `archive_plans` is on.

Plans already on the default branch stay there. Anything else under `records`, or a value
that is not `true` or `false` for `archive_plans`, is refused when the file is
read. An update leaves the setting alone.

## Follow-ups for the kit

A defect or improvement in the kit noticed in a project is filed in the kit:
`bin/govkit follow-up add --kit …` in the project finds the kit's repository
(under `~/Dev` or among Paseo's projects; only the one whose origin is the
install record's source) and files it there, `offered`, seen in direct work and
naming the project; nothing is written in the project. With no such kit found it
refuses and says where it looked. In the kit, `--project <name>` does the
same. List them with `bin/govkit follow-up list` when planning or reviewing
strategy.

## Choosing models

The kit names no model. Every hand-over takes its provider, model and effort
(`thinking`) from two files: the host's
`$XDG_CONFIG_HOME/govkit/model-roles.yaml` (or
`$HOME/.config/govkit/model-roles.yaml`) and the project's `govkit.yaml`; the
project's wins. Copy `govkit/config/starter-model-roles.yaml` to the host path
to start: it names a model for each of the eight slots (`low.planner` through
`high.reviewer`, `executor`, `strong-executor`) and for the live check.

On a host without the file, every hand-over is refused before anything is
written, naming the path to create and the starter to copy
(`govkit/config/starter-model-roles.yaml`). A file that leaves a slot without a model
is refused naming the key to add. Openness and reach pick the difficulty tier
(`low` when unrated). Intake runs on whatever session the owner starts.

- `providers`, `active_providers`, `tiers` and `workers` change a slot's
  `provider`, `model` or `thinking`; `govkit models provider` switches the
  host's active providers.
- `models` (in `govkit.yaml`) or `roles` (in the host file, under
  `<role>.default`) names a `provider`, `model` or `thinking` directly for a
  role, winning over the slot.

Never edit the kit's `config/model-roles.yaml` for this: it holds no model,
and an update refuses while it is edited. An update leaves `govkit.yaml` and
the host file alone. Run `bin/govkit help models` for the commands.

## What a session may do

A worker can edit the change's files. A reviewer is told to change none, but
no start mode stops an edit and still lets a review run checks: an edit is
found when the review returns, not prevented, and the review is refused.

Pushing with Git is switched off for every worker and reviewer, through
`push-off.gitconfig` in the hand's folder. The planner's own session is not
affected. A push fails naming `govkit-push-is-off`.

A test that pushes to an address outside the system's temporary folder fails
for that reason: let it push to a scratch repository under that folder.

This is a guard against ordinary pushes, not a boundary: a session can undo
it, or use low-level commands such as `git send-pack`.

## A contained place

`govkit isolation` checks four routes past a worktree: **private files**
(keys, credentials, browser profiles, personal folders), **machine control**
(container and VM sockets), **publishing credentials** (dry-run push to each
remote, SSH agents, token variables) and **outside sessions** (session services
outside this namespace and linked machines). It never prints secrets or file
names inside a folder, and never says a place is safe.

Only Linux can pass: on Windows, macOS or any other platform no route is
closed, the command exits 1 and `contained_place: required` refuses hand-overs.
Not tried: other files and projects, administrator rights (`sudo`), the user's
own service manager, SSH to the outside, the network, and whether this clone
is shared with the outside.

A hand-over checks local routes first and asks remotes only once those are
closed. In the host file (`$XDG_CONFIG_HOME/govkit/model-roles.yaml`,
`$HOME/.config/govkit/model-roles.yaml`, or
`$USERPROFILE/.config/govkit/model-roles.yaml` on Windows), set
`contained_place: required` or `warn` (default: not required; hand-overs do not
run the isolation check, and `govkit isolation` shows the state when asked).
Update projects first: older releases refuse the whole host file
once an unknown key is present.

A contained setup needs its own session service (same user and namespaces, no
linked machines), separate clones, no private folders, and no credential that
can push (give it read access only; any write credential counts as open, even
with branch protection). A remote on disk needs a plain address to pass. Put the
whole harness inside the place, not only its commands: a harness sandbox may
leave its file tools outside. Make the host file read-only inside, so that an
agent cannot change the setting.

What passed (2026-12-26):
- **Linux:** a container run as an ordinary user with its own session service,
  separate clone and no private folders or writable remote passed on Docker's
  ordinary network (and earlier without a network). Opening `.ssh`, a container
  socket or a writable remote failed that route alone; `required` ran when
  closed and refused when open. Sharing the host network named the outside
  service.
- **Windows:** unproved (deferred until a host is accessible).
- **Not tried:** virtual machines, separate limited Linux accounts, sandboxes.
