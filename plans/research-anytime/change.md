# Intent
Items: research-anytime

## Purpose
- research, sessions, kit-text: Today, `govkit research` only works inside an open planning session, so read-only discovery before deciding whether to make a change either runs expensively inline or forces a fake planning draft whose reports are never committed if no change follows.

## Ratings & models
Risk: middle: Changes agent-facing always-on rules and commits standalone research directly to records:research.md
Openness: middle: Standalone research lifecycle, return discovery, and atomic commit/remapping design
Reach: middle: Touches CLI parsing, research-core, research, hand, always-on rules, capabilities/research.md, and tests
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- Any session can dispatch a research worker with one command even when no planning session is open, without creating a planning draft, item, or worktree.
- When a standalone research worker finishes, the standard next command validates its report, commits both the question and the report directly to the shared research record with matching entry numbers, and closes the worker.
- Any later planning session can list, inspect, and cite those committed research entries immediately without re-running the investigation.
- The always-on agent rules direct any session to hand broad repository sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Existing plan-scoped research dispatch inside an open planning session continues working unchanged and does not collide with standalone research.

## Definition of Done
- From the primary checkout with no open planning session, running `govkit research "<question>"` dispatches a research worker and prints its name and expected time without creating a planning draft folder.
- When the worker finishes, running `govkit next` commits the question and report to the shared research record with the report's `answers` referencing the committed question entry number, prints the entry numbers, and closes the worker.
- Running `govkit research list` / `govkit research show <n>` or starting a later planning session displays and lets the planner cite that committed report immediately.

## Not included
- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over` covers that and leaves kit records untouched).
- Research completeness validation or loop-managed research recovery (`research-completeness` covers those).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

## Depends on
- none

## Capability deltas
- research: change Research is kept in one growing record (R2) (5 scenarios)
- research: change A session that plans reads little of the repository itself (R4) (3 scenarios)
- sessions: No requirement changes: existing worker return, closure, primary-checkout placement, and non-blocking hand-over requirements (R1, R2, R4, R7, R8) already govern how standalone research workers start, notify, file on return, and close.
- kit-text: No requirement changes: updating the always-on rules follows existing placement and text-limit requirements (R1–R5).

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- none

# Plan

## Executive summary
- Allow any session to run `govkit research "<question>"` without an open planning session, dispatching a research worker in the primary checkout with no planning draft, item, or worktree.
- Extend `govkit next` (with no plan name) and `govkit status` to discover, validate, and file returning standalone research workers, atomically committing both the question and the report to `records:research.md` with the report's `answers` remapped to the committed question entry number (including across concurrent-append retries), printing the committed entry numbers, and closing the worker.
- Update `govkit/rules/always.md` (and regenerate `AGENTS.md` static rules) within existing byte limits so any session hands broad sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Leave plan-scoped research dispatch, `general-hand-over`, and `research-completeness` untouched.

## Decisions

### Standalone hand storage and lifecycle
- **Choice:** Store standalone research hand state in the primary checkout's `.govkit/hands/` directory (`standalone: true`, `plan: null`, `unit: 'research'`, with the validated question entry stored in the hand's folder alongside `packet.md` and `result.md`), and commit question + report directly to `records:research.md` on return.
- **Why:** Avoids creating any planning draft folder, `.start.json`, item, or worktree; keeps concurrent standalone research workers isolated; reuses the existing hand-over, launcher, ownership, and close machinery without colliding with active planning actions.
- **Rejected:** Creating a synthetic planning draft (pollutes `.govkit/drafts/`, risks colliding with real planning state, and never commits if no change follows).

### Return discovery on unnamed `govkit next`
- **Choice:** When `govkit next` runs with no plan name, run `handCheck` filtered to standalone research hands (`standaloneOnly: true`), and set standalone wakeup timer prompts to `govkit next --timed`.
- **Why:** Keeps `govkit next` discovering and filing standalone research returns while guaranteeing it never interferes with or steals a named plan's workers.
- **Rejected:** Checking all hands on unnamed `govkit next` (would disturb active planning actions).

### Atomic question+report commit and `answers:` remapping
- **Choice:** Add a pure `remapReportAnswers` helper in `govkit/bin/lib/research-core.mjs` and a `commitStandaloneResearch` function in `govkit/bin/lib/research.mjs` that, on each optimistic-retry attempt (up to 3), reads `records:research.md`, computes `qNum = max + 1` and `rNum = max + 2`, rewrites the report's `answers:` to `qNum`, and appends both entries atomically via `commitRecords`.
- **Why:** Research report `#403` showed that `records-core.mjs` only renumbers `entry:` headers and does not remap `answers:`; remapping inside the retry loop guarantees matching entry numbers even under concurrent appends.
- **Rejected:** Committing the question at dispatch time (would leave orphaned questions on launch failure, timeout, or invalid report).

