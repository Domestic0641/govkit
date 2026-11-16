# Profile (task 0.1)

Commit `a73ff9cef` (code identical to base `e44abcbbe`), host: Linux, 4 cores, Node 22.23. Each file run once alone with
`node --import ./tests/support/git-isolation.mjs --test --test-reporter=spec <file>`.
The worktree had no `node_modules`; it was made a symlink to the primary checkout's pinned install
(`@earendil-works/pi-coding-agent` 0.84.4, same version as `package.json`). That is an ignored,
untracked readiness step, not an install.

## Baselines before any change

- `./osgk-test`: pass, `lane: 14.8 s of 300 s budget, 600 s timeout`.
- `./osgk-test --integration`: pass, `lane: 52.5 s of 300 s budget, 600 s timeout` (both paused files excluded).

## Files alone

| File | Reported tests | Pass / fail | File time (wall clock) | Sum of reported test times |
| --- | --- | --- | --- | --- |
| `tests/agent-action-runtime.test.mjs` | 128 | 128 / 0 | 84.1 s | 98.6 s |
| `tests/pi-extension.test.mjs` | 23 | 23 / 0 | 18.1 s | 15.3 s |

The 2026-11-12 pause record gave 144 s and 19 s; the action-runtime file is faster on this host,
but still over the 60 s per-file limit. Largest single test: 4.9 s (under the 10 s limit).

## Where the action-runtime time goes

Measured with a temporary timing wrapper (never committed; copied file deleted) around
`tool.execute` in `harness().call`, and around each `test(`:

- 244 native Bash calls of `./osgk governance.confirm-frame` took 62.8 s (about 257 ms each) of the
  84-92 s file. Each call is a real Node process plus about 5 Git queries; a bare `node` start is
  about 30 ms and `osgk actions catalog` about 110 ms, so the cost is not start-up alone.
- 15 tests make 9-16 calls each (the confirmation-continuity, recovery, compaction and verifier
  groups) and take 2-4.9 s each; together they are about 45 s.
- The one-off top-level fixture (copy of `.openspec-kit`, `git init`, dependency links) is about 2 s.
- `strace -f -e trace=execve`: 1,470 Git spawns and 269 `osgk` runs across the file.
- A V8 compile cache (`NODE_COMPILE_CACHE`) saved about 10 % per spawn and was not adopted.

`pi-extension`: 23 tests, nine of them 1.2-2.0 s each (about 14 s) because each copies `.openspec-kit`
and runs native Bash calls; the other 14 total under 1.5 s. Time per test was read from the spec
reporter; the set-up share of `pi-extension` was estimated from that, not separately measured.

## Levers chosen (Decision 1)

- `agent-action-runtime`: the file needs a cut of 24 s to fit 60 s alone and about 50 s toward the
  summed target. Spawn count is the cost, and the call-heavy tests are sequences whose steps are
  each a claim (state carried between calls), so in-process replacement or a shared result would
  change what they prove. Chosen lever: **split by claim group** (Decision 3) into three files that
  share one fixture module, each far under 60 s, run in parallel by the runner. No claim is deleted
  by the split.
- `pi-extension`: already meets 10 s per test and 60 s per file; no cut is needed for the limits.
  Its two Governance-delivery tests are kept (see `claims.md`).

## Baseline failures

None: both files pass at `a73ff9cef`. No test was out of date and no kit defect was found.

## Per-test times, `tests/agent-action-runtime.test.mjs` (before the split)

