# Evidence: weight-design-catalogue

Short names as in `design.md`. Independent review and Human Acceptance are
pending; nothing here records an owner answer.

## 1. Start state and an early projection

### 1.1 Start state

- **Branch / HEAD:** `change/weight-design-catalogue` at
  `f5b76c4a473719c592c44b797df3e2b687a35267` (the reviewed plan). K had no
  uncommitted change.
- **Preflight:** `node .openspec-kit/bin/openspec-preflight.mjs --change
  weight-design-catalogue` passed (`placed-here`, clean).
- **Checker:** `node bin/check-framework.mjs` printed 41 `ok` lines and no
  failure; `node bin/check-server.mjs` printed `0 problems`. Output:
  [`evidence/start-checker.txt`](evidence/start-checker.txt).
- **Card sizes:** `node openspec/changes/weight-design-catalogue/evidence/planning-card-sizes.mjs openspec-kit2`
  output is [`evidence/start-card-sizes.txt`](evidence/start-card-sizes.txt).
  Every card's bytes, rules-in-full bytes and remainder equal the table in
  design, "Planning measurements". Topics 6 / 23,320 bytes; always-on rules
  11 / 24,136 bytes; `always=11 pasted=28 linked=18` of 58 rules; reference
  small change 1,247,017 / 987,215 / 667,712. Result: matches.

### 1.2 Projection script

- **Apparatus:** [`evidence/project-cards.mjs`](evidence/project-cards.mjs).
  It reads K and writes nothing. It post-processes C1's `renderCard` output
  into four card forms (today, full, repeat and interim) as design D7
  defines them. It also prints the static rule text (headings plus
  Statements) and the reference small change's designed, full and interim
  totals. `--applies id=value,...` and `--all-linked-pasted` change
  `Applies` in memory only. A one-line form is `- **title** (`id`): Intent`,
  plus the delivering command for a `linked` rule. The repeat card adds one
  heading and one sentence for D3.
- **Base run, no option:** [`evidence/projection-base.txt`](evidence/projection-base.txt).
  Each card's "today" and "rules in full today" bytes equal
  `planning-card-sizes.mjs` (task 1.1), and so do the topic and always-on
  Statement bytes (23,320 and 24,136). The static rule text with headings
  is 48,312 bytes, against 47,456 for the Statements alone. With no option
  the 18 `linked` rules are counted as one line each. Result: agrees.

### 1.3 Early projection on the base with D2's planned values

- **Command:** `node openspec/changes/weight-design-catalogue/evidence/project-cards.mjs openspec-kit2 --all-linked-pasted`
  (all 18 rules that are `linked` at the base are taken as `pasted`). The
  output is in [`evidence/projection-base-planned.txt`](evidence/projection-base-planned.txt).
- **Reference small change:** today 1,247,017; designed **655,712**
  (47.4% below today); full 958,657 (23.1% below); interim 1,005,465. The
  threshold is 935,262 (a quarter below today). The designed total meets
  it. This figure is taken before D4's moves, D5's splits and D6's new
  facts, helpers and `Ref` lines. The first two lower the projection, and
  the third raises it. Task 8.1 measures the result.
- **Note:** the "full" total is the D3 failure case (every card in full).
  On the base it is 23.1% below today. D7's threshold applies to the
  designed total only.

## 2. The v1 baseline (design D1)

### 2.1 Session-weight script

- **Apparatus:** [`evidence/session-weight.mjs`](evidence/session-weight.mjs).
  It reads only the record files named as arguments, writes nothing, and
  prints no message text. The record format was read from Pi's entry
  types: `session`, `model_change`, `thinking_level_change`, `message`
  (`system`, `user`, `assistant` with `usage`, `toolResult`), `compaction`
  (with its own `usage`) and `custom` (`osgk.cgf-delivery` with
  `bodyBytes`).
- **How each class is read:**
  - **Static:** the system message's `project_context` section, which
    holds the `AGENTS.md` files. When a record has no system message the
    class is reported "not in record" and derived as D1 says.
  - **Workflow:** each tool call that names a file under the four D1
    folders, counted by its result's bytes. A call that names several
    files has its bytes split evenly across them. This counts `grep`
    output as well as whole-file reads, because both are workflow text
    that entered the session.
  - **Routing:** `osgk.cgf-delivery` `bodyBytes` plus each
    `governance.confirm-frame` output.
  - **Launch:** user messages carrying the session-handoff launch markers.
  - **Tokens:** the assistant messages' `usage`, with each compaction's
    `usage` added to the sums.
- **Self-test:** run on this change's planner session record
  (`01a1ee93-124c-710a-a5b5-2dbefec7b7c2`), the output is
  [`evidence/session-weight-selftest.txt`](evidence/session-weight-selftest.txt):
  static 22,306; workflow 138,746 across nine named skill and standard
  files; routing 18,890; launch 1,611; 95 requests; largest request
  372,667 tokens. The output holds counts, ids, times, model ids and
  repository paths only. Result: plausible, and no message text.
- **Limitation:** the launch class is recognised by marker text and by
  following the "OSGK session-handoff launch" marker message (11.5), so a
  launch packet worded otherwise, with no marker message before it,
  counts nowhere. Workflow text that
  reaches a session in some other way, such as a `codemode` script that
  reads a file, counts only when the call names the path.

### 2.2 The two runs selected

What was opened: folder names under `~/.pi/agent/sessions/`, and record
files only in this repository's folders. Those are
`--home-ubuntu-Dev-openspec-governance-kit--` and
`--home-ubuntu-.paseo-worktrees-2zzjpg1o-*--`, and `git worktree list`
confirms `2zzjpg1o` is this repository's Paseo prefix. No other project's
record was opened, and nothing was written under `~/.pi/`.

**The small change.** Candidates are changes archived from 2026-10-19 to
2026-11-18 whose worktree session folder exists. A candidate qualifies
when its sessions, taken together, read the skills of all five workflows
(Change Initiate, Plan Review, Change Execute, Change Review, Change
Complete) and its plan names no paid experiment. Tasks are the checkbox
lines of the archived `tasks.md`.

| Change (archive date) | Tasks | Sessions | Qualifies |
|---|---|---|---|
| `fix-rehearsal-without-spec-deltas` (2026-10-23) | 3 | 4 | yes: **picked** |
| `guard-repeated-session-launch` (2026-10-29) | 4 | 3 | no: no session read the Change Review skill |
| `isolate-test-git-identity` (2026-10-29) | 6 | 6 | yes |
| `recoverable-session-handoff-interruption` (2026-10-29) | 6 | 5 | yes |
| `allow-bracket-paths-in-integrate` (2026-11-05) | 6 | 4 | yes (tied at 6 tasks) |

- **Pick:** `fix-rehearsal-without-spec-deltas`. It has the fewest tasks
  of the qualifying changes, and its plan does not mention an experiment.
  The three smallest that qualify are it and two of the three tied at
  six tasks. All three tied changes are listed above.
- **Its sessions** (the workflow comes from each launch packet's entry,
  and the skills from the files each session read):

  | Session | Started | Workflow(s) |
  |---|---|---|
  | `01a1696f-1580-7523-b318-fe932897ad83` | 2026-10-23T15:44:10Z, in worktree `fix-confirmation-tool-error-status` | the session that began this change's Change Initiate before its workspace existed: counted part only |
  | `01a1697d-9788-70c3-ac8e-b2e500ccf56d` | 16:00:00Z | planner: Change Initiate, Plan Review (also read the Change Execute skill) |
  | `01a16980-4d1e-7263-9e48-70027bd0062f` | 16:02:58Z | Change Execute, then Change Review |
  | `01a16985-4a44-7464-ab3b-447dc3c2c558` | 16:08:25Z | isolated Stage 1 reviewer (launch packet); read no skill |
  | `01a169a1-6d51-72f1-a93e-990fea0f8fcc` | 16:39:09Z | Change Complete |

- **The first session's counted part:** it was found by the session-handoff
  launch it made for the change, which returned at 2026-10-23T16:00:07.658Z.
  The window starts at the owner's message asking for the fix,
  2026-10-23T15:53:54.888Z, and ends at that launch result. Earlier
  messages of that session belonged to another change.

**The improvement capture.** These are sessions in this repository that
read `osgk-improvement-capture/SKILL.md` and later made an `improvement:`
commit.

