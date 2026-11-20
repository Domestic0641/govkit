# Evidence: trial of outcome cards (item M2)

Short names as in `design.md`. `<C>` is `openspec/changes/trial-outcome-cards`.

## Summary for the owner

(Written in task 6.4.)

## Automated Evidence 1: the table holds at the base

Command: `node <C>/trial/tools/check.mjs openspec-kit2` at `5ba16e5f6`.

```
4 actions and 29 rules; 688 sentences; 162 rows
card · kept: 78; card · shortened: 27; code: 11; later: 70; removed · held: 1; removed · repeats: 33; rule · kept: 242; rule · on demand: 216; rule · shortened: 7; template: 3
removed because a capable model does it unprompted: 0
0 problems
```

## Automated Evidence 2: the originals are whole

Command: `node <C>/trial/tools/build.mjs . --originals > out; cmp out <C>/trial/originals/actions.md` at `5ba16e5f6`.
Result: identical (sha256 `d847d06b26904380f7650e52b1016cbe983bcca366b03524f92ce4361d47c227`). Repeated at the delivered tip in task 6.5.

## Sizes at the base (task 1.3)

Command: `node <C>/trial/tools/sizes.mjs openspec-kit2`. Result matches the "Base" column of design D4:

| Card | Bytes | Parts |
|---|---|---|
| idea.intent | 72510 | 2 |
| idea.research | 57744 | 2 |
| idea.propose-sequence | 35170 | 1 |
| change.propose | 41287 | 2 |
| total | 206711 | 7 (sum) |

## Automated Evidence 4: the guard refuses a pipe whose reader has exited

Task 2.1, before the fix. New case in `openspec-kit2/bin/check-actions.mjs` (group 4, after the `ways` loop): for a start, a `--part` call and a route, `(sleep 0.3; exec node action.mjs …) | head -0`. The sleep makes sure `head -0` has exited before the command looks at its output.
Command: `node openspec-kit2/bin/check-actions.mjs` on K at `5ba16e5f6` plus the new case. Result: `4 problems`, all in group 4 and all from the new case; every other group `ok`. Failing lines:

```
a start | head -0: no refusal for a reader that has exited: node:events:497 … Unhandled 'error' event … write EPIPE
a start | head -0: something changed
a --part call | head -0: no refusal for a reader that has exited: node:events:497 … write EPIPE
a route | head -0: no refusal for a reader that has exited: card-not-read (retry-safe): this route needs the whole card in the session, and 3 of its 3 parts are missing or cut.
```

