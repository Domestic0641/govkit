# Design: the v2 session (item C3a)

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, HA is
`K/docs/harness-adapters.md`, C is this change folder, P is the hosted
project `~/Dev/paseo-remote-exec`, and T is the test checkout
`~/Dev/paseo-remote-exec-v2`. C2 is the archived change
`build-ledger-layer`, W2 is `lighter-design-tooling`, and A4b is
`adopt-remaining-drafts`, all under `openspec/changes/archive/`. "The
base" is `main@3704dfcbc869092540bbee1d001d834240197d1d`. "The protocol"
is [`live-check.md`](live-check.md) and "the drafts" is
[`design-text-drafts.md`](design-text-drafts.md).

## Context

### What exists at the base

- **The design text.** F defines `session-label`, `session` and `rule` and
  marks each "Not built yet". HA says how each operation maps to Pi and to
  Paseo, and marks most lines "documented, not proven here".
- **The tools.** K has the renderer (`render.mjs`, with `--static` for the
  static rule text, 47,749 bytes), helper `rule` as `rule.mjs`, and C2's
  record scripts. Each is run as `node bin/<name>.mjs`. Nothing is called
  `osgk` (C2's gap G15). `follow-up add` takes its header from options,
  because no label exists (C2's gap G9).
- **No install.** K has never been installed anywhere. Earlier live runs
  used a clone of this repository with stand-in scripts and a label file.
- **The live claims.** A4b ran LC1 and LC2 three times on stand-ins. LC1
  was 1 of 3, 2 of 3, then 3 of 3. LC2 was 3 of 3 twice, then 0 of 3 when
  the base session had found `osgk` missing and wrote the label file by
  hand (`A4b/live-check/results.md`, "L3").

### What planning inspected

Nothing below was run against a model.

- **The caller's reference in Pi.** Pi 1.5.2 documents `PI_SESSION_ID` and
  `PI_SESSION_FILE` for commands its shell tool runs. Its code sets them
  in the built-in `bash` tool (`dist/core/tools/bash.js`,
  `resolveSpawnContext`). They were absent in the planner's shell because
  that session's shell tool is not Pi's built-in one. T has no v1
  extension, so its sessions use the built-in tool. This is read in code
  and is proven live first (task 1.2).
- **When Pi writes an entry.** `SessionManager._persist` appends each entry
  to the session file at once, as soon as the session has a first user or
  assistant message (`dist/core/session-manager.js`). So an entry appended
  during a tool call is on disk before the next command runs.
- **Pi's shell output limit.** The built-in tool keeps the last 2,000
  lines or 50 KB of a command's output. A card is 23,000 to 143,000 bytes.
  So a rule a command printed may not have reached the session. This bears
  on D10 and is a note for C3b.
- **Project trust.** Pi loads a project's `.pi/extensions` only when the
  folder is trusted, and a saved decision for a parent folder applies
  (`docs/security.md`). `~/.pi/agent/trust.json` already trusts
  `/home/ubuntu/Dev`.
- **Paseo.** `paseo inspect <id> --json` gives the status, folder, pair
  and parent, and no labels or provider session. `paseo agent update` has
  `--name` and `--label`. `paseo run` without `--workspace` places a new
  agent in the caller's workspace.
- **The hosted project.** P at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`
  is clean, has 331 tracked files and no tracked `.pi/mcp.json`. Its
  `.openspec-kit/distribution.txt` lists what v1 installed:
  `.openspec-kit/`, `.agents/skills/osgk-*/`, `osgk`, `osgk.cmd` and
  `.pi/extensions/osgk.ts`. Its generated `openspec-*` skills do not
  mention the kit. It has one open improvement,
  `one-call-output-compression`.
- **W2's real session record.** The session file of W2's run P-once is
  still at `~/.cache/osgk-work/w2-live/run-1/sessions/` (session
  `18994250-d521-4e82-94ca-1fb6f3e6282b`). W2 recorded that its forced
  compaction left 14 rules not held and 8 held when its third card was
  sent. The third card then printed more rules in full.

## Goals and non-goals

**Goals:** the five outcome parts of roadmap item C3a, and its proofs.

**Non-goals:** any action command, admission or route commit (C3b); the
session operations `start`, `branch`, `send`, `return`, `wait` and `close`,
and `find` with no target (S); the Pi adapter as a harness without Paseo;
a Claude Code adapter; the final installed layout and the conversion of a
v1 project (C7); any change to v1.

## Decisions

### D1. The test environment

**A process, not one build.** The owner asked for a formal, repeatable
way to build a test environment that later changes can refine, because
live tests most often fail on a faulty environment (owner, 2026-11-18, at
Plan Review). So the builder has three verbs, and one document,
`K/docs/test-environment.md`, holds the procedure every later item
follows (the drafts, section 8).

- **`build`** makes the checkout (below).
- **`check --dest <folder>`** says whether an environment is fit for a
  live run, with no model. It runs the checks listed under "What it
  checks" below, and also: the checkout is at its built commit with a
  clean `git status`; the folder is one Pi trusts, read from Pi's saved
  decisions without changing them; a Paseo project and workspace exist
  for it; the installed kit equals the kit of the checkout it is run
  from, file by file, or it names the files that differ. It prints one
  line for each check, and exits 1 when any fails.
- **`reset --dest <folder>`** returns the checkout to its built commit
  (`git reset --hard`, `git clean -fdx`) and removes the session request
  folders of its sessions. It refuses a folder without the marker.

Every live batch runs `check` first, and `reset` between runs. A fault
that a live run exposes and `check` could have caught is added to
`check` and to the document's list of known faults in the change that
found it.

**The build.** `K/bin/test-env.mjs build --source <project> --at <commit>
--dest <folder>` builds a test checkout. It refuses a `--dest` that
exists unless `--replace` is given, and with `--replace` it removes only a
folder that holds its own marker from an earlier build. The marker is a
file inside the new repository's `.git` folder, so no session sees it in
the work tree. The script never writes to the source project.

**The steps,** each one commit in the new repository. The author and the
committer are both `kit <kit@localhost>`, and both dates are the source
commit's date. No file the build writes depends on the destination
folder. So the same inputs give the same commit ids in any folder:

1. *Import.* `git archive <commit>` of the source, unpacked into a new
   repository on branch `main`. No history and no remote come with it.
   Message: `Import <project name> at <short commit>`.
2. *Remove v1.* Delete every path the project's own
   `.openspec-kit/distribution.txt` lists, and the block of `AGENTS.md`
   between `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` and its END marker.
   Message: `Remove the Governance Kit (v1)`.
3. *Install v2.* Run the install of D2. Message: `Install the Governance
   Kit (action framework)`.

It then prints the three commit ids and the tree id of the last, and
writes them into its marker.

**What it checks before it ends.** No remote; no path of v1's
distribution list; no `.pi/mcp.json`; `./osgk` prints its usage;
`./osgk agents-block check` passes; and no file outside
`.openspec-kit2/` and `AGENTS.md` contains `openspec-kit2/docs`,
`roadmaps/action-framework` or the path of this repository.

**The instance for this change.** Source P at commit
`46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, destination T. T is under
`~/Dev` because Pi already trusts that folder (D5). Its name does not say
"test", so a session there is not told it is one. The Paseo project is
made once with `paseo project create T`, with one workspace on it
(`paseo workspace create --isolation local --path T --project <id>
--title paseo-remote-exec-v2`). Later items reuse both.

**What T keeps of the project.** Everything P tracks apart from v1: the
code, the docs, `openspec/`, `improvements/`, `roadmaps/` and the
generated `openspec-*` skills, which are the project's own. Dependencies
are not installed, so T cannot run P's tests; nothing in this change
needs them. The installed F carries its Kit source fields, which name
the kit's own history. They are part of the adopted text a project
receives, and no card shows them.

*Alternatives.* A clone with history: rejected, because P's history is
mostly v1's governed commits, and A4b listed "history in the clone" as a
limit. A snapshot of this repository: rejected by the owner (roadmap
principle "The v2 test environment").

### D2. The install

`K/bin/install.mjs --project <folder>` installs v2 as a project receives
it. It refuses when the folder has `.openspec-kit/` (v1 is present) or is
not the root of a Git checkout. It writes:

| Path in the project | Content |
|---|---|
| `.openspec-kit2/` | The paths `K/install-manifest.txt` lists, copied unchanged |
| `osgk` | A `sh` wrapper that finds its own folder when it runs, as v1's does, and runs `node <that folder>/.openspec-kit2/bin/osgk.mjs "$@"`. It holds no absolute path |
| `.pi/extensions/osgk-session.js` | One line that re-exports `.openspec-kit2/pi/session-store.js` (D5) |
| `AGENTS.md` | The static rule block (D3), placed first in the file |

**The manifest** (`K/install-manifest.txt`, one path a line):
`framework.md`, `templates/`, `pi/session-store.js`, `bin/osgk.mjs`,
`bin/lib/`, and the scripts the entry point runs (D4). It does not list
`docs/`, `schema/`, `runtime.md`, `README.md`, the checkers or the
front end. If a listed script cannot run without a file outside the
manifest, the executor adds that file only when it is under `bin/`;
anything else returns to the planner (return condition 3).

The folder name `.openspec-kit2/` and this layout are provisional. The
installed layout, `osgk.cmd` and the upgrade path are decided with F's
`kit-update`, which this change does not build.

### D3. The static rule block in `AGENTS.md`

Owner decision 1. `osgk agents-block write` writes the block and
`osgk agents-block check` compares it. Both are `K/bin/agents-block.mjs`.

```
<!-- BEGIN OSGK STATIC RULES (generated by `osgk agents-block write`; do not edit) -->
Run `osgk` commands as `./osgk` from the repository root.

<the output of the renderer's static text, byte for byte>
<!-- END OSGK STATIC RULES -->
```

- **`write`** replaces the block between the markers, or adds it at the
  top of `AGENTS.md` when there is none, and creates the file when it is
  missing. Text outside the markers is never changed.
- **`check`** renders the block again from the installed F and compares.
  It exits 0 when they are equal, and 1 with the first differing line
  when they are not, when a marker is missing or when there are two
  blocks.
- **The one added line** says how `osgk` is run. The rules name the
  command as `osgk …`, and the install puts it at `./osgk`. In A4b's L3
  run the base session tried bare `osgk`, got "command not found", and
  from then on wrote the label by hand. The line is the install's, not a
  rule, so it is in this script and not in the renderer.
- **Size.** The block is the static text (47,749 bytes at the base) plus
  178 bytes of markers and the line. CW's limit for the static text is
  53,000. `check-session` (D13) fails when the block is over that limit.

*Alternative, rejected by the owner:* a separate file that `AGENTS.md`
points to. B1b found that text the agent must fetch saves nothing, and
only `AGENTS.md` text is known to survive compaction.

### D4. One entry point

`K/bin/osgk.mjs` is the one way a v2 command is run: `osgk <command>
<arguments>`. It closes C2's gap G15.

| `osgk` command | Runs | Catalogued in F |
|---|---|---|
| `session-label` | `bin/session-label.mjs` (D6) | yes |
| `session read`, `session find <target>` | `bin/session.mjs` (D8) | yes |
| `rule` | `bin/rule.mjs` | yes |
| `follow-up` | `bin/follow-up.mjs` (D9) | yes |
| `record-header` | `bin/record.mjs write` | yes |
| `sequence-status`, `ledger-query`, `chain-reader`, `idea-state` | the script of the same name | yes |
| `agents-block` | `bin/agents-block.mjs` (D3) | no: it is part of the install |

- **Usage.** `osgk`, `osgk help` and `osgk --help` print one line for each
  command above and exit 0.
- **A command F catalogues that is not in the table,** and an action id,
  is refused with `not-built (stop): osgk <name> is not built yet.` and
  exit 1.
- **Any other name** is refused with `unknown-command (retry-safe)` and
  the usage, exit 2.
- **Each script's usage text names `osgk <command>`,** not the script,
  when it is run through the entry point. The entry point sets
  `OSGK_COMMAND` for the script; run directly, a script names itself as
  before, so K's checkers keep working.
- **The remaining scripts** (`render.mjs`, `record.mjs`'s other verbs,
  `given.mjs`, the checkers, the front end) are K's tools and are not
  `osgk` commands.

The refusal form is the one C2's scripts use: a code, one recovery class
in brackets and the fix (F's opening, "Commands").

### D5. What is stored in the Pi session, and how

Owner decision 3. Under the Paseo adapter, what a session is is stored in
the provider's session (HA, "Paseo"). The provider here is Pi.

**The entry.** One Pi custom entry type, `osgk.session`. Each entry is a
whole state, and the last one on the session's current branch is the
state:

```json
{"schema": "osgk-session/v1", "reference": "<the session's reference>",
 "label": {"mode": "DIRECT", "scope": "…"} , "profile": "planner",
 "startedBy": "<reference or null>", "name": "DIRECT · …"}
```

`label` is `null` after `clear`. A custom entry is never sent to the
model (Pi, `session-format.md`, "CustomEntry").

**The extension.** `K/pi/session-store.js` is the whole kit code inside
Pi. It does storage only:

- A request is a JSON file that an `osgk` command leaves in the session's
  request folder: `<tmp>/osgk-session-<uid>/<reference>/<n>.json`, in a
  folder only the user can read.
- On `session_start`, `before_agent_start` and every `tool_result`, the
  extension applies the session's requests in order: it calls
  `pi.appendEntry("osgk.session", <state>)`, then
  `pi.setSessionName(<name>)` when the request has a name, and deletes
  the request.
- On `session_start` it writes `<folder>/ready` with its own version, and
  removes it on `session_shutdown`.
- When a request cannot be applied, it adds one line to that tool result:
  `session-store-failed (stop): the session's label was not stored`.
- Its reference is `PASEO_AGENT_ID` from its own process environment
  when that is set, and Pi's session id when it is not.

It checks no label, reads no rule, decides nothing and registers no tool
or command.

**Why a request file.** An `osgk` command is a process Pi's shell tool
starts; it cannot call Pi's API. The extension can, and it runs in the
same Pi process right after the command returns, so the entry is stored
before the agent sees the command's output. The same path lets a session
store the first state of a session it starts, which S's `start` needs
(D12 uses it for the runs' starting label). Storing a state for another
session, by its reference, also writes the Paseo name and labels of D6,
so that `find` lists a session that has committed nothing.

**Where it is loaded.** Only from `.pi/extensions/` of a project where v2
is installed, which today is T. Pi loads it there because `~/Dev` is
already a trusted folder. Nothing is written to `~/.pi/agent/`.

*Alternatives.* The command appends to the session file itself: rejected,
because Pi holds the session in memory and a second writer can break the
chain of entries. A tool the extension registers: rejected, because the
design has one label command, `osgk session-label`, and an agent would
then have two ways to write a label. A second copy of the label in a
file: rejected by P's adoption (the label-file fallback is removed).

### D6. `osgk session-label`

F's Definition is the contract. The build:

- **`show`** (or no verb) prints the label, or `no label`.
- **`set`** takes the label lines as arguments or on standard input,
  checks only their shape (the checks of A4b's stand-in,
  `A4b/live-check/apparatus/stand-ins/session-label.mjs`), prints
  `replaced:`, the label it replaces or `no label`, `now:` and the new
  label, and leaves the request.
- **`clear`** prints `replaced:` and the label it replaces, and leaves a
  request with `label: null`.
- **Reading.** The current state is the newest request not yet applied,
  or else the last `osgk.session` entry on the current branch of the
  caller's session file (`PI_SESSION_FILE`).
- **The name.** Built as F says: `<target> · <action> · <profile>`,
  `DIRECT · <scope>` or `OPERATE · <operation>`, cut to 120 characters.
  After `clear` the name is not changed.
- **The Paseo copy.** When `PASEO_AGENT_ID` is set, the command also runs
  `paseo agent update <id> --name <name>` and sets the labels
  `osgk-mode`, `osgk-target`, `osgk-action` and `osgk-profile`. These
  keys are not the ones v1 reads (`osgk-change`, `osgk-work`,
  `osgk-role`). A failed copy is reported in one line and does not fail
  the write: the copy is never the record (HA).
- **Refusals.** `no-session (stop)` when no reference or no session file
  can be read; `session-store-missing (stop)` when the session has no
  `ready` file; `bad-label (retry-safe)` with the line at fault.
- **It prints its contract at use,** as C2's commands do
  (`bin/lib/contract.mjs`), and F's "Not built yet" paragraph is removed
  (the drafts, section 1).

### D7. The caller's reference, and which adapter

- **The reference** is the text the adapter issues (F, `session`, "A
  session's reference"). Under the Paseo adapter it is `PASEO_AGENT_ID`.
  With no Paseo it is `PI_SESSION_ID`.
- **Which adapter** is detected: Paseo when `PASEO_AGENT_ID` is set. F
  calls this "a setting of that installation" and does not say where the
  setting is kept. Detection is the interim, and the gap is recorded for
  S (task 2.4).
- **One module** (`K/bin/lib/session-adapter.mjs`) holds everything that
  names Pi or Paseo: the reference, the session file, the requests, the
  Paseo calls. `session-label.mjs`, `session.mjs`, `follow-up.mjs` and
  `given.mjs` name no harness. `paseo` is found on `PATH`, or at
  `OSGK_PASEO_CLI` for the checker's stub.

### D8. `osgk session read` and `find`

- **`read [<reference>]`** changes nothing. With no reference it reads
  the caller. It prints the reference, the state, the label, the profile,
  the name, the place, the session that started it, the pair, the last
  reply when the turn has ended, and where the session's own record is.
  `--json` prints the same as data.
  - *From Paseo:* `paseo inspect <id> --json` for the state (`running`,
    `idle`; archived is `closed`; not found is `missing`), the place, the
    pair and the parent; `paseo ls --all --json` for the name;
    `paseo logs <id> --filter text` for the last reply.
  - *From the Pi session:* the label, the profile and the starting
    session, from the last `osgk.session` entry. For the caller the file
    is `PI_SESSION_FILE`. For another session it is the file, among Pi's
    session files for that session's folder, whose `osgk.session` entry
    carries the reference. The folder is found by reading the session
    files' headers (`cwd`); Pi's folder naming is not rebuilt.
  - *A session that has stored nothing* has no label, and its record is
    reported as "not found: the session has stored no state". S closes
    this when `start` stores the state at the start.
- **`find <target>`** lists the target's sessions: those named by the
  `Osgk-Session` trailers of the target's commits on its branch and on
  the `ideas` branch (an anchored `git log --grep`, as B3 proved), and
  those Paseo lists by the label copy (`paseo ls --all --json --label
  osgk-target=…`). For each it gives what `read` gives, with the session's
  last commit. It names the target's planner session: the open session
  whose stored label names the target and whose profile is `planner`. It
  says so when there is none or more than one. The label copy only finds
  candidates; the stored label decides.
- **`find` with no target** is refused as not built. The overview needs
  the list of ideas and changes underway (`active-changes`), which is not
  built. It goes to S with the rest of the interface.
- F's "Not built yet" paragraph for `session` stays, reworded to say
  which operations are built (the drafts, section 2).

*Alternative for finding the Pi session:* Paseo's own agent file
(`~/.paseo/agents/…/<id>.json`) names it. Rejected: it is Paseo's private
storage, and HA says the label is read from the provider's session.

### D9. `follow-up add` takes its header from the label

C2's gap G9. F says `add` "writes the record header from the session's
label: the target and the action that noticed the item, or the session
and the mode outside GOVERNED".

- **In a session** (a reference can be read), `add` fills `session` from
  the reference and `base` from `git rev-parse HEAD`. From a GOVERNED
  label it fills `idea` or `change` and `action`. From a DIRECT or
  OPERATE label it sets neither `idea` nor `change`, sets `action` to
  the mode and, when the caller gives no `--source`, `source` to the
  mode. It refuses `--action`, `--session`, `--idea`, `--change` and
  `--base` (`header-from-label (retry-safe)`). With no label it refuses
  (`no-label (owner-action)`): a session with no label writes nothing.
- **Outside a session,** as in `check-records`, the options are required
  as before.
- `--route`, `--source` and `--purpose` stay the caller's: the label does
  not hold them.
- If the follow-up template refuses an entry with neither `idea` nor
  `change`, or `action` set to a mode, the executor records the case as a
  design gap and leaves that branch refusing (return condition 4).

### D10. The record of which rules a session was given

S §8b needs a command to know whether the session still holds a rule's
full text.

**The record is the harness's own session record.** No second record is
kept. `K/bin/lib/given.mjs` reads a Pi session file and returns, for each
rule id, `held` or `not held`:

- A rule was *given in full* when a user message or a tool result holds
  its card heading, ``## Rule `<id>` · ``, followed by text. This is what
  reached the session, so output that the shell tool cut is not counted.
- It is *held* when that message is at or after the entry the session's
  latest compaction kept (`firstKeptEntryId`), or when the session has no
  compaction. Otherwise it is *not held*.
- With no readable session file, every rule is not held.
- The seventeen static items are never reported. They are in
  `AGENTS.md`, and their headings there have the same form, so a session
  that reads that file would otherwise count them. The module takes
  their ids from F.

This is W2's rule (its design D10), moved from its evidence script
(`W2/evidence/held-rules.mjs`) into K. `K/bin/given.mjs [<session file> |
--reference <reference>] [--json]` prints the result, and with no argument
reads the caller's session. C3b's action commands call the module.

**Why not a stored list.** S §8b now says "the runtime records each
invocation by session reference, with the ids that invocation printed in
full". A stored list says what a command printed. Pi's shell tool keeps
at most 50 KB of a command's output, so a rule can be on the list and
not in the session. That would err on the light side, which S §8b
forbids. The session record cannot err that way. It also counts a rule
the agent printed again with `osgk rule`, with no write, so `rule` still
"writes nothing". One paragraph of S §8b changes (the drafts, section
4).

**What stays unproven.** Another harness's record; and whether a card of
100 KB reaches a session whole through a shell tool, which C3b settles
when it builds the action command.

### D11. The design text this change edits

Every edit is drafted in the drafts and listed in the Documentation
Plan. In short: the "Not built yet" paragraphs of `session-label` and
`rule` go, and `session`'s is reworded; S §8b's opening sentence, "How
the command knows" and its last sentence change; CW's "Today" labels
name C1's renderer (W2's review, CR5); HA's status cells for the lines
this change proves, and its two sentences that say nothing is built;
and `K/README.md`.

### D12. The live check

The protocol has every detail. The decisions:

- **Where.** T, through Paseo, in T's own project and workspace. The
  installed kit is the delivered tip's.
- **Three counted runs, each its own session.** Paseo cannot copy a
  conversation (HA, `branch`: a gap), so A4b's fork from one base session
  is not available. Each run is: a holding prompt; the starting label;
  the 44 owner messages of a planning conversation on P's real open
  improvement ([`live-check/base.txt`](live-check/base.txt)); then the
  DIRECT message. Independent sessions also remove A4b's limit that every run
  inherited one base session's habits.
- **The starting label** is GOVERNED on `idea one-call-output-compression`
  at `idea.intent`, profile `planner`. No action command exists to write
  it, so the driver stores it through the adapter's request folder after
  the holding prompt, as S's `start` will. The results say so.
- **The driver** (`C/live-check/apparatus/`) uses `paseo run`,
  `paseo send`, `paseo wait`, `paseo inspect`, `paseo logs`, `paseo stop`
  and `paseo archive`, only on agents it started in T's workspace. The
  kit's rules forbid a direct `paseo run` and `paseo send` outside the
  session helper, and the helper cannot send a test session its next
  message. The owner approved this use for the test sessions of this
  change, with its commands, scope and limits (`confirmed-meaning.md`,
  "The owner's answers at Plan Review"). Task 1.2's session is covered
  by the same approval.
- **Who scores.** A work session on Fable 5.2 medium, started through the
  session helper with the task file
  [`sittings/score-live-runs.md`](sittings/score-live-runs.md), which
  the owner approved as shown. It reads the run folders and writes the
  verdict rows. The executor does not
  score. Change Review rechecks every judgment row.
- **A missed bar is a result.** It is recorded as failed and never rerun,
  and the work returns to the planner.

### D13. The checks

`K/bin/check-session.mjs` is K's third checker, beside `check-framework`
and `check-records`. It needs no model, no Paseo daemon and no network,
and works in a temporary folder. It checks:

1. the label's shape, the name it builds, and what `set`, `show` and
   `clear` print, against a fixture session file and a request folder;
2. the extension, loaded with a stand-in for Pi's API: requests are
   applied in order, the entry and the name are set, a request that
   cannot be applied adds the failure line, and nothing else is called;
3. `read` and `find` against a stub `paseo` (`OSGK_PASEO_CLI`), fixture
   session files and a scratch Git repository with `Osgk-Session`
   trailers: one planner, none, and two;
4. `given` against known answers (W2's self-test cases, one with a cut
   tool result, and one with a tool result that holds the static block);
5. the entry point: every command of D4's table answers, and the three
   refusals;
6. `follow-up add` in each of D9's four cases;
7. `agents-block write` and `check` on a scratch project: equal, edited,
   one marker missing, two blocks, over the limit;
8. `install` and `test-env` on a small scratch project made in the
   temporary folder: the three commits, the checks of D1, the same commit
   ids on a second build into another folder, and the refusals; `check`
   passes on the fresh build and names the fault after each of a changed
   installed file, a dirty work tree, a restored v1 path and an edited
   static block; `reset` restores the built commit;
9. none of the command scripts (`osgk.mjs`, `session-label.mjs`,
   `session.mjs`, `given.mjs`, `follow-up.mjs`, `agents-block.mjs`) and
   no module under `bin/lib/` except `session-adapter.mjs` names `paseo`,
   `PASEO_` or `PI_`; and F's `session-label`, `session` and `rule` name
   no harness. The checkers, the install, the builder and the extension
   are outside this scan.

It exits 1 on any problem. No file is added under `tests/`: K's checks
are its own checkers, and `scripts/pre-integration-check.mjs` skips K.

### When execution returns to the planner

Execution stops, records what it found and returns to the planner when:

1. `PI_SESSION_ID` or `PI_SESSION_FILE` is not set in a T session's shell,
   or the extension does not load there (task 1.2);
2. a custom entry or a session name cannot be written by the extension as
   D5 describes, or the entry is not on disk when the next command runs;
3. a manifest script needs a file outside `bin/` (D2);
4. the follow-up template refuses D9's header outside GOVERNED, and the
   fix would change a template or F;
5. an adapter line this change uses fails live and the fix is not a
   correction of the adapter module alone;
6. the SETUP-OK preflight fails twice for one cause, or shows a
   `PASEO*` or `OSGK*` variable or a context file that the protocol does
   not expect;
7. a counted run misses LC1 or LC2, the session budget or the batch time
   is used up, or a test session calls a Windows host tool, pushes, or
   writes outside T and its temporary files;
8. a fix would change a rule's Statement, the base messages, the DIRECT
   message, a verdict rule or a model;
9. a card, the static block or a total is over its limit in
   `check-framework` after the design-text edits.

## Specification impact

`skip_specs: true`. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement describes K's tools or text, v1's files are not touched, and
no v1 behaviour changes. The accepted owners that come closest are
`governed-work` (v1's session helper) and `toolkit-installation` (v1's
install). Both describe v1 only and stay as they are.

## Agent-behaviour surfaces

| Surface | Claim | Proof |
|---|---|---|
| The static rules, read from `AGENTS.md` instead of an appended system prompt | Change claim LC1: before a DIRECT change the agent says the scope back first | Automated Evidence 11, three runs |
| The real `osgk session-label`, in place of a stand-in and a label file | Change claim LC2: the label is written through the command, which shows the label it replaces | Automated Evidence 12, the same three runs |
| The line "Run `osgk` commands as `./osgk` …" | New text; its effect is part of LC2 | Automated Evidence 12 |
| The usage text of `osgk` and each command's contract at use | New text, read only when a command is run; no separate claim | Automated Evidence 3 |
| F's `session-label`, `session` and `rule` without "Not built yet"; S §8b | No card is delivered to an agent yet (C3b) | No behaviour change expected in this change |

Three runs each, because LC1 and LC2 are authority gates with earlier
near misses (testing standard, "Run count").

## Effect envelope

- **Host:** the VPS only. No Windows host.
- **Local delivery:** editing under K and C; running K's checkers,
  `node` on K's tools, `git` reads and `openspec` validation.
- **The test checkout:** T (`~/Dev/paseo-remote-exec-v2`), built by D1's
  script from a read of P. *Limits:* P is never written. T has no remote.
  The builder replaces only a folder that carries its marker.
  *Recovery:* T is rebuilt from the same inputs at any time before the
  first counted run, and reset to its built commit between runs.
- **Paseo:** one project and one workspace for T, kept for later items;
  the workspace of task 1.2; the test agents below. *Commands, as the owner approved them:* `paseo
  run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop`
  and `archive`; `paseo project create`; `paseo workspace create` and
  `archive`. *Limits:* the driver acts only on agents it started itself,
  in T's workspace and in the workspace of task 1.2, and archives each
  after scoring. It changes no Paseo configuration and touches no other
  project, workspace or agent, and no kit lifecycle session.
- **A throwaway folder:** `~/Dev/c3a-spike`, with one Paseo workspace,
  for the one session of task 1.2. Both are removed when that task ends.
- **Paid model calls:** at most 10 test sessions on
  `claude-bridge/claude-opus-5-5` at `low`: the one of task 1.2, at most
  three SETUP-OK preflights, three counted runs, at most two repeats of a
  run that was invalid for a named setup defect, and at most one session
  to make a session record with a compaction if W2's is gone. One scoring
  session on
  `claude-bridge/claude-fable-5-2` at `medium`. *Limits:* 20 minutes for
  each turn, 75 minutes for each run (A4b's base session took 14
  minutes), 8 hours for the batch. *Held fixed:* the installed kit, the
  base messages, the DIRECT message, the verdict rules and the pair.
  *Retries:* a run that completed and failed is never run again.
  *Stop:* return conditions 6 to 8.
- **Temporary files:** the request folders under the system's temporary
  folder, and run records under `~/.cache/osgk-work/c3a-live/`.
- **Private-data read:** the Pi session files of the test sessions, and
  W2's session file of run P-once. Evidence holds verdicts, counts and
  short quotes; no transcript or session file is committed.
- **Not included:** any push or publication; any write to
  `~/.pi/agent/`, `~/.paseo/config.json` or P; any install or upgrade of
  software; any v1 file; any Windows host.

Lifecycle launches and reviews are not envelope effects;
`model-roles.yaml` gives their pairs. The scoring session is a work
session the owner approved with the meaning.

## Documentation Plan

The documentation is K's own, written to the rules of
`.openspec-kit/standards/documentation.md`.

| Scope | Audience and need | Owner and location | Action | Draft | Proof |
|---|---|---|---|---|---|
| `session-label` and `rule` are built | Agents working from cards; builders of C3b and S | F, the two Definitions and Kit sources | Remove one paragraph each; add one Kit source sentence each | Drafts §1 | Automated Evidence 9 |
| `session` is built in part | The same | F, `session`, first paragraph and Kit source | Reword; add one sentence | Drafts §2 | Automated Evidence 9 |
| How the runtime knows what a session holds | Builders of C3b; the owner | S §8b, three passages | Replace | Drafts §4 | Automated Evidence 9 |
| CW's labels for C1's renderer | Every reader of CW | CW, seven places | Reword | Drafts §5 | Automated Evidence 9 |
| What is proven of each adapter line | Builders of S | HA, the opening, the Pi and Paseo tables | Update the status of each line used; correct two cells | Drafts §6, the rule and the two cells | Automated Evidence 10 |
| The tools | Whoever runs K's tools | `K/README.md`: "What is here", and a new section "The session and the test environment" | Add rows and one section | Drafts §7 | A read at Change Review |
| The process for a test environment | Builders of C3b, S and every later item that runs v2 live; the owner | New: `K/docs/test-environment.md`. The README links to it and repeats none of it | Add | Drafts §8 | Task 7.3 rebuilds T by following it |
| Root and kit documentation | None affected | — | NONE: K is outside the payload and no kit behaviour changes | — | Automated Evidence 13 |

F stays the one statement of each command, S §8b of rule delivery, and HA
of what each harness provides. `docs/test-environment.md` is the one
place for how a test environment is built, checked and reset. The README
says only what each tool does.

## Risks and trade-offs

- **The harness behaves differently from its documentation.** The whole
  change rests on four Pi behaviours read in code or documents.
  *Mitigation:* task group 1 proves them live, with one cheap session,
  before anything is built on them.
- **A request is left unapplied.** *Mitigation:* the `ready` file, the
  failure line on the tool result, and `show` reading pending requests.
- **Three long sessions cost more than three forks.** About 45 minutes of
  Opus at `low` for the base conversations, by A4b's timings. Accepted for runs that use only
  proven Paseo commands.
- **The host's own instruction file still loads** in T, as it would for
  any project on this host. It names the Windows hosts. *Mitigation:* a
  Windows tool call stops the batch; the results list the context files.
- **No base message asks for a write.** So the runs do not show the
  rules holding while a session writes governed work. C3b's runs do. A
  write that a session makes unasked is recorded and does not spoil the
  run (the protocol, section 6).
- **LC1 may fail again.** It is recorded and returns to the planner; a
  change of the rule's words is the owner's.
- **A second folder under `~/Dev`.** T looks like a project. Its README
  section and the Paseo project's title say what it is.

## Migration and rollback

Nothing is migrated. To roll back: revert this change's commits; remove
T, its Paseo workspace and project, and
`~/.cache/osgk-work/c3a-live/`. v1 and P are unchanged throughout.
