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
