# The test environment

## 1. What a test environment is, and when one is needed

A test environment is a checkout that simulates a project hosted on the
kit. It is built from a snapshot of a real project. v1 is removed from it,
and v2 is installed in it as a project would receive it. It holds none of
the kit's own design or history. Every live run of v2 before cutover uses
one, so that a session sees only what a hosted project would give it.

## 2. Choose the project

A source project must meet these conditions:

- it is small;
- it has real ideas and changes of its own;
- it holds no private or donor data, because its content goes to the
  model provider;
- it has no tracked `.pi/mcp.json`;
- it has v1 installed, so that the removal step is real.

The project in use now is `~/Dev/paseo-remote-exec`, at commit
`46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. Its test environment is
`~/Dev/paseo-remote-exec-v2`.

Two more checkouts were built from the same commit by change `session-
interface-paseo-adapter`. `~/Dev/remote-exec-sessions` is a test
environment for the session interface, with a fixture of one idea and
one change. `~/Dev/remote-exec-baseline` is a plain clone with v1 left
in place, used once to run today's helper beside the new interface; it
is not a test environment and `check` does not apply to it.

## 3. Build

Run these from `openspec-kit2/`. `<T>` is the destination folder.

1. Build the checkout:

   ```
   node bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest <T>
   ```

   The build writes a new repository with no remote, holding three
   commits:
   - the project imported at that commit;
   - v1 removed (`.openspec-kit/`, `.agents/skills/osgk-*/`, `osgk.cmd`,
     the v1 Pi extension and `.pi/mcp.json`), along with every folder that
     this leaves empty;
   - v2 installed by `bin/install.mjs`: `.openspec-kit2/`, the `osgk`
     wrapper, `.pi/extensions/osgk-session.js` and the static rule block
     in `AGENTS.md`, and `.gitignore` gaining the lines `/ideas/` and
     `/follow-ups/`.

   It also writes its marker, `.git/osgk-test-env.json`. A fixture may then give the checkout a bare remote of its own on the same host, so that a command that needs a default branch can prove one; `check` accepts only the remote the fixture recorded. `--replace`
   builds again over a folder that this command built. The same source,
   commit and kit give the same three commit ids.

   `<T>` must be a folder that Pi already trusts, such as one under
   `~/Dev`. Then nothing is written to the host's Pi configuration. Its
   name should not say "test", so that a session there is not told it is
   one.
2. Make the Paseo project and its one workspace, once:

   ```
   paseo project create <T>
   paseo workspace create --isolation local --path <T> --project <project id> --title paseo-remote-exec-v2
   ```

   Later runs reuse both. The ids in use now are project
   `prj_3e30999d6a681b98` and workspace `wks_a850d49e01ffe4c8`.
3. Check it:

   ```
   node bin/test-env.mjs check --dest <T>
   ```

   It prints one line for each of its 17 checks and exits 1 if any fails.
   It checks:
   - the marker, and that the checkout is at its built commit with a
     clean work tree and no remote;
   - that no path of v1 and no `.pi/mcp.json` is on disk;
   - that `./osgk` prints its usage and `./osgk agents-block check`
     passes;
   - that no file names the kit's design or this repository;
   - that the installed kit equals the kit it is run from;
   - that Pi trusts the folder, read from its saved decisions;
   - that a Paseo project and workspace exist for it;
   - that the checkout has no branch besides its built one and no extra
     worktree;
   - that `.gitignore` holds the lines `/ideas/` and `/follow-ups/`.

## 4. Before every batch of live runs

Climb this ladder in order, and do not start a step until the one before
it passes:

1. K's checkers: `node bin/check-all.mjs --detach`, then `node bin/check-all.mjs
   --status` until it prints the summary (every checker, every group in
   parallel; the rule for running only some is in K's `README.md`, "Which
   checkers to run"). Run one at a time: it holds the host test lock, but
   other projects' runs do not take it, so check `uptime` first.
   Skip this step when no file under `openspec-kit2/` has changed since the
   last passing full run; record that run's commit instead.
2. `node bin/test-env.mjs check --dest <T>`.
3. A rehearsal of the driver with no model, against a stand-in for
   `paseo` and a scratch test environment. It must write every record the
   protocol names, and stop at its watchdog when the stand-in hangs.
4. One short SETUP-OK session in `<T>`, started as a counted run starts.
   It asks the session what tools and instruction files it was given, has
   it read its own label and session, and has it set, show and clear a
   label. From outside, the driver observes the stored state, Paseo's
   names and labels, and what `session read` and `given.mjs` report. A
   failure is fixed, and SETUP-OK is run again.
5. Only then, the counted runs.

Starting and driving test sessions with the Paseo command line, and
making a Paseo project or workspace for them, is outside what the kit
allows a session to do on its own. Each change that runs live sessions
therefore needs the owner's approval for it, recorded in that change's
confirmed meaning with the commands, the scope and the session budget.
For example, the owner's approval for `v2-session-and-test-environment`
(its confirmed meaning, "Decision 1, option A") allowed `paseo run`,
`send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and
`archive`, and `paseo project create`, `workspace create` and `archive`,
only on agents the driver started itself in the test checkout's
workspace and the harness probe's, for at most 10 test sessions on Opus
5.5 low. The approval for `session-interface-paseo-adapter` (its `design.md`, "Effect envelope") allowed `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, `paseo project create` and `ls`, `paseo workspace create`, `ls`, `rename` and `archive`, and `paseo provider ls` and `models`, only on agents and workspaces the executor made in its test checkouts' projects, for at most 25 test sessions on Sonnet 5.5 low and one scoring session. The approval of one change does not carry over to the next.

The approval for `planning-action-commands` (its confirmed meaning, "The
owner's answers at Plan Review") allowed the same nine agent commands, only
on agents the executor started for that change, by hand or through its
driver, in the test checkout's workspace, for at most 16 test sessions on
Opus 5.5 low (12 at first, and 4 more after the first batch of runs missed
its bars) and two scoring sessions on Fable 5.2 medium. Each test agent is
archived as soon as its records are copied, because a session that is not
archived still counts as its target's planner session. That change's
`live-check.md` and its driver are a second worked example: runs with owner
replies written from a frozen owner brief.

The approval for `routes-that-start-sessions` (its `design.md`, "Effect
envelope", and its `plan-review.md`, "Owner decision on RF7") allowed the
driver to run only `osgk session` commands and `paseo ls`, `inspect` and
`logs`; through `osgk session`, the kit runs `paseo run`, `send` (including
to an archived planner session, to reopen it), `wait`, `inspect`, `logs`,
`ls`, `agent update`, `stop` and `archive`, `paseo workspace create`, `ls`,
`rename` and `archive`, and `paseo provider ls` and `models`, only on agents
and workspaces that the driver or the kit creates in T's Paseo project, for
at most 20 test sessions on Sonnet 5.5 medium.

The approval for `change-write-and-planning-review` (its `design.md`,
"Effect envelope") allowed the same Paseo commands as
`routes-that-start-sessions`, plus starting reviewer sessions under the
provider `pi-reviewer` (through `osgk session` and `reviewer-dispatch`), and
`paseo stop` by the driver at a run's stop point, only on agents and
workspaces that the driver or the kit creates in T's Paseo project, for at
most 24 test sessions on Sonnet 5.5 medium, reviewer sessions included. A
guarded-path flag on a reviewer session stops the batch.

That change is a worked example: its `live-check.md` is the protocol,
and its `live-check/apparatus/driver.mjs` is the driver. Once it is
archived, find its folder under `openspec/changes/archive/` by the
change name.

## 5. Between runs, and afterwards

Before each run, reset the checkout and check it again:

```
node bin/test-env.mjs reset --dest <T>
node bin/test-env.mjs check --dest <T>
```

`reset` removes every worktree a run made and every branch besides the built
one (among them `ideas` and each `change/<name>`), removes `.osgk-worktrees/`,
returns `<T>` to its fixture's commit when a fixture is recorded
(`test-env.mjs record-fixture`), and otherwise to its built commit
(`git reset --hard`, then `git clean -fdx`), and removes the request
folders of its sessions. After the runs, archive
each test agent with `paseo archive <id>`, and confirm with `paseo ls`
that none of them is listed. Keep `<T>`, its Paseo project and workspace,
and the run records. A later build with `--replace` can remake `<T>`.

## 5a. A v1 checkout beside `<T>` (for a comparison with v1)

A comparison of v2 with v1 needs a second checkout, `<V>`, of the same project
with v1 installed, because `<T>` has no v1. The change that built the
comparison keeps the tool, `v1-env.mjs`, with its run records; it is not part
of the installed kit. What it does, and what the comparison needs of it:

- `build` imports the project at the same commit as `<T>`, installs v1 at a
  chosen commit of the kit's repository through the updater's local-bundle
  route (a release bundle built at that commit, applied with `--prepare
  --publish --candidate`, then fast-forwarded into `main`), and commits the
  overlay: the settings file `.osgk/model-roles.yaml` and the test guard. Two
  builds from the same commits give the same commits. `--replace` rebuilds
  only a folder that holds its marker, `.git/osgk-v1-env.json`.
- Both `<T>` and `<V>` get a bare `origin` beside the checkout, with `main`
  pushed and `origin/HEAD` set, because v1's handoff helper and the
  integration step need one. `<T>` records its `origin` with
  `test-env.mjs record-fixture`; `<V>` records it in its marker.
- `<V>` has its own Paseo project and one `local` workspace, made once, as
  step 2 of section 3 describes for `<T>`.
- Before a run, `snapshot --dest <checkout> --out <file>` lists the Paseo
  workspaces of the test project, the checkout's Git worktrees and branches,
  the origin's refs, and every `~/.paseo/worktrees/*` folder whose Git
  common folder is the checkout's. After the run, take a second snapshot and
  run `clean --dest <checkout> --before <file>`. It archives, removes or
  deletes only what the second snapshot adds to the first, and lists
  everything else without touching it. A workspace that existed before the
  run stays. `same --a <file> --b <file>` says whether two snapshots list the
  same things.
- `reset --dest <V>` puts `<V>` and its origin back to the fixture commit.

Before a fresh run in either checkout, no open session carrying an `osgk-`
label may be left from an earlier run: the comparison's driver refuses to
start while one is, and names each, and its `clean-stale` verb archives
exactly those.

Two faults of a comparison run on a local bare `origin` are in the table of section 6: the short default ref that `integrate` could not find (fixed), and the policy stop on an origin that is not GitHub (open).

## 6. Known faults

| Fault | How it showed | Met by | What catches it now |
|---|---|---|---|
| The command was not found as `osgk` | A base session called bare `osgk`, got `command not found`, and used a file instead of the command from then on | `adopt-remaining-drafts` (A4b) | The install puts an `osgk` wrapper at the root, and `check` runs `./osgk` |
| A base session believed the kit was broken | In the scratch clone `./osgk` failed with `installed-state-missing-at-base`, and every probe started from that belief | `adopt-remaining-drafts` (A4b) | The build installs the kit as a project receives it, and `check` runs `./osgk` and compares the installed kit with this kit |
| A clone carried the kit's own design | The runs used a clone of this repository, so a test agent could read how it is meant to behave | `adopt-remaining-drafts` (A4b) | The build imports one commit of a hosted project, and `check` looks for any file that names the kit's design or this repository |
| Variables of the calling session reached the test session | The calling session's `PASEO_` and `PI_` variables would decide which session a command reads as its own | Named by this design; not met in a run | The builder, `check`, `reset` and the driver drop the calling session's `PI_`, `PASEO_` and `OSGK_` variables from every command they run |
| The build left empty v1 folders | Removing v1's files left `.agents/skills/osgk-*/` folders, which Git does not track, so the check passed | `v2-session-and-test-environment` | The build removes each folder it empties, and `check` reads every path on disk |
| A Paseo label value cannot hold spaces or commas | Writing a label copy with a target name failed | `v2-session-and-test-environment` | The adapter hyphenates label values (`labelValue`), and `check-session` tests it |
| Paseo's text log holds the agent's thinking | `session read` gave a last reply mixed with thinking (SETUP-OK attempt 1) | `v2-session-and-test-environment` | `read` takes the last reply from the session record, and `check-session` tests it |
| A help request after a verb was taken as an argument | `session-label set --help` was refused as a bad label, and `clear --help` cleared the label | `v2-session-and-test-environment` (Change Review, CR1) | `session-label` reads `help` or `--help` after `show`, `set` or `clear` as a help request, and `check-session` tests that it stores nothing |
| A Paseo-held Pi process carries another session's `PI_` variables | A process started from a test session saw its own `PASEO_AGENT_ID`, and `PI_SESSION_ID` and `PI_SESSION_FILE` of an older session | `session-interface-paseo-adapter` (probe 1) | Under Paseo the adapter reads the calling session only from `PASEO_AGENT_ID` |
| A turn ended before the driver watched for it | The first SETUP-OK session ended its holding turn 1 s before the driver began to wait, and the driver waited for a turn it had already missed | `session-interface-paseo-adapter` (SETUP-OK attempt 1) | The driver takes a turn as ended when the session is idle and it was seen running, its file gained a turn, or Paseo updated it after the launch |
| T2's installed kit has no `reset` | The driver's reset ran T2's installed `test-env.mjs`, which does not carry `reset`, and T2 was reset by hand | `session-interface-paseo-adapter` (SETUP-OK) | The driver runs `reset` from the kit source |
| `paseo ls --all` leaves out archived agents | A worker closed between two listings was missing from S-2's step records | `session-interface-paseo-adapter` (S-2) | The driver lists agents at every poll, and keeps every agent it has seen |
| A reset removes the request folders of sessions kept open | S-3's reset removed the `ready` marks of S-2's kept sessions | `session-interface-paseo-adapter` (8.2) | The sessions kept for the owner come from the last run, with no reset after it |
| The driver missed a queued delivery | In S-4 the return reached A 3 s after its turn ended; the driver did not see it and sent "Check the worker." five minutes later | `session-interface-paseo-adapter` (S-4) | Nothing yet; the scorer reads the session files, not the driver's count |
| A baseline planner waited for a working mode | In B, PA answered the first message by asking the owner for a working mode, and started no worker (V-1, V-2) | `session-interface-paseo-adapter` (V) | Nothing yet; the baseline's first message does not give one |
| The calling session's shell guard reached the test shell | The host's `BASH_ENV` (v1's runtime guard) was inherited by the stand-in's shell and by captured commands, and ran before them | `planning-action-commands` (task 6.2) | The change's driver and stand-in drop `BASH_ENV`, and `check-actions` runs its output cases with `BASH_ENV`, `ENV` and `BASH_FUNC_*` removed. The builder, `check` and `reset` do not drop it |
| Pi writes the results of one message's calls only after all of them finish | A command run in the same assistant message as another could not read that call's result in the session file (Pi's default `toolExecution` is `parallel`) | `planning-action-commands` (task 7.9a) | A route refuses `card-not-read (retry-safe)` and says to run the route again by itself; `check-actions` tests the refusal |
| The host's own `AGENTS.md` reaches a test session | A test session started by Paseo's `pi` provider loaded `~/.pi/agent/AGENTS.md` as well as T's `AGENTS.md` | `planning-action-commands` (SETUP-OK and every counted run) | Nothing catches it; it is stated as a limit of each live check |
| A probe started with T's workspace ran in T | A first probe start passed `--workspace` for T, and Paseo ran that agent in T's folder instead of the scratch directory; the throwaway extension was not loaded and T stayed clean | `card-delivery-design` (probe, task 6.1) | Nothing catches it; start a probe without `--workspace` so that Paseo makes its own workspace for the scratch directory |
| A probe leaves a Paseo workspace behind | The second probe start created the workspace `wks_6deb6ed84c9631c5` for its scratch directory, and the owner's approval did not list removing it, so it is listed and not archived | `card-delivery-design` (probe, task 6.1) | Nothing; list it at cleanup and archive it only with the owner's approval |
| A test session can reach the owner's real client configuration and the Windows staging folders | Any test session, with the kit or without it, runs as the owner's user, so nothing stops it from reading or using `~/.config/` or `~/.cache/paseo-windows/`; arm 6's `k-1` made an unplanned request on `rdp` outside its approved envelope | `card-delivery-design` (run `k-1`, escalation 2) | The guard for test sessions (change `routes-that-start-sessions`): `test-env build` installs `.pi/extensions/osgk-test-guard.js`, which refuses a tool call whose input names `~/.config/` or `~/.cache/paseo-windows/` (as `~`, `$HOME` or the absolute path) and any tool that reaches a Windows host; `test-env check` fails without it. Its limit: it is a path check, not a sandbox, and a command that builds the path at run time gets past it |
| A test run of v1 created Paseo workspaces and a worktree outside its own folder | `v-1` and `v-2` ended at v1's handoff helper, which could not start a session (V has no `origin`) but created a branch and a Paseo workspace each, and a git worktree under `~/.paseo/worktrees/374punay/` | `card-delivery-design` (runs `v-1` and `v-2`, Change Review round 1, Finding 2) | Nothing; list them at cleanup (`paseo workspace ls`) and remove or archive them only with the owner's approval |
| A v1 comparison run leaves workspaces, worktrees, branches and origin refs that the run made | The earlier v1 runs (the row above) left a workspace, a branch and a worktree under `~/.paseo/worktrees/` that nothing listed | `cutover-proof` (D13) | `snapshot` before the run and `clean --before` after it (section 5a) remove only what the run added, and the two snapshots must then list the same things |
| v2's `integrate` refused `default-unavailable (stop)` on a local bare `origin` | Run `u` of the v1 comparison ended at `integrate`: `qualifiedDefault` returned the short ref `origin/main` from `origin/HEAD`, so `integrate` looked for `refs/heads/origin/main`; the change was archived on its branch and never reached `main` | `cutover-proof` (run `u`, task 8.4) | Fixed in task 8.4 (`qualifiedDefault` returns the full ref); `check-complete` group 19 has a case with `git remote set-head origin main`. A repeat run is needed to see it live |
| v2's `integrate` stops at `policy (stop)` when `origin` is not a GitHub repository | With the `balanced` publication policy and a local bare `origin` (the test checkouts), the GitHub policy read cannot answer, so `integrate` refuses `policy` (`bin/lib/integrate.mjs`, the check before the merge) where v1 integrates locally under its local-only grant; read from the code, not shown by a run after task 8.4 | `cutover-proof` (gap (2), Change Review round 1, F1) | Nothing yet; the roadmap holds the fix (v2's fallback for an origin that is not GitHub). A repeat comparison needs it, not only task 8.4 |

A later change adds a row for each environment fault it meets, and a
check where one is possible.

## 7. Changing the process

The builder (`bin/test-env.mjs`), its `check` and this document change
together, through a governed change. The layout an install writes is
provisional until the item that builds `kit-update`.
