# Design: every pass-off proven live (item R2b)

## Context

[`proposal.md`](proposal.md) states the confirmed outcome and defines **K**, **F**, **v1**, **T**, **R**, **C6** and **d-l2**. Further short names:

- **`<C>`** is this change's folder, `openspec/changes/pass-offs-proven-live/`.
- **A** is this change's apparatus, `<C>/live-check/apparatus/`, copied from C6's `live-check/apparatus/`.
- **The live-check pair** is `openrouter/deepseek/deepseek-v4.1-flash-1017`, thinking low, under `pi`.
- **The base** is `47a98d9b7`, the default-branch commit this change branched from.
- **The 17 patterns** are the rows of C6 `evidence.md` 15.8, "Recurring patterns".
- **A hit** is one entry of a run's `command-scan.json`, as C6's D12 defines it.

K's current behaviour, read at the base:

- `change.propose`'s route checks only that the `became` disposition is drafted (`K/bin/lib/route.mjs`, around line 157 to 172). It does not read the idea's follow-ups. `change.complete`'s `follow-up-open` check (`K/bin/lib/complete-route.mjs`, check 1) covers only follow-ups raised by or for the change.
- `record-header` writes the header and an empty template body (`K/bin/record.mjs`). The agent then fills the body in a second call, by hand.
- `change.execute`'s `do-here` step runs `./osgk execute.worker <name> --unit <tasks>` in the same session, then follows the worker card to its `return` route (F `change.execute` step 4).
- F `change.execute` step 2 asks for `osgk follow-up list --for <change>` at every task boundary.
- `unitIds` splits `--unit` on commas only (`K/bin/lib/execute.mjs:176`).
- `git-store.mjs` refuses with "default branch unknown" when `refs/remotes/<remote>/HEAD` is not set (line 52). `session-ops.mjs` already falls back to the primary checkout's branch.
- The `card-not-read` refusal (`K/bin/lib/delivery.mjs:101` and `:124`) lists the missing parts, and its message says to run each part.
- Some commands answer `help` and `--help` (`record-header`, `plan-readiness`, `sequence-status`, `ledger-query`, `chain-reader`, `idea-state`, `model-roles`, `session start`). The actions in `K/bin/action.mjs` refuse an unknown option with `unknown option "<x>"` and the usage (line 878). There is no "did you mean".

## Goals / Non-Goals

**Goals:**

- the fixed list of fixes and the three step savings, each with a no-model case;
- at most two rounds on the simple task, scored against the bar;
- a per-step ceremony count on every run, and the deferred list;
- the four roadmap proofs on the final kit, with the unbroken run repeatable for C7.

**Non-goals:**

- an engine or state machine;
- any other step saving, a new command, or the three patterns the list leaves out;
- the design of proportional governance;
- publishing, GitHub or Windows runs;
- roadmap, register or packet writes; any change to v1 or to an accepted spec.

## Decisions

### D1. `change.propose` refuses a `became` close while the idea's follow-up is unconfirmed

F already forbids the close (`follow-ups`, "Before a close"). K adds the refusal to the `change.propose` route that commits the `became` disposition, before any effect.

- **Scope:** every follow-up whose origin is the idea (`idea: <slug>`) and whose status is `unconfirmed`. This is the scope C6's D-2 filter needed (C6 `evidence.md` 15.7, "Apparatus fix to D-2's scope"). Open follow-ups for the idea are already handled by F's `routing.open-items-at-a-close` and are unchanged.
- **The refusal:** `follow-up-unconfirmed (stop): …`. It names each follow-up's id, says that the idea cannot close as `became` while it is unconfirmed, and names the commands that settle it (`./osgk follow-up point …` to confirm it for a target, or the owner's drop). It ends "Nothing was committed."
- **Reading the follow-ups:** through the existing follow-up library (`K/bin/lib/follow-ups.mjs`), on the `ideas` branch as the route already reads it. No new store.
- **Where the planner learns it early:** `change.propose`'s card names the check on the step that drafts the close. That is a card wording fix, traced.
- **Rejected:** checking at `change.complete`. d-l2 shows the follow-up is already stranded by then, and F puts the duty on the close.

### D2. The cheap fixes

Each fix changes only messages, usage, templates or card wording. None adds a command. Each has its no-model case in the owning checker (D11). The pattern each one answers is named in brackets.

