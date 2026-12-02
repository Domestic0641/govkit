# `.openspec-kit/`: the Governance Kit

This folder is the kit that governs this repository: the action framework,
the commands that run it, and their checks. `framework.md` is the normative
text for how governed work runs here. The action cards and the rule block in
`AGENTS.md` are rendered from it. Change anything in this folder only through
a governed change. The front end below is read-only.

[`docs/changing-the-kit.md`](docs/changing-the-kit.md) says which copy of the
kit governs a change, and how to test an edited copy.

## Before the cutover: `openspec-kit2/` and `v1-final`

Until change `governed-cutover` was integrated, two kits sat side by side:

- **v1**, the first kit, was installed at `.openspec-kit/` and governed this
  repository. It ran its workflows through the `osgk-*` skills.
- **This kit** was built beside it at `openspec-kit2/` as a design that
  governed nothing.

The cutover removed v1 and renamed `openspec-kit2/` to `.openspec-kit/`.
So, in anything written before the cutover, read the two names like this:

- `openspec-kit2/` means this folder.
- `.openspec-kit/` means v1. v1 is no longer in the tree. Read it at the tag
  `v1-final`, the default branch's last commit before the cutover, for
  example `git show v1-final:.openspec-kit/README.md`.

Archived changes, archived roadmaps, `reference/`, and the "Built by change"
notes in `framework.md` still use the old names; they were not rewritten. The
[trace page](trace/README.md#reading-old-paths) says the same for the trace's
tables and ledgers.

## Install the kit in a project

The kit's payload is the list of paths in `install-manifest.txt`, relative to
this folder. The installer and the release bundler
(`scripts/osgk-release-bundle.mjs`) both read that one list. The checkers, the
trace, the reference copies, the front end and `vendor/` are not on it.

From a checkout of this repository, run:

```
node .openspec-kit/bin/install.mjs --project <folder> [--json]
```

The installer first checks the project. It refuses, and writes nothing, when:

- `<folder>` is not the root of a Git checkout;
- the project holds v1, recognised by `.openspec-kit/distribution.txt` or any
  `.agents/skills/osgk-*` folder (remove v1 first);
- the project's `.openspec-kit/` is the kit being copied, as in this
  repository.

Then it:

1. removes the project's `.openspec-kit/` folder, if it has one;
2. copies every path in the manifest into it;
3. writes the `osgk` wrapper at the project's root, the Pi extension file
   `.pi/extensions/osgk-session.js` and the static rule block in `AGENTS.md`;
4. adds `/ideas/` and `/follow-ups/` to `.gitignore` when they are missing;
5. lists every path it wrote.

It commits nothing; commit the result yourself. It exits 0 when it installed
the kit, 1 when it refused and 2 on bad usage.

There is no separate upgrade command. Running the installer again on a project
that holds this kit replaces its kit folder and rewrites the three entry files
(the wrapper, the extension file and the rule block).

In a linked worktree whose primary checkout holds this kit, the wrapper and the
extension file run the primary checkout's kit. Anywhere else they run the kit
beside them. So an edit to the kit in a change worktree never governs the change
that makes it.

## What is here

| Path | What it is |
| --- | --- |
| `framework.md` | The action framework: the actions, then the rules, information, facts, commands and profiles they cite. Start here. |
| `runtime.md` | The data formats the kit's action runtime moves between actions, such as the handoff packet. |
| `schema/action-schema.md` | The shape every action in `framework.md` follows. |
| `docs/` | The settled design documents: principles, infrastructure requirements, artifacts, context transitions, review design, roadmap model, roadmap-as-idea, rule mechanics, card weight, kit map, domain packs, the cutover adapter, the harness adapters, the placement model and the framework's history. |
| `docs/changing-the-kit.md` | How to test an edited kit, take up a fix to the governing kit mid-change, revert a merged kit change that breaks governance, and undo the cutover from v1. |
| `docs/placement-model.md` | The test that decides where each sentence a session reads lives: in a command, a template, a rule, a card, or nowhere. Every item that changes such a sentence applies it. |
| `templates/` | The record templates the framework names, with examples. |
| `reference/` | The originals: `framework.md` whole as it stood before item M3 (`framework-before-m3.md`), the record templates that M3 changed (`templates-before-m3/`), and the rules and preamble topics before item M1 reduced them (`rules-before-m1.md`). Reference copies: no command reads them for an agent; `check-framework` checks that they are complete; and the install does not copy them. |
| `trace/` | The trace from every sentence a session reads back to the original kit: one page on how to walk it ([`trace/README.md`](trace/README.md)), the placement tables (`trace/table/`), item M1's table (`trace/m1/`) and the tool's modules (`trace/lib/`). The install does not copy it. |
| `bin/trace.mjs` | The maintainer's tool for the trace: numbers the sentences of an element, prints an original or a ledger row, and checks the tables (see `trace/README.md`). It is no command of `framework.md`, and the install does not copy it. |
| `bin/framework-server.mjs` | The read-only front end (see below). It is not part of the payload. |
| `bin/server/worker-edges.mjs` | The pure functions that give the front end's flowchart its worker arrows. Kept out of `bin/lib/` so the install does not ship it. |
| `vendor/` | The two browser libraries the front end serves, `marked` and `mermaid`, with their licences and `vendor/README.md` (versions, integrity, refresh). |
| `bin/check-server.mjs` | A smoke test for the front end: GET only, no outside request, worker arrows, and the server and `vendor/` kept out of the install manifest. |
| `bin/render.mjs` | Prints one action as the card an agent works from, in full or with the rules a session was already given in one line; the static rule text; the card sizes beside their limits; or an action's parse as JSON (see below). |
| `bin/rule.mjs` | Prints a named rule or preamble topic in full (helper `rule`). |
| `bin/osgk.mjs` | The one entry point: `osgk <command>` runs a built command of `framework.md` (see "The session and the test environment"). |
| `bin/session-label.mjs` | Shows, writes and clears the calling session's label (command `session-label`). |
| `bin/session.mjs` | Starts, reaches, reads, finds and closes sessions (command `session`). |
| `bin/given.mjs` | Says which rules a session still holds in full, from the session's own record. |
| `bin/agents-block.mjs` | Writes the static rule block into a project's `AGENTS.md`, and checks it against the renderer. |
| `bin/install.mjs` | Installs the kit into a project: the runtime, the framework text, the templates, the `osgk` wrapper, the session extension and the static rule block (see "Install the kit in a project"). |
| `bin/test-env.mjs` | Builds a test checkout from a snapshot of a hosted project: it imports the project, then removes v1 and installs this kit, or, when the project already holds this kit, replaces it with the kit under test. It also checks that a test checkout is fit for a live run, and resets it between runs (see `docs/test-environment.md`). |
| `bin/check-session.mjs` | Checks all of the above without a model or a Paseo daemon. |
| `bin/model-roles.mjs` | Resolves the model and reasoning pair of a profile and the adapter setting (helper `model-roles`). |
| `bin/check-interface.mjs` | Checks the session interface without a model or a Paseo daemon. |
| `config/` | The kit's default model roles and the thresholds of the host memory check. |
| `pi/session-store.js` | The kit's Pi extension. It stores a session's state in the Pi session, delivers a packet left for the session when its turn ends, and reports a turn that ended without a return. |
| `pi/test-guard.js` | The guard for test sessions: refuses a tool call that names the owner's client configuration or the Windows staging folders, or reaches a Windows host. `test-env build` installs it in a test checkout only; `install` never does. |
| `bin/lib/research-units.mjs` | Reads a research plan's units and their packets, the unit files of report entries, and folds them into the research artifact (`research.execute`). |
| `install-manifest.txt` | The paths an install copies. |
| `bin/record.mjs` | Writes, reads and shows ledger and artifact entries; commits and publishes them without a checkout (see "Records"). |
| `bin/sequence-status.mjs` | Prints each sequence item's derived status and the change behind it (see "Records"). |
| `bin/follow-up.mjs` | Adds, lists, points, finishes and drops follow-ups (see "Records"). |
| `bin/ledger-query.mjs` | Answers questions about a target's change and idea ledgers: rounds, kinds, next finding, coverage, acceptance, execution approval, open items (see "Records"). |
| `bin/chain-reader.mjs` | Reads a target's chain of records at a commit in one call, each with its path and commit (see "Records"). |
| `bin/idea-state.mjs` | Prints one idea's derived state and the entries it rests on (see "Records"). |
| `bin/measure.mjs` | Reports where a change's or an idea's time, tokens, estimated cost and owner involvement went, from the records and the sessions' own records (helper `measure`). |
| `bin/check-records.mjs` | Checks the records code against the templates, the examples and scratch Git repositories (see "Records"). |
| `bin/action.mjs` | Runs the action commands (`osgk <action>`): the planning actions, `change.write`, `review.planning`, `change.execute` (with `--tick`, `--done` and `--status`), `execute.worker`, `review.delivery`, `review.dispose` and `change.complete` (with `--run`, `--step` and `--status`); admission, the card in parts, and the route's commit (see "Actions"). |
| `bin/lib/execute.mjs` | `change.execute`'s admission, run block and re-entry reading, the tick, and `execute.worker`'s unit packet, unit files, record check and fold. |
| `bin/lib/review-delivery.mjs` | `review.delivery`'s admission and the run block's delivery part. |
| `bin/execution-stop.mjs` | Stops a live execution of a change for a correction: closes its executor and worker sessions, discards the stopped units' own uncommitted edits and records the stop on the disposition entry (helper `execution-stop`; library `bin/lib/execution-stop.mjs`). |
| `bin/git-changes.mjs` | Prints the worktree's changed and untracked paths (helper `git-changes`; library `bin/lib/git-changes.mjs`). |
| `bin/review-baseline.mjs` | Prints a change's review baseline, its delivery commit and the paths changed between them (helper `review-baseline`). |
| `bin/check-execute.mjs` | Checks execution and delivery review (the helpers above, `change.execute`, `execute.worker`, `execution-stop`, `review.delivery` and their routes) without a model or a Paseo daemon, in under 60 seconds. The 60 s limit applies to a direct run and to `node bin/check-all.mjs execute`; `--no-time-limit` turns it off, and `check-all` passes that flag when the run has other checkers, so the group runs in the parallel set beside them and its time is printed as a note instead (run the checker directly, or `check-all execute`, to check the limit). Run without `--jitless`, it restarts itself once with `--jitless --no-expose-wasm` (runtime flags only; its "alone in under 60 seconds" limit relies on this), so a failure that appears only with JIT or Wasm enabled would not show here. |
| `bin/openspec-preflight.mjs` | Checks the pinned OpenSpec version, bootstrap or for an existing change, and writes nothing (helper `openspec-preflight`). `bin/lib/openspec.mjs` holds the pinned version and the CLI wrappers. |
| `bin/plan-readiness.mjs` | Checks that a plan is complete and rehearses its archive in a temporary copy (helper `plan-readiness`; library `bin/lib/readiness.mjs`). |
| `bin/reviewer-dispatch.mjs` | Decides isolation, starts one read-only reviewer under `pi-reviewer`, saves its result, post-checks the repository and closes the session (helper `reviewer-dispatch`; library `bin/lib/dispatch.mjs`). |
| `bin/active-changes.mjs` | Lists the active changes with their files at each branch's tip (helper `active-changes`). |
| `bin/active-change-paths.mjs` | Lists the paths each active change changes or may change, and those that given paths share with them (helper `active-change-paths`). |
| `bin/openspec-show.mjs` | Runs `openspec show <name> --json` and adds the CLI's version (helper `openspec-show`). |
| `bin/project-context.mjs` | Prints the project's inventory: OpenSpec's lists, the active changes, the default branch and the publication policy (helper `project-context`). |
| `bin/target-creation-check.mjs` | Checks that no branch, worktree or path already uses a new change's name (helper `target-creation-check`). |
| `bin/worktree.mjs` | Creates, verifies or prints a change's branch and worktree under `.osgk-worktrees/`, and at create makes the change folder and drafts its first records (helper `worktree`). |
| `bin/apply-edits.mjs` | Applies a change's drafted sentence replacements, all or none (helper `apply-edits`). |
| `bin/integrate.mjs` | Integrates a change's completion commit into the default after its guards: local-only builds the merge outside every checkout; publishing pushes it with the old-tip guard and reads it back (helper `integrate`; libraries `bin/lib/integrate.mjs`, `bin/lib/integrated-tree.mjs`, `bin/lib/publish.mjs`). Built by change `change-complete-and-review-dispose`. |
| `bin/integrate-paths.mjs`, `bin/integration-check.mjs`, `bin/openspec-archive.mjs`, `bin/openspec-archive-rehearsal.mjs`, `bin/link-inventory.mjs` | `change.complete`'s helpers: the literal integration paths, the declared pre-integration check (or a reused practice pass), the pinned archive, the practice archive with its gate and spec restoration, and the change folder's links and their archive rewrites. Built by change `change-complete-and-review-dispose`. |
| `bin/branch-cleanup.mjs`, `bin/cleanup.mjs` | Removes a merged branch and its worktree on a release, or a withdrawn change's branch after keeping its tip on `archive/change/<name>` (helper `branch-cleanup`); lists the leftovers with one recommendation each, read-only (helper `cleanup`). Built by change `change-complete-and-review-dispose`. |
| `bin/checkpoint-publish.mjs`, `bin/github-repository-policy.mjs` | Publishes a topic checkpoint or `ideas` under the publication policy and reads it back (`--receive` is deferred); reads a GitHub repository's effective integration policy through `gh`. Built by change `change-complete-and-review-dispose`. |
| `bin/check-complete.mjs` | Checks `change.complete`, `review.dispose` and their helpers with scratch Git repositories, a stubbed OpenSpec CLI and a stubbed `gh`, without a model or a Paseo daemon (`--only=<groups>`). |
| `bin/check-actions.mjs` | Checks the action commands and their helpers (the six planning helpers, `openspec-preflight` and `plan-readiness`) without a model or a Paseo daemon. |
| `bin/check-framework.mjs` | Checks `framework.md` and the two adapter documents: the round trip, the invariants, the failing examples, the rendered cards, the card budget and the reference copies. |
| `bin/check-all.mjs` | Runs every group of every grouped checker as its own process, at most `--jobs` at once (default: the number of cores), starting the longest first from the times the previous run saved in `~/.cache/osgk-check-all/timings.json` (`node bin/check-all.mjs [checker[:group,…] …] [--jobs n] [--offload] [--detach] [--status]`; every `check-*.mjs` found except itself, plus `trace.mjs check`). `complete:<groups>` passes `--only=<groups>` and `records:<groups>` passes `--section=<groups>`. A checker without groups runs whole, as do `check-interface` (its group 9 checks the output of every other group) and `check-execute`, which runs in the parallel set with the rest when the run has other checkers (`--no-time-limit`, its time printed as a note) and keeps its own limit in a run naming only `execute`. Holds the host test lock for the whole run, so a second OSGK heavy run waits; a unit is stopped after 600 s and the run after 15 minutes of holding the lock (waiting for the lock is not counted), and either limit stops the unit and the processes it started and releases the lock. `--detach` starts the run in the background with a log and a status file outside the repository and returns at once; `--status` prints its progress or its final summary. `--offload` runs the units listed in `bin/check-all-portable.txt` on the home laptop through `remote-test`, beside the rest here: each is marked `[laptop]` and the summary counts each host's units. Only listed units go there, so an unlisted group runs here and a listed group that no longer exists is reported and ignored. Nothing changes without the flag, and release or integration checks never offload. If the laptop is asleep, busy or unreachable, or its result file is missing or stale, the run falls back here with a `note:` line. A unit that fails on the laptop is rerun here and its local result counts, with a note naming it. The parent holds the host lock and the 15-minute run limit over both hosts and ends the laptop's child by the run's nonce; the child also stops itself at what is left of the run. When a group's host changes, add or remove its line after one pass on each host. Its header records the commit and date it was taken. Runs `check-actions` and `check-execute` with `--jitless --no-expose-wasm` to keep their memory and spawn cost small (a failure that appears only with JIT or Wasm enabled would not show in `check-all`; run the checker directly to see it), prints each group's seconds and a summary, and exits 1 on any failure or on a selected group that printed no result line. |
| `bin/lib/` | The modules the front end and the conversion scripts share. |

## Read it in the browser

The front end shows the flowchart, each action's card, the tables and the
catalogues. It never writes: it answers `GET` (and `HEAD`) only, and every other
method on any path returns `405`. `framework.md` changes only through governed
changes. The front end is not part of the payload: the install manifest leaves
it, `bin/server/` and `vendor/` out.

```
node .openspec-kit/bin/framework-server.mjs --host 127.0.0.1 --port 8765
```

- `/` shows `framework.md`.
- The flowchart draws an arrow from each step that invokes a worker
  (`research.execute`, `execute.worker`) and from `review.planning` and
  `review.delivery` to `review.worker` (the reviewer dispatch).
- `marked` and `mermaid` are served from `vendor/` (`/vendor/...`), so the page
  makes no outside request; a Content-Security-Policy tells the browser to block
  one. `vendor/README.md` names the versions and the refresh steps.
- The Templates tab shows the entry templates and their examples. The
  conversion drafts are adopted; their last text is in
  `roadmaps/archive/2026-11-30-action-framework-conversion/workspace/history/adopted-drafts/`.
- The scripts find the kit through `--kit`, then `OSGK_KIT`, then the nearest
  parent folder that holds `.openspec-kit`.

The owner's copy is served at `https://framework.donorinsight.org/`, registered
in vps-infra as `openspec-governance-kit/framework`.

To check the server, run `node .openspec-kit/bin/check-server.mjs`. It should
report `0 problems`.

## Render a card

Run these from `.openspec-kit/`:

```
node bin/render.mjs idea.intent            # the card, as Markdown
node bin/render.mjs idea.intent --json     # the same action as parsed data
node bin/render.mjs idea.intent --given a,b  # each pasted rule in the ids a, b, given in full earlier, as one line
node bin/render.mjs idea.intent --full     # ignore --given: the whole card in full
node bin/render.mjs idea.intent --as-built # show every command as if built (the budget check uses this)
node bin/render.mjs --static               # the static rule text
node bin/render.mjs --sizes                # every card, the static text and the totals beside their limits
node bin/rule.mjs owner.requests           # one rule or topic, in full
node bin/check-framework.mjs               # every check; exit 1 on any FAIL
```

The card has a slot for the run block and one for each fact's value; the
command that runs the action fills them. `render.mjs` reads `framework.md` and
`templates/` only and never writes.

## Records

The ledger layer writes and reads the records the templates describe (idea and
change ledgers, the idea artifact, research, follow-ups). It uses Node
built-ins and Git only, writes only what a command names, and reads Git
objects without a checkout. Run these from `.openspec-kit/`:

```
node bin/record.mjs read templates/examples/idea-run.md        # entries of a record file, checked against the templates
node bin/record.mjs view templates/examples/change-ledger-run.md   # each entry with what refers to it, evidence by task
node bin/record.mjs write --file /tmp/demo-ledger.md --record change-ledger --kind origin --change demo \
  --action change.propose --route "meaning written" --session s1 --source "the idea" \
  --purpose "start the change" --authority "none needed" --base abc1234 --summary "one line" \
  --idea none --item none                                       # appends entry 1, 2, 3… in the template's key order
node bin/sequence-status.mjs --repo ..                          # sequence items: not started, underway, delivered, dropped
node bin/follow-up.mjs list --repo ..                           # committed follow-ups and drafts
node bin/ledger-query.mjs rounds --target "change <name>" --repo ..   # review round, read from both ledgers
node bin/chain-reader.mjs "change <name>" --repo ..           # the chain's records at the change's tip, or at --at <commit>
node bin/idea-state.mjs <idea> --repo ..                        # not started, started, realized, closed or undetermined
node bin/record.mjs drafts --repo ..                            # uncommitted drafts in every worktree of this repository
node bin/check-records.mjs                                      # every check; exit 1 on any problem
```

`record.mjs` also commits files to a branch without checking it out
(`commit`) and publishes the `ideas` branch with a retry that never forces
(`publish`); `node bin/record.mjs help` shows every form.

`follow-up.mjs` has five verbs: `add`, `list`, `point`, `done` and `drop`
(`node bin/follow-up.mjs help`).

`record-header` writes an entry's header and, with `--body-file <path>` (or
`--body-file -` for standard input, such as a here-document), its body in the
same call. The body must carry the template's `##` headings, in order;
otherwise the command refuses with `body-form` and writes nothing. Without
`--body-file` it writes an empty body for a second call to fill.
`osgk record-header --help --record <id>` lists that record's kinds and
properties with their value forms.

