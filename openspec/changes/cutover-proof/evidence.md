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