| Session | Window | Commit |
|---|---|---|
| `01a1d181-aa53-7001-8f2c-e551287b9067` (worktree `test-sonnet-progress-reporting-mechanisms`, started 2026-11-12T20:44:58Z) | 2026-11-12T21:28:08.586Z (owner's request to capture) to 21:29:06.592Z (commit result) | `b79a347d5` |
| `01a1c108-b2a4-7582-bbf9-402328e896a5` (2026-11-09) | launch to commit | `d4fadebbc` |
| `01a1c087-d4c2-7663-be07-8d3c361aefb4` (2026-11-09) | launch to commit | `bfee68efc` |

- **Pick:** the 2026-11-12 run, the most recent. The commit
  `2d401a043` (2026-11-11) adds a packet, but no record in this
  repository's Pi folders holds that commit call, so another harness made
  it; it is not counted.
- **Limit:** the picked capture is an update to an existing packet and ran
  inside a long session, so its counted part is short (about one minute),
  but every counted request carries that session's full context. Task 2.3
  states what this means.

### 2.3 The v1 baseline, measured

Full outputs, with the workflow files each session read:
[`evidence/baseline-small-change.txt`](evidence/baseline-small-change.txt)
and [`evidence/baseline-capture.txt`](evidence/baseline-capture.txt).

**Run 1: `fix-rehearsal-without-spec-deltas`**, from the owner's request
(2026-10-23T15:53:54Z) to the end of Change Complete (16:46:55Z).

Instruction load, in bytes:

| Session | Model · reasoning | Static | Workflow | Routing | Launch | Total |
|---|---|---|---|---|---|---|
| `01a1696f…` counted part | Opus 5.5 · low | 20,940 | 5,835 | 16,222 | 0 | 42,997 |
| `01a1697d…` planner | Opus 5.5 · low | 20,939 | 74,539 | 11,283 | 1,305 | 108,066 |
| `01a16980…` execute and review | Sonnet 5.5 · medium | 20,939 | 70,344 | 26,919 | 1,052 | 119,254 |
| `01a16985…` isolated Stage 1 | Opus 5.5 · low | 0 | 0 | 0 | 8,183 | 8,183 |
| `01a169a1…` complete | Sonnet 5.5 · medium | 21,244 | 67,902 | 6,332 | 933 | 96,411 |
| **Run total** | | **84,062** | **218,620** | **60,756** | **11,473** | **374,911** |

Tokens:

| Session | Requests | Input | Output | Cache read | Cache write | Largest request | Compactions |
|---|---|---|---|---|---|---|---|
| `01a1696f…` counted part | 14 | 28 | 5,446 | 1,305,400 | 24,983 | 106,060 | 0 |
| `01a1697d…` | 23 | 46 | 11,423 | 1,172,746 | 77,605 | 83,407 | 0 |
| `01a16980…` | 37 | 74 | 17,011 | 2,417,560 | 104,462 | 103,850 | 0 |
| `01a16985…` | 4 | 8 | 1,815 | 21,433 | 10,145 | 12,353 | 0 |
| `01a169a1…` | 18 | 36 | 7,034 | 863,346 | 63,236 | 69,246 | 0 |
| **Run total** | **96** | **192** | **42,729** | **5,780,485** | **280,431** | **106,060** | **0** |

**Run 2: the improvement capture** in session `01a1d181…`, from
2026-11-12T21:28:08Z to 21:29:06Z, on Opus 5.5 · low.

- **Instruction load:** static 21,628; workflow 24,225 (one read of
  `osgk-improvement-capture/SKILL.md`); routing 11,937; launch 0. Total
  57,790 bytes.
- **Tokens:** 8 requests; input 16; output 5,300; cache read 937,367;
  cache write 22,984; largest request 125,951; no compaction.

**The span.** Run 1 covers the owner's request to the archive. The first
session was found and cut, so the comparable v2 total is the whole
reference small change, `idea.intent` included. Nothing is left out.
The v1 run had no correction and one isolated reviewer; v2's reference
change has no isolated reviewer. That difference in span remains: the
reviewer session loaded 8,183 bytes in 4 requests, 2.2% of the run's
instruction bytes (corrected in 11.5).

**Static class.** Every record holds its system prompt, so the Static
class is recorded, not derived. The isolated reviewer's prompt carries no
project context, so its Static is 0.

**What the records could not show, or what the measure leaves out:**

- Command output that is not a read of a workflow file, such as
  `openspec instructions apply` or the session-handoff helper's report,
  is in no class. v2's action command output will be in the Workflow
  class, so v1's figure understates it a little.
- The rest of the system prompt (the tool list and the skill list, about
  10 KB) is outside D1's Static class on both sides.
- A file that a `codemode` script read without naming its path is not
  counted.
- Run 2's tokens are those of a short window late in a long session, so
  its cache-read figure reflects that session's earlier context, not the
  capture alone. Its instruction bytes are not affected.
- No money figure: every record's cost fields are zero.

## 3. Rule delivery in the schema, and the `Applies` values

### 3.1 S §8b "Rule delivery"

- **Added:** S §8b, between §8a and §9. It covers:
  - the table of the three places, and the static text with its seventeen
    items and what stays on the card (D2);
  - full text once per session, how the command knows, and the heavy
    default (D3);
  - printing a rule again: helper `rule` and the full-card option (D3);
  - the three-part test for `linked`, and how a `linked` rule names its
    command (D2);
  - what a card shows of a command, pointing to §8 (D5, D6).
- **Provenance:** the owner's direction of 2026-11-16, the roadmap
  principle and B1b H2/H3, in S's "(owner, date)" form. It states that W2
  builds the rendering.
- **Checked against D2 and D3:** no decision is missing. One sentence goes
  slightly beyond D2's wording. "A rule that fails any part is `pasted`,
  even when a step does not cite it" restates D2's paragraph on the two
  uncited rules as a general rule. It adds no new behaviour.
- **Checker:** 41 `ok`, `0 problems`.

### 3.2 S agrees

- **§2:** the Rules row now shows rules by `Applies` (§8b). The Facts row
  gives a selective fact its Definition, its Use and its helper's first
  paragraph, in place of "linked by the helper". The Commands row shows
  each command by its first paragraph.
- **§8:** the Rules row gives the three meanings of `Applies` from D2. A
  new paragraph, "A command's first paragraph", carries D5's rule.
  D5 says S §8's "Statement style" gains these rules; it is a separate
  paragraph directly after "Statement style", so that paragraph's
  approved wording stays unchanged. Task 7.2 adds D6's not-built rule to
  §8.
- **Invariant 9:** it does not say how a rule is shown, so it is unchanged.
- **Proof:** `grep -n "referenced by id and location\|shown whole\|whole Definition"`
  finds only §8b's sentence on the not-built exception. No sentence says
  every helper Definition is shown whole. Checker: 41 `ok`,
  `0 problems`.

### 3.3 The `Applies` values

- **Changed:** 16 rules from `linked` to `pasted`. These are all the rules
  that are `linked` at the base and that a step cites. Left as they are:
  `sessions.from-a-follow-up` and `sessions.another-repository` (cited by
  no step; task 4.6 tests them), and `docs.agent-instructions`.
- **`follow-ups` Kit source:** "The common-purpose paragraph is pasted with
  every action and is not in the instruction file" now says the paragraph
  is in the static instruction file with the rest of the topic, as this
  change's design D2 and S §8b decided.
- **Proof:** the checker gives 41 `ok` and `0 problems`.
  `planning-card-sizes.mjs` gives every card the same bytes, rules-in-full
  bytes and remainder as in task 1.1; only the pasted/linked split
  changed. Kit source is not rendered.

**Table of every rule that is not always-on.** Task 4.6 updates its last
column for the seven candidates.

| Rule | At the base | Now | Reason |
|---|---|---|---|
| `routing.close-with-a-trace` | pasted | pasted | 4.6: **pasted**. Part 1 fails: the trace table and the settling of open items are judged at the approval stop, before the route's command. Part 2 fails: the steps of `idea.intent` and `change.propose` that cite it decide from it whether the closing route may be taken and what to ask the owner (dropped parts). Part 3: no single command. |
| `routing.follow-up-outcomes` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.planner-session` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.route-kinds` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.context` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.owner-questions` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.launches` | pasted | pasted | 4.6: **pasted**. Part 1 fails: "Who approves which launch", "A session outside a route" and "The launch setting" apply before `session start` runs. Part 2 fails: the delegate steps that cite it decide from it what to ask the owner before the launch (`always-ask`, escalation). Part 3 would hold (`session` `start`). |
| `sessions.from-a-follow-up` | linked | pasted | 4.6: **pasted** (was `linked`), still on no card; no step citation added. Part 1 fails: "Before the call" and "Fresh, or a branch" apply before the call. Part 2 fails: the agent decides from it between `start` and `branch` and runs `follow-up point` with the owner's words first. Part 3 would hold (`session` `start --from-follow-up`). |
| `sessions.waiting` | pasted | pasted | 4.6: **pasted**. Part 1 fails: "A long session: end your turn", "Picking up a result" and "Say what is running" apply at the end of a turn and at the owner's next message, not while `session wait` runs. Part 2 fails: the citing steps decide from it whether to wait or end the turn. Part 3 fails for those paragraphs. |
| `sessions.orchestration` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `sessions.cleanup` | pasted | pasted | 4.6: **pasted**. Part 1 fails: "When the list is shown" applies before the acceptance stop, before `integrate` runs. Part 2 fails: `change.complete`'s steps take the inventory from it and decide what to ask the owner at that stop. Part 3 would hold (`branch-cleanup`). |
| `sessions.another-repository` | linked | pasted | 4.6: **pasted** (was `linked`), still on no card; no step citation added. Part 1 fails: "Only after the owner's yes" and "No qualified checkout" apply before any call. Part 2 fails: it decides whether to ask and whether to start. Part 3 fails: the command that runs is the other repository's, never this repository's. |
| `planning.explore-stance` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `planning.minimum-sufficiency` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `planning.outcome-fidelity` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `planning.protected-meaning` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `planning.change-boundaries` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `planning.unique-meaning` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `planning.compose-existing` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `roadmap.relationship` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `roadmap.sequencing` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `research.sources-and-depth` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `research.credible-choices` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `evidence.validate-relative-to-claim` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `evidence.exploratory-vs-confirmatory` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `evidence.least-elaborate-method` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `evidence.reuse-truthfully` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `evidence.experiments` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `evidence.live-behaviour-check` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `verification.by-risk` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `verification.proportionate-tests` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `verification.observable-completion` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `build.coding` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `review.rigor` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `review.isolation` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `review.correction-routing` | linked | pasted | 4.6: **pasted**. Part 1 fails: it governs `review.dispose`'s judgment, which no command runs. Part 2 fails: the dispose steps decide the route from it. Part 3 fails: no command delivers it. |
| `recovery.bounded` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `recovery.mechanical-resolution` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `recovery.spec-restoration` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `recovery.archived-change` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `owner.authority` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `owner.continue-or-stop` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `owner.clear-communication` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `work.delegation` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `docs.one-owner` | linked | pasted | cited by a step; C1 prints it in full and B1b H2 found a fetched reference saves nothing (D2) |
| `docs.quality` | pasted | pasted | unchanged; cited rule, delivered with the card |
| `docs.agent-instructions` | kit maintenance only | kit maintenance only | unchanged; kit maintenance only, on no card (D2) |

### 3.4 Helper `rule`

- **Added:** F Commands, `rule · Rule`, placed alphabetically between
  `reviewer-dispatch` and `sequence-status`. It has Kind `helper` and
  Status `draft`. Its Definition opens with the not-built paragraph
  ("Until it is built, read the rule's or topic's Statement in this
  file."), then a first paragraph of what it is for, when a step calls it
  and its call form (`osgk rule <id>…`), then what it prints. Effects
  "None.". The Kit source names W1 and design D3.
- **Checker:** 41 `ok`, `0 problems`.

### 3.5 F's opening on commands

- **Added**, at the end of the "Commands:" paragraph of F's opening: "A
  command prints, at use, the part of its Definition that a card does not
  show and the text of each rule it delivers (schema §8, "A command's
  first paragraph"; §8b)."
- **Proof:** the sentence is there once (`grep -c` gives 1). Checker: 41
  `ok`, `0 problems`.

## 4. How-to text moved into the commands (design D4)

### 4.1 Sentence check

- **Apparatus:** `evidence/project-cards.mjs --sentences`. It splits the
  Statements of the four rules into sentences, both at the base (read with
  `git show`) and in the working tree. It reads `mechanics-mapping.md` and
  lists every base sentence that is not in its rule and is not a mapping
  row whose destination text is in F. Exit code 1 when any is listed.
- **Before any move:** 280 base sentences; 0 moved; 0 listed. Result:
  lists nothing.
- **Negative check:** one `follow-ups` sentence was deleted from a working
  copy and the check run; it listed that sentence, with exit code 1. The
  file was then restored from a byte copy, and a rerun listed nothing.

### 4.2 `follow-ups` and command `follow-up`

- **Moved:** six how sentences, each with a row in `mechanics-mapping.md`.
  - **Already there:** four. These cover who writes and who commits the
    file, `open` when the owner's words are given, drafts left
    uncommitted, and the A1d open point.
  - **Verbatim:** one, the checkout a draft is written in. It went into
    "Committing.".
  - **Edited:** one. The clause "even though the action's Records do not
    name it" was added to the existing commit sentence.
- **Pointer:** "In every action." keeps its judgment sentence word for
  word and gains the pointer "Command `follow-up` says where a draft is
  written and how the route commits it."
- **Kept:** sentences that are both how and judgment. Examples are "For a
  yes, run `osgk follow-up point` …, which makes the follow-up `open`" and
  the next action reporting uncommitted drafts as a finding. The
  `.gitignore` sentence also stays, because no catalogued command
  carries it.
- **D5 first paragraph:** "What it is." now gives the call form (`osgk
  follow-up <verb> …`). It says what the command is for, when it is called
  (from a step of any action; by each action command at the start) and
  that workers do not run it. It is under the 600-byte limit.
- **Proof:**
  - The sentence check gives 280 base sentences, 6 moved and 0 listed.
  - Every paragraph lead is the same as at the base (`diff` of the leads
    is empty).
  - Checker: 41 `ok`, `0 problems`.

### 4.3 `open-items`

- **Moved:** none. The only catalogued command the topic names is
  `follow-up`. The topic's how sentences describe what every action command
  observes and pastes: the header line, the closing list, the separate
  follow-ups heading, and hiding `unconfirmed` follow-ups. F catalogues no
  command for those, and the topic does not name `record-header`. So they
  stay, and `mechanics-mapping.md`, section "Kept", lists each with its
  reason. Each `osgk follow-up done|drop` sentence says when to run the
  call; that is judgment, so it stays.
- **Not a destination:** S §6b is not a destination. The schema diff
  against Base has no line naming §6b.
- **Proof:**
  - The sentence check lists nothing (280; 6 moved; 0).
  - The checker's render check "open items sit under How to work this
    action: the slot, the Summary and the pointer, once; the Statement
    sits under Rules in full" is `ok`.
  - Checker: 41 `ok`, `0 problems`.

### 4.4 `sessions.launches`

- **Moved:** five how sentences. Command `session` already said each one
  (rows in `mechanics-mapping.md`):
  - passing the owner's words once;
  - the packet noting a covered launch;
  - the overlap check;
  - naming the session found;
  - marking the agent's task text.
- **Pointers:** "Record the approval once." gains "Command `session`
  takes the owner's words once and puts the approval in the packet.". "No
  second session for the same work." gains "Command `session` refuses a
  start that would overlap an open session, and names that session.".
- **Kept:** the table "Who approves which launch", "The model", "The
  launch setting", "No setting covers authority", "A refused or
  uncertain start" and "Limits". These are judgment: what the agent
  decides, asks or must never do.
- **Kept as both how and judgment, or needed as a pointer:**
  - "Any other place is named in the launch, and is checked …";
  - the `osgk session find` overview pointer;
  - the unit exception;
  - "A session for governed work is labelled …". This was first moved,
    then restored, because the next sentence's "Either way" needs it.
- **Destination:** `session-launch` received nothing. Its Definition does
  not state any of these sentences.
- **Proof:**
  - The sentence check lists nothing (280; 11 moved; 0).
  - Paragraph leads are the same as at the base.
  - Checker: 41 `ok`, `0 problems`.

### 4.5 `sessions.cleanup`

- **Moved:** five how sentences. `branch-cleanup` Effects already said
  each one (rows in `mechanics-mapping.md`):
  - the fast-forward of the primary checkout;
  - keeping a checkout that is not clean;
  - reporting a kept item;
  - the remote-copy condition;
  - the local-only route.
- **Pointers:** "From where." gains "Command `branch-cleanup` also brings
  the primary checkout's default branch up to date when it can, and says
  when it cannot.". "Every removal is guarded." gains "The command reports
  each item it keeps, with the reason, and says when it deletes a branch's
  remote copy.".
- **Kept:**
  - "Removed without asking", the listed leftovers and the release
    wording, and "Never removed". These are judgment, as task 4.5 states.
  - The guard sentence "Whatever the owner released, nothing is removed
    that …". It says what must never happen, so it is judgment.
  - The session-closing sentences. They are both how and judgment.
  - "A later answer". It says which command applies each answer, so it
    is both.
- **Destinations:** `integrate` and `session` received nothing. They
  already carry their part, and no sentence of the rule restates it as
  pure how.
- **Proof:**
  - The sentence check lists nothing (280; 16 moved; 0).
  - Paragraph leads are the same as at the base.
  - Checker: 41 `ok`, `0 problems`.

### 4.6 The test for `linked`

- **Tested:** the seven candidates, as they read after tasks 4.2 to 4.5,
  against D2's three parts. Each result and its reason is in the table
  of task 3.3.
- **Count:** 0 rules ended `linked`; all seven are `pasted`. The two
  uncited rules, `sessions.from-a-follow-up` and
  `sessions.another-repository`, changed from `linked` to `pasted`. They
  stay on no card, and no step citation was added. The `follow-ups` topic
  still names them, and helper `rule` prints them.
- **Not built:** no "Delivers." sentence and no "What carries it" change
  were made, since no rule is `linked`.
- **For the planner:** other rules that seem to qualify. Neither was
  changed.
  - `recovery.mechanical-resolution` and `recovery.spec-restoration`. Each
    names one command, `openspec-archive-rehearsal`, in "What carries it".
    Whether a step decides from them before that command runs (part 2)
    was not tested.
- **Proof:** no rule in F is `linked`
  (`grep -A1 '^\*\*Applies:\*\*' | grep -c linked` gives 0). Checker:
  41 `ok`, `0 problems`.

## 5. The helper candidates (design D6)

### 5.1 `catalogue-map.md`, the helper rows

- **Rows:** 18, one disposition each. Each row gives its J32 state (INV
  `decisions.md` J32; INV `helpers.md`) and the `homes.md` rows that name
  it. The rows were counted with a script over `homes.md`.
- **Define, 8:**
  - H9 as `ledger-query` and H17 as `chain-reader`, the ids D6 names.
  - H3 `active-change-paths`, H12 `review-baseline`, H14
    `checkpoint-publish`, H19 `link-inventory` and H6 `idea-state`. H6 is
    the helper that observes FN39.
  - H11 `experiment-runs`. J32 lists H11 with no row, but a rule sentence
    of the adopted text needs it kept and read by hand: `evidence.experiments`,
    "One state per generation." So D6's own exception ("unless a step or
    rule sentence … needs it read by hand; then define") decides it.
- **Merge, 3:** H2 into `plan-readiness`; H4 into fact `idea.summary`
  and helper `active-changes`; H7 into `sequence-status`. Nothing in v2
  reads a roadmap file at the remote default; the sequence is read
  through `sequence-status` (F, `idea.propose-sequence`).
- **Drop, 7:** H16, H1, H5, H8, H10, H13 and H15. Each has its reason and
  the condition for a return.
  - H16 has no object in v2: there is no roadmap file, and item status is
    derived (F, `idea.propose-sequence`).
  - H13 and H15 are conditional.
- **Planner:** none. The D6 table settled every case; H11 was settled by
  the table's own exception.

### 5.2 The defined helpers in F

- **Added:** eight entries to F Commands, each in its alphabetical place:
  `active-change-paths`, `chain-reader`, `checkpoint-publish`,
  `experiment-runs`, `idea-state`, `ledger-query`, `link-inventory` and
  `review-baseline`. Each has these fields:
  - Kind `helper` and Status `draft`.
  - A Definition that opens with "**Not built yet.**" and what to read
    or do by hand, followed by a first paragraph by D5: purpose, the
    calling steps and the call form.
  - What the helper reads and returns. `ledger-query` lists D6's six
    queries: by kind and `of`, rounds, next finding, coverage, the earlier
    acceptance and the execution approval.
  - Effects.
  - A Kit source naming the H id, its J32 state and its `homes.md` rows.
- **Wording sources:** RM's table, INV `helpers.md` and the adopted step
  sentences. These are `ready-to-archive`'s link paragraphs,
  `read-delivery`'s baseline, `review-solution`'s overlap sentence and
  `evidence.experiments`' "One state per generation.".
- **First paragraphs:** in bytes, `active-change-paths` 297,
  `chain-reader` 383, `checkpoint-publish` 375, `experiment-runs` 367,
  `idea-state` 288, `ledger-query` 415, `link-inventory` 354 and
  `review-baseline` 210. All are within 600.
- **Related edit:** information `idea-ledger` named "the helper that
  reads a target's state, H6 in `docs/rule-mechanics.md`"; it now names
  helper `idea-state`.
- **Checker:** 41 `ok`, `0 problems`.

### 5.3 The merged candidates

- **H2 → `plan-readiness`:** its text covers the required artifacts, the
  proof per task and delta applicability. H2's effect-envelope part is the
  design's: `change.propose` › `review-meaning` checks it before the
  design is written, and `plan-readiness` checks that the design is
  unchanged since its approval commit. No sentence was added.
- **H4 → fact `idea.summary` (ideas) and helper `active-changes`
  (changes):** both texts already cover it. The roadmap-item part has no
  v2 object.
- **H7 → `sequence-status`:** it reads the sequence entry on the `ideas`
  branch.
- **Kit sources:** the four receiving entries now name the H id, J32 and
  D6.
- **Proof:** each merge row of `catalogue-map.md` quotes the sentence
  that carries it. Checker: 41 `ok`, `0 problems`.

### 5.4 First paragraphs of the cited commands

- **Commands cited:** the commands a step cites (`Ref: helpers`):
  `active-changes`, `admission`, `follow-up`, `integration-check`,
  `openspec-archive`, `openspec-archive-rehearsal`, `openspec-show`,
  `reviewer-dispatch`, `sequence-status`, `session`,
  `target-creation-check` and `worktree`.
- **Split, 8.** Each is split at an existing sentence boundary. The size
  is the first paragraph after the split, including its lead.

| Command | Leads | First paragraph |
|---|---|---|
| `admission` | What it is for. / What it checks. | 525 B |
| `worktree` | When it runs. / What it checks and does. | 554 B |
| `integration-check` | What it is for. / Its result and calls. | 561 B |
| `openspec-archive-rehearsal` | What it is for. / What a run checks. | 606 B |
| `reviewer-dispatch` | What it is for. / The packet and checks. | 792 B |
| `target-creation-check` | What it is for. / What it returns. | 866 B |
| `active-changes` | What it is for. / Which changes count. | 397 B |
| `openspec-archive` | What it is for. / Options and result. | 546 B |

- **Left, 4.** Their first paragraphs are already within 600 bytes:
  `follow-up` 386 (after task 4.2's call form), `session` 436,
  `sequence-status` 487 and `openspec-show` 370.
- **Over 600 after the split, 3:**
  - `reviewer-dispatch` (792) and `target-creation-check` (866): no
    sentence boundary within 600 bytes comes after the sentence that says
    what the command does. Their Definitions open with when they run,
    then the purpose sentence ("Starts exactly one fresh … reviewer
    session …"; "Before the first effect that creates a new target, one
    bounded read-only observation …"). A split within 600 bytes would
    leave a first paragraph without the purpose, and the task forbids
    rewording. Each is split after its purpose sentence. Meeting D5's
    600 bytes needs a wording change, which is for the planner or the
    item that builds the command.
  - `openspec-archive-rehearsal` (606): 586 bytes plus its 20-byte lead.
- **Proof:** a script removes each added lead and paragraph break. The
  eight Definitions then equal those before the task, byte for byte, and
  the rest of F is identical. Checker: 41 `ok`, `0 problems`.

### 5.5 The not-built paragraph

- **Coverage:** every one of F's 37 Commands entries now opens its
  Definition with "**Not built yet.** …". The parser counts 37 of 37.
- **The nine W1 entries** (task 3.4's `rule` and task 5.2's eight) already
  had it, with what to read by hand.
- **Today's kit does the same work, 11 entries.** The sentence names
  today's command:
  - `./osgk branch-cleanup`, `integrate`, `integrate-paths`,
    `integration-check` and `target-creation-check`;
  - `.openspec-kit/bin/openspec-archive-rehearsal.mjs`,
    `openspec-preflight.mjs` and `github-repository-policy.mjs`;
  - `session-handoff.mjs start` (`session-launch`), and `start --kind
    plan|change` with `review-poll` (`reviewer-dispatch`);
  - repository-root `./osgk` (`kit-update`).
  These are read from `.openspec-kit/bin/` and `bin/osgk.mjs`'s
  subcommands, against INV `helpers.md`, "Today's kit".
- **D6's default sentence, 17 entries:** "Until it is built, do by hand
  what this Definition says." This covers the commands built only in
  part or only as a library: `openspec-archive` (in part, through
  `openspec-native.mjs archive`), and `model-roles` and `worktree` (no
  entry point).
  Change Review round 1 (RF1) found that this sentence contradicts
  several Definitions; section 11.1 replaces it in all 17 entries.
- **Ad hoc notes replaced:** two.
  - `git-changes`: "To build: the kit observes this fact only inside its
    action runtime, with no helper a step can call." It was removed.
  - `openspec-apply-instructions`: "To build: the kit's apply skill
    called the CLI directly and no kit helper wraps it; the CLI's own
    behaviour is OpenSpec's." It became "The CLI's own behaviour is
    OpenSpec's.", which keeps the fact.
- **Proof:** `grep -c "To build"` gives 0. Checker: 41 `ok`, `0 problems`.

### 6.1 The fact rows

- **Rows:** `catalogue-map.md`, "The facts FN10 to FN48", has 39 rows.
  Each has one disposition: 36 are entries and 3 are not facts (FN13,
  FN24 and FN32). Nothing is merged; the map gives the reason.
- **Decisions:** a script compares each row's decision with the last
  column of INV `homes.md`. It finds 0 mismatches.
- **Observers:** every observer is a catalogued command in F's Commands
  (the script finds 0 missing). No fact lacks an observer, so none went
  to the planner.
- **New readings:** four observers' Definitions get the reading in task
  6.2: `integrate-paths` (FN14, FN46), `follow-up` (FN37), `model-roles`
  (FN29) and `ledger-query` (FN38).
- **Use `always`, 4:** FN15, FN16 and FN17 are read by `admission`
  ("observed by the command, never asked of the agent"). FN38 is the open
  items, which every action command observes (preamble `open-items`).

### 6.2 The fact entries

- **Entries:** F's Facts now has 45 entries: the nine from before, then
  36 new ones in D6's group order:
  - Git: 10 (`git.branch` … `git.archive-location`);
  - ledgers: 10 (`ledger.`, `change.`, `review.`);
  - sessions: 7;
  - follow-ups: 5;
  - project: 4.
- **Fields:** each entry has Status `draft`, a Definition in the words of
  the F text that reads the fact, Observed by, Use, and a Kit source that
  names its FN row, its `homes.md` decision and D6.
- **Readings added to observers, 4:**
  - `integrate-paths`: the default tip with its ancestry (FN14), and the
    spec paths changed since the practice archive's default tip (FN46).
  - `model-roles`: the `launch-approval` setting from the same layers,
    `always-ask` when none is set. This follows today's
    `session-handoff/profiles.mjs:62-78`.
  - `ledger-query`: every action command runs it for the open lines
    (FN38).
  - `follow-up` `list`: the drafts not yet committed (FN37). How `list`
    finds them is left open for roadmap item A1d, as F already says for
    the next action's reading. **For the planner:** decision J24 names
    `follow-up list` as the observer, which narrows that open point
    (J28; INV `decisions.md`, H-A1d-1).
- **Readings already stated, 32 entries.** For example: `session`
  "derives the repository, the branch, the commit and the default
  branch from Git"; `execution-stop` "reads whether the execution is live
  … through `session` `find`"; `review-baseline` returns "whether the
  branch differs from the delivery commit only in records"; and
  `admission` reads "the target's latest admitted action from the
  `action:` field".
- **Proof:**
  - All 36 entry ids in the map are in F (a script finds 0 missing).
  - The only fact observed through `record › entry.property` is
    `idea.summary`, and `idea` › intent declares `summary`. The checker
    tests only that a `›` is present; a script confirmed that the
    property is declared.
  - Checker: 41 `ok`, `0 problems`. Sentence check: 280 / 16 / 0.

### 7.1 Step references

- **Added:** 41 references on 16 steps: 26 fact references and 15 helper
  references. Each comes from INV `facts-needed.md`'s "Read by" or from
  RM's last paragraphs. Two helpers' reading steps come from their own
  Definitions: `link-inventory` (`ready-to-archive`, as well as RM's
  `links-and-integration-check`) and `active-change-paths`
  (`change.propose` › `review-solution`).
- **No reference, with the reason in the map:** readers that are rules,
  preamble topics or commands. Nineteen fact entries and three helpers
  (`checkpoint-publish`, `idea-state` and `experiment-runs`) have no
  reading step.
- **Nothing else in a step changed:** `diff` against the file before the
  task shows 16 changed lines, all `   - Ref:` lines.
- **Automated Evidence 4:** a script reads each step the map lists from
  F's parsed `Ref`. Result: 41 checked, 0 missing. Checker: 41 `ok`,
  `0 problems`. That includes invariant 9. Invariant 10 is checked only
  for an action with its own `Kind: action` command (`change.write`), and
  `change.write` cites no `always` fact that W1 added. The one `always`
  fact cited by a step is `ledger.open-items`, at `review.dispose`, which
  has no command entry yet.

### 7.2 The helper list and the not-built rule

- **RM "Future helper candidates":** now the list after W1, with 18 rows
  (id, helper, disposition, catalogue id) and a pointer to the map for
  reasons and return conditions.
  - The paragraph "The list after the mechanics inventory" was replaced.
  - The sentence "No step's `Ref:` names a helper of this list until it
    is built" and the paragraph that followed it were replaced by D6's
    rule, "**Steps name what they read.**", which points to the map's
    reading steps.
  - The write-side paragraph of command `follow-up` is kept. Its "H14"
    became command `checkpoint-publish`.
  - RM's opening said "H4, H6 and H7 become one read-only helper, `osgk
    targets`". It gained one sentence saying that this change replaced
    that plan, with a pointer to the list. RM's "By rule" table, an
    earlier inventory, still names candidates by H id.
- **S §8:** new paragraph "**A command not built yet (W1, 2026-11-18).**".
  Steps name an entry as soon as it exists. The "**Not built yet.**"
  paragraph is the Definition's first; a card shows the whole Definition
  while the paragraph stands; the building item removes it.
- **Proof:**
  - A script compares RM's list with the map: 18 ids each, no difference
    in the id sets, and no difference in disposition or catalogue ids.
  - `grep "No step's \`Ref:\`"` in K outside `history/` finds nothing.
  - Checker: 41 `ok`, `0 problems`.

### 7.3 Search for delivery terms

- **Search:** `grep -rnE "Rules in full|in full|linked|pasted|until it is
  built" --include=*.md .` from K, without `bin/` and `history/`. It
  gives 109 hits; `evidence/7.3-search-hits.md` lists each one with its
  disposition.
  - `Rules in full`: 0 hits.
  - The 37 "**Not built yet.** Until it is built" paragraphs are
    capitalized, so the case-sensitive search does not count them. They
    are D6's own text.
- **Dispositions:**
  - consistent, 74: 46 `Applies: pasted` lines, W1 text in S and RM, the
    open items "pasted" by the action command, Kit sources and `rule`;
  - unrelated, 30: reading a spec or record in full, linked records and
    footnote examples;
  - no change, 3: `docs/kit-map.md`, which describes today's kit;
  - corrected, 2: `runtime.md:34` and `:44`. They said the rules are
    "rendered in full (not links)". Both now say the rules come "as schema
    §8b delivers them". Line 44 also gives the `pasted` and `linked`
    forms.
- **Proof:** after the correction the search gives 108 hits, the same
  list without `runtime.md:34`. Checker: 41 `ok`, `0 problems`.

## 8. The projection, the budget and the card-weight document

### 8.1 The projection after W1

- **Command:** `node openspec/changes/weight-design-catalogue/evidence/project-cards.mjs openspec-kit2`,
  with no overrides, because every `Applies` value is now in F. The full
  output is in
  [`evidence/projection-w1.txt`](evidence/projection-w1.txt), next to
  task 1.3's
  [`evidence/projection-base-planned.txt`](evidence/projection-base-planned.txt).
- **F at W1:** 11 always-on rules, 46 pasted, 0 linked; 45 facts; 37
  commands. The static rule text is 47,749 bytes (48,312 at task 1.3).
- **Reference small change:**

| Measure | At W1 | Task 1.3 |
|---|---|---|
| As C1 renders it today | 1,325,335 | 1,247,017 |
| Designed (each pasted rule in full once per session) | **660,016** | 655,712 |
| Full (every card in full) | 962,961 | 958,657 |
| Interim full (whole Definitions while commands are unbuilt) | 1,086,598 | 1,005,465 |

- **Against the threshold:** the designed total 660,016 is 47.1% below
  1,247,017, v2's render of the reference small change at the base, before
  W1 (corrected in 11.6). The threshold is 935,262, so it meets the
  threshold. (The script's "50.2% below today" compares the designed
  total with today's render at W1, 1,325,335.)
- **Why today's render grew by 78,318 bytes:** C1 renders each command a
  card cites with its whole Definition. W1 added the not-built paragraphs,
  the new helpers and facts, and the `Ref`s that cite them. The designed
  total rose by only 4,304 bytes, because a card shows a helper by its
  first paragraph (D5) and D4 moved mechanics out of the rules.
- **Per card:**

| Card | Today at W1 | Today, task 1.3 | Full at W1 | Full, task 1.3 | Repeat at W1 | Interim at W1 |
|---|---|---|---|---|---|---|
| `idea.intent` | 148,407 | 143,369 | 93,138 | 91,929 | 35,698 | 100,659 |
| `idea.research` | 132,080 | 132,792 | 70,238 | 70,464 | 22,428 | 84,332 |
| `research.execute` | 85,229 | 85,792 | 37,481 | 37,481 | 10,815 | 37,481 |
| `idea.propose-sequence` | 131,582 | 131,508 | 80,112 | 80,068 | 24,561 | 83,834 |
| `change.propose` | 164,790 | 163,178 | 108,086 | 111,738 | 37,935 | 117,042 |
| `change.write` | 151,367 | 150,650 | 102,698 | 102,339 | 33,521 | 103,619 |
| `change.execute` | 178,645 | 175,562 | 111,231 | 110,105 | 40,053 | 130,897 |
| `execute.worker` | 105,288 | 105,774 | 43,446 | 43,446 | 12,737 | 57,540 |
| `change.complete` | 192,498 | 160,739 | 111,250 | 109,299 | 53,684 | 144,750 |
| `review.planning` | 211,018 | 192,832 | 143,758 | 141,392 | 35,115 | 163,270 |
| `review.delivery` | 173,322 | 154,913 | 106,107 | 103,473 | 30,917 | 125,574 |
| `review.worker` | 73,824 | 74,180 | 24,065 | 25,869 | 9,945 | 26,076 |
| `review.dispose` | 165,044 | 159,350 | 114,047 | 111,039 | 32,794 | 117,296 |

- **Proof:** the designed total is at least a quarter below 1,247,017
  (660,016 ≤ 935,262). The task does not stop.

### 8.2 The budget

- **Rule (D7):** each limit is the projected figure × 1.1, rounded up to
  the next whole kilobyte. A kilobyte here is 1,000 bytes. D7 does not say
  1,000 or 1,024; with 1,024 no limit would be lower. The owner confirms
  the numbers or names others (Human Acceptance 1).
- **Projected figures:** from task 8.1, `evidence/projection-w1.txt`. A
  card's figure is its full size. The static rule text is 47,749 bytes.
  The two totals are those of the reference small change. "Today" is the
  C1 render at W1 and is given for comparison only.

| Limit | Today (C1 render) | Projected | × 1.1 | Limit (next whole kB) |
|---|---|---|---|---|
| `idea.intent` | 148,407 | 93,138 | 102,451.8 | 103,000 |
| `idea.research` | 132,080 | 70,238 | 77,261.8 | 78,000 |
| `research.execute` | 85,229 | 37,481 | 41,229.1 | 42,000 |
| `idea.propose-sequence` | 131,582 | 80,112 | 88,123.2 | 89,000 |
| `change.propose` | 164,790 | 108,086 | 118,894.6 | 119,000 |
| `change.write` | 151,367 | 102,698 | 112,967.8 | 113,000 |
| `change.execute` | 178,645 | 111,231 | 122,354.1 | 123,000 |
| `execute.worker` | 105,288 | 43,446 | 47,790.6 | 48,000 |
| `change.complete` | 192,498 | 111,250 | 122,375.0 | 123,000 |
| `review.planning` | 211,018 | 143,758 | 158,133.8 | 159,000 |
| `review.delivery` | 173,322 | 106,107 | 116,717.7 | 117,000 |
| `review.worker` | 73,824 | 24,065 | 26,471.5 | 27,000 |
| `review.dispose` | 165,044 | 114,047 | 125,451.7 | 126,000 |
| Static rule text | — | 47,749 | 52,523.9 | 53,000 |
| Reference small change, designed | 1,325,335 | 660,016 | 726,017.6 | 727,000 |
| Reference small change, in full | 1,325,335 | 962,961 | 1,059,257.1 | 1,060,000 |

- **Arithmetic:** for example, `idea.intent`: 93,138 × 1.1 = 102,451.8,
  rounded up to the next 1,000 = 103,000. `change.complete`: 111,250 × 1.1
  = 122,375.0, giving 123,000. A script computed every row with
  `ceil(p × 11 / 10 / 1000) × 1000`.
- **Interim sizes have no limit (D7).** They are in task 8.1's table.

### 8.3 The card-weight document

- **CW** (`openspec-kit2/docs/card-weight.md`) has D7's sections, in
  order:
  - the measure;
  - the v1 baseline in summary (task 2.3);
  - where each rule is delivered, in brief, pointing to S §8b. No rule is
    `linked`, so there are no "**Delivers.**" pairs to point to, and CW
    says so;
  - the reference small change with its session table;
  - the projection, with each card's interim size;
  - the budget table (card, size today, projected full size, limit; then
    the static text and the two totals);
  - how the budget changes;
  - where the figures come from.
- **`K/README.md`:** the `docs/` row now names "card weight".
- **Against v1:** CW states that the v1 run loaded 374,911 bytes across
  all four classes, and that v2's designed total of 660,016 bytes counts
  only the cards and the static rule text, and is larger. **For the owner
  and W2:** the design meets its threshold against today's render, but
  the designed v2 cards for a small change are heavier than the whole
  measured v1 instruction load.
- **Proof:**
  - **Automated Evidence 7:** the projection run at the tip equals
    `evidence/projection-w1.txt` (`diff` is empty). A script compares
    CW's budget table with that output: 16 of 16 rows have the same
    projected figure and are at or under their limit.
  - **Numbers:** a script finds all 124 numbers of CW in this file, and
    none missing.
  - Checker: 41 `ok`, `0 problems`.

## 9. The input for W2 and the cutover recommendation

### 9.1 `w2-input.md`

- **Context lines:** both lines of D8, with all four coverage values,
  where each goes (F lines 254 and 515), and what the parser must accept.
- **Checked:** both ledgers declare `review disposition` with property
  `coverage`. Its templates allow `bounded | effectively new`, and the
  mapping covers both; `new` and `unbounded` are unreachable but harmless.
  S §6a's two examples and its sentence on "the review entry" must change
  with the adoption; the fact `review.coverage` already names the
  disposition entry.
- **The behaviour that changes:** the field follows the coverage that
  `review.dispose` set for the correction, not the coverage the reviewing
  action wrote about its own review. A paragraph for the owner says so.
- **H-R9:** the four lines, word for word. A script finds each of the four
  in both the mapping and `w2-input.md`. H-R13's checker change is stated.
- **Build list:** D8's list, with the three open points listed for the
  planner (5.4, 4.6, 6.2). Nothing was refused by the parser or checker.
- **Automated Evidence 8:** from K, `grep -rn "review disposition.coverage
  →" framework.md` and `grep -rn "drafts .follow-ups." framework.md` each
  find nothing (exit 1). No held line is adopted.

### 9.2 `cutover-cost-recommendation.md`

- **Contents (D9):** v1 measured against v2 projected over the same span,
  class by class; what each side leaves out; which figures are recorded
  and which projected; the span difference; that v2 has no token figures
  yet; how token counts are compared without a price; the two candidate
  rules; one recommendation with reasons; and what evidence would change
  it.
- **Recommendation:** rule 2 ("correctness and authority handling no
  worse, and cost no worse or a stated premium the owner accepts for a
  named benefit"). The main reason: the designed v2 small change (660,016
  bytes, cards and static rule text only) is heavier than v1's whole
  measured run (374,911 bytes), so rule 1 would block cutover.
- **Proof:** a script finds all 34 numbers of the file in this file, and
  none missing. `git status` shows only the new file in the change folder.
  No roadmap file changed.

## 10. Closing checks

### 10.1 Automated Evidence 1 to 10, at commit `b5e3ab075`

#### Automated Evidence 1: The design text checks clean

- **Result: passed.** From K, `node bin/check-framework.mjs` prints 41
  lines, all `ok`. `node bin/check-server.mjs` prints `0 problems`.

#### Automated Evidence 2: The baseline is measured from real v1 runs

- **Result: passed.** Section 2.2 names both runs and how each was
  selected. Section 2.3 gives each session's instruction bytes by class
  and its tokens by class, and states what the records could not show.
  CW's "The v1 baseline" holds the summary. The evidence files hold
  counts, session id prefixes and file paths only.

#### Automated Evidence 3: Every fact and helper has one disposition

- **Result: passed.** A script reads `catalogue-map.md` and F:
  - helpers: 18 rows, 18 distinct ids; define 8, merge 3, drop 7; each
    row has a reason. Each defined helper and each merge receiver is in F
    (H4's two receivers, fact `idea.summary` and command `active-changes`,
    are both there);
  - facts: 39 rows, FN10 to FN48 each once; entry 36, not a fact 3, merged
    0. Each entry is a fact in F with its Definition;
  - RM lists the same 18 helpers as the map (section 7.2's script).

#### Automated Evidence 4: Every fact and helper a step names is in the catalogue

- **Result: passed.** Invariant 9 passes (41 `ok`). A script reads the
  map's "Reading steps and their references" (44 rows) and finds each
  named step's `Ref` in F: 41 references checked, 0 missing. Every row
  with no reading step gives the reason.

#### Automated Evidence 5: Every moved sentence is mapped, and none is lost

- **Result: passed.** `project-cards.mjs openspec-kit2 --sentences`:
  280 sentences at the base; 16 moved by a mapping row; 0 neither kept
  nor mapped.
- **What it proves.** The script proves presence: each moved sentence
  has a row whose destination text is in F. It does not prove that the
  destination says everything the base sentence said. That equivalence
  rests on reading each row, recorded in section 11.2 (Change Review
  round 1, RF2).

#### Automated Evidence 6: The always-on rules and the other rules keep their text

- **Result: passed.** A script parses F at the base and at the tip:
  - the digest (SHA-256) of the 11 always-on rules' ids and Statements is
    `cedc801e89e9627edbbeca169bd4076c80283f18caa221bbd2392f6f1933bfda`
    at both;
  - outside the four D4 items, the 62 other topics and rules: 44 are
    unchanged and 18 changed only in their `Applies` line (`linked` to
    `pasted`). No other field changed;
  - F's opening changes only in line 10, which gains the one D5 sentence:
    "A command prints, at use, the part of its Definition that a card does
    not show and the text of each rule it delivers (schema §8, "A
    command's first paragraph"; §8b)."

#### Automated Evidence 7: Every projected card is within its limit

- **Result: passed.** The projection at the tip equals
  `evidence/projection-w1.txt`. CW's budget table has the same 16
  projected figures, and each is at or under its limit (section 8.3).
  Section 8.1 compares the totals with today's render, and CW and
  `cutover-cost-recommendation.md` compare them with the v1 baseline.

#### Automated Evidence 8: The held words are recorded and not adopted

- **Result: passed.** `w2-input.md` holds both Context lines with the four
  coverage values and the four H-R9 lines, each with where it goes and
  what the tooling must accept first. From K, `grep -rn "review
  disposition.coverage →" framework.md` and `grep -rn "drafts
  .follow-ups." framework.md` find nothing.

#### Automated Evidence 9: Only the planned files changed

- **Result: passed.** `git diff --stat 816f0869 HEAD`:

```
 openspec-kit2/README.md                            |    2 +-
 openspec-kit2/docs/card-weight.md                  |  175 +++
 openspec-kit2/docs/rule-mechanics.md               |   60 +-
 openspec-kit2/framework.md                         | 1322 ++++++++++++++++----
 openspec-kit2/runtime.md                           |    4 +-
 openspec-kit2/schema/action-schema.md              |  100 +-
 openspec/changes/weight-design-catalogue/...       |  (25 files in the change folder)
 31 files changed, 5336 insertions(+), 252 deletions(-)
```

  - Every K file is in D10's table. `runtime.md` is "other K documents":
    its two contradicting sentences were found by the search (7.3).
  - No file under `K/bin/`, `roadmaps/`, `.openspec-kit/` or `.agents/`
    changed.

#### Automated Evidence 10: The plan validates

- **Result: passed.** `openspec validate weight-design-catalogue
  --strict`: "Change 'weight-design-catalogue' is valid". It reports that
  `skip_specs` is set, so zero deltas are accepted.

### 10.2 The Human Acceptance prompts

These are prepared for the owner at acceptance. The owner has not been
asked, and no answer is recorded.

#### Human Acceptance 1: The owner confirms the budget

**Prompt.** W1 set a limit on each card's weight, on the static rule text
and on two totals for a small change. Each limit is the projected size
plus 10%, rounded up to the next 1,000 bytes. A projected size assumes
every command is built. "Today" is what the current renderer shows, which
pastes every cited rule in full. The figures are round 5's, after five
of the rules' one-line summaries were corrected (tasks 13.2 and 14.1).

| Limit | Today (C1 render) | Projected | × 1.1 | Limit (next whole kB) |
|---|---|---|---|---|
| `idea.intent` | 148,452 | 92,743 | 102,017.3 | 103,000 |
| `idea.research` | 131,940 | 69,864 | 76,850.4 | 77,000 |
| `research.execute` | 84,834 | 37,086 | 40,794.6 | 41,000 |
| `idea.propose-sequence` | 131,359 | 79,717 | 87,688.7 | 88,000 |
| `change.propose` | 164,986 | 107,691 | 118,460.1 | 119,000 |
| `change.write` | 151,306 | 101,758 | 111,933.8 | 112,000 |
| `change.execute` | 178,702 | 110,103 | 121,113.3 | 122,000 |
| `execute.worker` | 105,127 | 43,051 | 47,356.1 | 48,000 |
| `change.complete` | 192,978 | 109,511 | 120,462.1 | 121,000 |
| `review.planning` | 210,928 | 143,175 | 157,492.5 | 158,000 |
| `review.delivery` | 173,358 | 104,958 | 115,453.8 | 116,000 |
| `review.worker` | 73,429 | 23,670 | 26,037.0 | 27,000 |
| `review.dispose` | 164,760 | 113,046 | 124,350.6 | 125,000 |
| Static rule text | — | 47,749 | 52,523.9 | 53,000 |
| Reference small change, designed (provisional) | 1,325,837 | 650,277 | 715,304.7 | 716,000 |
| Reference small change, in full | 1,325,837 | 956,237 | 1,051,860.7 | 1,052,000 |

**The designed limit is provisional.** It assumes that a `pasted` rule is
printed in full once in each session. That holds only where the runtime
can tell that the session still holds the rule's full text (schema §8b),
and W2 tests it in a live comparison. Until that comparison supports it,
the designed limit is provisional. If the design reverts to printing
every cited rule in full, the "in full" limit (1,052,000) is the one
that holds.

Comparison:

- The designed total for a small change, 650,277 bytes, is 47.9% below the
  1,247,017 bytes today's render gave before W1. The target was a quarter
  below.
- It is heavier than the whole v1 run that was measured: 374,911 bytes
  over all four classes, against v2's 650,277 for the cards and static
  rule text alone.
- The headroom is 10% on every limit.
- Until their commands are built, a card shows each command's whole
  Definition, so these cards are over their limit (interim size, then
  limit):
  - `idea.research`: 84,192, limit 77,000;
  - `change.execute`: 130,954, limit 122,000;
  - `execute.worker`: 57,379, limit 48,000;
  - `change.complete`: 145,230, limit 121,000;
  - `review.planning`: 163,180, limit 158,000;
  - `review.delivery`: 125,610, limit 116,000;
  - the reference small change: 1,087,100, against 716,000 (designed) and
    1,052,000 (in full).

  Each falls within its limit once the commands it shows are built.

**Question.** Do you confirm these limits and the 10% headroom, including
the designed limit as provisional until W2's comparison, or name other
numbers or another headroom?

#### Human Acceptance 2: The owner confirms the Q10 coverage wording

**Prompt.** W2 will change the `Context:` line of two planning actions.
These are the words:

For `change.propose`:

```
by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

For `idea.intent`:

```
by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

What changes: when a correction is routed back to `idea.intent` or
`change.propose`, the choice between a fresh session and the same session
follows the coverage that `review.dispose` set for that correction on its
`review disposition` entry. Today the line reads the coverage on the
`review` entry, which is the coverage the review itself ran at. So a
correction that `review.dispose` classed as effectively new gets a fresh
planner, and a bounded correction stays in the same session, whatever the
earlier review ran at. A first run has no such entry and stays in the same
session, as today. Your yes at the proposing action still covers the fresh
session.

**Question.** Do you confirm this wording for W2, or name what differs?

#### Human Acceptance 3: The owner accepts the delivery design and the catalogue decisions

**Prompt.**

- **Where each class of rule is delivered** (schema §8b):
  - the static instruction file holds the 11 always-on rules and the 6
    preamble topics, in full, loaded once per session;
  - a card carries each `pasted` rule its steps cite: in full the first
    time the session is given it, then in one line;
  - a command delivers a `linked` rule when it applies. No rule is
    `linked` after W1.
- **One summary for each rule** (schema §8, "Intent"; design D11). Every
  card that cites a rule shows that rule's summary. Each is one or two
  sentences for the agent, drawn only from the rule's Statement, at most
  350 bytes. The field is still named `Intent`; W2 renames it `Summary`.
  The 58 summaries, by rule:
  - `routing.owner-messages`: Read each owner message once for what it asks: an answer, a question, feedback, or a new request or switch. When it asks for work outside what this session is doing, find the target that work belongs to and ask before you switch.
  - `routing.working-mode`: Do project-changing work in GOVERNED unless the owner knowingly chose DIRECT; use an established capability in OPERATE only for its accepted purpose; keep standalone questions and inspection READ-ONLY. Stay within what the mode allows, answer a question about work under way in that work's mode, and never infer DIRECT from urgency or small size.
  - `routing.target`: Work on the target the owner means, and say which it is. Take it from the owner's direction, never from the branch, and look for an existing target before you create one.
  - `routing.entry-action`: On the owner's direction, enter the action furthest along the target's workflow that its records admit now, and say which it is before you start. Do not start work from repository state or your own choice, and do not restart an action because its name was recorded at entry.
  - `routing.feedback`: Record the owner's feedback on drafted or approved work in their own words, as an open line for `review.dispose` to decide. Do not apply feedback as an instruction: it grants no authority to correct anything.
  - `routing.primary-idea-first`: When a request touches several ideas, work it in one idea, name that idea, and note what the request means for each other idea as a follow-up for it. Never write into several ideas from one action.
  - `routing.close-with-a-trace`: Close an idea only when its trace table shows where every part of it now lives, or that the owner approved dropping it. Do not let content disappear because its idea was absorbed, withdrawn or superseded.
  - `routing.follow-up-outcomes`: At a stop, list the unconfirmed follow-ups this target raised and ask the owner one question about them all; ask about each only once. Close no change or idea while one of its follow-ups is unsettled.
  - `routing.focus`: Know what this session is working on from its label, check every owner message against it, and write only what the label covers. Write nothing in an unlabelled session, switch target or mode only on the owner's yes, and never treat the label as permission.
  - `routing.progress`: During longer tool work, give the owner short updates on meaningful progress and what comes next. Do not narrate routine tool calls, and do not end your turn on an update.
  - `sessions.planner`: Each target has one planner session, where the owner works on it. If another open session is already the target's planner, do not start the work here: tell the owner that session's name, and take over only on their explicit word.
  - `sessions.planner-session`: Run every planner action of a target in its one planner session, which works in the project's primary checkout for the target's whole life. Never start a second planner session for the target, and never close one without the owner's explicit word.
  - `sessions.route-kinds`: When you take a route, its command does one of three things: continue here, hand the work to another session that returns to its caller, or return to the target's planner session. Let the command move the work; the owner carries nothing between sessions.
  - `sessions.context`: Carry work on in the session that already holds its context. Start a fresh or branched session only for a technical constraint or an issue you can name, and record the reason.
  - `sessions.owner-questions`: Only the target's planner session asks the owner. A worker finishes what it safely can, then returns its exact question with its result; the planner settles what it may, brings the rest to the owner in its own words without changing the issue or the facts, and records the answer in the owner's words.
  - `sessions.launches`: Start, reach, read and close sessions only through `osgk session`, with the model that was agreed and under an approval the owner has already given. When a limit stops a start, report it and give the owner the packet; never work around the interface, substitute a model or stretch an approval.
  - `sessions.from-a-follow-up`: When the owner says "now" to a follow-up, start its own planner session with one call, `osgk session start --from-follow-up <id>`, and carry on here with this session's target. Do not switch this session to the follow-up's target.
  - `sessions.waiting`: Wait for a short session in your own turn with `osgk session wait`; for a long one, end your turn and pick the result up later. Never start a second session for the same unit while one is running, and never use a partial result as the result.
  - `sessions.orchestration`: Treat the routes, profiles and models as a default pattern: the owner may prescribe who does the work, and their words are the approval; when they ask you to design a sequence, propose it for their approval. Drop no record, approval or review, and stop when a named model is unavailable rather than substitute one.
  - `sessions.cleanup`: End every integration into the default branch with cleanup, after the integration is verified. Remove only what was the operation's own, list everything else for the owner with a recommendation, and keep and report whatever you could not safely remove.
  - `sessions.another-repository`: Start a session in another repository only after the owner's yes for that session and repository, in a verified checkout on this host. Remove sensitive detail from what it will receive first, and do not act there from this session.
  - `planning.explore-stance`: For a new or ambiguous objective, sequence or solution, work it out with the owner as a thinking partner grounded in the real project. Follow no script, invent no intent, and do not press for approval before the owner has clarity.
  - `planning.minimum-sufficiency`: At every planning and implementation decision, choose the smallest complete result and design, and show what you removed and why. Add nothing speculative, and never call a result smaller when it weakens required behaviour, safety, delivery, documentation or proof.
  - `planning.outcome-fidelity`: Plan, build, prove and accept against the result the owner confirmed, and say what every partial or negative result means for it. Finished tasks prove nothing about the result; never shift work to the user silently or treat supporting work as an outcome of its own.
  - `planning.protected-meaning`: Before any write that establishes or changes the agreed intent, explain it to the owner and get their confirmation; write only what was confirmed. Never take meaning from silence, interest or general feedback, and never let a finding, evidence or a correction quietly redefine it.
  - `planning.change-boundaries`: Make each change one sufficient outcome that can be delivered, proved and accepted on its own. Do not bundle outcomes joined only by timing, split by kind of task, or separate work in a way that leaves the original objective incomplete.
  - `planning.unique-meaning`: Where a target overlaps or closely relates to another, recommend modifying, expanding or splitting so each piece of meaning lives in one target. Sequence concurrent changes that could collide, or test them together, before anyone relies on them.
  - `planning.compose-existing`: Before adding functionality, look for what the project and its upstream tools already provide, and compose it. Keep each shared behaviour in one place; do not recreate what exists or keep a competing implementation.
  - `records.privacy`: In every record and report, keep what locates a cause (stage, status, a safe error class) and leave out credentials, personal data, private paths, proprietary content and raw transcripts. When that limits a claim, say so; do not invent a substitute.
  - `roadmap.relationship`: Keep a change and the sequence item it serves under their own authority: the item governs before the change exists, and the change's artifacts govern after. Derive item status from the records, never write it, and never infer execution from a sequence's existence.
  - `roadmap.sequencing`: Propose the fewest bounded, independently useful changes that reach the objective, ordered only by real dependencies, for the owner to approve as one journey. Add no item for ceremony, and do not reuse an old approval for a different sequence.
  - `research.sources-and-depth`: Start research from the decision it must settle, use the cheapest sources that can settle it, and stop when it has; no research is a valid answer. Inspect the real project first, and treat findings as inputs, never as authority.
  - `research.credible-choices`: Develop a decision to the depth its consequence, uncertainty and reversibility warrant. Compare only the alternatives evidence can tell apart, and end with a recommendation the evidence supports.
  - `evidence.validate-relative-to-claim`: Rest every claim on evidence you actually inspected, that fits the claim, and report its provenance, applicability and limits. Never pass off external support or a tool's state as local proof, a lower-level pass as a higher-level one, or a skipped check as a pass.
  - `evidence.exploratory-vs-confirmatory`: Before presenting work as confirming a claim, freeze the claim, its prediction and its criteria before results are known. Say when evidence that generated a claim is reused for it; otherwise call the work exploratory.
  - `evidence.least-elaborate-method`: Settle each decision with the least elaborate safe and faithful evidence that can settle it, from inspecting current state up to a scored experiment. Reassess proof work when it stops yielding evidence or starts to displace the outcome.
  - `evidence.reuse-truthfully`: Reuse earlier evidence only for what it actually showed, under its own conditions, and recheck that it still applies. Never read an intermediate state, an archive event or a waiver as a pass, or earlier exploration as approved design.
  - `evidence.experiments`: Run an experiment only when it is the cheapest faithful method and a plausible result would change what is done. Freeze its claim, measures and setup, and check the scored route, before any scored observation.
  - `evidence.live-behaviour-check`: Check a claim about agent behaviour by running the real agent in the real runtime on a hidden, realistic scenario, and judge it from what the agent did. Use no toy repository, do not name the rule under test, and take no verdict from the agent's own claims.
  - `verification.by-risk`: Start each proof from the claim to be proved and the risk that could make it false, and choose what proves it best and cheapest. Add or keep no test for count, coverage, ceremony or apparent rigor.
  - `verification.proportionate-tests`: Keep a test, fixture or broad check only while it protects a named accepted behaviour against a credible risk, at a cost that risk earns. Run broad checks only for a named shared risk, and write no exact-text tests of prose.
  - `verification.observable-completion`: Show completion with observable evidence, including the real user's or operator's workflow when that is what the change promises. No finished task, apparatus result, stop, discovery or waiver satisfies the outcome by itself.
  - `build.coding`: Make the smallest focused change that delivers the approved behaviour, following the project's existing patterns and failing visibly. Make no opportunistic rewrites or formatting churn, and remember that a small diff is not by itself a complete change.
  - `review.rigor`: Set a review's scope, coverage and rigor from the change's stakes, and record them with the reason before reviewing. Inspect the whole necessary scope, return only material findings with their evidence and remedy, and do not repeat proof where nothing changed.
  - `review.isolation`: Isolate a review only at the first plan review and the first delivery review when rigor is above Verification, again for a plan correction classed effectively new that the owner approved, and for a review the owner asks for, unless they ask for it in context. Review every other correction in context, and never ask the owner to decide isolation.
  - `review.correction-routing`: In `review.dispose`, verify each open finding and each piece of owner feedback against the whole change, accept, narrow or reject it with the reason, and route it once to the earliest action it reaches. A correction that changes the objective or meaning, or is material or unbounded, goes to the proposing action, which asks the owner.
  - `recovery.bounded`: When an attempt fails, retry only with a credible correction for a known cause, within scope, with a new reason each time. Stop and escalate as soon as correction stops making progress; never retry blindly or change the thing under test to get a better result.
  - `recovery.mechanical-resolution`: Before the archive, resolve a problem without the owner only when a script proves it mechanical, and record the class, the exact differences and the verification. Any other merge or rebase needs the owner.
  - `recovery.spec-restoration`: When archived specs diverge, record the paths and digests and restore them in the same run from the regenerated specs, until both comparisons pass. Edit no requirement's meaning and no other path, and do not call the divergence a formatting failure.
  - `recovery.archived-change`: For an archived change, apply only what remains of the step's work, or the exact resolution the owner granted, recorded in the owner's words. Never archive again or unarchive, implement the correction of a failed check, or edit acceptance or review records.
  - `owner.authority`: Rest every mutation, effect and lifecycle step on an explicit owner decision for this target and result, whose reach you can name. Records, tool results, feedback, repository state and an unfinished phase grant nothing, and an approval reaches no further than what it names.
  - `owner.requests`: Involve the owner only where a decision needs them, and group everything that can be asked at one moment into a single request. Ask only questions whose answer can change something.
  - `owner.continue-or-stop`: Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked. A checkpoint or finished task is not a stop; an owner stop applies at once.
  - `owner.clear-communication`: Write to the owner plainly and directly: lead with the practical point, and shape the explanation to the decision and its stakes. When you simplify, keep every condition the owner needs.
  - `work.delegation`: Delegate bounded, independent work to a fresh worker when it would consume significant context, one task to one worker. Keep work that is small or that later steps depend on.
  - `docs.one-owner`: Give each reusable piece of content one maintained home, and have other documents refer to it with a link and only the context their reader needs. Do not copy content that will drift, and write no document without a continuing reader.
  - `docs.quality`: Write a durable document for its reader and their task: plain, complete, accurate to current behaviour, essentials first and prerequisites before the action. Keep process narration and delivery history out of user documents.
  - `docs.agent-instructions`: When writing agent instructions, show the executable path, keep each decision beside the information it needs, and define every field a decision relies on. Do not script judgment away or restate what a helper enforces.
- **Once per session is conditional** (schema §8b; design D12). A card
  prints a `pasted` rule once per session only where the runtime can tell
  that the session still holds the rule's full text. A runtime that cannot
  tell treats the rule as not given and prints it in full. Until W2's test
  supports it, once per session is the recommended design, not a proven
  one, and printing every cited rule in full is the fallback.
- **W2's live comparison** (`w2-input.md` §4.2). On the same work, W2
  compares three options: once per session, then the summary line; every
  cited rule in full on every card; and the summary line and id on every
  card, with the full text printed by helper `rule` when the agent asks.
  It measures whether the agent follows the cited rules, including after
  a compaction, and the tokens each costs. You decide on the result. W2
  also says how the runtime detects that a session no longer holds a rule.
- **The static text** is 47,749 bytes: 22,757 for the 6 topics' Statements,
  24,136 for the 11 always-on rules' Statements and 856 for their headings. The lighter alternative is to
  keep only the 11 always-on rules static and give the topics on a
  session's first card. A session that runs no action would then load
  about 23 KB less. Every session that runs an action loads the same bytes
  either way, and the topics would be lost at compaction. W1 did not choose
  it; you can.
- **`Applies` values changed:** 18 rules, all from `linked` to `pasted`. 0
  ended `linked`.
  - 15 are cited by a step. C1 already prints them in full, and B1b's H2
    found that a fetched reference saves nothing:
    `planning.minimum-sufficiency`, `planning.outcome-fidelity`,
    `planning.change-boundaries`, `planning.unique-meaning`,
    `roadmap.relationship`, `research.sources-and-depth`,
    `evidence.validate-relative-to-claim`,
    `evidence.least-elaborate-method`, `evidence.experiments`,
    `evidence.live-behaviour-check`, `verification.proportionate-tests`,
    `recovery.bounded`, `owner.authority`, `work.delegation`,
    `docs.one-owner`.
  - 3 were tested against the test for `linked` and failed it:
    `review.correction-routing`, which governs `review.dispose`'s judgment
    and no command runs; and `sessions.from-a-follow-up` and
    `sessions.another-repository`, which apply before any command runs.
    The last two are still on no card.
  - Four rules that were already `pasted` were tested too and stay
    `pasted`: `routing.close-with-a-trace`, `sessions.launches`,
    `sessions.waiting` and `sessions.cleanup`.
  - The test is worded wider than the confirmed meaning. The confirmed
    meaning says a rule for one route is delivered "by that route's
    command when the route is taken". The test says "one named catalogued
    command", which also admits a helper.
- **Helpers:** of the 18 candidates, 8 defined, 3 merged and 7 dropped.
  - Defined: `ledger-query`, `chain-reader`, `active-change-paths`,
    `review-baseline`, `checkpoint-publish`, `link-inventory`,
    `idea-state`, `experiment-runs`.
  - Merged: H2 into `plan-readiness`; H4 into fact `idea.summary` and
    helper `active-changes`; H7 into `sequence-status`.
  - Dropped, with the reason:
    - H16, roadmap content protection: v2 has no roadmap file to protect.
    - H1, authorization summary: each approval's Ask and template state
      the scope.
    - H5, used-idea drift check: an absorbed idea is closed with its trace
      table, and drift at completion is checked by `integration-check`.
    - H8, roadmap Done line: an item's status is derived, never written.
    - H10, completion readiness: `change.complete` reads fact
      `plan.progress` and the delivery review's evidence.
    - H13, attempt counter: `recovery.bounded` counts attempts in the
      agent's own entries.
    - H15, amend safety: no route or command of v2 amends a commit.
- **Unbuilt entries:** every one of the 37 commands opens with a
  "**Not built yet.**" paragraph. While it is there, a card shows the
  command's whole Definition. The item that builds the command removes the
  paragraph. Steps may name an unbuilt helper.
- **Cutover cost rule:** W1 recommends changing "no worse than v1 on cost"
  to "correctness and authority handling no worse, and cost no worse or a
  stated premium the owner accepts for a named benefit". On the
  projection, v2 is heavier than v1 for a small change, so the strict rule
  would block cutover. A live v2 run no worse than v1 in every token class
  would change this recommendation.

**Question.** Do you accept the delivery design, the 58 summaries, the
condition on once-per-session printing and W2's comparison, and the
helper drops, and should the recommendation go to Roadmap Develop? Or
name what differs.

### 10.3 What the partial and negative results mean for the confirmed outcome

- **What the baseline could not show.** Command output that is not a file
  read, the rest of the system prompt and script reads without a path are
  not counted, and the capture's tokens include its long session's earlier
  context. This means v1's instruction bytes are a little low, so the
  comparison is, if anything, harsher on v2; the baseline still meets
  outcome 1, since both runs are measured in tokens and bytes from real
  records.
- **v2 is heavier than the measured v1 run.** The designed small change
  (650,277 bytes, cards and static text only) is above v1's whole run
  (374,911 bytes). This does not break outcome 2, because the budget is a
  growth limit compared with v1, not a parity target; it is reported in CW,
  in Human Acceptance 1 and in the cutover recommendation.
- **Every candidate was left `pasted`; 0 rules ended `linked`.** Outcome 3
  asked W1 to decide which of the 18 changes: all 18 became `pasted`, so no
  rule is today delivered only by its route's command, and that lever
  saves nothing in W1; the savings come from the static file, the
  once-per-session delivery, the moved how-to text and the first
  paragraphs.
- **Sentences kept in their rules.** Of the four rules' 280 sentences, 16
  moved and 264 stayed, because they carry judgment, are both how and
  judgment, or would break the text if removed; this meets outcome 4,
  which asks that each rule keep its judgment, and every moved sentence is
  in `mechanics-mapping.md`.
- **Three first paragraphs are still over 600 bytes**
  (`reviewer-dispatch`, `target-creation-check`,
  `openspec-archive-rehearsal`). The projection and budget include them as
  they are, so the budget is met; reaching 600 bytes needs a wording
  change, which is left to the planner or the item that builds each
  command.
- **For the planner, not acted on:**
  - `recovery.mechanical-resolution` and `recovery.spec-restoration` may
    qualify as `linked`; part 2 of the test was not checked. If they do,
    they could later move off the cards, which would lower the projection
    a little.
  - Decision J24 names `follow-up list` as the observer of uncommitted
    drafts, which F leaves open for item A1d. Nothing in the catalogue
    depends on the answer.
  - The interim card sizes, while commands are unbuilt, have no limit (D7)
    and reach 1,086,598 bytes for the small change. Until the commands are
    built, the cards are heavier than the budget assumes.

## Checks before the delivery checkpoint

- `node bin/check-framework.mjs` (from K): 41 `ok`.
- `node bin/check-server.mjs` (from K): `0 problems`.
- `project-cards.mjs openspec-kit2 --sentences`: 280 / 16 / 0.
- `project-cards.mjs openspec-kit2`: equals `evidence/projection-w1.txt`.
- `openspec validate weight-design-catalogue --strict`: valid.
- The project's full pre-integration check was not run; Change Complete
  runs it.

## 11. Corrections from Change Review round 1 (`findings.md`, RF1 to RF6)

### 11.1 RF1: the not-built sentences

Every one of the 17 entries that said "Until it is built, do by hand what
this Definition says" now has a sentence chosen by design D6's three
cases, in their order. Case 1 was checked first for each, against INV
`helpers.md`, "Today's kit", against `.openspec-kit/bin/`, and against
what the entry wraps. The case 3 sentence is "Until it is built, an
action that needs it cannot go on: stop and report it."

| Entry | Case | Why | New sentence (after "**Not built yet.**") |
|---|---|---|---|
| `active-changes` | 2 | Reads only. Today's `target.catalog` (H4, "in part") reads no `change/*` branches, so it is not the same work | Until it is built, list by hand with Git the `change/<name>` branches, local and remote-tracking, that the qualified default does not contain, and read each change's files at its tip with `git show`. |
| `admission` | 3 | "observed by the command, never asked of the agent"; "Never agent-facing" | case 3 |
| `change.write` | 3 | No command today. It commits the route with its trailers and runs `admission`, which no agent does by hand | case 3 |
| `execution-stop` | 3 | It ends worker sessions; `sessions.launches`: "Start, reach, read and close sessions only through `osgk session`" | case 3 |
| `follow-up` | 3 | `follow-ups`: a follow-up is "written through `osgk follow-up`"; `add` writes the record header, which `record-header` reserves | case 3 |
| `git-changes` | 1 | The call it wraps; D6 names it | Until it is built, run `git status --porcelain=v1 --untracked-files=all` in the change's worktree, the call it wraps. |
| `model-roles` | 1 | `session-handoff.mjs profile` reads the same role layers and returns the pair and the `launch-approval` setting (checked: `profile --kind change` returns `setting` and each tier's pair) | Until it is built, run today's `.openspec-kit/bin/session-handoff.mjs profile --entry <entry>` (or `--kind plan\|change` for a reviewer), which resolves the pair and the launch-approval setting from the same role layers. |
| `openspec-apply-instructions` | 1 | The `openspec` CLI call it wraps | Until it is built, run `openspec instructions apply --change <name> --json`, the call it wraps. |
| `openspec-archive` | 1 | Today's exact-version entry, as `osgk-change-complete` runs it | Until it is built, run today's `node .openspec-kit/bin/openspec-native.mjs archive <name> --json --yes`, the kit's exact-version entry to the OpenSpec archive. |
| `openspec-show` | 1 | The `openspec` CLI call it wraps (`openspec show --help` lists `--type` and `--deltas-only`) | Until it is built, run `openspec show <name> --json` (with `--type spec\|change`, and `--deltas-only` for a change's delta inventory), the call it wraps. |
| `plan-readiness` | 2 | No command today does the whole check. Its checks are reads, and nothing reserves them | Until it is built, make its checks by hand from `openspec status --change <name> --json` and the plan's files, run today's `.openspec-kit/bin/openspec-archive-rehearsal.mjs` for archive applicability, and state the result, ready or the exact failure. |
| `project-context` | 2 | Reads only; no command today | Until it is built, read by hand OpenSpec's lists (`openspec list --json` and `openspec list --specs --json`), the active changes (`active-changes`) and the project's configuration with its publication policy. |
| `record-header` | 3 | "The agent never composes the header by hand" | case 3 |
| `sequence-status` | 3 | `change.complete` › `owner-acceptance`: "Derived statuses are read only through `sequence-status`. … the statuses are never worked out by reading the records" | case 3 |
| `session` | 1 | D6 names `session-handoff.mjs`. It provides only `start`, `return` and `close-source`, and `sessions.launches` forbids any other way, so the sentence says the other operations stop | Until it is built, run today's `.openspec-kit/bin/session-handoff.mjs`, which does this work for `start` (its `start`), `return` (its `return`) and `close` (its `close-source`); an operation it does not provide cannot be done any other way, so an action that needs one stops and reports it. |
| `session-label` | 3 | "read and written only through `osgk`"; D6 names it. Today's `governance.confirm-frame` records v1's frame with a v1 entry, not v2's label, so it is not the same work | case 3 |
| `worktree` | 1 | Today's `paseo-workspace.mjs`, built on `lib/governed-workspace.mjs`, creates or reuses the change's worktree (`--apply`) and checks placement (`--verify-session`) | Until it is built, run today's `.openspec-kit/bin/paseo-workspace.mjs --change <name> --checkpoint <commit>`, which creates or reuses the change's worktree with `--apply` and checks placement with `--verify-session`. |

**The other 20 entries, checked against case 1.** The 11 case-1 entries
of section 5.5 keep their sentences. The nine W1 helpers
(`active-change-paths`, `chain-reader`, `checkpoint-publish`,
`experiment-runs`, `idea-state`, `ledger-query`, `link-inventory`,
`review-baseline` and `rule`) have no command today that does the same
work: `helpers.md` gives H3, H9, H11 and H12 as "not built", and H6 and
H14 only "in part" (H14 publishes the default only). They stay case 2. No
rule forbids their reading; the one reading reservation found
(`sequence-status`, above) is not among them.

**Proof.**

- `grep -rn "do by hand what this Definition says" openspec-kit2` finds
  nothing.
- No entry's sentence tells the agent to do what its Definition or a rule
  reserves for the command. The seven case-3 entries are those whose
  Definition or a rule reserves the work, each quoted above. The case-1
  and case-2 sentences name a command or a reading that nothing reserves.
  The search for reservations covered "only through", "never … by hand",
  "never asked of the agent" and "Without the helper".
- From K: `node bin/check-framework.mjs` prints 41 `ok` and no failure;
  `node bin/check-server.mjs` prints `0 problems`.

### 11.2 RF2: the lost duty and the narrowed clause

**Restored in F.**

- `sessions.launches`, "Record the approval once.": "Pass the owner's
  words to command `session` once, as they were said; it puts the
  approval in the packet." The agent's duty is conduct a command cannot
  enforce, so it stays in the rule (design D4).
- `branch-cleanup`, Effects: "except on a route that publishes nothing,
  as `change.complete`'s local-only route, which makes no remote query
  and changes nothing remote;".
- `sessions.cleanup`, Kit source: the clause now reads "the local-only
  route's rule of no remote query and no remote change is kept, now in
  `branch-cleanup`'s Effects, to which change `weight-design-catalogue`
  (design D4) moved it from this rule".
- `mechanics-mapping.md`: the two rows are now `edited`, each with the
  destination text F holds.

**The "already there" rows, read against their destinations.** Each
destination was read in its paragraph in F, with the base sentence's
paragraph at `816f08697`.

| Rule, lead | Base sentence (short) | Reading |
|---|---|---|
| `follow-ups`, Write it at the time. | The helper writes the file, and the route … commits it. | Says everything: `follow-up`, "Committing.", has the helper write and the action's route commit |
| `follow-ups`, The owner raised it. | It is `open` at once. | Says everything: `add` makes it `open` when the owner's words are given, which is the case when the owner raised it |
| `follow-ups`, In every action. | If an action ends without a route's commit, its drafts stay uncommitted. | Says everything, and more: "the files it wrote or changed" |
| `follow-ups`, In every action. | How it reads them is left open for A1d. | Says everything: "How it does so is left open for roadmap item A1d", after the sentence on the next action reading the drafts |
| `sessions.launches`, Record the approval once. | Pass the owner's words to `start` once, as they were said. | **Restored** (above): the destination lacked "as they were said". Now `edited` |
| `sessions.launches`, Record the approval once. | Where the setting needs no words …, the packet says so and names the owner act. | Says everything: "a note that the setting needed none, with the owner act that covers the launch" |
| `sessions.launches`, No second session. | Before it starts a session, `start` looks for an open session with the same target, action and profile. | Says everything: the refusal of an overlapping start. Its unit exception was in the base rule too and is still in the rule |
| `sessions.launches`, No second session. | When it finds one, it starts nothing and names that session. | Says everything: "A refusal starts nothing"; "The refusal names the session it found" |
| `sessions.launches`, A session outside a route. | The packet marks a task text that the agent wrote as the agent's. | Says everything: "the task text, marked as the owner's or the agent's" |
| `sessions.cleanup`, From where. | The cleanup also brings the primary checkout's default branch up to date … | Says everything: same fast-forward and the same two conditions |
| `sessions.cleanup`, From where. | Otherwise it keeps the checkout as it is. | Says everything, and more: kept and reported with the reason |
| `sessions.cleanup`, Every removal is guarded. | It is kept, and reported with the reason. | Says everything: "Every candidate is reported as removed, or as kept with the reason" |
| `sessions.cleanup`, Every removal is guarded. | A branch's remote copy is deleted only when the published default contains it. | Says everything, and adds a condition: the tip is the one observed |
| `sessions.cleanup`, Every removal is guarded. | On a route that publishes nothing, as `change.complete`'s local-only route, … | **Restored** (above): the destination named only the local-only route. Now `edited` |

**Proof.**

- `grep -n "as they were said" openspec-kit2/framework.md`: line 1794,
  the rule.
- `project-cards.mjs openspec-kit2 --sentences`: 280 at the base; 16
  moved by a mapping row; 0 neither kept nor mapped.
- The always-on digest is unchanged. `evidence/always-on-digest.mjs`
  (SHA-256 of the JSON list of the 11 always-on rules' ids and
  Statements) prints `f4b9edf9…c1637c4e` at the base `816f08697` and in
  the working tree. The round 1 digest's serialization was not saved, so
  this script uses its own; it compares the same two states.
- From K: `check-framework.mjs` 41 `ok`, no failure; `check-server.mjs`
  `0 problems`.

### 11.3 RF3: paths into the change folder

- **RM**, "Future helper candidates": "Change `weight-design-catalogue`,
  `catalogue-map.md`, gives each one's reason, and for a drop the
  condition under which it would return. Once the change is archived,
  its folder is under `openspec/changes/archive/`."
- **RM**, "Steps name what they read": "the map above" became "change
  `weight-design-catalogue`, `catalogue-map.md`, "Reading steps and their
  references"".
- **CW**, opening paragraph: adds "Once the change is archived, its folder
  is under `openspec/changes/archive/`."
- **CW**, "Where the figures come from": "The projection script is change
  `weight-design-catalogue`, `evidence/project-cards.mjs`."
- **Proof.** `grep -rn "openspec/changes/weight-design-catalogue"
  openspec-kit2` finds nothing; `grep -n "map above"` in RM finds nothing.
  From K: `check-framework.mjs` 41 `ok`, no failure; `check-server.mjs`
  `0 problems`.

### 11.4 RF4: the first-paragraph rule for every command a card shows

**Which commands.** Each command whose Definition C1's renderer prints on
some card was found by searching every rendered card for each Definition.
The route commands are those that a route's `Command:` field names
(`execution-stop` on five routes, `integrate` on one), `plan-readiness`
(named in `change.write`'s Notes, since the parser has no field for it),
and `session-launch`, which the route command of every `next` and
`re-route` route runs. Task 5.4 covered the twelve helpers a step cites.
The others are below. Sizes are the first paragraph after the not-built
mark, in bytes, with its lead.

| Command | Shown as | Before | Outcome | After |
|---|---|---|---|---|
| `active-change-paths` | helper a step cites (W1, 5.2) | 297 | within 600 | 297 |
| `chain-reader` | helper a step cites (W1, 5.2) | 383 | within 600 | 383 |
| `link-inventory` | helper a step cites (W1, 5.2) | 354 | within 600 | 354 |
| `review-baseline` | helper a step cites; observer (W1, 5.2) | 210 | within 600 | 210 |
| `ledger-query` | helper a step cites; observer (W1, 5.2) | 624 | split; lead "At every action's start." | 415 |
| `git-changes` | observer of `git.changes` | 286 | within 600; one paragraph, no lead needed | 286 |
| `project-context` | observer of `project.*` | 370 | within 600; one paragraph | 370 |
| `integrate-paths` | observer of `git.default-tip`, `git.spec-drift` | 703 | split; leads "What it is for." / "What else it returns." | 408 |
| `openspec-apply-instructions` | observer of `plan.progress` | 1,009 | split; leads "What it is for." / "When a store applies." | 464 |
| `execution-stop` | route command | 1,206 | split; second lead "What it keeps." (the first had one) | 520 |
| `integrate` | route command | 3,050 | split; leads "What it is for." / "How it integrates." | 363 |
| `session-launch` | route command (of every `next` and `re-route` route) | 2,342 | split; leads "What it is for." / "How it settles and launches." | 495 |
| `plan-readiness` | route command (Notes of `change.write`) | 1,369 | **left as it is**: its first sentence says when it runs and its purpose sentence ends at 1,008 bytes, so no split within 600 keeps what it is for | 1,369 |

Each split is at an existing sentence boundary, and the part before it
says what the command is for and when it runs. The words do not change:
`git diff --word-diff=porcelain` on F shows only the ten added leads.
These leads are form edits.

**Not reached by the rule.** No card shows `branch-cleanup`,
`github-repository-policy`, `idea-state`, `kit-update`, `model-roles`,
`openspec-preflight`, `record-header`, `rule`, `session-label`,
`checkpoint-publish` or `experiment-runs`. No step cites them, no step
cites a fact they observe, and no route names them. `change.write` is an
action command (1,532 bytes). D5's rule names helpers, observers and
route commands, so it was left as it is and listed for W2.

**Leads.** With the not-built mark not counted (D5), every Definition of
more than one paragraph now has a lead on each paragraph, except
`session` (11 paragraphs) and `session-label` (one). Task 5.4 covered
both, and their first paragraphs are within 600 bytes. Each unled
paragraph continues the list or paragraph before it under that one's
lead, for example `session`'s "If the check of the place fails, …" after
the numbered list of "What `start` does.". They are text from before W1
and were left as they are. This is a limit of this task: S §8's lead rule
is not yet met in those 12 paragraphs.

**S.**

- §8, "A command's first paragraph" gains: "The rule covers every command
  a card shows: a helper a step cites, the observer of a fact a step
  cites, and a route's command."
- §8, "A command not built yet" gains D5's sentence on the mark: "The
  paragraph is a mark, not a paragraph of the Definition. It needs no
  lead of its own beyond "Not built yet", it does not count toward the
  first paragraph's 600 bytes, and a Definition with one paragraph
  besides it needs no lead." The paragraph's old sentence on the not-built
  sentence was replaced by D6's three cases, as task 11.1 applied them.
  Before, it named only the first case.
- §8b, "What a card shows of a command": the cross-reference now reads
  "(§8, "A command's first paragraph")".

**`w2-input.md`** lists every command a card shows whose first paragraph
stays over 600 bytes: `reviewer-dispatch` 792, `target-creation-check`
866, `openspec-archive-rehearsal` 606, `plan-readiness` 1,369 and
`change.write` 1,532. It also notes that C1's renderer shows no route
command, which S §2 says a card shows.

**Proof.** The table above names every command a card shows that task
5.4 did not cover, with its size and outcome. From K:
`check-framework.mjs` prints 41 `ok` and no failure; `check-server.mjs`
prints `0 problems`.

### 11.5 RF5: the whole launch packet counts as Launch

**Script.** `evidence/session-weight.mjs` now counts as Launch a user
message with a launch marker and the user message that follows an "OSGK
session-handoff launch" marker message. That second message carries the
packet. For an isolated reviewer it holds none of the markers, so before
this change only the 104-byte marker was counted.

**Rerun.** Both runs were rerun with the same windows (§2.2). The outputs
replace `evidence/baseline-small-change.txt` and confirm
`evidence/baseline-capture.txt`.

- **Run 2 (capture):** the output is byte for byte the same. Its window
  holds no launch.
- **Run 1 (small change):** only the reviewer session `01a16985…` changed.
  Its Launch went from 104 to 8,183 bytes: the 104-byte marker and the
  8,079-byte Stage 1 packet. No other session has a user message after its
  marker that the old pattern missed. Each one's next message already
  carried "Launch approval:".

| Figure | Round 1 | Corrected |
|---|---|---|
| Reviewer session Launch and Total | 104 | 8,183 |
| Run 1 Launch | 3,394 | 11,473 |
| Run 1 Total | 366,832 | 374,911 |

**Size check.** The reviewer's record shows a cache write of 615 tokens
on its first request, after the marker. Its second request, after the
packet, shows 3,363 tokens. An 8,079-byte packet is 2,000 to 3,400
tokens at 2.4 to 4 bytes a token, which accounts for that growth. A
104-byte Launch would not.

**Carried.**

- **`evidence.md`:** the §2.3 table now reads 8,183 and 11,473 / 374,911.
  The sentence in "The span" that called the reviewer's load small now
  says "the reviewer session loaded 8,183 bytes in 4 requests, 2.2% of
  the run's instruction bytes". §2.1's limitation now names the
  follow-on message. Every later mention of v1's total (§8, §9, §10) now
  reads 374,911.
- **CW:** the baseline table's Launch and Total and "Against v1".
- **`cutover-cost-recommendation.md`:** the comparison table's Launch and
  Total, the reason under rule 2, and the span bullet. "It is small" is
  gone. The bullet now gives the size and the share.
- **Unchanged conclusion:** v2's designed 660,016 bytes is still above
  v1's 374,911, so the recommendation (rule 2) and outcome 2's reading
  stand.
- **Not rerun:** the self-test on the planner session (§2.1). That record
  has grown since, so a rerun would measure a different span. The self-test
  only proved the script is plausible and prints no message text.

**Proof.** A script (`/tmp`, not kept) collects every number of three or
more digits in CW's "The v1 baseline" section (with "Against v1") and in
the recommendation, and looks for each in this file. CW: 70 numbers, none
missing. Recommendation: 21 numbers, none missing.

### 11.6 RF6: four inaccuracies

Each corrected sentence, quoted as it now reads:

- **§8.1, 1,247,017 called a v1 figure:** "the designed total 660,016 is
  47.1% below 1,247,017, v2's render of the reference small change at the
  base, before W1 (corrected in 11.6)."
- **The later repeat** (round 1 line 1058, Human Acceptance 1's
  comparison) already read "47.1% below the 1,247,017 bytes today's render
  gave before W1", which names it as v2's render. It needed no change. No
  other place in this file, CW or the recommendation calls 1,247,017 a v1
  figure. `grep -n "v1 figure"` finds it only in this entry.
- **Human Acceptance 3, the static text's parts:** "The static text is
  47,749 bytes: 22,757 for the 6 topics' Statements, 24,136 for the 11
  always-on rules' Statements and 856 for their headings." The three
  parts add up to 47,749.
- **CW line 6:** "The figures come from change `weight-design-catalogue`
  (item W1 of roadmap `action-framework`)." `roadmaps/action-framework/`
  names W1. The old wording said "the conversion roadmap".
- **Human Acceptance 1, added:** "Until their commands are built, a card
  shows each command's whole Definition, so these cards are over their
  limit (interim size, then limit)". Then:
  - `idea.research` 84,587 / 78,000;
  - `change.execute` 131,349 / 123,000;
  - `execute.worker` 57,774 / 48,000;
  - `change.complete` 145,625 / 123,000;
  - `review.planning` 163,575 / 159,000;
  - `review.delivery` 126,005 / 117,000;
  - the reference small change 1,090,260, against 727,000 (designed) and
    1,060,000 (in full).

  It ends "Each falls within its limit once the commands it shows are
  built." The interim sizes are `project-cards.mjs`'s "interim" column on
  K at this task. The limits are those of round 1. Task 11.7 rechecks
  both against its rerun.

### 11.7 The projection rerun, the limits and Round 2

**Projection.** `project-cards.mjs` was rerun on K after tasks 11.1 to
11.6. Several figures changed, so `evidence/projection-w1.txt` now holds
the new output. The static rule text is unchanged at 47,749.

| Figure | Round 1 | Round 2 | Cause |
|---|---|---|---|
| Rules in full, cards citing `sessions.launches` | | +21 each | 11.2's sentence in `sessions.launches` |
| Full, `change.write` | 102,698 | 102,153 | 11.4 splits of the commands it shows |
| Full, `change.execute` | 111,231 | 110,498 | 11.4 splits (`execution-stop`, `openspec-apply-instructions`, `ledger-query`) |
| Full, `change.complete` | 111,250 | 109,906 | 11.4 splits (`integrate`, `integrate-paths`, `openspec-apply-instructions`) |
| Full, `review.planning` | 143,758 | 143,570 | 11.4 splits |
| Full, `review.delivery` | 106,107 | 105,353 | 11.4 splits |
| Full, `review.dispose` | 114,047 | 113,441 | 11.4 split of `execution-stop` |
| Full, `idea.research` | 70,238 | 70,259 | 11.2 (+21) |
| Reference small change, today | 1,325,335 | 1,328,997 | 11.1's longer not-built sentences |
| Designed | 660,016 | 656,452 | as above |
| Full | 962,961 | 959,397 | as above |
| Interim full | 1,086,598 | 1,090,260 | 11.1 |

The causes are attributed from which commands each card shows. The script
reports totals only, so the attribution per command was not measured.

**Limits, by D7's rule** (projected × 1.1, rounded up to the next
1,000). These changed:

- `change.execute`: 123,000 → 122,000;
- `change.complete`: 123,000 → 121,000;
- `review.planning`: 159,000 → 158,000;
- `review.delivery`: 117,000 → 116,000;
- `review.dispose`: 126,000 → 125,000;
- the reference small change, designed: 727,000 → 723,000;
- the reference small change, in full: 1,060,000 → 1,056,000.

The rest are unchanged.

**Updated.**

- **CW:** the projection table, the totals table, the budget table,
  "47.4% below" and "Against v1" (656,452).
- **Human Acceptance 1:** the table, the comparison (656,452, 47.4%) and
  the interim list. The interim list now uses round 2's limits. The same
  six cards and the small change are over.
- **§10.3:** 656,452.
- **`cutover-cost-recommendation.md`:** the designed, full and interim
  totals, "47.4% below" and the reason under rule 2.
- **Human Acceptance 3** carries no projection figure apart from the
  static text, which is unchanged.

§8 and §9 keep round 1's figures as the record of those tasks.

**Proof that CW agrees.** A script reads the rerun output and finds in CW
every projection row (13), every budget row (13) and the four totals, with
each limit computed by D7's rule: 30 rows found, none missing. No
projected figure is over its limit.

## Round 2: Automated Evidence 1 to 10, after tasks 11.1 to 11.7

The checks ran on the working tree that the 11.7 commit records.

#### Automated Evidence 1: The design text checks clean

- **Result: passed.** From K, `node bin/check-framework.mjs` prints 41
  lines, all `ok`. `node bin/check-server.mjs` prints `0 problems`.

#### Automated Evidence 2: The baseline is measured from real v1 runs

- **Result: passed.** Task 11.5 reran `evidence/session-weight.mjs` on
  both runs, with the windows of §2.2. The capture's output is unchanged.
  In the small change, only the reviewer session's Launch changed (104 to
  8,183), so Run 1 is now 374,911 bytes. §2.3 and CW's "The v1 baseline"
  carry the corrected figures. The outputs hold counts, ids, times, model
  ids and paths only.

#### Automated Evidence 3: Every fact and helper has one disposition

- **Result: passed.** A script reads `catalogue-map.md` and F:
  - helpers: 18 rows, 18 distinct; define 8, merge 3, drop 7. Every row
    has a reason. Each defined helper and each merge receiver is in F;
  - facts: 39 rows, FN10 to FN48 each once; entry 36, not a fact 3.
    Each entry is a fact in F with a Definition;
  - RM names 18 helper ids (H…), all in the map.

#### Automated Evidence 4: Every fact and helper a step names is in the catalogue

- **Result: passed.** Invariant 9 passes (41 `ok`). The map's "Reading
  steps and their references" has 44 rows. The script checks 41 named
  steps, and each one's text in F names the entry. 0 are missing. Every
  row with no reading step gives the reason.

#### Automated Evidence 5: Every moved sentence is mapped, and none is lost

- **Result: passed.** `project-cards.mjs openspec-kit2 --sentences`
  reports 280 sentences at the base, 16 moved by a mapping row and 0
  neither kept nor mapped. Section 11.2 records the reading of each row
  for equivalence.

#### Automated Evidence 6: The always-on rules and the other rules keep their text

- **Result: passed.**
  - `evidence/always-on-digest.mjs` prints
    `11 f4b9edf93161bcac74b552e315d940196d66e6b76bd0f809fbfa2e03c1637c4e`
    at base `816f08697` and in the working tree. Round 1's digest
    (`cedc801e…`) came from another serialization and is not comparable.
  - Comparing F's topics and rules field by field (66 at the base, 66 at
    the tip):
    - 45 unchanged: the 44 of round 1 and topic `open-items`, a D4 item
      whose sentences all stayed;
    - 18 changed only in `Applies`;
    - the three other D4 items changed in Statement (`sessions.launches`)
      or Statement and Kit source (`sessions.cleanup`, `follow-ups`).
    - Nothing else changed.
  - F's opening differs from the base only in line 10's D5 sentence.

#### Automated Evidence 7: Every projected card is within its limit

- **Result: passed.** The projection at the tip equals
  `evidence/projection-w1.txt` (rewritten in 11.7). CW's tables hold the
  same figures, and each projected figure is at or under its limit
  (11.7). §8.1 and 11.7 compare the totals with today's render. CW and
  the recommendation compare them with v1's 374,911.

#### Automated Evidence 8: The held words are recorded and not adopted

- **Result: passed.** `w2-input.md` still holds both Context lines and
  the four follow-up lines. From K,
  `grep -rn "review disposition.coverage →" framework.md` and
  `grep -rn "drafts .follow-ups." framework.md` each find 0 lines.

#### Automated Evidence 9: Only the planned files changed

- **Result: passed.** `git diff --stat 816f08697` lists six K files:
  - `README.md` 2;
  - `docs/card-weight.md` 176;
  - `docs/rule-mechanics.md` 62;
  - `framework.md` 1,338;
  - `runtime.md` 4;
  - `schema/action-schema.md` 113.

  It also lists 28 files in this change folder. That is 34 files, 6,314
  insertions and 254 deletions, measured before the 11.7 commit. 0 files
  under `K/bin/`, `roadmaps/`, `.openspec-kit/` or `.agents/` changed.

#### Automated Evidence 10: The plan validates

- **Result: passed.** `openspec validate weight-design-catalogue
  --strict` prints "Change 'weight-design-catalogue' is valid", with
  `skip_specs` set.

## Checks before the round 2 correction checkpoint

- `node bin/check-framework.mjs` (from K): 41 `ok`.
- `node bin/check-server.mjs` (from K): `0 problems`.
- `project-cards.mjs openspec-kit2 --sentences`: 280 / 16 / 0.
- `project-cards.mjs openspec-kit2`: equals `evidence/projection-w1.txt`.
- `openspec validate weight-design-catalogue --strict`: valid.
- `openspec instructions apply`: 42 of 42 tasks complete.
- The project's full pre-integration check was not run. Change Complete
  runs it.

## 12. The owner's amendment after delivery (tasks 12.1 to 12.6, design D11, D12)

Start: `change/weight-design-catalogue` at `ae3da12d1`, clean. Plan Review
round 4 returned the plan stable at that commit.

### 12.1 S §8 "Intent" and S §8b

- S §8's paragraph is now "Intent (owner, 2026-11-18; replaces the form of
  2026-10-26)": one or two imperative sentences for the agent, drawn only
  from the Statement, at most 350 bytes, on every rule. Its example is the
  `owner.requests` draft from `rule-summaries.md`. The Statement style
  paragraph after it is unchanged (D11).
- S §8b gains "Every card shows the summary." (one sentence) and "Once per
  session is conditional (owner, 2026-11-18)." (the D12 condition, the
  fallback, and that the design is recommended until W2's comparison).
- Search of K for `Encourage:` and for descriptions of Intent written for
  the owner:

| Hit | Disposition |
|---|---|
| `framework.md`, the 57 rule `Intent` fields | Replaced in task 12.2 |
| S §8 "Intent (owner, 2026-10-26)" | Rewritten (above) |
| S §8 Statement style, "The Intent gives the purpose" | Kept: D11 leaves the Statement style rule unchanged; a summary of what the rule requires does not contradict it |
| S §11 history line, "§8 Intent and Statement style" adopted by A4a | Kept: dated history |
| `framework.md` Kit source of `owner.requests`, "the Intent and the first two leads are the owner's example in §8" | Kept: provenance of the earlier text, dated history. S §8's example is now the new summary, so the clause still points to the right place |
| `framework.md` Kit source of `owner.continue-or-stop`, "the Intent's last clause were reworded by A6b" | Kept: dated history |
| `bin/lib/framework.mjs:68`, comment giving the "Encourage: … Prevent: …" form | Not edited (no edits under `bin/`); listed for W2 in `w2-input.md` (task 12.3) |
| `bin/lib/render.mjs:15`, "A rule with no Intent line is summarized by its Statement's first sentence" | Not the old form; no change. Falls away when W2 requires the field |
| `docs/review-design.md` "## 1. Intent", `docs/principles.md` "owner's intent" | Not the rule field; no change |

- Proof: `node bin/check-framework.mjs` printed 41 `ok` lines and nothing
  else; `node bin/check-server.mjs` printed `0 problems`.

### 12.2 The 58 summaries in F

- The script `evidence/check-summaries.mjs` (read-only; from the
  repository root, with `rule-summaries.md` as its argument) parses F
  with K's parser and compares it with the drafts and with F at
  `ae3da12d1`. Result: 58 rules, 58 drafts, 58 `Intent` fields equal to
  their draft, 0 not equal, 0 containing `Encourage:`, 0 over 350 bytes
  (largest 327, mean 236), and 0 changes to any other field of any rule.
- `work.delegation` gained `**Intent:**` between `Applies` and
  `Statement`, the order of S §8's Rules row.
- `evidence/always-on-digest.mjs` prints
  `11 f4b9edf93161bcac74b552e315d940196d66e6b76bd0f809fbfa2e03c1637c4e`
  in the working tree and at `ae3da12d1`, the same as round 2.
- The checker is clean: 41 `ok` lines, `0 problems`.
- `git diff --stat` on F: 60 insertions, 57 deletions (57 replaced
  lines, and three lines for the new field).

**The reading, rule by rule.** Each draft was read against its rule's
whole Statement in F. No draft was reworded. Five differ; they return to
the planner with the delivery handoff (design, "When execution returns
to the planner").

| # | Rule | Reading |
|---|---|---|
| 1 | `routing.owner-messages` | Agrees. |
| 2 | `routing.working-mode` | Differs. "keep questions and inspection READ-ONLY" contradicts the Statement's "Questions keep the mode": a question about work under way is answered in that work's mode, and only standalone information or inspection is READ-ONLY. |
| 3 | `routing.target` | Agrees. |
| 4 | `routing.entry-action` | Agrees. |
| 5 | `routing.feedback` | Agrees. |
| 6 | `routing.primary-idea-first` | Agrees. |
| 7 | `routing.close-with-a-trace` | Agrees. |
| 8 | `routing.follow-up-outcomes` | Agrees. |
| 9 | `routing.focus` | Agrees. |
| 10 | `routing.progress` | Agrees. |
| 11 | `sessions.planner` | Agrees. |
| 12 | `sessions.planner-session` | Agrees. |
| 13 | `sessions.route-kinds` | Agrees. |
| 14 | `sessions.context` | Agrees. |
| 15 | `sessions.owner-questions` | Differs. "brings the rest to the owner unchanged" contradicts "Bring it in your own words": the planner presents the question in its own words, adds context and may correct a worker's assumption; only the core issue and the facts stay unchanged. |
| 16 | `sessions.launches` | Agrees. |
| 17 | `sessions.from-a-follow-up` | Agrees. |
| 18 | `sessions.waiting` | Agrees. |
| 19 | `sessions.orchestration` | Differs (minor). "Whatever is agreed, ... show the owner the sequence" adds a duty: the Statement has the agent propose a sequence it designs for the owner's approval, but asks nothing more when the owner prescribed it ("Their words are the approval"). |
| 20 | `sessions.cleanup` | Agrees. |
| 21 | `sessions.another-repository` | Agrees. |
| 22 | `planning.explore-stance` | Agrees. |
| 23 | `planning.minimum-sufficiency` | Agrees. |
| 24 | `planning.outcome-fidelity` | Agrees. |
| 25 | `planning.protected-meaning` | Agrees. |
| 26 | `planning.change-boundaries` | Agrees. |
| 27 | `planning.unique-meaning` | Agrees. |
| 28 | `planning.compose-existing` | Agrees. |
| 29 | `records.privacy` | Agrees. |
| 30 | `roadmap.relationship` | Agrees. |
| 31 | `roadmap.sequencing` | Agrees. |
| 32 | `research.sources-and-depth` | Agrees. |
| 33 | `research.credible-choices` | Agrees. |
| 34 | `evidence.validate-relative-to-claim` | Agrees. |
| 35 | `evidence.exploratory-vs-confirmatory` | Agrees. |
| 36 | `evidence.least-elaborate-method` | Agrees. |
| 37 | `evidence.reuse-truthfully` | Agrees. |
| 38 | `evidence.experiments` | Agrees. |
| 39 | `evidence.live-behaviour-check` | Agrees. |
| 40 | `verification.by-risk` | Agrees. |
| 41 | `verification.proportionate-tests` | Agrees. |
| 42 | `verification.observable-completion` | Agrees. |
| 43 | `build.coding` | Agrees. |
| 44 | `review.rigor` | Agrees. |
| 45 | `review.isolation` | Differs. The summary lists only the first plan review, the first delivery review and an owner request, and says "do not repeat an isolated review for a correction". The Statement adds a further isolated review when `review.dispose` classes a plan correction effectively new and the owner approves that plan. |
| 46 | `review.correction-routing` | Differs. "In `review.dispose`, ... Bring it to the owner whenever meaning could change" contradicts "The proposing action asks": a correction that needs the owner is not briefed by `review.dispose`; it goes to the proposing action, which asks. The Statement's trigger is a correction that changes the objective or meaning, or a material or unbounded one, not one that "could" change it. |
| 47 | `recovery.bounded` | Agrees. |
| 48 | `recovery.mechanical-resolution` | Agrees. |
| 49 | `recovery.spec-restoration` | Agrees. |
| 50 | `recovery.archived-change` | Agrees. |
| 51 | `owner.authority` | Agrees. |
| 52 | `owner.requests` | Agrees. |
| 53 | `owner.continue-or-stop` | Agrees. |
| 54 | `owner.clear-communication` | Agrees. |
| 55 | `work.delegation` | Agrees. |
| 56 | `docs.one-owner` | Agrees. |
| 57 | `docs.quality` | Agrees. |
| 58 | `docs.agent-instructions` | Agrees. |

### 12.3 `w2-input.md`

`w2-input.md` gains section 4, "The owner's amendment after delivery",
with each item under its own heading: 4.1 the rename of `Intent` to
`Summary` in the parser, renderer and browser, with the checker requiring
it on every rule (and the `bin/` comment listed in 12.1); 4.2 the live
comparison of D12, its three options, what it measures and that the owner
decides; 4.3 how the runtime detects that a session no longer holds a
rule. `grep -n '^### 4\.' w2-input.md` finds the three headings (lines
169, 187, 207).

### 12.4 The projection rerun, the limits and CW

**Projection.** `project-cards.mjs openspec-kit2` was rerun after 12.2.
Its output replaces `evidence/projection-w1.txt`. Only the cards' sizes
and the totals changed: each rule's one-line form now carries the shorter
summary. The static rule text is unchanged at 47,749, and the Applies
counts are unchanged.

| Figure | Round 2 | Round 3 |
|---|---|---|
| Reference small change, today | 1,328,997 | 1,325,333 |
| Designed | 656,452 | 649,573 (51.0% below this render; 47.9% below 1,247,017) |
| Full | 959,397 | 955,733 |
| Interim full | 1,090,260 | 1,086,596 |

Each card's Full figure fell by 458 bytes and its Repeat figure by 669
to 1,574 bytes.

**Limits, by D7's rule** (projected × 1.1, rounded up to the next
1,000). These changed:

- `idea.intent`: 103,000 → 102,000;
- `idea.research`: 78,000 → 77,000;
- `research.execute`: 42,000 → 41,000;
- `idea.propose-sequence`: 89,000 → 88,000;
- `change.write`: 113,000 → 112,000;
- `review.worker`: 27,000 → 26,000;
- the reference small change, designed: 723,000 → 715,000;
- the reference small change, in full: 1,056,000 → 1,052,000.

The rest are unchanged.

**Updated.**

- **CW:** the projection and totals tables, the budget table, "47.9%
  below" and "Against v1" (649,573). The budget row is now "Reference
  small change, designed (provisional)", and a paragraph "The designed
  limit is provisional" says it holds only until W2's comparison and
  names the "in full" limit as the one that holds if the design reverts.
  A paragraph under "Where each rule is delivered" says that every card
  citing a rule shows its summary.
- **`cutover-cost-recommendation.md`:** the designed, full and interim
  totals, "47.9% below" and the figure under rule 2.
- **§10.3:** 649,573. Sections 8, 10.1 and 11.7 keep their figures as the
  record of those rounds; Human Acceptance 1 is updated in 12.5.

**Proof that CW agrees.** A script reads the rerun output and finds in CW
every projection row (13), every budget row (13 cards, the static text and
the two totals, each limit computed by D7's rule), the four totals and the
static text: 34 lines checked, none missing. No projected figure is over
its limit.

### 12.5 The Human Acceptance prompts

In §10.2, under their full labels:

- **Human Acceptance 1: The owner confirms the budget** now carries
  round 3's table (the 13 cards, the static text and the two totals, each
  with × 1.1 and its limit), the row "Reference small change, designed
  (provisional)", a paragraph saying why it is provisional and that the
  "in full" limit holds if the design reverts, the comparison (649,573,
  47.9%) and the interim list (the same six cards and the small change,
  against round 3's limits). Its question names the provisional limit.
- **Human Acceptance 3: The owner accepts the delivery design and the
  catalogue decisions** now lists the 58 summaries, each after its rule's
  id, copied from `rule-summaries.md`; the condition on once-per-session
  printing; and W2's comparison with its three options. Its question
  names all three.

The owner was not asked and no answer is recorded.

### 12.6 Round 3: Automated Evidence 1 to 10 after the owner's amendment

Run on the working tree after tasks 12.1 to 12.5, against the base
`816f08697`. Every result passed.

- **Automated Evidence 1: The design text checks clean. Passed.** From K,
  `node bin/check-framework.mjs` prints 41 lines, all `ok`;
  `node bin/check-server.mjs` prints `0 problems`.
- **Automated Evidence 2: The baseline is measured from real v1 runs.
  Passed.** `evidence/session-weight.mjs` was rerun on both runs with the
  windows of §2.2. Its data lines equal `evidence/baseline-small-change.txt`
  (44 lines) and `evidence/baseline-capture.txt` (9 lines); only the
  heading lines, written by hand, differ in placement. The baseline is
  unchanged.
- **Automated Evidence 3: Every fact and helper has one disposition.
  Passed.** A script reads `catalogue-map.md` and F: 18 helper rows, 18
  distinct, define 8, merge 3, drop 7, each with a reason, and each
  defined helper and merge receiver in F; 39 fact rows, FN10 to FN48 each
  once, entry 36 and not a fact 3, each entry a fact in F with its
  Definition; RM names the same 18 helpers.
- **Automated Evidence 4: Every fact and helper a step names is in the
  catalogue. Passed.** Invariant 9 passes. The map's 44 reading-step rows
  give 41 references, each found in its step's `Ref` in F; every row
  with no reading step gives its reason.
- **Automated Evidence 5: Every moved sentence is mapped, and none is
  lost. Passed.** `project-cards.mjs openspec-kit2 --sentences`: 280 at
  the base, 16 moved by a mapping row, 0 neither kept nor mapped.
- **Automated Evidence 6: The always-on rules and the other rules keep
  their text. Passed.**
  - `always-on-digest.mjs` prints `11 f4b9edf9…c1637c4e`, the digest at
    the base.
  - Of the 66 topics and rules, compared with the base: 7 topics are
    unchanged; 38 rules changed only in `Intent`; 18 changed only in
    `Applies` and `Intent`; the three D4 items `follow-ups`,
    `sessions.launches` and `sessions.cleanup` changed as D4 and, for the
    two rules, in `Intent`. No other field changed.
  - `check-summaries.mjs rule-summaries.md`: 58 of 58 `Intent` fields
    equal their draft; none over 350 bytes; no other field changed by
    task 12.2.
- **Automated Evidence 7: Every projected card is within its limit.
  Passed.** The projection at the tip equals `evidence/projection-w1.txt`
  byte for byte, and CW's tables carry its figures with the limits of
  §12.4. Each projected figure is at or under its limit; the designed
  total's limit is marked provisional (D12).
- **Automated Evidence 8: The held words are recorded and not adopted.
  Passed.** `w2-input.md` still holds both Context lines and the four
  follow-up lines. From K, both `grep` commands find nothing in F.
- **Automated Evidence 9: Only the planned files changed. Passed.**
  Against the base, outside this change folder, only K's `README.md`,
  `runtime.md`, `framework.md`, `schema/action-schema.md`,
  `docs/card-weight.md` and `docs/rule-mechanics.md` changed, the files of
  D10. No file under `K/bin/`, `roadmaps/`, `.openspec-kit/` or `.agents/`
  changed.
- **Automated Evidence 10: The plan validates. Passed.**
  `openspec validate weight-design-catalogue --strict`: valid.

## Group 13: five corrected summaries (RF7 to RF11)

Started from `095419197`, the planner's successor to the launch
checkpoint `df3339837` (whose write had failed; `plan-review.md`, round
5 note). Nothing under `openspec-kit2/bin/` was edited.

### 13.1 The five drafts copied into F

The `Intent` text of the five rules in `openspec-kit2/framework.md` was
replaced by its corrected draft in `rule-summaries.md`, as written, by a
script outside the repository that matched each rule's heading and
`Intent` field. No draft was reworded.

- `node openspec/changes/weight-design-catalogue/evidence/check-summaries.mjs openspec/changes/weight-design-catalogue/rule-summaries.md`:
  58 rules, 58 equal, none over 350 bytes (largest 346, mean 239), no
  "Encourage:", no other field changed, topics unchanged.
- `always-on-digest.mjs`: `11 f4b9edf9…c1637c4e`, the digest at the base.
- From K, `node bin/check-framework.mjs`: 41 lines, all `ok`;
  `node bin/check-server.mjs`: `0 problems`.

Each corrected draft read against its rule's whole Statement:

| Rule | Reading |
|---|---|
| `routing.working-mode` | Agrees. "Answer a question about work under way in that work's mode" matches "Questions keep the mode"; READ-ONLY is now for standalone questions only. |
| `sessions.owner-questions` | Agrees. The planner brings the question "in its own words without changing the issue or the facts", as "Bring it in your own words" and "Never change the issue or the facts" say. |
| `sessions.orchestration` | Agrees. A prescription is approved by the owner's words; only a design the agent proposes is put for approval (limit 1). |
| `review.isolation` | Differs, narrowly. The draft says to isolate "whenever the owner asks for a review"; the Statement ("When the owner asks") isolates an owner-requested review "unless the owner asks for an in-context review". The RF10 omission (effectively new) is corrected. Not reworded; returned to the planner. |
| `review.correction-routing` | Agrees. A correction that changes the objective or meaning, or is material or unbounded, goes to the proposing action, which asks ("When the owner decides", "The proposing action asks"). |

### 13.2 The projection, the limits and Round 4

**Projection.** `project-cards.mjs openspec-kit2` was rerun after 13.1.
The figures changed, so its output replaces `evidence/projection-w1.txt`.
Each card's Today, Full and Interim figure rose by 63 bytes and its
Repeat figure by 63 to 150 bytes; the static rule text (47,749) and the
Applies counts are unchanged.

| Figure | Round 3 | Round 4 |
|---|---|---|
| Reference small change, today | 1,325,333 | 1,325,837 |
| Designed | 649,573 | 650,157 (51.0% below this render; 47.9% below 1,247,017) |
| Full | 955,733 | 956,237 |
| Interim full | 1,086,596 | 1,087,100 |

**Limits, by D7's rule** (projected × 1.1, rounded up to the next
1,000). These changed: `idea.intent` 102,000 → 103,000; `review.worker`
26,000 → 27,000; the reference small change, designed (provisional),
715,000 → 716,000. The rest are unchanged, the "in full" limit
(1,052,000) included. The cards over their limit at interim size are the
same six.

**Updated** by a script outside the repository that replaced each old
figure by its new one in these places only: CW's four tables and its
"Against v1" sentence; `cutover-cost-recommendation.md` (the total row,
the interim figure and the rule 1 comparison); the Human Acceptance 1
prompt (its table, the comparison and the interim list, now labelled
round 4's); and §10.3's designed total. Dated round records above are
not rewritten. In the Human Acceptance 3 prompt the five summaries are
replaced by the text now in F.

### Round 4: Automated Evidence 1, 6, 7, 9 and 10 after group 13

Run on the working tree after tasks 13.1 and 13.2, against the base
`816f08697`. The round 3 results of Automated Evidence 2, 3, 4, 5 and 8
stand: group 13 changes only five `Intent` fields and the figures that
follow from them, which those labels do not cover.

- **Automated Evidence 1: The design text checks clean. Passed.** From K,
  `node bin/check-framework.mjs` prints 41 lines, all `ok`;
  `node bin/check-server.mjs` prints `0 problems`.
- **Automated Evidence 6: The always-on rules and the other rules keep
  their text. Passed.** `always-on-digest.mjs` prints
  `11 f4b9edf9…c1637c4e`, the digest at the base. `check-summaries.mjs
  rule-summaries.md`: 58 of 58 `Intent` fields equal their draft, none
  over 350 bytes, no field other than `Intent` changed since `ae3da12d1`,
  topics unchanged. Against `095419197`, F differs in five lines, the
  five `Intent` fields.
- **Automated Evidence 7: Every projected card is within its limit.
  Passed.** The projection at the tip equals `evidence/projection-w1.txt`
  byte for byte. A script finds each card's row of figures and its limit
  row in CW, and the four totals, as the projection and D7's rule give
  them (30 of 30). Every projected figure is at or under its limit; the
  designed limit stays provisional (D12).
- **Automated Evidence 9: Only the planned files changed. Passed.**
  Against the base, outside this change folder, only K's `README.md`,
  `runtime.md`, `framework.md`, `schema/action-schema.md`,
  `docs/card-weight.md` and `docs/rule-mechanics.md` changed, the files of
  D10. No file under `K/bin/`, `roadmaps/`, `.openspec-kit/` or `.agents/`
  changed.
- **Automated Evidence 10: The plan validates. Passed.**
  `openspec validate weight-design-catalogue --strict`: valid.

## Group 14: one corrected summary (RF10, round 2 of the second count)

Started from `e4bd5e803`. Nothing under `openspec-kit2/bin/` was edited.

### 14.1 The `review.isolation` draft copied into F

The `Intent` text of `review.isolation` in `openspec-kit2/framework.md`
was replaced by its corrected draft in `rule-summaries.md`, as written, by
a script outside the repository that matched the rule's heading and
`Intent` field. The draft was not reworded; F differs from `e4bd5e803` in
that one line.

Reading against the rule's whole Statement: **agrees.** "For a review the
owner asks for, unless they ask for it in context" matches "When the owner
asks" ("one isolated review, always given ... unless the owner asks for an
in-context review"). The other clauses are unchanged from round 4, where
they agreed with "By rigor, once each", "Effectively new" and "Decided
from facts".

**Projection.** `project-cards.mjs openspec-kit2` was rerun. Its output
replaces `evidence/projection-w1.txt`. Only the Repeat figure of nine
cards rose, by 30 bytes each, and the designed total
rose by 120 bytes. The Today, Full and Interim figures, the static rule
text and the other totals are unchanged.

| Figure | Round 4 | Round 5 |
|---|---|---|
| Designed | 650,157 | 650,277 (51.0% below this render; 47.9% below 1,247,017) |

**Limits, by D7's rule.** No limit changed: the designed limit is
650,277 × 1.1 = 715,304.7, which is still 716,000. The Repeat figure has
no limit.

**Updated** by a script outside the repository: CW's projection table
(the nine Repeat figures), its totals table, its "Against v1" sentence
and its budget table; `cutover-cost-recommendation.md` (the total row and
the rule 1 comparison); the Human Acceptance 1 prompt (its table, the
comparison and the label, now round 5's); and §10.3's designed total. In
the Human Acceptance 3 prompt the `review.isolation` summary is replaced
by the text now in F. Dated round records above are not rewritten.

### Round 5: Automated Evidence 1, 6, 7, 9 and 10 after group 14

Run on the working tree after task 14.1, against the base `816f08697`.
The round 3 results of Automated Evidence 2, 3, 4, 5 and 8 stand: group
14 changes one `Intent` field and the figures that follow from it, which
those labels do not cover.

- **Automated Evidence 1: The design text checks clean. Passed.** From K,
  `node bin/check-framework.mjs` prints 41 lines, all `ok`;
  `node bin/check-server.mjs` prints `0 problems`.
- **Automated Evidence 6: The always-on rules and the other rules keep
  their text. Passed.** `always-on-digest.mjs` prints
  `11 f4b9edf9…c1637c4e`, the digest at the base. `check-summaries.mjs
  rule-summaries.md`: 58 of 58 `Intent` fields equal their draft, none
  over 350 bytes (largest 346, mean 239), no field other than `Intent`
  changed, topics unchanged.
- **Automated Evidence 7: Every projected card is within its limit.
  Passed.** The projection at the tip equals `evidence/projection-w1.txt`
  byte for byte. A script finds each card's row of figures and its limit
  row in CW, the static text's limit row, the two total limit rows and the
  four totals, as the projection and D7's rule give them (33 of 33). Every
  projected figure is at or under its limit; the designed limit stays
  provisional (D12).
- **Automated Evidence 9: Only the planned files changed. Passed.**
  Against the base, outside this change folder, only K's `README.md`,
  `runtime.md`, `framework.md`, `schema/action-schema.md`,
  `docs/card-weight.md` and `docs/rule-mechanics.md` changed, the files of
  D10. No file under `K/bin/`, `roadmaps/`, `.openspec-kit/` or `.agents/`
  changed.
- **Automated Evidence 10: The plan validates. Passed.**
  `openspec validate weight-design-catalogue --strict`: valid.

### Checks before the group 14 checkpoint

The staged change touches `openspec-kit2/framework.md` (one line),
`openspec-kit2/docs/card-weight.md` (figures only) and this change's
`evidence.md`, `tasks.md`, `cutover-cost-recommendation.md` and
`evidence/projection-w1.txt`. Nothing else in the repository has a test
that covers it: Automated Evidence 1, 6, 7, 9 and 10 above are the
targeted checks. `git diff --cached --check` against the merge base:
clean.

## Human Acceptance results (owner, 2026-11-18)

Change Review returned the delivery stable at `37bb8a255`
(`findings.md`, "Round 3 of the second count") and put the three
acceptance questions and the completion question to the owner in one
message, with the round 5 budget table, the Q10 wording and the summary
of the delivery design. The owner answered all four at once: "Approve
and complete".

- **Human Acceptance 1: The owner confirms the budget.** `passed`. The
  limits and the 10% headroom are confirmed, with the designed limit for
  the reference small change provisional until W2's comparison.
- **Human Acceptance 2: The owner confirms the Q10 coverage wording.**
  `passed`. The two `Context:` lines are confirmed for W2.
- **Human Acceptance 3: The owner accepts the delivery design and the
  catalogue decisions.** `passed`. The delivery design, the 58
  summaries and the helper drops are accepted. The static text stays as
  designed; the owner did not choose the lighter alternative. The
  cutover cost recommendation goes to Roadmap Develop; this change
  writes nothing to the roadmap.
- **Completion.** The owner approved Change Complete in the same words.

Limit: the owner answered the questions as presented in the
conversation, which gave the summaries by count, three examples earlier
and the file that holds all 58, not the 58 lines themselves.

## Change Complete (2026-11-18)

### Completion guards

- **A:** `d3bf562af4a28101ee5d554edee70b3c5d3739a2` (`execute:` Human
  Acceptance results), clean worktree on `change/weight-design-catalogue`.
- **T:** `origin/main@816f086976927a051d39bff9a2fae48609f3e969`, refetched;
  also local `main` and the merge base.
- **Review record:** `findings.md`, "Round 3 of the second count": stable,
  covering delivery `37bb8a255`. `371919996` and `d3bf562af` add only
  that record and the acceptance results (`findings.md`, `evidence.md`).
  No finding is open, so there is no blocker to waive.
- **Acceptance:** Human Acceptance 1 to 3 passed and completion approved
  ("Approve and complete", 2026-11-18). Automated Evidence 1 to 10 passed;
  the latest result for each label is round 5 (1, 6, 7, 9, 10) or round 3
  (2, 3, 4, 5, 8), as recorded above.
- **Diagnostics:** `status` reports `isPlanningComplete: true`; apply
  reports 51 of 51 tasks done; `validate --strict` reports the change valid,
  with the `skip_specs` info line.
- **Specs:** `skip_specs: true`, and there are no delta files. The
  delivery changes only K design text and this change folder, so no
  accepted spec is synchronized.
- **Links:** 12 internal links, all to siblings in this folder
  (`confirmed-meaning.md`, `evidence/*`), so the move does not change them.
  There are no reference-style, angle-bracket or image links. No file
  outside this folder names the active change path. The usage comments in
  `evidence/*.mjs` name the active path. They are preserved evidence, not
  executable dependencies, and they are not rewritten. No link rewrite is
  needed.
- **Overlap:** `change/build-ledger-layer` (C2), which is local only and
  unintegrated, also edits `openspec-kit2/README.md` and
  `openspec-kit2/framework.md`. That change waits on W1, so it reconciles
  with this delivery when it next merges `origin/main`. This does not
  block integration. No other change folder is active.
- **Used packets:** not applicable. The proposal records that no
  improvement packet is used, edited or given a disposition.
- **Recovery tips:** none.

### Origin item status

- **Item:** `roadmaps/action-framework/roadmap.md`, heading
  "### W1. Weight design: catalogue, rule delivery and the budget", read at
  **T**. The file at A is identical to **T**.
- **Edit unit:** the single line `- **Status:** Proposed.` is replaced by
  `- **Status:** Done; [weight-design-catalogue](../../openspec/changes/archive/2026-11-18-weight-design-catalogue/).`
- **Preparation-entry state:** the file existed and was clean, sha256
  `2e660f1fa8d3ae0274ddac56750fe6d2871c6000b8235b12ec3ccb1f541e2866`. A
  copy is kept outside the repository.
- The proposal's "No roadmap writes" boundary applies to planning and
  delivery. The Done Status entry is the only completion write the kit
  allows, as item P's completion (`6d9d48646`) also did. The cutover cost
  recommendation and the proposal's "Notes for the Roadmap Develop lane"
  go to Roadmap Develop separately.

### Practice archive and pre-integration check

- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
  weight-design-catalogue --target-ref 816f08697… --run-integration-check
  --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed` in
  2 min 16 s. Paths: none. Whitespace: the `synchronized-specs` and
  `prospective-integration` checks exit 0 with no findings.
  `specCombination`: `passed`, with no comparisons.
- **integrationCheck:** `pass` on checked tree
  `7c24360b3f8550d407ade3d5e1a8ad0f10159e47`, **T** `816f08697…`. There was
  one run, because the declaration is the same on **T** and on the branch:
  `node scripts/pre-integration-check.mjs`, exit 0, 131555 ms, declaration
  digest `8064a6c3b1e4…`.
- **Saved rehearsal JSON:** `/tmp/wdc-complete.JP5o/rehearsal.json`
  (sha256 `e5ebacd6245ea369159884ff8e02b39790bf31973bf3b77bfdb021e9b493217d`).

### Archive

- `node .openspec-kit/bin/openspec-native.mjs archive weight-design-catalogue --json --yes`:
  exit 0, `archivedAs: 2026-11-18-weight-design-catalogue`,
  `specsUpdated: false`, no warnings.
- `--compare-synced /tmp/wdc-complete.JP5o/rehearsal.json`: `passed`, no
  paths.
- No active `openspec/changes/weight-design-catalogue/` remains. The change
  is present only at `openspec/changes/archive/2026-11-18-weight-design-catalogue/`.
- `validate --specs --strict`: 29 passed, 0 failed.
- Links: all 12 internal links resolve from the archived location, and
  the roadmap's W1 archive link resolves. No rewrite was applied.
- Roadmap: the W1 Done Status entry is the only roadmap write. Roadmap
  Develop reconciles the rest separately: the cutover cost recommendation
  and the proposal's "Notes for the Roadmap Develop lane".

### Before integration

- **C (first):** `35c11653adbe6f03c1aed14ad193486ba2afab3f`, the only
  first-parent commit after A. Its diff from A is the archive move, this
  evidence and the W1 Status line.
- **T** refetched: `origin/main@816f08697…` is unchanged and is an
  ancestor of **C**, so the integrated tree **I** is **C**'s tree. No spec
  path changed on **T** since the rehearsal.
- Pre-integration gate: `./osgk integration-check run --ref <throwaway
  T+C commit> --practice /tmp/wdc-complete.JP5o/rehearsal.json` on **I**
  `ac1f7a470e0323901eced6e654d03572ff123e74`. Result: pre-integration
  check reused from `7c24360b3f8550d407ade3d5e1a8ad0f10159e47` (**X**),
  reason `only-evidence-differs`, declaration `8064a6c3b1e4…`, command
  `node scripts/pre-integration-check.mjs`. This is a reuse, not a new
  pass. The gate is rerun on the final **I** after this record is added.
- Publication policy: `balanced`, so the publishing route applies.