`record.mjs drafts` lists the files under `ideas/` and the `*.md` files
directly under `follow-ups/` that differ from, or are missing at, the `ideas`
tip, in the primary checkout and in every worktree registered with the
repository. A file that equals an earlier committed version of its path is not
a draft: `drafts` lists it as a stale copy so that it can be deleted, and
`follow-up list` and `sequence-status` ignore it. Only this host's worktrees
are seen, so a draft on another host or in a clone that is not a worktree is
not found, and the output says so.

Each command whose Definition in `framework.md` has more than its first
paragraph prints the rest of it at use: in its usage text, with its output and
with each refusal. `--json` prints nothing more. This holds for
`follow-up.mjs`, `ledger-query.mjs`, `chain-reader.mjs` and `idea-state.mjs`.
`sequence-status.mjs` has no more to print yet. Of `record.mjs`, only `write`
is an F command (`record-header`), so only it prints a contract.

State is always derived from the records and never written. Cases the design
text does not settle are listed in `design-gaps.md` of the change
`build-ledger-layer`, and the tools report them as `undetermined` with the gap
id.

`check-records.mjs` works in a temporary folder and never pushes outside it.
Its replay of the roadmap `action-framework` at commit `001383614` reads
this repository's history.

## The session and the test environment

`osgk` is the one entry point to the built commands. An install puts an `osgk`
wrapper at the project's root, and `osgk help` prints:

