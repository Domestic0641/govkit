# W4c: the new kit's tests (Part 1) and the carried-over material (Part 2)

Scope: `/home/ubuntu/Dev/osgk-minimal`. Nothing was run, committed or changed. No test was executed by this worker. Timings are the existing per-file records in `/tmp/final-review/out/test-times.txt` and `test-times/*.log` (all 14 files present, all exit 0, all tests pass in those logs). Facts are marked "observed" (I read it or ran a grep/ls/script) or "inferred" (reasoned from code, not run). Scripts are in `/tmp/final-review/scripts/w4c_*.py`.

---

## Part 1: tests/govkit

### 1.1 Per test file

Lines from `wc -l`; wall time is the file's `wall=` in `test-times.txt`; "sum" is the sum of node's per-test `duration_ms` in the log.

| file | lines | tests | wall (s) | sum of test durations (s) |
|---|---:|---:|---:|---:|
| action.test.mjs | 427 | 22 | 16.12 | 15.6 |
| check-route.test.mjs | 83 | 3 | 3.13 | 2.9 |
| complete.test.mjs | 465 | 25 | 72.55 | 72.3 |
| follow-up.test.mjs | 294 | 20 | 15.67 | 15.4 |
| framework.test.mjs | 49 | 5 | 0.28 | 0.1 |
| git-store.test.mjs | 128 | 10 | 1.05 | 0.9 |
| hand.test.mjs | 488 | 24 | 33.28 | 33.1 |
| integrate.test.mjs | 232 | 17 | 4.50 | 4.1 |
| launch.test.mjs | 173 | 14 | 2.00 | 1.9 |
| open.test.mjs | 331 | 14 | 19.18 | 19.0 |
| plan.test.mjs | 448 | 85 | 0.23 | 0.1 |
| records.test.mjs | 139 | 11 | 0.37 | 0.1 |
| render.test.mjs | 59 | 7 | 0.16 | 0.0 |
| usage.test.mjs | 162 | 7 | 2.92 | 2.7 |
| **14 test files** | 3478 | **264** | **171.5 (sum of file walls, run one after another)** | |
| fixtures.mjs (helper) | 168 | - | - | - |
| flow.mjs (helper) | 84 | - | - | - |

Observed: the 264 is the sum of `# tests` in the logs. plan.test.mjs's 85 = 28 literal `test(` calls + 7 (applyRequirements loop, plan.test.mjs:216-223) + 20 (ITEM_CASES, :284-305) + 30 (PLAN_CASES, :383-414); the loops generate the count (observed from the source; matches the log).

### 1.2 The three slowest tests per file (from the logs; names shortened)

| file | 1st | 2nd | 3rd |
|---|---|---|---|
| action | 1.73 s "next: with no name the project view…" | 1.29 s "govkit.mjs: the usage names the new commands…" (CLI spawns) | 1.11 s "draft refuses: not started, a bad kind…" |
| check-route | 1.43 s "plan written and a review route pass --check…" | 0.94 s "start: the hint for the owner route at each stage…" | 0.55 s "intent approved --check: refuses as the route would…" |
| complete | 8.94 s "merge-conflict, check-failed and change-failed refuse…" | 6.43 s "in a clone whose local and remote default diverged…" | 5.03 s "a change that edits the publication policy…" |
| follow-up | 2.44 s "after set open with an owner, accepted goes through…" | 2.25 s "the finishing call (the merge already made)…" | 1.83 s "accepted refuses while a follow-up this change raised is offered…" |
| framework | 0.02 s "the kit loads whole and passes the schema checks" | 0.01 s "a card that cites a rule the kit does not have…" | 0.01 s "a step that produces an entry no record has…" |
| git-store | 0.21 s "a tip that moves is rebuilt on another path…" | 0.12 s "commits land on a branch with no checkout…" | 0.11 s "content null deletes a path…" |
| hand | 2.34 s "wait: returned and taken for research and tasks…" | 2.23 s "B packet plan-review and delivery-review…" | 2.03 s "B refusals: not-started, wrong-unit…" |
| integrate | 0.89 s "cleanup: only this plan's drafts and the hand folder…" | 0.41 s "publish: a rejected push is reported in failed" | 0.39 s "buildMerge: the project check fails, passes, or is skipped" |
| launch | 0.46 s "the command-line form starts pi detached and reads its log" | 0.23 s "workerState reads paseo inspect" | 0.23 s "ensureWorkspace creates the project and the workspace when missing" |
| open | 1.71 s "the other actions: their inputs name the plan's items…" | 1.71 s "plan written: the plan keeps the items it was opened for…" | 1.69 s "the command writes meaning-unchanged: yes after a Tasks edit…" |
| plan | 0.00 s each: the timer rounds all 85 tests to 0.00 s (the top three in the log are `applyRequirements: a removed number is never reused`, `parsePlan on a sound example`, `PLACEHOLDER matches…`) | | |
| records | 0.04 s "an unknown kind, a wrong heading order…" | 0.03 s "validateEntry reports empty template keys…" | 0.03 s "a new entry reports what is unfilled…" |
| render | 0.01 s "every action renders and starts with the inputs slot" | 0.00 s "a rule the session already holds…" | 0.00 s "the planning card holds its steps…" |
| usage | 1.48 s "a taken hand adds Govkit-Worker-Usage to the route" | 1.16 s "start then route writes Govkit-Usage…" | 0.06 s "usageOfTarget: two refs sharing a commit…" |