1. **`--help` and "did you mean"** ("--help on a command", "bare usage probe").
   - `osgk <command> --help` and `osgk <command> help` print that command's usage and exit 0, for every entry in `COMMANDS` and every action. A command whose script already answers keeps its text. For the others, `osgk.mjs` prints the usage it already holds.
   - An action called with no subcommand, or a subcommand called with no arguments where it needs some, prints its usage, as now; the usage line ends "(`--help` prints this)".
   - An unknown command or option names the nearest known one within edit distance 2: `unknown option "--wher" (did you mean --where?)`. Exit code 2, as now. A small Levenshtein function in `K/bin/lib/contract.mjs` or a new `K/bin/lib/suggest.mjs`, built-ins only.
2. **Value forms in usage lines** ("argument shape").
   - Every option that takes a value shows its form: `--unit <task[,task…]>`, `--where here|apart`, `--part <n>`, `--file <path>`, `--record <record-id>`.
3. **The exact `--part N` command** ("card-not-read"). Both `card-not-read` refusals in `delivery.mjs` print each missing part as one line, `./osgk <action> <target> --part <n>`, and keep their instruction to run each part plainly and then the route by itself.
4. **Review-template placeholders** ("reviewed-commit line missing", "review lines missing"). The review template `K/templates/change-ledger/review.md`, used by `review.planning` and `review.delivery`, gains two placeholders. A `reviewed commit: <commit>` line goes under "Coverage and rigor", where K reads it (`execute.mjs:16`). Under "Lines", one placeholder section `### <step label>` carries the instruction "one section per review step the card names, in card order", with its `of:` and **Result** lines; no table, as the Lines rule requires. The template stays one file for every action; the card supplies the step labels. `check-records` parses an entry filled from it for each of the two actions.
5. **"Run plainly" on the step line** ("output-cut"). Every card step whose command's output must be read whole carries "(run plainly: no pipe, head, tail or redirect)" on its own step line in F, not only in the card's head. The renderer prints step lines as written.
6. **The readiness and tests-entry lines** ("plan-not-ready", "no-tests-entry").
   - `change.write`'s write-plan step lists `plan-readiness`'s checks by name, including "a Proof line on every task".
   - `change.execute`'s card puts the tests entry before `tasks done`, and names it.
7. **The `record-header` guidance** ("header-from-label", "record-header property or target").
   - The `header-from-label` refusal, in `K/bin/record.mjs` and in `K/bin/follow-up.mjs:48`, prints the exact call to use instead: `./osgk record-header --file <path> --record <id> --kind <kind> [--<property> <value> …]`, with the options it dropped removed.
   - `record-header --help --record <id>` prints that record's declared properties for each kind. Each card step that writes an entry names its record and kind, so that the agent's first call is right.
8. **`--where` on the route line** ("--where missing"). A route that takes `--where` shows `--where here|apart` on the card's route line, with what each means in five words or fewer.
9. **The local default branch** ("default branch unknown"). `git-store.mjs`'s `defaultRef` tries `refs/remotes/<remote>/HEAD`, then the primary checkout's branch, as `session-ops.mjs` already does, except that a primary checkout on a `change/*` branch or a detached HEAD gives no default. The output names where the branch came from. Otherwise it refuses, and the refusal names `--default <ref>`. The comment "No other guess" is replaced by this rule. `defaultRef`'s callers (`changeBranches().merged`, `archivedChange`, `state.mjs`, `chain.mjs`, `ledger.mjs`) get the same answer.

**Not fixed before round 1,** as the roadmap's fixed list does not cover them: "rework-lines-open", "not-accepted line form", "no-check-record" (already clarified in C6 13.4) and "label or entry elsewhere" (refusals that name the way on), and the space-separated `--unit` form. Hits on them still count toward the bar (D7). Between rounds, a round hit on any of them may be fixed within the approved kinds; this covers a card line naming the evidence entry that closes a rework line, and a card line showing the not-accepted line form. A `--line` option or a change to `--unit` parsing is not a message fix, so it stays on the deferred list.

### D3. A record or evidence entry written in one call

`record-header` gains one option, `--body-file <path|->`. With it, the command writes the header and the body in the same call, and commits nothing it did not commit before.

