# Evidence: card-delivery-design

Short names as in `design.md`. Labels "AE n" are those of the proposal's Evidence and Acceptance Plan.
Executor: Pi, `claude-bridge/claude-sonnet-5-5` at `medium` (the pair asked for; the build behind the alias is unknown).
Base: `f9c466b70`; reviewed plan tip `ffe13ecd7`. OpenSpec 1.14.1; kit preflight for this change passed (`placed-here`, clean).

## Group 1

### 1.0 Baseline `parts` outputs (AE 2, last clause)

- `live-check/apparatus/same-outputs.mjs` written: `make` and `check` forms; it renders with fixed slots the start, every part and the route's `card-not-read` refusal for the four actions, in a mode, with no session and no git.
- `git diff f9c466b70 HEAD -- openspec-kit2` is empty, so K was at the base when `make` ran.
- `node apparatus/same-outputs.mjs make --kit ../../../../openspec-kit2 --mode parts --out baseline-outputs/parts`: 21 files. `check` on the unchanged tree: `same: 21 files`. On a copy with one character of `idea.intent/part-1.txt` changed: `1 of 21 differ`, exit 1.
- Limit: the route output is the refusal for an empty record, not a committed route.

### 1.1 `bin/lib/delivery-mode.mjs`

- Added `modeFile(cwd)` and `deliveryMode(cwd)`. Spot check in a scratch repo: no file gives `parts`; `steps` gives `steps`; `nope` gives an error naming the file; the same from a subfolder; outside a repository gives `parts`. The tests of task 1.4 cover this in K.

### 1.2 The standing line (AE 4, in part)

- `PLAIN_LINE` in `bin/agents-block.mjs` holds the line of design D2 word for word; `block()` writes it on the line after `RUN_LINE`, so `agents-block write` and `check` both use it. The tests of task 1.4 cover AE 4.
- `node bin/render.mjs --sizes`: `static rule text | 47749 | 53000 | ok` (unchanged: the limit counts the rendered rule text, and the line is adapter text outside it).

### 1.3 `osgk rule` refusal (AE 3, in part)

- `bin/rule.mjs` runs `outputTarget()` first when it has arguments. A cut call prints only `outputCutLine(where, ['rule', ...args])` (naming `./osgk rule <ids>`) and exits 1.
- By hand: `| head`, `| wc`, `> file` and `> /dev/null` each print only the `output-cut` line (naming the target) and, for the file and null cases, exit 1; a plain call prints the rule and exits 0. The tests of task 1.4 cover AE 3 for `osgk rule`.

### 1.4 Tests for group 1 (AE 2 last clause, AE 3 `osgk rule`, AE 4, the mode setting)

- `bin/action.mjs` `start()` now reads `deliveryMode(cwd)` and passes `mode` to `renderCard`, which ignores it until task 2.1; a bad value refuses the start (`bad-delivery-mode (stop)`, naming the file).
- New group 13 in `bin/check-actions.mjs`:
  - the mode setting: absent, each of the four values, a subfolder, a linked worktree, no repository, not seen by `git status`, and four bad values each naming the file;
  - a bad setting refuses a start; starts in two fresh sessions (reference masked) with no setting file and with `parts` print byte for byte the same;
  - AE 4: the line equals design D2 word for word, follows `RUN_LINE` in the written block, `agents-block check` passes on the written file and fails with the line removed, and the static text is within 53,000 bytes;
  - AE 3 for `osgk rule`: `| head`, `| sed`, a file and the null device each print only the refusal (naming `./osgk rule <ids>`) and exit non-zero; run plainly it prints both rules in full; an unknown id still exits 2.
  - Group 12's harness-name scan now also covers `rule.mjs` and `delivery-mode.mjs`.
- `node bin/check-actions.mjs 13 12`: `0 problems`. `same-outputs.mjs check --mode parts` against `baseline-outputs/parts`: `same: 21 files`.
- Limit: `same-outputs.mjs` takes the mode as an argument and does not read the setting file. The setting's effect on a real start is shown by group 13's start comparison; AE 3's actions' cut cases are group 4's.

### 1.5 The checkers are clean (AE 1), group 1

From `openspec-kit2/`: `check-framework.mjs` prints only `ok` lines (plus the recorded-count continuation of the `adapters` line, as before this change); `check-records.mjs` and `check-server.mjs` print `0 problems`; `check-session.mjs` exits 0; `check-actions.mjs` prints `0 problems` (13 groups); `render.mjs --sizes` shows every item `ok`.

## Group 2

### 2.1 Mode `by-name` in `render.mjs`