### 1.3 What makes them slow (observed in the code; counts are from reading, not measured per test)

- **Scratch repository cost.** `inRepo` (fixtures.mjs:14-21) runs five git processes before the test body: `init`, two `config`, `add`, `commit`; then `rm -rf`. `seed()` (fixtures.mjs, `seed`) adds `mkdir`, `mv`, `git add`, `git commit`, `git rev-parse`, and a records commit. The store then commits through `git-store.mjs` (`commitFiles`, `commitRecords`); I did not count the git processes inside a route, because `git-store.mjs` caches ref reads (`cachedRefRead`), so the count depends on the path taken.
- **complete.test.mjs is the chain-heavy file.** `reviewed()` (complete.test.mjs:28-34) and `toCompletion()` (flow.mjs) drive about nine action calls, each doing git work: `start` / `open` (creates a worktree and branch) / `route` for planning, then `start`/`route` for plan-review, execute and delivery-review (flow.mjs:19-45). `readyCompletion` and `accept` add two more. The slowest test (8.94 s, complete.test.mjs:116-158) contains **four** `inRepo` blocks (lines 117, 125, 133, 144), each with a full chain. The clone test (6.43 s, :396) builds an origin clone and two chains. The publication-policy test (5.03 s, :427) loops over two `inRepo` blocks.
- **Merges build a scratch worktree** (`kit-merge-*`) and run the project check; `integrate.test.mjs:201` counts leftover `kit-merge-*` worktrees after each build (observed).
- **Spawned processes.** `action.test.mjs` makes 9 `kit(...)` calls (node) and one `bash -c "node … | head"` (lines 302-316). `hand.test.mjs` makes 7 `run(...)` node spawns (lines 346-354). Every paseo call in the fakes is a separate node process (the fake is a node script: hand.test.mjs:22-47, launch.test.mjs:14-34, usage.test.mjs:331-352). `hand.test.mjs` calls `fake()` 29 times by a text count (includes the definition), and each `fake()` creates a new temp folder and script.
- **Waiting.** launch.test.mjs:157 sleeps 400 ms inside the real-`pi`-shaped fake, and :165-166 polls every 50 ms until it is idle. Hand tests use `pollMs: 5` (hand.test.mjs:51), so they do not wait.

### 1.4 The plan's proofs (plans/stale-item-in-lists/plan.md) and their timed cost

| plan task | proof command (plan.md) | cost from the timings |
|---|---|---|
| 1 "Write the three tests, and see them fail" (lines 119-120) | `node --test tests/govkit/action.test.mjs tests/govkit/complete.test.mjs` | 16.12 + 72.55 = **88.7 s** |
| 2 "Show a stale item as stale" (lines 135-137) | `node --test …action… …complete… …open… …hand…` | 16.12 + 72.55 + 19.18 + 33.28 = **141.1 s** |
| 3 "Correct the one assertion…" (lines 152-154) | the same four files as task 2 | **141.1 s** |

- The plan's budget is "8 US dollars of model cost" (plan.md:47). It has no time target (plan.md:66 says "no testing guide or time target yet").
- ledger.md records no wall times. It records counts: "44 passed, 3 failed" before the change (ledger.md:155; 22 + 25 = 47 tests), "84 passed, 1 failed" (ledger.md:184), and "85 tests, 85 pass, 0 fail" (ledger.md:322). 22 + 25 + 14 + 24 = 85, which matches the timing logs for the four files.

### 1.5 Tests that cover the same behaviour twice (both named; observed)

1. **Re-draft a stale item and approve/open it.** action.test.mjs:367 "a stale item drafted again and left as it is is collected by intent approved…" and open.test.mjs:131 "open checks the item drafts as a route would… a draft made stale-free is opened". Both draft `old` after R1 has moved and then pass it on.
2. **An added requirement whose name is taken makes an item stale.** action.test.mjs:253 "items: a stale item reads stale… for each cause" (`twin`, line 261), complete.test.mjs:113 "two items touching two capabilities…" (its last assertion, `gamma`), complete.test.mjs:133-141 "Main gained a requirement of the name alpha adds" (`alpha`), and open.test.mjs:287 "open and plan written refuse items…" (its `c` case, line 311). The same cause, four tests.
3. **The cut completion finished from the primary checkout.** complete.test.mjs:230 "a call cut after the default branch moved is finished by a second call…", complete.test.mjs:320 "a cut call in a clone… is finished from the primary checkout", complete.test.mjs:427 "a change that edits the publication policy…" (the `cut = true` branch), and follow-up.test.mjs:288 "the finishing call (the merge already made) does not ask for the offered follow-ups again". Also complete.test.mjs:48-78 (lines 73-77, "by an earlier call") and :202-211 (line 210).
4. **An edited taken review is refused on the passed route.** hand.test.mjs:280 "D independent review…" (lines 290-291) and hand.test.mjs:378 "fix 2: a taken review is committed as written…" (lines 384-385). fix 2 also covers the blocked route.
5. **A draft claiming an independent review is refused as not-independent.** hand.test.mjs:297 "D a plan that says no…" (line 301) and hand.test.mjs:391 "fix 3…" (lines 395, 399-400). Fix 3 extends to the blocked route.
6. **Follow-up moves that are not allowed.** follow-up.test.mjs:150 "set: offered to dropped…dropped stays dropped" (line 154, dropped → open) and follow-up.test.mjs:157 "set refuses each move that is not allowed…" (lines 159, 162, 164). Overlapping refusals, not identical.
7. **The `changed` refusal when an item moves between check and commit.** action.test.mjs:187 (line 211, a record moved before the take), action.test.mjs:321 (lines 331-342, `afterCheck` hook), action.test.mjs:357 "item drop: an item changed by another session…", and git-store.test.mjs:112 (the tip moves after the first check). Same refusal text from four layers.
8. **usageLine round trip.** usage.test.mjs:290 (lines 291-295) and usage.test.mjs:421 (its first assertion is the same round trip).
9. **Completion finishing.** complete.test.mjs:48 (lines 72-77) and complete.test.mjs:202 (line 210) both check "already finished" on a second call.

