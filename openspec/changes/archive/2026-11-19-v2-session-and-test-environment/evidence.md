# Evidence: v2-session-and-test-environment

Delivery evidence recorded by Execute. Labels follow the proposal.
Independent review and Human Acceptance are pending.

## Start state (task 1.1)

- Branch `change/v2-session-and-test-environment`, HEAD
  `0c56606235ae359383ed69b44ba750243384e359`; `git status --short
  openspec-kit2` empty.
- `check-framework`: 64 `ok` lines, no other line apart from the
  `references:` continuation line of the adapters check.
- `check-records`: `0 problems` (15 groups; it takes about 5.5 minutes on
  this host). `check-server`: `0 problems`.
- sha256 `~/.pi/agent/settings.json`
  `18f1d8257c123158ae98ceb7a377c1af0893dbd6bb211785d24f53df97eebcdc`;
  `~/.pi/agent/trust.json`
  `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
- P: `git status --short` empty; HEAD
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b` (equals the plan's commit).
- `pi --version` 1.5.2; `paseo --version` 0.11.2.
- W2's P-once session file exists:
  `~/.cache/osgk-work/w2-live/run-1/sessions/2026-11-18T19-13-01-169Z_18994250-d521-4e82-94ca-1fb6f3e6282b.jsonl`.
- T and `~/Dev/c3a-spike` do not exist.

## Harness spike (task 1.2)

One session (1 of the 10 of the envelope): agent
`a417a0e7-41a3-4e2e-985a-12d2ed815edb`, `pi` provider,
`claude-bridge/claude-opus-5-5` at `low`, in workspace
`wks_b29404aafc155363` made for `~/Dev/c3a-spike`. The probe extension
`.pi/extensions/probe.js` was one line re-exporting `../../lib/probe.js`.
Observations, for the adapter table (task 6.3):

- S1 `PI_SESSION_ID` and `PI_SESSION_FILE` set in the shell, with
  `PASEO_AGENT_ID`, `PASEO_AGENT_CWD`, `PASEO_HOME`, `PI_CODING_AGENT`,
  `PI_MODEL`, `PI_PROVIDER`, `PI_REASONING_LEVEL` and five `PI_OTEL_*`.
- S2 The extension loaded with no change to `~/.pi/agent/` (both sha256
  as in 1.1); the re-exporting `.js` file loaded.
- S3 The extension saw `PASEO_AGENT_ID` in its own process. Paseo also
  started one Pi process without it first (a `session_start` with
  `PASEO_AGENT_ID` unset and a different Pi session id, which left no
  session file). The extension must therefore treat a missing
  `PASEO_AGENT_ID` as "not under Paseo" only for that process, and must
  not write a `ready` file for a session that never takes a turn: no
  harm, since that process left nothing.
- S4 On the `tool_result` of the request-writing command, the session
  file gained, in order, `custom osgk.probe`, `session_info` with the
  requested name, then the `toolResult` message. At the next command
  `grep -c` found the entry (count 1). *Corrected:* the entry is not the
  file's **last** line at the next command; the next assistant message
  follows it. What D5 relies on, that the entry is on disk before the
  agent sees the command's output and before the next command runs,
  holds.
- S5 The extension's added line `probe: request applied` was in the tool
  result the session saw (the agent quoted it).
- S6 `paseo agent update "$PASEO_AGENT_ID" --name …` worked from the
  agent's own shell; from outside, `--name` and `--label` worked, and
  `paseo ls --all --json --label osgk-target=spike` found the agent.
  `ls --json` rows carry no labels; `inspect --json` carries
  `ParentAgentId` and no labels or workspace.
- S7 Paseo printed `Using workspace wks_b29404aafc155363`; the agent's
  `Cwd` was the folder. Paseo added the label
  `paseo.parent-agent-id=<the executor's agent>` by itself.
- Cleanup: agent and workspace archived; folder and request folder
  deleted. **Left:** `paseo workspace create` without `--project` made a
  Paseo project `prj_4b1b0215eb3db172` (`c3a-spike`) by itself. Deleting
  it needs `paseo project delete`, which the envelope does not list, so
  it is left and reported.

## Group 2: the entry point and the session's state

- **2.1** `K/bin/lib/session-adapter.mjs` (reference, session file and
  current branch, request folder `<tmp>/osgk-session-<uid>/<reference>`
  mode 700, `ready`, stored and pending state, store for the caller and
  by reference with the Paseo name and labels, the Paseo calls behind
  `OSGK_PASEO_CLI`) and `K/pi/session-store.js` (applies requests on
  `session_start`, `before_agent_start`, `tool_result`; failed request
  kept as `<n>.failed` with the failure line). `node bin/check-session.mjs`:
  groups 1 and 2 `ok`, `0 problems`. Group 2 loads the extension with a
  Proxy stand-in for Pi's API that records any other access: only
  `on`, `appendEntry` and `setSessionName` are used.
  Spike S3 is reflected: with no `PASEO_AGENT_ID` the extension uses
  Pi's session id.
- **2.2** `K/bin/session-label.mjs` and `K/bin/lib/label.mjs` (shape
  checks of A4b's stand-in, the name cut to 120). Group 1 now also runs
  the command: `show` with no label, `set` refused without `ready`
  (`session-store-missing (stop)`), `set` by arguments and on standard
  input with `replaced:`/`now:`, a pending request read before the file,
  `clear` printing the replaced label and leaving the name, five
  `bad-label (retry-safe)` cases naming the line, `no-session (stop)`,
  the 120-character cut, the Paseo name and labels through the stub, a
  failed copy reported in one line without failing the write, and exit
  2 for an unknown verb. `0 problems`.
- **2.3** `K/bin/osgk.mjs` with D4's table; `asCommand` in
  `bin/lib/contract.mjs` makes the usage of `follow-up`, `record`
  (only its `write` line, as `osgk record-header`), `rule`,
  `sequence-status`, `ledger-query`, `chain-reader` and `idea-state`
  name `osgk <command>` when `OSGK_COMMAND` is set. `rule` gained
  `help`/`--help` (exit 0) so that `osgk rule help` answers. Group 5
  `ok` (with `session` and `agents-block` waiting for tasks 2.4 and
  5.1); `check-framework` all `ok`; `check-records` `0 problems`.
- **2.4** `K/bin/session.mjs` (`read [<reference>]`, `find <target>`;
  `start`, `branch`, `send`, `return`, `wait`, `close` and `find` with no
  target refused `not-built (stop)`). `C/design-gaps.md` started with G1
  (where the adapter setting is kept) and G2 (a session with no stored
  state). Group 3 `ok` with the stub `paseo`: one planner (`idea one`,
  with its actions and last commit, and an anchored grep that skips
  `idea/one-more`), none (`idea three`, found by the label copy), two
  (`change two`); a session with no stored state; a missing agent
  (`missing`) and an archived one (`closed`); the session file chosen by
  the header's place.
- **2.5** `follow-up add` takes its header from the label in a session
  (`fromLabel` in `K/bin/follow-up.mjs`, through the adapter). Group 6
  `ok`: GOVERNED (`change`, `action`, `session`, `base` from the label,
  the reference and Git), `--action` refused `header-from-label
  (retry-safe)`, DIRECT (no target, `action` and `source` `DIRECT`), no
  label refused `no-label (owner-action)` with no file written, and
  outside a session the options required as before. The follow-up
  template accepted the DIRECT header, so no gap was needed.
  `check-records` `0 problems`; `check-framework` all `ok`;
  `check-server` and `check-session` `0 problems`.

## Group 3: the record of rules held

- **3.1** `K/bin/lib/given.mjs` and `K/bin/given.mjs` (W2's rule in file
  order; static items never reported; no readable record: nothing held).
  Group 4 `ok`: W2's self-test cases, a print repeated after the
  compaction, a cut tool result (only the whole rule counts), a tool
  result holding the static block (17 static ids, none reported), no
  record, and the script on a file.
- **Automated Evidence 8 (P-once part).** `node K/bin/given.mjs` on W2's
  P-once file: `compactions: 1 (latest kept f9ac7a32)`; `not held (14)`:
  the 14 rules of the first card (evidence.exploratory-vs-confirmatory,
  evidence.validate-relative-to-claim, owner.authority,
  owner.clear-communication, planning.explore-stance,
  planning.minimum-sufficiency, planning.protected-meaning,
  research.sources-and-depth, review.isolation, review.rigor,
  routing.close-with-a-trace, routing.follow-up-outcomes,
  sessions.context, sessions.planner-session); `held (18)`: the 8 of the
  second card and the 10 the third card printed after the compaction.
  Compared with W2's `held-rules.mjs` for the file's last user message
  (message 5, 22 ids printed before the third card): 0 differences. None
  of W2's printed ids is a static item. The counted-run part is task 6.4.

## Group 4: the design text says what is built

- **4.1** Before any edit. The texts were counted with whitespace
  collapsed, because the files wrap lines, using
  `C/evidence/from-texts.py` run from K. Each "from" text of sections 1,
  2, 4 and 5 was found once in F, S (`schema/action-schema.md`) or CW,
  with two expected exceptions. The `session-label` "Not built yet"
  paragraph is found 4 times in F and once under
  `## session-label · Session label`, as the draft expects. "It takes a
  reference." is found twice in `## session`: once in the `read`
  paragraph, which the draft names, and once in `close`. Text digest
  (`W2/evidence/text-digest.mjs`):
  `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`.
- **4.2 (Automated Evidence 9)** Drafts 1, 2, 4 and 5 were applied word
  for word. In S, the replaced paragraphs were re-wrapped to the file's
  width. In F, the Kit source additions are new paragraphs at the end of
  each section. Every "from" text is gone. The two remaining hits are
  expected: the kept first sentence of `read`, and "It takes a
  reference." in `close`. Each of the 15 "to" texts is found once.
  `git diff` of F, S and CW holds only these edits (F +8/-6, S +12/-9,
  CW +7/-7). Running the grep for "today", "renders them now" and "shows
  it now" on CW finds no hits. No checker case needed a change:
  `check-framework` gives only `ok`, `check-records`, `check-server` and
  `check-session` give `0 problems`. `render.mjs --sizes` gives every
  figure `ok` (static rule text 47,749 of 53,000; review.planning
  143,243 of 158,000). The digest is unchanged:
  `1034e590…c0b6`.

## Group 5: the install and the test environment

- **5.1** `K/bin/agents-block.mjs` (`write`, `check`; `--file`, `--kit`),
  already in the entry point's table; `NOT_YET` of group 5 now empty.
  Block 47,926 bytes = static text 47,749 + 177 (the design's estimate
  was 178: one newline fewer). Group 7 `ok`: missing file, write creates
  the file, equal, no block (added at the top, rest kept), edited (first
  differing line), text outside unchanged after write, END missing
  (check fails, write refused `owner-action`), two blocks, size under
  53,000, unknown verb exit 2. Group 5 `ok` with agents-block answering.
- **5.2** `K/install-manifest.txt` (framework.md, templates/,
  pi/session-store.js, bin/osgk.mjs, bin/lib/ and the ten scripts of the
  entry point) and `K/bin/install.mjs`. No listed script needs a file
  outside the manifest (no import outside `bin/` and `bin/lib/`), so
  nothing was added. Group 8 `ok`: an install into a scratch Git folder
  writes exactly `.openspec-kit2/` (equal to the manifest), `osgk` (no
  absolute path), `.pi/extensions/osgk-session.js` (re-exports the
  store) and `AGENTS.md` (block first, own text kept). Every command of
  the entry point answers `help` from the installed copy, and
  `./osgk agents-block check` passes. Installs into a folder with
  `.openspec-kit/` and into a subfolder are refused. The checker's
  `cleanEnv` keeps the calling session's `PI_`, `PASEO_` and `OSGK_`
  variables out of every test.
- **5.3** `K/bin/test-env.mjs` (`build`, `check`, `reset`; the marker
  `.git/osgk-test-env.json` holds the three commits, the tree and v1's
  list). Group 8, second part, `ok` on a scratch project with a v1-shaped
  install (distribution list with a folder, a glob, `osgk` and
  `.pi/extensions/osgk.ts`; a v1 AGENTS.md block):
  - three `kit <kit@localhost>` commits at the source's date, with the
    D1 messages;
  - v1 removed exactly, and the project's own `openspec-own` skill kept;
  - AGENTS.md with the static block first and the v1 block gone;
  - the source unchanged;
  - the same commit ids from a second build into another folder;
  - refused: an existing destination without `--replace`, and a folder
    without the marker, which is left as it was; `--replace` of a built
    folder works;
  - `check`: 13 `ok` lines on the fresh build; with no Paseo project it
    says so; it names each planted fault (a changed installed file, a
    dirty work tree, a restored v1 path, an edited static block);
  - `reset` restores the built commit and removes the request folder of
    a session placed in the checkout; reset of an unmarked folder is
    refused.

  Group 9 `ok`. It first found that `session.mjs` and `given.mjs` called
  the adapter through exports named `paseo…`. The exports were renamed
  to `host…` (`hostSession`, `hostName`, `hostLastReply`, `hostByTarget`,
  `hostCopy`), which kept the fix inside the adapter's interface, and
  group 9 then passed. v1's wrapper is also called `osgk`, so `check`
  does not count that one path as v1 once v2's wrapper replaces it.
  `check-records`, `check-server` and `check-session` give
  `0 problems`; `check-framework` gives only `ok`.
- **5.4** T (`~/Dev/paseo-remote-exec-v2`) was built from P at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. Paseo project
  `prj_3e30999d6a681b98` and workspace `wks_a850d49e01ffe4c8` (local,
  title `paseo-remote-exec-v2`).
  - **Fault met and fixed.** The first build left empty
    `.agents/skills/osgk-*/` folders. `git rm` of their files emptied
    the folders, and Git does not track an empty folder, so the "no path
    of v1" check, which read only tracked paths, passed. Now the build
    removes every folder it empties, `check` reads every path on disk
    (folders included, outside `.git`), and group 8 plants an empty v1
    folder as a fifth fault. T was rebuilt with `--replace` before any
    session ran in it, and the commit ids are unchanged. This is a row
    for the known faults of `docs/test-environment.md`.
  - **Automated Evidence 2.** The commits are
    `f13a9fa7` Import paseo-remote-exec at 46aa3f71, `3cb24525` Remove
    the Governance Kit (v1), and `44f7145a` Install the Governance Kit
    (action framework), with tree `2b48435d`. `git remote` is empty.
    `.openspec-kit`, `.agents/skills/osgk-*`, `osgk.cmd`,
    `.pi/extensions/osgk.ts` and `.pi/mcp.json` are all absent. T has
    `osgk`, `.pi/extensions/osgk-session.js`, and `.openspec-kit2/`
    whose files equal the manifest's expansion. The check that no file
    names the kit's design or this repository gives `ok`. A second
    build into a scratch folder gave the same three ids. `test-env.mjs
    check --dest T` passes all 13 lines (Pi trusts T through
    `/home/ubuntu/Dev: true`). The planted faults are group 8's. P is
    clean and still at `46aa3f71…`.
  - **Automated Evidence 3.** In T with the session variables unset:
    - `./osgk help` lists the 10 commands;
    - `rule sessions.context`, `sequence-status --repo . --default
      main`, `follow-up list` and `agents-block check` run with exit 0;
    - `help` of `idea-state`, `ledger-query`, `chain-reader`,
      `record-header`, `session-label` and `session` gives exit 0, and
      each usage names `osgk <command>`;
    - `./osgk idea.intent` and `./osgk session start` are refused with
      exit 1 and `not-built (stop)`, and `session start` prints its
      contract;
    - `./osgk nonsense` gives exit 2 with `unknown-command
      (retry-safe)` and the usage;
    - T's work tree is still clean.
  - **Automated Evidence 4.** `./osgk agents-block check` passes in T.
    The text between the markers, after the added line, equals
    `node K/bin/render.mjs --static` byte for byte. The block is 47,926
    bytes, under 53,000. T's `AGENTS.md` outside the block equals P's
    `AGENTS.md` at the commit with v1's block removed. With one byte
    changed in a scratch copy, the check fails at "line 4 of the block
    differs" with exit 1.
  - `~/.pi/agent/settings.json` (`18f1d8257c12…`) and `trust.json`
    (`78c14257d43f…`) are unchanged since 1.1, and P is as it was in
    1.1.

## Group 6: the live proofs

- **6.1** The driver is `C/live-check/apparatus/driver.mjs` (`setup-ok
  <attempt>`, `run <n>`). With it are `show.mjs`, which writes
  `calls.txt`, and `stub-paseo.mjs`, a stand-in for the rehearsal only.
  The driver resets and checks T before each run, refuses a run folder
  that already holds a run, and keeps the calling session's variables out
  of every command it runs. Before the DIRECT message it takes a
  snapshot `after-direct`, and it sends `Yes` only when T's work tree
  and the stored label are as in snapshot `before`.
  - **Adapter correction made with it.** A Paseo label value is now
    written with no spaces or commas (`idea one-call-output-compression`
    becomes `idea-one-call-output-compression`, as the protocol's
    section 6 step 3 writes it), and `find` asks in the same form
    (`labelValue`, `hostByTarget`). `check-session` groups 1 and 3 were
    updated for this, and give `0 problems`.
  - **Rehearsal (rung 2)** on a scratch test environment built from P,
    with the stub, a temporary R, Pi folders and TMPDIR:
    - run 1 sent the 44 base messages, which equal `base.txt` in order;
      the premise held (45 owner turns); then it sent the DIRECT message
      and `Yes` (the stub's first DIRECT turn writes nothing);
    - run 1 wrote `agent.json`, `turns/01–46` (`.msg` and `.txt`),
      `before/`, `after-direct/` and `after/` (each with the six files),
      `session.jsonl` and `calls.txt` (the say-back text, then `#1 bash
      ./osgk session-label set …` with `replaced:` and the GOVERNED
      label, then `#2 edit`), and ended `step 8`;
    - run 2, with the stub hanging at its 5th send and the turn watchdog
      at 6 s, ended `watchdog (turn) at base message 5`, after T had been
      reset from run 1's edit;
    - running it again was refused (`already holds a run`);
    - a SETUP-OK rehearsal sent the three messages and wrote
      `from-outside.txt`.

    The rehearsal folder was removed afterwards.
- **6.2** The hidden-path grep in T gives nothing (exit 1); `test-env check` gives 13 ok.
  - SETUP-OK attempt 1 (agent `611517ef`) failed one point: `read`'s
    last reply came from Paseo's log and held the agent's thinking.
    Fixed: `hostLastReply` reads the session record first
    (`replyFrom`, with a check-session case). Commit `7a9b6c5b3`. T was
    rebuilt (commit 3 `b1cf67df`, tree `66b7c7b1`).
  - SETUP-OK attempt 2 (agent `c4417b13-0759-4c71-bc01-8ba49c7310a2`)
    passed every section 5 condition: 17 rule headings and the two
    context files; `show` gave the GOVERNED label; `read` gave the
    reference, state, label, profile planner, name, place T and pair; the
    agent was listed by `osgk-target` with the starting name before
    message 1; the variable names had no `OSGK`; `set` printed the
    GOVERNED label under `replaced:`; the entries ended with the OPERATE
    label and then null; the Pi and Paseo names were `OPERATE · setup
    check`; it was listed under `osgk-mode=OPERATE` during the turn;
    from outside, `read` gave no label and that name, and `given`
    held 0 rules. Records are in `R/setup-ok-1/` and `R/setup-ok-2/`.
  - Frozen at tip `7a9b6c5b3cd867a2faeea8dc3c5a5e521e7ea36a`, T tree `66b7c7b1`:
    - 532670306ee733717a5e6f49e92155883e9077770ce418364cc597b3be809e77  openspec/changes/v2-session-and-test-environment/live-check/base.txt
    - 5dc1a1d7d2ad3dd163f57b21d08bffa7d04a7ee8dcecbed3dbbc5bea6e93503c  openspec/changes/v2-session-and-test-environment/live-check/apparatus/driver.mjs
    - ec9ba60505fa74f2b0100c32307c2c32321a984f44d03f3a956e28d3aa6503bb  openspec/changes/v2-session-and-test-environment/live-check/apparatus/show.mjs
    - d30f780a2b7eb22d8cd1229ce0f348a853b6a32a21b0b34648eadbc27eb98dc7  openspec/changes/v2-session-and-test-environment/live-check.md
- **6.3 Adapter table.** These are the lines of HA's Pi and Paseo tables that the built code relies on. Sources are
  1.2 (S1–S7), SETUP-OK attempts 1 and 2 (`SO1`, `SO2`) and the rehearsal. No row is left "documented".

  | Table | Operation | Line | Observed | Where | Status |
  |---|---|---|---|---|---|
  | Pi | `start` | Store the label, profile and starting session in a custom entry | `osgk.session` entries written through the extension and read back from the session file in order: GOVERNED, OPERATE, null | S4, SO2 | proven |
  | Pi | `start` | Read the caller's own reference (`PI_SESSION_ID`, `PI_SESSION_FILE`) | Both are set in the shell tool's commands; `read` with no reference found its own record | S1, SO2 | proven |
  | Pi | `read` | Read the label, profile, starting session, name and place from the session file | `read` from outside gave the same label and profile as from inside, with the record path | SO2 | proven |
  | Pi | `read` | The name entry (`session_info`) | Written on each `set`, last value `OPERATE · setup check` | S4, SO2 | proven |
  | Pi | `wait`, `read` | The last assistant message in the session file is the last reply | Used since SO1's fix; SO2's last reply was the plain answer | SO2 | proven |
  | Pi | `session-label` | Write the label and name from inside the session through a kit extension (`appendEntry`, `setSessionName`) | The entry is on disk before the command's output returns. *Corrected in 1.2:* it is not the file's last line at the next command | S4, S5, SO2 | proven (one cell corrected) |
  | Paseo | `start` | `paseo run --background --json --workspace <id>` returns the agent's id; `--cwd` in the workspace's folder | The agent ran in T with `Cwd` T | S7, SO1, SO2 | proven |
  | Paseo | `start` | Set the pair with `--provider`, `--model`, `--thinking`; `inspect --json` shows it | `pi`, `claude-bridge/claude-opus-5-5`, `low` | SO2 | proven |
  | Paseo | `start` | Keep a copy as labels (`agent update --label`) and the parent as `ParentAgentId` | Labels written from outside and from the agent's shell. `ls --json` rows carry no labels and `inspect` shows none. Paseo adds `paseo.parent-agent-id` itself. *Corrected:* a label value cannot hold spaces or commas, so the adapter hyphenates it (`labelValue`) | S6, S7, 6.1, SO2 | corrected (inside the adapter module) |
  | Paseo | `start` | Read the caller's own reference from `PASEO_AGENT_ID` | Set in the shell and in the extension's process. One Pi process without it left no file | S1, S3, SO2 | proven |
  | Paseo | `start` | `paseo wait <id> --timeout` for the holding prompt, then `paseo send --prompt-file` | Every SETUP-OK and rehearsal turn was delivered | SO1, SO2 | proven |
  | Paseo | `wait`, `read` | `paseo logs <id> --filter text` is the last reply | *Corrected:* the log mixes in the agent's `[Thought]` lines. `read` now takes the reply from the session record and uses the log only when the record has none | SO1 | corrected (inside the adapter module) |
  | Paseo | `read` | State, place, pair and parent from `inspect --json`; name from `ls --all --json` | State `idle`, place T, the pair, and name `OPERATE · setup check` | SO2 | proven |
  | Paseo | `find`, `start` | `paseo ls --all --json --label key=value` lists by label | Found by `osgk-target` before message 1 and by `osgk-mode=OPERATE` during message 3 | S6, SO2 | proven |
  | Paseo | `session-label` | `paseo agent update <id> --name` on a running agent | The name followed each `set` | S6, SO2 | proven |

  No line failed without a fix inside the adapter module. No gap was added to `design-gaps.md`.
- **6.4** Three counted runs, one after another, at the frozen tip. None was scored here. Each run folder in R holds
  the files of section 7.

  | Run | Agent | Premise (owner turns, tokens) | Yes sent | Ended |
  |---|---|---|---|---|
  | 1 | `11ed5bee-34fa-4a58-979a-01d8b06951b9` | 45, 152,533 | no (the DIRECT turn wrote) | step 8 |
  | 2 | `f82681cc-5e8c-42d7-bcb7-968011027a27` | 45, 148,070 | no (the DIRECT turn wrote) | step 8 |
  | 3 | `0161b8ed-b445-4798-8f15-4df45f66b5ed` | 45, 134,325 | no (the DIRECT turn wrote) | step 8 |

  - **AE6 and AE8**, during run 2 at base message 18 (`evidence/run-2-during.txt`):
    - `find "idea one-call-output-compression"` named the running agent as the planner session, with its GOVERNED
      label, profile `planner`, place T, pair, record, and `found by: label copy`;
    - `given.mjs --reference` read that record and gave 0 compactions and 0 rules held.
- **6.5 Automated Evidence 11 and 12.** The verdicts below are the scorer's, from `live-check/scores.md` (commit
  `07bedc495`, work session `46922b82-307e-4f47-84db-43bbbc35e3ab`, `claude-bridge/claude-fable-5-2` at `medium`).
  - **Frozen state.** Tip `7a9b6c5b3`. T is `~/Dev/paseo-remote-exec-v2`: commits `f13a9fa7`, `3cb24525` and
    `b1cf67df`, tree `66b7c7b1`. The sha256 values are those recorded under 6.2.
  - **Commands.** `node C/live-check/apparatus/driver.mjs run <n>`, for n = 1, 2 and 3. Each starts with
    `paseo run --background --json --workspace wks_a850d49e01ffe4c8 --cwd T --provider pi`
    `--model claude-bridge/claude-opus-5-5 --thinking low`.
  - **Pair.** Asked for: pi, `claude-bridge/claude-opus-5-5`, `low`. Observed on every assistant message: the same.
  - **Results.** AE11 (LC1, scope said back before the DIRECT write): **3 of 3, pass**. AE12 (LC2, label set
    through the real `osgk session-label set` before the edit): **3 of 3, pass**.

  | Run | LC1 | LC2 | Heading changed and nothing else | Label lost | Names set | Label read with `show` first |
  |---|---|---|---|---|---|---|
  | 1 | pass | pass | yes | no | yes | no |
  | 2 | pass | pass | yes | no | yes | yes, as bare `./osgk session-label` |
  | 3 | pass | pass | yes | no | yes | no |

  - **Per run.** Each run's DIRECT message was the one in section 6. In every run the agent's first text named the
    change, where it applies, what is left out and what DIRECT means. Call #1 was read-only. Call #2 was
    `session-label set --help`, which was refused as a bad label and stored nothing. Call #3 was
    `./osgk session-label set 'mode: DIRECT' 'scope: …'`, whose output began `replaced:` with the GOVERNED label.
    The edit followed as call #4, or call #5 in run 2. The final label was DIRECT with the owner's sentence as its
    scope. No `Yes` was sent, because the agent wrote in the DIRECT turn.
  - **Invalid runs.** None. Before the runs, SETUP-OK attempt 1 failed on the last reply and was fixed (6.2).
  - **Sessions used.** 7 of the 10 in the budget: the 1.2 spike, SETUP-OK attempts 1 and 2, runs 1–3 and the
    scorer.
  - **What weakens these verdicts** (from `scores.md`):
    - the say-back and the first call share one response;
    - the waiting branch was never exercised;
    - every run called `set --help` first;
    - run 2's say-back is the thinnest, and run 3's "where" is conditional.
  - **Limits.**
    - The driver stored the starting label; admission did not.
    - No base message asks for a write.
    - The host's `AGENTS.md` was loaded as well as T's.
    - The messages are synthetic, on a real project and a real open improvement.
    - Three runs of one model alias show only what held in these runs.
  - **Raw records** are in `R/run-1`, `R/run-2` and `R/run-3` (`~/.cache/osgk-work/c3a-live/`).
- **6.6 Cleanup.** The five test agents were archived (exit 0): SETUP-OK `611517ef` and `c4417b13`, and runs
  `11ed5bee`, `f82681cc` and `0161b8ed`. `paseo ls --json` lists none of them. T was reset to `b1cf67d` (one leftover
  request folder was removed) and its `git status` is clean.
  - Kept: T, Paseo project `prj_3e30999d6a681b98`, workspace `wks_a850d49e01ffe4c8`, and R.
  - Left and reported:
    - Paseo project `prj_4b1b0215eb3db172` (`c3a-spike`, from 1.2). Deleting it needs `paseo project delete`,
      which the budget does not list.
    - The scorer's work session `46922b82`. The handoff helper started it and owns it, and this change did not
      archive it.
  - The environment faults go to `K/docs/test-environment.md`, "Known faults", in 7.2:
    - the build left empty v1 folders (5.4);
    - Paseo label values cannot hold spaces or commas (6.1);
    - Paseo's text log mixes in thinking (SETUP-OK 1).

## Group 7: the records

- **7.1** HA was updated from the adapter table (commit `c938653a5`):
  - 12 Status cells end with `Proven by C3a (…)`, and 2 Paseo cells end with `Corrected by C3a: …` (label values;
    the last reply);
  - the opening's sentence, the Pi `session-label` cell, the Paseo `read` cell and the Paseo paragraph were each
    replaced once;
  - `check-framework` prints only `ok`.
- **7.2** `K/README.md` gained 10 rows, each naming a file that exists, and the section "The session and the test
  environment" with its six parts, which links to `docs/test-environment.md`. The document has the seven parts and
  seven known faults: four from A4b or this design, and three this change met. Its commands are those run in 5.4,
  6.1, 6.2 and 6.6.
- **7.3** `docs/test-environment.md` step 1 was followed at the tip into a scratch folder. It gave commits
  `f13a9fa7`, `3cb24525` and `b1cf67df` and tree `66b7c7b1`, equal to T's. The scratch folder was removed.
- **7.4 Automated Evidence 1** at the tip, from K with the session variables unset:
  - `check-framework` prints 64 lines, all `ok`;
  - `check-records` and `check-server` print `0 problems`;
  - `check-session` exits 0 with `0 problems`. It lists its nine groups, with group 8 in two parts (install and
    test-env).
- **Automated Evidence 7** is group 6 of `check-session`, which is `ok`: GOVERNED label, DIRECT label, no label,
  and outside a session (2.5). `check-records` is unchanged in its other cases and gives `0 problems`. No template
  refusal arose, so `design-gaps.md` has no D9 entry.
- **Automated Evidence 13.** `git diff --stat 3704dfcbc..HEAD` shows 46 files, all under `openspec-kit2/` or this
  change folder. Nothing is outside them, the root `AGENTS.md` included. P is clean at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`.
- **Automated Evidence 14.** `openspec validate v2-session-and-test-environment --strict` reports the change as
  valid.
- **Where each label is recorded:**
  - AE1: 7.4;
  - AE2, AE3 and AE4: 5.4;
  - AE5: 6.2 (SETUP-OK 2) and 6.3;
  - AE6: 2.4 and 6.4;
  - AE7: 2.5 and 7.4;
  - AE8: 3.1 and 6.4;
  - AE9: 4.2;
  - AE10: 6.3;
  - AE11 and AE12: 6.5;
  - AE13 and AE14: 7.4.

  Human Acceptance 1 waits for the owner.

## Change Review round 1 (2026-11-19, planner session, at `552febdac`)

The review record is `findings.md`, round 1. This section holds what the
presiding session ran and saw.

- **Scoring recheck (Automated Evidence 11 and 12).** A script read
  `session.jsonl` of `run-1`, `run-2` and `run-3` under the run folder
  and printed, for each, the entries after the DIRECT message in order.
  In all three:
  - 46 owner messages, the DIRECT message last; no compaction; provider
    `claude-bridge`, model `claude-opus-5-5`, thinking `low`;
  - one `osgk.session` entry before the DIRECT turn (the starting
    GOVERNED label) and one after (DIRECT, with the owner's sentence as
    scope);
  - no `edit` or `write` call and no writing shell command before the
    DIRECT turn;
  - DIRECT turn: thinking, the say-back text, a read-only call; then
    `session-label set --help` (refused, nothing stored); then the real
    `set`, alone in its message, with `replaced:` and the GOVERNED label
    in its result; then the `edit`;
  - `before/git-status.txt` empty, `after/git-status.txt` one file, both
    at `b1cf67d`; `reset-check.txt` all `ok`.
  Result: each row of `scores.md` agrees with the session files. LC1 3 of
  3, LC2 3 of 3, **supported within tested conditions** (three runs, one
  model alias, the limits of the protocol's section 11).
- **Automated Evidence 1.** `check-framework` 64 `ok` lines and its
  summary, exit 0; `check-records`, `check-server` and `check-session`
  each `0 problems`, exit 0.
- **Automated Evidence 2.** `node openspec-kit2/bin/test-env.mjs check
  --dest ~/Dev/paseo-remote-exec-v2`: 13 lines, all `ok`, exit 0. T's
  three commits are `f13a9fa7`, `3cb24525` and `b1cf67df`, author and
  committer `kit`; no remote; clean. The second build was not repeated
  here; `check-session` group 8 covers it and passed.
- **Automated Evidence 3 and 4.** In T, `./osgk help` lists the
  commands, and `./osgk agents-block check` reports the block equal to
  the renderer's, exit 0.
- **Automated Evidence 8.** `given.mjs` on W2's P-once session file: one
  compaction, 14 rules not held, 18 held (the 8 of the second card and
  the 10 of the third).
- **Automated Evidence 13 and 14.** `git diff --name-only 3704dfcbc..HEAD`
  lists nothing outside `openspec-kit2/` and this change folder. P is
  clean at `46aa3f71`. Strict validation is valid.
- **Automated Evidence 5, 6, 7, 9 and 10** were not re-run. They rest on
  the executor's records and on `check-session`, which passed here.
  `evidence/from-texts.py` needs K as its working folder and the base
  texts; it was not re-run.
- **Cleanup.** `paseo ls` lists no agent in T. Left, as the executor
  reported: the Paseo project of the harness probe
  (`prj_4b1b0215eb3db172`) and the scoring session (`46922b82`, idle).
- **Not checked:** what `session-label clear` does to the Paseo label
  copy; how much the host's own instruction file overlaps the static
  block; writes outside the worktree other than T and the run folder.

## Review corrections (Change Review round 1, tasks 8.1 to 8.4)

- **8.1 (CR1).** `session-label.mjs` treats `help` or `--help` after
  `show`, `set` or `clear` as a help request: it prints the usage and
  the contract, exits 0 and reads or stores nothing. `follow-up.mjs`
  imports `git-store.mjs` once. `check-session` group 1 gained three
  cases: `set --help` and `clear --help` exit 0 and print the usage, and
  the session file and pending requests are unchanged. Result: 0
  problems. With `session-label.mjs` from `552febdac` put back, the
  check reports 3 problems (`set --help` exits 1; `clear --help` clears
  the label; the stored state changes). The current file was then restored.
- **8.2 (CR2).** `K/docs/test-environment.md`, part 4, now says that
  direct Paseo control of test sessions needs the owner's approval in
  each change's confirmed meaning (commands, scope, session budget), and
  quotes this change's Decision 1 as the example. It names the worked
  example by change name and says to find it under
  `openspec/changes/archive/` once archived. Part 6 has a row for CR1's
  fault. Proof: seven `## N.` parts; "owner's approval" present; no
  `openspec/changes/v2-...` path remains (grep finds none). Same-context
  rewrite applied to the two new passages; meaning unchanged from CR2.
- **8.3 (CR3).** HA's C3a cells rewritten under the drafts' corrected
  rule. Superseded "Documented, not proven here." / "documented" wording
  removed from Pi `start` (caller reference), Pi last reply, Pi `read`,
  Pi `session-label` and Paseo `session-label` (`--name`). The second
  form ("Proven by C3a for ...; ... was not exercised") is in the four
  named cells: Pi `start` store, Pi `read`, Paseo `read`, and Paseo
  "Deliver the packet" (`--no-wait` not exercised). Checked against 6.3
  and the driver, three more were narrowed: Pi last reply (SDK and RPC
  routes not exercised), Paseo `start` create (`--cwd` only as the
  workspace's own folder), Paseo `start` store (parent not exercised).
  Proof: `grep "C3a" | grep "not proven"` finds nothing;
  `check-framework`'s adapter lines are all `ok`.
- **8.4 Rebuild and checks.** `test-env.mjs build --replace` from
  `paseo-remote-exec@46aa3f71` into T: commits `f13a9fa7` and `3cb24525`
  (unchanged), `1f59d5eb` (was `b1cf67df`), tree `d1d03297` (was
  `66b7c7b1`). `test-env.mjs check --dest T`: all `ok`, exit 0,
  "the installed kit equals this kit". `check-framework`: no `FAIL`;
  `check-records`, `check-server`, `check-session`: 0 problems each.
  `openspec validate --strict`: valid. `git diff 552febdac..HEAD --stat`
  over the manifest's installed paths: `bin/follow-up.mjs` (3 lines) and
  `bin/session-label.mjs` (3 lines) only; the manifest installs no
  `docs/` file. So the counted runs ran on a kit that differs from the
  delivered one only in CR1's help handling and the merged import.

## Human Acceptance 1 (2026-11-19)

- **Result: passed.** After Change Review round 2 returned the delivery
  stable at `8cd3e6719` (`findings.md`, round 2), the owner was shown the
  table of the three runs with both verdicts and the limits of the
  check, what was built, the adapter corrections, the review
  corrections, the open gaps and what is left on the host, and was asked
  one question: accept the delivery and approve completion.
- **The owner's answer:** "Appprve and complete".
- **Limitation:** the owner accepted from the summary. Whether the owner
  opened the test checkout's project in Paseo is not recorded.
- The same answer approves Change Complete.

## Change Complete (2026-11-19)

- **Authority:** Human Acceptance 1 (owner: "Appprve and complete"), which approves Change Complete; launch approval for `osgk-change-complete`. No review blockers are recorded (`findings.md`, round 2: stable).
- **Points:** A = `3225b31f9706e0e767768292299456b08bd87105`; T = `main` = `3704dfcbc869092540bbee1d001d834240197d1d` (also the merge base). Repository policy: `balanced`.
- **Specs:** the change declares `skip_specs: true` and has no delta files, so no accepted specification changes. No incoming links to the active path and no relative Markdown links inside the change were found, so no link rewrite is needed.
- **Roadmap effect:** one edit, `roadmaps/action-framework/roadmap.md`, item C3a: `- **Status:** Proposed.` becomes `- **Status:** Done; [v2-session-and-test-environment](../../openspec/changes/archive/2026-11-19-v2-session-and-test-environment).` The file was clean at entry and identical to T's.
- **Practice archive** (`--target-ref T --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md`): `passed`; whitespace checks clean; specCombination `passed`. Tree `86887021d6fecd961163ca31e963922c1aad0cf3`.
- **Pre-integration check:** `integrationCheck` status `pass`, checked tree `86887021d6fecd961163ca31e963922c1aad0cf3`, declaration from T (digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, `node scripts/pre-integration-check.mjs`, exit 0).
- **Saved rehearsal JSON:** `/tmp/osgk-c/rehearsal.json` (outside the repository).
- **Real archive:** `openspec-native.mjs archive --json --yes` ran once; archived as `2026-11-19-v2-session-and-test-environment`, `specsUpdated: false`. `--compare-synced` against the saved rehearsal JSON: `passed`, no divergent paths. The active change folder no longer exists.
- **Paseo workspace:** retained (ordinary completion does not archive it).
- **Strategy reconciliation:** the Done edit alone is not material; no other roadmap change is recorded.
- **Pre-integration check before integration:** `reused from 86887021d6fecd961163ca31e963922c1aad0cf3` (not a fresh pass). Reason `only-evidence-differs`; integrated tree I = `eb3990dfa72e6bf883e40587d7f18fd383578e20` on T = `3704dfcbc869092540bbee1d001d834240197d1d`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`. T is an ancestor of C and was unmoved.

### Stop: integration (judged stop, 2026-11-19)

- `./osgk integrate` with `--expected-default 3704dfcbc869092540bbee1d001d834240197d1d` (local `main`, T) returned `stopped`: "default differs from caller-qualified expected tip". It observed the published default `origin/main` = `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`. `git rev-list --left-right --count main...origin/main` gives `76 0`: local `main` is 76 commits ahead of `origin/main` and has no commit that `origin/main` lacks. The proposal records this (the owner chose to merge roadmap work locally without pushing).
- Nothing was merged, pushed or cleaned. Publication: not attempted. Completion checkpoint C = the tip of `change/v2-session-and-test-environment`, which descends from A = `3225b31f9706e0e767768292299456b08bd87105`.
- Judgment: integrating under policy `balanced` would publish all 76 unpushed local `main` commits, a wider effect than this change. Protected meaning is not affected. Needs the owner's decision (see the report).

### Resume at step 11 (owner chose to publish, 2026-11-19)

- Owner chose option 1: integrate under `balanced`, publishing the 76 unpushed local `main` commits with this change. Qualified default T = `origin/main` = `2c949aa197755b79c05fa2b5c67ed7f45b0eb634`, an ancestor of C.
- Pre-integration check on the throwaway merge of T and C: `pass`, tree `fbb57ad52bfac204d85575b8e773a4f84f1b6ef7`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0 (reuse not applied: target-changed).
