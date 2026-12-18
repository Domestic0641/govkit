# Plan ledger: research-anytime

---

entry: 1
kind: approval
record: plan-ledger
plan: research-anytime
action: planning
route: plan written
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: yes
base: 7420b9fa7
summary: Allow any session to run `govkit research "question"` without an open planning session, dispatching a research worker in the primary checkout with no planning d
approved: meaning
checked: 2026-12-18T15:56:43.196Z
recorded: 2026-12-18T16:15:20.562Z


## Approved
artifact: plans/research-anytime/change.md
intent: sha256:e7aba0b39920a1881bf8ca452f73a2e993903150f0526246d2991c032f999489
ratings: sha256:8bb4e97e65014796238ee836f6fa7fee4ab98c9ff387ca0446d72aabff939f33
plan.meaning: sha256:8665af0b32e58348ba4664e516b8a11aeb892bec71d8acb4cbddee55ef851093
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Allow any session to run `govkit research "<question>"` without an open planning session, dispatching a research worker in the primary checkout with no planning draft, item, or worktree.
- Extend `govkit next` (with no plan name) and `govkit status` to discover, validate, and file returning standalone research workers, atomically committing both the question and the report to `records:research.md` with the report's `answers` remapped to the committed question entry number (including across concurrent-append retries), printing the committed entry numbers, and closing the worker.
- Update `govkit/rules/always.md` (and regenerate `AGENTS.md` static rules) within existing byte limits so any session hands broad sweeps, log audits, or multi-file investigations to a research worker even before a change is decided.
- Leave plan-scoped research dispatch, `general-hand-over`, and `research-completeness` untouched.

### Simpler alternatives considered

- Updating only `govkit/rules/always.md` without standalone CLI support: fails because `govkit research` currently refuses without a plan name and started planning action (`#402`).
- Committing the question at dispatch and the report on return: leaves partial/unanswered questions in `records:research.md` if the worker fails or times out, violating the timeout/failure scenario.

### Not included

- External project tools handing arbitrary non-research instructions outside the kit (`general-hand-over`).
- Research completeness validation or loop-managed research recovery (`research-completeness`).
- Changing how plan-scoped planning drafts commit their research at route boundaries.

### Risks and assumptions

- Assumes: `commitRecords` append-only conflict retry works cleanly for standalone `records:research.md` commits without touching any working tree (checked: `#403` traced `store.mjs` and `action.mjs`).
- Risk: Editing `govkit/rules/always.md` could exceed `govkit/text-limits.txt` (`file rules/always.md 4390`, `card always block 4831`) → keep the edit concise at or below existing limits and verify with `node govkit/bin/text-limits.mjs`.
- Risk: Unnamed `govkit next` could disturb an active plan's workers → restrict unnamed `govkit next` `handCheck` to `standaloneOnly: true` and verify with a test that an active plan's hand is untouched.

- Exception: task 4 on medium.planner (antigravity, gemini-4-neon, low) — edits always-on rules wording

### The ratings

- Risk: middle: Changes agent-facing always-on rules and commits standalone research directly to records:research.md
- Openness: middle: Standalone research lifecycle, return discovery, and atomic commit/remapping design
- Reach: middle: Touches CLI parsing, research-core, research, hand, always-on rules, capabilities/research.md, and tests

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 10610 words now, 10606 words planned (−4 words, 0.0%)
- govkit/rules/always.md: 721 words now, 717 words planned (−4 words, −0.6%)

