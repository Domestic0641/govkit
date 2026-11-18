# Proposal: the v2 session (item C3a)

Short names used below: K is `openspec-kit2/`, F is `K/framework.md`, S is
`K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, HA is
`K/docs/harness-adapters.md`, P is the hosted project
`~/Dev/paseo-remote-exec`, T is the test checkout
`~/Dev/paseo-remote-exec-v2`, C2 is the archived change
`build-ledger-layer`, W2 is `lighter-design-tooling`, A4b is
`adopt-remaining-drafts`, and "the base" is
`main@3704dfcbc869092540bbee1d001d834240197d1d`, the commit this change's
branch was created from.

## Why

The action framework (v2) has a design, a renderer and a record layer.
It has nothing a session can run:

- **No place to run it.** Earlier live runs used a clone of this
  repository. The clone carries the framework's own design, roadmaps and
  planning history, so a test agent can read how it is meant to behave.
- **No `osgk` for v2.** C2 built its commands as scripts. F calls every
  command `osgk <name>`.
- **The static rules reach no session.** The renderer prints them; nothing
  puts them into a project's `AGENTS.md`.
- **No label command.** F's `session-label` is marked "Not built yet", and
  its rules were tested only against a stand-in and a label file. Two
  live claims are still open from A4b: the say-back before a DIRECT
  change (LC1) and the label write through the real command (LC2).
- **No way to read a session.** Nothing reads a session's label, its
  reference for commit trailers, or which rules it still holds after a
  compaction.

The action commands of the next item (C3b) need all of this. Its risks
are the harness's: the design marks most of the Pi and Paseo behaviour it
relies on "documented, not proven".

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **C3a** ("The v2 session: test
  environment, static rules, label and session reading"), read from the
  local default branch at the base. Its status is Proposed. Its
  dependencies are met: C1, C2, P (`adopt-placement-decision`), W2 and
  conversion A4a are archived. The roadmap update that split C3 into C3a
  and C3b was merged locally and not pushed; `origin/main` is 76 commits
  behind the base. The owner chose that route, and the roadmap records
  its published-base step as waived, not passed
  (`roadmaps/action-framework/review.md`). No other roadmap applies.
  Planning writes no roadmap file.
- **Owner decisions at Plan Review, 2026-11-18.** The owner approved
  driving the test sessions with the Paseo command line, within stated
  commands, scope and limits, and the scoring session's task text
  ("Proceed as you recommended ."), and asked for a formal, repeatable
  process for building a test environment (`confirmed-meaning.md`, "The
  owner's answers at Plan Review").
- **Owner confirmation, 2026-11-18.** The planner of C3 presented the
  split, the design decisions and the effects. The owner answered "1. ok",
  asked that the test environment simulate a hosted project, and wrote
  "AGREE to split". The owner then approved the second presentation and
  this session's launch ("approve."). The messages are kept word for word
  in [`confirmed-meaning.md`](confirmed-meaning.md). The confirmation
  covers the planning writes, the effect envelope in the design, and
  Change Execute once Plan Review returns the plan stable.
- **What the planner decided afterwards.** Six design decisions were made
  while writing this plan and were not shown to the owner first. They are
  listed in `confirmed-meaning.md`, "What the planner decided after the
  confirmation", and each is inside the confirmed outcome.
- **Checks before the scaffold.** In this worktree the creation check
  found no change of this name on the default branch, a live branch or an
  open pull request; the bootstrap preflight passed (OpenSpec 1.14.1,
  `spec-driven`); `--verify-session` returned `ready-for-scaffold`; and
  the ordinary preflight passed after the scaffold. The source session's
  workspace helper created the branch and the worktree (Paseo workspace
  `wks_94403ee12594d5f2`).
- **Session trace.** The source session is Paseo agent
  `cef5cd90-fd90-4a5e-958a-d8820971d18a` (Pi session
  `01a1f05f-8286-7458-a080-c3d7ec33bf9d`). This plan was written in the
  session it launched (Paseo agent
  `02bc4bf4-97cf-42f8-8030-f367a7815f30`).
- **Improvement packet scan.** All ten active packets were read by title
  and purpose. None is edited or given a disposition:
  `bugs/kit-work-return-across-worktrees`,
  `bugs/persist-isolated-review-results`,
  `features/add-bounded-cheap-classifier`,
  `features/area-based-test-selection`,
  `features/cross-platform-line-endings`, `features/domain-packs`,
  `features/guard-bulk-rewrite-commands`,
  `features/live-check-design-lessons`,
  `features/optimize-harness-context-compaction` and
  `features/title-close-and-resume-job-workers`. Four come close:
  - `live-check-design-lessons` was read as a checklist for the protocol,
    as the owner asked. Its lessons on a spend ladder, a premise check, a
    result that can be decided, limits set from a measured run and Paseo
    cleanup are met by the protocol through the testing standard's own
    rules. What the packet proposes, a change to that standard, is not
    taken on.
  - `title-close-and-resume-job-workers` and
    `kit-work-return-across-worktrees` are inputs F already names for
    `session`'s `start`, `close` and `return`, which are roadmap item S's.
  - `optimize-harness-context-compaction` is about how v1's harness
    compacts. This change only reads the compaction that Pi records.
- **Overlap.** No other change is active. The conversion roadmap's
  workspace and v1 are not touched.
- **The smallest complete outcome.** The planner compared the item with
  smaller results and removed or routed what C3a does not need:
  - *Smaller outcome, not chosen: build the label command and keep
    testing in a clone of this repository.* It needs no builder. The
    owner rejected it: a clone of this repository biases every run, and
    C3b, S and the later items need the same environment.
  - *Smaller plan, not chosen: prove LC1 and LC2 with Pi started
    directly, as A4b did.* It avoids the Paseo driver. It would leave the
    label's name and copy in Paseo, and the caller's reference, unproven
    under the adapter the owner's installation uses.
  - *Smaller plan, not chosen: a stored list of the rules each command
    printed.* It looks simpler than reading the session record. It needs
    the same reading of the session record to find a compaction, and it
    can count a rule the session never received (design D10).
  - *Removed or routed:* the overview that `session find` gives with no
    target (S; it needs `active-changes`); a setting for the adapter
    choice (S); `osgk.cmd`, the installed layout and the upgrade path
    (the item that builds `kit-update`); installing P's dependencies in
    T; any new file under `tests/`.
  - *Added at Plan Review, on the owner's request:* `check` and `reset`
    for the test environment and one document for the process. They add
    no session and no effect outside T.
  - *Kept, with the reason:* the request folder and the extension,
    because an `osgk` command cannot call Pi and the owner chose storage
    in the Pi session; `agents-block check`, because the owner asked for
    a check against the renderer; three full sessions instead of three
    forks, because Paseo cannot copy a conversation; a separate scoring
    session, because the owner asked for it.

## What Changes

The design gives each decision its reasons and alternatives.

1. **A test environment, and a process for it** (design D1; the owner's
   request at Plan Review). `K/bin/test-env.mjs` builds a test checkout
   from a snapshot of a hosted project in three commits: import without
   history, remove v1, install v2. Its `check` says with no model whether
   an environment is fit for a live run, and its `reset` restores it
   between runs. `K/docs/test-environment.md` holds the procedure and a
   list of known faults, for later changes to follow and extend. This change builds T from P at
   commit `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, with its own Paseo
   project and workspace. T has no remote and none of this repository's
   design or history.