Duplicated helper code (not duplicated tests; observed): the fake paseo script is copied three times (launch.test.mjs:14-26, usage.test.mjs:331-342, hand.test.mjs:22-35). `fillText` is written twice (usage.test.mjs:361-374, hand.test.mjs:54-68) beside `fill` in fixtures.mjs. Repository helpers are repeated: fixtures.mjs:14 `inRepo`, follow-up.test.mjs:30 `inRepo`, git-store.test.mjs:14 `scratch`, integrate.test.mjs:190 `setup`, usage.test.mjs:354 `newRepo`. `ctx` is written four times (fixtures.mjs, follow-up.test.mjs:23, usage.test.mjs:360, hand.test.mjs:51 via `baseCtx`).

### 1.6 Tests that assert only "does not throw", "throws", or on wording

**Only "does not throw" or "throws something" (no outcome checked):**
- plan.test.mjs:176 (`for … assert.doesNotThrow(() => parseRequirements(x))`), :327-328 (`checkItem(null, {})` and `checkItem(parseItem(null))` do not throw), :371 (`parsePlan(null)` does not throw). These are never-throws checks inside tests that also assert values (:177-178, :370, etc.), so they are partial.
- records.test.mjs:264, 265, 266: `assert.throws(() => appendEntry(...))` with no matcher; the whole test "appendEntry accepts exactly one entry with no title" (records.test.mjs:262-267) checks only that three inputs throw. **Closest to "only throws".**
- records.test.mjs:113-114 `assert.throws(() => itemFile('Bad Name'))` and `planFile('../x')`, no matcher, inside the paths test.
- git-store.test.mjs:126 `assert.throws(() => commitRecords(…'not an entry'…))` with no matcher; the next line checks the tip (:127).
- launch.test.mjs:172 `assert.throws(() => startWorker({kind:'cli', cli: join(dir,'nope')}, …))` with no matcher (the last line of the command-line test).

**Wording only (message or output text; no state checked):**
- plan.test.mjs:306-310 (ITEM_CASES, 20 tests) and :415-420 (PLAN_CASES, 30 tests): each checks only `out.some(x => re.test(x))`, that is, that some problem message matches a regex. 50 tests. The applyRequirements loop (:225-230, 7 tests) checks the message and also that the text is unchanged (state), so it is not in this group.
- render.test.mjs, all 7 tests: `includes`, `startsWith`, `endsWith` and `throws` on rendered text. Examples: :146, :152-155, :170-172, :177-179, :184-185, :189-190.
- framework.test.mjs:31-49, four `withEdit` tests: each checks only that the message contains a token (`'no-such-rule'` :33, `'shipped'` :38, `'review entry'` :43, `'Summary is empty'` :48).
- complete.test.mjs:244-253 "start completion prints the scenarios…": regex on the output (:246-252), no state.
- follow-up.test.mjs:240-250 "start planning lists every open follow-up…": regex on one output block (:245-249).
- open.test.mjs:236-250 "the other actions: their inputs…": regex on `start` output (:238-241, :245-246); refusals and no state beyond that.
- action.test.mjs:32-53 "start planning at the intent stage…": 12 `assert.match` on output (:42-52) against 5 state checks (:35-40).
- check-route.test.mjs:115-132 "start: the hint…": regex on `start` output (:118-119, :128, :131).
- hand.test.mjs:340-342 "status with nothing says none…": exact text only. hand.test.mjs:322-338: mostly regex on status text.

### 1.7 Behaviour in govkit/bin/lib/*.mjs with no test reference (grep)

Method: every `export` in `govkit/bin/lib/*.mjs` and `govkit/bin/govkit.mjs`, searched as a whole word in `tests/**/*.mjs`. "No textual reference" is **not** "untested": several names are exercised through another function. I say so where I saw it. Script: `scripts/w4c_exports.py`.