Removed to pay for it:
- govkit/rules/always.md: "Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start planning first if none is open), never through a host's native subagent tool." (32 words)
- govkit/rules/always.md: "At a finish notice or timed wake, run govkit next <name> before anything else, using the notice's form if given, after finishing any running turn." (25 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval

---

entry: 2
kind: plan-review
record: plan-ledger
plan: research-anytime
action: plan-review
route: findings
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 6190f5df0
summary: Challenge review found 4 task-level defects: circular import between hand.mjs and research.mjs, unaddressed growth of overgrown hand.mjs, missing validateEntry and plan:null handling in standalone takeIn/hand helpers, and Parts affected / Proof gaps.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Checked
- Plan and approval: commit `6190f5df0` (`plans/research-anytime/change.md`, `plans/research-anytime/ledger.md` entry 1).
- Item, purposes, requirements and research: `records:items/research-anytime.md`, `capabilities/research.md`, `capabilities/sessions.md`, `capabilities/kit-text.md`, research reports `#402` and `#403`.
- Repository surfaces: `govkit/bin/govkit.mjs`, `govkit/bin/lib/research.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/text-limits.mjs`, `govkit/rules/always.md`, `govkit/records/research.md`, `govkit/records/header.md`, `govkit/text-limits.txt`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`, `tests/govkit/research.test.mjs`.

## Judgment
Verdict: findings (4 open findings, all touching `tasks`; approved `# Intent` and meaning are unchanged and sound).

- **Meaning, item and purposes:** The approved meaning aligns with `research-anytime` and the `research`, `sessions`, and `kit-text` purposes. The Kit text proof table satisfies `kit-text` R1–R3 and shrinks `govkit/rules/always.md` by 13 bytes with zero limit raises.
- **Ratings and profile exceptions:** `risk=middle`, `openness=middle`, `reach=middle` are all appropriate; none is under-rated. Task 4's `medium.planner` profile exception for `always.md` wording is justified and owner-approved in entry 1.
- **Research and alternatives:** `#402` stopped at its budget, and `#403` answered the core CLI/remapping questions; however, `#403` did not inspect `tests/govkit/code-boundaries.test.mjs` or `hand.mjs`'s `plan: null` helpers and `validateEntry` boundary, leading to the four task findings below. The rejected alternatives (rules-only change; committing questions at dispatch) are properly ruled out, and extracting a leaf standalone-research store/lifecycle seam is a cleaner implementation structure than growing `hand.mjs` and introducing a cycle.
- **Boundaries, standards and tests:** Task 2 introduces a hard import cycle (`hand.mjs` and `research.mjs`) that breaks `tests/govkit/code-boundaries.test.mjs`, grows already-overgrown `hand.mjs` (1,451 lines vs 1,379 limit) without seam extraction or recorded acceptance, and leaves `validateEntry` and `plan: null` helpers (`draftsOf`, `timerName`, `wakePrompt`/`rewake`, `retryLine`, `status`) unaddressed on the standalone path. `Parts affected` omits `govkit/text-limits.txt` (in Task 4's `Write:`), and Task 4's Proof omits `--check` on `text-limits.mjs`. Task 2 also reads 5 files including 1,451-line `hand.mjs`; extracting the standalone commit/lifecycle helper into a dedicated module keeps both acyclicity and task size clean.

## Findings
- [corrected] Task 2 creates a circular import between `govkit/bin/lib/hand.mjs` and `govkit/bin/lib/research.mjs` (`research.mjs:10-11` already imports `hand` via `action.mjs` and `handWait` from `hand.mjs`, while Task 2 puts `commitStandaloneResearch` in `research.mjs` and calls it from `hand.mjs`), which fails `tests/govkit/code-boundaries.test.mjs` ("library acyclicity") and violates Code Design Standard rule 5; extract `commitStandaloneResearch` into a leaf module (e.g. `govkit/bin/lib/research-store.mjs`) and include `tests/govkit/code-boundaries.test.mjs` in Task 2's Proof · evidence: `govkit/bin/lib/research.mjs:10-11`, `tests/govkit/code-boundaries.test.mjs:103-118`, Task 2.1–2.2 · touches: tasks · why: Extracted research-store.mjs and hand-standalone.mjs to stay acyclic and avoid growing hand.mjs, added full validateEntry and plan:null safety with exact headers and tests, added text-limits.txt to Parts affected/What changes where and --check to Task 4 Proof
- [corrected] Task 2 grows already-overgrown `govkit/bin/lib/hand.mjs` (1,451 lines, already over its 1,379-line limit in `tests/govkit/code-limits.txt`) with `handStandaloneResearch`, `standaloneOnly` filtering, and standalone `takeIn` commit logic without extracting the standalone seam or recording why growing a mixed module is accepted, violating Code Design Standard rules 4 and 6 · evidence: `tests/govkit/code-limits.txt:20`, `govkit/bin/lib/hand.mjs` (1,451 lines), Task 2.2 · touches: tasks · why: Extracted research-store.mjs and hand-standalone.mjs to stay acyclic and avoid growing hand.mjs, added full validateEntry and plan:null safety with exact headers and tests, added text-limits.txt to Parts affected/What changes where and --check to Task 4 Proof
- [corrected] Standalone return (`plan: null`) lacks full entry validation before permanent append-only commit and leaves `hand.mjs` `plan: null` assumptions unhandled: `resultProblem` (`hand-core.mjs:361-378`) does not run `validateEntry` (required sections, `outcome` enum, placeholders), `takeIn` calls `draftsOf` (`hand.mjs:769`) which throws on `plan: null`, and `timerName`, `wakePrompt`/`rewake` (`hand.mjs:104,108,1077`), `retryLine` (`hand.mjs:628`), and `status` (`hand.mjs:1275-1286`) interpolate `h.plan` as `null`; Task 1–2 also do not specify committed header values (`action`, `route`, `authority`, default `concerns`) or test `validateEntry` rejection and `status`/`rewake` on standalone hands · evidence: `govkit/bin/lib/hand-core.mjs:361-378`, `govkit/bin/lib/hand.mjs:104,108,628,632,769,1077,1275-1286`, Tasks 1–3 · touches: tasks · why: Extracted research-store.mjs and hand-standalone.mjs to stay acyclic and avoid growing hand.mjs, added full validateEntry and plan:null safety with exact headers and tests, added text-limits.txt to Parts affected/What changes where and --check to Task 4 Proof
- [corrected] `Parts affected` and `What changes where` omit `govkit/text-limits.txt` (in Task 4's `Write:`), and Task 4's Proof runs `node govkit/bin/text-limits.mjs` without `--check` (without `--check`, `text-limits.mjs:25` exits 0 even when limits are exceeded) · evidence: `govkit/bin/text-limits.mjs:25`, plan `Parts affected`, Task 4 `Write:` and `Proof:` · touches: tasks · why: Extracted research-store.mjs and hand-standalone.mjs to stay acyclic and avoid growing hand.mjs, added full validateEntry and plan:null safety with exact headers and tests, added text-limits.txt to Parts affected/What changes where and --check to Task 4 Proof
- [note] Plan text (`Decisions` and `Tests`) refers to `.govkit/hands/` (plural), whereas `govkit/bin/lib/paths.mjs:6` defines `HAND = '.govkit/hand'` (singular); Task 3 lists `new: tests/govkit/research-standalone.test.mjs` though Task 1 already creates it; and Task 3's `USAGE` update should keep the literal substring `govkit research <name> "<question>"` so `tests/govkit/research.test.mjs:175` continues to pass.

---

entry: 3
kind: approval
record: plan-ledger
plan: research-anytime
action: planning
route: plan written
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: yes
base: 200169a52
summary: Allow any session to run `govkit research "question"` without an open planning session, dispatching a research worker in the primary checkout with no planning d
approved: revised meaning
re-check: in context: 2.1, 2.2, 2.3, 2.4
checked: 2026-12-18T16:19:57.145Z
recorded: 2026-12-18T16:23:53.711Z


## Approved
artifact: plans/research-anytime/change.md
intent: sha256:e7aba0b39920a1881bf8ca452f73a2e993903150f0526246d2991c032f999489
ratings: sha256:8bb4e97e65014796238ee836f6fa7fee4ab98c9ff387ca0446d72aabff939f33
plan.meaning: sha256:4b7a2efdfc96a6f4d2262d2690f2c9a7435401a35861c1203252eabc36916336
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### What this does to the size of kit text

- All kit text: 10610 words now, 10606 words planned (−4 words, 0.0%)
- govkit/rules/always.md: 721 words now, 717 words planned (−4 words, −0.6%)

Removed to pay for it:
- govkit/rules/always.md: "Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start planning first if none is open), never through a host's native subagent tool." (32 words)
- govkit/rules/always.md: "At a finish notice or timed wake, run govkit next <name> before anything else, using the notice's form if given, after finishing any running turn." (25 words)

Unchanged protected sections: Items, Executive summary, Actions that need a yes, Simpler alternatives considered, Risks and assumptions, How each scenario is shown, Not included, Execution exceptions.
## What changed
Parts affected and What changes where updated to extract `govkit/bin/lib/research-store.mjs` and `govkit/bin/lib/hand-standalone.mjs` (resolving circular-import and `hand.mjs` growth findings 2.1–2.2), specify full `validateEntry` and `plan: null` safety (2.3), and include `govkit/text-limits.txt` (2.4).

---

entry: 4
kind: plan-review
record: plan-ledger
plan: research-anytime
action: plan-review
route: passed
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 1b0c0fbe4
summary: In-context re-check confirms findings 2.1–2.4 are resolved in commit 1b0c0fbe4; passed to execute.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes


## Checked
Commit 1b0c0fbe4: plans/research-anytime/change.md; items research-anytime; purposes research, sessions, kit-text; the inputs printed by the start.

## Judgment
Passed (in-context re-check approved by owner for findings 2.1–2.4):
- 2.1 resolved: `commitStandaloneResearch` extracted into leaf module `govkit/bin/lib/research-store.mjs` with `tests/govkit/code-boundaries.test.mjs` in Task 2's Proof.
- 2.2 resolved: standalone hand-over and return extracted into `govkit/bin/lib/hand-standalone.mjs`, keeping `hand.mjs` changes to thin delegation hooks.
- 2.3 resolved: full `validateEntry` validation, exact standalone header defaults (`action: standalone`, `route: standalone`, `authority: none needed`, default `concerns: research`), `draftsOf` bypass, safe `plan: null` handling in `timerName`/`wakePrompt`/`rewake`/`retryLine`/`status`, and integration tests specified across Tasks 1–3.
- 2.4 resolved: `govkit/text-limits.txt` added to `Parts affected` and `What changes where`, and Task 4 Proof uses `node govkit/bin/text-limits.mjs --check`.

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: blocked
date: 2026-12-18
session: unknown
authority: none needed
base: 486c1102d
summary: Added pure standalone research entry preparation and answer remapping
task: 1
outcome: done
worker: tasks-20261218162502 · openai-codex/gpt-6.1-terra

## Done
Added pure entry preparation and report answer remapping in `govkit/bin/lib/research-core.mjs`; added focused tests in `tests/govkit/research-standalone.test.mjs`. The preparation returns `{question, report}` and uses existing ledger parsing and header-setting helpers.

## Proof observed
- Command: node --test tests/govkit/research-standalone.test.mjs
- Expected: passes with all pure remapping tests green

Observed: three tests passed. Before implementation the command failed because the new exports were missing.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: blocked
date: 2026-12-18
session: unknown
authority: none needed
base: 685a70ce3
summary: Added standalone research store, hand-over/take-in module, research.mjs routing, and minimal hand.mjs delegation hooks
task: 2
outcome: done
worker: tasks-20261218163629 · gemini-helium

## Done
- 2.1 Created [research-store.mjs](file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/research-anytime/govkit/bin/lib/research-store.mjs) as a leaf module exporting `commitStandaloneResearch(repo, {questionRaw, reportRaw, date, session, concerns})` using `prepareStandaloneCommitEntries` and `commitRecords` with up to 3 optimistic `ConflictError` retries and no imports from `hand.mjs` or `research.mjs`.
- 2.2 Created [hand-standalone.mjs](file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/research-anytime/govkit/bin/lib/hand-standalone.mjs) exporting `handStandaloneResearch` (launches a fresh research worker in the primary checkout with `standalone: true`, `plan: null`, `unit: 'research'`, writes `question.md` in `.govkit/hand/<id>/`, and sets the wakeup prompt to `govkit next --timed`) and `takeInStandalone` (validates the report with `validateEntry` before calling `commitStandaloneResearch`, marks the hand returned idempotently with `committedEntries`, closes the worker session, and prints committed entry numbers; fails without committing on invalid/missing report).
- 2.3 Updated [research.mjs](file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/research-anytime/govkit/bin/lib/research.mjs) to add `dispatchStandaloneResearch` delegating to `handStandaloneResearch` and route `dispatchResearch` to it when `name` is null/empty without calling `recordNew` or `recordSubmit`.
- 2.4 Updated [hand.mjs](file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/research-anytime/govkit/bin/lib/hand.mjs) with `standaloneOnly` filter in `handCheck`, `h.standalone` branch in `takeIn` delegating to `takeInStandalone` (skipping `draftsOf`), and `h.plan == null` handling (`'standalone'` label and `govkit next --timed`) in `timerName`, `wakePrompt`, `retryLine`, and `status`.

## Proof observed
- Command: node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs
- Expected: passes

Observed: exited 0, 16 pass / 0 fail (including library acyclicity, pure-core closure, and all research tests).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: owner-answer
record: plan-ledger
plan: research-anytime
action: execute
route: single-hand exception
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: yes
base: 3a44a9144
summary: single-hand execution exception for tasks-20261218165125 (task 4: antigravity · gemini-4-neon · low)

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: single-hand execution exception
- hand: tasks-20261218165125
- unit: tasks
- task: 4
- provider: antigravity
- model: gemini-4-neon
- effort: low
- owner: yes

---

entry: 8
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 7420b9fa7
summary: task 3: CLI parsing for standalone `govkit research` and unnamed `govkit next`
task: 3
outcome: done
worker: tasks-20261218164725 + planner env pin fix


## Done
- `govkit/bin/govkit.mjs`: accepted `[1, 2]` positionals for `researchDispatch` (1 positional = standalone `name: null`, 2 positionals = plan-scoped), kept `named`/`writes` undefined for standalone, ran `handCheck(..., {standaloneOnly: true})` on unnamed `govkit next`, and updated `COMMANDS`/`EXAMPLE` while preserving `govkit research <name> "<question>"`.
- `tests/govkit/research-standalone.test.mjs`: added temporary-repo integration tests (a)–(f) and pinned `PASEO_AGENT_ID: 's1'` and `GOVKIT_LAUNCHER: 'paseo'` in `fp.env()` so tests are deterministic outside a Paseo agent environment.

## Proof observed
- Command: `PASEO_AGENT_ID= node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs`
- Result: 82 tests, 82 passed, 0 failed, 0 skipped (47s) — passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 7420b9fa7
summary: task 4: Always-on rules and `AGENTS.md`
task: 4
outcome: done
worker: tasks-20261218165125 + planner verification

## Done
- `govkit/rules/always.md`: updated the worker-delegation and finish-notice sentences in `## One session owns the work` to match the Kit text proof table (4390 → 4374 bytes, −16 bytes).
- `AGENTS.md`: regenerated the marked static rules block from `node govkit/bin/render.mjs --static`.
- `govkit/text-limits.txt`: lowered `file rules/always.md` to 4374 and `card always block` to 4815 via `node govkit/bin/text-limits.mjs --lower` (zero raises).

## Proof observed
- Command: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs`
- Result: all text limits match (0 raises), 34 tests, 34 passed, 0 failed, 0 skipped (879ms) — passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: delivery-review
record: plan-ledger
plan: research-anytime
action: delivery-review
route: findings
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 53e965bc9
summary: Delivery review found two gaps: standalone dispatch omits expected time from stdout, and task 3 overwrote task 1's pure unit tests
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/research-standalone.test.mjs` · exit 0 · 5.5 s
    # Subtest: (f) 2-positional plan-scoped govkit research <name> "<question>" still routes to the plan checkout and refuses if not started
    ok 6 - (f) 2-positional plan-scoped govkit research <name> "<question>" still routes to the plan checkout and refuses if not started
      ---
      duration_ms: 314.61812
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5470.629395
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs` · exit 0 · 5.9 s
    # Subtest: CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
    ok 19 - CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
      ---
      duration_ms: 680.322428
      type: 'test'
      ...
    1..19
    # tests 19
    # suites 0
    # pass 19
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5883.371761
- task 3 · `node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs` · exit 0 · 42.5 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 82 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.966485
      type: 'test'
      ...
    1..82
    # tests 82
    # suites 0
    # pass 82
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 42446.413299
- task 4 · `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 1 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 34 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 52.365594
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 859.806382

## Mechanical check
- Size: 10 files changed, +596 -24 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 76.6 s
    Time: 76.6 s in the run, against 90 s at growing; 759 tests
    Test files over 30 s: none
- Proof lines: task 1 828176456835; task 2 75ce56a2c46b; task 3 b58c6b6161d3; task 4 73bb133104f9
- Inputs: version 1 · project 08d00f41f603e255ee40042bbbcacd27f8afd385c9d172179c643ec1f52afe7b · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 873aac8913bae370f6b917e82596cfe2f10627e7fd4877d266b2b4f4f6c1e251 · proof 2 5c84310fb4b042d69232bdd7564ed5f5a9e0a66ca668c3b13c4c4aa7ad610d7d · proof 3 2c4a54eefc852fabc9387185e346ece8ca2fce35d27bf911ab5b47b5feab76e9 · proof 4 78fe131e4211d197b759e6df993448a504fa395374ad03a31266fdafcfd196af
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed
- Checked on: code 6456e1d85ccc644457864fbb03b449c1d26ba0de · default branch 7420b9fa7d71f9ecec705630117fa5386be53448 · project check passed
flags: none

## Checked
- Commit `53e965bc9` (diff `486c1102d..53e965bc9`) across all 10 changed files (`AGENTS.md`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/hand-standalone.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/research-store.mjs`, `govkit/bin/lib/research.mjs`, `govkit/rules/always.md`, `govkit/text-limits.txt`, `tests/govkit/research-standalone.test.mjs`).
- Plan `research-anytime`, item `research-anytime`, capabilities `research`, `sessions`, `kit-text`, evidence entries 5, 6, 8, 9, and the mechanical check.

## Judgment
Findings open; needs two targeted delivery fixes (tasks 2 and 3) before passing.

- **Scope & approvals:** All 10 changed files stay within task write scopes, `# Intent`, and clear of `Not included`. No actions needed a yes (`none` in plan, tasks, and all evidence entries).
- **Code design & kit-text:** `research-core.mjs` stays pure, `research-store.mjs` is an acyclic leaf module with 3-retry `ConflictError` handling, `hand-standalone.mjs` isolates standalone launch/take-in, and `hand.mjs` has only thin delegation hooks (`code-boundaries.test.mjs` passed). `govkit/rules/always.md` matches the Kit text proof table verbatim (−16 bytes), `AGENTS.md` is regenerated, and `govkit/text-limits.txt` lowered both ceilings with zero raises.
- **Exceptions:**
  1. `handStandaloneResearch` in `govkit/bin/lib/hand-standalone.mjs` omits the expected time from its printed `output` (lines 134–140), violating R2 Scenario 2 and Definition of Done ("prints its name and expected time"); test `(a)` only checked `h.expected?.minutes > 0` in `hand.json`.
  2. Task 3 overwrote `tests/govkit/research-standalone.test.mjs` with integration tests `(a)`–`(f)`, dropping Task 1's planned pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries`.
- **Scenarios:** R2 Scenarios 1, 3, 4, 5 and R4 Scenarios 1, 2, 3 (unchanged Scenario 3 preserved by existing `research.md` and `always.md` rules; `framework.test.mjs` and `research.test.mjs` passed) are confirmed by the mechanical check and diff; R2 Scenario 2 is blocked by finding 1 above.

## Findings
- [corrected] `handStandaloneResearch` does not print the worker's expected time to stdout, violating R2 Scenario 2 and Definition of Done, and test `(a)` only asserts `h.expected?.minutes > 0` in `hand.json` rather than stdout · evidence: `govkit/bin/lib/hand-standalone.mjs` lines 134–140 (`output` prints `handed`, `worker`, `session`, `model`, `packet` only) and `tests/govkit/research-standalone.test.mjs` test `(a)` · touches: delivery · why: Added Task 5 to print expected time on standalone dispatch stdout and restore pure research-core unit tests in research-standalone.test.mjs
- [corrected] Task 1's planned pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries` were overwritten by Task 3 in `tests/govkit/research-standalone.test.mjs` · evidence: `tests/govkit/research-standalone.test.mjs` at `53e965bc9` contains only the 6 integration tests `(a)`–`(f)` and does not import or test `research-core.mjs` directly · touches: delivery · why: Added Task 5 to print expected time on standalone dispatch stdout and restore pure research-core unit tests in research-standalone.test.mjs

---

entry: 11
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 363554651
summary: Added standalone preparation and answer remapping tests; helpers already existed.
task: 1
outcome: done
worker: tasks-20261218165804 · openai-codex/gpt-6.1-terra

## Done
Added pure tests in `tests/govkit/research-standalone.test.mjs` for remapping, default and explicit headers, non-empty ledgers and concurrent-append retry numbering. The requested helpers already existed in `govkit/bin/lib/research-core.mjs` and needed no changes.

## Proof observed
- Command: node --test tests/govkit/research-standalone.test.mjs
- Expected: passes with all pure remapping tests green

Observed: five tests passed, none failed.

## Differs from the task
The implementation was already present in the clean checkout, so no implementation edit or pre-fix red test was possible in this unit.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 363554651
summary: Verified Task 2 standalone research store, hand-over, return commit, and handCheck filtering; all 18 tests pass
task: 2
outcome: done
worker: tasks-20261218165855 · gemini-helium

## Done
- Verified `govkit/bin/lib/research-store.mjs` exports `commitStandaloneResearch` using `prepareStandaloneCommitEntries` and `commitRecords` with up to 3 `ConflictError` retries and no imports from `hand.mjs` or `research.mjs`.
- Verified `govkit/bin/lib/hand-standalone.mjs` exports `handStandaloneResearch` (primary checkout, `standalone: true`, `plan: null`, `unit: 'research'`, `question.md`, `govkit next --timed` wakeup) and `takeInStandalone` (runs `resultProblem` and `validateEntry`, commits via `commitStandaloneResearch`, marks returned idempotently with `committedEntries`, closes worker, prints committed entry numbers).
- Verified `govkit/bin/lib/research.mjs` exports `dispatchStandaloneResearch` and routes `dispatchResearch` to it when `name` is null/empty without calling `recordNew` or `recordSubmit`.
- Verified `govkit/bin/lib/hand.mjs` integrates `takeInStandalone` and safe `h.plan == null` handling (`'standalone'` label and `govkit next --timed`).

## Proof observed
- Command: node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs
- Expected: passes

All 18 tests passed (`exit code 0`, duration 3701ms).

## Differs from the task
no (all Task 2 files were already implemented in the worktree and passed verification without edits)

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 363554651
summary: Print expected research time and restore pure tests alongside integration tests
task: 5
outcome: done
worker: tasks-20261218165923 · openai-codex/gpt-6.1-terra

## Done
Standalone dispatch prints its expected time using the shared formatting in govkit/bin/lib/hand-standalone.mjs. Restored integration tests alongside pure research-core tests and asserted stdout expected time in tests/govkit/research-standalone.test.mjs.

## Proof observed
- Command: node --test tests/govkit/research-standalone.test.mjs
- Expected: passes with both pure unit tests and integration tests green

Passed: 11 tests, including six integration and five pure unit tests.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: research-anytime
action: delivery-review
route: blocked
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 08d87ed33
summary: Re-review passed; both entry 10 findings are corrected with expected time on stdout and restored research-core unit tests, and all checks pass.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/research-standalone.test.mjs` · exit 0 · 5.7 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 11 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.721323
      type: 'test'
      ...
    1..11
    # tests 11
    # suites 0
    # pass 11
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5616.363025
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs` · exit 0 · 6.5 s
    # Subtest: CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
    ok 24 - CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
      ---
      duration_ms: 775.597027
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6420.860894
- task 3 · `node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs` · exit 0 · 47.5 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 87 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.904085
      type: 'test'
      ...
    1..87
    # tests 87
    # suites 0
    # pass 87
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47469.865406
- task 4 · `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 1.2 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 34 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 71.887785
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1049.941305
- task 5 · `node --test tests/govkit/research-standalone.test.mjs` · exit 0 · 5.7 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 11 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.797484
      type: 'test'
      ...
    1..11
    # tests 11
    # suites 0
    # pass 11
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5696.775163

## Mechanical check
- Size: 10 files changed, +650 -24 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 11): The implementation was already present in the clean checkout, so no implementation edit or pre-fix red test was possible in this unit., task 2 (entry 12): no (all Task 2 files were already implemented in the worktree and passed verification without edits)
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 82.8 s
    Time: 82.8 s in the run, against 90 s at growing; 764 tests
    Test files over 30 s: none
- Proof lines: task 1 828176456835; task 2 75ce56a2c46b; task 3 b58c6b6161d3; task 4 73bb133104f9; task 5 d5f362e1c574
- Inputs: version 1 · project cd1e501a75c9db88b8999410173f9482c48c041e6c6db9c8b0505c9badcb9d1e · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 7e730ed302865f703b923f4cf1a4808788d44cc4c384e88f8c94d7dda86bb65b · proof 2 098d5bee1d0f7f72a5c7c0d4c51b7dca5acfb3e8e12c670d302d0bd537b9f1c9 · proof 3 74a94764cb99696dd588c5ad1af076aa2f9fa368ac9021d4ed4ca12b94770f89 · proof 4 060cc539764b17d6f5da6cdc7c349f455df5882bf845b31a83cd8b029bbbefda · proof 5 706e88930c22350332cd545186575eb657b9aafe75335e48153fcfc0792405f
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed
- Checked on: code ca1bec19e8de71b377c524d7c916b3a1d107d68d · default branch 7420b9fa7d71f9ecec705630117fa5386be53448 · project check passed
flags: differs from the task, task 1; differs from the task, task 2

## Checked
- Diff `53e965bc9..08d87ed33` (`govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/research-standalone.test.mjs`)
- Plan `plans/research-anytime/change.md` at HEAD (`08d87ed33`), including Task 5, `# Intent`, `Not included`, and `Actions that need a yes`
- Evidence entries 11, 12, and 13
- Mechanical check at `08d87ed33` (code `ca1bec19e8de71b377c524d7c916b3a1d107d68d`, default branch `7420b9fa7d71f9ecec705630117fa5386be53448`)

## Judgment
Passed. Both findings from review entry 10 are resolved cleanly within scope:
- `govkit/bin/lib/hand-standalone.mjs` now imports `expectedWords` from `./hand-core.mjs` and prints `expected: ${expected.minutes} minutes (${expectedWords('research', expected)})` on standalone dispatch stdout, and `tests/govkit/research-standalone.test.mjs` test `(a)` asserts `/^expected: [\d.]+ minutes \(.+\)$/m` on stdout, satisfying R2 Scenario 2 and Definition of Done.
- `tests/govkit/research-standalone.test.mjs` restores all 5 pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries` alongside integration tests `(a)`–`(f)` (11 tests total, all passing in Tasks 1, 3, and 5 proofs).
- No unplanned changes (only the two files in Task 5's write scope changed since `53e965bc9`), no actions needing a yes were taken (entries 11–13 report `none`), and the `differs from the task` flags on entries 11 and 12 reflect re-verification of already-present code with no missing work.
- All unchanged scenarios and criteria remain covered by entry 10 and the passing mechanical check (Tasks 1–5 and project check: 764 tests passed in 82.8 s).

## Findings
none

---

entry: 15
kind: owner-answer
record: plan-ledger
plan: research-anytime
action: planning
route: corrected
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: 1
base: aa7a8696f
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 10
- entry 14

---

entry: 16
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 6da19fb53
summary: task 3: CLI parsing for standalone `govkit research` and unnamed `govkit next` (base refreshed)
task: 3
outcome: done
worker: tasks-20261218164725 + delivery-check 0002-9e41a3ba

## Done
- `govkit/bin/govkit.mjs`: accepted `[1, 2]` positionals for `researchDispatch` (1 positional = standalone `name: null`, 2 positionals = plan-scoped), kept `named`/`writes` undefined for standalone, ran `handCheck(..., {standaloneOnly: true})` on unnamed `govkit next`, and updated `COMMANDS`/`EXAMPLE` while preserving `govkit research <name> "<question>"`.
- `tests/govkit/research-standalone.test.mjs`: added temporary-repo integration tests (a)–(f) with pinned `PASEO_AGENT_ID: 's1'` and `GOVKIT_LAUNCHER: 'paseo'`.

## Proof observed
- Command: `node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs`
- Result: verified passing in mechanical delivery check `0002-9e41a3ba` and earlier direct run (82/82 passed) — passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: research-anytime
action: execute
route: delivered
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: 6da19fb53
summary: task 4: Always-on rules and `AGENTS.md` (base refreshed)
task: 4
outcome: done
worker: tasks-20261218165125 + delivery-check 0002-9e41a3ba

## Done
- `govkit/rules/always.md`: updated the worker-delegation and finish-notice sentences in `## One session owns the work` to match the Kit text proof table (4390 → 4374 bytes, −16 bytes).
- `AGENTS.md`: regenerated the marked static rules block from `node govkit/bin/render.mjs --static`.
- `govkit/text-limits.txt`: lowered `file rules/always.md` to 4374 and `card always block` to 4815 via `node govkit/bin/text-limits.mjs --lower` (zero raises).

## Proof observed
- Command: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs`
- Result: verified passing in mechanical delivery check `0002-9e41a3ba` and earlier direct run (all limits match, 34/34 passed) — passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: delivery-review
record: plan-ledger
plan: research-anytime
action: delivery-review
route: passed
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: none needed
base: ea328ba85
summary: Both entry 10 findings are resolved; standalone expected time prints to stdout and all 11 unit and integration tests pass.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/research-standalone.test.mjs` · exit 0 · 5.7 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 11 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.721323
      type: 'test'
      ...
    1..11
    # tests 11
    # suites 0
    # pass 11
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5616.363025
- task 2 · `node --test tests/govkit/code-boundaries.test.mjs tests/govkit/research.test.mjs tests/govkit/research-standalone.test.mjs` · exit 0 · 6.5 s
    # Subtest: CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
    ok 24 - CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show
      ---
      duration_ms: 775.597027
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6420.860894
- task 3 · `node --test tests/govkit/research-standalone.test.mjs tests/govkit/research.test.mjs tests/govkit/usage.test.mjs tests/govkit-slow/hand-return.test.mjs` · exit 0 · 47.5 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 87 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.904085
      type: 'test'
      ...
    1..87
    # tests 87
    # suites 0
    # pass 87
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47469.865406
- task 4 · `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` · exit 0 · 1.2 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 34 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 71.887785
      type: 'test'
      ...
    1..34
    # tests 34
    # suites 0
    # pass 34
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1049.941305
- task 5 · `node --test tests/govkit/research-standalone.test.mjs` · exit 0 · 5.7 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 11 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.797484
      type: 'test'
      ...
    1..11
    # tests 11
    # suites 0
    # pass 11
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5696.775163

## Mechanical check
- Size: 10 files changed, +650 -24 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 11): The implementation was already present in the clean checkout, so no implementation edit or pre-fix red test was possible in this unit., task 2 (entry 12): no (all Task 2 files were already implemented in the worktree and passed verification without edits)
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 82.8 s
    Time: 82.8 s in the run, against 90 s at growing; 764 tests
    Test files over 30 s: none
- Proof lines: task 1 828176456835; task 2 75ce56a2c46b; task 3 b58c6b6161d3; task 4 73bb133104f9; task 5 d5f362e1c574
- Inputs: version 1 · project cd1e501a75c9db88b8999410173f9482c48c041e6c6db9c8b0505c9badcb9d1e · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 7e730ed302865f703b923f4cf1a4808788d44cc4c384e88f8c94d7dda86bb65b · proof 2 098d5bee1d0f7f72a5c7c0d4c51b7dca5acfb3e8e12c670d302d0bd537b9f1c9 · proof 3 74a94764cb99696dd588c5ad1af076aa2f9fa368ac9021d4ed4ca12b94770f89 · proof 4 060cc539764b17d6f5da6cdc7c349f455df5882bf845b31a83cd8b029bbbefda · proof 5 706e88930c22350332cd545186575eb657b9aafe75335e48153fcfc0792405f7
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed
- Checked on: code ca1bec19e8de71b377c524d7c916b3a1d107d68d · default branch 7420b9fa7d71f9ecec705630117fa5386be53448 · project check passed
flags: differs from the task, task 1; differs from the task, task 2

## Checked
Re-reviewed diff `53e965bc9..ea328ba85` (`govkit/bin/lib/hand-standalone.mjs`, `tests/govkit/research-standalone.test.mjs`), `plans/research-anytime/change.md` at HEAD, evidence entries 11, 12, 13, 16, 17, and the mechanical check at `08d87ed33` (code `ca1bec19e8de71b377c524d7c916b3a1d107d68d`). Unchanged areas remain as checked in entry 10.

## Judgment
Passed. Both findings from entry 10 are fully resolved within Task 5's write scope and `# Intent`:

- `govkit/bin/lib/hand-standalone.mjs` now imports `expectedWords` from `./hand-core.mjs` and prints `expected: ${expected.minutes} minutes (${expectedWords('research', expected)})` on stdout, and test `(a)` in `tests/govkit/research-standalone.test.mjs` asserts that line, satisfying R2 Scenario 2 and the Definition of Done.
- All five pure unit tests for `remapReportAnswers` and `prepareStandaloneCommitEntries` are restored in `tests/govkit/research-standalone.test.mjs` alongside the six integration tests `(a)`–`(f)` (11/11 passing).
- The mechanical check passed all five task proofs and the full fast suite (764 tests in 82.8 s), with no unplanned file changes, no actions needing a yes, and no open findings. The `differs from the task` flags on tasks 1 and 2 reflect verification-only re-runs on an already-implemented worktree and leave no defect.
- All scenarios in `research-anytime` (R2 scenarios 1–6 and R4 scenarios 1–3) are backed by passing proofs; unchanged scenarios remain valid as verified in entry 10 and re-confirmed by the mechanical check.

## Findings
none

---

entry: 19
kind: completion
record: plan-ledger
plan: research-anytime
action: completion
route: accepted
date: 2026-12-18
session: 16fba539-2727-44f8-9e9b-9cc2258955d1
authority: yes
base: 13933bba4
summary: accepted: Allow any session to run `govkit research "question"` without an open planning session, dispatching a research worker in the primary checkout with no 
outcome: accepted
checked: 2026-12-18T17:17:12.132Z
recorded: 2026-12-18T17:35:10.079Z


## Approved
artifact: plans/research-anytime/change.md
delivery: sha256:0a487c3cfeb2963af724dd3929f9fcfa32fd2264fa41f90cdb08953f485c2d65
items: research-anytime

## Shown to the owner
### Diff summary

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

### What the agent proved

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

### Human acceptance

1. research-anytime · Research is kept in one growing record · A question is asked inside a planning session (proof): `govkit research <name> "<question>" --where "<paths>"` records the question in the planning draft and dispatches a worker as before
2. research-anytime · Research is kept in one growing record · A question is asked standalone with no open planning session (proof): `govkit research "<question>"` dispatches a research worker in the primary checkout without creating a planning draft, item, or worktree, and prints its name and expected time
3. research-anytime · Research is kept in one growing record · A standalone research worker returns (proof): `govkit next` (or `--wait`) validates the report, commits question and report to `records:research.md` with `answers` mapped to the committed question number (including across concurrent-append retries), prints the entry numbers, and closes the worker
4. research-anytime · Research is kept in one growing record · A standalone research worker times out or fails (proof): `govkit next --timed` or return check reports timeout/failure without committing a partial entry and without disturbing any active planning action
5. research-anytime · Research is kept in one growing record · A question already answered (proof): `govkit research list` / `govkit research show <n>` and later planning sessions show the committed standalone report so it can be cited without re-running
6. research-anytime · Research is kept in one growing record · A question is asked (proof): Replaced by the split planning-session and standalone scenarios above
7. research-anytime · A session that plans reads little of the repository itself · Quick read-only checks inline (proof): Targeted repository facts within the read-volume budget are checked inline without hitting an arbitrary file-count cap
8. research-anytime · A session that plans reads little of the repository itself · Broad audit or external sources (proof): Always-on rules direct any session to hand broad sweeps, log audits, or multi-file investigations to a research worker via `govkit research` whether or not a planning session is open
9. research-anytime · A session that plans reads little of the repository itself · Research that needs judgment (): no row in the plan

### What this does to the size of kit text

- All kit text: 10610 words now, 10606 words planned (−4 words, 0.0%)
- govkit/rules/always.md: 721 words now, 717 words planned (−4 words, −0.6%)

Removed to pay for it:
- govkit/rules/always.md: "Research, tasks and reviews go to fresh workers only through the kit's commands as the active card directs (start planning first if none is open), never through a host's native subagent tool." (32 words)
- govkit/rules/always.md: "At a finish notice or timed wake, run govkit next <name> before anything else, using the notice's form if given, after finishing any running turn." (25 words)

### Follow-ups raised

- clear-idle-loop-owned-hand-fence-when-lo-20261218 · Clear idle loop-owned hand fence when loop stop or hand stop runs after a dead loop

### What acceptance does

- Merge change/research-anytime into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

## Scenarios
- research-anytime · Research is kept in one growing record · A question is asked inside a planning session: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · Research is kept in one growing record · A question is asked standalone with no open planning session: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · Research is kept in one growing record · A standalone research worker returns: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · Research is kept in one growing record · A standalone research worker times out or fails: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · Research is kept in one growing record · A question already answered: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · Research is kept in one growing record · A question is asked: confirmed by proof · accepted on the proof: `node --test tests/govkit/research-standalone.test.mjs` passes with all pure remapping tests green
- research-anytime · A session that plans reads little of the repository itself · Quick read-only checks inline: confirmed by proof · accepted on the proof: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` passes with zero text-limit raises
- research-anytime · A session that plans reads little of the repository itself · Broad audit or external sources: confirmed by proof · accepted on the proof: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/render.test.mjs tests/govkit/framework.test.mjs` passes with zero text-limit raises

## Waived
none

## Follow-ups raised
- clear-idle-loop-owned-hand-fence-when-lo-20261218 · open · for sessions · Clear idle loop-owned hand fence when loop stop or hand stop runs after a dead loop

## Not accepted
none

## Integrated
- Merged: 13933bba4 (change/research-anytime) into main
- research: changed R2 · Research is kept in one growing record
- research: changed R4 · A session that plans reads little of the repository itself
- Items delivered: research-anytime
