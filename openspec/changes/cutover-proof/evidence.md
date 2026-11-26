# Evidence: cutover proof (item C7a)

Entries are recorded under their task numbers as execution goes. The summary for the owner is written last (task 9.2). `K` is `openspec-kit2/`.

## 1.1 The `2>&1` wording (Automated Evidence 8)

- **Change:** `K/bin/lib/output-check.mjs` `outputCutLine` now ends "Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk …". `K/schema/action-schema.md` §8b's standing-line sentence gains "(a plain `2>&1` is fine)". `PLAIN_LINE` and `delivery.mjs` (the parts text) are unchanged.
- **Where the cases went:** the plan's D20 table names `check-interface`, but the output check's cases (`outputCases`, group 4) live in `check-actions`. They went beside the existing ones. A plain `2>&1` is not refused for a start, a `--part` call or a route; `2>&1 | head -3` is still refused for each, the refusal says "a plain 2>&1 is fine", and nothing changes. The existing refusal-line expectations in `check-actions` were updated to the new text.
- **Result:** `node K/bin/check-actions.mjs 4` ok, including the unchanged byte-for-byte parts test. `node K/bin/trace.mjs check`: 0 problems.
- **Trace:** `action-schema.md` is outside `trace.mjs`'s scope (its tables cover F's actions, rules, topics and facts), so no row changes; `trace.mjs check` is the proof.

## 1.2 Group 1 checkers

`node K/bin/check-all.mjs`: 9 checkers, no failures, 378 s on 4 cores (baseline at the base: 377 s, no failures). `node K/bin/trace.mjs check`: 0 problems. Committed as group 1.

## 2.1 The owner-message reader (D1, "The reader"; Automated Evidence 1 and 2 rest on it)