## Simpler alternatives considered
- Updating only `govkit/rules/always.md` without standalone CLI support: fails because `govkit research` currently refuses without a plan name and started planning action (`#402`).
- Committing the question at dispatch and the report on return: leaves partial/unanswered questions in `records:research.md` if the worker fails or times out, violating the timeout/failure scenario.

## Risks and assumptions
- Assumes: `commitRecords` append-only conflict retry works cleanly for standalone `records:research.md` commits without touching any working tree (checked: `#403` traced `store.mjs` and `action.mjs`).
- Risk: Editing `govkit/rules/always.md` could exceed `govkit/text-limits.txt` (`file rules/always.md 4390`, `card always block 4831`) → keep the edit concise at or below existing limits and verify with `node govkit/bin/text-limits.mjs`.
- Risk: Unnamed `govkit next` could disturb an active plan's workers → restrict unnamed `govkit next` `handCheck` to `standaloneOnly: true` and verify with a test that an active plan's hand is untouched.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| research-anytime | Research is kept in one growing record | A question is asked inside a planning session | `govkit research <name> "<question>" --where "<paths>"` records the question in the planning draft and dispatches a worker as before | proof |
| research-anytime | Research is kept in one growing record | A question is asked standalone with no open planning session | `govkit research "<question>"` dispatches a research worker in the primary checkout without creating a planning draft, item, or worktree, and prints its name and expected time | proof |
| research-anytime | Research is kept in one growing record | A standalone research worker returns | `govkit next` (or `--wait`) validates the report, commits question and report to `records:research.md` with `answers` mapped to the committed question number (including across concurrent-append retries), prints the entry numbers, and closes the worker | proof |
| research-anytime | Research is kept in one growing record | A standalone research worker times out or fails | `govkit next --timed` or return check reports timeout/failure without committing a partial entry and without disturbing any active planning action | proof |
| research-anytime | Research is kept in one growing record | A question already answered | `govkit research list` / `govkit research show <n>` and later planning sessions show the committed standalone report so it can be cited without re-running | proof |
| research-anytime | Research is kept in one growing record | A question is asked | Replaced by the split planning-session and standalone scenarios above | proof |
| research-anytime | A session that plans reads little of the repository itself | Quick read-only checks inline | Targeted repository facts within the read-volume budget are checked inline without hitting an arbitrary file-count cap | proof |
| research-anytime | A session that plans reads little of the repository itself | Broad audit or external sources | Always-on rules direct any session to hand broad sweeps, log audits, or multi-file investigations to a research worker via `govkit research` whether or not a planning session is open | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on the change branch `change/research-anytime` and use existing local test commands.