| module | exports | no textual reference in tests |
|---|---:|---|
| action.mjs | 31 | NOTHING_COMMITTED, NOTHING_WRITTEN, branchOf, checkDiverged, checkReviewedPlan, configOf, draftDir, droppedRefusal, ensureExcluded, itemsDropped, itemsMoved, nextOf, readStart, reviewedPlan, setHeader, stageOf, targetOf, trailersOf, trailersWhere, usageTrailers, workspaceLine, writtenPlan |
| complete.mjs | 9 | completionBlocks, completionEntry, costBlock, finishedCompletion, planCostLine, planItems, publishAlways, requirementChanges |
| config.mjs | 4 | CONFIG_FILE, POLICIES, parseConfig, readConfig (exercised via `govkit.yaml` tests, action.test.mjs:286-297, and integrate.test.mjs:208-216 `policyOf`) |
| follow-up.mjs | 8 | TARGET_NEW, followUpIds, openFollowUps |
| framework.mjs | 50 | about 45 names, among them constants (BLOCKED_TARGET, KINDS, MODES, STEP_TYPES, …) and assemble, deciding, deliveredBy, factsOf, helpersOf, incoming, newAction, newStep, paragraphs, parseContingent, printedFacts, profileSections, recordLine, recordSections, routeLines, ruleCalls, ruleNamedBy, ruleSection, rulesOf, serialize, slug, stepLines, uncitedRules, usedBy, writersOf. (framework.test.mjs tests `load` and `check`, so these run inside them.) |
| git-store.mjs | 11 | ZERO, defaultRef, defaultRefFrom, defaultResolution, listAt, revParse |
| inputs.mjs | 33 | capabilityNames, defaultDiverged, defaultPair, deliveredIds, endedOn, fence, fullRef, inProgressOf, inputsBlock, itemBlobs, itemLine, itemLines, itemsOf, itemsTrailer, openPlans, parseItemsTrailer, planText, primaryTop, projectItems, readItem, requirementsAt, researchEntries, rulesBlock, sessionOf, shortRef, staleOf, standardsFor, templatePlaceholders, whatItIs, worktreeOf |
| items.mjs | 9 | DRAFT_FILE, changedSince, checkIntentDrafts, commitText, draftText |
| launch.mjs | 9 | archiveWorkspace, usageOf (the launcher forms are tested) |
| output-check.mjs | 3 | outputCutLine, outputTarget, samePlace (the `output-cut` refusal is tested at action.test.mjs:316-317) |
| paths.mjs | 18 | ACTIONS, CHANGE_PREFIX, DRAFTS, HAND, NAME, WORKTREES, worktreeDir |
| refusal.mjs | 2 | NOTHING_WRITTEN |
| suggest.mjs | 4 | didYouMean, exactCall, nearest, optionsIn (the "did you mean" text is tested at follow-up.test.mjs:179) |
| target.mjs | 15 | branchOf, collapse, draftDir, ensureExcluded, firstLine, hasBranch, pendingCommit, readStart, setHeader, shortOf, stageOf, targetOf |
| yaml.mjs | 2 | parseReadableYaml, renderReadableYaml (the govkit.yaml tests at action.test.mjs:286-297 are the only callers in tests; inferred that config.mjs calls them) |
| govkit.mjs (CLI) | - | see 1.8 |

Modules with every export referenced somewhere in the tests: hand.mjs, integrate.mjs, plan.mjs, records.mjs, render.mjs, store.mjs, usage.mjs. Not imported by any test file: config.mjs, output-check.mjs, suggest.mjs, yaml.mjs, refusal.mjs. `target.mjs` is imported only for `sha1` (open.test.mjs:8).

### 1.8 Command paths with no test that runs the command (observed)

Tests that spawn `bin/govkit.mjs` (CLI): action.test.mjs:300-316 and hand.test.mjs:344-355 only. The CLI dispatch is govkit.mjs:73-86.

| verb (govkit.mjs line) | CLI tested by a spawn? | what the spawn tests cover |
|---|---|---|
| help | yes | action.test.mjs:302-304; hand.test.mjs:354 |
| start (:74) | yes | refusal `start planning demo --plan p1` exit 2 (action.test.mjs:305) and success `start planning p1` exit 0 (:309) |
| open (:78) | **refusal only** | `open demo p1 --item a` exit 2 (:306). Success via CLI: not tested |
| draft (:79) | yes | :310-311 |
| items (:80) | yes | :312, :316 |
| item show (:81) | yes | :313 |
| item drop (:82) | **no** | `item list` usage error (:307) only; drop is tested in process (action.test.mjs:267-283) |
| route (:87) | refusal only | `route planning p1 intent approved` exit 1 "needs-owner" (:314-315). `--check` and success via CLI: not tested |
| next (:73) | **no** | in process only (action.test.mjs:21-29, open.test.mjs:76) |
| status (:77) | yes | hand.test.mjs:346 (exit 0 and the empty `## Capabilities` text) |
| hand (:76) | refusals only | hand.test.mjs:347, 350, 353 |
| hand wait (:75) | refusals only | hand.test.mjs:348-349 |
| follow-up add / set / list / show (:83-86) | **no** | in process only (follow-up.test.mjs) |

Observed: `follow-up` is not spawned by any test (grep for `follow-up` with spawn/kit/run returns nothing).

