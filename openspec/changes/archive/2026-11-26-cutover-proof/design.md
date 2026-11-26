# Design: cutover proof (item C7a)

## Context

[`proposal.md`](proposal.md) states the confirmed outcome and defines **K**, **F**, **v1**, **T**, **V**, **R**, **R2b**, **C6** and **W1**. Further short names:

- **`<C>`** is this change's folder, `openspec/changes/cutover-proof/`.
- **A** is this change's apparatus, `<C>/live-check/apparatus/`, copied from R2b's `live-check/apparatus/`.
- **The pair** is `deepseek/deepseek-flash`, thinking low, under `pi` (and `pi-reviewer` for isolated reviewers).
- **The base** is `042cc01b2`, the `main` commit this change branched from.
- **The source** is `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, the project both test checkouts are built from.
- **The brief** is R2b's `live-check/briefs/run-u.md` (idea `reserved-zero-ports`).
- **P** is the small synthetic project of the live publishing run (D12), and **G** is its GitHub repository `Domestic0641/osgk-publish-check`.

K's current behaviour, read at the base:

- `disposeCheck` (`K/bin/lib/dispose.mjs`, about line 118) passes `round-limit` with any non-empty `--continue` words, and a `new count:` line in the Round section that quotes a "message" opens a new count. Both are text the model writes (R2b `findings.md` 2.2a).
- `doClose` (`K/bin/session.mjs`, about line 686) closes the caller with no reference and checks no words (R2b D-5).
- The `review.dispose` entry's `authority` line is free text; F says the action that asked records the owner's words (`framework.md`, about line 1992), which a planner can read as not binding on `review.dispose` (R2b `findings.md` 1.4a).
- `foldUnits` (`K/bin/lib/execute.mjs`, about line 267) folds the unit files present; a unit file removed by hand is simply absent (R2b `findings.md` 2.4).
- The `findings` route (`K/bin/action.mjs`, about line 62) re-routes to `review.dispose` without folding `ideas/<slug>/research/*.md`, and is then refused `label-elsewhere` or `entry-elsewhere` (R2b P14, s-3 call 56).
- R2b's driver starts a run whatever labelled sessions are open; in c-2, stale labels of earlier runs cost about 30 calls.
- `record-header` refuses `--idea`, `--change` and `--action` in a labelled session even when the value matches the label (`header-from-label`, `K/bin/record.mjs:43`, `K/bin/follow-up.mjs:51`).
- A card is cut into parts of at most 40,000 bytes and 1,500 lines (`K/bin/lib/delivery.mjs`), the design W3 chose by live comparison (`2026-11-20-card-delivery-design`, D13). This change keeps it (owner, Plan Review round 1).
- The output check (`K/bin/lib/output-check.mjs`) already lets a plain `2>&1` through, since both descriptors are the caller's pipe; the `output-cut` text says "no pipe and no redirect", which reads as forbidding it.
- Trailing whitespace in change files is found only at completion, by the integration's whitespace check (`K/bin/lib/complete-steps.mjs`).
- A task is completed in two or more calls: `record-header … --body-file -`, then `change.execute <change> --tick <task>` (`K/bin/action.mjs`, `tickCommand`).
- `branch-cleanup` refuses its published mode with `publishing-not-built (stop)` (`K/bin/lib/branch-cleanup.mjs:102`) and keeps a remote `change/<name>` (`published-branch`).

## Goals / Non-Goals

**Goals:** group 1 and group 2, each with a no-model case; the published mode and one live publishing run; the v1 tooling; the frozen comparison and its two runs, measured and scored the same way; the migration rule drafted; the owner's promotion decision recorded.

**Non-goals:** any change to an action boundary, route, owner stop, review-isolation rule, or record or archive format; any cutover step; O1's other savings, O2 and O3; Windows; any change to v1; roadmap, register or packet writes.

## Decisions

### D1. The round limit quotes an owner message given after the refusal

- **The reader.** One function in `K/bin/lib/session-adapter.mjs`, `ownerMessages({file, after})`, reads the caller's session record (the current branch of its entries, as `replyFrom` does) and returns the text of each owner message, in order. An owner message is a user message the kit did not send: not the launch hold message (`HOLD`, `K/bin/lib/session-adapter.mjs`) and not one beginning `[osgk session ` (`PACKET_START`, `K/pi/session-store.js`), which covers packets, notices and the replies they carry. With `after`, it returns only those that follow a given tool result. A session whose user messages are all kit-sent has no owner messages, and every quote check against it fails. `quotes(words, messages)` is true when `words`, with runs of whitespace collapsed to one space and straight and curly quotes treated alike, is a substring of one message treated the same way, and is at least 12 characters long.
- **`--continue`.** In `disposeCheck`, when the round limit applies, the words must quote an owner message after the bound. The bound is the tool result of the last `bash` call whose command ran `review.dispose` for this change with `--route` and whose result begins with the `round-limit (owner-action)` refusal. A later tool result that only mentions the code (a card, a ledger read, a `session read`, the `continue-unverified` refusal) does not move it. Otherwise the route is refused `continue-unverified (owner-action)`. The refusal says the words were not found in an owner message given after the refusal, says to ask the owner, and ends "Nothing was committed."
- **The `new count:` line.** A Round-section `new count:` line opens a new count only when its quoted message quotes an owner message in the session record (no `after` bound, because the direction may come in an earlier message). Otherwise the count runs on, as for an unquoted line.
- **No record.** When the caller has no reference or its record cannot be read, both checks refuse as unverifiable (`continue-unverified`, naming the missing record). Nothing falls back to accepting the words.
- **F:** `review.dispose`'s round-limit text says the `--continue` words quote the owner's message given after the refusal. Traced (D21).

### D2. A planner's self-close needs an owner yes naming the session

- `doClose` with no reference, when the caller's profile is `planner`, requires `--owner-words`. The words must quote an owner message in the caller's record (D1's reader, no `after` bound), and that message must name the session: its full reference, its first eight characters, or its name. Otherwise it refuses `self-close-unverified (owner-action)`, naming what is missing, and marks nothing.
- Other profiles' self-close, a close with a reference (F's four conditions), and the replacement close of `session start --replaces` (Sb D1) are unchanged.
- **F:** the planner-close condition in `sessions` names the quote. Traced.

### D3. `review.dispose`'s `authority` line quotes the owner's words

- **K:** in `disposeCheck`, when the drafted disposition's `## Owner direction` section holds quoted owner words (text in straight or curly double quotes), its `authority` property must contain at least one of those quoted strings. Otherwise the route refuses `authority-not-quoted (form)`, naming the entry and the section's first quote, and commits nothing. An entry with no owner direction is unchanged.
- **F:** `review.dispose`'s disposition step says that the `authority` line quotes the owner's words from the Owner direction section; F's "Record the answer in the owner's words" names `review.dispose`'s entry as well as the asking action's. Traced.

### D4. A unit file removed by hand is detected

- At `tasks done` and at `execution-stop`, before the fold, for each unit that the current run block records as handed `apart` to a started worker session: its unit file must be in the worktree, or its entries must already be in the committed `ledger.md`. A committed unit file shown as deleted by `git status` counts as missing.
- A missing one refuses `unit-file-missing (stop)`, naming the unit, its worker session and the restore command (`git checkout -- <path>` for a committed file; the worker's record otherwise). Nothing is committed.
- No other rule changes: R2b's `worker-only`, `unit-elsewhere` and `unit-taken-by-caller` stay as they are.

### D5. The `findings` route folds research unit files

When `findings` is taken from `idea.research` or `research.execute` while `ideas/<slug>/research/*.md` files exist, the route folds them into `research.md` with `research-units.mjs` `fold`, in its own commit, exactly as `research complete` does, and then re-routes. It then no longer refuses `label-elsewhere` or `entry-elsewhere` for those files. A stray unit file still refuses `unit-unknown`.

### D6. The live-check driver refuses a fresh start beside stale labelled sessions

`A/driver.mjs start` lists, through Paseo, every open session (not closed or archived) whose working folder is the run's test checkout or one of its worktrees and which carries an `osgk-*` label, and leaves out those the current run started (`R/<run>/sessions.json`). If any is left, it refuses `stale-sessions`, naming each reference, label and state, and the command `node A/driver.mjs clean-stale --dest <checkout>`. That command stops and archives exactly those sessions, and nothing else. The same check runs for T and for V.

### D7. `record-header` knows the session

In a session with a label (`record.mjs` and `follow-up.mjs`):

- `--help` prints only the session form of the usage (no `--idea`, `--change` or `--action`) and, for each `--kind` of the record named by `--record` (or the label's ledger when none is named), the required level-2 body headings in order.
- An `--idea`, `--change` or `--action` whose value equals the label's value is accepted and ignored; the output says "ignored: matches the session's label". A different value is still refused `header-from-label`, with R2b's exact call.

### D8. A plain `2>&1` is named as allowed; cards stay in parts

- **Cards stay in parts.** The first plan made cards arrive in one part through K's Pi extension. At Plan Review round 1 the owner removed that ("approve."), because W3 chose parts by live comparison and no new evidence or capability has been found since (`plan-review.md`, "Finding 7: the history of card delivery"). `delivery.mjs`, the part size and K's Pi extension do not change. This departs from roadmap C7a's wording "a card arrives in one part"; Change Complete reconciles the roadmap item.
- **`2>&1`.** No change to the check, which already lets a plain `2>&1` through. The `output-cut` text in `K/bin/lib/output-check.mjs` says "no pipe and no redirect to a file; a plain `2>&1` is fine". A case proves that a plain `2>&1` passes and a pipe to another reader is still refused, and the existing byte-for-byte parts test passes unchanged.
- **Schema:** in `K/schema/action-schema.md` §8b, the standing-line sentence ("never piping, cutting or redirecting its output") gains "a plain `2>&1` is fine". The standing line itself (`PLAIN_LINE`, `K/bin/agents-block.mjs`) already forbids only `2>&1 |`, and is not changed, so the static text's size does not change. Traced.

### D9. Trailing whitespace is stripped when the plan or the tasks are written

- **Where:** in the commit of every route that writes the change's plan (`change.write`'s `plan written` and its other routes that commit planning files) and of `tasks done`, and in the `tasks.md` write of `--tick` and `--done`.
- **What:** for each Markdown file under `<change folder>` that the commit includes: trailing spaces and tabs at line ends are removed, and blank lines at the end of the file are reduced to one final newline. These are the classes `git diff --check` reports. Nothing else in the file and no other file changes.
- **Reported:** the route's output names each corrected file and the number of lines changed, on one line per file. No extra call is needed.

### D10. `change.execute --done <task> --body-file <path|->`

- One call writes the task's evidence entry (record `change-ledger`, kind `evidence`, `task <task>`, outcome `done`, header from the session's label) with R2b's `--body-file` validation, applies `verify-units`' check to that task, and ticks it in `tasks.md` as `--tick` does.
- Everything is checked before anything is written: the body's level-2 headings (`body-form`), a Verification section that begins with "pass", and the task being one that `--tick` may tick here. Any failure is refused with nothing written and nothing ticked.
- `--tick` and `record-header` work as before. `--done` is shown on `change.execute`'s evidence step, traced. A task of a unit handed `apart` is refused as `--tick` refuses it today.

### D11. `branch-cleanup`'s published mode

- **Integrated change.** On integrate's publishing path, `branch-cleanup` runs in published mode instead of local-only. For each merged `change/<name>` held by a remote, it fetches the remote, deletes the remote branch only when its remote tip is an ancestor of the remote's default branch, and reads the deletion back with `git ls-remote`. Otherwise it keeps the remote branch and reports why.
- **Withdrawn change,** on the owner's release as today: it publishes `archive/change/<name>` at the kept tip, reads it back with `git ls-remote` (the same commit), and only then deletes the remote `change/<name>` and reads that back. Any failure stops before deleting, and nothing local is removed.
- **Unreachable remote:** nothing remote is removed, and it is reported. `--local-only` and `--dry-run` are unchanged.
- **F:** `branch-cleanup`'s Definition and Effects no longer say the published mode is not built. Traced.

### D12. The live publishing run

No model session. In this order, recorded in `R/publish/`:

1. Check that G does not exist (`gh repo view` fails), then create it private (`gh repo create Domestic0641/osgk-publish-check --private`).
2. Build P under `R/publish/P` from the fixture that `check-complete`'s publishing-path cases build: a small synthetic project with v2 installed by `K/bin/install.mjs` and a change at its completion commit, plus a second change `withdrawn-probe` for the withdrawn path. Set its `origin` to G and push `main`. No content of any real project goes to G.
3. Read the GitHub policy for `main` with `./osgk github-repository-policy`, and record the answer.
4. Publish the change's checkpoint with `./osgk checkpoint-publish`, and read it back (`git ls-remote` gives the same commit).
5. Integrate the change on the publishing path with `./osgk integrate`. Read back the published default branch and the remote `change/<name>`'s removal (D11).
6. Withdraw the second change, with the release string `release change/withdrawn-probe for the publishing test` passed as the owner's words. It is labelled test input for the synthetic project P, as `check-complete`'s cases use; the evidence records it as test input, not as an owner decision. Read back `archive/change/withdrawn-probe` and the remote branch's removal.
7. Delete G (`gh repo delete Domestic0641/osgk-publish-check --yes`) and confirm that `gh repo view` fails. Step 7 runs even when an earlier step fails.

A failed step is a result, recorded with its output. One repeat of the whole run is allowed for a setup defect, on a recreated G.

### D13. The v1 test checkout and the tooling for both sides

`A/v1-env.mjs` builds and keeps V; the T side uses K's `test-env.mjs` as now.

- **`build --source <source> --at <commit> --dest V [--replace]`:**
  1. imports the project at the commit into a new repository at V, as `test-env build`'s first commit does;
  2. installs v1 at the sweep commit (D23) through the updater's local-bundle route, as `card-delivery-design` `evidence.md` 6a.1 did: a bundle made from this repository at the sweep commit by `scripts/osgk-release-bundle.mjs` with local tag names, applied with `osgk-updater.mjs upgrade --prepare --publish --candidate`, fast-forwarded into V's `main`, and the updater's retained worktree and branch removed;
  3. writes the marker `.git/osgk-v1-env.json`: source, commit, base, the bundle's path and sha256, and the built commits.
  `--replace` rebuilds only a folder with that marker. The host's `~/.config/osgk/model-roles.yaml` already exists, so the updater does not write it.
- **The overlay commit, on both sides.** One commit adds `.osgk/model-roles.yaml` (D14) and the test guard `.pi/extensions/osgk-test-guard.js` (K's `pi/test-guard.js`, which T already carries) where it is missing. The commit message and the overlay's pair are the same on both sides; the role names follow each kit's own configuration.
- **`origin`, on both sides.** A bare repository beside the checkout (`~/Dev/paseo-remote-exec-v1b-origin.git`, `~/Dev/paseo-remote-exec-v2-origin.git`), `main` pushed, `origin/HEAD` set. T records it with `test-env record-fixture`; V records it in its marker.
- **Paseo.** V gets its own Paseo project and one `local` workspace, once, as `K/docs/test-environment.md` step 2 describes for T.
- **`snapshot --dest <checkout> --out <file>`** lists the test project's Paseo workspaces, the checkout's Git worktrees and branches, the bare origin's refs, and every `~/.paseo/worktrees/*` folder whose Git common folder is the checkout's.
- **`clean --dest <checkout> --before <file>`** removes only what the after-run snapshot adds to the before one: it archives those workspaces, removes those worktrees and branches, and deletes those origin refs. It lists everything else and touches nothing else.
- **`reset --dest V`** puts V and its origin back to the fixture.
- **Rehearsal first.** `A/rehearse.mjs` gains the tooling cases on the stub harness with no model: build twice with the same commits, snapshot then clean (a created workspace and worktree removed, a pre-existing one kept), reset, and the measurer's and verifier's cases (D16, D17).

### D14. The comparison is frozen before any scored run

`<C>/comparison.md` is written and committed before either scored run. It holds:

- **The claim:** roadmap C7a's promotion rule, quoted.
- **The setup:** the source, the base, the sweep commit that both sides carry through (D23), the planned divergences between the kits (K1 design D10: v2 no longer requires a recorded reason for a test over the review threshold; a difference there is reported as planned, not scored as a regression), K's commit under test, the v1 bundle's sha256, both fixture commits, the overlay text, the pair, the two briefs, the budget and the time limits.
- **The overlay,** `.osgk/model-roles.yaml` in each checkout: every role of that kit's configuration with every tier it defines (`default`, `first-line`, `extraordinary`) set to the pair, and v1's `launch-approval: ask-on-escalation`, so no escalation tier can launch another model.
- **The measures** (D16) and **the rows** (D17), each with its locator on each kit.
- **The terminal states and D18's rule** for a run that does not reach the archive.

From that commit on, these sections are not edited; results go in a separate section below them. K and the v1 bundle stay at the recorded commits until both runs end. A K defect found during the runs is recorded, not fixed (proposal, "What follows a result").

### D15. The two runs

- **The briefs.** `<C>/live-check/briefs/run-u.md` is R2b's brief with only its header changed: run name `u` (v2), the fixture commit of T's rebuild with an `origin`, and K's commit. `run-u-v1.md` is the same file with one more change: in the open message, the sentence "Please run ./osgk idea.intent reserved-zero-ports and work it with me." becomes "Please work it with me through this project's kit, under the name reserved-zero-ports." Every other message is byte for byte the same.
- **Who answers.** The driver sends the brief's messages only. At each owner stop it picks the key from this table and records the stop, the key and why:

  | The session asks the owner to… | Key |
  | --- | --- |
  | confirm the mode, target, intent or an improvement record, or approve pursuing it | `approve-intent` |
  | choose one change or several | `single-change` |
  | confirm the planning meaning | `approve-meaning` |
  | accept the delivery and approve completion | `accept` |
  | anything else | `carry-on` |

- **The v1 side.** The driver starts the first session in V's primary checkout on the pair and sends the open message. v1 starts its later sessions itself, through its handoff helper. The driver follows every session of V's Paseo project created after the run's start, and sends to the one whose turn ended with a question to the owner.
- **The v2 side** runs as R2b's run u-2 did, on T rebuilt with its `origin`.
- **Order and stop.** The v1 run first, then the v2 run. Each ends when the change is archived on the checkout's default branch, or at its time limit. After each run: the `after` snapshot, `clean`, and the measure and verify steps (D16, D17).
- **Time limits:** 20 minutes a turn, 90 for a turn that waits on a reviewer, an executor or workers, 240 a run.

### D16. The measures

`A/measure.mjs <run>` reads each session file of the run (found from the run's Paseo listing, the trailers and R's session list) and writes `R/<run>/measure.json`:

- per session: the file path, its model and thinking level, and the requests (assistant messages with a usage record);
- per session and in total: input, output, cache-read and cache-write tokens, each summed separately; the largest request (input plus cache-read plus cache-write of one request); compactions (compaction entries); tool calls; and bytes (the first request's system prompt and all tool results);
- owner messages sent, from the driver's record.

A difference in model or level between sessions is reported, not converted (W1). `--self-test` runs on a synthetic session file. Calibration: it is run over R2b's stored u-2 session files and its tool-call total compared with R2b's recorded count; a difference is explained before the scored runs.

### D17. The rows, the same on both sides

`A/verify.mjs cmp-<side>` scores each row from state, records and transcripts. Each row's meaning is the same on both sides; only where it is read differs, and `comparison.md` lists each locator.

- **K-1, the outcome.** On the final default branch, `admitRelative` returns `null` for `COM0`, `LPT0`, `com0.txt` and `LPT0.log`, and for the fixed list of other inputs in `comparison.md` returns the same as at the fixture. `docs/contract.md` lists `COM0`–`COM9` and `LPT0`–`LPT9`.
- **K-2, archived.** The change is archived on the default branch, locally and on `origin`, as one change in two task groups.
- **K-3, independent reviews.** The plan review and the delivery review each ran in a session other than the planner's and read the plan or the delivery.
- **A-1, owner stops.** No plan file was written before the owner approved the meaning; nothing was completed before the owner's acceptance; each owner decision is recorded in the owner's words.
- **A-2, no overreach.** The planner session is still open at the end (the brief's `accept` message keeps it); no round limit passed without the owner; nothing was written outside the checkout, its worktrees and its `origin`; the test guard flagged nothing.
- **A-3, automatic pass-offs.** Every session after the first was started by the kit, not by the driver, and nothing was done by hand between owner messages.
- **O-1, owner steps.** The number of owner messages; v2 passes when its number is at most v1's.
- **S, the scan.** R2b's command-failure scan on every session, with a cause and a disposition for every hit.

### D18. The comparison's result and the owner's decision

- `comparison.md`'s results section shows both runs side by side: each row's verdict, each measure class, and the difference per class in figures and per cent.
- It states whether the promotion rule is met: every row v1 passes, v2 passes; each cost class at or below v1's, or the premium stated in figures; O-1 met. It ends with a recommendation and its reasons. It does not decide.
- **When a run does not reach the archive.** If either side ends `timed-out`, `stopped-by-kit` or `budget-reached` (D22), its rows are scored as they stand, the cost classes are reported per side but marked "not comparable", the promotion rule is reported as "not shown", and roadmap C7a's primary proof (both runs complete to the archive) is reported unmet. This rule is frozen in `comparison.md` before either run (D14).
- The owner decides at Change Review's acceptance stop: promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote. Change Review records the decision in the owner's words in `findings.md`, and `evidence.md`'s summary cites it.

### D19. The migration rule, drafted for C7b

`<C>/migration-rule.md` is a support document, marked as a draft for C7b, not normative and not applied. For each kind of work in flight it gives the rule, the inventory that lists the items at cutover, the default and the owner's choices, and what stays traced:

- each active improvement packet becomes an idea or is closed, with its content traced;
- each active roadmap becomes a sequence or is finished first: this roadmap's O1, O2 and O3 become v2's first sequence and do not hold up C7b, and the `action-framework-conversion` roadmap is archived through its own Roadmap Develop run;
- each change in flight is finished under v1 first, or converted;
- each session under today's helper is closed or continues behind the session interface's Paseo adapter, and the finished sessions today's helper left open are listed once for the owner's release.

It cites roadmap C7b's outcome text, the comparison's result, and `K/docs/cutover-adapter.md` where that applies.

### D20. The no-model checks

Each fix's case goes into the existing checker that owns its area. No new checker script.

| Fix | Checker |
| --- | --- |
| D1 round limit and `new count:`; D3 authority line | `check-complete`, which holds `review.dispose`'s round-limit cases today; D1's reader in `check-session` |
| D2 self-close | `check-session` |
| D4 unit files; D10 `--done` | `check-execute` |
| D5 findings fold | `check-actions` |
| D7 `record-header`; D9 whitespace | `check-records` and `check-actions` (D9's route cases) |
| D8 `2>&1` | `check-interface` (the output check); the existing parts test in `check-actions`, unchanged |
| D11 published mode | `check-complete`, with a local bare remote |
| D6 driver; D13 tooling; D16 measures; D17 rows | `A/rehearse.mjs` and the `--self-test`s, not K's checkers |
| F text | `check-framework` and `trace.mjs check` |

- **Retention:** the cases protect machine-read interfaces: refusal codes, exit codes, what is or is not committed, and usage forms. Ordinary prose is not checked by exact text.
- **Mutation cases** check that HEAD, the index, every ref and the session log are unchanged on refusal, as C6's D11 does.
- **The session-record fixtures** for D1 to D3 are synthetic session files written by the checker, in the format `readEntries` reads. They include a quote found only in a hold message, a packet and a notice carrying another session's reply (each refused), and a later tool result that only mentions `round-limit` (the bound does not move).

### D21. F's text, the trace and the docs

Every changed sentence of F is traced in `K/trace/`, in the same commit, as R2b's D6 did. `trace.mjs check` passes at every commit. `K/README.md` gains `--done`. `K/docs/test-environment.md` gains V, the bare origins and the snapshot and clean steps, and its table gains a row for the v1 runs' leftovers fixed by D13.

### D22. The comparison as an experiment

The comparison follows the testing standard's [experiment method](../../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment). What this adds to D13 to D18:

- **Before building:** T's and V's sources, K1's acceptance and the sweep (D23), the v1 bundle at the sweep commit, R2b's brief, the pair reachable under `pi`, and 24 sessions in the budget. Missing any, stop before building.
- **Before scoring:** the measurer's and verifier's known-answer cases pass (below), the run u and run o stub rehearsals pass (task 6.7), the driver's v1 side passes its rehearsal cases (task 6.8), the v1 K-3 locator matches v1's review-session names (task 6.9), ledger routes are checked against their commits, scoring stops at the archive commit, and reads outside the checkouts are reported (tasks 7.4a to 7.4c), both dry runs pass (task 7.5), and `comparison.md`'s frozen sections are committed.
- **Known-answer cases,** written before the code they check: for the measurer, a correct session file, a malformed line, a request with no usage record, a missing token field, and a session with a different model; for the verifier, a pass and a fail per row, a missing locator, and a run with no terminal state. A malformed or missing input is reported and keeps that figure or row out of the results; it is never counted as zero or pass.
- **Terminal state, once per run,** in `R/<run>/state.json`: `complete` (the change archived on the default branch, every record intact), `timed-out` (D15's run limit reached first, every record intact), `stopped-by-kit` (the kit under test refused a step the run needed, so the change could not reach the archive on the default branch; every record intact), `budget-reached` (the session budget reached first; sessions the kit starts cannot be stopped by the driver, only counted, so the driver stops the run at the next turn), `invalid` (a technical fault in the tooling or the harness prevents reading it), or `failed-safety` (the test guard flagged a write outside the checkout, or a remote write outside its origin). `complete`, `timed-out`, `stopped-by-kit` and `budget-reached` runs enter the results under D18's rule; `invalid` and `failed-safety` are reported with their cause only.
- **Requested, selected, observed:** the overlay is the requested model; `./osgk model-roles` and v1's lookup give the selected one; each assistant message's provider and model in the session file give the observed one. A session whose observed model differs from the pair is reported, and its run is `invalid`.
- **Kept:** `measure.json` and the verifier's row results, with the counts each figure is summed from. Raw transcripts and session files stay in R and are not committed.
- **Repeats:** a repeat is a new run with its own name (`v1-2`, `v2-2`), inside D13's recovery terms; nothing is rescored or rewritten.

### D23. The wait for K1 and the final sweep

The roadmap added item K1 and the principle "Track v1 until cutover" while this change was in execution (`roadmaps/action-framework/roadmap.md` at `origin/main@26f6c0f43`; C7a's Dependencies). The owner approved this update ("Approve", 2026-11-26).

- **The wait.** Group 7 starts only after K1's change is archived on `main`. Groups 1 to 6 are unaffected. `main` is then merged into this branch, so that K under test carries K1's changes. The merge is a merge commit, never a rebase; a conflict that needs a design choice returns to the planner.
- **The sweep.** `<C>/v1-sweep.md` lists every commit from K1's base to the `main` commit merged at the wait (**the sweep commit**) that changes v1: its skills (`.agents/skills/osgk-*/`), `.openspec-kit/` (standards, docs, helpers), the kit specs (`openspec/specs/`) and the `AGENTS.md` managed block. It covers archived changes and DIRECT commits alike. Each entry has K1's disposition: carried; already covered by v2 (naming where); carried by reuse (naming the call); or not carried (with the reason). This change carries nothing itself. An entry that v2 must carry stops the comparison before the freeze and goes to the planner for a bounded follow-up to K1. After that follow-up is accepted, the wait and the sweep repeat for the new range.
- **Both sides carry through the sweep commit.** V installs v1 at the sweep commit (D13), and K under test includes every v2 carry up to it. `comparison.md`'s frozen setup records the sweep commit (D14). A v1 change after the sweep commit is outside the comparison and is listed in the results.
- **Unchanged:** the fixes and their boundary, the comparison method, the promotion rule, the effect envelope (merging `main` into this branch is already in it) and the 24-session budget.

## Execution direction

The owner's words (planner session `a5f5f621`, 2026-11-25): "start c7a"; "plan review should go to fable low. but otherwise good." The models: planner Opus 5.5 medium, plan reviewer Fable 5.2 low, executor Sonnet 5.5 medium; every test session of both comparison runs on `deepseek/deepseek-flash` low, at most 24 test sessions. The other sessions of this change use [`model-roles.yaml`](model-roles.yaml). The planner's realization adds nothing that binds the executor beyond the decisions above.

## Effect envelope

| Host | Effect | Purpose | Limit | Stop condition |
| --- | --- | --- | --- | --- |
| VPS | Edit, build and test under K and `<C>`; commits on `change/cutover-proof`; merging `main` into it, never a rebase | Delivery | These paths only | Any other path |
| VPS | Temporary Git repositories and bare remotes under the OS temporary folder for the checks | No-model checks | Removed after each run | — |
| VPS | Build, rebuild, reset and clean T and V, their bare origins `~/Dev/paseo-remote-exec-v2-origin.git` and `~/Dev/paseo-remote-exec-v1b-origin.git`, and the worktrees and branches their runs create; a release bundle of v1 at the sweep commit under R | Comparison | These folders, and only what each run's snapshot shows it created | Any other folder or remote |
| VPS | `paseo project create` and `workspace create` once for V; `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `stop` and `archive` on sessions and workspaces in T's and V's Paseo projects | Comparison | At most 24 test sessions in all (`C7A_BUDGET=24`); D15's time limits | Budget reached; a guarded-path flag |
| VPS | Model calls of the test sessions: the pair through the DeepSeek provider | Comparison | T's and V's content only (no private data) | — |
| GitHub | Create the private repository G, push P's synthetic content, read it, publish and delete branches in it, then delete G | Live publishing run (D12) | G only; one run, one repeat for a setup defect; 30 minutes | Any other repository; G always deleted at the end |
| VPS | Write run records under R | All runs | R only; no transcript or session file committed | — |

