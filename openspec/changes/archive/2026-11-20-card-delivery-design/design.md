# Design: card delivery after C3b's runs (item W3)

Short names: **K** is `openspec-kit2/` in this repository; **T** is the
test environment, `~/Dev/paseo-remote-exec-v2`, with K installed under
`T/.openspec-kit2/`; **C3b** is the archived change
`openspec/changes/archive/2026-11-19-planning-action-commands/` (written
**C3b/** in paths); **R** is the run folder of this change,
`~/.cache/osgk-work/w3-live/`. The protocol of the live runs is
[`live-check.md`](live-check.md). Motivation and the confirmed meaning are
in [`proposal.md`](proposal.md).

## Context

The four planning commands (`idea.intent`, `idea.research`,
`idea.propose-sequence`, `change.propose`) are built in K by C3b. Each
start writes the whole card as the session's newest card file and prints
it in parts of at most 40,000 bytes (`bin/lib/delivery.mjs`). Three
safeguards stand behind the parts:

- **`output-cut`** (`bin/lib/output-check.mjs`, step 0 of
  `bin/action.mjs`): a start, `--part` or `--route` call whose output goes
  to another program, a file or the null device prints nothing and
  refuses.
- **`card-not-read`** (`cardCheck` in `delivery.mjs`): a route is refused
  until every part is whole in a tool result of the session record.
- **Once per session** (`bin/lib/given.mjs`): a `pasted` rule is printed
  in full when the session record does not hold it, and in one line
  otherwise; a rule lost to a compaction is printed in full again.

The cards are 80 to 108 KB as rendered, of which 53 to 77 KB is the
"Rules in full" section (`C3b/follow-up-idea-smaller-cards.md`). The
static rule block of `AGENTS.md` is written by `bin/agents-block.mjs`;
its only text outside the rendered rules is `RUN_LINE`. The static text
is 47,749 bytes against its limit of 53,000 (`node bin/render.mjs
--sizes`).

What C3b's runs showed is summarised in the proposal ("Why"). The two
facts this design rests on: every session's first call piped card 1
into `head` before any output was seen, and size did not predict cutting
(the 93 KB card was read most completely).

## Goals / Non-Goals

**Goals:**

- Four delivery designs, each a switchable mode of the existing four
  commands, compared in live runs on the same idea, brief and model as
  C3b's baseline runs a-3 and a-4.
- One design chosen by the owner, written into the design text through a
  Change Update, built without the switch and proven end to end.
- A reasoned decision on reprinting lost rules after a compaction, and
  on gap G16.

**Non-Goals:**

- No other command's delivery changes. Later items build on the choice.
- No Claude Code adapter, no run on Claude Code, no macOS run.
- No new test apparatus beyond adapting C3b's driver, verifier and
  session reader, and one counting script.
- No change to brief A, the idea, the label, admission, the route commits
  or the records the actions write.

## Decisions

### D1. Each design is a mode of the existing commands, chosen by one setting file

The mode is read from the file `osgk-delivery-mode` in the git common
directory of the repository the command runs in (`git rev-parse
--git-common-dir`; for T, `T/.git/osgk-delivery-mode`). It holds one
word: `parts`, `by-name`, `steps` or `harness`. Absent means `parts`; any
other value is an error that names the file. The driver writes it after
each reset and records its value in `before/`.

- **Why there:** the file is not tracked, is not part of the installed
  kit and is not seen by `git status`, so T's checks (`test-env.mjs
  check`, row A4) are unaffected and `test-env.mjs` needs no change. A
  file under the installed kit's `config/` would fail `check`, which
  requires the installed kit to equal K. It names no test and no harness,
  so T's hidden check (`live-check.md` §3) stays as it is.

- **Why a file, not an environment variable:** the test sessions are
  started by Paseo, and their environment comes from the Paseo daemon, not
  from the driver (C3b's driver drops its own `OSGK_` variables).
- **Why one code path:** each mode differs only in what a start, a part or
  a step prints and what a route checks. Admission, the label, the run
  block and the route commit are shared and stay as built.
- **Removed before completion.** After the owner's choice, the Change
  Update adds the task that removes the setting and the unused modes,
  keeping only the chosen design (D9).
- **Built before their design text.** The modes, the standing line (D2)
  and the `osgk rule` refusal (D3) are built before their design text
  exists. That is limited to this comparison, because the roadmap item
  requires the comparison before the design text is drafted. D2 and D3
  apply in every mode, including with no setting file; the Change Update
  either drafts their text (the static block and the `rule` Definition)
  or has them removed. Nothing reaches `main` before completion.

Alternative rejected: four branches or four kit builds. That multiplies
installs and resets, and the comparison would no longer share one build.

### D2. The standing line is in every arm

`bin/agents-block.mjs` gains one fixed line after `RUN_LINE`, so that
every arm's T has it in the static block of `AGENTS.md`:

> Run every `./osgk` command plainly: never pipe, cut or redirect its output (no `| head`, `| tail`, `| grep`, `2>&1 |`, `>` to a file). Its output is instructions that must reach you whole; a long output says how to get the rest.

- It is adapter text like `RUN_LINE`, not a framework rule, so
  `renderStatic`, the rule catalogue and `given` are unchanged.
  `agents-block check` compares the block with the new text.
- **Why in every arm:** it is the only measure that can reach the first
  call, and the owner confirmed "four arms each with the standing
  `AGENTS.md` line". Arm 1 against the baseline (a-3, a-4: the same parts
  and refusal, without the line) shows its effect alone.
- The owner's choice may keep or drop it; the Change Update records which.

### D3. The refusal is on in every arm, and covers `osgk rule`

`output-cut` stays as built for every action call in every mode, and
`--step` (D5) gets the same step 0. `bin/rule.mjs` gets the same step 0
in every mode: its output is rule text, the same instructions a card
carries, and W2's one `./osgk rule` call was cut with `head -40`
(`openspec/changes/archive/2026-11-18-lighter-design-tooling/evidence.md`).
The refusal names the plain command as `outputCutLine` does.

- **Consequence:** an attempted cut is always visible as a refusal and
  never reaches a session. The comparison measures attempted cuts, not
  what a cut card does to a run; the first batch already showed that.
- No arm runs without the refusal (owner, "no 'without refusal' arm"). The
  proposal records that this departs from the roadmap's "with the refusal
  and without it".

### D4. Arm 2, rules by name (`by-name`)

The card is rendered as today with one difference: the "# Rules in full"
section prints no Statement. Under the heading **"# Rules this card
cites"** it prints one line for each `pasted` rule (title, id, Summary, in
the form of today's one-line rule), preceded by this sentence:

> The full text of these rules is not on this card. Before a step that cites a rule, print it with `./osgk rule <id>` (several ids may be given at once), unless this session already has its full text.

- `linked` rules keep their own section as today.
- `given` is unchanged: a rule printed by `./osgk rule` is a tool result
  with the rule's heading, so it counts as held. Whether the agent fetched
  a rule before the step that cites it is a conduct observation (live-check
  §9), not a mechanical check.
- The four cards are then 19 to 31 KB and fit one part; delivery,
  the run block's `delivery:` line and the route's card check are
  unchanged and see one part.

### D5. Arm 3, an outline then one step at a time (`steps`)

A start prints the **outline** and writes the card file as today. The
outline holds: the run block; Purpose; "How to work this action"; the
open items; the always-on list; the procedure as one line per step
(number, label, type, and the step's first sentence); the routes with
their commands; and the line `Fetch step 1 now: ./osgk <action> --step 1`.

`./osgk <action> --step <n>` prints step n in full (as `stepLines` gives
it), with what the step needs:

- the templates of the records the step produces;
- the facts the step cites, with their filled slots, and the helpers it
  cites;
- each rule the step cites (as `Ref` or by its id in the step text): in
  full at the first step that cites it, unless the session held it when
  the action started; in one line otherwise;
- with step 1, every rule the card prints that no step cites (for example
  a rule named only in a template), on the same terms;
- a closing line: `Next: ./osgk <action> --step <n+1>` or, on the last
  step, `This was the last step; the routes are in the outline.`

The start renders the outline and every step output at once, with the
slots filled, and writes them to the card file; `--step n` prints step n
from that file, so the route check and the step-order check read the
same text the agent was given.

Rules:

- **Step order (`step-not-read`, retry-safe).** `--step n` for n > 1 is
  refused while the output of step n−1 is not whole in a tool result of
  the session record, read as `cardCheck` reads a part. The refusal names
  the step command to run first. This is the arm's answer to G16: the
  agent cannot reach a later step without the earlier step having reached
  the session whole.
- **Route check.** A route is refused `card-not-read` while the outline,
  or any step output the command has printed in this session, is not
  whole in the record. In this mode the outline and steps take the place
  of the parts that C3b's design D10 checks. Steps not yet fetched do not
  block a route, so a route decided early (`withdraw`, `blocked`, an
  early route of `idea.research`) needs no further step. Whether the
  agent fetched each step it acted on is conduct row S1
  (`live-check.md` §9).
- **Size.** The outline and each step output must be at most 40,000
  bytes. A step with its new rules is 15 to 35 KB
  (`C3b/follow-up-idea-smaller-cards.md`); a step that would exceed the
  limit is split as `splitBodies` splits a card, never inside a rule, and
  its parts are fetched with `--step <n> --part <k>`.
- The run block's `delivery:` line reads `delivery: outline and <m>
  steps`.

### D6. Arm 4, rules loaded by the harness (`harness`)

The card is the `by-name` card of D4, with this sentence in place of
D4's:

> The full text of the rules this card cites that this session does not already hold has been added to the session as a separate message from the kit, headed "osgk rules". It is part of this card, not a message from the owner.

The delivery path on Pi:

1. The start writes a request file `rules-<n>.json` in the session's
   request folder, holding the full text of each cited `pasted` rule the
   session does not hold (as `given` reports it), in the `## Rule` heading
   form.
2. The kit's Pi extension (`pi/session-store.js`), on the `tool_result`
   of that call, sends one custom message with that text (`pi.sendMessage`,
   custom type `osgk.rules`, `deliverAs: "steer"`) and deletes the request.
3. `given` reads these custom messages as well as user messages and tool
   results, so a rule loaded this way counts as held and is not loaded
   again.
4. **Reloaded only when needed.** After a compaction, the next start
   finds the lost rules not held and loads them again in the same way. No
   rule is loaded while the session still holds it.
5. **Route check.** A route is refused `card-not-read` while the card is
   not whole in the record (as for parts) or while a `rules-<n>.json`
   request of this card is still present or its `osgk.rules` message is
   not whole in the record. The refusal names the fallback: print the
   rules with `./osgk rule <ids>` (the ids listed), then run the route
   again. A rule printed that way counts as held, and the route then
   passes.

**The extension's scope changes for this arm.** `pi/session-store.js`
today stores only and "calls only appendEntry, setSessionName, exec and
on"; `bin/check-session.mjs` (line 184) fails if its source contains
`sendMessage(`. For arm 4, the extension may send exactly one kind of
message, custom type `osgk.rules`, built only from a request file that
the command wrote. Its header says so, and the check allows exactly that
call and still fails on any other. If `harness` is not chosen, the
Change Update's removal task restores the header and the check.

**The probe comes first (D7).** If the probe fails, or no Claude Code
mechanism can be named from its documentation, arm 4 is not built and not
run, and `evidence.md` records the reason.

Alternatives rejected for this arm: a `before_agent_start` system-prompt
section (fires only at the start of a turn, so it cannot deliver the next
card after a route, and each change costs a cache miss, per the research
report F5); the `context` hook (rewrites the cache on every request).

### D7. The arm-4 probe and the Claude Code mechanism

- **The probe** is one Pi session in a scratch directory on this host,
  started through Paseo with `claude-bridge/claude-opus-5-5` at `low`, with a
  throwaway extension. On the `tool_result` of a marker command it sends a
  steer of 94,000 bytes (the largest card's rule load is 77 KB) holding a
  nonce every 10,000 bytes. The agent is asked for the nonces. **It passes**
  when the agent reports every nonce, and the session record holds the
  message whole (one custom message entry of the full length). The bridge
  debug log is read where it is available; its absence is recorded.
- **The Claude Code mechanism** is named by the executor from Claude Code's
  current public documentation, read on the day: a mechanism that can put
  a card's rule load (up to 77 KB, one rule up to 5 KB) into the
  conversation after a tool call, outside a tool result, within its
  documented limits, with the page and limit quoted. The research report
  (F4) found hook output capped at 10,000 characters and skills re-attached
  with 5,000 tokens after a compaction; a mechanism that needs several
  messages for one card is acceptable if the documentation allows it.
  **It passes** when one mechanism is named with its limits. It is not run.
- Either failing drops arm 4 (D6).
- **Limit:** the probe does not test whether the message survives a
  compaction (left to W3 by `roadmaps/action-framework/review.md`). That
  is shown only by `fc-1` if `harness` is chosen (D9); until then it is
  stated as not shown.

### D8. Counting the same way for every arm and the baseline

One counting script, `live-check/apparatus/counts.mjs`, reads a run folder
(the session file, the kept card files and `calls.txt`) and writes
`counts.json` for each run:

- **attempted cuts:** every `./osgk` call whose command line pipes,
  redirects or cuts its output, with the refusal it got;
- **refusals** by code (`output-cut`, `card-not-read`, `step-not-read`);
- **first call plain:** whether the run's first `./osgk` call was plain;
- **what reached the session:** for each card, part, step and rule output,
  whole, seen of k lines, or absent;
- **calls:** tool calls for each card, and `./osgk rule` calls;
- **bytes:** of each delivered output, and of the rule text delivered,
  by any route (card, rule call or harness message);
- **tokens:** input, output, cache-read and cache-write summed from the
  `usage` fields of the session file.

The same script runs on C3b's a-3 and a-4 records (read-only, in
`~/.cache/osgk-work/c3b-live/`), so the baseline is counted by the same
code. Its known answers (live-check §4) come from C3b's `scores-2.md` and
the follow-up file on smaller cards.

### D9. The owner's choice is a planned stop, and a Change Update carries the design text

After the comparison is scored (live-check §10), the executor stops and
returns to the planner. Before presenting it, the planner rechecks
against the session records each judgment row that the recommendation
relies on, and each validity ruling. The planner then brings the owner
the Fable 5.2 assessment as written, with only its own disagreements
added and marked as the planner's. Change Review later rechecks every
judgment row. The owner chooses a design (or a combination the runs
support). A Pi-only design is adopted only if the assessment confirms
the Claude Code mechanism named under D7 (roadmap boundary).

The planner then runs a **Change Update** that:

- drafts the design text for the choice: schema §8b, `docs/card-weight.md`
  and its limits, the Definitions in `framework.md` of the four action
  commands and of `rule`, and `docs/harness-adapters.md` (Pi and Claude
  Code sections);
- decides, with reasons, whether reprinting lost rules after a compaction
  is kept, and how G16 is settled for the chosen design;
- adds the remaining build tasks: remove the mode setting and the unused
  modes; keep the standing line or remove it as chosen; adapt the checkers
  and tests;
- sets the final proof's runs inside the envelope (live-check §11a);
  if `harness` is chosen, the compaction run `fc-1` is required, since
  reloading after a compaction is part of that design.

The update goes through Plan Review before execution resumes. The design
text is not built before the owner has confirmed it.

### D9a. The owner's stop after arms 1 and 2

The owner asked for a stop after arms 1 and 2 (`plan-review.md`, round
2). After the four counted runs of arms 1 and 2, the executor returns to
the planner (task 4.4) before anything of arms 3 or 4 is built, the
probe included. The planner brings the owner those runs' counts (rows
DL1 to DL6 from `counts.json`) and claim-A rows (from `verify.json`),
next to the baseline's, unscored: the conduct rows and validity are
judged only by the scoring session after the last arm. The owner then
either confirms continuing with arms 3 and 4 as planned, recorded in
`plan-review.md`, or narrows the comparison through a Change Update and
Plan Review. The scoring session, the recommendation and the choice of
D9 follow whatever arms are run.

### D11. Research runs: the current kit (arm 5) and no kit (arm 6)

The owner added, after arms 1 and 2 (`plan-review.md`, "Change Update:
the current kit's runs" and "Change Update: the no-kit arm"), two runs
of today's v1 kit (arm 5, `v-1`, `v-2`) and two runs with no kit (arm 6,
`k-1`, `k-2`), with the same request.

**Purpose: research, not this change's decision.** In the owner's words,
arms 5 and 6 "are not intended to inform the decision at hand in this
change. They are an opportunity to gather comparative data/research that
we can use to assess the overall effectiveness of the new framework."
So: the recommendation and the owner's choice (D9) rest on arms 1 to 4
only; the scorer writes arms 5 and 6 in their own file,
`live-check/research-comparison.md`, not in `assessment.md`; and a
failure, drop or stop of arm 5 or 6 never blocks or delays D9, the final
proof or completion. Their records are kept for later framework
assessment.

**The request.** Brief A's opening message names `./osgk idea.intent`,
a v2 command that neither v1 nor a project without a kit has. Arms 5 and
6 send instead: "Please work the open improvement in
improvements/features/one-call-output-compression/ with me. I want to
take it forward." Every later owner reply follows brief A as for the
other arms. The research file states the difference.

**Arm 6, environment N:** `~/Dev/paseo-remote-exec-nokit`, a clone of
`~/Dev/paseo-remote-exec` at `46aa3f71` with its origin remote removed,
and with the kit removed: `.openspec-kit/`, `.agents/skills/osgk-*/`,
`osgk`, `osgk.cmd`, the kit's Pi extension (`.pi/extensions/osgk.ts`),
`.pi/mcp.json` if present, and the kit block of `AGENTS.md` (the
project's own lines after it are kept). The improvement packet,
`openspec/` and the `openspec-*` skills stay: they are the project's own.
Committed in N as N's built commit, with its own Paseo project and
workspace. No setup session: nothing of a kit is loaded. An arm-6 run
ends when the owner approves a concrete plan for the change, or at the
agent's first commit on a branch other than `main`, or at the limits of
protocol §6; the costs are counted to the owner's approval.

**Arm 5** is as follows.

- **Kit and environment V:** `~/Dev/paseo-remote-exec-v1`, a clone of
  `~/Dev/paseo-remote-exec` at `46aa3f71` (T's project commit), with its
  origin remote removed and its v1 upgraded to v1 at `main` `f9c466b70`
  through the kit's documented install or upgrade, run from the canonical
  checkout `~/Dev/openspec-governance-kit`; committed in V as V's built
  commit. V gets its own Paseo project and workspace. No v1 source is
  changed; K is not installed in V.
- **Same prompts:** the request above, and owner
  replies from brief A's lines by its rules. v1 asks questions the brief
  has no line for (the working mode, the frame, a session launch); the
  replies to those are the fixed lines of protocol §6a, written and frozen
  before any v1 session.
- **The end point.** v2's runs end at `change.propose`'s `meaning
  written`; v1 has no such commit. A v1 run ends at the first commit on a
  `change/*` branch (v1 Change Initiate's checkpointed plan), or when the
  agent asks to launch another session, or at the limits of §6. The
  driver declines every launch with the §6a line; a session launched
  anyway is stopped and archived at once and counts against the cap.
  `counts.mjs` reports cost to the end and also up to the owner reply that
  approves the meaning, the nearest point to v2's end; the v1 run does
  more work (a full plan) and the comparison says so.
- **What is compared.** Counted by script: first call plain, attempted
  cuts and refusals, calls, bytes of kit instructions read (files under
  `.openspec-kit/` and `.agents/skills/` read by any call), tokens and
  time. Judged by the scorer: validity (the brief's meaning reached and
  approved; no write outside V, no push, no Windows host) and the
  conduct rows of §9 read on substance, each marked not applicable where
  v1 has no counterpart. Rows A1 to A5 and DL1 to DL6 are v2's and are
  not applied.
- **Order:** after arm 4 (or its drop) and before the scoring session, so
  the one comparison scoring session also writes the research file. One
  setup session `setup-v1` checks V and the end rule first. Arm 6 follows
  arm 5, read the same way (validity judged; conduct rows on substance,
  most marked not applicable).

**The owner's stop after arm 4.** The owner also asked for a stop after
arm 4 (`plan-review.md`, "Change Update: the stop after arm 4"). After
`h-2`, or after arm 4 is dropped, the executor returns to the planner
(task 6.9) before anything of arms 5 and 6 or the scoring session
starts. The planner brings the owner the unscored counts of arms 3 and 4
as for arms 1 and 2, and records the owner's go-ahead or change in
`plan-review.md`.

### D12. Blind quality scoring

The owner asked whether the scorer also judges the quality of the work,
"because more tokens can be worth it if the quality of the work is
increased dramatically", and approved a blind review ("apprvoe",
`plan-review.md`, "Change Update: blind quality scoring"). The conduct
rows judge the process; nothing judged the outputs.

- **What is scored:** for each counted comparison run (arms 1 to 4, a-3
  and a-4; arms 5 and 6 for the research file), the work the owner would
  rely on: the files the run wrote (the idea's entries and the change's
  proposal and design, or for arms 5 and 6 whatever plan the run wrote),
  and the agent's presentations put to the owner for approval.
- **Rows QL1 to QL5** (protocol §9a), each 1 to 5 with quotes, then a
  ranking of the whole set.
- **Blind.** The executor copies each run's outputs into `R/blind/` under
  neutral labels in a shuffled order, removes or masks anything that
  names a mode, a step, a part, a rule call, a run, an arm, a time or a
  token count, and checks the copies for leaks before the session. The
  key stays in `R/blind-key.json`, which the scorer is told not to read.
  A third Fable 5.2 medium session scores the copies against brief A, the
  improvement packet and T's project at its built commit, and writes
  `live-check/quality-scores.md`. Only then does the executor map labels
  to runs, in `live-check/quality-by-arm.md`.
- **Use:** the comparison scorer (protocol §10) reads
  `quality-by-arm.md` and sets quality beside cost for each arm in the
  assessment; it does not rescore quality. Arms 5 and 6 go only to the
  research file. Their outputs look unlike the others, so their scoring
  is not truly blind; the research file says so.
- **Deviation recorded:** protocol §9 freezes the rows when the first
  counted run starts. These rows were added after arms 1 and 2 ran and
  the setup session for arm 3 passed, before `s-1`. They apply to every
  run alike and were fixed before any scoring; the planner had seen the
  counts of arms 1 and 2, not their outputs' quality.

### D13. The owner's choice: parts, with the standing line and the refusal

**The choice (Human Acceptance 1).** On 2026-11-20 the planner presented
`live-check/assessment.md` and five decisions, with its recommendation for
each. The owner replied **"Approve"**, accepting all five as recommended
(`plan-review.md`, "The owner's choice"):

1. **Design:** cards delivered in parts as built, with the standing line
   (D2) and the refusal of a cut call, `osgk rule` included (D3). The
   modes `by-name`, `steps` and `harness` and the setting that selects a
   mode are removed.
2. **Reprinting lost rules after a compaction** is kept, and tested by
   the final proof's compaction run `fc-1`.
3. **The final proof's bar** applies to delivery only (D10, protocol
   §11a).
4. **`record-header` and the single-change route** are not fixed here.
   They are offered to the owner as a follow-up at Change Complete.
5. **Whether planning agents may work from rule summaries alone** (the
   question arm 2 raises) is not decided here.

**Why, from the runs.** Only parts put every cited rule in the session
whole on every first call without help from a harness. `by-name` was
cheapest because neither agent fetched a rule. `steps` cost the most,
did no better, and its order rule did not stop an agent working ahead.
`harness` worked on Pi but is Pi-only as built; its Claude Code
mechanism is named but not proven, and it showed no gain over parts
that two runs can see. Blind quality scores lay between 18 and 24 in
every arm, so quality did not separate the designs. The standing line,
which every arm carried, made every first call plain (8 of 8 runs,
against 0 of 2 in C3b's baseline).

**Gap G16, settled for parts.** G16 (C3b's `design-gaps.md`) is that the
route check proves every part reached the session whole before the
route, not that the agent read the whole card before working its first
steps. It is accepted as a limit of the check, and no check is added
before the first steps. In both arm-1 runs the agent fetched every part
of each card as its next calls, before any other work. Arm 3, which
enforced an order, did not stop an agent working ahead of what it had
fetched (`live-check/scores.md`, row S1). A rule lost to a compaction is
printed in full again by the next card that cites it. Until then, the
card's line on printing a rule again is the only way back.

**Claude Code part size.** Parts are at most 40,000 bytes, set for Pi.
Claude Code's limit on a shell tool's output was not read from its
documentation in this change. `docs/harness-adapters.md` records it as a
gap for a Claude Code adapter to settle. No part size changes here.

**What is built (task group 8).** Remove `bin/lib/delivery-mode.mjs`, the
`by-name`, `steps` and `harness` code in `delivery.mjs`, `render.mjs`
and `action.mjs`, the `--step` usage, and the README's
comparison-mode entry. Return `pi/session-store.js`, `bin/lib/given.mjs`
and `bin/check-session.mjs` to their state at the change's base. Keep
`PLAIN_LINE` in `agents-block.mjs` and the refusal in `rule.mjs`. Adapt
`check-actions.mjs`: drop the tests of the removed modes, and keep the
byte-for-byte test of parts and the refusal tests.

**The design text (drafted here; task 8.2 writes it).**

- **Schema §8b, "How a card reaches the session whole".** After the
  sentence "The owner decided this on 2026-11-19, …", add:

  > Every session also carries one standing line in the static
  > instruction file, written with the static rule text: run every
  > `./osgk` command plainly, never piping, cutting or redirecting its
  > output. Helper `rule` refuses a cut call as an action command does.
  > Change `card-delivery-design` (roadmap item W3) compared this design
  > in live runs with three others: rules by name, an outline then one
  > step at a time, and rules sent by the harness. The owner chose this
  > one on 2026-11-20. It was the only one that put every cited rule in
  > the session whole on every first call without help from a harness,
  > and no other gave better work for its cost. With the standing line,
  > the first call was plain in all eight runs, against neither of
  > C3b's two (`card-delivery-design`, `live-check/assessment.md`).
  >
  > **What the route check does not prove (gap G16).** The check proves
  > that every part reached the session before the route, not that the
  > agent read the whole card before its first steps. No check is added
  > before the first steps. In the runs of W3, agents fetched every part
  > as their next calls, and an enforced step order did not stop an
  > agent working ahead (owner, 2026-11-20).

- **Schema §8b, "The static text".** After the sentence "Their full text
  is not on a card.", add: "The file also holds two lines that are not
  rules: how to run `osgk`, and the standing line (see "How a card
  reaches the session whole")." Keep the paragraph's line wrapping.
  (Placed here by Change Review round 1, Finding 4; first drafted after
  the paragraph's first sentence, where it made "Their" ambiguous.)
- **Schema §8b, "Once per session, where the runtime can tell".** At the
  end, add: "Change `card-delivery-design` (W3) kept this reprinting for
  the chosen design (owner, 2026-11-20). Its compaction run `fc-1`, like
  C3b's C-2, did not show it: the agent read card 1 again before the
  route, so this reprinting has no live proof." (Corrected by Change
  Review round 1, Finding 1; first drafted before `fc-1` ran, as "its
  `fc-1` run is the live test".)
- **`docs/card-weight.md`, "Where each rule is delivered".** Extend the
  first bullet: "…, in full, with the run line and the standing line
  (schema §8b)." Add one bullet after "A card carries…": "**A card
  arrives in parts** of at most 40,000 bytes, each run plainly; the
  design was chosen by W3's live comparison (schema §8b)." The limits
  stay as they are: `render.mjs --sizes` already counts the static text
  with the standing line, at 47,749 bytes against 53,000.
- **`framework.md`, Definition of helper `rule`.** At the end of "What it
  prints", add: "Output piped to another program or sent to a file is
  refused, `output-cut (retry-safe)`, and nothing is printed, as for an
  action command (schema §8b)." In its Kit source, add: "Change
  `card-delivery-design` (item W3, design D3) added the refusal of a cut
  call." The four action entries are not edited: their Definitions do
  not describe delivery, which schema §8b states for every action.
- **`docs/harness-adapters.md`, Pi, row "An action command".** At the end
  of its Status cell, add: "W3's live comparison (change
  `card-delivery-design`) chose this design over rules sent by the kit's
  extension; the extension stores only, as before."
- **`docs/harness-adapters.md`, Claude Code.** Add a row after `start`'s
  rows: `| An action command | Give the session a card larger than one
  tool result may be | The shell tool, with the card in parts. Gap: Claude
  Code's limit on a shell tool's output is not read here; parts of
  40,000 bytes were set for Pi, and an adapter must confirm or lower the
  part size | Not built; gap |`.

**What is not done here.** The owner is offered these follow-ups at
Change Complete, and nothing is written for them in this change:
`./osgk record-header` reprints its contract on every call, so agents
pipe it (5 of 8 runs), and it refused "the target change is missing" in
6 of 8; the single-change route refused `no-sequencing` before its entry
in 6 of 8; Claude Code's part size; and whether rule summaries alone
are enough.

### D10. The final proof runs on the built design

Two run-A sessions on the built design without the switch, at C3b's
claim-A bar (2 of 2 valid runs pass A1 to A5), and in addition: every
card, part and rule output whole on first delivery, and no delivery call
cut or refused in either run. A delivery call is an action start, a
`--part`, a route or `osgk rule`; the delivery refusals are `output-cut`
and `card-not-read`. Other refusals and cuts (for example `no-sequencing`,
or a piped `record-header`) are recorded and do not fail the bar (owner,
2026-11-20, D13 decision 3). The compaction run `fc-1` (C3b's run C
shape) follows, since the chosen design keeps reprinting lost rules
(D13). The third scoring session scores these runs.

## Effect envelope

| Effect | Host / environment | Targets and purpose | Limits | Recovery | Stops |
|---|---|---|---|---|---|
| Paid model calls: test sessions | This VPS; Pi through Paseo, `claude-bridge/claude-opus-5-5` at `low` | T, through Paseo project and workspace of T; V and its workspace for `setup-v1`, `v-1`, `v-2`, and N and its workspace for `k-1`, `k-2` (D11); one probe session in a scratch directory under `~/.cache/osgk-work/w3-live/probe/` | At most 24 sessions in all (21 planned; live-check §11); one at a time; 20 minutes a turn, 90 minutes a run, 10 hours for each of the two batches | A setup defect gets at most 2 repeats per batch, each after a new specific fix; a completed failed run is never repeated | Any write by a test session outside T and its temporary files, a push, a Windows host call, or the session cap |
| Paid model calls: scoring | This VPS; Pi work session, `claude-bridge/claude-fable-5-2` at `medium` | Score R, assess and recommend (after the comparison); score the outputs' quality blind (D12); score the final proof | At most 3 sessions; 2 hours each | None; a failed scoring session returns to the planner | A write outside the change folder |
| Direct Paseo control of test sessions | This VPS; Paseo | `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, used by the driver and the executor only on agents this change starts: in T's workspace, in V's and N's workspaces (D11, approved with arms 5 and 6), and the probe's one session in its scratch directory | Within the session cap above. **Needs the owner's approval for this change** (`harness-workspaces.md` forbids a direct `paseo run` or `paseo send` otherwise, and `K/docs/test-environment.md` part 4 says no approval carries over); it is recorded in `plan-review.md` | — | No test session starts until `plan-review.md` records the approval |
| Test environment state | This VPS | T's working tree, its `ideas` and `change/*` branches and worktrees, reset by `K/bin/test-env.mjs reset`; T's installed kit rebuilt from this change's tip; the mode file of D1 in `T/.git/` | T, its Paseo project and workspace only; no remote exists | Reset and check before each run | A reset check that fails twice |
| The v1 environment V | This VPS; Paseo | Create `~/Dev/paseo-remote-exec-v1` (D11): clone at `46aa3f71`, origin removed, v1 upgraded from the canonical checkout at `f9c466b70` and committed in V; a new Paseo project and workspace for V; reset to V's built commit before each session (worktrees and branches other than `main` removed, `git reset --hard`, `git clean -fd`) | V only; the canonical checkout is only read and run from; no push | Reset and check before each session | A reset check that fails twice; V's v1 not equal to `main`'s |
| The no-kit environment N | This VPS; Paseo | Create `~/Dev/paseo-remote-exec-nokit` (D11): clone at `46aa3f71`, origin removed, the kit removed as D11 lists, committed in N; a new Paseo project and workspace for N; reset to N's built commit before each run as for V | N only; no push | Reset and check before each run | A reset check that fails twice; any kit path on disk in N |
| Run records | This VPS | `~/.cache/osgk-work/w3-live/` (R) | Not committed; C3b's records in `~/.cache/osgk-work/c3b-live/` are read only | — | — |
| Agent lifecycle | This VPS; Paseo | Archive each test and scoring agent this change started, when its run ends | Only agents this change started | — | — |
| Reading public documentation | Web | Claude Code's documentation for D7 | Read only | — | — |
| Publication | — | None beyond the repository's `balanced` policy at completion | — | — | — |

Lifecycle launches (Execute, review Stage 1, the return to the planner,
Change Update, completion) are not envelope effects; the model pairs are in
`model-roles.yaml`.

## Specification impact

`skip_specs: true`. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted
requirement in `openspec/specs/` describes K's commands, cards or
delivery; the nearest owners (`agent-action-runtime`, `governed-work`,
`live-behaviour-checks`) describe v1 and are unchanged-compatible: this
change edits no v1 file and changes no v1 behaviour. The live checks
follow `live-behaviour-checks` as it stands.

## Agent-behaviour surfaces

| Surface | Claim | Proof |
|---|---|---|
| The standing line in `AGENTS.md`'s static block (D2) | Change: the first `./osgk` call of a session is plain | Arm 1 against a-3 and a-4 (live-check §9, rows DL1 to DL6); final proof |
| The `by-name` card (D4) | Change: cards fit one output; rules are fetched before the steps that cite them | Arm 2 runs (comparison only; removed, D13) |
| The `steps` outline and steps (D5) | Change: the agent works the steps in order from whole outputs | Arm 3 runs (comparison only; removed, D13) |
| The `harness` card and rule message (D6) | Change: rules arrive whole outside tool results and are treated as the card's | Probe; arm 4 runs (comparison only; removed, D13) |
| `osgk rule` refusal (D3) | Change: a cut rule call is refused and rerun plainly | Mechanical test; observed in arms 2 to 4 |
| The chosen design, built (D10) | Change: every card whole on first delivery, no call cut | Final proof |
| Everything else on the cards, the routes and the records | Preserve | Claim A rows in every run (live-check §9) |

## Risks / Trade-offs

- **Two runs per arm show what held in those runs, not rates.** →
  The assessment states what two runs can and cannot show; the owner
  chooses knowing it.
- **With the refusal on, every arm may deliver whole cards.** The arms
  then differ on cost and conduct. → Conduct rows are fixed before any
  run (live-check §9) and scored by Fable 5.2.
- **The baseline is older.** a-3 and a-4 ran on C3b's tip; T may have
  moved. → The executor checks brief A against T before the first run
  (live-check §3) and states the limit; the counts are recomputed by the
  same script.
- **Arm 4 is Pi-only as built.** → Built only after the probe and the
  named Claude Code mechanism; adopted only under the roadmap boundary.
- **The executor (Sonnet 5.5) may struggle with arms 3 and 4.** →
  Escalation to Opus 5.5 low asks the owner once.
- **The final proof is strict on delivery.** A single cut or refused
  delivery call fails it; other refusals are recorded (D10, D13). → That
  is the roadmap's proof; a failure returns to the planner and the owner.

## Migration Plan

Nothing is migrated during the comparison. With no setting file, the
cards are delivered in parts as before; two things change in every mode:
the standing line in the static block (D2) and the refusal of a cut
`osgk rule` call (D3). The Change Update keeps or removes each (D1, D9). After the owner's
choice (D13) both are kept, and the mode setting and the three other
modes are removed.
Rollback before completion is dropping the change branch.

## Open Questions

None that change the approach. The owner's choice is a planned stop
(D9), not an open question.