### 1.9 Does any test touch the real repository, the network, or Paseo? (observed, with one caveat)

- **Real repository:** none writes to it. Every test with a repository calls `inRepo`, `tmp(…)`, `mkdtemp` or `setup` (scratch repos in the OS temp folder). Reads of the real kit are read-only: `load(kit)` (framework.test.mjs:18, render.test.mjs:10, hand.test.mjs:115), `loadPrices(kitRoot)` (usage.test.mjs:304), `readFileSync` of `records/*.md` (plan.test.mjs:6). complete.test.mjs:302 points a remote at a non-existent local path; it does not use the network.
- **Network:** none. All remotes are local bare repositories (`git init --bare` under tmp: integrate.test.mjs:326, complete.test.mjs:40-46).
- **Paseo:** none is called. Every paseo use is a fake: a node script written to a temp folder and passed by path (`{kind:'paseo', cli}`). The real `paseo` and `pi` are named only in comments (usage.test.mjs:269, complete.test.mjs:1-2, launch.test.mjs:1).
- **Caveat (observed):** `govkit.mjs:71` builds its launcher from `process.env` (`launcherFor(process.env)`, launch.mjs:33-37, which looks for `paseo` on `PATH`). In-process tests do not use that path: `action.mjs:171` returns null when `ctx.launcher` is missing. The two spawned CLI tests set `GOVKIT_LAUNCHER=none` (action.test.mjs:300 `NOLAUNCH`; hand.test.mjs:345). So on a machine with `paseo` on `PATH`, the suite still does not reach it. I did not check a machine with `paseo` installed.

### 1.10 `govkit.yaml` and its check (observed)

- `govkit.yaml` (20 bytes) is exactly `publication: manual`. It has no `check:` key.
- `projectCheck` returns null when there is no check (integrate.test.mjs:218-221: "projectCheck: none"). So no project check runs, and its total time is **0 s**.
- The check output in completion reads `check: none` (complete.test.mjs:65, :206).

### 1.11 Things I could not establish

- I did not measure git process counts per test; the numbers above are from reading the code.
- I did not check whether the timings are stable across runs. They are one run each.
- Whether `tests/govkit` passes on a machine other than this one, I did not check.

---

## Part 2: carried-over material

### 2.1 Top-level items (observed sizes from `wc -l`; "stale" = a path or command that no longer exists in this repo, verified with `ls`/`git tag`/glob)

| item | files | lines | what it is | stale references (count per file) |
|---|---:|---:|---|---|
| docs/ | 3 | 685 | maintainer docs: README.md (83), documentation-map.md (44), testing.md (558) | see 2.2 |
| tests/ (outside tests/govkit) | 10 | 1621 | 8 `*.test.mjs` plus `support/` (2 helpers) | see 2.3 |
| scripts/ | 11 | 1493 | cutover tooling (3), release (2), test runner and inventory (3), pre-integration check, `host-test-lock.mjs`, and `project-sanitized-session-turns.py` (1) | see 2.4 |
| .agents/skills/ | 10 skills + `.openspec-target` | 1925 (SKILL.md only) | ten OpenSpec-generated workflows (`openspec-*`); README.md "Generated OpenSpec integration" says they belong to the project | see 2.5 |
| .github/workflows/tests.yml | 1 | 50 | one workflow, see 2.6 | `.openspec-kit` x2, `./osgk-test` exists |
| osgk-release | 1 | 4 | `sh` wrapper that runs `scripts/release.mjs` | none (the file it runs exists) |
| osgk-test | 1 | 13 | fast and integration tier runner; imports `scripts/test-inventory.mjs` and `scripts/test-rules.mjs` (both exist) | none |
| README.md | 1 | 107 | the top README, written for the v2 kit (old `.openspec-kit/` layout) | see 2.2 |
| package.json | 1 | 11 | no `scripts` key, see 2.7 | none |

Not in the brief but at top level, for completeness: `.osgk/integration-check.yaml` (3 lines; `command: [node, scripts/pre-integration-check.mjs]`), `.pi/settings.json` (a Pi settings file; no path refs), `.govkit/`, `capabilities/`, `plans/`, `govkit/`, `legacy/`, `bin/`, `govkit.yaml`, `AGENTS.md`.

### 2.2 docs/ and README.md: stale references (grep counts per file)

Regex-based counts, narrow patterns (observed, `w4c_markers.py`):

| file | `.openspec-kit` | `openspec/` dir | `roadmaps/` | `improvements/` | `./osgk` | `.pi/extensions` | `install.mjs`/manifest | `framework.md` (kit path) | `v1-final` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| docs/README.md (83) | 10 | 2 | 2 | 2 | 0 | 0 | 0 | 2 | 2 |
| docs/documentation-map.md (44) | 5 | 2 | 1 | 1 | 0 | 0 | 1 | 2 | 0 |
| docs/testing.md (558) | 13 | 1 | 3 | 1 | 2 | 0 | 0 | 0 | 1 |
| README.md (107) | 10 | 1 (line 63 `openspec/`) | 1 | 1 | 2 | 3 | 3 | 1 | 1 |