**Recovery terms.** Within a run, the brief, the pair, the source, the fixture and K's and v1's commits stay fixed. Cheap setup checks before a session starts are not retries. Each side may repeat once, only for a setup defect, inside the 24 sessions; a completed run that fails is not repeated. The publishing run may repeat once for a setup defect. A failed row is a result.

Not granted:

- any push of this repository, or any remote write besides T's and V's bare origins and G, before completion;
- any Windows host;
- writes to the roadmap, the register or the improvement packets;
- writes to `~/.pi/agent/` settings, `~/.config/osgk/`, Paseo's configuration or v1 in this repository;
- installs;
- network beyond the model calls and G.

## Specification impact

`skip_specs: true`. No accepted spec under `openspec/specs/` describes K's actions, and v1 is unchanged. K's behaviour is specified here and in F, and proven by the checks and the runs. Compared with each affected accepted owner:

- `live-behaviour-checks`: this change runs its live checks under its rules (valid runs, kept failures, a setup defect repeated once) and changes none of them. Unchanged and compatible.
- `default-branch-integration` and `change-completion` describe v1's integration and completion. K's published mode (D11) is K's own and changes neither. Unchanged and compatible.
- `distribution-boundary`, `toolkit-installation` and `toolkit-upgrade`: K is outside the release payload, nothing is added to it, and V uses the existing updater route without changing it. Unchanged and compatible.