Tasks 2.2 and 2.3, after the fix. `outputTarget` in `openspec-kit2/bin/lib/output-check.mjs`: when the output is a pipe, `/proc` lists processes and no reader is found, it writes one newline to the pipe; `EPIPE` returns a refusal whose `where` is "a reader that has already exited"; any other result goes on. Where `/proc` lists nothing it goes on with no probe. The header comment lists the probe.
Command: `node openspec-kit2/bin/check-actions.mjs`. Result: `0 problems`, groups 1 to 13 `ok`. The new case passes, and the existing cases (terminal, the caller's pipe, `| head`, `| sed | head`, `| tee`, a file, the null device, the reader not findable) are unchanged.

Task 2.4. Command: `grep -rn "reader" openspec-kit2/docs openspec-kit2/framework.md openspec-kit2/README.md`, then a search of the same files for `not found`, `unseen`, `no /proc`, `output-cut` and `output-check` near `pipe`, `reader` or `proc`. Result: none. No sentence says an unseen reader is always let through. The sentences that describe the guard (`README.md` "A cut call is refused"; `framework.md` on `osgk rule`) say only that output piped to another program or sent to a file is refused, which still holds. No document changed.

## Automated Evidence 5, first half: K's checkers pass on K

Task 2.5, at `9f0104b6f4295797cd18fd8aeb92b58fd9dae841` (K's group 2 commit). Commands: `node openspec-kit2/bin/check-<name>.mjs` for framework, actions, records, session, interface and server. Result: every checker exits 0 with no failure (`check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report `0 problems`; `check-framework` prints only `ok` lines, no `FAIL`).

## Scratch trial kit (task 3.1)

Command: `node <C>/trial/tools/build.mjs . ~/.cache/osgk-work/m2-live/scratch-kit` from the tip `9f0104b6f`. It built 4 actions, 12 rules, 5 template files and patch 00 into one clone commit `11eb8c94d`. K's six checkers ran there: `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` report `0 problems`. `check-framework` has one failure, the expected one: `render: the idea.intent card shows review.isolation, named by a template (1)`. No other failure.

## The trial's commands, built in the scratch kit (tasks 3.2 to 3.5; D5)

All edits are in `~/.cache/osgk-work/m2-live/scratch-kit/openspec-kit2/` and reach the repository only as `trial/patch/01-trial-commands.patch` (task 3.6).

- **3.2, empty Self-check refused.** `bin/lib/route.mjs`: `prepare` refuses `self-check-empty (retry-safe)` for each entry new in the commit whose template (read from the catalogue's `sections`) has a `## Self-check` heading and whose section has no line of text; `prepareChange` refuses the same for `openspec/changes/<name>/design.md` of `change.propose`'s `meaning written` (a missing file counts as empty). The message names the file and entry and says what the section holds. Nothing is committed, because both run before any write. Fixtures of the scratch kit's `check-actions` that write a record with `record.mjs write` (heading only) now also write the section's text (`fillSelfCheck` in `nodeRun`; `SELF_CHECK` in the three design fixtures). With that, `check-actions` reports `0 problems` on the scratch kit; before it, 20 problems, all `self-check-empty` refusals of existing fixtures.
- **3.3, withdraw and route elsewhere.** `bin/action.mjs`, in `route()` after the drafts are prepared: for `idea.intent` and `change.propose`, when the idea has committed records (`idea.md` or `ledger.md` at the `ideas` tip) and this commit adds no `idea-ledger/disposition` entry, `withdraw` is refused with `close-incomplete (retry-safe)`, printing the Statement of `routing.close-with-a-trace` from the kit's F, and commits nothing. `route elsewhere` is never refused: it goes on and its output gains one line (`no disposition was committed: … right only while the other target does not yet have the content (routing.close-with-a-trace, "Primary first, then close")`). With nothing committed, or the entry drafted, nothing changes. One existing case of the scratch kit's `check-actions` group 5 ("a route with no draft commits nothing") used `withdraw` on an idea with committed records, which is exactly the refused case; it now uses `left for now`, which still proves that a route with no draft commits nothing. The scratch kit's `check-actions` reports `0 problems`.
- **3.4, one check retargeted.** `bin/check-framework.mjs` line 230 now reads the card of `idea.research` ("render: the idea.research card shows review.isolation, named by a template"). `node bin/check-framework.mjs` on the scratch kit: exit 0, no `FAIL`.
- **3.4a, the always-on list replaced.** `bin/lib/render.mjs`: the line under `# Always-on rules` is now the one sentence of D5, item 4 ("The always-on rules and topics are in the session's instruction file, which was loaded when the session started. They apply to every step."). `bin/check-framework.mjs`: the two checks that read the list are now "the always-on section lists no item: no line of the list, and no static item's id" and "the always-on section is the heading and the one sentence, before the procedure". A third check needed a change that D5 does not name: "budget: a rule made 120,000 bytes longer puts idea.intent, the designed total and the full total over their limits" failed, because the smaller cards no longer reach the designed limit with 120,000 extra bytes; the added length is now 200,000 (title and constant; a comment says why). The check's purpose is unchanged. `node bin/check-framework.mjs`: exit 0, no `FAIL`.
  Check of 3.4a, run on the scratch kit's four rendered cards (default render, no `--given`): each has the heading `# Always-on rules`, the sentence, and no line starting `- **` before `# Procedure`; the "Open items" section (slot, Summary, pointer) is unchanged.

  | Card | sentence | item lines | Open items | bytes (a card alone) |
  |---|---|---|---|---|
  | idea.intent | yes | 0 | unchanged | 39,124 |
  | idea.research | yes | 0 | unchanged | 23,317 |
  | idea.propose-sequence | yes | 0 | unchanged | 38,863 |
  | change.propose | yes | 0 | unchanged | 47,765 |
- **3.5, the cases (Automated Evidence 6, first part).** Scratch kit `bin/check-actions.mjs`: new group 14 ("the trial: an empty Self-check is refused, withdraw without its disposition is refused and prints the rule, route elsewhere is never refused"), and a case in group 7 for the design. No model. `nodeRun` gains `fill` (default true) so a test can write a record with the section empty.
  - (a) Three records, each written with an empty `## Self-check` (an intent entry via `left for now`, a sequence entry via `sequence written`, a sequencing decision via `single change`): refused with `self-check-empty (retry-safe)` naming the file and the entry; no ref and no draft changed; the same route commits once the section has text. Group 7: the design of `meaning written` with an empty section, with no section and with no file is refused and neither branch moves; with text it commits.
  - (b) `withdraw` with committed records and no disposition entry (`idea.intent` and `change.propose`): `close-incomplete (retry-safe)`, the Statement of `routing.close-with-a-trace` printed, nothing committed; with the disposition entry drafted the same route commits it (`Osgk-Writes: idea-ledger/disposition`).
  - (c) `withdraw` with nothing committed: `nothing committed`, as at the base; with only an uncommitted draft it commits, as at the base.
  - (d) `route elsewhere` with committed records and no disposition entry: not refused; commits as at the base and its output has the line `no disposition was committed: …`. With nothing committed before, no line.
  - (e) `route elsewhere` with the disposition entry drafted: commits it, with no added line.
  - Result: scratch kit `node bin/check-actions.mjs` reports `0 problems`. Negative control: the same checker run against a copy of the scratch kit with `bin/lib/route.mjs` and `bin/action.mjs` put back at their base text reports `17 problems`, all in group 14 and in the design case of group 7 (so the cases do test the new behaviour).

Task 3.6. `git diff HEAD` of the scratch kit (clone commit `11eb8c94d`) written to `<C>/trial/patch/01-trial-commands.patch` (308 lines; files: `bin/action.mjs`, `bin/check-actions.mjs`, `bin/check-framework.mjs`, `bin/lib/render.mjs`, `bin/lib/route.mjs`, all under `openspec-kit2/`). It holds only the edits of 3.2 to 3.5. `00-nested-lists.patch` is unchanged (sha256 `54279ab6a0b456eef6e92d1fb5cadcb1a625136b0f5cf4e8b2cefb064cfc10ad`). The scratch kit's `check-records`, `check-session`, `check-interface`, `check-server` and `check-framework` also pass with these edits.

One change to the raw diff: six blank context lines were a single space, which the checkpoint whitespace check reports as trailing whitespace; they are written as empty lines (`sed 's/^ $//'`). Proof that the patch is the same: applied with `git apply` to two clones of the scratch kit at `11eb8c94d`, the raw diff and the committed patch give the same tree (`76b188052137e4b13426225e449812558039d63c`).
