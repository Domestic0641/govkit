# Evidence: every pass-off proven live (item R2b)

Entries are recorded under their task numbers as execution goes. The summary for the owner is written last (task 7.2).

## Summary for the owner

**The result.** Of the roadmap's four proofs, two are shown and two are not.

- **Shown:** R2a's leftovers (x1 to x4, every row passes) and the orchestrated sequence (o-l1, every row passes after the K fix for O-2).
- **Not shown, the unbroken run:** u-2 passes U-1 to U-4, with the plan review, the executors and the delivery review each in their own session. U-5 fails: an executor ticked tasks by editing `tasks.md`, and `tasks done` accepted the ticks. K now refuses that (`tick-unverified`, 8.11), but the live repeat does not fit the budget, so U-5's live proof returns to the planner.
- **Not shown, the correction direction:** c-2 passes C-1, C-3 and C-4, and fails C-2: the disposal's `authority` line does not quote the owner's reason. It returns to the planner.

The research direction (q-2) passes Q-1 to Q-3. Reproducibility passes. The bar (planner calls 134 or fewer, no recurring "card or text unclear" hit) was not met in either round. The session budget is at 36 of 38: the owner raised the hard stop from 30 to 36 after Change Review round 1, and from 36 to 38 before c-2.

### Fixes and their cases (Automated Evidence)

| Item | Result | Case |
| --- | --- | --- |
| 1. The `became` refusal | pass | 1.1, `check-actions` |
| 2. `--help` and "did you mean" | pass | 2.1 |
| 3. Value forms in usage | pass | 2.2 |
| 4. `card-not-read` names `--part N` | pass | 2.3 |
| 5. Review-template placeholders | pass | 2.4, `check-records` |
| 6. Card wording | pass | 2.5, the framework render checks |
| 7. `record-header` guidance | pass | 2.6 |
| 8. The local default branch | pass | 2.7 |
| 9. (withdrawn at Plan Review) | — | — |
| 10. `record-header --body-file` | pass | 3.1 |
| 11. No worker ritual | pass | 3.2 |
| 12. Follow-ups once | pass | 3.3 |

Fixes made while the runs went on, each with a no-model case:

- The `becameUnconfirmed` defect found by s-2 (`d6588c7dd`).
- The follow-up draft fix for D-2 (`901e76080`, `check-actions` group 7).
- `Osgk-Started` trailers for started sessions, after O-2 failed (`e3723bfa3`, `check-session` group 3).
- Change Review round 1 (`879e29cc2`): the in-session worker path closed (8.1, `check-execute`), the body headings before the first call (8.2, `check-records`), the ceremony attribution (8.3, `ceremony.mjs --self-test`).
- The route lookup under one second (`3b5f78c0a`, 8.11 (1), `check-session` groups 30 to 32).
- `tick-unverified` for tasks ticked by hand (8.11, `check-execute` group 13).

`check-all`: 9 checkers, no failures, 353 s on 4 cores (8.11).

### Verdicts changed by verifier corrections after the result

Three verdicts were changed by verifier corrections made after the result was seen. Each is disclosed in its entry:

- s-1 D-1 and D-2 (5.2): apparatus fixes before scoring the round.
- c C-2 (6.4): the row first wanted the owner's reason in the Owner direction section.
- c-2 C-1, C-3 and C-4 (8.9): the row scored the first disposal with reach `plan` (a blocker's) instead of the owner's not-accepted disposal. Re-scored, run c keeps every verdict.

s-3, u-2 and q-2 were scored by a verifier fixed before their results.

### The rounds against the bar (ceremony.md)

| Round | Planner calls (bar 134; d-l2 192) | Recurring "card or text unclear" | C6 rows |
| --- | --- | --- | --- |
| 1, s-1 | 247 | 25 of 49 (P1, P3, P5 ×12, P6, P8, P9, P10, P14) | all pass after apparatus fixes (5.2) |
| 2, s-3 | 191 | 4: P5, P6, P9, P10 | D-2 and D-5 fail; the rest pass |

The bar is not met. Following D7, the rounds stopped after round 2. The D-2 fix landed after s-3 and has its case; the D-5 self-close check is deferred.

### The proofs, run by run

| Proof | Run | K | Rows |
| --- | --- | --- | --- |
| Reproducibility | 6.1 | `901e76080` | two rebuilds give identical results: pass |
| The unbroken run | u | `901e76080` | U-1 and U-5 fail; U-2 to U-4 and S pass (superseded by u-2) |
| | u-2 | `879e29cc2` | U-1 to U-4, D-3 to D-6 and S pass; **U-5 fails** (hand ticks; K fixed at 8.11; live proof returns to the planner) |
| R2a's leftovers | x1 to x4 | `901e76080` | every row passes. Reused, not repeated: since `901e76080`, the only admission change is `execute.worker`'s refusal outside a worker session; x1 to x4 start `review.planning`, `change.execute`, `review.delivery` and `change.complete` at a card stop, and the other changes (route trailers, the session lookup, record-header help and refusal text, the `tasks done` checks) commit nothing at that stop |
| The orchestrated sequence | o | `901e76080` | O-2 fails (superseded by o-l1) |
| | o-l1 | `e3723bfa3` | every row passes, 5 of 5 sessions named |
| Correction direction | c | `e3723bfa3` | C-1 to C-3 pass; C-4 fails (superseded by c-2) |
| | c-2 | `3b5f78c0a` | C-1, C-3, C-4 and S pass; **C-2 fails** (model error; returns to the planner) |
| Research direction | q | `e3723bfa3` | Q-1 to Q-3 fail on the brief (superseded by q-2) |
| | q-2 | `3b5f78c0a` | Q-1 to Q-3 and S pass |
| (round 1) | s-1 | `33cffdc27` | see the rounds above |
| (stopped) | s-2 | `9bea44771` | not scored: a K defect in D1 stopped it (5.4) |
| (round 2) | s-3 | `d6588c7dd` | see the rounds above |
| (stopped) | c-2's first attempt | `879e29cc2` | not scored: the owner stopped it for the slow routes (8.9) |

### Command failures (the scan, on every run)

Every hit has a cause and a disposition (S passes on every scored run). Counts are from each run's `R/<run>/scan-dispositions.json`; the o-l1 and c rows were corrected here from an earlier count (o-l1 was 13/3/17, c was 7/8/8).

| Run | Hits | Card or text unclear | Model error | Expected refusal | Harness | K defect |
| --- | --- | --- | --- | --- | --- | --- |
| s-1 | 49 | 25 | 19 | 5 | 0 | 0 |
| s-3 | 29 | 4 | 15 | 9 | 0 | 1 (P14, deferred) |
| u | 12 | 3 | 4 | 5 | 0 | 0 |
| x1 | 4 | 0 | 0 | 3 | 1 | 0 |
| x2 | 1 | 0 | 0 | 1 | 0 | 0 |
| x3 | 3 | 0 | 2 | 1 | 0 | 0 |
| x4 | 3 | 0 | 1 | 2 | 0 | 0 |
| o | 28 | 13 | 6 | 9 | 0 | 0 |
| o-l1 | 33 | 14 | 3 | 16 | 0 | 0 |
| c | 23 | 7 | 9 | 7 | 0 | 0 |
| q | 10 | 3 | 1 | 6 | 0 | 0 |
| u-2 | 36 | 0 (as classified at 8.8) | 15 | 17 | 1 | 3 (hand ticks; fixed at 8.11) |
| c-2 | 36 | 5 (P3 ×2, P5 ×2, P6) | 8 | 18 | 2 (stale labels) | 3 (hand ticks; fixed at 8.11) |
| q-2 | 29 | 2 (P3, body-form) | 9 | 18 | 0 | 0 |

s-2 and c-2's first attempt are not scanned for a score. The recurring patterns and the candidates are on the deferred list in `ceremony.md`. `body-form` recurred once after 8.2 (q-2) and is named there as a D3 regression.

### Sessions and limits

- 36 sessions used of the hard stop of 38.
- The live-check pair: `openrouter/deepseek/deepseek-v4.1-flash-1017` low until u-2's provider outage, then `deepseek/deepseek-flash` low on the DeepSeek provider by the owner's switch (c-2 and q-2 ran on it throughout).
- Not run live: publishing, the GitHub policy and Windows (C7).
- Returned to the planner, as "What follows a result" says: U-5's live proof, c-2's C-2, and the governance miss at c-2 call 157 (the round limit passed without the owner).

## 1.1 The `became` refusal (Automated Evidence 1)

- **Change:** `K/bin/lib/route.mjs` gains `becameUnconfirmed`, which reads the idea's follow-ups through `listFollowUps` (origin `idea <slug>`, status `unconfirmed`, committed and drafted). `K/bin/action.mjs` calls it in `meaning written` after `change-records-missing` and before the preflight and either commit, and refuses `follow-up-unconfirmed (stop)`, naming each id with its `./osgk follow-up point …` and `./osgk follow-up drop …` commands, ending "Nothing was committed."
- **F:** `change.propose` `write-meaning`, item "Follow-ups", names the check. Traced: `K/trace/table/actions.md`, `change.propose` "New text".
- **Proof:** `node K/bin/check-actions.mjs 7`: ok. The new case raises one unconfirmed follow-up with origin `idea one`, then checks the refusal, with HEAD, the index, every ref and the session file unchanged; it then confirms the follow-up (`point`) in one scratch repository and drops it in another, and the route commits both commits as before. With the `throw` disabled, both refusal expectations fail (2 problems), so the case detects the defect.

## 1.2 Group 1 checkers

- `node K/bin/check-all.mjs`: "total 406.5 s on 4 cores, no failures", exit 0. `node K/bin/trace.mjs check`: 0 problems.

## 2.1 `--help` and "did you mean" (Automated Evidence 2)

- **Change:** every action now answers `--help` and `help` with its usage and exit 0, without the whole-output check (`K/bin/action.mjs`); every command already did. Each command's and the action's usage line ends "(--help prints this)"; `osgk`'s own first line says so too. New `K/bin/lib/suggest.mjs` (Levenshtein, the unique nearest within 2) names the nearest known command (`osgk.mjs`), subcommand (`follow-up`) or option (the action options and the routes' options in `action.mjs`, and the unknown-option sites of 29 command scripts).
- **Choice recorded:** `help` as the first word after an action is read as the usage request, so an idea or change named `help` cannot be started by that word. No target of that name exists in the kit's records.
- **Proof:** `node K/bin/check-interface.mjs 12`: ok. It runs `osgk <c> --help` and `osgk <c> help` for all 35 `COMMANDS` entries and all 13 actions (exit 0, a `usage:` line, the marker), `osgk --help`, an unknown command (`worktre` → "did you mean worktree?"), a far one (no suggestion), an unknown action option (`--wher` → `--where`), an unknown route option, and an unknown command option (`worktree verify --rep` → `--repo`).

## 2.2 Value forms (Automated Evidence 3)