Examples (one line each, observed):
- docs/README.md:9 "documents are under `.openspec-kit/`; start at the"
- docs/README.md:64 `| Accepted requirements | [\`openspec/specs/\`](../openspec/specs/)…`
- docs/documentation-map.md:29 `[\`.openspec-kit/framework.md\`](../.openspec-kit/framework.md)`
- docs/testing.md:26 "with `./osgk rule verification.testing-standard`. This section follows the"
- docs/testing.md:242 "`check-ratchet`: a budget in `.openspec-kit/bin/check-limits.json`…"
- README.md:8 "The kit is built as an action framework. [`framework.md`](.openspec-kit/framework.md)"
- README.md:11 "from it. The kit's commands run through one entry point, `./osgk`."
- README.md:34 "`.pi/extensions/osgk-session.js` and the rule block of `AGENTS.md`;"
- README.md:42 "`OSGK_OPENSPEC_CLI` or as `openspec` on the path. The kit does not install"

Existence checks (observed `ls`): `roadmaps/`, `improvements/`, `openspec/`, `.openspec-kit/`, `.pi/extensions/` do not exist. `v1-final` **does** exist as a git tag here (`git tag -l`), as does the `legacy` remote.

Also unresolved in docs/ (from `w4c_paths.py`, path tokens): `docs/README.md:67-68` links `../roadmaps/archive`, `../improvements/archive`; `docs/README.md:64-65` `openspec/specs`, `openspec/changes`; `docs/testing.md:132` `roadmaps/archive`; `docs/testing.md:326-328` `.openspec-kit/bin/check-all.mjs`, `.openspec-kit/bin/osgk.mjs`; `docs/testing.md:364` `.openspec-kit/bin/check-map.json`; `docs/documentation-map.md:30-40` `.openspec-kit/docs`, `.openspec-kit/templates`, `openspec/specs`, `openspec/changes`.

Inferred from `ls`: every `docs/*.md` link into `../.openspec-kit/`, `../openspec/`, `../roadmaps/` or `../improvements/` points at a path that does not exist. I did not check each link.

### 2.3 tests/ outside tests/govkit: references and whether they can run

Observed: all 8 `*.test.mjs` at this level are listed in `scripts/test-inventory.mjs` (FAST: git-isolation, roadmap-organization, pre-integration-selection, test-rules; INTEGRATION: cutover-swap, openspec-archive-transaction, osgk-release-bundle, host-test-lock). Every import in these files resolves to an existing module, and every named import is exported (script `w4c_imports.py`; the only "missing" import is a string literal in test-rules.test.mjs:98, which is fixture text).

| file | lines | tier | stale refs (count) | can it run here? (inferred from imports and code; not run) |
|---|---:|---|---|---|
| test-rules.test.mjs | 239 | fast | `.openspec-kit` 1 (inside test text, :237; inferred fixture) | yes, it tests `scripts/test-rules.mjs` in process with fixtures |
| roadmap-organization.test.mjs | 109 | fast | `roadmaps/` 1 (real), `.openspec-kit` 1 (:26) | **no**: `readdir(roadmaps)` at line 32 reads the real `roadmaps/` folder, which does not exist (ENOENT). The other two tests read `roadmaps/archive/...` paths (:65-104). Expect failures in all three. |
| pre-integration-selection.test.mjs | 120 | fast | `roadmaps/` 7, `openspec/` 3, `improvements/` 1, `.openspec-kit` 1 (all in fixture path strings, :47-111) | probably yes: it calls `selectSuite` (scripts/pre-integration-check.mjs:36) on fixture repos; the `SKIP_PREFIXES` list (`roadmaps/`, `improvements/`, `openspec/changes/`) is in the script (pre-integration-check.mjs:22). Not run. |
| git-isolation.test.mjs | 53 | fast | none real | yes (in process; imports `support/git-isolation.mjs`) |
| host-test-lock.test.mjs | 183 | integration | none real (`OSGK_HOST_TEST_LOCK` is an env name, not a path) | probably yes (imports scripts/host-test-lock.mjs, test-inventory, test-rules; inferred to use temp folders); not run |
| openspec-archive-transaction.test.mjs | 162 | integration | `openspec/` (fixture) | probably yes: uses the real `openspec` CLI on `PATH`. Local `openspec --version` is **1.14.1** (observed), so it matches the workflow's pin. The test locates `dist/core/archive.js` from the executable. Not run. |
| cutover-swap.test.mjs | 372 | integration | `.openspec-kit` 18 and `openspec/` 9, `v1-final` 5, `.pi/extensions` 4, `./osgk` 1 (fixture text; the test builds a v1-shaped fixture repo) | probably yes for the fixture; the real repo check at :15 falls back to a fixture name. Not run. Note the test names the `v1-final` tag in text only. |
| osgk-release-bundle.test.mjs | 343 | integration | `.openspec-kit` 11 (fixture text) and **one real read**: line 25 `cpSync('.openspec-kit', …)` and `'scripts/osgk-release-bundle.mjs'`, at module level (not inside a test). | **no** (inferred): `cpSync` from `process.cwd()` at module load throws ENOENT when `.openspec-kit/` is absent, so the whole file fails to load. `scripts/osgk-release-bundle.mjs:31,36,93` also reads `.openspec-kit/install-manifest.txt` at run time. |