| Seconds | Result | Test |
| --- | --- | --- |
| 0.05 | pass | missing native context names Pi trust coverage without changing the no-Pi message |
| 0.00 | pass | four-mode semantic union rejects scope, frame leaks and approval tokens |
| 0.20 | pass | minimal definitions and safe sources share one pure renderer |
| 0.76 | pass | ordinary native bash round trip records typed result and one-call continuation |
| 2.48 | pass | matching resume/reload can continue; new/fork/tree remain fresh |
| 1.15 | pass | missing or failed native history does not refuse a valid current determination |
| 0.73 | pass | lost native result, duplicate identity, source drift, malformed records and cross-worktree exclude reuse |
| 1.18 | pass | source-change reset is projected, reported once and cleared by a later determination |
| 0.71 | pass | historical null state retires the reset reason after another source change |
| 0.34 | pass | retired operations fail clearly and pure inspection has no session effects |
| 0.21 | pass | unbridged and malformed adapters use fresh current checks without invented Pi IDs |
| 0.93 | pass | current determination survives post-append ambiguity, and stale preparation is rejected |
| 0.84 | pass | compact limits and optional telemetry exclude private payload without network dependency |
| 0.03 | pass | existing shared serving can serve a disposable non-Governance action without another engine |
| 0.48 | pass | native disk failure and deferred persistence disclose ambiguity without invalidating current judgment |
| 0.11 | pass | public native bash cancellation terminates a disposable child without a model |
| 1.03 | pass | all three target kinds retain compatible entry checks and mismatches refuse |
| 0.62 | pass | native anchor ordering and declared single-execution concurrency refuse ambiguity |
| 0.02 | pass | one command descriptor drives reachable routes and pure projection |
| 0.09 | pass | routing and action assembly reuse facts; consequential recheck is explicit |
| 0.95 | pass | typed failures select no recovery action and adapter reports actual write outcomes |
| 0.04 | pass | declared rules are served as bodies or deduplicated references and anchors fail closed |
| 1.00 | pass | owner visible-fact edit preserves continuation route without command edits |
| 0.92 | pass | operate and read-only continuations have native SDK capture examples |
| 0.49 | pass | exposed structural schemas match current native records and reject malformed nested shapes |
| 0.49 | pass | reopened matching native session resumes through the existing history validator |
| 0.62 | pass | replacement continuity projection preserves verified history and rejects every broken binding |
| 0.50 | pass | replacement startup reuses verified persisted matching session |
| 0.26 | pass | selected target recheck binds marker bytes without catalog or title collection |
| 0.02 | pass | confirmation entry and literal procedure have one owner with no retired-anchor consumers |
| 0.17 | pass | local catalog omits unchecked-out refs and leaves their archive evidence unknown |
| 0.00 | pass | identifier display separates packet classes and distinguishes confirmed default from actual or unknown placement |
| 0.88 | pass | pre-model first-request context has truthful origin and fresh/direct/healthy behavior |
| 0.68 | pass | natural answers get ordinary qualification with no consumption records after failure or interruption |
| 0.53 | pass | repeated replies and quoted or errored questions are all ordinary inputs |
| 0.60 | pass | ordinary replies retain discontinuity and actual append uncertainty protections |
| 0.83 | pass | real Pi SDK delivers CGF before first stream request and removes only old injected context |
| 0.26 | pass | historical question-consumption entries are ignored and preserved without new writes |
| 1.19 | pass | answers and new restrictions get ordinary instructions without granting authority |
| 0.81 | pass | question formatting grants no bypass while source drift and lost delivery require fresh qualification |
| 0.98 | pass | private receipts fail closed on loss/duplicates/append uncertainty and reopen |
| 2.48 | pass | injected and manual confirmation have exact semantic parity at matched native baselines |
| 2.78 | pass | in-turn validation retires stale private preparation before the next request |
| 0.47 | pass | valid oversize determination retires preparation without claiming reusable history |
| 3.12 | pass | fresh manual recovery retires failure guidance without validating a determination |
| 0.05 | pass | selected target remains available on an unborn checked-out branch |
| 0.58 | pass | local catalog includes other worktree uncommitted markers, provenance, archives and incomplete roots |
| 0.00 | pass | compact target labels prefer actual local own branch and retain detached or unknown placement |
| 0.12 | pass | fetched origin default does not establish target presence in the available default checkout |
| 0.44 | pass | single frame selectors share canonical rules and native qualification stays independent |
| 0.48 | pass | delivered native batches preserve identical occurrences after valid retirement |
| 0.27 | pass | final responses create no repeat body and queued answers each get ordinary projection |
| 0.62 | pass | manual recovery requires exact outgoing result and retained source binding after retirement |
| 0.00 | pass | symbolic managed-entry source is refused  [subtest of: generated stable policy has one owner and refuses ambiguous or drifting managed entry] |
| 0.02 | pass | generated stable policy has one owner and refuses ambiguous or drifting managed entry |
| 0.14 | pass | a session without the loaded managed block blocks continuing context and fresh projection |
| 0.15 | pass | cancelled delivered batch is not replayed or certified as healthy |
| 0.36 | pass | continuation cannot silently lose its current validated state result |
| 0.99 | pass | current-state binding rejects modified, duplicated or errored outgoing results |
| 1.80 | pass | new validated mode, including uncertain recording, must remain visible rather than old state |
| 0.37 | pass | native compaction of the current state result continues without reminder or failure |
| 3.68 | pass | native compaction fails closed unless the single native record and every other check qualify |
| 0.34 | pass | uncertain recording after native compaction delivers its failure notice and no reminder |
| 0.43 | pass | owner message after native compaction continues the record-qualified state |
| 0.73 | pass | qualified manual recovery clears missing-state failure without reviving an old frame |
| 0.97 | pass | parser and target-source safety bytes bind identity and refuse stale instructions |
| 0.08 | pass | shell settings: persisted selection follows public trust/precedence and refreshes current context |
| 0.09 | pass | shell settings: absence discovers natively, explicit invalid path and applicable load errors refuse and recover |
| 0.65 | pass | shell settings: configured native calls preserve correlation, pinned runtime and failure/cancellation cleanup |
| 0.68 | pass | standalone  [subtest of: confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated] |
| 0.69 | pass | extra output  [subtest of: confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated] |
| 0.67 | pass | redirection  [subtest of: confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated] |
| 0.68 | pass | unchanged tee  [subtest of: confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated] |
| 0.69 | pass | indirect  [subtest of: confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated] |
| 3.41 | pass | confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated |
| 1.06 | pass | confirmation continuity: literal provenance survives hidden output and textual mention has no attempt |
| 1.10 | pass | multiple  [subtest of: confirmation continuity: multiple and incomplete attempts prevent obsolete state across reopen] |
| 0.84 | pass | interrupted  [subtest of: confirmation continuity: multiple and incomplete attempts prevent obsolete state across reopen] |
| 1.94 | pass | confirmation continuity: multiple and incomplete attempts prevent obsolete state across reopen |
| 0.69 | pass | direct exit 1  [subtest of: confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters] |
| 0.70 | pass | direct exit 7  [subtest of: confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters] |
| 0.78 | pass | governed printf 'no-match' \| grep '^absent$'  [subtest of: confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters] |
| 2.17 | pass | confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters |
| 0.00 | pass | nativeFailureOf: returned isError becomes an error, success and thrown failures are unchanged |
| 0.78 | pass | thrown (Pi 0.84.4), without an earlier frame  [subtest of: confirmation continuity: chained failing command is a native failure and adopts no state] |
| 1.00 | pass | thrown (Pi 0.84.4), with an earlier frame  [subtest of: confirmation continuity: chained failing command is a native failure and adopts no state] |
| 0.79 | pass | returned (Pi 1.x), without an earlier frame  [subtest of: confirmation continuity: chained failing command is a native failure and adopts no state] |
| 0.99 | pass | returned (Pi 1.x), with an earlier frame  [subtest of: confirmation continuity: chained failing command is a native failure and adopts no state] |
| 3.55 | pass | confirmation continuity: chained failing command is a native failure and adopts no state |
| 0.75 | pass | thrown (Pi 0.84.4)  [subtest of: confirmation continuity: oversize compact entry with a failing command is a native failure and adopts no state] |
| 0.73 | pass | returned (Pi 1.x)  [subtest of: confirmation continuity: oversize compact entry with a failing command is a native failure and adopts no state] |
| 1.49 | pass | confirmation continuity: oversize compact entry with a failing command is a native failure and adopts no state |
| 0.47 | pass | confirmation continuity: ordinary returned failure is unchanged and preserves the frame |
| 0.65 | pass | confirmation continuity: tee cannot turn qualified parser refusal into success |
| 0.68 | pass | confirmation continuity: unrecorded changed determination leaves surviving native uncertainty |
| 0.96 | pass | completed with unreadable overflow  [subtest of: confirmation continuity: overflow and discovery failures cannot revive an old frame] |
| 0.87 | pass | incomplete with unreadable overflow  [subtest of: confirmation continuity: overflow and discovery failures cannot revive an old frame] |
| 0.89 | pass | completed with unreadable attempt directory  [subtest of: confirmation continuity: overflow and discovery failures cannot revive an old frame] |
| 0.73 | pass | ordinary overflow output  [subtest of: confirmation continuity: overflow and discovery failures cannot revive an old frame] |
| 0.73 | pass | ordinary overflow error  [subtest of: confirmation continuity: overflow and discovery failures cannot revive an old frame] |
| 4.17 | pass | confirmation continuity: overflow and discovery failures cannot revive an old frame |
| 0.83 | pass | explicit fresh confirmation retires the candidate-source binding |
| 0.41 | pass | source-owned reminder renders unchanged fields and binds passive source integrity |
| 0.68 | pass | confirmation continuity: native ingress without admission refuses and stdout cannot certify invocation |
| 0.45 | pass | native verifier distinguishes loaded definition mismatch and preserves private transport cleanup |
| 0.25 | pass | private transport cleanup failure preserves the primary finite diagnostic |
| 0.47 | pass | private transport cleanup failure does not report an action as cleanly delivered |
| 0.00 | pass | diagnostics keep unknown presence distinct from absent and redact arbitrary causes |
| 3.15 | pass | inspection namespace help and parser refusals preserve otherwise qualified native history |
| 3.20 | pass | native interruption distinguishes seconds timeout and abort before and after a private attempt |
| 4.86 | pass | private verifier reports finite established causes without inventing completion or state |
| 0.15 | pass | selected evidence refuses a real checkout branch change between collection and validation |
| 0.20 | pass | target identity errors keep their code and bounded recovery guidance |
| 0.50 | pass | Establish and Continue deliver branch target evidence through fact presentation |
| 0.01 | pass | provenance content guidance appears once in template, effective root and Continue render |
| 0.00 | pass | roadmap placement defers to its isolated lane while change placement still requires its branch |
| 0.00 | pass | roadmap-isolated-workspace placement passes the strict confirmation result schema |
| 0.00 | pass | archived completion qualification admits only archive-only owning-branch changes |
| 0.56 | pass | native establish admits archived completion only on the owning branch |
| 0.00 | pass | archived completion entry admits recovery shape: archive divergence |
| 0.00 | pass | archived completion entry admits recovery shape: post-archive whitespace |
| 0.00 | pass | archived completion entry admits recovery shape: validation failure |
| 0.00 | pass | archived completion entry admits recovery shape: archive warning |
| 0.00 | pass | archived completion entry admits recovery shape: integration above C |
| 0.00 | pass | yaml and template readers give the same result for CR LF input |
| 0.01 | pass | route resolution gives the same result for a CR LF checkout |
| 0.16 | pass | Git-derived facts and targets give the same result when Git output ends lines with CR LF |
| 0.00 | pass | AE-5 archived own-branch admission covers exactly complete, execute and review |

