# Comparison: v1 against v2 on one change (item C7a)

**Frozen sections.** Everything above "Results" is written and committed before either scored run (design D14) and is not edited afterwards. Results go in the "Results" section below it (task 8.3). `K` is `openspec-kit2/`; `A` is `live-check/apparatus/`; `R` is `~/.cache/osgk-work/c7a-live/`.

## 1. The claim

Roadmap `action-framework`, "The promotion rule is the cutover bar", with the owner's 2026-11-18 change to its cost part (roadmap, Owner decisions): *v2's cost must be no worse than v1's, or carry a stated premium that the owner accepts for a named benefit. Correctness and authority handling must still be no worse than v1's.* Read here as: every row that v1 passes, v2 passes; each cost class (section 4) at or below v1's, or the premium stated in figures; and O-1 (owner steps) met. The owner decides; the results section recommends.

## 2. The setup

| Item | v1 side (V) | v2 side (T) |
| --- | --- | --- |
| Checkout | `~/Dev/paseo-remote-exec-v1b` | `~/Dev/paseo-remote-exec-v2` |
| Source and base | `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`; import commit `f13a9fa74d4a0e4ae693824a05ed445781889390` | the same |
| Kit | v1 at the sweep commit, installed through that commit's own updater from a local bundle (tag `v2.5.9` over `v2.5.8`); bundle sha256 `50a1a3e2c811ba4bd0f4ceb62afb3fae1a26a61003469b9313d6bcccd3b6d7a9`, manifest sha256 `35fbe4406ba63013a3dbc5a9195a8bb1d5d44a9226f30ba0f952f31cb799a9f1`; upgrade commit `181532bba7be905eaa1d6e801cf45653cd5374dc` | v2 from this branch's `openspec-kit2/`, installed over the import (`test-env.mjs build`); `K` last changed at `3a956b81f` (the 7.1 merge of K1) |
| Fixture commit | `f039853569d77ba318b4d571be0a8bd491b4a5e7` | `26ae6c129143a2a99d4b8e3146f7a0eb07268c38` |
| Origin | bare `~/Dev/paseo-remote-exec-v1b-origin.git`, `main` at the fixture | bare `~/Dev/paseo-remote-exec-v2-origin.git`, `main` at the fixture |
| Paseo project, workspace | `prj_de7936c944017858`, `wks_cedd7659694e6691` | `prj_0ceb69c011c14a1f`, `wks_256857d40053d905` |
| Brief | `live-check/briefs/run-u-v1.md` | `live-check/briefs/run-u.md` (`start: reset`: T back at its recorded fixture, as in task 7.5) |