- `renderCard` takes `options.mode`. Under `by-name` it prints "# Rules this card cites" in place of "# Rules in full": D4's sentence (`BY_NAME_SENTENCE`), then one line (`- **title** (`id`): Summary`) for each `pasted` rule (a rule that is not `linked` and not held). `linked` and held rules keep their own sections. Any other mode is as built.
- Rendered sizes (no slots): `idea.intent` 34,695 (as built 92,816), `idea.research` 37,357 (86,609), `idea.propose-sequence` 23,591 (79,785), `change.propose` 37,007 (107,978). With fixed slots and the run block each start is one part (35,881; 38,469; 24,746; 38,421 bytes). Observation: the design text expected 19 to 31 KB; `idea.research` and `change.propose` are within about 1.5 KB of the 38,800-byte room of one part, so a real start with large fact slots may need two parts. The `delivery:` line and the route's card check handle that as built.

### 2.2 Tests for `by-name` (AE 2)

- New group 14 in `bin/check-actions.mjs`, for the four actions: no `## Rule` heading and no Statement of a cited rule on the card; no "Rules in full" heading; D4's sentence printed once under "# Rules this card cites"; a line for each rule that the as-built card prints in full; the start is one part of at most 40,000 bytes; a route with nothing read is refused naming part 1 only, and passes after part 1 is a tool result; `osgk rule <id> <id>` prints both in full and `given` counts both as held, so a card rendered with them held lists them in the held section and not as cited.
- `node bin/check-actions.mjs 14`: `0 problems`. A mutation (drop the cited lines) makes it fail with 62 problems, so the test has power.

### 2.3 `K/README.md`

- "Actions" gets one bullet, marked as a comparison mode of change `card-delivery-design`: the setting file, `parts` and `by-name`, and the two things that hold in every mode. `--step` and `harness` are added when built (tasks 5.1, 6.4).

### Checkers, group 2 (AE 1)

Same results as group 1, with 14 groups in `check-actions.mjs`; `same-outputs.mjs check --mode parts`: `same: 21 files`.

## Group 3

### 3.1 The apparatus

- Copied from C3b: `driver.mjs`, `read-session.mjs`, `verify.mjs`, `show.mjs`, `stub-paseo.mjs`, `rehearsal-turns.mjs`. Changes to `driver.mjs`: settings `W3_*` for `C3B_*`; R is `~/.cache/osgk-work/w3-live/`; run names `p-<n>`, `n-<n>`, `s-<n>`, `h-<n>` (run A; the mode comes from the letter, and `W3_ARM` must agree with it) and `setup-<mode>` (§5a); the mode file `T/.git/osgk-delivery-mode` is written after each reset, before the check and the start, and kept in `before/delivery-mode.txt` and `agent.json`; the hidden grep adds `w3-live`; `setup` replaces `setup-ok`. `stub-paseo.mjs` reads `W3_*`. `read-session.mjs`, `verify.mjs`, `show.mjs` and `rehearsal-turns.mjs` are unchanged so far: they are adapted where a mode changes what they read (tasks 5.1 and 6.4 add `--step` outputs and `osgk.rules` messages; `counts.mjs` already counts both).
- `counts.mjs` (D8): first call plain; attempted cuts (every `./osgk` call whose output is piped or redirected, with its refusal and whether it fetched a card, rule or step); refusals by code; each card's calls, parts as reached before its route (whole on first delivery, after a refusal, or seen of k lines), bytes; `./osgk rule` and `--step` calls and bytes; `osgk.rules` messages; token sums from `usage`.
- First reading of C3b's records: a-3 first call not plain, 16 cuts of `./osgk` output (4 on cards, refused), refusals `output-cut` 4; a-4 not plain, 14 cuts (3 on cards, refused), `output-cut` 3; no `card-not-read`; every card whole before its route; calls per card 3, 3, 3, 2 in both, as C3b's follow-up file gives them. Known answers 1 to 3 are task 3.2.

### 3.2 Known answers 1 to 3 (AE 6)

Run on copies of C3b's `a-3` and `a-4` in `R/scratch/` (the C3b records themselves were only read).

1. `counts.mjs`: first call not plain in both; `output-cut` refusals 4 (a-3) and 3 (a-4), all four and three on cards; `card-not-read` 0; every part of every card whole before its route; calls per card 3, 3, 3, 2 in both. Passes. (C3b's follow-up file gives the same calls. `counts.mjs` also lists 12 and 11 cuts of other `./osgk` calls such as `record-header ... | tail`, which the file does not count.)
2. `verify.mjs`: rows A1 (three), A2 (two), A3, A4 and A5 pass on both copies, as `scores-2.md` has them.
3. A copy of a-3 with the result of `idea.intent --part 2` replaced: card 1 reports part 2 `absent` and the card not whole. A copy with ` | head -5` added to the call at number 2 (a call not already a cut): attempted cuts 16 to 17. Passes.

All three passed on the first run; no defect of the apparatus found.