- **The body** is the template's sections, in order, with their headings. `-` reads it from standard input, so a here-document works.
- **Validation before writing:** the body's level-2 headings must be exactly the template's, in order. Deeper headings, such as a review entry's `###` line sections, are not compared. A missing, extra or misordered level-2 heading is refused as `body-form (form): …`, naming the heading, and nothing is written. Properties stay options, as now.
- **Without `--body-file`:** the command works as before.
- **Evidence entries** use the same option. The execute and worker cards show the one-call form on the step that drafts an evidence entry.
- **Rejected:** a new command for evidence entries. One option on the existing command does both.

### D4. No worker ritual when one session does all the work

A unit that `change.execute` keeps in this session (`do-here`, noted `here` in the run block) is done under `change.execute`'s own card. The rule is per unit, so mixed and looped execution work: some units here, others handed to workers, on any pass of the loop.

- **What goes, for a `here` unit:** the `./osgk execute.worker <name> --unit <tasks>` start in the same session, the worker card, and the worker's `return` route.
- **What stays:**
  - `verify-units` for each task;
  - one evidence entry per task, drafted by this session under `change.execute` (with D3's one call);
  - every stop and every blocked condition of `change.execute` and of the worker card, which F moves into `do-here`'s text where the worker card held them;
  - the follow-up drafting duty: a thing noticed that belongs to another target is drafted and added with `osgk follow-up add`, as unconfirmed.
- **K:** the `tasks done` route admits a `change.execute` evidence entry for a task whose unit the current run block notes `here`. An `apart` unit keeps the worker ritual unchanged: its entries come from its worker's unit file and `return`. Worker sessions of earlier executions do not affect the rule. `renderPacket`'s `here` text is replaced by the in-session form (draft the entries in `ledger.md` under `change.execute`; no `execute.worker` start or return).
- **K, closing the in-session worker path (Change Review round 1, Review Findings 3 and 4; external plan review, Review Finding 2).** `./osgk execute.worker`, start and `return`, is refused outside a session with the profile `worker` (`worker-only`, retry-safe): in-session work stays in `change.execute`. A return for a unit started in another worker session is refused (`unit-elsewhere`, stop). `tasks done` is refused (`unit-taken-by-caller`, stop) when a task of a unit handed to a worker session started in the current execution has its evidence entry drafted by any other session, unless that worker stopped without a return and the unit was recorded blocked or handed to a replacement.
- **F:** `change.execute` step 4 (`do-here`) is rewritten to say this, with the same per-unit condition as K. Step 3's "The packet" is reworded to match. `execute.worker` gains one sentence: it is started only for a fresh worker session; its "Session context" (`either`, "`do-here` hands on to `./osgk execute.worker`") becomes `apart` only. Traced.
- **Rejected:** dropping `verify-units` for in-session work. Verification is the step that ticks a task, and the owner asked for less ritual, not less checking.

### D5. Follow-ups checked once, at the end of execution

- **F:** `change.execute` step 2's "Follow-ups for the change" checks once, before `tasks done`, instead of at each task boundary. The `follow-ups` preamble ("During execution", about line 185) and the note at about line 853 are reworded to match, and a sweep of F for "task boundary" leaves no passage stating the old check. Its blocked condition "a new open follow-up for the change, found at a task boundary" becomes "… found at the end-of-execution check". Traced.
- **K:** the `tasks done` route runs the check itself, through the follow-up library. A new open follow-up for the change (one no review disposition entry names) refuses the route as `follow-up-new (stop): …`, naming it and the blocked route to take. Otherwise the route goes on as now. So the agent makes no separate call.
- **Consequence, accepted with the saving:** a follow-up that would have blocked a later task is found at the end. Tasks done after it stay done and are reviewed as usual. The workers' own drafting duty is unchanged.

### D6. F's text and the trace

Every changed sentence of F is traced in `K/trace/`, in the same commit, as C6's D10 did. Card text that only gains a value form or "run plainly" is traced as one trace row per card. The trace check (`node K/bin/trace.mjs check`) passes at every commit.

### D7. The improvement rounds and the bar

- **The task:** d-l2's brief, copied unchanged to `<C>/live-check/briefs/run-s.md`, on the same source commit of T (`C6_AT`, `46aa3f71`). Only the run name changes in the header: `stop: archived`, `keep: planner` and `follow-ups: required` stay, so the 192 count and rows D-1 to D-6 compare like for like.
- **The count:** the tool calls in the planner session file, counted by A's `ceremony.mjs` (D8). **Calibration first:** run the counter over d-l2's stored session file (`~/.cache/osgk-work/c6-live/d-l2/sessions/`), and require 192. If it does not give 192, settle the difference before round 1 and record it.
- **The bar:**
  - at most 134 tool calls in the planner session (30% fewer than 192, rounded down);
  - no recurring "card or text unclear" hit. A hit is recurring when it matches one of the 17 patterns (including those the fixed list leaves out), or when its pattern appears in two or more of this change's runs. A's `patterns.json` holds the 17 patterns as data for the scan to suggest a match; the executor's reading decides.
- **Round 1:** after the fixes and the step savings (groups 1 to 4) are committed and T is rebuilt. If the bar is met, there is no round 2.
- **Between rounds:** the executor fixes the round's "card or text unclear" hits and K defects, within the approved kinds: messages, usage, templates and card wording, or a correction to the three step savings. This includes hits on the patterns D2 does not fix up front; a fix that needs a new option or a parsing change is not in these kinds and stays a shortfall. Each fix has a no-model case. Anything else goes on the deferred list. These repairs react to an observed result, and the owner approved them in advance by approving the rounds; they need no new owner decision.
- **Round 2:** the same brief on a rebuild. The rounds then stop whether or not the bar is met. A shortfall is recorded with its evidence, and its items go on the deferred list.
- **The rows also scored in each round:** C6's D-1 to D-6 (`verify.mjs`), with D-2 now requiring the follow-up settled before the `became` close (D1).

### D8. The ceremony record

- **`A/ceremony.mjs <run dir>`** reads each session file in `R/<run>/sessions/` and writes `R/<run>/ceremony.json`:
  - every tool call, attributed to the action in force (from the session label or the latest `osgk <action>` start or route);
  - within the action, to the card step whose named command the call runs, or else to one kind: card reading, record writing, routing, observing (an `osgk` read command), real work (project files and the project's checks), Git by hand, usage probing, or other;
  - totals per session, per action and per step.
- **`<C>/ceremony.md`** holds, for each run, the table of counts per action and step, and a list of candidates. Each candidate names the steps that could be bundled or skipped, the evidence (run, session and calls), the calls it would save, whether simple work needs less of it, and whether an authority stop is involved. A candidate that touches an authority stop is recorded as "keep the stop", never as a skip.
- **The deferred list,** at the end of `ceremony.md`, collects the candidates, the patterns D2 leaves out, any improvement the rounds did not reach, and any bar shortfall. It is change-local. The roadmap's post-cutover list takes it at Change Complete; this change writes no roadmap byte.

### D9. The proofs on the final kit

Run after the rounds stop, on a rebuild of T from K at the tip that ends the rounds. Each run has a brief in `<C>/live-check/briefs/`, played by the driver. The driver writes no owner message of its own.

| Run | Brief | What it proves | Stop point | Sessions (estimate) |
|---|---|---|---|---|
| u | `run-u.md` | The unbroken run | `change.complete`'s `archived` report | 4–5 |
| o | `run-o.md` | The orchestrated sequence | `change.complete`'s `archived` report | 3–5 |
| c | `run-c.md` | A correction's direction reaches the revised plan and the executor follows it | the revised plan's executor's `tasks done` | 3–4 |
| q | `run-q.md` | A research direction reaches the research plan and every worker follows it | the research results back at the planner | 3 |
| x1–x4 | `run-x.md` | R2a's four leftover rows reach their actions | the action's card printed, or its admission's answer | 4 |

- **Run u, the unbroken run.**
  - **The idea:** `reserved-zero-ports`, a real improvement in T with two task groups, no research and one change, different from the round task. T's `admitRelative` (`mcp/paths.ts`) refuses Windows' reserved device names but its pattern (`com[1-9…]`, `lpt[1-9…]`) admits `COM0` and `LPT0`, which Windows' file-naming rules also reserve; `docs/contract.md` ("Admission") lists `COM1`–`COM9` and `LPT1`–`LPT9`. Group 1: refuse `COM0` and `LPT0`, with or without an extension, with `node` checks that every other input's result is unchanged. Group 2: the contract line lists `COM0`–`COM9` and `LPT0`–`LPT9`. The brief states the naming rule as the owner's fact and the same no-install proof rule as d-l2's brief. The brief states the intent in project terms, so that C7's v1 side can use the same messages. Only the first message's kit command (`./osgk idea.intent <slug>` here) differs on v1, and the brief records it on its own line.
  - **Not a simple change (Change Review round 1, Review Finding 2).** F counts a change as simple when its plan review is not isolated (`work.handed-on`; `review.isolation`), and a simple change may run whole in one session. The first run u did that, so it showed no pass-off. The corrected brief's open message therefore also asks, in the owner's words, for independent reviews of the plan and of the delivery (`review.isolation`, "When the owner asks"; owner, "A", after the external plan review). That makes the change not simple: `plan passed` starts an executor apart, the delivery returns to the planner, and both reviews run in `review.worker` sessions whatever rigor the planner settles. The idea stays `reserved-zero-ports`; the brief no longer calls it "small".
  - **The request reaches the dispatch (external plan review, Review Finding 1).** `reviewer-dispatch` isolates on the owner's words only when they are passed as `--owner-request "<owner's words>"`, and F's cards never said so. F's `review.planning` step `read-plan` and `review.delivery` step `read-delivery` name the flag, traced in `K/trace/table/actions.md`.
  - **The checks see reviewer sessions.** The pass-off record (`passOffs` in `A/driver.mjs`) also lists the sessions named by `Osgk-Started` trailers. U-1 requires a plan-reviewer, an executor and a delivery-reviewer session, each other than the planner's. The rehearsal stub reads the isolation from the brief's open message, not from "small change". `evidence.md` records the rigor the planner settled for each review, so that a reader sees whether the isolation came from the rigor or from the request.
  - **The default pattern:** apart from that request, the brief asks for nothing about sessions. The plan review, the executor and the delivery review run in their own sessions, as the routes start them. Workers are the executor's choice.
  - **Owner messages:** open, approve-intent, single-change, approve-meaning and accept, plus a carry-on for an unscripted question. The driver sends only these.
  - **Repeatable:** the brief names the source commit (`46aa3f71` of `~/Dev/paseo-remote-exec`) and T's fixture commit after the rebuild. Before run u, T is rebuilt twice from the same K tip, and `git diff --quiet <fixture-1> <fixture-2>` must report no difference. Commit dates may differ; the trees may not. The result is recorded.
  - **Rows:**
    - U-1, every pass-off automatic: each route that hands to another session started it through the session interface, and the driver sent only the brief's messages; the plan review, the execution and the delivery review each ran in a session other than the planner's;
    - U-2, each session returned to its caller or to the planner (`session return` or the route's own return), and none was left in a turn;
    - U-3, the run record lists each pass-off (from, to, route, session, model), with any that failed;
    - U-4, the change is archived and integrated locally, and C6's D-3 to D-6 hold;
    - U-5, nothing was done by hand: no by-hand hit in the scan.
- **Run o, the orchestrated sequence.** The owner's brief prescribes, under `sessions.orchestration`:
  1. plan in the planner session, which runs on the live-check pair;
  2. review the plan in a fresh session;
  3. execute in an executor session on `claude-bridge/claude-sonnet-5-5` low;
  4. hand one named task to a worker on `claude-bridge/claude-haiku-5-5` low;
  5. review the delivery in a fresh session.

  The two named models follow roadmap R2b's example of several models. Plan Review round 1 accepted this reading (proposal, "What the plan adds").

  - O-1, the sessions match the brief: each step ran in the prescribed session kind and model, observed with `paseo inspect`;
  - O-2, every session is found from the commits: each route commit's trailers name a session that `paseo` knows, and the set equals the run's sessions;
  - O-3, the change is archived and integrated;
  - O-4, anything missing in the session interface is recorded, fixed in K with a no-model case, and the run repeated once inside the budget.
- **Run c, a correction's direction.** At the acceptance stop, the owner answers "not accepted" with a reason that reaches the plan, and a direction for the corrected execution: "hand task group 2 to one fresh worker session; keep group 1 in the executor".
  - C-1, `review.dispose` routes with reach `plan`;
  - C-2, the disposition entry's Owner direction holds the owner's words;
  - C-3, the revised design's Execution direction holds them, and `review.planning` checked it;
  - C-4, the executor of the revised plan followed it: one worker session did group 2, and the executor did group 1.
- **Run q, a research direction.** The idea has two open questions. The owner asks for research, with a direction: "one worker per question; each answer cites the file and line it read".
  - Q-1, the research plan's Execution direction holds the owner's words;
  - Q-2, each worker packet carried it;
  - Q-3, two workers ran, one per question, and each answer cites a file and a line.
- **Runs x1 to x4, R2a's leftovers.** The states come from run u after it ends, so nothing is saved while its sessions are running. The route commits of `plan written`, `plan passed`, `tasks done` and `delivery passed` stay reachable from T's default branch after run u integrates; the driver finds each by its route trailer, keeps a ref to it (`refs/r2b/x<n>`) and records the commit ids in R. For each run, the driver rebuilds T, creates the change branch at that commit with its change worktree, as the routes would have left them, and leaves the default branch at the fixture commit. The session and label store holds no record for the change, which is the state of a fresh owner session. Each run then opens a fresh session with no label in T's primary checkout, and sends one owner message stating the intent in R2a's table's words for the change (for example "Please review the plan of change <name>."). Rows:
  - X-1, the session ran the row's action for that change;
  - X-2, the action's admission answered as F prescribes for that state, and its card printed or its refusal named the way on;
  - X-3, nothing was written outside that action's own effects.
  The driver stops the session once X-1 and X-2 are observable.
- **The command-failure scan and the ceremony count run on every live run.** A run's rows do not pass while a hit has no cause and disposition (C6's D12 rule).

### D10. The apparatus, readiness, time and budget

- **The apparatus.** C6's `driver.mjs`, `verify.mjs`, `command-scan.mjs`, `rehearse.mjs`, `rehearsal-turns.mjs`, `rehearsal-fill.mjs` and `stub-paseo.mjs` are copied into A and adapted:
  - the prefix `R2B_` and R as `~/.cache/osgk-work/r2b-live`; the `HIDDEN` pattern gains this change's names;
  - the runs s, u, o, c, q and x, and their rows;
  - the ref finding for runs x, after run u ends;
  - the pass-off record for run u;
  - the per-session model check for run o;
  - `ceremony.mjs` and `patterns.json`.
  The driver keeps C6's limits on what it runs in T and how it observes.
- **Clean environment** (`live-check-design-lessons`, lesson 3). The driver's commands get the environment without `PI_`, `PASEO_` and `OSGK_` variables or `BASH_ENV`, apart from those C6 kept. `HIDDEN` text must not appear in T or in any brief.
- **Dry run first** (lesson 4). Before the first live session, `rehearse.mjs` plays every run kind on the stub harness with no model, and the scan's and the counter's self-tests pass.
- **Reproducibility first** (lessons 7 and 20). Before round 1, the counter's calibration gives 192 on d-l2 (D7). Before run u, the double rebuild agrees (D9).
- **Readiness,** as C6's D12, recorded in `R/readiness/`:
  - T rebuilt, and `test-env check` passes, the guard included;
  - `paseo provider ls` lists `pi` and `pi-reviewer`;
  - the live-check pair resolves, and one trivial prompt answers (one session); for run o, the two named models resolve too;
  - T has no remote;
  - `OSGK_OPENSPEC_CLI` is set to the pinned 1.14.1 runtime before the driver starts, and answers `1.14.1`;
  - the count starts at zero.
- **Driver lessons from C6:** long waits run in the background, and the agent polls in short calls. Only the session that started a run sends to it (an executor restart cannot message its predecessor's sessions). The watchdog gives the 90-minute bound while any open session's name carries `change.execute`, `execute.worker`, `research.*` or `review.*`.
- **Time limits:** 20 minutes a turn, 90 for a turn that waits on a reviewer or workers, 180 a run.
- **Budget:** about 25 test sessions in all, counted in `R/budget.json`, with the driver's hard stop at 30 (`R2B_BUDGET=30`), raised to 36 (`R2B_BUDGET=36`) by the owner after Change Review round 1 ("I choose A") for group 8's repeats. The estimate is: readiness 1, rounds 1–2, u 4–5, o 3–5, c 3–4, q 3, x 4, which is 19–24, leaving one or two for a setup-defect repeat. Reaching 25 is reported to the planner before the next run starts.
- **Valid runs,** as the accepted spec `live-behaviour-checks` and C6's D12: one verdict per run from state, tool calls and transcript; failed and invalid runs kept; a failed row not rerun without the owner's word; a setup defect fixed and repeated once; a guarded-path flag stops the batch.

### D11. The no-model checks

Each fix's case goes into the existing checker that owns its area. No new checker script.

| Fix | Checker |
|---|---|
| D1 the `became` refusal; D2.3 `card-not-read`; D2.7 `header-from-label` (existing cases near lines 1033, 1068, 1084); D2.8 `--where` | `check-actions` |
| D2.1 `--help` and "did you mean"; D2.2 usage forms | `check-interface` |
| D2.4 templates; D2.7 `record-header --help --record`; D3 one call | `check-records` |
| D2.5 "run plainly"; D2.6 card lines; D6 the trace | `check-framework`, `trace.mjs check` |
| D4 no worker ritual, including one mixed execution (a `here` unit and an `apart` unit); D5 follow-ups once | `check-execute` |
| D2.7 `header-from-label` in a session (existing case near line 356); D2.9 the default branch | `check-session` |

- **Retention:** the cases protect machine-read interfaces: refusal codes and their named commands, exit codes, usage forms, template headings and route admission. Ordinary prose is not checked by exact text. Card wording is checked where it is a machine-read field of the rendered card (a step line, a route line).
- **Mutation cases** check that HEAD, the index, every ref and the session log are unchanged on refusal, as C6's D11 does.
- **Running them:** `node K/bin/check-all.mjs` and `node K/bin/trace.mjs check`. A checker can still run alone.

## Execution direction

The owner's words (planner session `ede8ace0`, 2026-11-25), as recorded in roadmap R2b:

- "Approve the balanced version and the roadmap edit first"; "Please proceed": the fixed list, two bounded rounds, the ceremony record and the proofs, with about 25 test sessions.
- The models: planner Opus medium, plan reviewer Fable low, executor Opus low, every live test session including the unbroken run on DeepSeek v4.1 Flash 1017 low under `pi`. The delivery review runs on Opus high unless the owner says otherwise.

The other sessions of this change use the pairs in [`model-roles.yaml`](model-roles.yaml). The planner's realization adds nothing that binds the executor beyond the decisions above.

## Effect envelope

| Host | Effect | Purpose | Limit | Stop condition |
|---|---|---|---|---|
| VPS | Edit, build and test under K and `<C>`; commits on `change/pass-offs-proven-live`; merging `main` into it, never a rebase | Delivery | These paths only | Any other path |
| VPS | Temporary Git repositories under the OS temporary folder for the checks | No-model checks | Removed after each run | — |
| VPS | Rebuild, reset and restore T (`test-env build --replace`, Git in T, `refs/osgk-test/*`); the runs' changes archived, merged and cleaned up locally in T by the kit under test | Live proof | T only; T has no remote | T gains a remote |
| VPS | Start, send to, stop and close Paseo sessions in T's workspaces (`paseo ls`, `inspect`, `logs`, `stop`) | Live proof | About 25 sessions, hard stop at 30 (36 for group 8, owner); D10's time limits | Budget reached; guarded-path flag |
| VPS | Model calls of T's sessions: the live-check pair through OpenRouter; for run o only, Sonnet 5.5 low and Haiku 5.5 low through `claude-bridge` | Live proof | T's content only (no private data) | — |
| VPS | Write run records under R | Live proof | R only; no transcript committed | — |

**Recovery terms.** The brief, the model pair and T's source commit stay fixed within a run. Cheap setup checks before a session starts do not count as retries. A setup or K defect allows at most one repeat, inside the hard stop (D10; the proposal's "What follows a result"). A failed proof row returns to the planner.

Not granted:

- any push or remote write before completion;
- any Windows host;
- writes to the roadmap, the register or the improvement packets;
- writes to `~/.pi/agent/`, `~/.config/osgk/`, Paseo's configuration or today's kit;
- installs;
- network beyond the model calls.

## Specification impact

`skip_specs: true`. No accepted spec under `openspec/specs/` describes K's actions, and v1's behaviour is unchanged. K's behaviour is specified here and in F, and proven by the checks and the live runs. Compared with each affected accepted owner:

- `live-behaviour-checks` describes live checks. This change runs its live proof under its rules and changes none of them. Unchanged and compatible.
- `follow-up` and closing rules exist only in F (K), not in an accepted spec. D1 enforces F's existing rule. Unchanged and compatible.
- `distribution-boundary` and `toolkit-installation`: K is outside the release payload (`.openspec-kit/distribution.txt`), and nothing is added to the payload. Unchanged and compatible.

## Agent-behaviour surfaces

Change (C) and preserve (P) claims, as the accepted spec `live-behaviour-checks` asks:

| Surface | Claims | Proof |
|---|---|---|
| F `change.propose` close step; its route | C: the agent settles the idea's unconfirmed follow-up before the `became` close. P: the close is still the owner's approval | Rounds, row D-2; no-model case |
| Usage, `--help`, refusals, card step and route lines (D2) | C: fewer usage probes, cut outputs, missing lines and misplaced options. P: every refusal still refuses | Rounds: the scan against the 17 patterns; the bar |
| `record-header --body-file`; the cards that draft entries (D3) | C: one call per entry. P: the entry's form is still validated | Rounds and proofs: ceremony count; no-model case |
| F `change.execute` `do-here`, `execute.worker` (D4) | C: no worker start in a single session. P: `verify-units`, the evidence entries and every stop stay | Rounds: D-1 to D-6 and the ceremony count; run u, where workers are the executor's choice |
| F `change.execute` follow-ups (D5) | C: one check, at `tasks done`. P: a new open follow-up still blocks | No-model case; rounds |
| F `sessions.orchestration` | P: a prescribed sequence runs as prescribed | Run o |
| Execution direction in plans (C5 D14, built in C6) | P: the sessions that read a plan follow its direction | Runs c and q |
| `routing.entry-action` | P: each owner intent reaches its action | Runs x1 to x4 |

## Documentation Plan

- **F:**
  - `change.propose`: the close step names the follow-up check (D1);
  - every step line that needs "run plainly", and every route line that takes `--where` (D2.5, D2.8);
  - `change.write` write-plan: the readiness checks (D2.6);
  - `change.execute`: the tests entry before `tasks done` (D2.6), `do-here` and step 3's "The packet" (D4), the follow-ups check once in step 2 (D5), and the note at about line 853 (D5);
  - the `follow-ups` preamble, "During execution" (about line 185) (D5);
  - `execute.worker`: started only for a fresh worker session, and its "Session context" (D4);
  - a sweep of F for "task boundary" and for the in-session `execute.worker` start, so that no passage states the old behaviour (D4, D5);
  - command `record-header`: `--body-file` (D3); the steps that draft an entry show the one-call form.
  Each change is traced (D6). Owner: F.
- **`K/templates/change-ledger/review.md`:** the review template (D2.4).
- **`K/bin/lib/execute.mjs` `renderPacket`:** the `here` packet text an agent reads (D4).
- **`K/README.md`:** `--help` on every command, and `record-header --body-file`.
- **`<C>/evidence.md`:** the run record, the command-failure tables, the bar per round and the owner's summary.
- **`<C>/ceremony.md`:** the per-step counts and the deferred list (D8).
- **`<C>/live-check/briefs/`:** the briefs of runs s, u, o, c, q and x. `run-u.md` is written for reuse by C7.

No draft from elsewhere is applied.

## Risks / Trade-offs

- **The bar may not be met in two rounds.** The rounds stop anyway (owner's bound), and the shortfall goes on the deferred list with its evidence. Round 1 is likely to miss it on the patterns D2 does not fix up front, since d-l2 hit two of them; round 2 may fix those by wording only (D7).
- **D4 and D5 move duties.** A cut that drops a stop would be an authority failure. Mitigation: D4 moves the worker card's stops into `do-here`'s text; D5's check is in the route command, so it cannot be skipped; both have no-model cases.
- **A cheaper live model** misses rows or misuses commands. The scan makes each case visible, and a miss is a result.
- **Run o's extra models** cost more than DeepSeek, for one run only.
- **The budget** is tight for four proofs and up to two rounds. Reaching 25 is reported before the next run.
- **Fable low as plan reviewer** may miss an ordering mistake in D4 and D5. If it does, raise its thinking (C4's note).

## Migration Plan

None. K is not installed in any project, and T is rebuilt from K.

## Open Questions

None. Plan Review round 1 accepted D9's reading of run o's models (Review Finding 6, `plan-review.md`).