## Not included
- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over`).
- Research completeness validation or loop-managed research recovery (`research-completeness`).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

## Parts affected
- `govkit/bin/govkit.mjs`: accept 1-positional standalone `govkit research "<question>"` (in addition to 2-positional plan-scoped form), run standalone `handCheck` on unnamed `govkit next`, and update usage/examples · used by: CLI entrypoint
- `govkit/bin/lib/research-core.mjs`: add pure `remapReportAnswers` and `prepareStandaloneCommitEntries` helpers (setting `action: standalone`, `route: standalone`, `authority: none needed`, default `concerns: research`) · used by: `research-store.mjs`, `research.mjs`, tests
- `new: govkit/bin/lib/research-store.mjs`: leaf module owning `commitStandaloneResearch` (atomic question+report commit to `records:research.md` with up to 3 optimistic conflict retries and `answers:` remapping) so `hand-standalone.mjs` and `research.mjs` stay acyclic · used by: `hand-standalone.mjs`
- `govkit/bin/lib/research.mjs`: add `dispatchStandaloneResearch` and route `dispatchResearch` when `name` is null, delegating launch to `hand-standalone.mjs` · used by: `govkit.mjs`
- `new: govkit/bin/lib/hand-standalone.mjs`: dedicated module owning `handStandaloneResearch` (primary checkout, no `.start.json`, `question.md` in `.govkit/hand/<id>/`, `govkit next --timed` wakeup) and `takeInStandalone` (full `validateEntry` check before permanent commit, `commitStandaloneResearch`, idempotent return, worker close) · used by: `research.mjs`, `hand.mjs`
- `govkit/bin/lib/hand.mjs`: thin delegation hooks only (`standaloneOnly` filter in `handCheck`, `h.standalone` branch in `takeIn` bypassing `draftsOf` and calling `takeInStandalone`, and `h.plan ?? 'standalone'` safety in `timerName`, `wakePrompt`/`rewake`, `retryLine`, and `status`) · used by: `govkit.mjs`, `research.mjs`
- `govkit/rules/always.md`, `AGENTS.md`, and `govkit/text-limits.txt`: update always-on worker delegation and finish-notice lines for standalone `govkit research` and `govkit next`, regenerate `AGENTS.md` static rules, and lower `govkit/text-limits.txt` if bytes decrease · used by: all sessions
- `new: tests/govkit/research-standalone.test.mjs`: unit and integration tests for standalone dispatch, return commit, concurrent-append `answers:` remapping, `validateEntry` rejection, `status`/`rewake`/`--timed`, and non-interference with active plans · used by: fast test suite
- Evidence read: `#402`, `#403`, `records:items/research-anytime.md`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/research.mjs`, `govkit/rules/always.md`, `govkit/text-limits.txt`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/govkit.mjs` | `research` arity, `named`/`writes`, `doCheck`, `COMMANDS`/`EXAMPLE` | Accept `[1, 2]` positionals for `researchDispatch`; treat 1-positional as standalone (`name: null`); run `handCheck(..., {standaloneOnly: true})` on unnamed `next`; keep `govkit research <name> "<question>"` in usage |
| `govkit/bin/lib/research-core.mjs` | pure helpers | Add `remapReportAnswers(reportRaw, questionEntryNumber)` and `prepareStandaloneCommitEntries(existingLedgerText, questionRaw, reportRaw, meta)` with `action: standalone`, `route: standalone`, `authority: none needed`, default `concerns: research` |
| `new: govkit/bin/lib/research-store.mjs` | `commitStandaloneResearch` | Leaf module committing question+report atomically to `records:research.md` with up to 3 conflict retries |
| `govkit/bin/lib/research.mjs` | `dispatchResearch`, `dispatchStandaloneResearch` | Branch on `!name` to dispatch standalone via `hand-standalone.mjs` without `recordNew`/`recordSubmit` |
| `new: govkit/bin/lib/hand-standalone.mjs` | `handStandaloneResearch`, `takeInStandalone` | Launch standalone research worker in primary checkout without `.start.json`; validate report with `validateEntry` and commit via `research-store.mjs` |
| `govkit/bin/lib/hand.mjs` | `handCheck`, `takeIn`, `timerName`, `wakePrompt`, `rewake`, `retryLine`, `status` | Thin delegation for `standaloneOnly` and `h.standalone` (skipping `draftsOf`), plus safe `plan: null` handling |
| `govkit/rules/always.md`, `AGENTS.md`, `govkit/text-limits.txt` | `## One session owns the work` | Direct broad sweeps/audits/multi-file investigations to `govkit research "<question>"` even without an open plan, `govkit next [name]` on finish/timed wake, regenerate `AGENTS.md`, lower `text-limits.txt` |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/always.md` | remove | Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start `planning` first if none is open), never through a host's native subagent tool. | `rules/always.md` (`## One session owns the work`) | Replaced to allow standalone research without an open planning session |
| `govkit/rules/always.md` | add | Use `govkit research "<question>"` for broad sweeps or multi-file audits even without a plan; tasks and reviews go through kit commands as the active card directs, never native subagents. | `rules/always.md` (`## One session owns the work`) | Directs any session to use standalone `govkit research` before a change is decided (R4) |
| `govkit/rules/always.md` | remove | At a finish notice or timed wake, run `govkit next <name>` before anything else, using the notice's form if given, after finishing any running turn. | `rules/always.md` (`## One session owns the work`) | Replaced to include unnamed `govkit next` for standalone research |
| `govkit/rules/always.md` | add | At a finish notice or timed wake, run `govkit next [name]` before anything else, using the notice's form if given, after any running turn. | `rules/always.md` (`## One session owns the work`) | Covers unnamed `govkit next` for standalone research returns (R2) |