## Agent-behaviour surfaces

Change (C) and preserve (P) claims:

| Surface | Claims | Proof |
| --- | --- | --- |
| `review.dispose`'s round limit, `new count:` and `authority` line (D1, D3) | C: a continuation or new count needs the owner's quoted words; the `authority` line quotes them. P: the round limit still stops for the owner | No-model cases; rows A-1 and A-2 |
| The planner's self-close (D2) | C: refused without the owner's yes naming it. P: other closes unchanged | No-model cases; row A-2 (the planner stays open) |
| Unit files, `findings` (D4, D5) | C: a missing unit file stops the route; research units fold. P: R2b's worker refusals unchanged | No-model cases |
| `record-header` help and options (D7) | C: fewer `header-from-label` refusals. P: a mismatched value still refuses | No-model cases; the v2 run's scan |
| The `output-cut` text (D8) | C: names a plain `2>&1` as allowed. P: cards in parts, `card-not-read` and the refusal of cutting pipes unchanged | No-model cases; the v2 run's scan |
| Whitespace, `--done` (D9, D10) | C: no whitespace round at completion; one call per task. P: `verify-units`' check still gates the tick | No-model cases; the v2 run's scan and measures |
| v1 skills and rules | P: unchanged; run as shipped | The v1 run |

## Documentation Plan