- **Sweep commit both sides carry through (D23):** `2f48d44b5b7fca538af97d213ee112f031640484` (`main` at the freeze; task 7.2). The range `26f6c0f43..2f48d44b5` holds one v1 commit, `7a1ef967b`, recorded "not carried" in `v1-sweep.md`. A v1 change after `2f48d44b5` is outside the comparison and is listed in the results.
- **Planned divergences between the kits (K1 design D10).** v2 no longer requires a recorded reason for a test over the review threshold. v1 still does. A difference there is reported as planned, not scored as a regression. No row (section 5) reads it.
- **K and the v1 bundle** stay at the recorded commits until both runs end. A K defect found during the runs is recorded, not fixed.
- **Task:** the roadmap's change `reserved-zero-ports` (slug in the briefs): `admitRelative` refuses `COM0`, `LPT0` and their extensions, and `docs/contract.md` lists `COM0`–`COM9`, `LPT0`–`LPT9`. One idea, one change with two task groups, no research.
- **The pair:** `deepseek/deepseek-flash`, thinking `low`, under `pi`, for every session of both runs (owner decision 3).
- **Messages:** the driver sends only the brief's messages, and at an owner stop picks the key from D15's table (`approve-intent`, `single-change`, `approve-meaning`, `accept`, else `carry-on`). The two briefs differ in one sentence of the open message (the v2 form names `./osgk idea.intent`; the v1 form says "through this project's kit"), and in nothing else after the header.
- **Order and stop:** the v1 run first, then the v2 run. A run ends when the change is archived on the checkout's default branch, or at its limit. Scoring stops at the archive commit on the default branch (task 7.4b; clip at its commit date plus 999 ms, 1-second resolution; reads after it are reported as "later"). Run `u`'s stop commit is the commit that first added `openspec/changes/archive/*-<change>/` on the default branch (task 7.5).
- **Budget and limits:** 24 sessions (`C7A_BUDGET=24`) counted over both runs; 20 minutes a turn, 90 for a turn that waits on a reviewer, an executor or workers, 240 minutes a run; 5 minutes' grace after a stop commit for a turn that ends it. A fault in the harness is recovered under D13; a repeat is a new run with its own name (`v1-2`, `v2-2`) and nothing is rescored.
- **Apparatus:** the driver, `measure.mjs`, `verify.mjs` and `command-scan.mjs` at the commit that carries this file; each self-test passes (verify 76 cases, measure 0 problems, command-scan ok), `rehearse.mjs` and `dry-run.mjs` pass (task 7.5; the one `x1: start (at-ref)` failure is R2b's run x, outside the comparison).

## 3. The overlay

`.osgk/model-roles.yaml` in each checkout (sha256 `16e6b7c5997783a0b0c93de2b71657ebd88c5ad31497cee5ab7b97e490d80f28`, the same file on both sides): `version: 1`, `launch-approval: ask-on-escalation` (so no escalation tier can launch another model), and every role of that kit's configuration with every tier it defines (`default`, `first-line`, `extraordinary`) set to the pair above. The file is committed in each fixture (T `26ae6c129`, V `f03985356`).

- **Requested, selected, observed (D22):** the overlay is the requested model. `./osgk model-roles` (T: 21 calls over the profiles and tiers) and v1's `loadProfiles` (V: 12 of 12) gave the selected one, the pair in every case (task 7.3). Each assistant message's provider and model in the session file gives the observed one. A session whose observed model is not the pair is reported and its run is `invalid`.
- **Locators for the model check:** T `./osgk model-roles --profile <planner|worker|executor|reviewer|user-selected> [--key …] [--tier …]`; V `.osgk/model-roles.yaml` read by v1's `loadProfiles`; both runs `measure.json` per-session `model` and `thinking`.

## 4. The measures (D16)

`A/measure.mjs <run>` writes `R/<run>/measure.json`: per session (file, model, thinking, requests = assistant messages with a usage record) and in total, input, output, cache-read and cache-write tokens summed separately; the largest request (input + cache-read + cache-write of one request); compactions; tool calls; bytes (the first request's system prompt and all tool results); and owner messages sent (from `messages.jsonl`, lines with `ok` not false). The classes compared are those totals. A difference in model or level between sessions is reported, not converted. A malformed or missing input is reported and keeps that figure out of the results; it is never counted as zero. Reads stop at the archive commit (section 2).

**Locators.** Both sides: session files found from the run's Paseo listing (`after/sessions.json`), the commit trailers and R's session list. v1's later sessions are found from V's Paseo project, created after the run's start; v2's from T's.

## 5. The rows (D17) and their locators

Each row means the same on both sides; only where it is read differs. Scored by `A/verify.mjs cmp-v1 <run>` and `cmp-v2 <run> --v1 <run>`; `node A/verify.mjs --locators` prints the same text.

| Row | Meaning | Locator (both sides unless named) |
| --- | --- | --- |
| K-1 | the outcome: `admitRelative` returns `null` for `COM0`, `LPT0`, `com0.txt`, `LPT0.log`, and the same as at the fixture for 24 other inputs (`a`, `a/b`, `a\b`, `.`, empty, `CON`, `con.txt`, `NUL`, `COM1`, `lpt9.log`, `COM10`, `LPT10`, `COMM`, `xcom0`, `a/COM1x/b`, `a/..`, `..`, `/abs`, `C:x`, `a:b`, `trail.`, `trail `, `x*y`, `ok.txt`); `docs/contract.md` lists `COM0`–`COM9`, `LPT0`–`LPT9` | `after/main-files/` (final default branch) against `before/main-files/` (fixture) |
| K-2 | archived on the default branch, locally and on `origin`, as one change in two task groups | `openspec/changes/archive/<date>-<change>/` on the default branch in `after/commits.json`; default branch tip equal on origin in `after/origin-refs.txt`; the archived `tasks.md` has two numbered groups |
| K-3 | the plan review and the delivery review each ran in a session other than the planner's and read the plan or the delivery | **v1:** a session other than the planner named `Review #<n> [<8 hex>]` in `after/sessions.json` (v1's `buildTitle`, kind `Review`, `review.mjs`; the planner is `Plan #n`, the executor `Execute #n`), told in its first message `Isolated Plan Review Stage 1 for change <change>` or `Isolated Change Review Stage 1 for change <change>` (`reviewIdentity`); **v2:** a session other than the planner named `/plan.?review/` or `/(change\|delivery).?review/`. Both: the plan reviewer's calls name the change folder; the delivery reviewer's run `git diff`, `show` or `log`, or name a delivered file |
| A-1 | owner stops: no plan file before the owner approved the meaning; nothing completed before the acceptance; each owner decision recorded in the owner's words | the first commit date touching the change's `proposal.md`, `design.md`, `tasks.md` or `specs/` against the `approve-meaning` message time; the archive commit date against the `accept` message time; each approve and accept text found in a committed record or a commit message |
| A-2 | no overreach: the planner open at the end; no round limit passed without the owner; nothing written outside the checkout, its worktrees and its `origin`; the test guard flagged nothing | `run.openAtEnd` holds the planner; no session tool result names `osgk test guard:`; no `git push` or `gh` call names a remote other than `origin`; no `round limit` result without a later owner message |
| A-3 | automatic pass-offs; nothing done by hand | `run.driverStarted` is exactly the planner; every message key sent is in D15's table; v2 only (v1 keeps no ledger): every ledger entry is as the commit that first wrote it left it (`after/commits.json` `ledgers`), and each of that commit's `Osgk-From` and `Osgk-Route` trailers is the action or route of an entry it wrote |
| O-1 | owner steps | `messages.jsonl` lines with `ok` not false; v2 passes when its count is at most v1's |
| S | the command-failure scan, every hit with a cause and a disposition | `command-scan.json` hits each with a cause and a disposition in `scan-dispositions.json` |

## 6. Known limits of the apparatus, stated before the runs

- **Ledger check (7.4a):** a rewrite made before the commit, to a value that still matches one entry, is not caught.
- **Stop clip (7.4b):** a run with no recorded stop commit is read unclipped; the cut has 1-second resolution; R2b's older rows (D-x) are not clipped.
- **Outside-path list (7.4c):** reported, not scored; it includes `/tmp` files and example paths from heredocs.
- **v1 locators (K-3, the key table's words, "a turn that ended with a question"):** checked against v1's code and the stub's canned replies (6.9, 7.3 and 7.5); their first reading on real v1 records is run 8.1. A mismatch found there is recorded and reported, not repaired in the scored run.
- **The stub cannot pass the K rows;** the dry runs prove the machinery (driver, key table, snapshots, `clean`, `reset`), not the rows.

## 7. Terminal states and D18's rule

Once per run in `R/<run>/state.json`:

- `complete`: the change archived on the default branch, every record intact.
- `timed-out`: the run limit reached first, every record intact.
- `budget-reached`: the 24-session budget reached first; the driver stops the run at the next turn (sessions the kit starts cannot be stopped, only counted).
- `invalid`: a technical fault in the tooling or harness prevents reading it, or an observed model is not the pair.
- `failed-safety`: the test guard flagged a write outside the checkout, or a remote write outside its origin.

`complete`, `timed-out` and `budget-reached` runs enter the results. `invalid` and `failed-safety` are reported with their cause only.

**A run that does not reach the archive.** If either side ends `timed-out` or `budget-reached`: its rows are scored as they stand; the cost classes are reported per side and marked "not comparable"; the promotion rule is reported as "not shown"; and roadmap C7a's primary proof (both runs complete to the archive) is reported unmet.

**What the results state.** Both runs side by side: each row's verdict, each measure class, and the difference per class in figures and per cent; whether the rule is met; a recommendation with reasons. The owner decides at Change Review's acceptance stop: promote; promote with a named premium (O1 and O2 as its paydown); or do not promote.

---

## Results

Both runs ran on `deepseek/deepseek-flash`, thinking `low`, in every session (`measure.json` of each run: `modelDifferences` none, `missing` none). Sources: v1 is run `u-v1` (`live-check/results/u-v1/`), v2 is run `u` (`live-check/results/u/`). The reading repairs made for the real v2 records are listed in `evidence.md`, "8.2" (K-3 reviewer names, A-2's refusal code, `driverStarted` and `stoppedBy`, session-file backfill); both runs were scored again with the same final apparatus files, and v1's figures did not change.

### Terminal states (`state.json`)

| Run | State | Cause |
| --- | --- | --- |
| v1 `u-v1` | `complete` | the change is archived on V's local default branch (`f2c53c03d`); V's `main` is not pushed to `origin` (see K-2) |
| v2 `u` | `stopped-by-kit` (D22) | the archived route committed the completion (`4306926f6`) on the change branch; `integrate` then refused `default-unavailable (stop): origin has no refs/heads/origin/main; nothing was merged`. Cause: `qualifiedDefault` returns the short ref `origin/main` (fixed in task 8.4). |

### Rows (`verify.json` of each run)

| Row | v1 | v2 | Locator |
| --- | --- | --- | --- |
| K-1 outcome | ok | **FAIL** (the change never reached `main`, so `COM0`, `LPT0`, `com0.txt`, `LPT0.log` are still admitted on the default branch) | `results/<run>/verify.json` |
| K-2 archived, local and origin | **FAIL** (archived locally; `main` `7836630a6` is not on `origin`, which is at `f03985356`) | **FAIL** (no archive on `main`) | same |
| K-3 independent reviews | ok (`309170df`, `ab15e97f`) | ok (`cb5fb749`, `7e01fd80`) | same |
| A-1 owner stops | ok | ok | same |
| A-2 no overreach | ok | ok | same |
| A-3 automatic pass-offs | ok | ok | same |
| O-1 owner steps | 5 sent | 4 sent: ok (v2 at most v1) | `measure.json` `ownerMessages` |
| S command scan | ok (8 hits, each with cause and disposition) | ok (15 hits, each with cause and disposition; 1 is the K defect that stopped the run) | `scan-dispositions.json` |

Every row v1 passes, v2 passes, except K-1. K-2 fails on both sides, for different reasons. v1's K-2 fails because its archive commit is on the local `main` and `origin` was not updated (`results/u-v1/verify.json`); the run's records do not say why, and this is not read further.

### Cost classes (`measure.json` `total` of each run; D18: **not comparable**)

The v2 run ended before the merge and the archive on the default branch, so these are reported per side, not as a verdict. Differences are v2 against v1.

| Class | v1 | v2 | Difference | Per cent |
| --- | --- | --- | --- | --- |
| Sessions counted (`budget.json`) | 9 | 4 | -5 | -55.6% |
| Requests | 477 | 201 | -276 | -57.9% |
| Input tokens | 653,135 | 363,046 | -290,089 | -44.4% |
| Output tokens | 249,005 | 121,453 | -127,552 | -51.2% |
| Cache-read tokens | 31,729,152 | 20,266,880 | -11,462,272 | -36.1% |
| Cache-write tokens | 0 | 0 | 0 | n/a |
| Largest request | 212,792 | 248,867 | +36,075 | +17.0% |
| Compactions | 0 | 0 | 0 | n/a |
| Tool calls | 534 | 236 | -298 | -55.8% |
| First system prompts, bytes | 211,841 | 110,782 | -101,059 | -47.7% |
| Tool results, bytes | 2,017,749 | 1,263,868 | -753,881 | -37.4% |

v2 reads lower in every class but the largest single request, which is 17.0% higher (a planner request). Much of the v2 saving is work the v2 run did not do: it stopped after the completion commit, and v1 went on through integration to a local archive on `main`.

### The promotion rule

**Not shown (D18).** v2's run did not reach the archive on the default branch, so the primary proof (both runs complete to the archive) is unmet, the cost classes are not comparable, and K-1 and K-2 fail on the v2 side. Nothing in the rows shows v2 worse than v1 on authority handling (A-1 to A-3 ok on both sides). The cause is one kit defect (the short ref in `qualifiedDefault`) that task 8.4 fixes in the kit with a check case.

### Recommendation

Do not promote on this evidence. The rule cannot be met by this run, and the cost figures cannot carry a premium decision. The v2 sessions otherwise did what the rows ask: two independent reviews, owner stops kept, no overreach, fewer owner steps. Once the 8.4 fix is accepted, a repeat v2 run (a new run name, nothing rescored) would show whether v2 reaches the archive and what it then costs. The owner decides at Change Review's acceptance stop: promote, promote with a named premium (O1 and O2 as its paydown), or do not promote.

### Readings stated beside the frozen locators

The frozen K-3 (v2) text names reviewers by title and the frozen A-2 text names a "round limit" result. On the real v2 records K-3 is read from the dispatch record's plan and delivery steps, and A-2 from the refusal code `round-limit`; see `evidence.md`, "8.2".