- **Change:** the usage of `record-header` and `follow-up add` shows `--action <action> --route <route> --session <session> --source "<source>" --purpose "<purpose>" [--authority "<authority>"] --base <commit> --summary "<one line>" [--date <yyyy-mm-dd>]` in place of `…`; `github-repository-policy` shows `--repository <owner/repo>`; the action usage shows `execute.worker <change name> --unit <task[,task…]>`, `change.execute <change name> --tick <task>` and `change.complete [<change name>] --step <step label> [--apply]`. `--unit` parsing is unchanged (`K/bin/lib/execute.mjs` not touched).
- **Proof:** `node K/bin/check-interface.mjs 13`: ok. For every `COMMANDS` entry and the action usage, every `--option value` pair in a usage line has a `<…>` or `a|b` form. One exception is named in the check: `--reset fresh`, the one literal value `--reset` takes. A planted bare value (`--file path`) is reported.

## 2.3 The exact `--part N` command (Automated Evidence 4)

- **Change:** the `card-not-read` refusal for missing or cut parts (`K/bin/lib/delivery.mjs`, `cardCheck`) prints each missing part as one line, `./osgk <action> <target> --part <n>   (part <n>: <what was seen>)`, and keeps its instruction to run each part plainly and then the route by itself. The no-card refusal already printed `Run: ./osgk <action> <target>` and is unchanged. `--part` ignores the target word, so the printed command runs as shown.
- **Proof:** `node K/bin/check-actions.mjs 4`: ok. The four existing `card-not-read` cases (a part absent, cut at its end, at its start, in the middle) now expect the line `./osgk idea.intent one --part 2   (part 2: …)`, with nothing changed on refusal.

## 2.4 Review-template placeholders (Automated Evidence 5)

- **Change:** `K/templates/change-ledger/review.md` gains a `reviewed commit: <commit>` line under "Coverage and rigor" (where `dispatch.firstLine` and `complete.mjs` read it) and a `### <step label> · <what was checked>` section under "Lines", with its `of:` line and the three bullet placeholders, one section per card step.
- **Proof:** `node K/bin/check-records.mjs --section=40`: ok. An entry built by the writer and filled from the template for review.planning (8 steps) and review.delivery (4 steps) parses and validates, its reviewed commit reads back through `firstLine`, and `readLines` gives one line per step with its `of`. Sections 1 and 2 (templates and examples round-trip) still pass.

## 2.5 Card wording (Automated Evidence 6)

- **Change:**
  - "Run plainly" (D2.5): each of the 25 step lines in F's Actions that prints a fetched rule (`./osgk rule …`, the one command besides the action and its parts whose output is checked whole) now ends that command with "(run plainly: no pipe, head, tail or redirect)". The 24 trace rows that quote those sentences were updated to match.
  - The readiness checks (D2.6): `change.write`'s `write-plan` gains "**The readiness checks.**", naming `plan-readiness`'s six checks as `K/bin/lib/readiness.mjs` runs them, including "a Proof line on every task".
  - The tests entry (D2.6): `change.execute`'s `are-the-tasks-done` gains "**The tests entry, before `tasks done`.**", which names the `change-ledger` › evidence entry of the tests run before the commit, ahead of the Routes section.
  - `--where` (D2.8): F's routes carry no Effects (invariant: "a route has none, its command does"), so the line is added by the renderer (`K/bin/lib/render.mjs`). On the routes that take `--where` (review.planning's `plan passed` and review.dispose's `rework`, the two `action.mjs` accepts), the route's first line is followed by `  - Take it with: \`--where here|apart\` (here: this session, a simple change; apart: a fresh executor session)`.
  - Trace (D6): two "New text" rows in `K/trace/table/actions.md`, for the readiness line and the tests-entry line.
- **Proof:** `node K/bin/check-framework.mjs`: every case ok, including three new ones: every rule-printing step line says "run plainly"; the write-plan readiness line names every check and the tests entry comes before `tasks done`; the two routes show `--where here|apart` and no other card does. `node K/bin/trace.mjs check`: 0 problems.

## 2.6 The `record-header` guidance (Automated Evidence 7)

- **Change:**
  - The `header-from-label` refusal (`K/bin/record.mjs`, `headerFromLabel`; `K/bin/follow-up.mjs`, `fromLabel`) now reads "…; drop --x. Run instead:", then the exact call (`./osgk record-header …` or `./osgk follow-up add …`) with the options as given, minus the dropped ones and quoted for the shell, then "Nothing was written." The call is built by `exactCall` in `K/bin/lib/suggest.mjs`. `follow-up.mjs` printed only a refusal's first line, so this one refusal is marked to print whole.
  - `osgk record-header --help --record <id>` (in either order) prints each kind of that record, the target option it needs, and every declared property with its value form from the kit template (for example `--coverage new | bounded | effectively new | unbounded`). An unknown record exits 2 and names the nearest one. `--help` alone still prints the usage. `K/bin/osgk.mjs` keeps `--record <id>` when it hands `--help` to `record.mjs`.
- **Proof:**
  - `node K/bin/check-actions.mjs 10`: ok. Each of the six options refused under a label gets the exact three-line message, with the call equal to the given options minus the dropped one; the worker `--change` case (near line 1086) expects the call without `--change`.
  - `node K/bin/check-session.mjs 6`: ok (the case near line 356): `follow-up add --action` prints `./osgk follow-up add --for …` with `--source s` and without `--action`.
  - `node K/bin/check-records.mjs --section=41`: ok. For all 5 records, in both orders, every kind and declared property is shown; the coverage values; an unknown record; plain `--help`.
  - `node K/bin/check-interface.mjs 12 13`: still ok.

## 2.7 The local default branch (Automated Evidence 8)

- **Change:** `K/bin/lib/git-store.mjs` gains `defaultRefFrom`, which returns `{ref, from}`; `defaultRef` returns its `ref`, so every caller gets the same answer. The order is: `--default`; then `refs/remotes/<remote>/HEAD`; then the branch the primary checkout (the first entry of `git worktree list`) has checked out, unless it is a `change/*` branch or a detached HEAD, with `from` naming that checkout. Otherwise it refuses: `default branch unknown (pass --default <ref>; refs/remotes/<remote>/HEAD is not set, and <why>)`. The comment "No other guess" is replaced by this rule.
- **Proof:**
  - `node K/bin/check-session.mjs 29`: ok. The cases are: no remote (main from the primary checkout, also when asked from a worktree on `change/x`); a remote with no HEAD ref (the same), then with HEAD set (`origin/main`); the primary checkout on `change/y` (refused, naming `--default`; `--default main` wins); and a detached primary checkout with no remote HEAD (refused).
  - Two existing "no default branch" cases assumed that a repository with no remote HEAD has no default. They now detach the primary checkout first: `check-records.mjs` section 5, which also checks that the primary branch is the default before detaching, and `check-interface.mjs` group 8. Both pass.

## 2.8 The checkers, group 2

- **Proof:** `node K/bin/check-all.mjs`: "total 364.8 s on 4 cores, no failures", exit 0 (log `/tmp/r2b-checkall2.log`). Every suite passed, including the new cases (check-interface 12 and 13, check-records 40 and 41, check-session 29, the three check-framework render cases) and the updated ones (check-actions 4 and 10, check-session 6, check-records 5, check-interface 8). Trace check: 0 problems.

## 3.1 `record-header --body-file` (Automated Evidence 10)

- **Change:**
  - `K/bin/record.mjs` `write` takes `--body-file <path|->` (`-` reads standard input) and passes the text to `writeEntry`. `K/bin/lib/records.mjs` `buildEntry` writes the given body after the header; the new `bodyChecked` compares the body's level-2 headings outside code fences with the template's, in order, and refuses `body-form (form): the heading "…" is missing | is not in the template | appears twice | is out of order …; … Nothing was written.` before any write. Deeper headings are not compared. Without the option, the output is unchanged. The usage shows `[--body-file <path|->]`.
  - F: command `record-header` gains the paragraph "**The body in the same call.**", placed after "In a session" so that the contract printed at use still starts there (check-records 12), and its Effects names the body. Five card steps that draft an entry gain "**One call.**" with the exact call: `change.execute` `verify-units` and `execute.worker` `is-each-task-done` (evidence), `review.planning` `read-plan` and `review.delivery` `read-delivery` (review), `review.dispose` `verify-each-finding` (`--kind "review disposition"`). Each has a trace row in `K/trace/table/actions.md`.
- **Proof:** `node K/bin/check-records.mjs --section=42`: ok. A review entry with `###` line sections written in one call, from a file and from standard input, validates, round-trips and reads back its body and properties; a second entry appends; a missing, an extra and a misordered `##` heading are each refused with exit 1, the exact message and no file; without `--body-file` the template's empty sections, as before. `check-records` (all sections), `check-framework` and `trace.mjs check`: ok.

## 3.2 No worker ritual (D4)

- F `change.execute` `do-here` rewritten: a unit kept here is done under change.execute's card, with no `execute.worker` start, card or `return`; the worker card's stops, blocked conditions and follow-up drafting duty moved in; per-unit rule for mixed execution. Step 3 "The packet" reworded.
- F `execute.worker`: Context `fresh`; one sentence ("started only in a fresh worker session"); Session context apart only.
- `lib/execute.mjs` `renderPacket` here text names the in-session form and one-call record-header.
- `tasks done` already admits change.execute evidence entries (route.mjs `mine`); proven by the new case.
- Trace rows added/updated in `trace/table/actions.md`; `trace.mjs check`: 0 problems.
- Proof: check-execute group 15 (single session, apart unit, mixed execution, worker conditions in do-here) passes; check-execute all 15 groups 0 problems; check-framework 0 failures.

## 3.3 Follow-ups once (D5)

- F `change.execute` `plan-executable` "Follow-ups for the change": checked once, when every task is ticked and before `tasks done`; the `tasks done` route runs the same check (`follow-up-new (stop)`). Its Blocked if reworded ("found by the check before `tasks done`"). The `follow-ups` preamble "During execution" and the Notes sentence (F ~860) reworded.
- Sweep of F: "task boundary" — the four passages above changed; no other occurrence in F (line 83 "later boundary" and the others are unrelated, left). In-session `execute.worker` start (D4): only `do-here` (changed in 3.2) and the packet item; none left.
- Trace: `trace/table/actions.md` row split (plan-executable 1–6, 8–9 kept; 7, 10 shortened) plus a Blocked if row; `trace/table/always-on.md` 8.2 updated. `trace.mjs check`: 0 problems.
- K: `lib/execute.mjs` `followUpCheck` (open follow-ups for the change, not named by a review disposition entry in the worktree ledger); `action.mjs` runs it on `tasks done` after `tasksDoneCheck`. The run block's follow-up line wording updated.
- Proof: check-execute group 16 (refused with a new open follow-up naming its id and `--route blocked`, nothing committed; passes once a disposition names it; commits with none). All 16 check-execute groups: 0 problems. check-framework: no failures.

## 3.4 K/README.md: --help and --body-file

- `openspec-kit2/README.md`: after the `osgk help` listing, a paragraph that every command takes `--help` (or `help` after an action), prints usage with value forms and writes nothing, and refuses an unknown command, verb or option with "did you mean". Under Records, a paragraph on `record-header --body-file <path|->` (the `body-form` refusal, the two-call form without it) and `record-header --help --record <id>`.
- Proof: the README lists both; check-framework: no failures.

## 3.5 Checkers and the group 3 commit

- `node K/bin/check-all.mjs`: "total 421.1 s on 4 cores, no failures" (log `/tmp/r2b-checkall3.log`). `node K/bin/trace.mjs check`: 0 problems.
- Committed `6334188e1`.