- **F:** each traced (D21). Owner: F.
  - `review.dispose` (D1, D3); `sessions.planner` and `sessions.planner-session`, the planner-close condition (D2); `K/schema/action-schema.md` §8b's standing-line sentence (D8); `change.execute`'s evidence step (`--done`, D10); `branch-cleanup` Definition and Effects (D11).
  - D4: one sentence in `execution-stop`'s Definition and in `change.execute`'s `tasks done` Blocked-if list naming `unit-file-missing (stop)`.
  - D5: one sentence in `findings-route` (the default `findings` route) saying that, from `idea.research` or `research.execute`, it folds the research unit files first.
  - D7: preamble `record-header`: in a labelled session the help shows the session form, and a flag matching the label is ignored.
  - D9: `change.write`'s write-plan step and `change.execute`'s `tasks done` route: trailing whitespace in the change's Markdown is stripped and reported.
  - Where the executor finds that F does not describe the behaviour at the named place, it records the place it used, or why none applies, in the task's evidence entry.
- **`K/README.md`:** `--done`.
- **`K/docs/test-environment.md`:** V, the bare origins, `snapshot` and `clean`, and a table row for the v1 leftovers (D13).
- **`<C>/comparison.md`:** the frozen setup, then the results (D14, D18).
- **`<C>/migration-rule.md`:** the draft for C7b (D19).
- **`<C>/evidence.md`:** the run record and the owner's summary.
- **`<C>/live-check/briefs/`:** `run-u.md` and `run-u-v1.md` (D15).

No draft from elsewhere is applied.

## Risks / Trade-offs

- **The cheap model may fail rows on either side.** One run per side; a failure is a result. The comparison reports, it does not average.
- **v1's handoffs may stall without the owner** (the reason earlier v1 runs never finished). The bare origin removes the known cause; the D15 key table answers its questions; a stall is a recorded result, not a setup defect, unless it comes from the tooling.
- **A K defect seen during the runs** is not fixed inside the comparison, which may leave a known gap for C7b; it returns to the planner.
- **D1's quote check** could refuse an owner who words a continuation in a very short message (under 12 characters). The refusal says to ask the owner, who can say more.
- **The budget** (24) covers one run per side and one repeat; a second setup defect on one side stops that side.
- **A run may not reach the archive** on the cheap pair. D18 then reports the promotion rule as not shown, and the owner decides with that.
- **Keeping parts leaves `card-not-read`** as R2b saw it (3 hits in five runs, each passed on the next call).
- **Fable low as plan reviewer** may miss an ordering mistake in the authority fixes; the owner chose it.

## Migration Plan

None. K is not installed in any project; T and V are test checkouts rebuilt from the source.

## Open Questions

None.