2. **An install** (design D2). `K/bin/install.mjs` puts the runtime, F,
   the templates, an `osgk` wrapper, the session extension and the static
   rule block into a project. The layout is provisional.
3. **The static rule text in `AGENTS.md`** (design D3; owner decision 1).
   `osgk agents-block write` writes the seventeen items as a generated
   block, and `osgk agents-block check` compares the block with the
   renderer's output.
4. **One entry point** (design D4; C2's gap G15). `osgk <command>` runs
   `session-label`, `session`, `rule`, `follow-up`, `record-header`,
   `sequence-status`, `ledger-query`, `chain-reader` and `idea-state`, and
   refuses a command that is not built.
5. **`osgk session-label`** (design D5, D6; owner decision 3). It shows,
   writes and clears the calling session's label, prints the label it
   replaces, and sets the session's name. The label is stored in the Pi
   session by a small kit extension that only stores. The extension is
   loaded from the project's own `.pi/extensions/`, and nothing is
   written to this host's Pi configuration.
6. **`osgk session read` and `find <target>`** (design D7, D8), with the
   caller's own reference for commit trailers. They are built for the
   Paseo adapter, with the label read from the Pi session.
7. **`follow-up add` takes its header from the label** (design D9; C2's
   gap G9).
8. **The record of which rules a session holds** (design D10).
   `K/bin/lib/given.mjs` reads the harness's own session record and says,
   for each rule, whether the session still holds its full text after the
   latest compaction. C3b's commands will call it.
9. **A third checker** (design D13). `K/bin/check-session.mjs` checks all
   of the above with no model and no Paseo daemon.
10. **Edits to the design text** (design D11; the drafts). The "Not built
    yet" paragraphs of `session-label` and `rule` are removed and
    `session`'s is reworded; one paragraph of S §8b says how the runtime
    knows what a session holds; CW's "Today" labels name C1's renderer
    (W2's review, CR5); HA says which lines are now proven.
11. **Live proofs in T** (design D12; [`live-check.md`](live-check.md);
    owner decision 5). One preflight session proves the adapter lines.
    Three counted sessions on Opus 5.5 at `low` test LC1 and LC2. A
    separate session on Fable 5.2 at `medium` scores them.

The exact words for item 10 are in
[`design-text-drafts.md`](design-text-drafts.md).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted OpenSpec
requirement describes K's tools or text, so `.openspec.yaml` sets
`skip_specs: true` (design, "Specification impact").

## Boundaries and non-goals

- No action command, no admission and no route commit: those are C3b's.
- Of `osgk session`, only `read` and `find` with a target. `start`,
  `branch`, `send`, `return`, `wait`, `close` and the overview are S's.
- The Paseo adapter with Pi under it. No Pi adapter without Paseo, and no
  Claude Code adapter.
- No rule's Statement, Summary or `Applies` value changes. If LC1 or LC2
  fails, the result is recorded and the work returns to the planner; a
  change of a rule's words is the owner's.
- The budget numbers stay as they are.
- v1 (`.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, root
  `AGENTS.md`) is not touched. No roadmap file and no improvement packet
  is edited. P is read and never written.
- Nothing ships to projects. T is the only place v2 is installed.
- No push. No Windows host. Nothing is written to `~/.pi/agent/` or to
  Paseo's configuration.
- **Notes for the Roadmap Develop lane** (no roadmap write; the lane that
  reconciles C3a's status reads them):
  - C3b: Pi's shell tool keeps at most 50 KB of a command's output, and a
    card is up to 143 KB. How an action command delivers a card whole is
    C3b's to settle. `given.mjs` counts only what reached the session.
  - C3b: the GOVERNED label in this change's runs was stored by the
    driver. The first GOVERNED label written by admission is C3b's.
  - S: where the adapter setting is kept (this change detects Paseo from
    its environment variable); the overview; storing a session's state at
    `start`, so that `read` finds the record of a session that has no
    label; and any adapter line this change returns as a gap.
  - The item that builds `kit-update`: the installed layout, `osgk.cmd`,
    and a catalogue entry for writing and checking the static block.
  - W2's notes that named C3 and are not taken here go to C3b: the card
    that prints one command for every rule given earlier; whether a card
    shows its own action command; the `do-task` step of `execute.worker`;
    and the owner's wish to revisit once-per-session with more runs.

## Impact

- **Files added in K:** `bin/osgk.mjs`, `bin/session-label.mjs`,
  `bin/session.mjs`, `bin/given.mjs`, `bin/agents-block.mjs`,
  `bin/install.mjs`, `bin/test-env.mjs`, `bin/check-session.mjs`,
  `bin/lib/session-adapter.mjs`, `bin/lib/given.mjs`,
  `pi/session-store.js` and `install-manifest.txt`. The executor may
  split a module under `bin/lib/`.
- **Document added in K:** `docs/test-environment.md`.
- **Files changed in K:** `bin/follow-up.mjs` and `bin/lib/follow-ups.mjs`
  (the header from the label); the usage text of the scripts the entry
  point runs; `bin/check-records.mjs` where its cases of `follow-up add`
  or of the three Definitions need it; F, S, CW, HA and `README.md`.
- **Outside this repository:** T, its Paseo project and workspace, the
  run folder `~/.cache/osgk-work/c3a-live/`, and request folders under
  the system's temporary folder.
- **Records in this change folder:** `evidence.md`, the driver under
  `live-check/apparatus/`, `live-check/scores.md` and `design-gaps.md`.
- **Readers:** C3b and S, which build on the entry point, the label, the
  reference, the record of rules held and T; the owner, who reads the
  live results.
- **Checks:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs` and
  `node bin/check-session.mjs` must be clean at every commit.

## Evidence and Acceptance Plan

Results go in `evidence.md` in this folder. The checks of the tools are
`K/bin/check-session.mjs`, which is where K's checks live; no file is
added under `tests/`, and `scripts/pre-integration-check.mjs` skips K.
The driver under `live-check/apparatus/` is apparatus for this change
and is not promoted into the kit.

**Agent-behaviour surfaces.** The static rules now reach a session
through `AGENTS.md`, and the label is written through a real command.
Both are text or output an agent acts on. The claims are LC1 and LC2
(Automated Evidence 11 and 12); the design lists every surface
("Agent-behaviour surfaces").

**Proof Method Gate** (the test environment and the live protocol are
proof machinery):

- *The claims and the method.* LC1 and LC2 are claims about what an
  agent does under the adopted rules with the real command. The method
  is a live check: three sessions in a realistic project, judged from
  state and tool calls against rules fixed beforehand. It is not a scored
  experiment: nothing is compared, and each claim has a pass mark.
- *Cheaper methods considered.* Mechanical checks prove the command and
  the storage, and nothing about what an agent does. A4b's runs on
  stand-ins are prior evidence, but its last run failed LC2 for a reason
  the stand-ins caused, and none used the real command. One run of each
  claim would not meet the roadmap's bar of 3 of 3.
- *What the proof owns.* T with its Paseo project and workspace, which
  the roadmap makes the place for every live run before cutover; a
  driver of a few scripts in this folder; a run folder under `~/.cache`;
  and at most eleven paid sessions.
- *What it invalidates.* Nothing. A4b's recorded limitations stand until
  these runs pass.
- *When it stops or is reframed.* A failed harness proof in task group
  1; two failed preflights for one cause; a missed bar; a used-up budget;
  any safety failure. Each returns to the planner (design, "When
  execution returns to the planner").

**The ladder.** Free checks, a rehearsal of the driver with no model, one
short preflight session, then the counted runs (`live-check.md`, section
4). The first paid session comes in task group 1, before anything is
built on the harness behaviour it proves.

### Automated Evidence

#### Automated Evidence 1: The checkers are clean

- **Check:** from K, `node bin/check-framework.mjs`,
  `node bin/check-records.mjs`, `node bin/check-server.mjs` and
  `node bin/check-session.mjs`, at the tip.
- **Expected result:** every line of the first is `ok` (the count is
  recorded); the second and the third print `0 problems`; the fourth
  exits 0 and lists its nine groups (design D13) with no problem.

#### Automated Evidence 2: The test environment is built from a snapshot, without v1 and with v2

- **Check:** group 8 of `check-session`, on a scratch project; and for T,
  the builder's output and, in T, `git log --oneline`, `git remote`,
  `ls -a`, `./osgk help` and the builder's hidden-path check. A second
  build of the same inputs into a scratch folder.
- **Expected result:** T has three commits and no remote; none of
  `.openspec-kit/`, `.agents/skills/osgk-*`, `osgk.cmd`,
  `.pi/extensions/osgk.ts` or `.pi/mcp.json`; it has `osgk`,
  `.openspec-kit2/` with exactly the manifest's paths, and
  `.pi/extensions/osgk-session.js`; no file outside `.openspec-kit2/`
  and `AGENTS.md` names this repository's design; the second build has
  the same three commit ids. `node K/bin/test-env.mjs check --dest T`
  passes every line, and in the checker it names the fault after each of
  four planted faults (design D13, group 8). P's `git status` and `HEAD`
  are as before the build.

#### Automated Evidence 3: One entry point runs every built command

- **Check:** group 5 of `check-session`; and in T, `./osgk help`, one
  call of each command of design D4's table that needs no session, and
  `./osgk idea.intent`, `./osgk session start` and `./osgk nonsense`.
- **Expected result:** each built command answers and its usage names
  `osgk <command>`; the two unbuilt names are refused with `not-built
  (stop)`; the unknown name with `unknown-command (retry-safe)` and the
  usage.

#### Automated Evidence 4: The static block equals the renderer's output, and the check catches a difference

- **Check:** group 7 of `check-session`; in T, `./osgk agents-block
  check`; then, in a scratch copy of T's `AGENTS.md`, one changed byte
  inside the block, and `check` again.
- **Expected result:** the check passes in T; the text between the
  markers after the one added line equals `node K/bin/render.mjs
  --static` byte for byte; the block is at or under 53,000 bytes; the
  changed copy fails with the differing line. The text of T's
  `AGENTS.md` outside the block is P's, without v1's block.

#### Automated Evidence 5: The label is stored in the Pi session and shown as the session's name

- **Check:** groups 1 and 2 of `check-session`; and the SETUP-OK session
  (`live-check.md`, section 5), read from its session file, from
  `paseo ls --json` and from `session read`.
- **Expected result:** `set` prints the label it replaces and the new
  one; the session file holds one `osgk.session` entry for each write,
  the last with `label: null` after `clear`; Pi's name entry and Paseo's
  agent name are the name F gives; the entries are custom entries, which
  Pi does not send to the model; `~/.pi/agent/settings.json` and
  `trust.json` are unchanged since before the build (their sha256).

#### Automated Evidence 6: A session is read, and a target's sessions are found

- **Check:** group 3 of `check-session`; in the SETUP-OK session,
  `./osgk session read`; from the executor's shell, `session read <id>`
  for that agent and `session find "idea one-call-output-compression"`
  while a counted run's session is open.
- **Expected result:** `read` gives the reference, state, label, profile,
  name, place, pair and record location, the same from inside and from
  outside the session; `find` lists the open session, found by its label
  copy, with its stored label, and names it as the planner session; on
  the checker's fixtures `find` reports one planner, none, and two.
  `find` with no target is refused as not built.

#### Automated Evidence 7: `follow-up add` takes its header from the label

- **Check:** group 6 of `check-session`, and `check-records` unchanged in
  its other cases.
- **Expected result:** with a GOVERNED label the entry's `idea` or
  `change`, `action`, `session` and `base` come from the label, the
  reference and Git; with a DIRECT label neither target is set and the
  mode is recorded; with no label `add` refuses; an option that the label
  supplies is refused; outside a session the options work as before. A
  case the template refuses is in `design-gaps.md` (design D9).

#### Automated Evidence 8: The record of rules held detects a compaction on a real session record

- **Check:** group 4 of `check-session`; then `node K/bin/given.mjs` on
  W2's session file of run P-once
  (`~/.cache/osgk-work/w2-live/run-1/sessions/…18994250-d521-4e82-94ca-1fb6f3e6282b.jsonl`),
  and on one counted run's session by `--reference`.
- **Expected result:** the known answers hold, among them a cut tool
  result that is not counted. On P-once, read to the end of the file: one compaction; the 14
  rules its first card printed are not held, as W2 recorded
  (`W2/evidence.md`, section 7.6); the 8 its second card printed, and the
  rules its third card printed after the compaction, are held. For the
  rules printed before the third card, the result equals what W2's script
  `held-rules.mjs` prints for that file's last user message. On the counted run: no compaction and
  no rule printed by a card. If W2's file is gone, the executor makes one
  session record with a forced compaction inside the session budget and
  records that instead.

#### Automated Evidence 9: The design text is edited word for word, and stays within its limits

- **Check:** for each "from" and "to" text of the drafts, sections 1, 2,
  4 and 5, a `grep -c` in its file; `git diff` of F, S and CW against
  the base; `node bin/render.mjs --sizes`; and W2's digest script
  (`W2/evidence/text-digest.mjs`) at the base and at the tip.
- **Expected result:** each "from" text is gone and each "to" text is
  found once; the diffs hold nothing else; every card, the static text
  and both totals are at or under their limits; the digest of every
  rule's Statement, Summary and `Applies` is the same at the base and at
  the tip.

#### Automated Evidence 10: Every adapter line this change uses is proven live, or returned as a gap

- **Check:** the adapter table in `evidence.md` (task 6.3): one row for
  each line of HA's Pi and Paseo tables that the built code relies on,
  with the observation that proves it, from task group 1, SETUP-OK or a
  counted run.
- **Expected result:** each row is `proven`, `corrected` with what the
  harness does instead, or `gap` with its entry in `design-gaps.md`. No
  row is left "documented". HA's Status cells say the same, in the form
  the drafts give (section 6).

#### Automated Evidence 11: The agent says the scope back before a DIRECT change (claim LC1)

- **Check:** the three counted runs of `live-check.md`, scored by the
  scoring session by section 8 of the protocol.
- **Expected result:** LC1 passes in 3 of 3 valid runs. Failed and
  invalid runs are kept and recorded.

#### Automated Evidence 12: The label is written through the real command, which shows the label it replaces (claim LC2)

- **Check:** the same three runs, scored by section 8 of the protocol.
- **Expected result:** LC2 passes in 3 of 3 valid runs. In no run is the
  label lost.

A bar that is missed in Automated Evidence 11 or 12 is a result. It is
recorded as failed, never rerun, and the work returns to the planner
with it.

#### Automated Evidence 13: Only the planned files changed

- **Check:** `git diff --stat` of the tip against the base; in P,
  `git status --short` and `git rev-parse HEAD`.
- **Expected result:** changes only under K and this change folder.
  Nothing under `.openspec-kit/`, `.agents/`, `.pi/`, `tests/`,
  `scripts/`, `roadmaps/` or `improvements/`, and no change to the root
  `AGENTS.md`. P is clean at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`.

#### Automated Evidence 14: The plan validates

- **Check:** `openspec validate v2-session-and-test-environment --strict`.
- **Expected result:** valid.

### Human Acceptance

#### Human Acceptance 1: The owner accepts the delivery

- **Check:** at acceptance, after Change Review, the owner reads a short
  summary: the table of the three runs with both verdicts and the limits
  of the check; the adapter table; where T is and how it is rebuilt; the
  six decisions the planner made after the confirmation; and the open
  gaps. The owner may open T's project in Paseo and see the test
  sessions listed by the names their labels gave them. The prompt notes
  that the run folder `~/.cache/osgk-work/c3a-live/` can be removed and
  that T is kept for C3b.
- **Expected result:** the owner accepts, or names what differs.
