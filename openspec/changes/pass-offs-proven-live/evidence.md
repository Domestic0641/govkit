# Evidence: every pass-off proven live (item R2b)

Entries are recorded under their task numbers as execution goes. The summary for the owner is written last (task 7.2).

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
