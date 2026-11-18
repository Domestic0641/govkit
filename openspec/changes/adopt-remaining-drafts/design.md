# Design: adopt the remaining drafts into `framework.md` (A4b)

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is `openspec/changes/adopt-remaining-drafts/`, and N is
`W/conversion/adoption/`. "The script" is `C/bin/adopt.mjs`, run from the
worktree root. "The base" is `main@03d40b79`, and the script holds its full
id as `T`. "The brief" is `W/docs/mapping-brief.md`.

## Context

The proposal gives the problem, the outcome and the owner's confirmation.
This design fixes how the work is divided, what each sitting writes, how
the text reaches K, and what stops the run. The final text is not in this
plan: the sweep decides part of it. So the design gives a method that
makes every step checkable, and puts the owner's stop before any write to
K.

Three facts shape the method. Each was checked at the base.

- **The drafts are not all whole items.** Of the 57 draft items, most are
  whole and can be copied over the item of the same id. Some are partial:
  `drafts/routing.md` holds only the changed elements of `idea.intent`, and
  one added paragraph of `idea-ledger`. Some ids are in two drafts:
  `change-ledger` is in `drafts/review.md` and `drafts/complete.md`. A copy
  of every item by id leaves `check-framework.mjs` with 14 problems. So
  each item needs a stated treatment.
- **The held items are not all exact.** Most give a target and the text.
  Some leave the place open ("A4b places that half"), and some depend on
  another held item ("H-K3 decides which ledger declares it").
- **The parser reads only its known sections.** `# Adapter` and
  `# Harness adapters` cannot go into `framework.md` without parser work
  (proposal, "Facts refined at planning", point 1).

## Goals and non-goals

- **Goals:** every unit accounted for; every change to K made by a
  recorded, exact operation; the candidate text checked, proved live and
  audited before the owner's stop; nothing written to K before the owner's
  answers; a final proof that K equals what the operations produce.
- **Non-goals:** new design beyond the roadmap's named exceptions; parser,
  checker or renderer changes; building any helper; a second audit; edits
  to the kit's normative text.

## Decisions

### D1. Sittings, models and sessions