## Research relied on
- `#402`: Confirmed `govkit research` and `hand` both require a live planning action and draft, ruling out a one-line fix and establishing the need for an explicit standalone lifecycle.
- `#403`: Traced `govkit.mjs` CLI arity and `handCheck` gating, `records-core.mjs` numbering (revealing `answers:` is not remapped on commit/retry), and exact `text-limits.txt` ceilings.

## Tasks

### Tests
- Standalone `answers:` remapping and atomic numbering · wrong `answers:` link after concurrent append · pure unit test in `tests/govkit/research-standalone.test.mjs` · Task 1
- Standalone dispatch without planning draft, return commit via unnamed `govkit next`, list/show visibility, `validateEntry` rejection, `status`/`rewake`/`--timed` without partial commit, and non-interference with active planning hand · end-to-end standalone lifecycle regression · isolated temporary-repo integration test in `tests/govkit/research-standalone.test.mjs` (needs real git `records` branch and `.govkit/hand/` lifecycle) · Task 3
- Always-on rules rendering and byte-limit compliance · exceeding `govkit/text-limits.txt` or stale `AGENTS.md` · `node govkit/bin/text-limits.mjs --check` and `tests/govkit/render.test.mjs` · Task 4

### Documentation
- none: `capabilities/research.md` is updated by the kit at acceptance from the approved item; always-on rules and CLI help are updated in Tasks 3 and 4.