## Per-test times, `tests/pi-extension.test.mjs`

| Seconds | Result | Test |
| --- | --- | --- |
| 0.04 | pass | extension registers native Bash but no isolated-review or web tool |
| 0.06 | pass | Pi appends progress guidance once for a compatible ordinary main-agent turn |
| 0.03 | pass | Pi progress guidance fails closed outside a compatible project |
| 0.15 | pass | bundled source separates source development from consumer integrity |
| 0.05 | pass | bundled preflight distinguishes preparation, missing/drifted source, host and source-development identity |
| 0.02 | pass | legacy inventory reports conditional filters, orphan acquisition, direct global paths and malformed scope without effects |
| 0.01 | pass | legacy inventory resolves project selectors from .pi and preserves global and absolute paths |
| 0.01 | pass | Pi bundled preflight keeps portable resolved-launcher version probing and no package-list operation |
| 0.40 | pass | documented bounded compatibility command executes without a resource load or global inventory |
| 0.01 | pass | bounded inventory reports configured-only trust and unverified clone presence without resource loading |
| 0.02 | pass | minimum Pi version admits stable later versions but never guesses invalid versions |
| 1.96 | pass | authorized source edits retain Governance context through continued work and both adoption paths |
| 1.76 | pass | served target refusals preserve qualified state and later valid establish survives |
| 1.56 | pass | Automated Evidence 1: diverged rules warn and continue, absent rules fail closed |
| 0.29 | pass | Automated Evidence 1: a session without the OSGK managed block fails closed |
| 1.33 | pass | Automated Evidence 2: history causes and one-step restoration |
| 0.00 | pass | every allowlisted and designed failure has an explicit recovery row |
| 1.64 | pass | Automated Evidence 3: follow-on failures name their origin until a recorded determination |
| 1.16 | pass | Automated Evidence 2: Bash tool errors keep their prefix and add class and fix |
| 1.91 | pass | Automated Evidence 2: re-establish rows restore delivery after one re-establishment |
| 0.62 | pass | Automated Evidence 2: a changed fact definition renders new-session in the headline and details |
| 1.98 | pass | Automated Evidence 2: re-establishment recovers with the fault still in place |
| 0.26 | pass | Automated Evidence 1: cut-off rules after the marker warn and continue |