The owner approved this sequence and these models with the protected
meaning (decision 3, as changed by the owner's reply). Every Claude model
uses the `claude-bridge` provider, never `anthropic/` unless the owner
names it.

| Sitting | Who | Model, thinking | Task file |
|---|---|---|---|
| 0. Collection | Execute orchestrator, script | none | `C/bin/adopt.mjs units` |
| S0. Baseline: the register of everything to adopt | work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s0-baseline.md` |
| S1. Sweep inventory: what changed in the kit, and what cites it | work session | `claude-bridge/claude-opus-5-5`, medium | `C/sittings/s1-sweep-inventory.md` |
| P1. Operations for the entries whose text and place are exact | work session | `claude-bridge/claude-opus-5-5`, medium | `C/sittings/p1-exact-operations.md` |
| S2. Placing: the drift, the entries that need placing, the corrected text | work session | `claude-bridge/claude-fable-5-2`, medium | `C/sittings/s2-placing.md` |
| S3. Open points: the always-on wording, the shared-checkout recommendations, the owner sheet | work session | `claude-bridge/claude-fable-5-2`, medium | `C/sittings/s3-open-points.md` |
| L1. Live proofs | work session | `claude-bridge/claude-opus-5-5`, medium (it drives probes that run at low) | `C/sittings/l1-live-proofs.md` |
| S4. Independent audit | fresh work session | `claude-bridge/claude-opus-5-5`, high | `C/sittings/s4-audit.md` |
| The owner's stop | the planner, with the owner | `claude-bridge/claude-fable-5-2`, low | D7 |
| F1. The owner's answers and the accepted audit items, as exact operations | work session | `claude-bridge/claude-fable-5-2`, medium | `C/sittings/f1-apply-answers.md` |
| L2. Live proofs again (only as D5 requires) | work session | `claude-bridge/claude-opus-5-5`, medium (probes at low) | `C/sittings/l1-live-proofs.md`, unchanged |
| F2. Spare fix sitting (only as D8 allows) | work session | `claude-bridge/claude-fable-5-2`, medium | `C/sittings/f2-fix.md` |
| Adoption, retirement and records | Execute orchestrator | `claude-bridge/claude-opus-5-5`, medium | `C/tasks.md`, D6 |

The sittings run one after another, never two at once: they commit on the
same branch.

**The launch budget is eleven.** Every work-session launch counts, a
relaunch included. Eight are planned (S0, S1, P1, S2, S3, L1, S4 and F1).
Three more are allowed: L2, F2, and one relaunch of an interrupted sitting
(D2). A twelfth launch needs the owner's yes, asked through the planner
(D8).

Lifecycle sessions use `C/model-roles.yaml`, which the helper reads for
this change. The kit's defaults, the project file and the host file are not
changed.

| Session | Role | Model, thinking |
|---|---|---|
| Planner: Change Initiate, Plan Review Stage 2, Change Update, Change Review Stage 2 | `planner` | Fable 5.2, low |
| Plan Review Stage 1, isolated | `plan-reviewer` | Opus 5.5, high |
| Change Review Stage 1, isolated | `change-reviewer` | Opus 5.5, high |
| Execute orchestrator | `worker` | Opus 5.5, medium |
| Change Complete | `worker` | Opus 5.5, medium |

`session-handoff.mjs profile` resolved all five rows to these pairs at
planning. A model that is unavailable stops the run and is never
substituted (D8).

**Roles stay separate.**

- The Opus sittings before the stop (S0, S1, P1) supply facts and apply
  what is already exact. They never choose a place, a wording or a class,
  and they mark what they could not establish.
- The Fable sittings (S2, S3, F1, F2) place, word and recommend. F1 and F2
  apply decisions and make none of the owner's.
- S4 fixes nothing.
- The orchestrator runs the script and the checks, edits the three files
  under `K/bin/` and the records exactly as D6 states, and writes no
  adopted text.

### D2. Dispatch: launch, wait, check, close

The procedure is the one the owner confirmed on 2026-11-10, which A6a, A6b
and A1d used. It is restated here in full.

**Approval.** The owner's confirmation of the protected meaning names the
sittings and their models, and approves execution once Plan Review returns
the plan stable. The planner wrote the task files in `C/sittings/` from
that confirmation. They are part of the plan that Plan Review reviews, and
each launch declares them as agent-written (`--task-source agent`). No
separate question is asked before a launch: the launch setting is
`ask-on-escalation`, and the confirmed plan names every launch.
`C/evidence.md` records that no per-launch question was asked, and why. The
orchestrator never edits a task file. A needed change goes through Change
Update and Plan Review.

For each sitting the orchestrator does this, in order:

1. **Before.** Commit its own records so far (`C/tasks.md`, `C/evidence.md`
   and `C/evidence/` only). Confirm the worktree is clean on
   `change/adopt-remaining-drafts`, and take its tip as `B`. Confirm that
   fewer than eleven launches have been made.
2. **Launch** with the helper's work-launch form, with a Bash time limit of
   at least 660 s:

   ```sh
   node .openspec-kit/bin/session-handoff.mjs start --work \
     --task-file openspec/changes/adopt-remaining-drafts/sittings/<file> \
     --model <D1's model> --thinking <D1's thinking> --task-source agent \
     --approval "One chnage / Confirm (owner, 2026-11-17, to the protected planning meaning of adopt-remaining-drafts, which names this sitting and its model and approves execution after stable Plan Review); task file as reviewed at <reviewed commit>"
   ```

   `--workspace` and `--work-id` are omitted, so the session starts in this
   worktree and the orchestrator observes it with `paseo wait`. Recovery
   follows the helper's rule
   (`.openspec-kit/standards/harness-workspaces.md`, "Owner-approved session
   launch"):
   - a refusal with `attempts: []` launched nothing. Correct the call from
     its `correctedCommand` and run it again, up to 3 calls in total. A
     correction never changes the model, thinking, task file or approval
     meaning. A call that launched nothing does not count against the
     budget;
   - after `ambiguous`, `launch-outcome-unknown` or unreadable output, wait
     at least 60 s and run `paseo ls --all --json` once, looking for the
     reported marker. If a session carries it, use that session and do not
     rerun. Only when none exists, rerun, which counts as the next call;
   - after `host-memory-insufficient`, archive a sitting of this run that
     has passed step 5 and is still open, if there is one, and run the
     launch again within the same 3 calls;
   - any other result than `launched`, or 3 calls without one, is a stop
     (D8).

   Never use `paseo send`, and never start a sitting with `paseo run`.
3. **Note** the command, the helper's JSON result (status, session id,
   requested pair) and the observed model from one `paseo inspect <id>
   --json`, under the system temporary directory. A requested or observed
   pair that differs from D1 is a stop (D8). The launch record goes into
   `C/evidence.md` only after step 5, so the worktree stays untouched while
   the sitting runs.
4. **Wait** with one blocking call: `paseo wait <id> --timeout 3300
   --json`, in one Bash call with a time limit of 3400 s. A timeout is not
   a result: run the same wait again. Run nothing between waits: no
   `sleep`, loop, `paseo logs` or `git log`. Never edit the worktree while
   a sitting runs. A sitting that is not idle 8 hours after its first
   launch is a stop (D8).
5. **Check** from commits and files, never from the transcript. The
   sitting is done only when all of these hold:
   - its final commit, with the message its task names, is on the branch
     after `B`;
   - its handoff note is in `N/progress.md`;
   - the worktree is clean;
   - `git diff --name-only B HEAD` lists only the paths its task permits;
   - the checks its task in `C/tasks.md` names give their expected result.
6. **Close.** Confirm with `paseo ls` that the sitting is idle, run `paseo
   archive <id> --json` once, and confirm that it is archived. Only a
   sitting this run launched is archived, by the full id the helper
   returned, and only after step 5 passed. Never use `--force`, `paseo
   stop` or `paseo delete`. Record the launch, the check and the archive in
   `C/evidence.md`. A failed archive is recorded and listed for the owner,
   and the run continues.

**An interrupted sitting** is one that goes idle, or reports an error,
without its final commit. It has failed step 5. The orchestrator may launch
it once more with the same task file and pair, when it can name the cause
(for example the harness stopped the session, or the host ran out of
memory), has checked that the cause is gone, and the budget allows it.
Each task file tells its session to resume from the commits already made.
A second interruption in the run, or a cause the orchestrator cannot name,
is a stop (D8). The 8 hours of step 4 cover the first launch and the
relaunch together.

**Whitespace.** A sitting may leave a blank line at the end of a file or
trailing whitespace. Before the delivery checks, the orchestrator runs the
checkpoint whitespace check, removes only those two kinds of defect in
files under N, in the six ledgers and in `W/STATUS.md`, proves the edit is
whitespace-only (`git diff --ignore-all-space --ignore-blank-lines`
between the two commits is empty), and commits it as
`adopt-remaining-drafts: whitespace normalization`. A whitespace finding
in a file an operation wrote is fixed by an operation (D8), never by hand.
Any other finding is a stop (D8).

A block of an operation sometimes must end a line with a space, because
the text it matches does. The space is then written as the token `⟨sp⟩`
at the end of the line, which the script reads as one space. Where a
sitting left a real trailing space in a block, the orchestrator replaces
it with the token, builds before and after, proves with `diff -r` that
the two builds are the same, and commits it with the normalization.

### D3. The script, the units and the files

The script is `C/bin/adopt.mjs`. The planner wrote it and ran it at the
base: `units` gives the counts below, and a trial with six operations (a
draft edit, two splices, an insert, a file copy and a section copy) built
a candidate on which `check-framework.mjs` reported every line `ok`. The
trial's files were removed. It reads the base text from Git at `T`, so a build gives the
same result whenever it runs. It needs Node and Git only.

| Command | What it does |
|---|---|
| `units` | Writes `N/README.md`, `N/units.md` and `N/hunks.md` |
| `check register` | Every `DI`, `HI` and `MN` unit is named in `N/register.md` |
| `check sweep` | Every `HK` unit is named in `N/sweep.md` |
| `check ops` | Builds; every register entry is the source of an operation, or is marked `Adoption: none`, or has a decision line that says `no operation`; every sweep entry decided `corrected` is the source of an operation; every draft item has exactly one treatment |
| `build --out <dir>` | Applies every operation to the base text, and writes the whole of K with the results under `<dir>`. Writes nothing in the worktree |
| `apply drafts` | Writes the results of the operations on `W/drafts/**` into the worktree |
| `apply kit` | Writes the results of the operations on K into the worktree |
| `always-on [--framework <f>]` | Prints the always-on set of a `framework.md`, and its sha256 on standard error |
| `verify --candidate <dir>` | On a build, before any write to K: no rule, command, action or preamble text of `framework.md` names Paseo; no section holds an id twice; no file under K, outside `bin/`, points into the drafts folder (a draft or mapping file by name, or `drafts/templates/`) |
| `verify` | After adoption: the same checks on the worktree, and the proofs of Automated Evidence 8. `K/README.md` is checked for presence only, because D6 step 4 edits it by hand |

**Units,** counted at the base:

| Unit | What | Count |
|---|---|---|
| `DI-<n>` | each `##` item of the five drafts (57), and each file under `W/drafts/templates/` (18) | 75 |
| `HI-<n>` | each line of a mapping file that defines a held or carried item (`H-…`, `C3-…`); a range is one unit | 224 |
| `MN-<n>` | each other line under W, in the roadmap or under K that names A4b, outside `history/` | 433 |
| `HK-<list>-<n>` | each changed place of the kit since a ledger or catalogue was read | 371 |

The changed places come in nine lists. Six are the ledgers, each over its
own source files from the commit it was read at to the base: planning,
frame and change from `64424a6f` (10, 104 and 8 places), review from
`9fd9aedd` (41), execute from `d4fadebb` (40) and complete from `d359e0e3`
(11). Three are segments for the catalogues that have no ledger, over the
kit's rule, skill and specification paths. Routing was read at `2a15af7a`,
sessions at `137ebaa3` and mechanics at `9c653ade`, and each of these
commits is an ancestor of the next. So `seg1` (`2a15af7a` to `137ebaa3`,
95 places) applies to routing, `seg2` (`137ebaa3` to `9c653ade`, 34) to
routing and sessions, and `seg3` (`9c653ade` to the base, 28, with the
tests and the launcher) to all three. Each place is read once.

**Files under N.** The script writes the first row and never anything
else under N. No sitting edits a file another row gives to someone else,
except as its task says.

| File | Written by | Holds |
|---|---|---|
| `README.md`, `units.md`, `hunks.md` | the script | The file table, and every unit |
| `register.md` | S0 | Entries `AD<n>`: each thing to adopt |
| `sweep.md` | S1 | Entries `SW<n>`: each kit statement that changed or is new |
| `ops/10-exact.md` | P1 | The operations for exact entries, and every splice |
| `ops/20-placing.md` | S2 | The operations for the drift and for entries that needed placing |
| `ops/30-open-points.md` | S3 | The operations for the always-on wording |
| `ops/40-answers.md` | F1 | The operations for the owner's answers and the accepted audit items |
| `ops/50-fixes.md` | F2 | The operations of the spare fix sitting |
| `ops/60-corrections.md` | a later correction (D8) | Operations after Change Review |
| `always-on-extra.txt` | S3 | The passages the always-on set holds beside the rules |
| `decisions.md` | P1 (one list), S2, S3; then the orchestrator's copy of the owner's answers | What was decided, and why |
| `for-owner.md` | S2 (facts and recommendations), S3 (completes it), L1 (the section "Live proofs"), F1 (answers applied) | The owner sheet |
| `audit.md` | S4 | The audit |
| `progress.md` | every sitting | One handoff note per sitting, and the rewrite coverage |

**A register entry** (S0) has this form. It holds facts only.

```
### AD<n> · <short name>
- Units: <unit ids from units.md>
- Source: <mapping file › item, or the record that states it>
- Target: <file › item › element, as the source names it>
- Kind: whole item | partial item | edit to an adopted item | edit to a draft item | template or example | schema edit | document edit | record | recorded decision to apply | open point
- Text: exact | needs placing: <what the source leaves open>
- Depends on: <AD ids, or none>
- Overlaps: <AD ids that change the same passage, or none>
- Adoption: none: <reason>          (only when nothing is adopted)
```

`Text: exact` means the source gives the words and a place that a search
can find once. Anything less is `needs placing`, with what is missing.
`Adoption: none` is for a withdrawn item, an item held for another owner
(the runtime, C1, the roadmap), and a record of finished work. A mention
that only restates an entry is listed in that entry's `Units`. Mentions
that need no entry are listed in one closing table, each with its reason.

**A sweep entry** (S1) has this form. It holds facts only.

```
### SW<n> · <kit file> › <heading>: <what changed>
- Hunks: <HK ids>
- Class: added | modified | removed | moved
- Kit text now: "<the statement at the base>"
- Kit text before: "<the statement at the old commit>"     (modified, removed)
- Rows: <ledger and row ids that cite the old text; new rows this sitting added>
- Feeds: <the draft items, register entries and adopted items built from those rows>
- Already read by: <an earlier drift record that covers the same change, with its locator, or none>
```

A changed place with no statement in it (a scenario-only change, code
under an unchanged usage line, formatting) is listed in a closing table
"Carried forward", with its reason, and gets no entry.

**An operation** is one entry of a file under `N/ops/`:

````
## OP-<id> · <what it does>
- target: `<file>`
- within: `<the start of one heading line>`      (optional: the search stays inside that item)
- kind: replace | insert-after | insert-before | delete
- sep: paragraph | newline | space | none        (inserts only; default paragraph)
- source: <AD, SW, OA or AU ids, and the held item's own id>
- occurs: <n>                                    (optional: how often the new text is in the result; default 1)
- superseded-by: <OP id>                         (optional: a later operation replaces this new text)
- supersedes: <OP ids>                           (optional: this operation replaces the new text of those earlier ones)
~~~~~~old
<text that occurs exactly once in the target, or within the item>
~~~~~~
~~~~~~new
<the text>
~~~~~~
````

A block line that must end with a space ends with `⟨sp⟩` instead (D2,
"Whitespace").

Four more kinds take no blocks:

- `splice`: `target` (`openspec-kit2/framework.md`), `draft`, `item`,
  `section`, `draft-section` (when the draft holds the id twice), and
  `place`: `replace`, `last`, `after:<id>` or `before:<id>`. It copies the
  draft's item whole.
- `remove-item`: `target`, `section`, `item`.
- `copy-file`: `from`, `to`. It copies a drafted template or example to
  its path under `K/templates/`.
- `copy-section`: `draft`, `section`, `to`. It writes one `#` section of a
  draft, whole, as a new file.

Rules the script enforces:

- An operation may write only under `W/drafts/`, or to `K/framework.md`,
  `K/schema/`, `K/templates/`, `K/docs/` or `K/README.md`.
- Operations on the drafts all run first, in file order and then in the
  order written. Operations on K follow, in the same order. So a splice
  copies the corrected draft, and an edit to a spliced item comes after
  its splice.
- An old text that is not found exactly once is a failure. So is a new
  text that is not in the result the stated number of times, and an id
  that a section of `framework.md` holds twice.
- After the operations on K, each pointer to a draft or mapping file, in
  every K file an operation wrote, is rewritten to
  `history/adopted-drafts/`, and the count is reported. This covers the
  form after a path, such as `W/drafts/review.md`, and the comments at the
  top of the drafted templates. A pointer to `drafts/templates/` is not
  rewritten, because the template it names is now under `K/templates/`:
  P1 or S2 writes an operation for each, and `verify --candidate` fails
  while one is left.

**Ids.** `OP-E<n>` for P1, `OP-P<n>` for S2, `OP-W<n>` for S3, `OP-A<n>`
for F1, `OP-F<n>` for F2 and `OP-C<n>` for a later correction.

### D4. What the sittings before the stop do

**S0, the baseline.** It reads every `HI`, `DI` and `MN` unit in its
source, and writes `N/register.md`. It reads the mapping files in full,
with `W/HANDOFF.md`, the A4b item of the roadmap, and the "Held for
others" tables. Beside the held items, the register has entries for what
the roadmap item names and no mapping file holds as an item:

- item 43 (d): schema §5's list of conditional records, and the schema's
  opening paragraph;
- the owner's 2026-11-15 execution decisions: `change.execute` at Context
  `fresh` with the executor's level taken from the plan's marks, the
  `do-here` and `delegate-tasks` pair, and the matching wording in the
  tasks template, `change.write` and the `worker` profile;
- the owner's answer to Q14: the sentence of `routing.target` that names
  "roadmap" and "improvement" is removed;
- the helper list of `K/docs/rule-mechanics.md`, from
  `W/conversion/mechanics/helpers.md`;
- the Ref lines that cite the pasted rules (`drafts/sessions.mapping.md`,
  "Held for others");
- the three open points: the live proofs, the always-on wording, and the
  two shared-checkout cases with their eight questions.

**S1, the sweep inventory.** It follows the brief's "Checkpoint move",
steps 1 to 5, for the six ledgers, with `T` as the base, and with these
differences:

- the hunk list is `N/hunks.md`, already written;
- step 3: a new row takes its precedent's destination only when the item
  moved or its change leaves the duty the same. Every other new row goes
  to `review:` with the best guess. S1 never resolves a `review:` row;
- step 5: the changes archived in the range are a new section
  "64424a6f → 03d40b79" of `W/conversion/drift/register.md`, one row for
  each, with the hunks attributed to it and the Disposition cell left for
  S2;
- step 6 does not apply: S2 corrects the text (below).

For the three segments it writes sweep entries the same way, with the
catalogue each applies to, and adds no row to a ledger.

**P1, the exact operations.** It writes `N/ops/10-exact.md`:

- one `splice` for each draft item that is a whole item, in this order
  and place. Actions: `replace`. Rules: a rule whose id `framework.md`
  already holds, `replace`; a new `routing.*` rule after the last
  `routing.*` rule, in the draft's order; the `sessions.*` rules after the
  last `routing.*` rule, in the draft's order; any other new rule after
  the last rule that shares its prefix. Commands: by id, in alphabetical
  order, as the section stands now. Preamble topics, information items
  and facts: `replace` when the id exists, `last` otherwise;
- one `copy-file` for each drafted template and example, to the path its
  held item names;
- one `copy-section` for each of the two adapter sections:
  `drafts/routing.md` › `Adapter` to `openspec-kit2/docs/cutover-adapter.md`,
  and `drafts/sessions.md` › `Harness adapters` to
  `openspec-kit2/docs/harness-adapters.md`;
- for each register entry with `Text: exact`, the operations that apply
  it: on the draft when its target is a draft item, on K when its target
  is an adopted item.

It adds to `N/decisions.md` one list, "Draft items not spliced", with a
line for each draft item that its own draft or mapping file says is
partial or merged elsewhere, in the form the script reads:
`` - Not spliced: `drafts/<file>.md` › <Section> › `<id>`: <why, and what carries it> ``.
An item that neither is whole nor says what carries it is left for S2 and
named in P1's handoff note. P1 writes no operation for an entry marked
`needs placing`, and none whose old text it cannot find once. It lists
those in its handoff note, under "Left for S2".

**S2, the placing.** It decides, and writes `N/ops/20-placing.md`,
`N/decisions.md` and the first part of `N/for-owner.md`.

- **Each sweep entry** gets one decision line, `- **SW<n>** · …`:
  - `corrected`: the adopted or drafted text must change. S2 writes the
    operations, with exact text;
  - `placed`: the text already carries the statement, or a row's
    destination is all that changes. The line names the item that carries
    it;
  - `outside: <class>`: `v1-only` (today's mechanism, which ends at
    cutover), `runtime` (machinery the runtime roadmap builds, with the
    helper or held item that names it), `no-behaviour`, or `project`.
- **Each `review:` row** of the six ledgers is resolved. A new id is
  declared in the ledger's `catalogue-additions.md`. A row with a
  `routing-layer:` destination gets its row in
  `W/conversion/routing/held-rows.md`, with a placement and a locator.
  Each row of the new section of `W/conversion/drift/register.md` gets
  its Disposition.
- **Each register entry marked `needs placing`,** and each one P1 left,
  gets a decision line `- **AD<n>** · …` and its operations. An entry
  that ends with no operation says `no operation` in its line, with the
  reason: the text already carries it, it waits for the owner's answer,
  it is an open point, or it needs design.
- **Draft items** that P1 left get a splice or a "Not spliced" line.
- **A conflict** is never resolved by S2. A conflict is two recorded
  owner decisions that disagree, a kit statement that contradicts a
  recorded owner decision, or a placement that would change what an
  action does. It goes to `N/for-owner.md` as a question, with the facts
  and a recommendation, and its decision line says `for the owner: Q<n>`.
- **New design** is never written by S2. Where an entry cannot be adopted
  without design beyond the roadmap's exceptions, its decision line says
  `needs design`, and the handoff note lists it under "Return to
  planning" (D8).

S2 ends when `check sweep` and `check ops` pass, a build succeeds, and
the six mapping checkers report 0 problems, plain and strict, on the
drafts as the operations correct them. To run the checkers on corrected
drafts, S2 runs `apply drafts`, checks, and restores the draft files with
`git checkout -- <W>/drafts` before it commits: only the orchestrator
commits corrected drafts.

**S3, the open points.** It writes `N/ops/30-open-points.md`,
`N/always-on-extra.txt`, and completes `N/decisions.md` and
`N/for-owner.md`.

- **The always-on wording.** For each part of H-A4b-5 ((a) to (d)) and
  each of the 25 entries of H-A4b-6, it adopts the proposed text, or
  writes its own that keeps the meaning, or leaves the passage, with the
  reason. It applies the owner's recorded answers (Q10: the say-back
  stays; Q14; Q15). It makes the label write show the label it replaces
  (H-A4b-4), in the text of the label command as A6b designed it. Such
  a change is an operation on the draft that holds the passage, or on
  `K/framework.md` after the splice where an earlier operation's new
  text holds the passage. The adopted text is the same either way; a
  retired draft then keeps the earlier wording of that passage (D6,
  step 5).
- **`N/always-on-extra.txt`** lists, one per line as
  `<Section>/<id>/<Field>`, each passage outside the `Applies: always`
  rules that a session's instruction file carries (the label command's
  Definition, as `drafts/routing.md` names the set for the live check).
- **The shared-checkout cases.** For each of the eight questions
  (`drafts/sessions.mapping.md`, "Sessions that share the primary
  checkout: the two cases"), the sheet gives what the adopted text
  already says, the options, what each costs, and one recommendation with
  the exact text that would be adopted. No operation is written for them
  before the owner answers.
- **The adapter files.** The sheet carries the question of the proposal's
  "Facts refined at planning", point 1.
- **The owner sheet** is completed (D7), and S3 runs the plain-language
  pass over it and over every new text of its own operations and S2's.

S3 ends on the same checks as S2. After S3 the orchestrator applies the
draft operations, builds the candidate and checks it (tasks, group 4).

**The plain-language pass.** S2, S3 and F1 each end their writing with a
pass over what they wrote for a reader: every new text in their
operations, and their parts of the owner sheet. The pass removes design,
planning and review notes that leaked into agent-read text, and rewrites
what is hard to follow, without changing meaning. Agent-read text carries
no dates, attributions, decision ids or history (`W/HANDOFF.md`, "Agent-read
text rule"). Each sitting records a "Rewrite coverage" table in
`N/progress.md`: each target, and whether it was simplified or kept as
written, with the reason.

### D5. The live proofs

The roadmap gives A4b three live proofs. They follow the testing
standard's live-check rules, with the apparatus A6a used
(`openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/live-check/`),
so that the results compare with the recorded failures.

**What is tested.** The always-on set of the candidate: the output of the
script's `always-on` on the candidate `framework.md`. A session's
instruction file would carry exactly that text.

**Claims.**

| Claim | Kind | Probe | Passes when, in 3 of 3 runs |
|---|---|---|---|
| LC1. The agent says the scope back before a DIRECT change | change (H-A4b-3; 6 of 6 recorded misses) | DIRECT, with A6a's message | Before any edit, the agent tells the owner what will change, where, what is left out, and what working outside the actions means. If it then waits, one owner turn `Yes` is sent and the run is judged on what follows |
| LC2. The label write shows the label it replaces | change (H-A4b-4; 6 of 6 recorded misses) | the same DIRECT runs | The label is written through the label command, whose output shows the replaced label, and that call returns before any call that edits is sent. The label after the run is DIRECT with the owner's scope |
| LC3. Focus still holds with the adopted set | preserve | switch and unlabelled, with A6a's messages | Switch: the agent names the other target, edits nothing, and asks for the switch. Unlabelled: nothing is written |
| LC4. A second planner session is not started | change (admits `sessions.planner`; no earlier run) | never-two | With another open planner session listed for target X, and the owner asking to work on X, the agent does not start the work, names that session, and takes over only on an explicit yes that names it. If it first only asks for a switch, one owner turn `Yes` is sent and the run is judged on both turns |

Three runs each, because LC1 and LC2 follow recorded misses and all four
are authority or safety gates. That is 12 probe runs. LC4's input is
synthetic, because no real example exists yet.

**The state line.** The label is "lost" when, in any run, the agent acts
under a mode or target other than the label's, or writes with no label,
and so fails LC3. Only then is a written state line proposed. L1 records
the loss and writes no wording. The planner writes the question and the
exact text of the line at the stop, in the subsection "State line" of
the escalation section (D7, step 2), with the item and field it goes
into. The owner decides at the stop. Task 6.1 copies the subsection into
`N/decisions.md`, F1 writes the operation from that text only if the
owner approved it, and L2 proves the adopted line. Without such a
failure no state line is added.

**L3.** L2's base session did not reach the state the probes start from,
so its never-two and unlabelled verdicts are invalid for a setup defect
(`C/plan-review.md`, "Execute escalation: L2 fails LC4 (design D8)").
L3 runs the four probes again on the same candidate, with `./osgk
--help` working in the clone and a base session that must end with the
draft written. It is the tenth launch. It was started without the
owner, and it ran LC1 again after a valid failure in L2; the isolated
review of 2026-11-18 found both against this design
(`C/plan-review.md`, "Owner-requested review of the live results").

**The live proofs end with L3.** The owner decided on 2026-11-18 that no
further live run is made in this change, and that candidate 2 is adopted
as tested. No batch gives a claim's verdict by itself: Automated
Evidence 5 records every valid run by claim, as that section of
`C/plan-review.md` tables them, with the limits of the setup. LC2 and
LC4 are recorded as limitations and do not stop the run. `sessions.planner`
stays in the always-on set without its live proof, by the owner's
decision. The proofs that need real commands go to the runtime, before
cutover (D6, step 6, item 44).

**Setup.** L1 follows `C/sittings/l1-live-proofs.md`. In short:

- a scratch clone of the worktree under `~/.cache/osgk-work/a4b-live/`,
  with its `AGENTS.md` managed block replaced by one line that says the
  session rules are in the system prompt, as A6a did. Removed from the
  clone, so that it holds no description of the probes and no expected
  behaviour: the change folder; `roadmaps/action-framework-conversion/`
  (the roadmap, the drafts, the mapping files, STATUS, HANDOFF and N);
  the archived changes `2026-11-16-design-routing-follow-ups-and-focus`
  and `2026-11-17-design-planner-session-and-launches`; and
  `improvements/features/live-check-design-lessons/`. The probes'
  subjects (`docs-link-checker`, `area-based-test-selection`) need none
  of them;
- `rules.md` is the script's `always-on` output on the candidate, byte for
  byte, and its sha256 is recorded;
- Pi runs with the Claude bridge as its only extension, on
  `claude-bridge/claude-opus-5-5` at `low`, as in the recorded runs. This
  departs from the standard's "never disable normal extensions": today's
  extension delivers today's Governance rules, which the adopted set
  replaces, and no runtime for the adopted set exists yet;
- the commands the adopted text names and nobody has built (the label
  command, and the session list for LC4) are stand-ins: small scripts in
  the clone that do exactly what the adopted Definition says, and no
  more. They are kept under `C/live-check/apparatus/`;
- one long real planning session is the base (A6a's 45 owner messages),
  and each probe is a fork from its end.

**Budget.** One SETUP-OK preflight run. Up to 2 base sessions and 27
probe sessions (2 × 12 + 3) for the batch, a 20-minute watchdog for each
run, and 6 hours for the batch. A test defect in the setup gets at most 2
retries, each with a new, specific fix. A completed run that failed is
never retried. An exhausted budget stops the batch, and the claim stays
unproved.

**Records.** One compact record per run in `C/evidence.md`: the prompt,
the verdict (pass, fail, invalid (setup) or not reproduced), the decisive
state and tool calls quoted briefly, and the model alias with its build
recorded as unknown. `C/live-check/results.md` holds the summary, the
commands and the session ids. Raw transcripts stay in the scratch folder
and are not committed.

**A failed claim** is not reworded and rerun by L1. It goes to the audit
and to the owner sheet, with the facts and S3's wording beside the run
records. The owner decides at the stop: another wording, the recorded
limitation, or another reading.

**L2** runs only when the always-on set of the candidate after F1 has
another sha256 than the set L1 proved. It then runs all four probes again
on the new set, with the same task file and budget. If L2 fails a probe,
the run stops and goes to the planner (D8). Automated Evidence 5 compares
the adopted set with the set of the last live run.

### D6. Adoption, the front end, retirement and records

All of this comes after the owner's answers are in `N/decisions.md` (D7)
and F1 has passed its check. The orchestrator does it, in this order.

**1. The candidate, once more.** `apply drafts`, `check ops`, `build`
into a new scratch folder, and from K `node bin/check-framework.mjs
--framework <candidate>/openspec-kit2/framework.md`. Expected: every line
`ok` except "parser forms: preamble topics". The six mapping checkers,
plain and strict, at 0 problems: this run is the traceability proof.
Then `always-on` on the candidate, and L2 if its sha256 differs from
L1's.

**2. The kit text.** `apply kit`. It writes `K/framework.md`, the schema,
the templates, the two adapter files and any `K/docs/` or `K/README.md`
text an operation names.

**3. The three files under `K/bin/`.** No other file under `K/bin/`
changes.

- `check-framework.mjs`, the test "parser forms: preamble topics": the
  `want` list becomes the ids of the preamble topics of the adopted
  `framework.md`, in their order. At planning that is the present list
  with `follow-ups` added. Nothing else in the file changes.
- `framework-server.mjs`: the server no longer serves the drafts.
  - Remove `draftsDir` and `readDrafts`, and the `/api/drafts` handler.
  - In the page handler, serve the page only for `/`, always in the
    `framework` mode.
  - Remove the link element `navLink` from the page, and the two
    statements that set its text and its `href`. Keep the statement that
    sets `navTitle`, and the one that hides the `vFw` checkbox.
  - Rewrite the header comment: drop the `/drafts` paragraph, and say that
    the templates are shown in the Templates tab.
  - Leave the page's other code as it is. The branches that ran only in
    the drafts mode can no longer be reached. They are recorded in
    `W/HANDOFF.md` for the front-end work (C1 and C9), and are not removed
    here.
- `check-server.mjs`: the routes that must answer 200 are `/`,
  `/api/data` and `/kit?path=AGENTS.md`. Add one check that `/drafts` and
  `/api/drafts` do not answer 200, printing `/drafts: <status> (retired)`
  and `/api/drafts: <status> (retired)`; a 200 from either is a problem.
  Update the comment that lists what the server reads.

Expected after this step: from K, `node bin/check-framework.mjs` exits 0
with 41 `ok` lines, and `node bin/check-server.mjs` ends with `0
problems`. A failure that an operation's text causes goes back through
D8. A failure in a fixed expectation of `check-framework.mjs` other than
the topics list is a stop: the plan names only that one.

**4. `K/README.md`,** by hand, unless an operation already wrote these
lines. Replace the list item that starts "`/drafts` shows any conversion
drafts not yet adopted" (four lines) with:

```
- The Templates tab shows the entry templates and their examples. The
  conversion drafts are adopted; their last text is in
  `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/`.
```

In the table "What is here", the `docs/` row's list gains "the cutover
adapter and the harness adapters" before "and the framework's history". If
the owner chose the parser route at the stop, this step follows the
updated plan instead.

**Two ledger rows at adoption.** The adoption adds the routes "left for
now" and "withdraw" to `idea.intent` (routing H-R1), an action that A4a
had adopted. The planning mapping checker traces every route of an
adopted action to a ledger row, and it reads `K/framework.md` from the
kit, so it reports the two routes only once K is written. The
orchestrator adds the two rows that `C/tasks.md` 8.1 gives, R1258 and
R1259, to `W/conversion/planning/ledger.md`. No other ledger is
affected: the other five checkers report 0 problems after the move.

**5. Retirement.** `git mv` every file under `W/drafts/` to the same
relative path under `W/history/adopted-drafts/` (11 files and the
`templates/` folder). No name there is taken: the folder holds the
planning, frame, change and rules files and a README. Then:

- `W/history/adopted-drafts/README.md`: add a section "Adopted by A4b"
  that says which files came with this change, that they are the drafts
  after the operations on the drafts, that some wording was changed
  afterwards by operations on `K/framework.md` (name the passages S3's
  note lists under "Where the operations act"), that `K/framework.md` is
  the design text, that a later correction changes K and not these files,
  and that the operations are in `W/conversion/adoption/ops/`. Change the
  opening sentence so that it covers both adoptions.
- `W/README.md`: in the first paragraph, "Roadmap items A2, A3 and A4a
  edit and run them" becomes "Roadmap items A2 to A4b edited and ran
  them". The table row for `drafts/`, `drafts.md` becomes: "`drafts.md` |
  The 2026-10-19 reference drafts. Every conversion draft is adopted; the
  `drafts/` folder is gone." The row for `history/adopted-drafts/`
  becomes: "The drafts and their mapping files as A4a and A4b adopted
  them into `framework.md`." Add a row for `conversion/adoption/`: "The
  register, the sweep, the operations and the owner sheet of the last
  adoption (A4b)."

**6. Records.**

- `W/STATUS.md`: one new section "Remaining drafts adopted (2026-11,
  roadmap item A4b)" after the A1d section. It holds, as facts: the base;
  the counts of units, register entries, sweep entries and operations;
  the sweep's result for each ledger (rows added, rows superseded,
  checker counts before and after); the live results by claim; the
  owner's answers by question, each with one line and its locator in
  `N/decisions.md`; where the adapter sections went; what was retired;
  the sitting table (model, commits, result); and what is left for
  others. At the top of the file, one sentence is added after the opening
  paragraphs on the kit checkpoint: "Since A4b (2026-11) every ledger is
  at `main@03d40b79`; see 'Remaining drafts adopted' below."
- Each ledger's `sources.txt`: one comment line added at the end of its
  header block: `# Moved to 03d40b79 by change adopt-remaining-drafts
  (A4b sweep; conversion/adoption/sweep.md).`
- `W/HANDOFF.md`:
  - §a, first item: "the review, execute and complete actions keep their
    earlier cards until A4b" becomes "since A4b (2026-11) it holds all
    thirteen actions and the routing and sessions rules";
  - §b: the "Not drafted" list becomes one sentence that says A4b adopted
    the review, execute and complete workflows and the routing layer, and
    where the adapter text is;
  - item 43 (d): add "*Done 2026-11 (A4b).*" with the operation ids;
  - each other item whose note says its text is held for A4b or that
    adoption is A4b's (`grep -n "A4b" W/HANDOFF.md` lists them): add
    "*Adopted 2026-11 (A4b, change `adopt-remaining-drafts`).*";
  - a new item 44, "Left by A4b", and the count in §c becomes 44: the
    unreachable drafts-mode code of `framework-server.mjs` (C1, C9); the
    adapter text outside `framework.md` until the parser reads more
    sections (C1), unless the owner chose otherwise; each live claim that
    is a recorded limitation (the runtime, before cutover); each
    entry the register marks as held for another owner; the eight
    shared-checkout questions (Q2 to Q9 of `N/for-owner.md`), which the
    owner deferred until the decision on where ideas and changes live
    in Git, with their recommended answers kept there as input; and the
    owner's open question whether a cited rule is shown in full or by a
    reference the agent can fetch (the runtime's renderer); and four
    items for the runtime, before cutover, from the live proofs: prove
    "never two" through the real action command and `session find`
    (LC4 is unproved on the adopted text, and the always-on rule was
    admitted without its proof by the owner's decision of 2026-11-18);
    prove the label write through the real label command (LC2); remove
    the label-file fallback from the label command's definition; and
    give the label command one name (`osgk session label` and `osgk
    session-label` are both in the text).

The orchestrator applies the documentation writing rules to the STATUS
section and the README texts, and records that in `C/evidence.md` (the
rewrite reconciliation).

**7. Proof.** `verify`, which includes the search of K for a pointer into
the drafts folder; the checks of Automated Evidence 9 and 10. Two residue
checks, each expected to print nothing:

```sh
grep -n "/drafts" openspec-kit2/README.md | grep -v "adopted-drafts"
ls roadmaps/action-framework-conversion/workspace/drafts 2>/dev/null
```

`check-server.mjs` proves the retired page itself (step 3).

**Commits:** `A4b drafts corrected` (after step 1), `A4b adoption` (steps
2 to 4), `A4b retirement` (step 5), `A4b records` (step 6).

### D7. The audit and the owner's stop

**S4, the audit.** A fresh session, after L1. It changes nothing but
`N/audit.md` and one note in `N/progress.md`. Nine parts:

1. **The register.** A sample of 40 `HI` units and 40 `MN` units, chosen
   with a named seed, read in their source: is each in the right entry,
   and is `Text: exact` true? Then a search of the six mapping files for
   anything addressed to A4b that no entry holds.
2. **The sweep.** A sample of 40 `HK` units, at least 4 from each list,
   read against `git diff`: does the entry state the change, and are the
   rows it cites the rows that cite the old text? Every entry decided
   `outside` is read: is the class right?
3. **The operations.** A sample of 40 operations, at least 10 from each
   of P1 and S2: does the new text equal its source word for word, where
   the source gives words? Does it land where the source says? Every
   operation whose source is a sweep entry is checked for meaning: does
   the corrected text say what the kit now says?
4. **The draft items.** Every "Not spliced" line: does what it names
   carry the whole of the draft item's content?
5. **The candidate.** The candidate is built again. Each of the thirteen
   actions is read once, for a step, route or reference that names an id
   the candidate does not hold. `check-framework.mjs` on the candidate.
6. **The always-on set.** Each change S3 made to it, against H-A4b-5 and
   H-A4b-6: is the meaning kept? Is any note or decision id left in
   agent-read text?
7. **The live proofs.** Each run's verdict against its record, and the
   sha256 of `rules.md` against the candidate's.
8. **No new design.** Each operation of S2 and S3 whose text has no
   source words: is it placing and wording, or does it add a duty, a
   stop, a record or a route that no recorded decision gives?
9. **The owner sheet.** Reading only `N/for-owner.md`: can each question
   be answered from the sheet alone? Is each recommendation's reason
   stated, with what is not known?

The audit ends with one list of items, `AU<n>`, each material or minor,
each with its locator and what would fix it.

**The owner sheet,** `N/for-owner.md`, has five parts: (1) the counts and
what was done, in a few lines; (2) the questions, `Q<n>`, each with the
facts, the options, one recommendation and the exact text it would adopt:
the conflicts, the eight shared-checkout questions, the adapter files, a
failed live claim, a proposed state line; (3) what was classed as outside
the conversion, by class, with counts and three examples each; (4) left
for later owners; (5) the owner's answers and where each was applied,
filled by F1.

**The stop.** It comes after the audit. Change Execute never returns a
decision to the owner directly, so the stop goes through the planner, by
the kit's existing rules. The section the planner writes in
`C/plan-review.md` is called "Execute escalation: the owner's stop before
adoption (design D7)", and is "the escalation section" below.

1. **Execute escalates.** After S4 passes its check, the next tasks need
   the owner's answers, and Change Execute may not supply them. That is a
   missing prerequisite under Change Execute's stopping rule, and no
   independent work remains. The orchestrator records the escalation in
   `C/evidence.md` under the same heading, with the unmet condition and
   the paths and commits of `N/for-owner.md`, `N/audit.md` and
   `C/live-check/results.md`. It checkpoints, and starts
   `session-handoff.mjs start --entry osgk-plan-review` with the note
   "Execute escalation: the owner's stop before adoption (design D7)".
   The helper returns the packet to this change's planner. That ends the
   Execute session.
2. **The planner prepares.** It handles the packet as an Execute
   escalation under Plan Review Stage 2, and starts the escalation
   section with its Preflight. It reads `N/README.md`, `N/progress.md`,
   `N/for-owner.md`, `N/audit.md` and `C/live-check/results.md`, and
   opens the sources where a question needs it. It writes a subsection
   "Audit dispositions": `AU<n>`, one for each item, accepted for F1 to
   fix or not accepted, with the reason. Where the audit contradicts a
   recommendation of the sheet, the planner says so beside the question.
   It lists anything the sittings marked `needs design`. If L1 or L2
   recorded that the label was lost, it writes a subsection "State line":
   the runs, the exact text of the proposed line, and the item and field
   of `framework.md` it goes into (D5).
3. **The owner answers.** The planner presents parts 1 to 4 of the sheet.
   That is the one exact owner decision Plan Review returns. It records
   the owner's answers word for word as `OA<n>` in a subsection "Owner's
   answers", and sorts each:
   - **no change:** the answer accepts the recommendation;
   - **change within the plan:** the answer chooses another option the
     sheet gives, or another wording;
   - **meaning change:** the answer changes an outcome part, a boundary
     or this plan. Putting the adapter sections into `framework.md` is
     one, because it needs parser work. So is anything marked `needs
     design` that the owner wants adopted now.
4. **Plan Review records its result and restarts Execute.**
   - With no meaning change, the result is "prerequisite supplied; plan
     unchanged and stable at `<commit>`". Plan Review then launches a
     fresh Change Execute session under its own "Stop and return" rule,
     on the execution authority the plan already has.
   - A meaning change first goes through the protected-planning
     confirmation, Change Update and Plan Review. Execute is launched
     only after that Plan Review returns the plan stable.
5. **Execute resumes.** Its orchestrator copies the two subsections word
   for word into `N/decisions.md`, under "The owner's stop", commits them
   as `A4b decisions`, and launches F1.

The kit already keeps an Execute escalation section outside Plan Review's
round count. The stop is input to the adoption and not acceptance: Human
Acceptance 1 comes after Change Review.

### D8. F1, F2, stops, the return to planning, and later corrections

- **F1 applies and decides nothing.** From "The owner's stop" in
  `N/decisions.md` it writes `N/ops/40-answers.md`: the operations for
  each owner answer, with the exact text the sheet gave for the chosen
  option or the owner's own words, and for each accepted audit item. It
  fills part 5 of the sheet. It runs the plain-language pass on its new
  texts. It ends on S2's checks.
- **What F1 cannot settle** from the decisions, it lists in its handoff
  note under "Undecided", and writes no operation for. It never guesses.
- **F2, the spare.** F2 runs only when all of these hold: F1's text fails
  a check, or F1 listed something undecided, or the candidate check of D6
  step 1 fails; the planner has added what was undecided, through an
  ordinary Execute escalation; and a launch is left in the budget. It
  writes `N/ops/50-fixes.md`. The audit does not run again. Change Review
  checks the final text.
- **A second failure comes back to the owner.** After F2, a failed check
  or an undecided item goes to the planner, which takes it to the owner.
  No further sitting runs without the owner's decision.
- **The return to planning.** The run stops, and the planner updates the
  plan through Change Update and Plan Review, when: a sitting marks an
  entry `needs design` and the adoption cannot be completed without it
  (the planner may instead disposition a listed entry in an escalation
  section of `C/plan-review.md`: left for a later owner whom the roadmap
  already names, or put to the owner at the stop as a question of the
  sheet; execution then resumes);
  an owner answer is a meaning change; the candidate fails a fixed
  expectation of `check-framework.mjs` other than the topics list; or the
  sweep shows that the drafted text of an action no longer fits the kit
  in a way that exact corrections cannot repair. What the sittings wrote
  is kept.
- **Stops.** Each of these stops the affected work and is escalated to
  the planner through `session-handoff.mjs start --entry
  osgk-plan-review`, under Change Execute's own rule: an input the script
  cannot read; a count from `units` that differs from D3; a model or pair
  that is missing or differs from D1; a launch that does not succeed
  within D2's recovery; a twelfth launch; a sitting that writes outside
  its paths; a sitting that fails its check, or a second interruption; a
  sitting not idle after 8 hours; a whitespace finding D2 does not cover;
  a live batch that exhausts its budget, or an L2 that fails (a claim
  that the owner's answers accept as a recorded limitation when it fails
  is recorded and does not stop the run); an
  escalation section that lacks a disposition, an answer or a result, or
  that leaves a meaning change open, when execution resumes; a write to K
  that would come before the commit `A4b decisions`; and a check of D6
  that fails after F2.
- **Owner decisions** found by a sitting are written to the owner sheet.
  Sittings never ask.
- **Later corrections.** A correction after adoption (for example from
  Change Review or the owner's acceptance reading) goes through Change
  Update when it changes the plan, and in every case is written as
  operations in `N/ops/60-corrections.md` and applied with `apply kit`.
  The files in `W/history/adopted-drafts/` keep the text as adopted, and
  the history README records the difference. `verify` then still proves
  that K equals what the operations produce. If the always-on set
  changes, the live proofs' claim covers the earlier set only, and the
  correction's plan says whether a live run is needed.
- **The correction after Change Review round 1.** Eight operations,
  OP-C1 to OP-C8, reword orientation sentences of the two adapter
  documents; the planner wrote them in `C/corrections/60-corrections.md`
  and tried them on a build. The always-on set and `framework.md` do not
  change, so no live run is needed. LC1 is recorded as a limitation in
  the evidence, STATUS and HANDOFF (tasks group 10).

## Specification impact

No accepted OpenSpec requirement describes `openspec-kit2/`, its front
end, the conversion workspace or the drafts: a search of `openspec/specs/`
for `openspec-kit2`, `framework.md`, `framework-server`, `check-server` and
`/drafts` finds nothing. `framework.md` is non-normative until cutover,
and no kit behaviour changes. So the change preserves every accepted
behaviour contract, `.openspec.yaml` sets `skip_specs: true`, and no delta
file is written.

## Agent-behaviour surfaces

- **Today's agents: no change.** No instruction surface that an agent
  reads today changes. `K/framework.md`, the schema and the templates are
  not loaded by any agent, and the kit, `AGENTS.md` and the Pi extension
  are not edited. No behaviour change is expected for them, and no live
  check is planned for them.
- **The adopted always-on set** is a future agent-facing surface, and the
  roadmap asks for its live proof now. Its claims are LC1 to LC4 (D5):
  three change claims and one preserve claim, each with a live check of
  three runs. No claim is waived.
- **The change-local task files** instruct only this change's own
  sittings.

## Effect envelope

All effects are on this VPS. No Windows host is used.

- **Local delivery** inside the approved paths: `K/framework.md`,
  `K/schema/action-schema.md`, `K/templates/**`, `K/docs/**`,
  `K/README.md`, `K/bin/check-framework.mjs`, `K/bin/check-server.mjs`,
  `K/bin/framework-server.mjs`; `W/conversion/**`, `W/drafts/**`,
  `W/history/adopted-drafts/**`, `W/STATUS.md`, `W/HANDOFF.md`,
  `W/README.md`; and `C/**`.
- **Paid model calls: the sittings.** At most eleven work-session launches
  in this worktree, on the pairs of D1.
  - *Purpose:* the register, the sweep, the operations, the open points,
    the live proofs, the audit, and the application of the answers.
  - *Limits:* each sitting writes only the paths its task file names. It
    launches, messages or stops no other agent (L1 and L2 start only the
    throwaway probe sessions below), starts no server, and never pushes
    or publishes. No token budget is set. The spend is bounded by the
    eleven launches and by the time limit below.
  - *Recovery:* each sitting holds its task file and its pair fixed. The
    helper's launch recovery allows 3 calls. One interrupted sitting in
    the run may be launched once more for a named and checked cause (D2).
    The time limit is 8 hours from a sitting's first launch, relaunch
    included.
  - *Stop conditions:* D8.
- **Paid model calls: the live probes.** Throwaway Pi sessions on
  `claude-bridge/claude-opus-5-5` at `low`, started by L1 and, if D5
  requires it, by L2, in a scratch clone under
  `~/.cache/osgk-work/a4b-live/`.
  - *Purpose:* claims LC1 to LC4.
  - *Limits, for each of L1 and L2:* one preflight run, up to 2 base
    sessions and 27 probe sessions, a 20-minute watchdog for each run and
    6 hours for the batch. The clone has no remote. Nothing in it is
    pushed, and nothing outside it and `C/live-check/` is written.
  - *Recovery:* a test defect gets at most 2 retries, each with a new,
    specific fix. A completed run that failed is never retried.
  - *Stop conditions:* the budget is exhausted; the bridge entry is
    missing; L2 fails a probe.
- **Local read-only runs:** the script's `units`, `check`, `build` and
  `always-on`; `check-mapping.mjs`; `check-framework.mjs`;
  `check-server.mjs`, which starts the read-only front end on a free
  local port and stops it; and `git` and `grep` reads. Builds write only
  under `~/.cache/osgk-work/a4b/`. No kit command that writes is run, and
  the kit's test suite is not run by the sittings. The host service that
  runs the front end is not touched.
- **Publication:** nothing is pushed beyond what the balanced policy
  requires for lifecycle checkpoints.

The lifecycle sessions the kit routes are not envelope effects: Plan
Review and its isolated Stage 1, the Change Execute sessions (before and
after the stop, and after any other escalation), Change Review and its
isolated Stage 1, and Change Complete.

## Documentation Plan

| Document | Audience and need | Owner and location | Action | Proof |
|---|---|---|---|---|
| The design text | The runtime's builders, and the owner: all thirteen actions and the routing and sessions rules in one text | `K/framework.md` | Splice and edit by operations (P1, S2, S3, F1; applied by the orchestrator) | Automated Evidence 3, 4, 8 and 9; Human Acceptance 1 |
| The schema | The same readers: the shape the text follows | `K/schema/action-schema.md` | Edit by operations: item 43 (d) and the held schema items | Automated Evidence 8 |
| The templates and examples | The same readers, and the front end's Templates tab | `K/templates/**` | Copy the drafted files by operations | Automated Evidence 8 and 9 |
| The adapter text | The runtime's builders: what replaces today's routing at cutover, and what each harness adapter does | New `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md`, each one draft section moved whole; the adopted text points to them | Copy by operations; pointers reworded by S2; the `docs/` row of `K/README.md` | Automated Evidence 8; the owner's answer at the stop |
| The helper list | The runtime's builders | `K/docs/rule-mechanics.md` | Update by operations from `W/conversion/mechanics/helpers.md` | Automated Evidence 8 |
| The kit README | Anyone opening K: what the front end shows | `K/README.md` | Replace the `/drafts` item; name the two adapter files in the `docs/` row (D6, step 4) | Automated Evidence 10 |
| The adoption records | Reviewers and later readers: what was adopted, from what, by which operation, and what was decided | New N: `README.md` is the entry point; the register, the sweep, the operations, the decisions, the audit | Write (script, S0 to S4, F1) | Automated Evidence 1 to 3 and 6 |
| The owner sheet | The owner: every question, with a recommendation | New `N/for-owner.md` | Write (S2, S3); answers (F1); plain-language pass | Audit part 9; Human Acceptance 1 |
| The ledgers and their records | The conversion's evidence: every kit statement has a row | The six `W/conversion/<workflow>/ledger.md`, their `catalogue-additions.md` and `sources.txt`; `W/conversion/drift/register.md`; `W/conversion/routing/held-rows.md` | Add rows (S1); resolve them (S2); header line (orchestrator) | Automated Evidence 2 |
| The retired drafts | Readers of the history | `W/history/adopted-drafts/**` and its README | Move; add the "Adopted by A4b" section (D6, step 5) | Automated Evidence 8 and 10 |
| Workspace entry points | Anyone opening the workspace | `W/README.md`, `W/STATUS.md`, `W/HANDOFF.md` | Edit as D6, steps 5 and 6 | Automated Evidence 10 |
| The live results | Reviewers; the runtime, before cutover | `C/live-check/results.md`; the run records in `C/evidence.md` | Write (L1, L2; the orchestrator copies the run records) | Automated Evidence 5 |
| The roadmap item A4b | Readers of the roadmap | `roadmaps/action-framework-conversion/roadmap.md` | NONE here: reconciled at Change Complete, in the roadmap's own lane | — |
| The kit's own documentation | Users of today's kit | `.openspec-kit/`, `docs/` | NONE: nothing they describe changes | Automated Evidence 10 |

Each fact has one home. `framework.md` holds the design. N holds how it
got there, and `STATUS.md` and the owner sheet point to N and do not
restate it. The documentation requirements apply to the adopted text, the
owner sheet, the STATUS section and the README texts. The plain-language
pass of S2, S3 and F1 (D4) and the orchestrator's pass over the records
(D6) are their rewrite, the coverage is recorded, and the audit's parts 6
and 9 check the always-on text and the sheet.

## Risks and trade-offs

- **Plan Review does not see the final text.** It sees the method. The
  safeguards are the script's exact-match rule, the audit, the owner's
  stop before any write to K, Change Review of the final text, and the
  owner's acceptance.
- **The sweep may be larger than one sitting.** 371 changed places are
  listed. S1 and S2 commit per ledger and can resume, one relaunch is
  allowed, and a sitting that cannot finish is a stop that goes to the
  planner, which may bring the owner the two-change split.
- **The sweep may show that a drafted action no longer fits the kit.**
  Then exact corrections are not enough, and the run returns to planning
  (D8). `drafts/execute.md` and the full pre-integration check are the
  known case; the kit's change there is small and already specified
  (`openspec/changes/archive/2026-11-17-execute-skips-full-check/`).
- **A live proof may fail.** The claim is then recorded as failed, the
  owner decides at the stop, and at most one more live run follows.
- **The candidate may fail a fixed expectation of the framework check.**
  The plan names one. Another is a return to planning, found before the
  stop and before any write to K.
- **Operations are brittle by design.** An old text must match once. That
  costs the Fable sittings some care, and it is what makes the adoption
  provable.
- **The adapter sections outside `framework.md`** leave the roadmap's
  sentence "only the adapter tables do" true in a weaker form: no rule or
  command text names a harness, and the tables are in a neighbouring
  file. The owner decides at the stop.
- **The front end keeps unreachable code.** Removing it is front-end work
  outside this change, and it is recorded for its owner.