```
usage: osgk <command> <arguments> (--help prints this; osgk <command> --help prints the command's)

Actions (run inside an agent session: osgk <action> <idea slug or change name>, then --part <n> and --route "<name>"):
  idea.intent            write or revise an idea's intent
  idea.research          research an idea
  idea.propose-sequence  propose one change or a sequence of changes
  change.propose         propose a change's meaning and create its branch and worktree
  research.execute       answer one unit of a research plan (--unit <name>), here or in a worker
  change.write           write or revise a change's plan (osgk change.write <change name>, from its worktree)
  review.planning        review a written plan, before execution
  review.worker          refused by hand: worked only in a reviewer session that reviewer-dispatch starts
  change.execute         execute a passed plan, from its worktree; --tick <task> ticks a verified task; --status shows the task state
  execute.worker         carry out one unit of a passed plan (--unit <task>[,<task>…]), here or in a worker
  review.delivery        review a complete delivery against its baseline, from the change's worktree
  review.dispose         dispose of a review's open lines, feedback, blockers and follow-ups: choose the route and its reach
  change.complete        accept a reviewed delivery; after the yes a fresh worker archives and integrates it; --run [--judged] runs the steps there, --step <name> one step; --status shows where it stands

Commands:
  session-label          show, set or clear the session's label
  session                start, send, return, wait, close, branch, read and find sessions; find with no target gives the overview
  model-roles            the model pair for a profile, with the launch and adapter settings
  rule                   print rules or preamble topics in full
  follow-up              add, list, point, finish or drop follow-up items
  record-header          write a record entry with its header
  sequence-status        the state of the sequence of changes
  ledger-query           answer a query from a target's ledger
  chain-reader           read a target's chain of records
  idea-state             the state of an idea
  active-changes         list the active changes with their files at the tip
  active-change-paths    the paths each active change changes or may change, and those shared
  openspec-show          openspec show <name> --json, with the CLI version
  target-creation-check  check that no target has a new change's name
`  worktree               create, verify or print a change's worktree`
`  apply-edits            apply a change's drafted sentence replacements, all or none`
  plan-readiness         whether a change's plan is ready for review, with each failing check
  reviewer-dispatch      decide isolation and start, wait on and collect an isolated plan reviewer
  git-changes            the changed and untracked paths of the worktree, with their status
  execution-stop         stop a live execution of a change for a correction: close its sessions, discard the stopped units' own edits, record the stop
  review-baseline        a change's review baseline, its delivery commit and the paths changed between them
  openspec-preflight     check the OpenSpec CLI against the pinned version and read a change's state
  integrate-paths        the literal paths integration checks for a completion tip, the default's tip and the spec drift
  link-inventory         the Markdown links of a change folder, their classes and archive rewrites; --archived verifies them
  openspec-archive       the pinned OpenSpec archive of one change, once, with its result class
  openspec-archive-rehearsal the practice archive with its gate, the comparison after the archive, and the spec restoration
  integration-check      run the project's declared pre-integration check on one tree, or reuse a matching practice pass
  branch-cleanup         remove a merged branch and its worktree on the operation's or the owner's release, and list the rest; --dry-run is the inventory
  cleanup                list the leftovers (branches, worktrees, sessions of closed targets, orphaned follow-ups, proposed ideas) with one recommendation each; read-only
  integrate              integrate a change's completion commit into the default after its guards; local-only builds the merge outside every checkout
  checkpoint-publish     publish a topic checkpoint or the ideas branch under the publication policy and read it back
  github-repository-policy the GitHub repository's effective integration policy for a branch, through gh; read-only
  project-context        the project inventory and context
  agents-block           write or check the static rule block of AGENTS.md (install)