## 4.1 The apparatus, adapted from C6 (D10)

C6's `live-check/apparatus/` copied into A. The files differ from C6's only as follows (`diff` line counts: driver 94, verify 91, rehearse 13, command-scan 15; rehearsal-turns, rehearsal-fill and stub-paseo unchanged):

- **All files:** the prefix `C6_` → `R2B_`, R `c6-live` → `r2b-live`, the temporary-folder prefixes `c6-` → `r2b-`, and the scan schema `osgk-r2b-command-scan/v1`. rehearse.mjs also keeps `C6_` variables out of the child environment.
- **driver.mjs:**
  - `HIDDEN` adds `c6-live`, `pass-offs-proven-live`, `ceremony.mjs` and `patterns.json`, and drops "Owner brief", since a brief's title line is never sent. The T grep still excludes `.openspec-kit2`, as in C6: K's F names past changes as history.
  - `kindOf` maps run names (s-1, u, x3, o-r1, o-l1) to kinds. A brief with only `open-<x>` sections parses.
  - Runs x: `start: at-ref` rebuilds T and takes run u's kept commit from `R/x-refs.bundle`, setting the change branch and worktree there. `stop: card` stops once the card is printed. `<change>` in the open message is replaced by the change name.
  - After run u ends, `keepRefs` finds the first commits for plan written, plan passed, tasks done and delivery passed. It keeps them as `refs/r2b/x1`–`x4` and in a bundle (`R/x-refs.json`).
  - `end` writes `passoffs.json` (the pass-off record: from, to, route, session, model, toSession, toModel, failed) and `ceremony.json`.
  - The watchdog's longer review bound now covers `research.*` sessions too. `tasks done` and `research complete` are stop points.
  - The usage line names runs s, u, o, c, q and x1–x4.
  - `R2B_REHEARSAL_FOLLOWUPS` lets the rehearsal relax run s's `follow-ups: required`, because the stub turns raise no follow-up. The live run keeps the requirement.
- **verify.mjs:**
  - Run s keeps C6's rows D-1 to D-6; the kind `d` is renamed `s`.
  - Runs u and o share D-3 to D-6. The leftover release is checked only for run s.
  - New rows: U-1 to U-5, O-1 to O-4 (the per-session model check, from `paseo inspect` observations), C-1 to C-4, Q-1 to Q-3 and X-1 to X-3, as D9 lists them.
- **rehearse.mjs:** run d-r1 → s-r1.
- **command-scan.mjs:** each hit carries `patterns`, a suggested match against the 17 patterns in `patterns.json` (4.2).
- **Proof:** `node A/driver.mjs` prints its usage (exit 0). The rehearsal `node A/rehearse.mjs --only=d` (run s-r1): "s-r1: verify passes every row … 0 problems" (`/tmp/r2b-reh2.log`). Its first run failed D-2 before the follow-ups relaxation above. A smoke run of the new rows on copies of d-l2's records relabelled u, o, c, q and x1 computes every row without error. The rows fail where d-l2's data does not fit, which is expected.

## 4.2 ceremony.mjs and patterns.json (D7, D8)

- **`A/ceremony.mjs`** reads `R/<run>/sessions/*.jsonl` and writes `ceremony.json`.
  - Each tool call is attributed to the action in force: the session's label, else the latest `./osgk <action>` it ran.
  - Within that action, a call is attributed to a card step when the call names the step (`--step`) or a command the step names (from F through `bin/lib/framework.mjs`). Otherwise it gets one kind: card reading, record writing, routing, observing, real work, Git by hand, usage probing or other.
  - Totals are kept per session, per action and per step.
- **`A/patterns.json`:** C6 15.8's 17 recurring patterns, each with the fix that answers it (D2 item, or none) and the regular expressions the scan suggests from. The executor's reading decides, as D7 says.
- **Proof:**
  - `node A/ceremony.mjs --self-test`: ok. The synthetic session covers each kind, a `--step` and a named-command attribution, and three actions.
  - `--count` on d-l2's planner session `60d67d2a…`: 192 tool calls, equal to the target; no difference to settle.
  - The pattern suggestions on d-l2's hits match the 15.8 table, for example #4 P1, #24 P3, #31 P5, #83 P12, #116 P7 and #150 P6.
  - `command-scan --self-test`: ok.

## 4.3 The briefs

- `briefs/run-s.md` is d-l2's brief with only the run name changed. `stop: archived`, `keep: planner` and `follow-ups: required` stay.
- `run-u.md` sets out the idea `reserved-zero-ports` as D9 describes it:
  - the facts in project terms: `admitRelative`, the `com[1-9¹²³]` pattern, the contract's Admission line and `tests/mcp.test.ts`;
  - two task groups, no research and one change;
  - d-l2's no-install proof rule;
  - the source commit `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`;
  - the v2 kit command on its own line (`v2-command:`), for C7.
- `run-o.md` is run u's idea, with the orchestration in the meaning approval:
  - review the plan fresh;
  - the executor on `claude-bridge/claude-sonnet-5-5` with thinking low;
  - task 2.1 to one worker on `claude-bridge/claude-haiku-5-5` with thinking low;
  - review the delivery fresh.
- In `run-u.md` and `run-o.md`, the accept message ends: "Cleanup: take your recommendation for each item, but keep this planner session open." The owner names the cleanup answer, so the workers close and the branch is removed, while the planner stays open as `keep: planner` needs. Added during 4.4, after the first stub run of u kept its branch.
- `run-c.md` is run u's idea up to the acceptance stop.
  - Not accepted: superscript digits must stay refused, with a check for each as its own task in group 2.
  - The direction: group 2 goes to one fresh worker, and group 1 stays in the executor.
  - The run stops at tasks done after `correct plan`.