- **Change:** `K/bin/lib/session-adapter.mjs` gains `ownerMessages({file, after})` and `quotes(words, messages)`. `after` is the `toolCallId` of a tool result; messages after it only, none when the record holds no such result. `null` for an unreadable record. The reader skips the hold message and any message beginning `[osgk session `. The prefix is a local copy of `pi/session-store.js`'s `PACKET_START` (importing it would make a cycle, and that file stays unchanged); a case compares the two.
- **Test apparatus:** `K/bin/check-lib/session-record.mjs` writes synthetic session records (user, assistant, bash call, tool result), shared with the cases of 2.2 to 2.4.
- **Cases:** `check-session` group 33: only owner messages returned (the hold message, a packet and a notice carrying another session's words left out); `after` with a later tool result that only mentions `round-limit` (the bound is the chosen result); whitespace and straight or curly quotes treated alike; words under 12 characters never match; a record of kit messages only gives none; unreadable record gives `null`.
- **Result:** `node K/bin/check-session.mjs 33`: ok.

## 2.2 The round limit (D1; Automated Evidence 1)

- **Change:** `K/bin/lib/dispose.mjs`. `--continue` words past the limit must quote (D1's `quotes`) an owner message given after the bound, which is the tool result of the last bash call that ran `review.dispose` with `--route` and whose result begins `round-limit (owner-action)` (`roundLimitBound`). Otherwise `continue-unverified (owner-action)` ends "Nothing was committed." When no record can be read it refuses as unverifiable, naming that. A Round-section `new count:` line opens a count only when the words it quotes are in an owner message of the record (no bound); otherwise the count runs on (so a drafted round 1 gives `round-mismatch`). `K/bin/action.mjs` passes `record: {file: me.file}` at both `disposeCheck` call sites (change and idea). The `round-limit` refusal text now says the words are quoted from the owner's message given after it.
- **Choice recorded:** the design's bound is the refusal "for this change". The bound matches on the call (`review.dispose`, `--route`) and the result's first words, not on the change name. A refusal beginning `round-limit` can only come from the route of the session's own target, because the label check refuses another target first; so a name match would add no protection and would miss a call that leaves the name to the label.
- **Cases** (`check-complete` group 17, with `check-lib/session-record.mjs`): `continue-unverified` for no owner message after the refusal, words only in a packet, words not in the owner's message, words only before the refusal, and no refusal on record; for no record, a missing file and no file, `disposeCheck` is called as the route does (the route's card check refuses a missing record first, as it should). Passes for matching words, including after a later tool result that only mentions `round-limit` and the `continue-unverified` refusal itself (the bound does not move). Round 4's own `--continue` passes with a quoted message. A `new count:` line opens a count only when its quote matches (refused as `round-mismatch` for a quote in no owner message, in a packet only, or with no record). On every refusal HEAD, the index, the refs, the worktree and the session log are unchanged (`DF.unchanged`).
- **Result:** `node K/bin/check-complete.mjs --only=17`: ok. `check-session` group 33 still ok.

## 2.3 The planner's self-close (D2; Automated Evidence 2)

- **Change:** `K/bin/session.mjs` `doClose`: a planner closing itself (no reference) is refused `self-close-unverified (owner-action)`, with nothing marked, unless `--owner-words` quotes (12-character floor) an owner message of its own record that names the session (reference, first eight characters, or name). `K/bin/lib/session-adapter.mjs` gains `quoting` and `namesSession`. A worker self-close, a close with a reference, and `start --replaces` (which passes `replace: true`) are unchanged.
- **Where the cases are:** the design names `check-session`, but `doClose` needs the stub harness that `check-interface` group 7 already builds for close, so the cases are there (a named variation, same proof). They cover: refused with no words, with words in a message that does not name the session, with words in no owner message, with words only in a kit-sent message; nothing marked and not archived on each refusal; closed with a quote naming the reference, the first eight characters, or the name; and the existing worker, reference and condition 3/4 cases unchanged.
- **Result:** `node K/bin/check-interface.mjs`: 0 problems.

## 2.4 The `authority` line (D3; Automated Evidence 3)

- **Change:** `K/bin/lib/dispose.mjs` `disposeCheck`: when the drafted disposition's `## Owner direction` section holds text in straight or curly double quotes, its `authority` line must contain at least one quoted string, else `authority-not-quoted (form)` (names the entry and the first quote, ends "Nothing was committed."). `check-complete` group 17 cases: no owner direction passes; a quote the authority line lacks is refused with HEAD, refs, index and the session log unchanged; the straight quote and the curly quote each pass; owner direction without quotes passes. F: `review.dispose`'s `verify-each-finding` "One call" item gains the sentence naming the quote, and "Record the answer in the owner's words" gains a sentence naming `review.dispose`'s entry. Added as new sentences, not edits, so the existing rows stay `kept`; the new text is listed under New text (`trace/table/actions.md` review.dispose, `trace/table/rules.md` sessions.owner-questions).
- **Result:** `check-complete --only=17`: ok. `trace.mjs check`: 0 problems.

## 2.5 F's round-limit text and planner-close condition (D1, D2)

- **Round limit:** one new sentence at the end of `correction-reach`'s "The round" item: the `--continue` words are quoted from the owner's own message given after the refusal. Listed under New text (review.dispose).
- **Planner close:** one new sentence in `sessions.planner-session` after "never close one without the owner's explicit word": a planner closes itself only with `--owner-words` quoted from an owner message that names it. That rule is outside the trace tables (no row names it), so there is no row to add.
- **Result:** `trace.mjs check`: 0 problems; `check-framework` runs in task 2.6.

## 2.6 Group 2 checkers

- `node openspec-kit2/bin/check-all.mjs`: all 9 checkers ok (actions, complete, execute, framework, interface, records, server, session, trace). `node openspec-kit2/bin/trace.mjs check`: 0 problems.
- One fixture changed because of D3: `check-complete` group 18's disposition entry quoted owner words but its authority line did not, so its authority line now carries the quote.

## 3.1 Removed unit files (D4)

- `unitFileMissing` in `K/bin/lib/execute.mjs`, called by `tasksDoneCheck` (`action.mjs`) and by `execution-stop` before it closes anything; both refuse `unit-file-missing (stop)` naming the unit, the worker session and the restore command, and change nothing.
- **Proof:** `check-execute` group 17 (the apart unit with no file and no committed entries; a committed unit file deleted in the worktree; the stop refusal changing nothing). Passes in the full checker run.
- F: new sentences in `change.execute` and execution-stop; `trace.mjs check`: 0 problems.

## 3.2 The findings fold (D5)

- `route(...)` in `K/bin/action.mjs`: an `idea.research` findings route first folds the research unit files into `research.md` in their own commit (message `... research unit files folded into research.md`), removes the unit files, and takes the route again (`unitsFolded` stops a second pass).
- **Proof:** `check-actions` group 17: with a unit file present, two commits result (fold, then the findings route to review.dispose), no `label-elsewhere`/`entry-elsewhere`, the unit file gone; a stray unit file (`u9`) refuses `unit-unknown` with no commit. With the fold disabled temporarily, the group reported 2 problems; restored, it passes.
- F: new `findings-route` sentence listed under New text in `trace/table/always-on.md`; `trace.mjs check`: 0 problems.

## 3.3 Group 3 checkers

- `node openspec-kit2/bin/check-all.mjs`: all 9 checkers ok. `node openspec-kit2/bin/trace.mjs check`: 0 problems.

## 4.1 record-header knows the session (D7)

- `K/bin/record.mjs`: `headerFromLabel` ignores an `--idea`, `--change` or `--action` equal to the label's value and `write` says `--<opt>: ignored: matches the session's label` (a field `ignored` under `--json`); a different value still refuses `header-from-label` with the exact call. `--help` in a GOVERNED session prints only the session form of the usage and, for each `--kind` of `--record` (or the label's ledger), the required level-2 headings in order (`recordProperties(id, {session: true})` omits the target option).
- `K/bin/follow-up.mjs`: the same ignore and the session form of `add --help` (`fromLabel`, `SESSION_USAGE`).
- F: one new paragraph in the preamble `record-header` ("In a labelled session."); listed under New text in `trace/table/always-on.md`. `trace.mjs check`: 0 problems; `check-framework`: ok.
- **Proof:** `check-actions` group 10: a matching `--idea` and `--action` accepted with the ignored note; `--idea two` refused; `--help` (three forms) shows no `--idea`/`--change`/`--action`/`--session`/`--base` in its usage and each kind's headings; follow-up `add` likewise. Passes.
- **Variation:** the cases are in `check-actions` group 10, which holds the labelled-session fixture, not in `check-records`. The existing `header-from-label` cases in `check-actions` and `check-session` needed no text change.

## 4.2 Trailing whitespace (D9)

- New `K/bin/lib/whitespace.mjs` (`stripTrailing`, `stripFiles`): trailing spaces and tabs at line ends removed and final blank lines reduced to one newline, counted per file. Used by `routeChange` for `change.propose`, `change.write` and `change.execute`'s `tasks done` (report line `trailing whitespace removed: <path> (N lines)` per file), by the `meaning written` first commit, and by `tick()` for `tasks.md`.
- **Proof:** `check-actions` group 23: a plan whose tasks.md has trailing spaces, a tab and three final blank lines commits stripped (4 lines reported), `git diff --check -- '*.md'` clean on the commit, a non-Markdown `notes.txt` byte for byte unchanged and not reported. `check-execute`: `--tick` leaves tasks.md clean and reports it once; `tasks done` commits tasks.md clean and reports it. Both checkers pass (check-execute 53.5 s).
- F: a bullet in `write-plan` and one in `are-the-tasks-done` (traced as New text rows). The D4 bullet written in task 3.1 sat in `plan-executable`; it moved to `are-the-tasks-done`, where the `tasks done` route is described. `trace.mjs check`: 0 problems; `check-framework` ok.

## 4.3 `change.execute --done <task> --body-file <path|->` (D10)

- `doneCommand` in `K/bin/action.mjs` (next to `tickCommand`, reached by `--done` in the same dispatch): checks the profile, the label, the worktree, that the task is not part of a unit handed to a worker session (`unit-handed-apart (stop)`), that it exists and is not ticked, and that the body has the template's level-2 headings (`body-form`) and a Verification section beginning "pass" (`not-verified`) — all before anything is written. It then builds the entry in memory with `headerFromLabel` and `appendEntry` (record `change-ledger`, kind `evidence`, task, outcome `done`; source, purpose and authority are fixed wording about the task, the summary comes from the Claim), writes the ledger, and ticks through `tick()`; if the tick refuses, the ledger goes back.
- **Proof:** `check-execute` group 7: refusals for a body missing a heading, a Verification of "fail…", an apart unit's task, a worker session and an already ticked task each leave tasks.md, the ledger and HEAD unchanged; the success writes one `evidence` entry (outcome done, the session and action from the label) and ticks only that task, committing nothing; a second `--done` is refused as already ticked. The existing `--tick` cases are unchanged and pass. Group 7 passes.
- F: a bullet "Done in one call." on `verify-units`, traced under New text. `trace.mjs check`: 0 problems.
- **Note:** the `not-verified` refusal is also what `tick()` would give after the write; the check before the write is what keeps the ledger untouched.

## 4.4 K/README.md: `--done` (D21)

- Two lines of `K/README.md` (the `bin/action.mjs` row and the `change.execute` line of the command list) name `--done <task> --body-file <path|->`. `check-framework`: link and section checks ok.

## 4.5 Group 4 checkers

- `node openspec-kit2/bin/check-all.mjs`: all 9 checkers ok. `node openspec-kit2/bin/trace.mjs check`: 0 problems.

## 5.1 `branch-cleanup` published mode (D11)

- `K/bin/lib/branch-cleanup.mjs`: the `publishing-not-built` stop is gone. Without `--local-only` and `--dry-run`: a merged `change/<name>` held by a remote has the remote tip checked as an ancestor of the remote default (after a fetch), is deleted with `--force-with-lease` and read back with `git ls-remote` (`deleteRemoteBranch`); a tip not in the remote default is kept and reported. A withdrawn change's `archive/change/<name>` is pushed and read back at the same commit before the remote `change/<name>` is deleted and read back (`publishWithdrawn`); any failure stops before a deletion and keeps the local branch and worktree. An unreachable remote is reported, nothing remote is removed. `K/bin/lib/integrate.mjs` `operationCleanup` runs published mode when the integration mode is `publishing`, local-only otherwise. `--local-only`/`--dry-run` unchanged (the old withdrawn `published-branch (stop)` case still passes with `localOnly`).
- **Proof:** `check-complete` group 13, with a local bare remote: merged remote branch deleted and read back; remote tip not in the remote default kept; unreachable remote removes nothing remote; withdrawn change's archive branch published and read back (same tip) before the remote branch goes; a pre-receive hook refusing `archive/*` stops before any deletion. Mutation: dropping the ancestor check made the "kept" case fail; restored. Group 13 passes.
- F: `branch-cleanup` Definition and Effects no longer say the published mode is not built (a "The published mode." paragraph replaces the "Not built yet" one; the Effects tail now says "With `--local-only` or `--dry-run`"). It is a helper section, so `trace.mjs check` needed no row: 0 problems.

## 5.2 Group 5 checkers

- `check-all`: 9 checkers ok; `trace.mjs check`: 0 problems.

## 5.3 GitHub readiness

- `gh auth status`: logged in to github.com as Domestic0641; token scopes `delete_repo`, `gist`, `read:org`, `repo`, `workflow` (both `repo` and `delete_repo` present; token value not recorded).
- `gh repo view Domestic0641/osgk-publish-check`: fails with `GraphQL: Could not resolve to a Repository with the name 'Domestic0641/osgk-publish-check'`. G does not exist.

## 5.4 The live publishing run (D12)

Run by `R/publish/run.sh` (R = `~/.cache/osgk-work/c7a-live/`), full log in `R/publish/steps.log` (not committed); no model session; one run, no repeat. G = `Domestic0641/osgk-publish-check`, private; P = `R/publish/P`, synthetic (v2 installed by `K/bin/install.mjs`, a change `cutover-demo` at its completion commit `42544ab53`, a second change `withdrawn-probe`); no real project content went to G.

1. `gh repo view G` failed (not found); `gh repo create G --private` created it.
2. P built; `origin` set to G; `git push origin main`; `git ls-remote` read back main `4618bdb64`.
3. `./osgk github-repository-policy --repository G --branch main`: route `direct-eligible`, no problems.
4. `./osgk checkpoint-publish change/cutover-demo`: published at `42544ab53` (read back); `git ls-remote` gave the same commit. `change/withdrawn-probe` was pushed to G (`d9d79a7f5`) so a remote held it for step 6.
5. `./osgk integrate cutover-demo --completion 42544ab53...`: integrated, merge `001a94d89` published to origin (read back); `git ls-remote` shows main at `001a94d89` and no `change/cutover-demo`; the cleanup reported `remote origin change/cutover-demo: deleted ... deleted and read back absent` (D11, published mode).
6. **Test input, not an owner decision:** the release string `release change/withdrawn-probe for the publishing test`, passed to `./osgk branch-cleanup --release` for the synthetic project P. Result: removed, tip kept on `archive/change/withdrawn-probe` at `d9d79a7f5`; `git ls-remote` shows `archive/change/withdrawn-probe` at `d9d79a7f5` and no `change/withdrawn-probe`.
7. `gh repo delete G --yes` succeeded (it ran from an exit trap, so it would have run after any failure); `gh repo view G` then failed with "Could not resolve to a Repository" (also re-checked after the run).

Observation: the integrate report's remote line now reads "deleted" (the old "kept ... not built" text was updated in `integrate.mjs`, with a `check-complete` group 19 case for it).

The integrate report fix (remote line says deleted) was checked with `check-all` (9 ok) and `trace.mjs check` (0 problems) before this commit.

## 6.1 Apparatus copied to A (not ticked: its proof does not hold)

- Copied R2b's `live-check/apparatus/` and `live-check/briefs/` to `<C>/live-check/`. In every `.mjs`: `R2B_` → `C7A_`, `r2b-live` → `c7a-live`; the driver's default budget 30 → 24 (header comment too); `HIDDEN` also lists `c7a-live`. A resolves K from its own place (`../../../../../openspec-kit2`) correctly.
- **One necessary edit beyond the renames:** `stub-paseo.mjs` listed only `openrouter/deepseek/deepseek-v4.1-flash-1017` as a model, but the driver's `PAIR` is `deepseek/deepseek-flash` low, so the first start failed `pair-unavailable`. The stub now also lists `deepseek/deepseek-flash`.
- **The proof ("`node A/rehearse.mjs` passes its existing cases unchanged on the stub harness") does not hold.** `node A/rehearse.mjs` gives 3 problems, all in two runs: run u fails rows D-5 (six idle sessions at the end), U-1 (`passoffs.json` has `started: []` on every pass-off, so no reviewer or executor session is found) and U-4 (via D-5); run o fails D-5 and O-2 (the commit trailers name 2 sessions, Paseo saw 5). Per run: `--only=d` (s), `c` and `q` pass with 0 problems; `x` runs only after u.
- **Cause not found, and not a C7a change:** the same 3 failures occur with R2b's original apparatus (renames aside, plus the stub model line) against K at the base `042cc01b2` (checked in a throwaway worktree, since removed), and with K at the current head. The trailers that `verify.mjs` reads (`Osgk-Started:` on commits) are empty in the rehearsal. R2b's own evidence shows its last rehearsal passes for u and o (full rehearsal, `o` with O-2 declared a known gap) came before its later K changes, and later only `--only=d` was re-run.
- Returned to the planner: whether to repair the u and o rehearsal cases (the trailer or session-closing cause), to accept them as a declared gap with the proof reduced to `--only=d`, `c` and `q`, or to change task 6.1's proof.

### Escalation to Plan Review Stage 2 (task 6.1)

- **Blocker:** 6.1's proof ("`node A/rehearse.mjs` passes its existing cases unchanged on the stub harness") cannot be met. Run u fails D-5, U-1 and U-4; run o fails D-5 and O-2; d, c and q pass.
- **Corrections tried:** the stub's model list now includes the driver's pair (fixed `pair-unavailable`). The remaining failures reproduce with R2b's original apparatus against K at the base `042cc01b2`, so the cause predates this change; it was not found (the `Osgk-Started` trailers and `passoffs.json` `started` are empty in the rehearsal).
- **Best explanation:** R2b's later K changes (in-session executor path, session closing) left the u and o rehearsal turns stale; R2b re-ran only `--only=d` afterwards.
- **Options:** (a) repair the u and o stub turns or the trailer cause, within 6.1 or as a new task; (b) accept u and o as a declared gap and reduce 6.1's proof to `--only=d`, `c` and `q`; (c) change 6.1's proof otherwise.
- **Recommendation:** (b) if the comparison tooling (6.2 to 6.5) needs only the d-style cases; otherwise (a). Tasks 6.2 to 6.6 and later depend on the decision.

## 6.1 Apparatus copied to A (resumed after Plan Review round 4)

- Plan Review round 4 changed 6.1's proof to runs d, c and q; the run u and run o failures go to 6.7. `node A/rehearse.mjs` was run once from the repository root (K at this branch's head `52f602695`, `OSGK_OPENSPEC_CLI` the pinned 1.14.1 runtime, the stub harness, no model); its log is `R/rehearse-all-61.log` (R = `~/.cache/osgk-work/c7a-live/`, not committed).
- **Passed:** runs `s`, `x1` to `x4`, `c` and `q` (`verify passes every row`, and each negative case), and the budget check (`the budget counts every session once`).
- **Failed, recorded for 6.7:** the run ended `3 problems`, all in two runs.
  - Run `u`: `D-5` (six sessions "open in T at the end", all printed as `00000000 idle`), `U-1` (`2 hand-on(s) to another session; … plan reviewer none; executor 00000000; delivery reviewer none`), `U-4` (via D-5), and the negative case "U-1 fails once its records are broken" (it fails because U-1 already failed).
  - Run `o`: `D-5` (two sessions open, `00000000 idle`) and `O-2` (`trailers name 2; paseo saw 5 … seen but never named 00000000, 00000000, 00000000`); O-2 is the declared known gap, so run o's failing line is D-5 alone.
  - The session references print as `00000000` in every failing line, which 6.7 checks first.
- The apparatus copy and its renames are as recorded above (`R2B_` → `C7A_`, `r2b-live` → `c7a-live`, budget default 24, the stub's model list gains `deepseek/deepseek-flash`).

## 6.7 The run u and run o rehearsals (Plan Review round 4; D22 "Before scoring")

- **Cause (apparatus, not K).** The stub harness runs each canned turn's commands with `OSGK_PASEO_CLI` deleted from their environment and a stub `paseo` first on the `PATH` (`stub-paseo.mjs`, the `delete env.OSGK_PASEO_CLI` line). K's `agentStore` (`K/bin/lib/session-adapter.mjs`, line 174 at both the base `042cc01b2` and here) reads Paseo's real agent store `~/.paseo/agents` whenever `OSGK_PASEO_CLI` and `OSGK_PASEO_STORE` are both unset. So inside the stub's commands K read this host's 554 real sessions instead of the stub's: `hasLabel`, `hostByTarget` and `startedUnnamed` found no stub session, so no commit got an `Osgk-Started` trailer and `passoffs.json` `started` was `[]`; D-5's six open sessions cleared with the same repair (the exact path from the store to the unclosed sessions was not traced further; `00000000` is only the stub's shared first eight characters). R2b added `agentStore` after its last u and o rehearsal, and later re-ran only `--only=d`.
- **How it was found.** The kept rehearsal folder showed the planner (…002) with `Osgk-Session` trailers only, the reviewer (…003) labelled `osgk-started-by` = the planner, and no `Osgk-Started` line in any commit. A probe that calls `startedUnnamed` with the stub's environment (`OSGK_PASEO_CLI` set) returned the reviewer sessions (…003 and …010), so K's logic was right; the difference was the environment. `~/.paseo/agents` holds 554 files, and `session-adapter.mjs:174` reads it when `OSGK_PASEO_CLI` is unset.
- **Repair (A only).** In `stub-paseo.mjs`, the command environment also sets `OSGK_PASEO_STORE` to a folder that does not exist (`$STUB_HOME/no-agent-store`), so `agentStore` returns null and K asks the stub `paseo` as it did when R2b last ran these rehearsals. K is unchanged (`git diff openspec-kit2` is empty).
- **Proof.** `node A/rehearse.mjs --only=u` (`R/rehearse-u-67b.log`): `0 problems`; u-r1 passes every row and both negative cases (U-5, U-1); the budget check counts 9 sessions. `node A/rehearse.mjs --only=o` (`R/rehearse-o-67b.log`): `0 problems`; o-r1 passes every row, including D-5 and O-2 (`trailers name 5; paseo saw 5`), O-3 and the negative case O-1. O-2 now passes, so the "known gap" declaration in `rehearse.mjs` (`KNOWN.o`) excuses nothing; it is left unchanged.

## 6.2 The driver's stale-session refusal and `clean-stale` (D6)

- `A/driver.mjs`: `staleSessions()` lists the sessions open in the checkout (T, or V through `--dest`) that carry an `osgk-*` label and that the run did not start. With the real harness it reads every label from Paseo's agent store (K's `agentStore`); with the stub it asks `ls --label` for each label K writes (`osgk-profile`, `osgk-mode`). `start` (a `rebuild` or `at-ref` start) refuses `stale-sessions (stop)` before creating anything, naming each reference, name and state and the command `node A/driver.mjs clean-stale --dest <checkout>`. `clean-stale` stops and archives exactly those sessions and reports what is left. `stale-sessions` prints the list (exit 1 when any). `closeEarlier` is unchanged, so an unlabelled open session in T is still closed by a fresh start, as before.
- **Proof** (Automated Evidence 6): `node A/rehearse.mjs --only=du` (stub harness, no model; log `R/rehearse-du-62.log`) gave `0 problems`, with these cases after run d, which keeps its labelled planner open: `stale-sessions` names the kept planner and no other session; `start u-r1` is refused `stale-sessions (stop)` naming the planner and the `clean-stale --dest` command; the refused start created nothing (no run folder, planner still open); `clean-stale` archives the planner; a labelled session outside T and an unlabelled session in T are still open; `stale-sessions` then lists none; and run u then starts and passes every row.
- **Limit:** the real-harness branch (the agent store) is not run by the stub; it is the same K function the kit's own session code uses, and the first live use is the dry run of task 7.5.

## 6.3 `A/v1-env.mjs`: V's build, overlay, origin, snapshot, clean and reset (D13, D14)

- `A/v1-env.mjs` builds V from a source project at a commit (import commit), installs v1 at the sweep commit through that commit's own updater with a local bundle (`osgk-release-bundle.mjs <tag> <predecessor> <predecessorCommit>`, then `osgk-updater.mjs upgrade --prepare --publish --candidate`), fast-forwards the updater's branch into `main`, makes the overlay commit (`.osgk/model-roles.yaml` with every role and tier of the kit config set to the live-check pair, `launch-approval: ask-on-escalation`, and the test guard), and creates a bare `origin` with `main` pushed and `origin/HEAD` set. The marker is `.git/osgk-v1-env.json`. It also gives `register`, `snapshot`, `clean` (removes only what is beyond a `before` snapshot: workspaces, Git worktrees, `~/.paseo/worktrees` folders of the checkout, branches, origin refs), `same` and `reset`.
- **Proof** (local, no model; scratch folders under `/tmp/c7a-scripts`, not committed): `build` from `~/Dev/paseo-remote-exec` at `46aa3f71`, sweep `042cc01b2`, tag `v2.5.9` over `v2.5.8` gave commits import `f13a9fa7`, upgrade `ee902de4` ("chore: upgrade OpenSpec Governance Kit to v2.5.9", updater status `prepared`), overlay `50b8153a`; the same bundle hashes as the earlier hand build (`ee4e00e2…`, `6e3ff39b…`); one worktree, a clean tree. With the stub harness: `snapshot` before; after a branch, worktree, workspace and origin ref were added `same` said `different`; `clean` removed exactly those four kinds of thing (0 errors, 0 tips moved); a second `snapshot` was `same` as the first; `reset` returned V to the fixture commit with only `main`.
- **Limit:** the Paseo project and workspace for the real V are registered by `register`, which the stub only answers; the first real use is task 6.4/7.x.

## 6.4 `A/measure.mjs` (D16, D22)

- `A/measure.mjs <run>` reads `R/<run>/sessions/*.jsonl` and writes `R/<run>/measure.json`: per session and in total the requests (assistant messages with a usage record), input, output, cache-read and cache-write tokens summed apart, the largest request (input + cache-read + cache-write of one request), compactions (`compaction` entries), tool calls (tool-result messages) and bytes (the first system prompt, all tool results), the observed provider/model, and the driver's owner-message count from `messages.jsonl`. `--count <file>` gives one file's tool-call count; `--dir <folder>` measures any run folder.
- **Proof, known-answer cases** (written first; `node A/measure.mjs --self-test`: 11 cases, `0 problems`): a correct file (tokens 30/5/250/5, 2 requests, largest request 175, 1 tool call, 1 compaction, bytes 5 and 6 with a multi-byte character); a malformed line (reported with its line number, the rest counted); a request with no usage record (reported, not counted); a missing token field (that request kept out of every figure, including the largest request); a session on a different model (reported, not converted); a listed session with no file (reported `missing`, out of the totals); owner messages with one unreadable line (reported); and an incomplete run says `complete: false`.
- **Proof, calibration** over R2b's stored u-2 files (`R/../r2b-live/u-2/sessions`, copied to a scratch folder, not committed): tool calls 24 + 45 + 192 = **261**, equal to the 261 recorded in `R/u-2/ceremony.json` (the planner 192, as R2b's `--count` gave). No difference to explain. Two of u-2's five sessions (`ebc621b8`, `f6febfda`, the plan and delivery reviewers) have no stored `.jsonl`, only logs; the measurer reports them `missing`, as R2b's ceremony did not count them either. The measurer also reports u-2's mixed models (two sessions on `openrouter/deepseek/deepseek-v4.1-flash-1017`, one on `deepseek/deepseek-flash`), which R2b records as the owner's mid-run provider switch. Other u-2 figures: 285 requests, 739,358 input, 139,127 output and 42,806,400 cache-read tokens, largest request 350,243, no compaction, 6 owner messages.

### 6.3 addendum: the three proof cases the first entry did not show

- **Two builds, same commits.** The first build's upgrade commit differed between two builds (the updater commits with its own author and time), so `build` now amends it with the fixed author and date after the fast-forward (`v1-env.mjs`). Two builds from `~/Dev/paseo-remote-exec` at `46aa3f71`, sweep `042cc01b2`, tag `v2.5.9` over `v2.5.8`, each with its own bundle and bare origin, then gave the same three commits: import `f13a9fa7`, upgrade `82975bb0`, overlay `18ac9ff5` (earlier builds' `ee902de4`/`50b8153a` are superseded by this fix).
- **A pre-existing workspace is kept by `clean`:** the stub's own workspace (`wks_stub`) was in the `before` snapshot and was not in `clean`'s removed list (only `wks_1`, the added worktree, branch and origin ref were).
- **`--replace` without the marker refuses:** `build --dest <empty folder> --replace` printed `v1-env (owner-action): … has no v1-environment marker; it is not removed`, and the folder was left empty; a second `build` on a built folder without `--replace` printed `… exists; pass --replace`.

## 6.5 `A/verify.mjs` comparison rows, locators and terminal state (D17, D22)

- `A/verify.mjs` gains `verifyCmp(dir, side)` (CLI `node A/verify.mjs cmp-v1|cmp-v2 <run> [--v1 <run>]`, `--locators` prints each row's locator). It scores K-1, K-2, K-3, A-1, A-2, A-3, O-1 and S from a run's records, with each row's meaning the same on both sides and a locator per kit; each row is pass, fail, or **not scored** (a record or locator is missing, or O-1 needs the other side's record), and a not-scored row is reported with the missing input and is never a pass: the run does not pass as a whole while any row is false, and a run with no true row does not pass. It writes `R/<run>/state.json` with one terminal state (`complete`, `timed-out`, `budget-reached`, `invalid`, `failed-safety`, in that precedence after `failed-safety` and `invalid`) or, when none applies, `state: null` with the reason. R2b's command-failure scan is the S row's input on both sides (the driver's `end` already runs it).
- `A/driver.mjs`'s `snapshot` now also records each commit's date and, when the checkout has them, `main-files/mcp/paths.ts`, `main-files/docs/contract.md` and `origin-refs.txt`, which K-1, K-2 and A-1 read. K is unchanged.
- **Proof, known-answer cases** (written before the code was run; `node A/verify.mjs --self-test`, 41 cases, `0 problems`): a correct synthetic run for each of v1 and v2 passes every scored row and is `complete`; a fail case for each row (K-1 twice: COM0 still admitted, and another input changed from the fixture; K-2 twice: origin behind and three task groups; K-3 planner as plan reviewer; A-1 twice: plan before the meaning was approved and archive before acceptance; A-2 twice: planner closed and a test-guard flag; A-3; O-1 more messages than v1, and a pass at no more; S without a disposition); a missing locator for K-1, K-2, K-3, A-1, S and O-1, each reported not scored; and the terminal states: time limit, budget, guard flag (`failed-safety`), no session files (`invalid`), and a run with none applying (state null with its reason in `state.json`). The first run of the cases caught one fault in the verifier's own fixed list (an input that the fix itself refuses, `a/COM0/b`) and one in a doc pattern (backticks around the range ends); both corrected and the cases rerun.
- `node A/rehearse.mjs --only=du` after the driver edit: `0 problems` (`R/rehearse-du-65.log`).
- **Limits (stated now, to be closed at 7.5/8.x):** the v1 locators in K-3 (the session names `plan review` / `change or delivery review` in `after/sessions.json`) are assumptions about how v1 names its sessions; they are first checked on real v1 records in the 7.5 dry run and in 8.1, and listed in `comparison.md` (7.6). The driver does not yet start or follow sessions in V (D15 "The v1 side") or write `run.driverStarted`, `run.stoppedBy` and `run.openAtEnd` for a comparison run; no numbered task of groups 6 to 8 builds that, so it is returned to the planner (see the report).

## 6.6 `K/docs/test-environment.md`: V, the bare origins, `snapshot` and `clean`, and the v1-leftovers row (D21)

- New section 5a ("A v1 checkout beside `<T>`"): what `build` does (import, v1 at a chosen commit through the updater's local-bundle route, the overlay commit; two builds give the same commits; `--replace` only with the marker), the bare `origin` of both checkouts, V's own Paseo project and `local` workspace, `snapshot`, `clean --before` (only what the run added; a pre-existing workspace stays), `same` and `reset`, and the stale-session refusal with `clean-stale`. The tool is named as the change's apparatus, not as part of the installed kit, and is cited in a code span, not a link, so that archiving the change breaks nothing. Section 6's table gains one row for a v1 comparison run's leftovers, met by `snapshot` and `clean --before` (cutover-proof, D13).
- **Proof:** `node K/bin/check-all.mjs`: `ok` for every checker (execute, framework, interface, records, server, session, trace), `total 637.1 s on 4 cores, no failures`; `node K/bin/trace.mjs check`: `0 problems`. The framework checker's link checks are in that run.
- Group 6 commit: the next one after this entry.

## 6.8 The driver's v1 side (D15, "The v1 side"; Plan Review round 5)

- **Built** in `A/driver.mjs`: `node A/driver.mjs drive <run> --dest <V>` (and `owner-key <file>`). `drive` refuses unless V has the v1-environment marker, the budget is not spent, the pinned OpenSpec CLI answers 1.14.1 and no stale labelled session is open (D6). It takes the `before` snapshot, starts the first session in V's own workspace (`paseo run --workspace <V's> --cwd V --provider pi` on the pair) with the brief's open message, and records it as `run.planner` and `run.driverStarted` (only that session). It then polls: every session of V's Paseo project created after the start is followed and counted once in `R/budget.json` (a project session is one whose folder is the folder of a workspace of V's project, so v1's worktree sessions are found). When every open session has stayed idle for the settle time, it takes the newest reply that asks the owner something, picks the key by D15's table (`ownerKey`: rows accept, approve-meaning, single-change, approve-intent, first match; any other question gives `carry-on`; a reply that asks nothing gives no key), and sends the brief's message to that session with `paseo send --no-wait`, logging the key and the matching words in `messages.jsonl`. Limits: 240 minutes a run; 20 minutes a turn, 90 when another session ran during the turn.
- **What it writes** (as `verify.mjs` reads it): `run.driverStarted` (array of session ids), `run.stoppedBy` (`archived` when a new directory appears under `openspec/changes/archive/` on V's `main` and the sessions settle; `time-limit` for all three limits, with `run.limit` = `turn`, `review-turn` or `run` and `run.limitMs`; `budget` when the budget is spent at the next turn boundary; `stalled` when everything is idle and nothing asks) and `run.openAtEnd` (V's project's open sessions, written at the stop; `end` rewrites it the same way for a v1 run). `stalled` is not one of the verifier's three terminal values, so a stalled run gets `state: null` with its reason from `verify.mjs` (D22's "none applies").
- **Proof** (`node A/rehearse.mjs --only=v`, stub harness, no model; log `/tmp/c7a-rv.log`, not committed): `0 problems`, 18 cases. The key table: one known answer per row (accept, approve-meaning, single-change, approve-intent twice), `carry-on` for a question no row names, no key for two replies that ask nothing. A canned v1 flow (`STUB_V1_CASE=flow` in `rehearsal-turns.mjs`): the planner asks intent, one change or several, the planning meaning; v1's "kit" starts a plan-review session and an executor session later in worktree folders of V's project; the executor asks for the acceptance and archives on V's `main`. The driver sent `approve-intent`, `single-change`, `approve-meaning` to the planner and `accept` to the executor session (the later one), saw 3 sessions and counted each once, and ended `stoppedBy archived`. `carry` case: `carry-on` sent, then `stalled`. Limits with small values: turn bound (3 s) gave `time-limit`/`turn`; a turn that waits on another session (bound 9 s while the turn bound was 4.8 s) gave `review-turn`; run bound gave `run`; a budget of 2 reached by the second session gave `budget` with no answer sent. `run.json` fields match what `A/verify.mjs cmp-v1` reads: the rehearsal's `cmp-v1` run did not report `driverStarted`, `planner or openAtEnd` or the stop reason as missing. Regression: `--only=du` `0 problems`; `verify.mjs --self-test` and `measure.mjs --self-test` `0 problems`.
- **Limits, stated now** (first closed at the 7.5 dry run and 8.1): the key table's words and the reading of "a turn that ended with a question" (the tail of `paseo logs <id> --filter text` since the last send) are matched on the stub's canned replies and on D15's wording, not yet on real v1 replies; `stalled` and the three limits are recorded, not decided by the driver. K is unchanged; nothing under `K/` or the v1 bundle was edited.

## 6.9 The v1 K-3 locator (D17; Plan Review round 5)

- **Source lines** (v1 at this branch, `.openspec-kit/lib/session-handoff/`, the helpers the sweep's v1 is built from; recheck at 7.3 against the sweep commit):
  - `launch.mjs:26-39`: a session's title is `<Kind> #<n> [<marker>]` (`buildTitle`), or `<Kind> [<marker>]` when the session list cannot be read; `KINDS = Plan, Execute, Complete, Review, Work, Improvement, Roadmap`. `launch.mjs:28-31`: Change Initiate, Plan Review, Change Update and Change Review title a session `Plan`; Change Execute `Execute`.
  - `review.mjs:306-309`: an isolated reviewer is started with `kind: 'Review'` on provider `pi-reviewer`, so its title is `Review #<n> [<marker>]`. `harness-workspaces.md` (Bounded launch recovery) says the same, and that "titles are display text" for the kit's own role lookups (it reads labels), so the title is read here only as the run's after-the-fact record.
  - `review.mjs:61-64` (`reviewIdentity`): the packet the reviewer receives holds `Isolated Plan Review Stage 1 for change <change> at <branch>@<checkpoint>` or `Isolated Change Review Stage 1 for change <change> at …`. Plan and delivery reviewers have the same title, so this line tells them apart.
- **The locator** (`A/verify.mjs`, `V1_REVIEW_NAME`, `v1ReviewKind`; `--locators` prints it): a session other than the planner whose name in `after/sessions.json` matches `^Review( #\d+)? \[[0-9a-f]{8}\]$`, whose first user message names the change and says `Isolated Plan Review` (the plan review) or `Isolated Change Review` (the delivery review). The plan reviewer's calls name the change folder; the delivery reviewer's run `git diff/show/log` or name a changed file or the helper's `delivery.diff`. The v2 pattern is unchanged. A context-integrated review in the planner's own session is not independent and finds no such session, so K-3 fails.
- **Proof** (`node A/verify.mjs --self-test`: `0 problems`; 20 v1 K-3 cases among them): the name pattern matches `Review #1 [1b2c3d4e]`, `Review #12 [ffffffff]` and `Review [1b2c3d4e]`; it matches none of `Plan #1 […]`, `Execute #1 […]`, `Complete #1 […]`, `Work #1 […]`, `Plan Review #1 […]`, `plan review`, `Review #1` (no marker) or `Review #1 [xyz]`. The identity reader gives `plan` for the plan identity line, `delivery` for the change one, and nothing for another change's line or no line. A correct v1 run passes K-3; it fails when the plan review ran in a `Plan`-titled session, when both isolated reviews are plan reviews, when the executor session carries a review identity, and when the planner is the plan reviewer. v1 gives the names a pattern can read, so there is no return to the planner.
- **Limit:** a first reading of real v1 records happens at the 7.5 dry run and 8.1. If v1 at the sweep commit renamed the titles or the identity line, 7.3's recheck finds it before the freeze.

## 7.1 Blocked: K1 is not archived on `main` (D23, "The wait")

- **Blocker:** K1's change `change/carry-v1-changes` is not archived on `main`. Observed after `git fetch origin`: `origin/main` is `26f6c0f43`, `openspec/changes/archive/` has no `carry-v1-changes` entry on `origin/main` or the local `main`.
- **Corrections tried:** none; the plan makes this a wait, not a defect (task 7.1: "If K1 is not yet accepted, stop here and report to the planner as blocked").
- **Done before the stop:** all of groups 1 to 6 (29 of 41 tasks), including 6.8 and 6.9.
- **Blocked:** 7.1 (K1), and 7.2 to 9.3, which depend on it in order. No safe in-scope task remains.
- **Options:** (a) wait for K1's acceptance and archive, then resume at 7.1 with a fresh executor; (b) none inside this plan.
- **Recommendation:** (a).

## 7.1 K1 accepted and merged (D23, "The wait")

- **Supersedes** the "7.1 Blocked" entry above: K1 has since been accepted and archived on `main`.
- **K1's archive path on `main`:** `openspec/changes/archive/2026-11-26-carry-v1-changes/` (at `main` commit `2f48d44b5`).
- **Merge commit:** `3a956b81f` (`3a956b81fe903a2bf727ba7fb46001efaa64b6b0`), parents `2abfe4103` (this branch) and `2f48d44b5b7fca538af97d213ee112f031640484` (`main`). It is a merge commit, not a rebase. The one conflict was in the trace files; it was resolved by keeping both sides.
- **Checks on the merge** (run on the staged merge before the commit; the tree did not change when committing):
  - `node openspec-kit2/bin/check-all.mjs`: actions, complete, execute, framework, interface, records, server, session and trace all `ok`; `total 429.6 s on 4 cores, no failures`.
  - `node openspec-kit2/bin/trace.mjs check`: `124 elements ... 0 problems`.
  - `node openspec-kit2/bin/render.mjs --sizes`: every card and the reference sizes `ok` within budget.
- **Limit:** the sweep commit for 7.2 is `2f48d44b5`. If `main` moves again before the freeze, 7.1 is repeated (task 7.2).

## 7.2 The final sweep (D23, "The sweep")

- **Register:** [`v1-sweep.md`](v1-sweep.md), range `26f6c0f43..2f48d44b5` (the sweep commit is `2f48d44b5`).
- **Proof:** the register's commit list equals `git log --format=%h 26f6c0f43..2f48d44b5 -- '.agents/skills/osgk-*' .openspec-kit openspec/specs AGENTS.md` (diff of the two sorted lists is empty; one commit, `7a1ef967b`). Its disposition is "not carried", with the reason in the register: a generated-catalog regeneration of v1, no behaviour change; `grep -rl governance-actions openspec-kit2` finds nothing, so K has no counterpart.
- **Carry needed:** none; no follow-up to K1, and 7.1 is not repeated.
- **Limit:** valid while `main` stays at `2f48d44b5`; if it moves before the freeze, 7.1 and this sweep repeat.

## 7.3 V built and T rebuilt at the sweep commit (D13, D23)

- **Source and base:** `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`; import commit `f13a9fa74d4a0e4ae693824a05ed445781889390` on both sides. Sweep commit `2f48d44b5b7fca538af97d213ee112f031640484`; K under test is this branch's `openspec-kit2/` after the 7.1 merge.
- **T** (`~/Dev/paseo-remote-exec-v2`): `test-env.mjs build --replace` (K at this branch), then `A/v1-env.mjs overlay --kit .openspec-kit2`, `A/v1-env.mjs origin --bare ~/Dev/paseo-remote-exec-v2-origin.git`, `test-env.mjs record-fixture`. Commits: import `f13a9fa7`, v1 removed `3cb24525`, v2 installed `0fef2783`, overlay and fixture `26ae6c129143a2a99d4b8e3146f7a0eb07268c38`. `test-env.mjs check`: 18 lines, all `ok`. Paseo project `prj_0ceb69c011c14a1f`, workspace `wks_256857d40053d905` (kept from the earlier build).
- **V** (`~/Dev/paseo-remote-exec-v1b`): `A/v1-env.mjs build --sweep 2f48d44b5 --tag v2.5.9 --predecessor v2.5.8 --origin ~/Dev/paseo-remote-exec-v1b-origin.git` (the tag names are local, as in 6.3). Bundle `~/.cache/osgk-work/c7a-live/v1-bundle/osgk-release.tar.gz`, sha256 `50a1a3e2c811ba4bd0f4ceb62afb3fae1a26a61003469b9313d6bcccd3b6d7a9`, manifest sha256 `35fbe4406ba63013a3dbc5a9195a8bb1d5d44a9226f30ba0f952f31cb799a9f1`. Commits: import `f13a9fa7`, upgrade `181532bba7be905eaa1d6e801cf45653cd5374dc` (updater status `prepared`), overlay and fixture `f039853569d77ba318b4d571be0a8bd491b4a5e7`. `register`: Paseo project `prj_de7936c944017858`, workspace `wks_cedd7659694e6691`, created once.
- **Markers:** `.git/osgk-v1-env.json` (V) and `.git/osgk-test-env.json` (T) hold the source, base, fixture commit and origin; V's also holds the sweep commit and the bundle's sha256.
- **`git ls-remote origin`:** each side shows `main` (T `26ae6c12…`, V `f0398535…`, equal to its fixture commit); both work trees are clean.
- **Model roles:** T, `./osgk model-roles --profile planner|worker|executor|reviewer` and `--profile reviewer --key stage-1-plan-review|stage-1-change-review`, `--profile user-selected --key live-check`, each at `default`, `first-line` and `extraordinary`: every one gave `deepseek/deepseek-flash` / `low` (21 calls). V, v1's `loadProfiles` over the overlay: `usable true`, `launch-approval ask-on-escalation`, roles `planner`, `plan-reviewer`, `worker` and `live-check`, all three tiers each the same pair (12 of 12).
- **6.9 recheck against the sweep commit:** V's `launch.mjs` and `review.mjs` are byte-equal to this branch's; titles (`KINDS`, `KIND_BY_ENTRY`) and the `## Review identity` line are as 6.9 recorded, so the locator stands.
- **Limit:** the Paseo ids differ from `test-environment.md`'s examples because T's project and workspace were re-created earlier; the doc's ids are examples.

## 7.4 The briefs (D15)

- **Files:** `live-check/briefs/run-u.md` and `live-check/briefs/run-u-v1.md`.
- **Byte comparison with R2b's brief** (`diff openspec/changes/archive/2026-11-25-pass-offs-proven-live/live-check/briefs/run-u.md <file>`): `run-u.md` differs on one header line only, `fixture:`, now `26ae6c129143a2a99d4b8e3146f7a0eb07268c38` (T's fixture commit from 7.3) with K tip `3a956b81f` (the last commit that changed `openspec-kit2/`, the 7.1 merge). The run name was already `u`. `run-u-v1.md` differs from R2b's by that same header line and by one more line, the open message's sentence, which now reads "Please work it with me through this project's kit, under the name reserved-zero-ports." Every other message is byte for byte the same; `diff run-u.md run-u-v1.md` shows that one sentence alone.
- **Limit:** `run-u-v1.md` keeps the `fixture:` and `v2-command:` header lines as in `run-u.md`, because the design allows only the one sentence to differ. V's own fixture commit (`f0398535…`) is in its marker and will be in the frozen setup.