Owner intent → entry action:
  idea.intent            built      new or existing idea: Record or develop an objective: a new idea, defect, enhancement or strategy, or a return to one
  idea.research          built      existing idea: Research an idea's open questions
  idea.propose-sequence  built      existing idea: Develop or revise a sequence: priorities, order, dependencies
  change.propose         built      existing idea: Propose the solution for one change, standalone or a sequence item
  review.planning        built      existing change: Review a complete plan
  change.execute         built      existing change: Execute or resume a reviewed plan
  review.delivery        built      existing change: Review a completed delivery
  change.complete        built      existing change: Accept and archive
  Not entered on owner direction: change.write, review.dispose, research.execute, execute.worker, review.worker
```

Every command takes `--help` (or `help` as its first word after an action) and
prints its usage with its value forms, such as `<change name>`, and writes
nothing. An unknown command, verb or option is refused with the nearest known
one ("did you mean …").

The label of the calling session:

```
osgk session-label show                                  # the label, or "no label"
osgk session-label set "mode: GOVERNED" "target: idea <name>" "action: <action>"   # replaces the label, and prints the one it replaced
osgk session-label clear                                 # removes the label
```

The label is stored in the Pi session, through the kit's extension
`pi/session-store.js`, with a copy as Paseo labels. Nothing is written to the
repository.

`osgk session read [<reference>]` reads one session: its state, label,
profile, name, place, the session that started it, its pair, its record and,
when its turn has ended, its last reply. `osgk session find <target>` lists a
target's sessions and names its planner session. `find` with no target gives the
overview.

`osgk session` also starts sessions (`start`, `branch`), reaches them
(`send`, `return`, `wait`) and closes them (`close`); `framework.md`, command
`session`, is the contract, and `docs/harness-adapters.md` says how the Paseo
adapter meets it. The model pair of each profile and the
adapter setting come from the layered settings that `bin/model-roles.mjs`
reads: the kit's `config/`, the host's `~/.config/osgk/`, the project's
`.osgk/` and a change's own. The failure catalogue of change
`session-interface-paseo-adapter` lists the failures of today's helper that
the interface was built against.

`node bin/given.mjs [--reference <id>]` reads a session's own record and says
which rules the session still holds in full: a rule printed in full in the
session after its last compaction is held, and one printed only before it is
not. Schema §8b gives the rule.

A live run of an edited kit happens in a test checkout that simulates a hosted
project, never in this repository. `docs/test-environment.md` says how one is
built, checked and reset.

```
node bin/check-session.mjs                                      # every check; exit 1 on any problem
node bin/check-actions.mjs                                      # the action commands and helpers; exit 1 on any problem
node bin/check-execute.mjs                                      # execution and delivery review; exit 1 on any problem
```

**Which checkers to run.** While you work, run only the checkers (or groups) that cover the files you changed; the bin table above says what each one covers (for example `node bin/check-all.mjs records session:21`). Don't run the full set as a routine step, and stay within the [test-run budget](../docs/testing.md#test-run-budget-interim-guardrails); after a merge with `main`, run only the checkers that cover the files the merge changed. A failing unit is a defect to fix, never a run to repeat until it passes. A failure seen only on the laptop is rerun here once before anyone acts on it. If you do run the full set, use `--offload`:

```
node bin/check-all.mjs --offload --detach
node bin/check-all.mjs --status
```

`--offload` runs the portable units on the home laptop while the rest run here, which roughly halves the wall time; the summary says what each host did and prints any `note:` line. A full run without it leaves the laptop idle and takes about twice as long. `--detach` returns at once with a log and a status file outside the repository; follow the run with `--status`.

`--status` prints one progress line while the run is going and the final summary after it ends. It exits 0 for a passing or still-running run, 1 for a failing one and 2 when there is no run.

Run one check-all at a time. Start it with `--detach` and don't wait on it; carry on with other work and read `--status` when it finishes. The run holds the host test lock, so a second OSGK run waits for it, but other projects' runs do not take that lock: check `uptime` first and wait while the 1-minute load is above the number of cores.

A plan names the affected checkers per task group, or points to this rule.

## Actions

`osgk` runs the built actions of [`framework.md`](framework.md): the planning
actions `idea.intent`, `idea.research`, `idea.propose-sequence`,
`research.execute` and `change.propose`; `change.write` and `review.planning`;
execution and its review, `change.execute`, `execute.worker` and
`review.delivery`; and `review.dispose` and `change.complete`. `osgk help`
lists them. Each is run inside an agent session with a label, in three forms:

```
osgk <action> [<idea slug>]                     start the action, or enter it again
osgk <action> --part <n>                        print part n of the card
osgk <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>]
```

- **A start** checks the label and admits the action, runs the action's
  helpers, writes the card file and prints its first part. A card is printed
  in numbered parts; each says how many lines it has and ends with the
  command for the next part, or `card complete`
  ([schema §8b](schema/action-schema.md)).
- **A route** commits the action's drafts with the route's trailers
  ([schema §7](schema/action-schema.md)), sets the label to the next action,
  and starts it when it is built. `change.propose`'s `meaning written` makes
  one commit on `change/<name>` and one on `ideas`.
- A route is refused until every part of the card is whole in the session's record, and `change.propose`'s `meaning written` is refused until the change ledger's origin entry and the idea's `became` disposition are written. Both refusals name what is missing and commit nothing.
- **A cut call is refused.** An action command whose output is piped to
  another program or sent to a file prints only the refusal `output-cut
  (retry-safe)` and does nothing else; `osgk rule` refuses a cut call too, and
  prints no rule text ([schema §8b](schema/action-schema.md)).

Every action is built. `review.dispose` and `change.complete` were built by
change `change-complete-and-review-dispose` (roadmap item C6).

## Where the rest went

The design workspace was migrated from the former `osgk-design` repository.
This folder keeps only the current kit. Each of the other files went to one
place:

- **Conversion working files** (ledgers, drafts, the mapping method, status
  and handoffs) are in
  [`roadmaps/archive/2026-11-30-action-framework-conversion/workspace/`](../roadmaps/archive/2026-11-30-action-framework-conversion/workspace/README.md).
  The trace reads its ledgers and mappings there. Roadmaps are archive-only
  since the cutover, and strategy lives on the `ideas` branch.
- **Superseded history** (the sketch stage, the first draft, the inbound packet
  and provenance) is in the `imported/` folder of the change
  `bootstrap-openspec-kit2`, archived as
  `openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/`.
- **Generated files** (`out/`) were not copied. The sketch scripts in `imported/`
  rebuild them.
- **Full commit history** (259 commits) is on the branch `archive/osgk-design`.
  Its files sit under `openspec-kit2/`, the folder's name before the cutover,
  so it can be merged later. The tag
  `osgk-design-final` marks the original repository's last commit, `88b464a`.

The file `imported/migration-manifest.tsv` in that change maps every old path to
its new location. Links inside the moved files still use the old paths; look
them up in the manifest.