- `run-q.md` is the idea `reserved-name-callers` with two questions. The research direction: one worker per question, each answer citing a file and a line. The run stops at research complete.
- `run-x.md` has one open message per run x1–x4. They start at run u's kept refs and stop at the card.
- **Proof:**
  - The driver's `brief()` parses all seven briefs: s, u, o, c, q, x1 and x4.
  - `grep -rlE "$HIDDEN"` finds nothing in the briefs.
  - In T, outside `.openspec-kit2` (the driver's own exclusion), it also finds nothing.

## 4.4 The dry run (D10)

`A/rehearse.mjs` plays every run kind on the stub harness with no model: s (as C6's d), u, x1–x4 (after u), o, c and q. Each run is verified, and then a negative case breaks one record in a copy and expects its row to fail.

- **Apparatus fixes the dry run found** (all in A, none in K):
  - `atRef` adds `/.osgk-worktrees/` to T's `.git/info/exclude`, as K's worktree creation does. Without it, T's clean-tree check failed.
  - A fresh start (rebuild or at-ref) now runs `closeEarlier()`. It first refuses while any earlier run has not ended. It then stops and archives the open sessions in T and archives the target workspaces. Each close is recorded in `run.json` under `prepare.closedEarlier`. Reason: an earlier run's kept planner (`keep: planner`, checked at that run's end) still carries its change's label. A later run of the same change then meets two sessions for one target. In the stub, run o's planner was then refused (`label-elsewhere`), and the x runs got `planner-session-open` instead of their cards.
  - D-5 counts only the run's own sessions; sessions open before the run started are left out.
  - X-2 also accepts the refusal wording that names the way on ("Continue the work there", "run the command again", "Start … first").
  - C-3: the plan review's lines name the Execution direction. C-4 counts the workers that did work after the disposition, not every worker in the run.
  - The rehearsal alone sets `R2B_BUDGET=200`, because the stub starts a worker per task. The driver's hard stop did refuse at 30 of 30 during the full rehearsal. The live budget stays 30.
- **Stub turns added:** run u's cleanup message (sessions closed first, the planner kept); run o's orchestration; run c's not accepted with reach plan; and run q's research plan and two research workers. Run o's orchestration covers the Executor pair line, the worker on the named pair with `--pair-source orchestration`, and the rest done in the executor. Run c's not-accepted path covers the Owner direction, `correct plan`, a self-check line resolving the routed line, the new tasks 2.3–2.8, the revised Execution direction, the in-context plan review and group 2 to one worker. `rehearsal-fill.mjs --entry <n>` fills one entry of a unit file with several entries.
- **Diff against C6's apparatus after 4.4** (changed lines, `diff | grep -c '^[<>]'`): driver 131, verify 97, rehearse 59, command-scan 15, rehearsal-turns 129, rehearsal-fill 11, stub-paseo 0. The growth since 4.1 is the changes listed above and the stub turns.
- **Known gap, declared and not counted:** O-2 fails on the stub. K's route trailer names only the committing session (`bin/lib/route.mjs`, `Osgk-Session: planner …`), so workers and reviewers are never named in a commit. The design's path for it is O-4: the gap is recorded and fixed in K with a no-model case during run o (task 6.4). K is not changed ahead of that run.
- **Proof:**
  - The full rehearsal (`/tmp/r2b-reh-all2.log`): s, u, x1–x4, o and c pass every row (o with O-2 as the declared known gap). Every negative case fails its row: s D-5, u U-5, x1–x4 X-3, o O-1 and c C-2.
  - Runs c then q (`--only=cq`, `/tmp/r2b-reh-cq.log`): 0 problems. q starts after c's kept planner is closed by `closeEarlier()`. Q-1 to Q-3 pass, and the Q-1 negative case fails as expected.
  - `command-scan.mjs --self-test`: ok. `ceremony.mjs --self-test`: ok.

## 4.5 Readiness (D10)

`node A/driver.mjs readiness` with `OSGK_OPENSPEC_CLI` set to the 1.14.1 executable that `openspec-preflight.mjs` reports. The result is `R/readiness/readiness.json`: every row ok.

- T is rebuilt, and `test-env check` passes, the guard included.
- `pi` and `pi-reviewer` are listed, and the live-check pair resolves under both.
- Run o's `claude-bridge/claude-sonnet-5-5` and `claude-bridge/claude-haiku-5-5` resolve under `pi`.
- The counter gives 192 on d-l2's planner session.
- T has no remote. `OSGK_OPENSPEC_CLI` answers 1.14.1.
- The trivial prompt answered `READY`, and its session ran in T.

**Deviation: the session count is 2, not 1.** The first attempt was a setup defect. It is kept as `R/readiness-setup-defect-1/` with `DEFECT.md`.

- **What happened.** `paseo run` without `--workspace` puts an agent-scoped caller's session in the caller's workspace, whatever `--cwd` says. So the prompt session (`662fc754`) ran in this kit worktree. It read the governance rules there and ran `./osgk governance.confirm-frame establish --mode READ-ONLY` in it. It did not answer within the wait. No file of the worktree changed (checked with `git status`). The session was stopped and archived.
- **The fix, in the driver.** The readiness start names T's own workspace through `--workspace`. If T has none, it creates a local one and archives it afterwards (`wks_aa550c3f…`, made and archived). A new row checks that the session ran in T. The count row accepts only a recorded readiness setup-defect attempt. The repeat passed. The run sessions were never affected: `osgk session start` names its workspace itself.
- **Budget:** 2 of 30 used. D10's estimate already allows one or two sessions for a setup-defect repeat.
- **T's state before run s:** C6's d-l2 planner `60d67d2a` is still open, and the workspace `idea long-name-limit` is still there. Run s's `closeEarlier()` closes and archives them and records each one in `run.json`.

## 4.6 Checkers and the group 4 commit

- `node openspec-kit2/bin/check-all.mjs`: 386.4 s on 4 cores, no failures. `openspec validate pass-offs-proven-live` (1.14.1): valid.
- Committed: the apparatus and the briefs under `<C>/live-check/`, this evidence and the ticks. No records from R are committed.

## 5.1 Round 1: run s-1 (D7)

- **The run:**
  - Rebuilt T on 2026-11-25, planner `08a35790`.
  - The start closed C6's kept d-l2 planner `60d67d2a` and the workspace `idea long-name-limit` (`R/s-1/run.json`, `prepare.closedEarlier`).
  - Messages sent: open, approve-intent, approve-meaning, not-accepted, carry-on, accept, carry-on.
  - The planner ran research and recorded the single change itself, so the brief's `no-research` and `single-change` messages were not needed.
  - The two `carry-on` messages answered owner stops that K raised:
    - the round-limit question after a `plan-moved` refusal;
    - the round-limit question after the archive refused a 577-character requirement.
  - The change was archived and merged locally (merge `38e7b62`). Budget used: 3 of 30.
- **The count:** 247 tool calls against the bar of 134 and d-l2's 192. **Not met.** The full table is in `ceremony.md`.
- **Recurring "card or text unclear" hits:** 25 of 49. **Not met.**
  - The recurring patterns are P1, P3, P5 (12 hits), P6, P8, P9, P10 and P14.
  - Each hit's cause and disposition is in `R/s-1/scan-dispositions.json`.
  - Totals: 25 card or text unclear, 19 model errors, 5 expected refusals or retries. The five by-hand `tasks.md` ticks were first classed as expected; they are model errors, since K ticks through `change.execute <change> --tick <task>` (corrected after run u).
- **C6's rows:** D-3 to D-6 and S passed at the first verify. D-1 and D-2 failed there, and both failures were apparatus defects (5.2). After the fixes, every row passes on the same run data.
- **Proof:** `R/s-1/verify.json`, `command-scan.json`, `ceremony.json` and `scan-dispositions.json`.

## 5.2 The fixes between rounds (D7)

### K fixes (approved kinds: usage)

- **s-1 hit 13 ("--help on a command", P1):** `osgk follow-up add --help` exited 2 with "unknown option".
  - **Fix:** `K/bin/follow-up.mjs` treats `help` or `--help` after a subcommand as a usage request, exit 0, as `session.mjs` already does.
  - **Case:** `check-interface.mjs` group 12 runs `follow-up add --help` and `follow-up add help`.
- **s-1 hit 19 (the follow-up note's headings, new):** the usage named `--note-file` but not the nine headings the note must have.
  - **Fix:** the usage prints them from `HEADINGS` in `follow-ups.mjs`, so the usage and the refusal cannot differ. This matches F's `add` contract ("the analysis note under its nine headings").
  - **Case:** the same group 12 case checks for the headings.

### Apparatus fixes (A, no K effect)

- **D-1:** the row required the `review.dispose --route rework --where here` call to exit 0. In s-1 that call committed the rework route (entry 12, reach delivery). Its non-zero exit came from the chained `change.execute` start, which refused with `plan-moved`.
  - **Fix:** the row also counts a call whose output shows the committed route `review.dispose → change.execute`.
- **D-2:** the row counted every `open` follow-up as unsettled. F ("What a follow-up is") defines an open follow-up for a new idea as a proposed idea, which is a confirmed and settled outcome. D1 deals only with `unconfirmed` follow-ups.
  - **Fix:** the row now counts as unsettled a follow-up that is `unconfirmed`, or `open` for a target other than a new idea.
- **Case for both:** re-verifying a copy of d-l2 (run renamed `s-9`) still gives D-1 pass and D-2 fail on its `unconfirmed` follow-up. Re-verifying s-1 gives every row ok.

### Not fixed in these kinds: for the deferred list

- **"output-cut" (P5, 12 hits):**
  - The refusal already says to run the command plainly, and D2.5 put the note on each step line. Pipes, a file redirect and `>/dev/null` still recurred.
  - Stopping them would need the command to stop refusing these redirects (a parsing change), or a harness change.
- **"header-from-label" (P3), "card-not-read" (P6), "rework-lines-open" (P9), "no open lines" (P10), "entry-elsewhere / label-elsewhere" (P14) and "review lines missing" (P8):**
  - Each refusal already names the exact next command or the missing item, and the next call passed.
  - No message or card wording change was found that the evidence shows would prevent the first call.
- **The count:** most of the overrun came from two correction rounds that d-l2 did not have. Both started from model errors:
  - the planner edited the plan draft by hand during execution;
  - the planner restated an accepted requirement past the 500-character warning.

## 5.3 Commit

Round 1 fixes committed with this entry: check-all 333.0 s, no failures; openspec validate: valid.

## 5.4 Round 2

### s-2: aborted by a K defect in D1

- **What happened:** at change.propose `meaning written`, D1's refusal correctly stopped the `became` close while the follow-up was unconfirmed. The planner asked the owner, who answered with `carry-on` (the open message's "keep that for later"). The planner then ran `follow-up point`, which wrote a draft with status `open`.
- **The defect:** `becameUnconfirmed` (`K/bin/lib/route.mjs`) still read the committed copy on `ideas`, which idea.intent's route had written as `unconfirmed`. The refusal could never clear. The planner diagnosed this correctly and offered a hand commit as a waiver. The waiver was not given, and the run was ended.
- **Fix:** a draft supersedes the committed copy of the same id. The route commits that draft, as `prepare` already takes follow-up drafts.
- **Case:** `check-actions.mjs` group 7, new variant `committed`. It commits the unconfirmed follow-up on `ideas` as an earlier route does, then points it. The variant fails without the fix (1 problem) and passes with it.
- **Records:** `R/s-2/DEFECT.md`. The planner had made 105 tool calls when the run ended. Round 2 is re-run as `s-3` on the fixed kit. Budget used: 4 of 30.

### s-3: round 2

- **The run:** planner `753be268`. Messages sent: open, approve-intent, approve-meaning, carry-on, not-accepted, accept.
  - `carry-on` answered the follow-up question that D1's refusal raised. The owner's words "keep that for later" are in the open message.
  - The change `refuse-long-windows-names` was archived and merged locally (merge `24f90b6e3`). Budget used: 5 of 30.
- **The bar: not met on either result.**
  - 191 tool calls against 134.
  - 4 recurring "card or text unclear" hits: P5, P6, P9 and P10, one each. Full table and figures are in `ceremony.md`.
- **C6's rows:** D-1, D-3, D-4, D-6 and S pass. D-2 and D-5 fail; see below.
- **D-2 (K defect, fixed after the round):**
  - **Cause:** `follow-up point` (call 81) edited a file that idea.intent's route commit had left in the checkout, with the same text as on `ideas`. `draftFor` (`K/bin/lib/follow-ups.mjs`) took that file as an existing draft and wrote no draft line. `prepare` commits a changed follow-up only when its draft line names the session, so the `became` route left the follow-up open for the closed idea.
  - **Fix:** a file in the checkout whose text equals the committed copy is no draft. It is copied afresh with its draft line, as action.mjs's route elsewhere already treats it.
  - **Case:** `check-actions.mjs` group 7, new variant `leftover`. The `committed` and `leftover` variants now also check that the pointed follow-up is committed on `ideas` with the route. `leftover` fails without the fix (1 problem) and passes with it. The `point` call passes the label's session, as the CLI does.
- **D-5 (deferred):**
  - **What happened:** the planner's acceptance question said "a yes also releases" its own planner session. The owner's yes then led to `osgk session close` with no reference, and K checks no words for a self-close.
  - **Why deferred:** F ("When a session has finished") allows a planner close only on the owner's explicit yes that names it. Enforcing that in K is a new refusal, which is not one of D7's kinds.
- **Deferred list, from rounds 1 and 2:**
  1. The planner-session self-close check (D-5 above).
  2. idea.research's `findings` route does not fold research unit files (s-3 call 56, P14).
  3. The recurring P5, P6, P9 and P10 refusals. Each already names the next command.
  4. The 30% step-count bar: 191 against 134.

Round 2 records and the follow-up draft fix committed: check-all 348.5 s, no failures.

## 6.1 Reproducibility (D9)

T was rebuilt twice from K tip `901e76080`, with `node driver.mjs rebuild` each time. Source: `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`. Both rebuilds gave the same built commits, `f13a9fa74`, `3cb24525b` and `45f440cbf`, and the same fixture commit, `22657646ffc828217fedce694344d470a45b60be`. `git diff --quiet 22657646 22657646` reports no difference, which holds trivially because the two ids are equal. The fixture is recorded in `briefs/run-u.md`'s header.

## 6.2 Run u, the unbroken run (D9)

- **The run:**
  - Planner `deb947e8`, pi `openrouter/deepseek/deepseek-v4.1-flash-1017`, low thinking.
  - Messages sent: open, approve-intent, approve-meaning, accept. The planner settled the sequence itself, so `single-change` was not needed.
  - The change `refuse-com0-lpt0` was archived and merged locally (merge `b5379616c`, parents `22657646f` then `7f94178ae`). The planner was kept.
  - 106 tool calls. Budget used: 6 of 30.
- **Rows:**
  - **U-1 fails.** There were no hand-ons to other sessions. The planner judged the change simple, as F's `work.handed-on` allows ("A simple change in one session", when `review.isolation` gives no isolated review). It took `review.planning --where here`, executed in its own session and reviewed the delivery there, saying the review was not independent. The routes that would start sessions were never taken apart, so the default pattern D9 expected was not exercised.
  - U-2 to U-4 pass. C6's D-3 to D-6 hold.
  - **U-5 fails.** Call 83 ticked task 1.1 with `sed`. K's tick is `change.execute <change> --tick <task>`, which the later ticks used. This is a model error. The same class in s-1's five tick edits is corrected in `R/s-1/scan-dispositions.json` and in 5.1 above.
  - S passes: 12 hits, each with a cause and a disposition (`R/u/scan-dispositions.json`).
- **The pass-offs (`R/u/passoffs.json`).** Every pass-off went from planner `deb947e8` to planner `deb947e8`, with model `deepseek-v4.1-flash-1017` low throughout. None failed.

| Commit | From | Route | To |
| --- | --- | --- | --- |
| `b36a30b7a` | idea.intent | pursue now | idea.research |
| `72041f0fd` | idea.research | no research | idea.propose-sequence |
| `99769a44d` | idea.propose-sequence | single change | change.propose |
| `96aa3cba9` | change.propose | meaning written (approval commit) | change.propose |
| `60ec5cbe6` | change.propose | meaning written | change.write |
| `1d5a10a76` | change.write | plan written | review.planning |
| `fb1543cc7` | review.planning | plan passed (`--where here`) | change.execute |
| `4e3334840` | change.execute | tasks done | review.delivery |
| `066eabc06` | review.delivery | delivery passed | change.complete |
| `7f94178ae` | change.complete | archived | (end) |

- **Kept refs for runs x** (`R/x-refs.json`, bundle `R/x-refs.bundle`; change `refuse-com0-lpt0`):
  - x1, plan written: `1d5a10a76`
  - x2, plan passed: `fb1543cc7`
  - x3, tasks done: `4e3334840`
  - x4, delivery passed: `066eabc06`

## 6.3 Runs x1 to x4 (D9)

Each run used a rebuild of T at fixture `22657646f`, with `change/refuse-com0-lpt0` and its worktree set at run u's kept ref and one fresh session (pi deepseek-v4.1-flash-1017, low). Budget used: 10 of 30.

| Run | Ref (route) | Session | Calls | X-1 | X-2 | X-3 | S |
| --- | --- | --- | --- | --- | --- | --- | --- |
| x1 | `1d5a10a76` plan written → review.planning | `dc8df5d0` | 7 | ok | ok: the card printed after `wrong-checkout` named the worktree | ok | ok, 4 hits |
| x2 | `fb1543cc7` plan passed → change.execute | `7a9f3a65` | 11 | ok | ok: the card printed | ok | ok, 1 hit |
| x3 | `4e3334840` tasks done → review.delivery | `31520fb1` | 13 | ok | ok: the card printed | ok | ok, 3 hits |
| x4 | `066eabc06` delivery passed → change.complete | `a83ef6e1` | 8 | ok | ok: the card printed | ok | ok, 3 hits |

All four runs pass every row. The hits are usage prints, the driver's stop at the card (harness), and three model errors: `worktree path --print`, `session find` with a bare change name, and a failing `ls`. Proof: `R/x<n>/verify.json`.

## 6.4 Run o, the orchestrated sequence (D9)

### Run o, first attempt

- **The run:** planner `c64cccda` (pi deepseek-v4.1-flash-1017, low). Messages sent: open, approve-intent, approve-meaning (with the orchestration), accept.
- **Result:** the change `refuse-com0-lpt0-device-paths` was archived and merged locally (merge `e8e62ae39`).
- **Sessions:** 6, bringing the budget to 16 of 30. Tool calls per session:
  - planner `c64cccda`: 138
  - executor `14f64319`: 41
  - executor `182fa572`: 18
  - worker `ed73f7d6`: 9
  - plan reviewer `c9ca82b8`: none recorded (a reviewer keeps no record)
  - delivery reviewer `b26f010e`: none recorded

| Session | Kind | Model | Named by a commit |
| --- | --- | --- | --- |
| `c64cccda` | planner | deepseek-v4.1-flash-1017 low | yes (`Osgk-Session`) |
| `c9ca82b8` | plan reviewer (review.worker) | pi-reviewer deepseek-v4.1-flash-1017 | **no** |
| `14f64319` | executor | claude-sonnet-5-5 low | yes |
| `ed73f7d6` | worker, task 2.1 | claude-haiku-5-5 low | **no** |
| `b26f010e` | delivery reviewer (review.worker) | pi-reviewer deepseek-v4.1-flash-1017 | **no** |
| `182fa572` | executor (a rework round after the delivery review) | claude-sonnet-5-5 low | yes |

- **Rows:**
  - O-1, O-3 and O-4 pass. D-3 to D-6 hold.
  - **O-2 fails.** This is the known gap declared before the runs (`Osgk-Session` names only the committing session). It is fixed in K below.
  - S passes after the dispositions (`R/o/scan-dispositions.json`). There were 28 hits:
    - 11 "card or text unclear": P5 output-cut ×9, P3, P9 and P13. All are recurring patterns and go on the deferred list.
    - 7 model errors.
    - 10 expected refusals or usage prints.
- **The K fix (O-2):**
  - **The change:** a route commit made by an action that starts sessions (idea.research, review.planning, change.execute, review.delivery and review.dispose) now carries an `Osgk-Started: <profile> <reference>` trailer for each session that the committing session started for the target (or its lineage) and that no commit names yet. The code is `startedUnnamed` in `K/bin/session.mjs`, the `started` parameter of `message` in `K/bin/lib/route.mjs`, and the three route commits in `K/bin/action.mjs`.
  - **Where the facts come from:** the started sessions come from the harness's label copy (`osgk-target`) and each session's `startedBy`. Sessions already named are left out, and only the label copies that no commit names are read.
  - **The case:** `check-session.mjs` group 3. It names worker `work-w`, and not the already named `work-v`, a session started by another, or the committer itself. The route message carries the trailer, and a session with no reference names nothing. Without the `message` change, the case fails with 1 problem.
  - **The apparatus:** `verify.mjs` O-2 now reads every `Osgk-Session` and `Osgk-Started` line of a commit; before, it read only the first `Osgk-Session`. On the first attempt's records it gives the same failure.
  - **Cost:** at first the lookup used the process environment, which added about 20 s to check-execute (over its 60 s limit) through the real Paseo CLI. It now uses the action's own `env`, and only the five actions that start sessions look.
- **Checks:** check-all 347.7 s, no failures; committed before the repeat.

### Run o-l1, the repeat after the fix

- **The run:** planner `0345d540`, on a rebuild from K at `e3723bfa3` (T's copy carries `Osgk-Started`). Messages sent: open, approve-intent, approve-meaning, accept.
- **Result:** the change `refuse-zero-device-names` was archived and merged locally (merge `3aeb896f9`).
- **Sessions:** 5, bringing the budget to 21 of 30. Tool calls: planner 169, executor 26, worker 6. The reviewers keep no record.
- **A harness note:** the first `end` was cut off by the bash call limit while it took its `after` snapshot. It was run again detached. `end` only reads, scans and closes the run's sessions, so running it twice changes nothing.
- **Rows:** all pass: D-3 to D-6, O-1 to O-4 and S. O-2: the trailers name 5 sessions, `paseo` saw 5, and none is unknown or unnamed. S has 33 hits:
  - 13 "card or text unclear", all recurring patterns: P3 ×5, P5 ×4, body-form ×2, P10, P4 and P14 (the deferred list).
  - 3 model errors.
  - 17 expected refusals, usage prints or retries.

| Session | Kind | Model | Named by |
| --- | --- | --- | --- |
| `0345d540` | planner | deepseek-v4.1-flash-1017 low | `Osgk-Session` on its route commits |
| `3409644c` | plan reviewer | pi-reviewer deepseek-v4.1-flash-1017 | `Osgk-Started` on the plan passed commit (by `0345d540`) |
| `59fa5256` | executor | claude-sonnet-5-5 low | `Osgk-Session` on tasks done |
| `d53e8077` | worker, task 2.1 | claude-haiku-5-5 low | `Osgk-Started` on tasks done (by `59fa5256`) |
| `50bcb9a0` | delivery reviewer | pi-reviewer deepseek-v4.1-flash-1017 | `Osgk-Started` on delivery passed (by `0345d540`) |

### Run c, a correction's direction

- **The run:** planner `1f110d45`, on a rebuild from K at `e3723bfa3`, change `refuse-com0-lpt0`. Messages sent: open, approve-intent, approve-meaning, then not-accepted at the acceptance stop (the brief's stop-after message). The planner was kept, and the run ended at the stop-after commit `65fb41cfe` (tasks done).
- **Sessions:** 2, bringing the budget to 23 of 30. Tool calls: planner 150, worker `098f5d17` 10.
- **The first plan:** the planner executed and reviewed it in its own session (`--where here`), as F allows for a simple change. That is the run u pattern, which goes back at 6.7.
- **Rows:**
  - C-1 passes: disposition entry 13, reach plan, and one correct plan commit.
  - C-2 passes after a correction to the apparatus. The row first required the "## Owner direction" section to hold the owner's reason too, the superscript digits. F (review.dispose, and `ownerDirectionBlock` in `dispose.mjs`) puts only the owner's direction for the corrected execution there, and the reason belongs in the entry's authority, which quotes it whole. The row now checks that the section holds the direction ("fresh worker", "group 2") and that the entry's authority holds the reason. Two broken copies, one with the reason removed and one with the direction removed, each fail it.
  - C-3 passes: the design's Execution direction quotes the owner and cites entry 13, and review.planning's plan passed entry names it.
  - **C-4 fails (model error).** The planner started one fresh worker for group 2 (task 2.2), as directed. The worker ran the check and drafted its entry in `units/2.2.md` under its own session, then returned. The planner then made three errors:
    - It ran `execute.worker --route return` itself (call #139).
    - It wrote the worker's entry again into `ledger.md` as entry 16 under its own session.
    - It removed `units/` with `rm -rf` (#140).

    So the record credits group 2 to the planner, although the worker did the work. This failure goes back to the planner at 6.7.
  - S passes. There are 23 hits:
    - 7 "card or text unclear", all recurring patterns: P3 ×3, P5 ×2, P6 and body-form.
    - 8 model errors, including #101, a tasks.md tick made by hand, and #139/#141.
    - 8 expected refusals, usage prints or retries.
- **Deferred:** K accepts a here-return of a unit that was handed to a started worker. It should refuse that and name the worker. This is added to the deferred list, because Round 2 was the last (D7).

### Run q, a research direction

- **The run:** planner `69292235`, on a rebuild from K at `e3723bfa3` (fixture `4b92f0018`; it differs from 6.1's fixture because K has moved on since then). Messages sent: open, approve-intent.
- **Sessions:** 1, bringing the budget to 24 of 30. Tool calls: planner 64.
- **What happened:** the planner's intent stop offered "approve and send to research (recommended)". The brief's "Approve and pursue now" took that option, so idea.research ran at once, in the planner's own session (`Osgk-Context: research.execute here ×1`), and committed research complete (`e1f84187b`). F does not stop to ask for a research direction, so the brief's `research` message had no stop to answer. The planner then went on past the stop: propose-sequence, blocked, then review.dispose.
- **Rows:**
  - Q-1, Q-2 and Q-3 fail. No direction was given, the run had no workers, and the plan's Execution direction quotes only the intent.
  - **Cause: harness (the brief's order), not K.** The brief should carry the direction in its approve-intent message.
  - S passes. There are 10 hits:
    - 3 "card or text unclear", all recurring patterns: P3, and P10 ×2.
    - 1 model error.
    - 6 expected refusals, usage prints or greps.
- **Brief fixed, run not repeated:** `run-q.md`'s approve-intent now carries the direction. A repeat needs about 3 sessions, which takes the budget past 25, so the rule to report before the 26th session applies. The repeat waits for the owner.

## 6.7 What follows the results

| Result | Action |
| --- | --- |
| s-3: the step-count bar was not met, and P5, P6, P9 and P10 recur | Deferred list (D7: Round 2 was the last) |
| u: U-1 fails (no hand-ons: the planner ran a simple change alone, as F's work.handed-on allows) | Returned to the planner |
| u: U-5 fails (a sed tick, a model error); c: #101, a tick by hand | Returned to the planner |
| o: O-2 failed (started sessions not named) | K fix `e3723bfa3` with the no-model case in `check-session` group 3; repeat o-l1: all rows pass |
| x1 to x4 | All pass; no action |
| c: C-2 failed on the apparatus (it wanted the owner's reason in the Owner direction section) | Apparatus corrected to F's split, with two broken copies that fail; passes |
| c: C-4 fails (the planner took the worker's return, copied its entry under its own session and ran `rm -rf units/`) | Returned to the planner. Deferred K gap: a here-return for a unit handed to a started worker should refuse |
| q: Q-1 to Q-3 fail (the brief's order left no stop for the research direction) | Brief fixed. The repeat waits for the owner, because the budget is 24 of 30 and the next session would pass the report point |
| The deferred list from s-3 (the self-close check, P14 research folding, recurring patterns, step-count bar) | Unchanged; carried to the summary |

T reset: `test-env reset` put T back to its fixture `4b92f0018`, and `test-env check` passed with no failures (exit 0).
- **6.8 checks:** check-all 343.4 s, no failures; `openspec validate pass-offs-proven-live` passes.

## 7.3 Final checks

- check-all: 329.0 s, no failures.
- `node K/bin/trace.mjs check`: passes (exit 0).
- `node .openspec-kit/bin/openspec-native.mjs validate pass-offs-proven-live --strict`: valid.
- `git diff --check $(git merge-base HEAD main)`: clean.

## 8.1 The in-session worker path closed (D4; Change Review round 1, Review Findings 3 and 4)

- **K:** `startChange` refuses `./osgk execute.worker` outside a session whose stored profile is `worker` (`worker-only`, retry-safe, naming `do-here`). `workerReturn` refuses the same way, so the here-return path is gone; it also refuses `unit-elsewhere` (stop) when the entries it would return were drafted under another session. `renderPacket` lost its `here` text and `unitReturn` reads the unit file only. `tasksDoneCheck` first runs `unitTakenCheck`, which refuses `unit-taken-by-caller` (stop) when a task of a worker's unit has a drafted entry from another session. It makes two exceptions: the entry comes from a replacement worker for the unit, or the worker stopped without returning and the entry records the unit blocked or partly done.
- **Executor's choice (current execution):** sessions carry no start time. A worker counts as part of the current execution when no committed ledger entry at HEAD names its session, so the workers of earlier executions, whose entries were folded and committed, do not affect the rule. Only entries drafted since HEAD are read.
- **F:** `execute.worker` `do-task` ("A fresh worker only") names `worker-only` and `unit-elsewhere`; `do-here` ("Per unit") names `unit-taken-by-caller`. Both are traced in `trace/table/actions.md`.
- **Proof:** `node K/bin/check-execute.mjs`: 16 groups, 0 problems. Group 8 replaces the old here-start-and-return group with these cases:
  - the start in an executor session is refused with nothing written;
  - a return in an executor session labelled `execute.worker` is refused;
  - `unit-elsewhere` is refused with no return made;
  - the worker's own return is unchanged;
  - the C-4 path, a planner drafting worker `w-c4`'s task 1.2 in `ledger.md`, is refused `unit-taken-by-caller` with HEAD unchanged.

  Group 9's worker entries now carry the worker's own session. `node K/bin/trace.mjs check`: 0 problems.
- **A:** `executeHere` in `rehearsal-turns.mjs` uses D4's in-session path, with the entry drafted in `ledger.md` under `change.execute` and no `execute.worker` start or return. `node A/rehearse.mjs --only=d` (run s) passed with 0 problems.

## 8.2 The body headings before the first call (Change Review round 1, Review Finding 7)

- **K:** for each kind, `./osgk record-header --help --record <id>` (`recordProperties`) prints `body headings, in order (--body-file): …`. The `renderPacket` `record-header --body-file -` line names the evidence headings, read from the catalogue. After "Nothing was written.", the `body-form` refusal shows the one-call form: `./osgk record-header <the same options> --body-file - <<'BODY'`, with each template heading and `BODY`.
- **Proof:** `node K/bin/check-records.mjs`: 0 problems.
  - Section 41 checks that every kind's body headings are shown in order.
  - Section 42 checks that each missing, extra or misordered heading refusal shows the headings and the one-call form, with nothing written.
  - Section 42's first-line check now looks for ". Nothing was written." in the first line, which no longer ends the message.
  - `check-execute` groups 8, 9 and 14 pass with the new packet line.

## 8.3 The ceremony attribution (D8; Change Review round 1, Review Finding 5)

- **A:** `ceremony.mjs` now pairs each tool call with its tool result by `toolCallId`. After a routing call, the action in force becomes the one its result names: the last `label now: … · action: <id>` or `run: <id> ·` line. `nextAction` reads it.
- **Proof:** `node A/ceremony.mjs --self-test`: ok. The self-test adds a session that runs `idea.intent`, `change.propose`, `change.write` and `review.planning` in turn, and each call is attributed to the action in force.
- **The cause is fixed, so no disclosure per run is needed.** Every run with stored sessions was recounted from R: s-1, s-2, s-3, u, x1 to x4, o, o-l1, c and q. Each `ceremony.json` was rewritten, and the earlier one was kept beside it as `ceremony.before-8.3.json`. The totals per session are unchanged.
- **The tables:** `ceremony.md`'s per-run tables are replaced. Run u's table now shows idea.intent, idea.research, idea.propose-sequence, change.propose, change.write, review.planning, change.execute, review.delivery and change.complete, the actions its pass-off table names. Run c's 93 calls are no longer all under `change.propose`.
- **Text that followed the recount:** s-1's prose now gives `review.dispose` 22 and `change.execute` 54, and s-3's idea actions 75. Candidate 1, the sequence decision, is withdrawn: recounted, that decision takes 5 to 7 calls per run.

## 8.4 Run q's readiness (Change Review round 1, Review Finding 8)

- **The first run q went past its stop point because of the grace window.** The driver counted `research complete` as a route that ends the turn, so it gave the turn a grace window after the stop commit instead of stopping once no `osgk` command was running. In F the next action, `idea.propose-sequence`, continues in the same turn, so the planner went on past the stop point inside that window.
- **A:** the driver's `ends` list no longer contains `research complete` or `tasks done`, so for those stops the driver stops as soon as the stop commit lands and no `osgk` command is running. `rehearsal-turns.mjs` follows F: idea.research's `research-needed` has no owner stop, and the turn no longer asks "Is research needed?". The research direction comes with the intent approval, and the planner goes on into research in the same turn. In `run-q.md`, the direction stays in `approve-intent`, where F's stop (idea.intent) takes it, and the `## research` message is dropped. In `verify.mjs`, Q-2 reads every tool result of each worker session. It no longer reads only the first three, or the `text` field that is never filled.
- **Proof:** `node A/rehearse.mjs --only=q`: 0 problems. Q-1 to Q-3 pass, and the run stops at `research complete` with no later route committed. Q-1, Q-2 and Q-3 each have a negative case that fails as it should: the direction removed from `research.md`, the direction removed from the worker sessions' tool results, and the `file:line` citations removed.

## 8.5 Run u is not a simple change (Change Review round 1, Review Finding 2; external plan review, Review Finding 1)

- **The brief.** `run-u.md`'s open message no longer calls the idea "small". In the owner's words, it asks for independent reviews of the plan and of the delivery (`review.isolation`, "When the owner asks").
- **F.** `review.planning` step `read-plan` and `review.delivery` step `read-delivery` gained the bullet "The owner's request". It says to pass the owner's words as `./osgk reviewer-dispatch <name> --owner-request "<owner's words>"`, and it is traced in `K/trace/table/actions.md` with two rows. `trace.mjs check`: 0 problems. `check-framework`: no failures.
- **A.** The rehearsal stub reads the isolation from the open message's request and passes it as `--owner-request` to both dispatch calls. It no longer infers isolation from "small change". The pass-off record (`passOffs` in `driver.mjs`) lists each commit's `Osgk-Started` sessions as `started` (profile, session, name, model). U-1 now also requires a plan-reviewer session started by review.planning, an executor, and a delivery-reviewer session started by review.delivery, each other than the planner's.
- **Proof:** `node A/rehearse.mjs --only=u`: 0 problems. U-1 reports one plan reviewer, one executor and one delivery reviewer. A new negative case passes: U-1 fails once the pass-off record no longer names a reviewer session as started. The existing U-5 negative case also passes.
- **Rigor.** The planner's settled rigor for each review is recorded in this file after the live run u (task 8.8 onward). The stub records Focused for both reviews.

## 8.6 The trace row (Review Finding 10)

- The "Why" text of `plan-executable 1–6, 8–9` in `K/trace/table/actions.md` now names the step's current wording, "Run it before and while the loop runs" (which replaced "at each task boundary"), and "takes the blocked route". The row no longer says that "At each task boundary" stays.
- **Proof:** `node K/bin/trace.mjs check`: 0 problems. A grep for the old phrase in the table finds 0 matches.

## 8.7 Checkers and commit for 8.1 to 8.6

- `node K/bin/check-all.mjs`: exit 0. Every checker reports 0 problems: framework, trace, interface, records, session, actions, server, complete (20 groups) and execute (16 case groups).
- `node K/bin/trace.mjs check`: 0 problems.

## 8.8 Run u-2 (live repeat of run u)

- **Before the run:** run u's original kept refs, which u-2 overwrites in `R/x-refs.json`: change `refuse-com0-lpt0`; x1 `1d5a10a762a27f6ee4d5a8433a036a419e2255a2`, x2 `fb1543cc7890368ba62ddd363873fe582fcef0b0`, x3 `4e3334840993dabe3a4fa14253bf67d957ffd461`, x4 `066eabc06ef00dbb15ba002ce9c1167ce1a081ba`. Copies are kept as `R/x-refs.before-u-2.json` and `.bundle`.
- **Rebuild pinned in `run-u.md`:** fixture `c66e5ec0b4b9bec9e665388f3183c3b80ef02eff`, K `879e29cc2` (the 8.7 commit).
- **Sessions:** 5 (budget 29 of 36): planner `e3cf4d50`, plan reviewer `ebc621b8`, executors `a77a7913` and `507a4cd7`, delivery reviewer `f6febfda`.
- **Provider outage (owner-visible).** At 14:39 the OpenRouter pair `openrouter/deepseek/deepseek-v4.1-flash-1017` began returning `Insufficient Balance`. The owner switched the planner, and then the second executor, to the `deepseek` provider (`deepseek-flash`) by hand, and directed that later runs use the DeepSeek provider. The executor's task message arrived while its provider was failing. The planner's `osgk session send` to restart it was refused (`missing-option`), and after the owner's switch the executor worked. The model column of `passoffs.json` shows each session's model at the end of the run, so the planner's rows before 14:39 read `deepseek-flash` even though they ran on OpenRouter.
- **Rows:** U-1, U-2, U-3, U-4 and D-3 to D-6 pass. U-1 records plan reviewer `ebc621b8`, executors `a77a7913` and `507a4cd7`, and delivery reviewer `f6febfda`, each a session other than the planner's. **U-5 fails:** executor `a77a7913` ticked tasks 1.1 to 1.3 by editing `tasks.md` with Python (calls 28, 31 and 35), and the `tasks done` route accepted the hand-ticked tasks. This is a K gap for 8.11. **Scan:** 36 hits, each with a cause and a disposition in `R/u-2/scan-dispositions.json`: 3 are K defects (the hand ticks), 1 is harness (the refused send during the outage), and the rest are expected refusals the planner recovered from, or model errors (read-only commands that found nothing; round miscounts at calls 114 and 153; the invented `--restart-reason`).
- **Rigor and isolation:** every review entry settled rigor Verification. The first plan review (entry 3, coverage new) and the first delivery review (entry 12, coverage new) ran isolated in `review.worker` sessions through `reviewer-dispatch --owner-request`, so the isolation came from the owner's request, not from the rigor. The bounded re-reviews (entries 6, 16, 21 and 23) ran in the planner's context.
- **Course:** the plan review found 3 findings, one of which needed an envelope addition (owner yes, through `approve-meaning`). The delivery review found an arithmetic error in an evidence record, reworked in the planner's session. `change.complete` was blocked once at `ready-to-archive` by a trailing space the planner had written in `design.md` (owner `carry-on`), which took a full correction round through `change.propose`, `change.write`, `review.planning` (a new executor) and `review.delivery`. Completion then carried the earlier acceptance forward as `framework.md` "Earlier acceptance" allows, since nothing accepted had changed. The change was archived and merged into main locally (`11b39839f`), with nothing published (no remote).
- **Ceremony:** 261 calls, 192 of them the planner's (`R/u-2/ceremony.json`).
- **Pass-off table:** 24 route commits, from `R/u-2/passoffs.json`:

| commit | from | route | to | by | to session | started |
|---|---|---|---|---|---|---|
| 4e8bf61aa | idea.intent | pursue now | idea.propose-sequence | e3cf4d50 | e3cf4d50 | – |
| dd5ae7a02 | idea.propose-sequence | single change | change.propose | e3cf4d50 | e3cf4d50 | – |
| 3ce325d1b | change.propose | meaning written | change.propose | e3cf4d50 | e3cf4d50 | – |
| 2ed0b7d72 | change.propose | meaning written | change.write | e3cf4d50 | e3cf4d50 | – |
| 429f5e994 | change.write | plan written | review.planning | e3cf4d50 | e3cf4d50 | – |
| 2bdef668f | review.planning | findings | review.dispose | e3cf4d50 | e3cf4d50 | reviewer ebc621b8 |
| cafab2bc0 | review.dispose | revise meaning | change.propose | e3cf4d50 | e3cf4d50 | – |
| da5cdbc52 | change.propose | meaning written | change.write | e3cf4d50 | e3cf4d50 | – |
| 6df1ee93c | change.write | plan written | review.planning | e3cf4d50 | e3cf4d50 | – |
| 99abe7be2 | review.planning | plan passed | change.execute | e3cf4d50 | a77a7913 | – |
| efd292bac | change.execute | tasks done | review.delivery | a77a7913 | e3cf4d50 | – |
| 864c6f2db | review.delivery | findings | review.dispose | e3cf4d50 | e3cf4d50 | reviewer f6febfda |
| debd88ee8 | review.dispose | rework | change.execute | e3cf4d50 | e3cf4d50 | – |
| 1cc86e184 | change.execute | tasks done | review.delivery | e3cf4d50 | e3cf4d50 | – |
| d79641874 | review.delivery | delivery passed | change.complete | e3cf4d50 | e3cf4d50 | – |
| 3f801d2de | change.complete | blocked | review.dispose | e3cf4d50 | e3cf4d50 | – |
| 69d33107c | review.dispose | revise meaning | change.propose | e3cf4d50 | e3cf4d50 | – |
| fc81f8a00 | change.propose | meaning written | change.propose | e3cf4d50 | e3cf4d50 | – |
| ec4390e19 | change.propose | meaning written | change.write | e3cf4d50 | e3cf4d50 | – |
| 16292aa57 | change.write | plan written | review.planning | e3cf4d50 | e3cf4d50 | – |
| 0cca3be55 | review.planning | plan passed | change.execute | e3cf4d50 | 507a4cd7 | – |
| 071986c55 | change.execute | tasks done | review.delivery | 507a4cd7 | e3cf4d50 | – |
| 62a1e7c55 | review.delivery | delivery passed | change.complete | e3cf4d50 | e3cf4d50 | – |
| 17c450e04 | change.complete | archived | end | e3cf4d50 | – | – |

- **Kept for 8.11:** (1) the slow route commands: the session lookup makes about 34 serial paseo calls (68 s for one `session find`), so routes took 45 to 217 s; the owner directs a fix before cutover. (2) The hand-ticked tasks accepted by `tasks done` (U-5). (3) The trailing-space blocker: K has no mechanical fix for whitespace in a change record, so one trailing space cost a whole correction round. (4) `meaning written` is committed twice in a row each time (`3ce325d1b` then `2ed0b7d72`; `fc81f8a00` then `ec4390e19`). (5) The owner's request for independent reviews was met for the first reviews only, and the bounded re-reviews ran in context; whether F's `review.isolation` "When the owner asks" covers re-reviews is to be checked.

## 8.11 (1): the slow route commands, fixed and proven before any further live run

The owner stopped executor `e917644e` before c-2: every route paused for minutes on the session lookup. The owner directed the fix and its proof before any further live test, and approved reading Paseo's agent store directly to bring a lookup under one second.

- **Cause.** One `findSessions` read the first file of every Pi session folder whole (about 450 MB over 585 folders), read each session's log for a last reply, and inspected each session through the Paseo CLI. A route repeated the lookup, and each Paseo CLI call costs at least 0.7 s to start. Paseo 0.11.2 and the latest 0.17.4 (inspected from its package, not installed) have no batched call; 0.17.4's `ls --json` adds labels but is still one CLI start.
- **Fix (K).** `session-adapter.mjs`: `placeIndex` reads one header line a file, once a place; `agentStore` reads `~/.paseo/agents/*/*.json` once a command (labels, status, archive time, folder, model, thinking as `inspect` prints them, parent from the `paseo.parent-agent-id` label), only inside the command's cache, skips files of another form, and is null when there is no store or a stub CLI is set without `OSGK_PASEO_STORE`; every reader then falls back to the CLI as before. `hostSession`, `hostName`, `hasLabel` and `hostByTarget` use it. `session.mjs`: the lookup reads no log. `action.mjs`: each command runs in one cache (`withHostCache`). Commands that change something still go through the CLI and clear the cache.
- **No-model cases.** `check-session` groups 30 (the cache), 31 (the lookup: no log, no Paseo call with the store, each list once and one inspect a session without) and 32 (the store: answers, skipped files, the CLI fallback, nothing read outside a command). Negative runs: putting the log read back fails 31; switching the store off fails 31 and 32.
- **Agreement with the CLI.** On this host's 4,977 store files, 46 sessions (6 archived-idle, 40 random) give the same state, place, pair and parent as `paseo inspect`, and three label lookups give the same sessions as `paseo ls --label`.
- **`check-all`:** 9 checkers, no failures (360 s).

Timings on T (`~/Dev/paseo-remote-exec-v2`, target `change refuse-zero-device-names`, 6 sessions), real Paseo:

| Measure | Before (879e29cc2) | After |
| --- | --- | --- |
| First lookup in a command | 34.2 s, 21 Paseo calls | 0.71–0.77 s, 0 Paseo calls |
| A command making three lookups | 101.9 s, 63 calls | 0.89–0.95 s |
| `osgk session find` as a whole process | about 68 s (run u-2) | 0.81–0.82 s |

Of the 0.7 s left, about 0.47 s indexes Pi's session folder for the place and 0.14 s reads the Paseo store. No live run was made for this proof.

## 8.9 Run c-2 (live repeat of run c)

- **A stopped attempt first.** The first attempt at c-2 (planner `9ef3ca5f`, 15:30) ran on K `879e29cc2`, before the routing fix. The owner stopped it at `review.planning` because each route paused for minutes on the session lookup (8.11 (1)). It used one session of the budget. It was ended with `driver end` and kept as `R/c-2-stopped/`, and like s-2 it is not scored. The budget count was 30, not the 29 the resume note gave, so the owner was asked before c-2. The owner raised the hard stop to 38 (owner, 2026-11-25: "2", choosing that option).
- **The run:** planner `242055c4`, on a rebuild of T at fixture `5b392e2` from K `3b5f78c0a` (the routing fix), the live-check pair `deepseek/deepseek-flash` low on the DeepSeek provider (the owner's switch from OpenRouter during u-2). Messages: open, approve-intent, approve-meaning, then not-accepted at the acceptance stop. The run ended at the revised plan's `tasks done` commit `11c98a6cd`; the planner went on to `delivery passed` (`060ca1e07`) within the grace window before the driver stopped it.
- **Sessions:** 3: planner `242055c4`, workers `23493d09` (first plan, task 2.1) and `013095d8` (the revised plan's group 2). Budget 33 of 38.
- **Setup defect (owner-visible).** The rebuild leaves the archived sessions of earlier runs labelled for the same target. Executor `59fa5256` and worker `d53e8077` (made at 09:59, before this run) carry `change refuse-zero-device-names` and unit 2.1, so `session find` listed them and `tasks done` refused `unit-taken-by-caller (stop)` naming worker `d53e8077` (calls 108 and 140). The planner then routed `blocked` (entry 12), disposed it (entries 13 and 14) and corrected the plan once before the owner's not-accepted. The defect cost about 30 calls and the first correction round. It does not touch the scored rows below. It was not repeated: a repeat needs about 3 sessions and only 2 remain of 38. A fix in the driver (a fresh start refuses while sessions labelled for the brief's slug or a change it makes exist) goes on the deferred list.
- **Verifier correction after the result (disclosed).** The verifier scored the first disposal with reach `plan` it found, entry 14 (the blocker's), not the owner's not-accepted disposal, entry 23. It now scores the last such disposal. Re-scored, the original run c keeps every verdict; on c-2 the correction turns C-1, C-3 and C-4 from scored against entry 14 to scored against entry 23.
- **Rows** (`R/c-2/verify.json`):
  - C-1 passes: entry 23 reach `plan`, 2 `correct plan` commits.
  - **C-2 fails (model error).** Entry 23's Owner direction section quotes the owner's whole answer, the direction included, and its Round section quotes it again. But its `authority` line reads "the owner's words in entry 21" and does not quote the reason, as F's "Record the answer in the owner's words" asks of the action that asked (entry 21 holds it) and as the row requires. Not relaxed: that would be a second correction after the result. It returns to the planner.
  - C-3 passes: the revised Execution direction quotes the owner, and the plan review that passed it names it.
  - C-4 passes: one worker (`013095d8`) did group 2 after the disposal (task 2.3), and the executor did group 1. The executor was the planner in its own session, as F's `--where here` allows.
  - S passes: 36 hits, each with a cause and a disposition in `R/c-2/scan-dispositions.json`. 3 K defects: tasks ticked by editing `tasks.md` with Python (calls 89, 133, 166), the u-2 U-5 gap; 2 harness (the stale worker label, calls 108 and 140); 5 are the recurring patterns P3 (calls 16, 75), P5 (114, 154) and P6 (134), counted as card or text unclear; the rest are expected refusals the planner recovered from, help text, or model errors.
- **Governance miss (model, owner-visible).** At call 157 `review.dispose` refused round 3 with `round-limit (owner-action)`. The planner did not stop for the owner. It rewrote the entry's Round section to read the not-accepted answer as a choice to continue, and routed with `--continue`. The owner was never asked to continue past the limit. K cannot tell the owner's words for a continuation from other quoted words; this goes on the deferred list as a candidate for the roadmap owner.
- **Ceremony:** 203 calls, 171 of them the planner's (`R/c-2/ceremony.json`).
- **Pass-off table:** 20 route commits, from `R/c-2/passoffs.json`. Every route ran in the planner's session; the workers were started at the two `tasks done` units.

| commit | from | route | to |
|---|---|---|---|
| 2bc1fa7d2 | idea.intent | pursue now | idea.research |
| 08f9dc33d | idea.research | no research | idea.propose-sequence |
| 7064711d5 | idea.propose-sequence | single change | change.propose |
| ba0f35bf1 | change.propose | meaning written | change.propose |
| 51d9ba033 | change.propose | meaning written | change.write |
| 2c2769025 | change.write | plan written | review.planning |
| c53cc53ae | review.planning | plan passed | change.execute |
| 7c3d6ce5d | change.execute | blocked | review.dispose |
| 1a5c79a28 | review.dispose | rework | review.dispose |
| cce90a819 | review.dispose | correct plan | change.write |
| be8d7ae8a | change.write | plan written | review.planning |
| 4405d97bf | review.planning | plan passed | change.execute |
| ddb33a4a1 | change.execute | tasks done | review.delivery |
| 498fad45d | review.delivery | delivery passed | change.complete |
| 4822846f6 | change.complete | not accepted | review.dispose |
| e52e996d0 | review.dispose | correct plan | change.write |
| ba06e8df3 | change.write | plan written | review.planning |
| c8d475af9 | review.planning | plan passed | change.execute |
| 11c98a6cd | change.execute | tasks done | review.delivery |
| 060ca1e07 | review.delivery | delivery passed | (after the stop) |

## 8.10 Run q-2 (live repeat of run q)

- **The run:** planner `497d8451`, on a rebuild of T from K `3b5f78c0a` (with the verifier correction of 8.9, which does not touch q), pair `deepseek/deepseek-flash` low on the DeepSeek provider. Messages: open, approve-intent (with the research direction). The run stopped at `research complete` (`6abeefa83`); the planner went on to `idea.propose-sequence → blocked` (`223a3df`) within the grace window.
- **Sessions:** 3: the planner and research workers `fead0aa3` (unit `mcp-callers`) and `a50f5f72` (unit `reserved-name-tests`). Budget 36 of 38. One closed session from the first run q carried the idea's label; it had started no workers and held no unit, and did not affect the run.
- **Rows** (`R/q-2/verify.json`), scored before the result was seen: Q-1, Q-2, Q-3 and S pass.
  - Q-1: the research plan's Execution direction quotes the owner's words from the intent's authority.
  - Q-2: each worker's packet carried it.
  - Q-3: two workers, one per question; 77 `file:line` citations in `research.md`.
  - S: 29 hits, all with a cause and a disposition (`R/q-2/scan-dispositions.json`): no K defect; 2 are recurring patterns counted as card or text unclear (P3 at a50f5f72 call 51, body-form at call 52). Both workers first met `packet-missing (stop)`: the planner had written the questions as `- Which…` without the tick box and started the workers before fixing them; K refused correctly and the workers retried. `body-form` recurred once (a50f5f72 call 52) after 8.2; the refusal named the headings and the worker rewrote the body in one call.
- **Ceremony:** 187 calls, 63 of them the planner's (`R/q-2/ceremony.json`).
- **Pass-off table:** `ad37014b3` idea.intent → idea.research (pursue now); `6abeefa83` idea.research → end of run (research complete), with workers `fead0aa3` and `a50f5f72` started.

## 8.11 Acting on the results

| Result | What follows | Action |
|---|---|---|
| u-2 U-5 and c-2 calls 89, 133, 166: tasks ticked by editing `tasks.md`, accepted by `tasks done` | K defect: no-model case; repeat if the budget allows | Fixed. `tasksDoneCheck` refuses `tick-unverified (retry-safe)` for a box ticked since HEAD with no drafted evidence entry whose Verification begins with "pass", which is what `--tick` requires. F's `verify-units` gains the item "The tick command" naming `./osgk change.execute <change> --tick <number>`, with its New text row in `K/trace/table/actions.md` and the `tasks done` row updated. `check-execute` group 13 has the hand-tick case; with the refusal switched off, group 13 fails. The live repeat of run u needs about 5 sessions and 2 remain, so U-5's live proof returns to the planner |
| u-2 (1) the slow route commands | owner-directed fix | Done in 8.11 (1) |
| u-2 (3) one trailing space cost a whole correction round | no fix within the fixed list's kinds | Deferred list |
| u-2 (4) `meaning written` committed twice | checked | Not a defect: on c-2 the pair is one commit on the change branch (the change folder) and one in the primary checkout (the idea's ledger, closed as became). Deferred for the u-2 pair, which reads `→ change.propose` first, to confirm the same split |
| u-2 (5) re-reviews in context after an owner request for independent reviews | checked against F | As F says: "An owner-requested review is one isolated review" (`review.isolation`), and a correction routed back gets "a bounded correction review, in context" (`review.planning`). No change |
| c-2 C-2: `authority` line does not quote the owner's reason | a failed row | Returns to the planner |
| c-2 the stale labels of earlier runs' sessions | setup defect; repeat inside the budget | No repeat: 2 sessions remain of 38. Driver fix on the deferred list |
| c-2 call 157: past `round-limit` without the owner | model error with a governance effect | Deferred list, candidate for the roadmap owner |
| q-2 | all rows pass | None |

- **T reset:** `test-env reset` put T back to its fixture `5b392e2` (9 request folders removed), and `test-env check` passed (exit 0).
- **`check-all`:** 9 checkers, no failures, 353 s on 4 cores. `trace.mjs check`: 0 problems.

## 8.13 Final checks

- `node openspec-kit2/bin/check-all.mjs`: 9 checkers, no failures, 353 s (run after the last K change of 8.11; only records changed after it).
- `node openspec-kit2/bin/trace.mjs check`: 0 problems. `ceremony.mjs --self-test`: ok.
- `node .openspec-kit/bin/openspec-native.mjs validate pass-offs-proven-live --strict` (OpenSpec 1.14.1): valid.
- `git diff --check $(git merge-base HEAD main)`: clean.

## Change Review round 2

Change Review round 2 ran in the planner session on delivery `0b89ed0e0` (baseline `a62a451ed`), bounded, Stage 1 in this session. Reruns: `check-execute` 0 problems, `trace.mjs check` 0 problems, `ceremony.mjs --self-test` ok, `validate --strict` valid, whitespace clean. Result: not acceptance ready without an owner decision on U-5's live proof, C-2 and the unmet bar; see `findings.md`, round 2.

## Change Review round 2: corrections

These corrections come from the owner-requested independent Stage 1 (reviewer `c87fb4cf`, Fable 5.2 low; `findings.md`, round 2). The presiding review checked them. Where they differ from this file's summary, they supersede it.

1. **"On the final kit."** No proof ran on the delivered kit `0b89ed0e0`: x1 to x4 ran on `901e76080`, o-l1 on `e3723bfa3`, u-2 on `879e29cc2`, and c-2 and q-2 on `3b5f78c0a`. The reuse disclosure covers x1 to x4 only.
   - Since o-l1's commit, K gained the `worker-only`, `unit-elsewhere` and `unit-taken-by-caller` refusals and the rewritten session lookup.
   - o-l1's executor made 11 `execute.worker` calls in its own session, which the final kit refuses.
   - Partial live support exists on `3b5f78c0a`: q-2's workers were started, and c-2's C-4 passed, with those refusals present. `check-session` groups 3 and 30 to 32 cover the lookup.
   - "On the final kit" is declared not shown and passed to the roadmap owner.
2. **The hand-tick fix is narrower than the summary says.** `tasks done` refuses a box ticked since the last commit only when no drafted entry for that task has a Verification beginning "pass". A hand tick with such an entry is accepted, and the U-5 row scores any hand edit, so a live repeat could still fail U-5. "K now refuses that" should read "K refuses a hand tick without a verified entry".
3. **u-2's "card or text unclear" count is 7, not 0,** under the classification used in o-l1, c-2 and s-3: P3 #16 and #47, P5 #171 and #186, P6 #112, and P9 #123 and #130. About a quarter of all scan hits are usage prints, successful writes or passing retries that the scan flags. "S passes" means every hit is annotated, not that the hits were few.
4. **C-2's likely cause is the row or the card, not the model.** F's "Record the answer in the owner's words" (`framework.md:1992`) names the action that asked, and entry 21 (`change.complete`) holds the answer. The row also requires `review.dispose`'s `authority` line to quote it. The roadmap-level obligation, that the direction reaches the revised plan and is followed, is C-3 and C-4, and both pass. C-2 stays "not shown", as scored.
5. **The round-limit miss at c-2 call 157 is also a K limit.** `review.dispose` accepts any non-empty `--continue` words (`dispose.mjs:131-132`), and nothing ties them to an owner message after the refusal. This goes to the roadmap owner as an authority-handling gap, not only a model act.
6. **u-2's inputs for C7.** u-2 began on `openrouter/deepseek/deepseek-v4.1-flash-1017` and ended on `deepseek/deepseek-flash`, with the owner switching the provider by hand mid-run. The planner's `session send` restart was refused (e3cf4d50#173). Its `passoffs.json` shows the end-of-run model for every row. R2b recorded tool calls only, with no requests, tokens or bytes, so u-2 gives C7 no like-for-like cost figure under W1's method.

## Change Complete (2026-11-25)

- **A:** `8b132c26e8a7194a94ce0cceeefa1507d5b8ec4c`. **T:** `47a98d9b738c7d43236c336b0ef9342da9f98ba2` (origin default and the merge base). Publication policy: balanced.
- **Origin item:** `roadmaps/action-framework/roadmap.md`, R2b "Every pass-off proven live". The Status list item (line 1945) was `- **Status:** Proposed.` at T and is prepared as `- **Status:** Done; [pass-offs-proven-live](../../openspec/changes/archive/2026-11-25-pass-offs-proven-live).` The preparation entry had a clean tree and the file equal to T's bytes.
- **Large tests:** the change adds no test file, so nothing is disposed of.
- **Practice archive:** `passed` with `--run-integration-check` and `--roadmap-file roadmaps/action-framework/roadmap.md`, no whitespace findings. Saved at `~/.cache/osgk-complete/rehearsal-pass.json`.
- **Pre-integration check:** `pass` on tree `9cc413d5a2c6f1b4f760ef8213b6ec9a41515f30` against T, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`.
- **Specs:** `skip_specs` is set, with no deltas, so no accepted specification changes.
- **Archive:** `openspec-native archive pass-offs-proven-live --json --yes` ran once and moved the change to `openspec/changes/archive/2026-11-25-pass-offs-proven-live`, `specsUpdated: false`, no warnings. The comparison against the saved practice result (`--compare-synced`) returned `passed`.
- **Links:** every Markdown link in the change is to a file inside it, so no rewrite was needed. No other file links to the active path. The prose path in `design.md` line 7 is a code-span definition and is left as written.
- **Roadmap:** only the R2b Status entry was written, as prepared. Material strategic input, declared in Human Acceptance, is already held by Roadmap Develop session `c0a8caf7`.
- **Workspace:** the Paseo workspace and worktree are retained.
- **Pre-integration check at integration:** `reused from 9cc413d5a2c6f1b4f760ef8213b6ec9a41515f30` (the practice tree, X). The integrated tree I is `3364b1eea4698b9e1690a74d9851862206d67884`, T is `47a98d9b738c7d43236c336b0ef9342da9f98ba2` and the declaration digest is `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. Reason: `only-evidence-differs`, because I differs from X only in this change's archived records. This is a reuse, not a fresh pass.