### 1. Pure standalone entry preparation and `answers:` remapping
Realizes: Research is kept in one growing record
Write: `govkit/bin/lib/research-core.mjs`, `new: tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/records-core.mjs`, `govkit/records/research.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/research-core.mjs`: add pure `remapReportAnswers(reportRaw, questionNum)` and `prepareStandaloneCommitEntries(existingLedgerText, questionRaw, reportRaw, {date, session, concerns})` that compute `qNum = max + 1` and `rNum = max + 2`, set `entry:` headers plus `action: standalone`, `route: standalone`, `authority: none needed`, default `concerns: research` when omitted, remap `answers:` to `qNum`, and return the formatted question and report entries.
- 1.2 `new: tests/govkit/research-standalone.test.mjs`: add fast pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries`, including header defaults, non-empty ledgers, and simulated concurrent-append retries where `max` advances between attempts.
Proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
Where: a worker

### 2. Standalone research store, hand-over, return commit, and `handCheck` filtering
Realizes: Research is kept in one growing record
Write: `new: govkit/bin/lib/research-store.mjs`, `new: govkit/bin/lib/hand-standalone.mjs`, `govkit/bin/lib/research.mjs`, `govkit/bin/lib/hand.mjs`
Read: `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/launch.mjs`
Verify: command
Actions: none
- 2.1 `new: govkit/bin/lib/research-store.mjs`: add leaf module exporting `commitStandaloneResearch(repo, {questionRaw, reportRaw, date, session, concerns})` using `prepareStandaloneCommitEntries` and `commitRecords` with up to 3 optimistic conflict retries (no imports from `hand.mjs` or `research.mjs`).
- 2.2 `new: govkit/bin/lib/hand-standalone.mjs`: add `handStandaloneResearch(ctx, {questionRaw, summary, wait, timeout})` launching a fresh research worker in the primary checkout with `standalone: true`, `plan: null`, `unit: 'research'`, storing `question.md` in `.govkit/hand/<id>/`, and setting the wakeup prompt to `govkit next --timed`; add `takeInStandalone(ctx, {repo, folder, file, id, s, came})` that runs full `validateEntry` (required sections, `outcome` enum, placeholders) on the returned report before calling `commitStandaloneResearch`, marks the hand returned idempotently with committed entry numbers, closes the worker, and prints the committed entry numbers (reporting failure without committing on invalid/missing report).
- 2.3 `govkit/bin/lib/research.mjs`: add `dispatchStandaloneResearch` delegating to `handStandaloneResearch` and route `dispatchResearch` to it when `name` is null/empty without calling `recordNew` or `recordSubmit`.
- 2.4 `govkit/bin/lib/hand.mjs`: add minimal thin delegation hooks: `standaloneOnly` filter in `handCheck`, `h.standalone` branch in `takeIn` (skipping `draftsOf` and delegating to `takeInStandalone`), and safe `h.plan == null` handling (`'standalone'` label and `govkit next --timed`) in `timerName`, `wakePrompt`/`rewake`, `retryLine`, and `status`.
Proof: `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs` passes
Where: a worker
Profile: strong-executor: integrates standalone launch, validateEntry, and return commit across hand-standalone.mjs, research-store.mjs, research.mjs, and hand.mjs after executor returned partly done twice

### 3. CLI parsing for standalone `govkit research` and unnamed `govkit next`
Realizes: Research is kept in one growing record
Write: `govkit/bin/govkit.mjs`, `new: tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/research.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/research.test.mjs`, `tests/govkit/usage.test.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/govkit.mjs`: allow `researchDispatch` to take `[1, 2]` positionals (1 positional = standalone `name: null, question: pos[0]`; 2 positionals = plan-scoped `name: pos[0], question: pos[1]`), keep `named` and `writes` undefined for standalone dispatch, run `handCheck(ctx, {name: undefined, standaloneOnly: true, verb, timed: flags.timed === true})` in `doCheck` when `verb === 'next' && named === undefined`, and update `COMMANDS`/`EXAMPLE` help text while keeping the literal substring `govkit research <name> "<question>"`.
- 3.2 `new: tests/govkit/research-standalone.test.mjs`: add temporary-repo integration tests covering (a) `govkit research "<question>"` with no open plan creates no `.govkit/drafts/` folder and prints worker name + expected time, (b) `govkit next` validates and commits question+report to `records:research.md` with matching `answers:`, prints entry numbers, closes worker, and makes them visible to `govkit research list`/`show`, (c) concurrent append to `records:research.md` before `govkit next` still maps `answers:` to the committed question number, (d) `validateEntry` rejection (missing section, invalid `outcome`, or placeholder) fails without committing, (e) `govkit status` and `govkit next --timed` / `rewake` handle standalone hands cleanly without `null` interpolation, without committing partial entries, and without disturbing an active plan's hand, and (f) existing 2-positional plan-scoped `govkit research <name> "<question>"` still works unchanged.
Proof: `node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs` passes
Where: a worker
Profile: strong-executor: integrates CLI parsing in govkit.mjs and 6 temporary-repo integration tests in research-standalone.test.mjs after executor returned partly done twice

### 4. Always-on rules and `AGENTS.md`
Realizes: Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `govkit/rules/always.md`, `AGENTS.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/render.mjs`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 4.1 `govkit/rules/always.md`: update the worker-delegation and finish-notice sentences in `## One session owns the work` to match the Kit text proof table while staying at or below the existing byte ceilings in `govkit/text-limits.txt`.
- 4.2 `AGENTS.md`: regenerate the marked static rules block from `node govkit/bin/render.mjs --static`.
- 4.3 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` if bytes decreased (zero raises).
Proof: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` passes with zero text-limit raises
Where: a worker
Profile: medium.planner: edits always-on rules wording