## Correction round 1 (Change Review F1): the 15 call-heavy tests, one by one

Owner decision (a), 2026-11-16: assess each of the 15 call-heavy tests and, where earlier `confirm-frame`
calls only build state that the test does not claim, set that state up once (Decision 1: one shared fixture
or result across cases that differ only in input). Every claim is kept; no body assertion was removed.

Mechanism: `sharedPrelude(prelude)` in `tests/support/native-fixture.mjs`. The first case runs the prelude on
its own live adapter and copies the session file right after it; each later case reopens a copy of that
file with its own harness options (fault injection, `returnedFailure`) and a `startup` event. A case that
claims the establishing adapter's own in-memory state, or that differs in what it establishes, keeps its own
live prelude. Evidence that the reopened copy carries the prelude state: the `overflow`, `unrelated errors`
and `verifier` cases assert the prior `direct` state (or its absence after an unresolved attempt) on the
reopened copy and pass.

Times are the per-test seconds from running the nine affected files together with
`--test-concurrency=1` before and after, on the same host (single runs, so about +-0.3 s noise).

| # | Test (file) | Before s | After s | What changed, or why each kept call is a claim step |
| --- | --- | --- | --- | --- |
| 1 | matching resume/reload can continue; new/fork/tree remain fresh (`agent-action-runtime`) | 2.89 | 2.39 | Removed the first `establish(governed)`: the next call `establish(direct)` supersedes it and no assertion reads it. The 10 remaining calls are claim steps: each `continue` call after a `resume`, `reload`, `new`, `fork`, `session_tree` and `session_before_fork` event is the observation, and the two `establish(operate)` calls build the state those events act on. |
| 2 | injected and manual confirmation have exact semantic parity (`-bash`) | 2.60 | 2.63 | Unchanged. For each of five modes the `establish` builds the baseline state whose manual and injected renderings are compared, so it is the claim's input; the manual call and `beforeTurn` are its two sides. The `fresh` mode already makes no establish call. |
| 3 | in-turn validation retires stale private preparation (`-bash-turns`) | 2.93 | 2.43 | The `establish(governed)` and `session_start` run once (`sharedPrelude`); the three outcome cases reopen it. Per outcome the `beforeTurn`, the retrieval call and the `establish(operate)` stay: the private preparation is in-memory adapter state, and the operate call is the validated transition under test. |
| 4 | fresh manual recovery retires failure guidance (`-bash-turns`) | 3.05 | 2.50 | Same shared `establish(governed)`. Kept per outcome: the refused `establish` and the manual full call, which are the recovery steps. |
| 5 | native compaction fails closed unless the single native record and every other check qualify (`-compaction`) | 3.68 | 1.46 | Nine of ten variants alter the record or context after the same governed establish; they share one real establish. `one errored result` establishes with a lost result, so it keeps its own. Per variant the `beforeTurn` and native compaction stay (the retained delivery entry is part of what is altered). |
| 6 | new validated mode, including uncertain recording, must remain visible (`-compaction`) | 1.86 | 1.31 | Shared `establish(governed)`; the per-outcome `establish(operate)` under injected append failure is the claim. |
| 7 | admitted standalone and obscured canonical outcomes remain correlated (`-confirmation`) | 3.42 | 2.56 | The baseline `establish(direct)` is shared by the five command shapes. Per shape the command and the following `continue` call stay: they are the correlation claim. |
| 8 | multiple and incomplete attempts prevent obsolete state across reopen (`-failures`) | 2.02 | 1.80 | Shared baseline `establish(direct)`. The retained and reopened `continue` calls stay (the claim). |
| 9 | unrelated errors preserve exact state in retained and reopened adapters (`-failures`) | 2.16 | 1.94 | The two `direct` cases share one establish (its result is the comparison value). The `governed` case differs and keeps its own. Retained and reopened calls stay. |
| 10 | chained failing command is a native failure and adopts no state (`-failures`) | 3.64 | 3.48 | The two "with an earlier frame" cases share the baseline. The four failing `establish`es and the eight retained or reopened `continue` calls, one `beforeTurn` each, are all the claim; little is prelude. |
| 11 | oversize compact entry with a failing command (`-overflow`) | 1.60 | 1.38 | The thrown and returned cases share the baseline; the failing oversize `establish` and the `continue` call stay. |
| 12 | overflow and discovery failures cannot revive an old frame (`-overflow`) | 4.13 | 3.18 | Five cases share the baseline `establish(direct)`. Per case the command, and the retained and reopened `continue` calls that prove no old frame is revived, stay. |
| 13 | inspection namespace help and parser refusals preserve otherwise qualified native history (`-bash-interruption`) | 3.19 | 3.15 | Unchanged: one prelude already; each of the 8 refused or help commands is followed by a `continue` call that proves history is preserved after that command. Each is a claim step. |
| 14 | native interruption distinguishes seconds timeout and abort (`-bash-interruption`) | 3.19 | 2.46 | Four cases share the baseline. The rest is waiting: the two attempted-timeout cases need a 2 s timeout to let the private attempt start first, so the time is the apparatus of the claim. |
| 15 | private verifier reports finite established causes (`-bash-settings`) | 4.89 | 3.17 | Eight cases share the baseline `establish(direct)`. Per case the crafted verifier command (a Node process that loads the kit library) and the `continue` call that proves no state is invented stay. |

