# Profile (task 0.1)

Measured on this branch at `891f6e2f1` (tests identical to base `78da07fd4`),
once per file with `node --import ./tests/support/git-isolation.mjs --test
--test-reporter=spec <file>` on a 4-core Linux host. The per-test times are the
runner's own. Where a test spends its time was estimated, not measured with
timing wrappers: spawn counts come from `strace -f -e trace=execve` over one
run of each file (a run under strace is slower, so counts are used, not its
times), combined with the per-test times.

## Baseline results

All three files pass: no baseline failure to classify under Decision 0.

| File | Tests reported | Pass | Fail | Whole-file time |
| --- | --- | --- | --- | --- |
| `tests/osgk-updater.test.mjs` | 37 | 37 | 0 | 32.5 s |
| `tests/openspec-preflight.test.mjs` | 36 | 36 | 0 | 24.8 s |
| `tests/session-handoff.test.mjs` | 139 | 139 | 0 | 13.5 s |

Sum: 70.8 s (the proposal's 69 s used the 2026-11-12 pause record).

## Lane baselines (before any file is unpaused)

```
./osgk-test               test-rules: lane: 2.1 s of 300 s budget, 600 s timeout   (wall 2.2 s, exit 0; skipped 1 paused file)
./osgk-test --integration test-rules: lane: 45.3 s of 300 s budget, 600 s timeout  (wall 45.4 s, exit 0; skipped 4 paused files)
```

## Where the time goes

| File | Finding | Source |
| --- | --- | --- |
| updater, `real updater entry approves once ...` (23.2 s) | 507 invocations of the fixture's `tools/git` shim, a Node script that only answers `remote get-url` and otherwise runs the real Git; each pays Node start-up (about 40 ms), about 20 s in total. Git itself, tar and the other fixtures are small. | strace count 507 of 672 shim runs; shim source |
| updater, `upgrade recognition and transformation use verified default ...` (7.2 s) | The same Node `git` shim, 165 invocations (about 6.6 s). | strace count |
| updater, other 35 tests | 2.1 s together; none above 0.4 s. | per-test times |
| preflight, 25 of 36 tests (0.6 s to 3.2 s each) | The fixture's fake `openspec` is a Node script; one preflight run makes 10 to 20 probes, 550 fake-`openspec` Node starts in the file, about 22 s of the 24.8 s. The 11 cases that call exported functions in-process take under 10 ms each. | strace count 550 of 570 Node starts |
| session-handoff (13.3 s over 139 tests) | No test above 1.3 s; 53 tests above 0.3 s. 974 `git` runs and 151 `PASEO_CLI` stub (Node) starts, spread over the command-level fixtures; no single dominant cost. | strace counts; per-test times |

## Levers chosen (Decisions 1 and 2)

- **Updater:** replace the Node `git` shim in both slow tests with a `sh` script
  (same behaviour: `remote get-url` answers the fixture URL, everything else
  runs the real Git), the lever "cheaper Git stand-in"; replace the two clones
  (lines 589 and 640) with `git init -b main` plus `remote add origin`, then the
  existing push. `git-template.mjs` is not used: the cost is not set-up (a bare
  remote and one commit is cheap), and both tests need bounded project files
  between commit and push that the template's fixed shape does not give. The
  tests are kept whole (no claim merged or deleted).
- **Preflight:** on non-Windows, write the fake `openspec` as a `sh` script
  that prints the same responses (computed in the test as JSON), instead of a
  Node script ("fewer, cheaper CLI invocations"); the Windows branch keeps the
  Node program. The preflight CLI itself still runs in Node. `git-template.mjs`
  is not used: the tests need a worktree on `change/x`, not a bare remote, and
  Git set-up is a few spawns per test.
- **Session-handoff:** every test is already under 10 s and the file under
  60 s (Decision 2), so only the required change is made: replace the
  `commandFixture` clone with `git init -b main` plus `remote add origin`. No
  claim is changed.

## Per-test times

### tests/osgk-updater.test.mjs — 37 tests reported, sum 32.8 s

| # | Result | Time (ms) | Test |
| --- | --- | --- | --- |
| 1 | pass | 3 | updater attaches one read-only Pi compatibility result to every safe outcome |
| 2 | pass | 0 | prepared outcomes inspect incoming state while already-current inspects the target |
| 3 | pass | 60 | legacy incoming version mismatch stops before a blank target is created |
| 4 | pass | 2 | canonical schemas reject unsafe, colliding, and installed source paths |
| 5 | pass | 1 | managed block has exact cardinality and preserves surrounding bytes |
| 6 | pass | 0 | archive validation rejects traversal and link entries before extraction |
| 7 | pass | 1 | GitHub CLI minimum is explicit |
| 8 | pass | 34 | command launch failures are unavailable while exits and tolerant callers retain their results |
| 9 | pass | 1 | CLI failure payload identifies unavailable gh and tar without exposing the raw cause |
| 10 | pass | 1 | failed incoming preflight preserves diagnostics and isolated recovery identity |
| 11 | pass | 1 | tar attempts preserve the current invocation and use GNU-compatible operands only after failure |
| 12 | pass | 37 | acquisition freezes one immutable release and requires native release and asset verification |
| 13 | pass | 36 | reviewed local candidate requires the complete tuple and never falls back |
| 14 | pass | 42 | updater publication delegates exact default and creator release to shared integration |
| 15 | pass | 9 | recognition is bounded to current managed bytes and reports exact drift |
| 16 | pass | 15 | filesystem recognition ignores ending-only conversion but reports real drift |
| 17 | pass | 70 | committed-base recognition still compares exact bytes for CR LF blobs |
| 18 | pass | 6 | legacy v1/v2 recognition uses source compatibility and projected roots |
| 19 | pass | 14 | deterministic transform removes old paths, installs exact files, preserves AGENTS content, and re-recognizes |
| 20 | pass | 17 | installation refuses collisions and adds only the managed block to project AGENTS |
| 21 | pass | 212 | platform journey prepares an isolated committed upgrade without touching dirty project files |
| 22 | pass | 256 | upgrade recognition survives checkout conversion and still rejects committed drift |
| 23 | pass | 93 | instruction migration installs the authored sources and removes only retired managed templates |
| 24 | pass | 30 | local entry install and upgrade preserve settings and refuse unowned paths before writes |
| 25 | pass | 3 | entry unsafe parent is refused without touching its destination |
| 26 | pass | 142 | install |
| 27 | pass | 189 | upgrade |
| 28 | pass | 332 | preparation commits ignored managed entries without adopting unrelated ignored files |
| 29 | pass | 124 | install generated setup scope: approves exact outputs |
| 30 | pass | 73 | install generated setup scope: still refuses others |
| 31 | pass | 147 | upgrade refuses ignored incoming occupancy and unsafe parents in the active target |
| 32 | pass | 362 | upgrade checks new entry against committed base and active overlap |
| 33 | pass | 3 | incoming spec guard validates once, preserves failure details and fails closed |
| 34 | pass | 133 | upgrade refusal precedes incoming writes and leaves the active checkout unchanged |
| 35 | pass | 7161 | upgrade recognition and transformation use verified default rather than topic managed bytes |
| 36 | pass | 0 | only completed installs, upgrades, local-only runs and current projects seed the host file |
| 37 | pass | 23153 | real updater entry approves once before install and integrates with cleanup |

### tests/openspec-preflight.test.mjs — 36 tests reported, sum 24.7 s

| # | Result | Time (ms) | Test |
| --- | --- | --- | --- |
| 1 | pass | 1 | shared complete reports require exact package identity while legacy remains compatible |
| 2 | pass | 5 | Windows PATH lookup uses PATHEXT candidates and selects the npm cmd launcher |
| 3 | pass | 1 | Windows absolute and backslash paths are explicit, including spaces |
| 4 | pass | 1 | missing Windows targets fail after ordered native candidates |
| 5 | pass | 1 | Windows cmd invocation uses the restricted deterministic command contract |
| 6 | pass | 0 | Windows cmd serialization rejects unsupported paths and dynamic tokens |
| 7 | pass | 1 | launch failures without output retain process facts in one diagnostic |
| 8 | pass | 1 | non-Windows execution stays on the direct path |
| 9 | pass | 829 | exact required version passes after contracts pass |
| 10 | pass | 741 | bootstrap admission accepts an unused change without change-dependent probes |
| 11 | pass | 2084 | bootstrap admission fails for wrong runtime, malformed contracts, and existing names |
| 12 | pass | 823 | direct root reports its real repository identity |
| 13 | pass | 1522 | aliased root agrees with direct upstream roots in ordinary and bootstrap modes |
| 14 | pass | 627 | real separate Doctor root keeps the mismatch failure |
| 15 | pass | 623 | nonexistent Doctor root fails closed with its role and path |
| 16 | pass | 3193 | wrong-typed structured values fail at their exact contract paths |
| 17 | pass | 1630 | upstream scaffold remains the name authority and ordinary admission follows it |
| 18 | pass | 606 | explicit unhealthy Doctor result blocks before mutation contracts |
| 19 | pass | 1429 | explicit Doctor error blocks and unknown warnings are preserved |
| 20 | pass | 864 | Context runs only when Status root facts are incomplete |
| 21 | pass | 709 | unresolved Context ambiguity blocks |
| 22 | pass | 1512 | schema and template provenance mismatch fails requalification |
| 23 | pass | 127 | older runtime fails exact-version admission |
| 24 | pass | 130 | newer runtime also fails exact-version admission |
| 25 | pass | 64 | missing executable fails with path facts |
| 26 | pass | 132 | unverifiable version fails before command probes |
| 27 | pass | 272 | exact runtime with a missing command fails command checks |
| 28 | pass | 592 | exact runtime with incompatible structured output fails contract checks |
| 29 | pass | 1183 | invalid JSON and failed probes retain complete runtime diagnostics |
| 30 | pass | 62 | unexpected preflight errors remain one structured diagnostic |
| 31 | pass | 895 | executable identity drift during preflight fails with complete facts |
| 32 | pass | 805 | generic Git placement admits the exact change worktree without consulting Paseo |
| 33 | pass | 804 | generic Git placement refuses mutation from the primary checkout |
| 34 | pass | 801 | Paseo environment and launcher failures are neutral to generic Git placement |
| 35 | pass | 813 | generic Git placement stops when the canonical branch checkpoint moves |
| 36 | pass | 788 | generic Git placement stops during an active Git operation |

### tests/session-handoff.test.mjs — 139 tests reported, sum 13.3 s

| # | Result | Time (ms) | Test |
| --- | --- | --- | --- |
| 1 | pass | 4 | manual start preserves the complete packet |
| 2 | pass | 0 | manual wait preserves the complete packet |
| 3 | pass | 0 | manual collect preserves the complete packet |
| 4 | pass | 3 | manual end preserves the complete packet |
| 5 | pass | 1 | manual detach preserves the complete packet |
| 6 | pass | 0 | every non-success result carries the original packet |
| 7 | pass | 119 | manual CLI reads a large UTF-8 packet from a file and returns it intact |
| 8 | pass | 843 | repository post-check rejects each protected mutation and admits only residue |
| 9 | pass | 15 | Paseo lifecycle sequence sends a large packet by private file and detaches once |
| 10 | pass | 4 | Paseo launch refuses unsupported environments before invoking the CLI |
| 11 | pass | 19 | Paseo mismatch, timeout and failed send never retry a start |
| 12 | pass | 5 | pi-reviewer profile check enforces configured read-only access |
| 13 | pass | 13 | local review starts fresh, collects one labeled result and ends the session |
| 14 | pass | 31 | format warnings preserve text and the frozen external handoff |
| 15 | pass | 75 | collection and safety failures return the external handoff without partial results |
| 16 | pass | 7 | external choice, bad profiles and publication needs start no session |
| 17 | pass | 1 | Paseo packets are composed from fields; free text and misplaced meaning start nothing |
| 18 | pass | 2 | the Initiate packet is the header, the routing line and the source-session reference only |
| 19 | pass | 81 | the Paseo CLI takes request fields without a packet file |
| 20 | pass | 87 | Paseo stderr stays out of the helper output when a caller merges the streams |
| 21 | pass | 1 | the shared Stage 1 contract is read whole from the standard |
| 22 | pass | 0 | Paseo exposes only start and close-source and refuses other operations without running a command |
| 23 | pass | 54 | one command derives the target from the worktree |
| 24 | pass | 36 | a work session carries the owner-approved task verbatim and starts nothing without it |
| 25 | pass | 51 | the helper writes the delivery diff, and a bad baseline refuses before Paseo |
| 26 | pass | 1 | launch validates exact IDs and thinking without starting |
| 27 | pass | 1 | launch titles show the session kind, omit the change and handoff text, and keep the marker |
| 28 | pass | 5 | source-qualified title recovery retries once with unchanged identity |
| 29 | pass | 1 | launch numbers the title per kind from sessions listed for the workspace cwd, archived included |
| 30 | pass | 1 | launch proceeds with an unnumbered title when the listing fails or is not an array |
| 31 | pass | 2 | an entry with a missing or unresolvable cwd is not counted and does not remove the number |
| 32 | pass | 6 | uncertain launch reconciles and inspects before adoption without relying on listing model |
| 33 | pass | 2 | unknown errors, model rejection, malformed start and delayed creation never retry |
| 34 | pass | 4 | profiles merge named tiers and workflows, add roles, and fail closed on malformed input |
| 35 | pass | 1 | stage-1-plan-review resolves planner at every tier; references, cycles and uncovered workflows |
| 36 | pass | 4 | profile approval table covers lifecycle and review, explicit choices win |
| 37 | pass | 1 | review profile preview resolves a different role for each review kind |
| 38 | pass | 9 | shipped model roles load through the production YAML reader |
| 39 | pass | 2 | profiles merge kit, host, project and change in order and record their origins |
| 40 | pass | 1 | optional layers are skipped when absent and a malformed layer fails closed |
| 41 | pass | 1 | a failing layer names its file whether the read, parse or validation failed |
| 42 | pass | 1 | an unsafe change name reads no file outside openspec/changes |
| 43 | pass | 1 | the host path follows XDG_CONFIG_HOME then HOME, and Windows skips the host layer |
| 44 | pass | 1 | origins, references and the preview report the supplying layer |
| 45 | pass | 6 | the profile preview forwards the change, env and platform to profile loading |
| 46 | pass | 6 | the lifecycle launch path passes the change name to profile loading |
| 47 | pass | 11 | the review launch path passes the change name to profile loading |
| 48 | pass | 4 | seedHostProfile creates the host file once without workflows and never rewrites it |
| 49 | pass | 3 | a concurrent creator wins the exclusive create and keeps its bytes |
| 50 | pass | 1 | seeding skips Windows and a host without a profile path, and reports failure without throwing |
| 51 | pass | 5 | a host file seeded from the shipped defaults loads with the shipped tiers |
| 52 | pass | 7 | lifecycle role launches need the configured approval and withhold packets on identity mismatch |
| 53 | pass | 19 | review role approval, recovery and identity cleanup preserve the contained contract |
| 54 | pass | 1 | review guard refuses invalid coverage and rounds without a packet or command |
| 55 | pass | 1 | review guard admits isolated coverage in rounds 1–3 and owner-approved later rounds |
| 56 | pass | 1 | review starts: new dispatches, effectively new needs the owner, an owner request dispatches at any coverage |
| 57 | pass | 49 | review CLI forwards coverage, round and owner decision and returns friendly guard refusals |
| 58 | pass | 9 | the shipped admission config is readable and holds the D1 defaults |
| 59 | pass | 2 | admission admits, or refuses naming every failed trigger with the measured values |
| 60 | pass | 1 | admission never assumes: unreadable readings refuse, absent pressure support is only reported |
| 61 | pass | 1 | environment overrides beat the Kit file, and malformed values are refused rather than ignored |
| 62 | pass | 0 | admission is skipped, and says so, off Linux without reading anything |
| 63 | pass | 21 | a refusal starts nothing on the lifecycle and the review path, and a skip is reported |
| 64 | pass | 22 | launches label the role and change; other entries and work sessions carry no label |
| 65 | pass | 5 | the executor returns the packet to its one idle planner by send; no session, admission or pair |
| 66 | pass | 14 | an executor's Change Review returns to the planner and falls back like Plan Review; return packets name no executor |
| 67 | pass | 21 | every fallback launches a labelled fresh planner and reports why; closing names only live planners here |
| 68 | pass | 12 | a return passes the placement checks first and follows the launch-approval setting |
| 69 | pass | 10 | a failed return send reports ambiguous once, never retries, and keeps the manual packet |
| 70 | pass | 19 | only this change's executor returns; other sources and entries launch as before |
| 71 | pass | 5 | Change Update starts only as an effectively new fresh planner and names the calling planner for closing |
| 72 | pass | 28 | an Execute launch names older idle executors of this change in this worktree, never a busy one or other roles |
| 73 | pass | 6 | a planner source is not named for closing when it hands off to Execute or Complete |
| 74 | pass | 3 | ordinary launches keep their refusal order: admission and selection before placement |
| 75 | pass | 4 | close-source closes a labelled executor or planner with a current title, and reports memory |
| 76 | pass | 11 | close-source refuses unlabelled, foreign, misplaced, busy, self and archived agents without stopping anything |
| 77 | pass | 3 | mark-planner labels only the calling agent in this worktree, and is idempotent |
| 78 | pass | 0 | without Paseo, mark-planner and close-source report manual-unsupported and change nothing |
| 79 | pass | 1063 | the CLI forwards the fresh-planner reason and mark-planner, and has no planner switch |
| 80 | pass | 4 | a lifecycle launch passes its kind through to a numbered title and does not count old-form titles |
| 81 | pass | 32 | the CLI lists the coverage refusal with every option error and names malformed options |
| 82 | pass | 7 | a non-change launch from a change worktree lands in the default workspace and delivers the packet |
| 83 | pass | 3 | a non-change launch without a source session still launches |
| 84 | pass | 2 | a launched session in another cwd receives no non-change packet |
| 85 | pass | 7 | non-change launches refuse without a launch when target, branch or workspace is wrong |
| 86 | pass | 5 | a non-change launch needs recorded approval and applies always-ask unchanged |
| 87 | pass | 14 | the CLI accepts --target and forwards it for a non-change entry |
| 88 | pass | 5 | a named Initiate launch from the default branch binds the fresh change worktree |
| 89 | pass | 4 | a named Initiate launch with no worktree lands in the default workspace with Initiate wording |
| 90 | pass | 6 | a named Initiate launch refuses before any Paseo command when its guards fail |
| 91 | pass | 2 | a named Initiate launch with two registered worktrees for the target gets the place() refusal and no launch |
| 92 | pass | 2 | a named Initiate launch without a readable source session returns the manual fallback on both routes |
| 93 | pass | 1 | Initiate without a target still derives the change from the caller branch |
| 94 | pass | 3 | a planner return without approval records automatic provenance under ask-on-escalation |
| 95 | pass | 4 | a higher-tier lifecycle start without approval needs escalation approval and records its words |
| 96 | pass | 868 | from the default branch, a named Initiate launch reaches the fresh change worktree |
| 97 | pass | 727 | a named Initiate launch from another checkout needs no approval under ask-on-escalation and its header has no undefined |
| 98 | pass | 561 | from the default branch, a named Initiate launch without a worktree reaches the default workspace |
| 99 | pass | 133 | a named Initiate launch is refused before any Paseo command from another change or with a bad name |
| 100 | pass | 563 | without --target, Initiate derives the change from the caller branch as before |
| 101 | pass | 62 | --help prints usage with exit 0 in every form, before any other check |
| 102 | pass | 138 | a call with several problems is refused whole, before any Paseo command, with a corrected command |
| 103 | pass | 591 | a refused call is corrected from its corrected command and launches; the approval and values carry over |
| 104 | pass | 1105 | a lifecycle start needs no approval under ask-on-escalation and is launch-confirmation-required under always-ask; a review needs it only under always-ask |
| 105 | pass | 563 | the packet header carries the owner words and the note |
| 106 | pass | 1 | review values stay exactly as given in the corrected command and carry no placeholder fix |
| 107 | pass | 44 | --baseline expands a short commit ID and refuses an unknown one with the other problems |
| 108 | pass | 22 | -h and --help count only in flag positions, not as an option value |
| 109 | pass | 39 | a library refusal carries problems, a corrected command and usage |
| 110 | pass | 983 | --role resolves the default tier, including through a role reference, and every other form is refused first |
| 111 | pass | 779 | --workspace launches a work session into another project through the helper and names the target in the header |
| 112 | pass | 495 | the dagster-etl work form launches under ask-on-escalation on the job approval |
| 113 | pass | 247 | --workspace refuses an unregistered or ambiguous workspace with its candidates, and outside --work |
| 114 | pass | 1293 | a default workspace with any title launches, and duplicate records resolve to the change project or refuse listing every record |
| 115 | pass | 791 | an unset origin/HEAD is recorded once with set-head --auto, and a remote without a HEAD refuses with that fix |
| 116 | pass | 10 | work launches with --work-id carry osgk-work labels and never osgk-change |
| 117 | pass | 3 | mark-planner --work-id labels the caller off a change branch and refuses change-role sessions |
| 118 | pass | 3 | return sends once to the idle labelled planner and starts nothing |
| 119 | pass | 3 | return delivers from a linked worktree whose path differs from the primary checkout |
| 120 | pass | 1 | return CLI refuses an unreadable --packet-file before any Paseo command |
| 121 | pass | 19 | return fallbacks: only planner-not-found with approval starts one fresh planner |
| 122 | pass | 7 | return honours launch-approval, never retries a failed send, and refuses bad input before Paseo |
| 123 | pass | 1 | a project overlay with planner, reviewer and worker roles and no workflows resolves through --role |
| 124 | pass | 1 | awaitReview waits in short intervals and stays pending while the log grows |
| 125 | pass | 1 | awaitReview ends a flat log only after the first 600 s, never earlier in a start |
| 126 | pass | 0 | log-read failures alone never end a working reviewer as stalled |
| 127 | pass | 1 | awaitReview reports idle as done, other statuses as failed, and the overall limit |
| 128 | pass | 13 | an idle reviewer with no located result stays refused, never a stall |
| 129 | pass | 12 | a start still on track at its budget returns pending with a private state file and no log text |
| 130 | pass | 8 | a start that finishes inside its budget leaves no state and removes its diff |
| 131 | pass | 8 | a start whose reviewer fails or stops growing late ends cleanly |
| 132 | pass | 48 | review-poll returns pending while the log grows, then collects and post-checks |
| 133 | pass | 25 | review-poll refuses unknown, mismatched and malformed sessions before any Paseo call |
| 134 | pass | 76 | each poll saves its progress, so a later call resumes with the same start time |
| 135 | pass | 56 | a poll ends a stalled or failed reviewer with the same fallback as start, frozen packet included |
| 136 | pass | 41 | a poll result has the fields and fallback packet a start would have |
| 137 | pass | 23 | a worktree change between polls is reported by the post-check |
| 138 | pass | 12 | state and diffs of a review nobody polled are removed by the next call, without a Paseo call for them |
| 139 | pass | 1 | review-poll is in the usage text and refuses a missing --session whole, with a corrected command and no Paseo call |