### 5. Print expected time on standalone dispatch and restore pure unit tests
Realizes: Research is kept in one growing record
Write: `govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/hand-core.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/hand-standalone.mjs`: include the formatted `expected: ...` line in the stdout output of `handStandaloneResearch`.
- 5.2 `tests/govkit/research-standalone.test.mjs`: assert `expected:` on stdout in test `(a)` and restore Task 1's pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries` from `govkit/bin/lib/research-core.mjs` alongside tests `(a)`–`(f)`.
Proof: `node --test tests/govkit/research-standalone.test.mjs` passes with both pure unit tests and integration tests green
Where: a worker

# Delivery

## Diff summary
- `- AGENTS.md: +2 -2`
- `- govkit/bin/govkit.mjs: +8 -8`
- `- govkit/bin/lib/hand-standalone.mjs: +240 -0`
- `- govkit/bin/lib/hand.mjs: +17 -9`
- `- govkit/bin/lib/research-core.mjs: +16 -0`
- `- govkit/bin/lib/research-store.mjs: +36 -0`
- `- govkit/bin/lib/research.mjs: +32 -1`
- `- govkit/rules/always.md: +2 -2`
- `- govkit/text-limits.txt: +2 -2`
- `- tests/govkit/research-standalone.test.mjs: +295 -0`

## What the agent proved
- task 1: done — Added pure standalone research entry preparation and answer remapping
- task 2: done — Added standalone research store, hand-over/take-in module, research.mjs routing, and minimal hand.mjs delegation hooks
- task 3: done — task 3: CLI parsing for standalone `govkit research` and unnamed `govkit next`
- task 4: done — task 4: Always-on rules and `AGENTS.md`
- task 1: done — Added standalone preparation and answer remapping tests; helpers already existed.
- task 2: done — Verified Task 2 standalone research store, hand-over, return commit, and handCheck filtering; all 18 tests pass
- task 5: done — Print expected research time and restore pure tests alongside integration tests
- task 3: done — task 3: CLI parsing for standalone `govkit research` and unnamed `govkit next` (base refreshed)
- task 4: done — task 4: Always-on rules and `AGENTS.md` (base refreshed)
- delivery check: passed

## Human acceptance
1. research-anytime · Research is kept in one growing record · A question is asked inside a planning session (proof): `govkit research <name> "<question>" --where "<paths>"` records the question in the planning draft and dispatches a worker as before
2. research-anytime · Research is kept in one growing record · A question is asked standalone with no open planning session (proof): `govkit research "<question>"` dispatches a research worker in the primary checkout without creating a planning draft, item, or worktree, and prints its name and expected time
3. research-anytime · Research is kept in one growing record · A standalone research worker returns (proof): `govkit next` (or `--wait`) validates the report, commits question and report to `records:research.md` with `answers` mapped to the committed question number (including across concurrent-append retries), prints the entry numbers, and closes the worker
4. research-anytime · Research is kept in one growing record · A standalone research worker times out or fails (proof): `govkit next --timed` or return check reports timeout/failure without committing a partial entry and without disturbing any active planning action
5. research-anytime · Research is kept in one growing record · A question already answered (proof): `govkit research list` / `govkit research show <n>` and later planning sessions show the committed standalone report so it can be cited without re-running
6. research-anytime · Research is kept in one growing record · A question is asked (proof): Replaced by the split planning-session and standalone scenarios above
7. research-anytime · A session that plans reads little of the repository itself · Quick read-only checks inline (proof): Targeted repository facts within the read-volume budget are checked inline without hitting an arbitrary file-count cap
8. research-anytime · A session that plans reads little of the repository itself · Broad audit or external sources (proof): Always-on rules direct any session to hand broad sweeps, log audits, or multi-file investigations to a research worker via `govkit research` whether or not a planning session is open
9. research-anytime · A session that plans reads little of the repository itself · Research that needs judgment (): no row in the plan

## Follow-ups raised
- clear-idle-loop-owned-hand-fence-when-lo-20261218 (offered): Clear idle loop-owned hand fence when loop stop or hand stop runs after a dead loop

## What acceptance does
- Merge change/research-anytime into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