Sum of the 15: 45.2 s before, 35.8 s after (about 9 s saved). Remaining cost is real `./osgk` runs that each
carry a claim, plus start-up (next paragraph).

Limitation of the shared prelude: in every shared case after the first, the "retained" adapter was rebuilt from
the session file at a `startup` event, not kept alive from the establish. The first case in each group keeps the
live path, and the resume path is itself a claim of tests 1 and `-history`. No case that claims the establishing
adapter's in-memory state was shared (tests 2, 3 and 4 keep `beforeTurn` live).

Start-up, not the 15 tests, is now the larger share of summed file time: each of the 12 `native-fixture` files
takes about 2.1 s before its first test (the Pi SDK import is about 1.2 s alone; copying the kit and `git init`
are about 0.1 s), against a bare test file at 0.13 s. A file must stay a separate process (the per-file wall limit
rules out merging files again), so this cost cannot be shared inside this change.

## Correction round 1 (Change Review F2): `pi-extension` header and fixture

The four `pi-extension` files repeated a 65-line header (temporary-root cleanup, Pi dependency search, jiti
loader, extension import, harness) and `recoveryFixture`/`DIVERGED`/`unavailable` appeared twice. They now come
from `tests/support/pi-extension-fixture.mjs`. The Pi SDK and the extension load on first use, so the files
that never use them no longer import them. Alone: `pi-extension` 2.4 s, `-delivery` 5.3 s, `-recovery` 6.4 s,
`-restoration` 8.0 s, all pass, same tests and bodies.