### 2.4 scripts/: references and what each does

Narrow-pattern counts (observed):

| file | lines | what it does (its own header comment) | stale refs |
|---|---:|---|---|
| cutover-complete.mjs | 170 | completion step of the v1-to-v2 cutover (change `governed-cutover`) | `.openspec-kit` 1 (:153 `.openspec-kit/lib/branch-cleanup.mjs`, a runtime import), `openspec/` 3 (:6, :50), `./osgk` 7, `v1-final` 2 |
| cutover-finish.mjs | 101 | the cutover moment, run once in the main checkout | `.openspec-kit` 5 (:8 "leftovers", :9), `./osgk` 3, `v1-final` 7 (:82 `refs/tags/v1-final`) |
| cutover-swap.mjs | 131 | turns a v1 checkout into a v2 one | `.openspec-kit` 7 (:10, :50 `.openspec-kit/distribution.txt`), `openspec/` 1 (:23 four `openspec/specs/...`), `framework.md` 1 (:49, refuses when `OLD/framework.md` is missing), `install.mjs` 1 (:111) |
| osgk-release-bundle.mjs | 130 | deterministic release tarball of the kit's payload | `.openspec-kit` 3 (:17 `KIT_DIR`, :31 install-manifest read at run time), `install-manifest` 4 |
| pre-integration-check.mjs | 102 | declared pre-integration check (`.osgk/integration-check.yaml` points here) | `.openspec-kit` 3 (:86 `join('.openspec-kit','bin')`, runtime), `openspec/` 1 (:22 SKIP_PREFIXES), `roadmaps/` 1, `improvements/` 1, `./osgk` 1 (comment) |
| test-rules.mjs | 325 | the test rules made executable; shared runner (`./osgk-test` uses it) | `.openspec-kit` 2 (:96-99 `CHECK_LIMITS_FILE`; read only if the file exists, `staticCheck` at :201-206) |
| test-inventory.mjs | 45 | the FAST and INTEGRATION file lists | none (all 8 listed files exist) |
| test-timing-reporter.mjs | 10 | node test reporter used by test-rules.mjs:286 | none |
| host-test-lock.mjs | 112 | one test run at a time per host | none (env name `OSGK_HOST_TEST_LOCK` and `OSGK_LOCK_WAIT_FILE` are names used by this repo's runner) |
| release.mjs | 219 | release helper, interactive; `canonical` repo constant from v1 (:9-10) | none path-wise; it runs `scripts/osgk-release-bundle.mjs` (exists, :75) |
| project-sanitized-session-turns.py | 148 | projects sanitized session archives into JSONL turns | none path-wise; schema id `osgk-sanitized-turn-projection/v1` (:121) is a string, not a path |

Inferred: the three cutover scripts can only run on a checkout that still has the v1 kit (`.openspec-kit` as the old name, `openspec/` specs). Here they will refuse or fail; they are history, not active tooling.

### 2.5 .agents/skills/: references

Observed: ten `openspec-*/SKILL.md` directories and `.agents/skills/.openspec-target` (content: `codex`). README.md says these are generated by OpenSpec 1.14.1 and belong to the project (README.md, "Generated OpenSpec integration").

- Every SKILL.md refers to `openspec/config.yaml` and `openspec/changes/` for its "Store selection" and "Project config" steps (for example `apply-change/SKILL.md:19` "openspec/config.yaml", `explore/SKILL.md:158` "openspec/changes"). The directory `openspec/` does not exist here. Counts (narrow pattern): apply 1, archive 2, continue 1, explore 5, ff 1, new 1, propose 2, sync 4, update 1, verify 2 = 20 lines in 10 files.
- The skills invoke the external `openspec` CLI (e.g. `openspec store list --json`, `apply-change/SKILL.md:15`). The CLI is present on this machine at 1.14.1 (`/home/ubuntu/.local/bin/openspec`). Whether those commands succeed without `openspec/` is inferred: they are unlikely to, because they read the folder the skills name.
- Nothing in `.agents/skills/` refers to `.openspec-kit`.

### 2.6 .github/workflows/tests.yml

Observed trigger: `on: push: branches: [main]` and `workflow_dispatch`. **There is no `pull_request` trigger**, so the workflow runs on pushes to `main` and by hand, never for a pull request or other branch. There is one workflow file.

Steps, in order (observed), and what each would do today (inferred):

| step | command | today |
|---|---|---|
| checkout | actions/checkout@v4, fetch-depth 0 | creates `origin`, so the test runner's base lookups can work |
| node | setup-node 22 | ok |
| install | `npm install -g @fission-ai/openspec@1.14.1` | would install (needs network) |
| host facts | `openspec --version` etc. | ok |
| **Fast tier** | `./osgk-test` | runs four files (FAST list). `tests/roadmap-organization.test.mjs` reads the missing `roadmaps/` folder (line 32), so it fails. **Inferred: this step fails**, and the job stops. |
| Kit checks | `node .openspec-kit/bin/check-all.mjs` | would fail: `.openspec-kit/` does not exist (module not found). Skipped if Fast tier fails. |
| Entry files | `node .openspec-kit/bin/osgk.mjs agents-block check --entry-files` | would fail, same reason. Skipped if Fast tier fails. |
| Change lane | `./osgk-test --integration` | runs four files; `tests/osgk-release-bundle.test.mjs` cannot load (its top-level `cpSync('.openspec-kit', …)`, line 25). Skipped if an earlier step fails. |
| Upload test logs | actions/upload-artifact@v4, `if: always()` | runs regardless |

Net, inferred: the job fails at "Fast tier" (or, if that passed, at "Kit checks"). The workflow's own comment says it is report-only and not a required check (tests.yml:3-4), but a failed step still marks the run as failed.

### 2.7 package.json and the scripts it points at

Observed: `package.json` (11 lines) has `name` "openspec-governance-kit" (the old kit's name), `private`, `description`, `license` MIT, `type` module, and `keywords`. It has **no `scripts` key and no `dependencies`**. So there is nothing for `npm test`, `npm run …` or `npm install` to run. `npm test` would fail with "Missing script: test" (inferred from npm's behaviour).

The runnable entry points live elsewhere: `osgk-test` (13 lines), `osgk-release` (4 lines, runs `scripts/release.mjs`), and `bin/govkit` (the new kit).

### 2.8 Stale references summary by item (count of files that contain at least one stale reference)

- docs/: 3 of 3 files (`.openspec-kit`, `openspec/`, `roadmaps/`, `improvements/`).
- README.md: yes (`.openspec-kit`, `./osgk`, `.pi/extensions`, `bin/install.mjs`, `OSGK_OPENSPEC_CLI`).
- scripts/: 6 of 11 files (cutover-complete, cutover-finish, cutover-swap, osgk-release-bundle, pre-integration-check, test-rules). release.mjs mentions v1 only in comments.
- tests/ outside tests/govkit: 5 of 10 files reference the old layout. Three (cutover-swap, pre-integration-selection, test-rules) use it only as fixture text. Two read the real repo: roadmap-organization (`roadmaps/`) and osgk-release-bundle (`.openspec-kit`, line 25).
- .agents/skills/: 10 of 10 (`openspec/`).
- .github/workflows/tests.yml: yes (`.openspec-kit` x2, runs `./osgk-test`, which exists).
- osgk-test, osgk-release: no stale path (both point to existing files).
- package.json: no stale path, but no scripts.

### 2.9 One example line per file that has a stale reference (generated by `scripts/w4c_examples.py`; observed)

- `.github/workflows/tests.yml:38` `run: node .openspec-kit/bin/check-all.mjs`
- `README.md:8` "…[`framework.md`](.openspec-kit/framework.md)"
- `docs/README.md:9` "documents are under `.openspec-kit/`; start at the"
- `docs/documentation-map.md:19` "different: the kit renders it from `framework.md`, and every project that"
- `docs/testing.md:26` "with `./osgk rule verification.testing-standard`. This section follows the"
- `scripts/cutover-complete.mjs:6` "…found in the archived change folder (`openspec/changes/archive/<date>-governed-cutover/swap/`)…"
- `scripts/cutover-finish.mjs:8` "leftovers (`.openspec-kit/runtime/node_modules/`, `.openspec-kit/.phase-session.json`)…"
- `scripts/cutover-swap.mjs:10` "…`git mv openspec-kit2 .openspec-kit`; 3. apply the listed" (comment describing the swap)
- `scripts/osgk-release-bundle.mjs:2` "The payload is the paths that `.openspec-kit/install-manifest.txt` lists…" (also read at run time, :31)
- `scripts/pre-integration-check.mjs:3` "…the kit's own checks by path (`node .openspec-kit/bin/...`, never through `./osgk`…" (the check runs at :86-89)
- `scripts/test-rules.mjs:96` "…(.openspec-kit/bin/check-limits.json: {run, groups})…"
- `tests/cutover-swap.test.mjs:15` `const kitDir = existsSync(join(repo, '.openspec-kit/framework.md')) ? '.openspec-kit' : 'openspec-kit2';`
- `tests/osgk-release-bundle.test.mjs:25` `for (const path of ['.openspec-kit', 'scripts/osgk-release-bundle.mjs']) cpSync(path, …)` (module level: fails to load when `.openspec-kit/` is absent, inferred)
- `tests/pre-integration-selection.test.mjs:47` `modeFor(fixture(), 'roadmaps/a/roadmap.md', 'improvements/b.md', 'openspec/changes/c/tasks.md')` (path strings given to a fixture)
- `tests/roadmap-organization.test.mjs:26` `/^(\.openspec-kit|\.agents\/skills|openspec\/specs)(\/|$)/u` (a retired-path allowance; the real read is at :32)
- `tests/test-rules.test.mjs:237` `… ['.openspec-kit/bin/check-limits.json#complete:…']` (expected text in an assertion)
- `.agents/skills/openspec-apply-change/SKILL.md:19` `openspec/config.yaml` (each of the ten SKILL.md files names `openspec/config.yaml` at a line between 19 and 33; explore's line 158 names `openspec/changes`)
- `docs/testing.md:242` "`check-ratchet`: a budget in `.openspec-kit/bin/check-limits.json` was raised…" (also :446, `openspec/changes/`)
