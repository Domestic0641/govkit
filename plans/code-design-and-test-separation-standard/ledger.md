# Plan ledger: code-design-and-test-separation-standard

---

entry: 1
kind: approval
record: plan-ledger
plan: code-design-and-test-separation-standard
action: planning
route: plan written
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: yes
base: cc76b9247
summary: Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce sin
approved: meaning
checked: 2026-12-14T21:14:57.140Z
recorded: 2026-12-14T21:15:10.034Z


## Approved
The Meaning part of plans/code-design-and-test-separation-standard/plan.md as checked (fingerprint 701318fb6dfe).
## Shown to the owner
### How it will be built

- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Tighten `govkit/standards/testing.md` to forbid cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated failure output, while preserving its "Left out" boundaries.
- Deliver `code-design.md` just in time via `standardsFor()` to planning, plan review, task workers, and delivery review whenever a plan changes code or tests (zero always-on context bloat), and add one-sentence review triggers in `govkit/records/plan-ledger.md` backed by a new `review` capability requirement.
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Shipped standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard | `govkit/standards/testing.md` | 5 added sentences covering cross-module prose/layout pins, AST tests, boundary-only fakes, cross-test imports, test-file cohesion, and failure visibility |
| Review triggers | `govkit/records/plan-ledger.md` | 1 sentence added to `plan-review` template; 1 sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans; planning `## Standards` names `govkit standard code-design` |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` in `STANDARDS` and record exact new/raised byte limits |
| Tests | `tests/govkit/*.test.mjs` | Update pinned standard-name assertions; add pure unit tests for `standardsFor()` |

### Simpler alternatives considered

- Put all code-design rules inside `govkit/standards/testing.md` instead of adding `govkit/standards/code-design.md`: rejected because `testing.md` is already 6,770 bytes and only loads when `Tests` is not `none`, whereas code-design criteria apply to any code change (including refactors or projects without tests yet) and belong in their own ~2 KB standard alongside `testing.md` and `documentation.md`.
- Add new dedicated steps to `cards/planning.md`, `cards/plan-review.md`, and `cards/delivery-review.md`: rejected because `govkit/docs/placement.md` row 2 puts reviewer judgments in `records/plan-ledger.md` and row 5 puts work-specific criteria in `standards/code-design.md`; keeping cards untouched avoids card-size bloat across every action stage.
- Build a static dependency-graph or complexity-linter tool into govkit now: rejected as out of scope for this item and because govkit is language/platform agnostic; recorded as follow-up `language-agnostic-mechanical-enforcement-20261214` to plan language-agnostic ratchets and project check hooks separately.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` line 7 (`standards`) and `render.mjs` `standardNames()` automatically ship and expose any new `govkit/standards/*.md` file without manifest or command changes (checked: research `#288` inspected `install-manifest.txt:7`, `install.mjs:87-100`, `release.mjs:48-50`, `render.mjs:43-44`).
- Assumes: `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, task workers, and `delivery-review` (checked: read `hand.mjs:625-653` and research `#288`).
- Risk: Raising `text-limits.txt` and `start-limits.txt` lines could conflict with concurrent changes (such as `research-completeness`) at merge → `govkit/docs/placement.md` gives the exact merge resolution procedure (take default branch's list, lower, then re-apply this change's raised/new lines), and every raised/new limit requires the owner's explicit yes at completion under `kit-text` R2.
- Risk: Adding `'code-design'` to `standardsFor()` could include `code-design.md` in a non-code change that only edits a `.json` or `.yaml` config file → acceptable minor overhead (~2 KB) compared to the risk of missing a code file in an unfamiliar language extension; pure `.md`/`.txt` doc/kit-text plans remain excluded.
- Risk: Adding a standard without a live check could leave agent compliance unverified → per `govkit/docs/placement.md` ("A live check follows `standards/live-check.md` when the text changes what an agent does"), execution will include a live-check verification or confirm whether the review trigger fires cleanly.

### The ratings

- Risk: middle: Adds a new shipped standard, edits testing.md and plan-ledger.md, extends standardsFor() and text-size.mjs, and raises exact kit-text limits.
- Openness: high: Designed a minimum-viable standard and just-in-time delivery mechanism from comprehensive literature, agentic-framework, and dagster-etl research with explicit architectural trade-offs.
- Reach: high: Touches shipped standards, review templates, capability review.md, standard delivery plumbing, and governs govkit and every hosted project.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 12280 words now, 12747 words planned (+467 words, +3.8%)
- govkit/standards/code-design.md: 0 words now, 298 words planned (+298 words, new)
- govkit/standards/testing.md: 1161 words now, 1281 words planned (+120 words, +10.3%)
- govkit/records/plan-ledger.md: 1300 words now, 1349 words planned (+49 words, +3.8%)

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
## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- project-check-ran-493-9-s-against-the-36-20261214 · Project check ran 493.9 s against the 360 s expected time (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: plan-review
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: da49fb33b
summary: Challenge-level plan review found six open findings (missing promised live-check task, kit-text R1 duplication and R3 unproved text/headings, incomplete Task 1 proof, slow multi-file Task 3 proof, and standardsFor path-parsing edge cases) and confirmed ratings
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Packet inputs (`packet.1.md`–`packet.6.md`): `review` purpose, item `code-design-and-test-separation-standard`, `capabilities/review.md` (R1–R10), `capabilities/kit-text.md` (R1–R5), research reports `#288`–`#292`, full plan (Meaning and Tasks), `testing.md`, and `documentation.md`.
- Repository inspected directly at `da49fb33b35b2e08d9d354f1d1cf79f9e786ec4d` (clean worktree):
  - Approval entry 1 via `git show da49fb33b35b2e08d9d354f1d1cf79f9e786ec4d:plans/code-design-and-test-separation-standard/ledger.md` (confirmed Meaning fingerprint matches the plan as checked).
  - Rules, guides, cards, standards, and templates: `govkit/rules/ratings.md`, `govkit/rules/capabilities.md`, `govkit/docs/placement.md`, `govkit/docs/install-and-update.md`, `govkit/standards/testing.md`, `govkit/standards/documentation.md`, `govkit/standards/live-check.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `govkit/install-manifest.txt`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `govkit.yaml`, `tests/TESTING.md`, `AGENTS.md`.
  - Code and tests: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/start-inputs.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/release.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/records.test.mjs`, `tests/govkit/text-limits.test.mjs`, latest `plans/*/test-times.json`, and ratings precedent across `plans/*/plan.md`.

## Do the tasks carry the whole meaning and nothing more?
Not completely — four task-level gaps and one Meaning/Kit-text-proof gap were found:
- **Scenarios and `capabilities/review.md`:** Both item scenarios are mapped to Tasks 1–3 (`capabilities/review.md` is correctly omitted from task `Write:` because `plan.mjs:803` protects `capabilities/` and `complete.mjs:100,388-393` applies `Added requirements` automatically at merge).
- **Missing promised live-check task (Finding 1):** `Risks and assumptions` states that per `govkit/docs/placement.md`, "execution will include a live-check verification or confirm whether the review trigger fires cleanly", and `govkit/standards/live-check.md` rule 7 requires a live check to be a task inside the plan with its real case, pass criterion, run count, and cost cap. None of Tasks 1–3 performs a live check.
- **Unproved kit text and heading mismatch in Task 1 (Finding 3):** Task 1.2 adds a new `**Isolation, fakes and test files.**` lead-in to `govkit/standards/testing.md` that is missing from `## Kit text proof`; Task 1.1 says `code-design.md` mirrors `documentation.md` (which has `##` section headings) while using only the exact sentences in `## Kit text proof` (which has none).
- **Task 1 Proof incomplete (Finding 4):** Task 1 edits `code-design.md`, `testing.md`, and `plan-ledger.md`, but its Proof (`node govkit/bin/govkit.mjs standard code-design`) checks only Step 1.1 and does not verify that `plan-ledger.md` still parses cleanly as review templates (`tests/govkit/records.test.mjs`, ~0.7 s) or that `testing.md` renders.
- **Task 3 Proof is a slow multi-file suite (Finding 5):** Task 3's Proof chains `node govkit/bin/text-limits.mjs` with five whole test files, including `action-intent.test.mjs` (61.9 s, 60 tests) and `hand-rereview.test.mjs` (54.9 s, 27 tests) per the latest `plans/*/test-times.json` (~117 s total across >100 tests). Under `plan.md:122` and `plan-ledger.md:40-42`, a multi-file suite / long job is a finding; split or narrow the slow files with `--test-name-pattern`.
- **Task 2.1 `standardsFor()` specification gap (Finding 6):** `parseParts()` (`plan.mjs:639`) admits bare single-word backtick tokens (like `` `standards` ``, `` `plan-review` ``, `` `STANDARDS` `` — all in this plan's own `Parts affected`) with `folder: false`. Task 2.1 must pin `PATH.test(...)` (`plan.mjs:537`), handle `t.steps[].file` fallback for pre-`atomic-1` plans (`inputs.mjs:318`), clarify code-folder entries (`Write: \`src/foo/\``), and test these boundaries in Task 2.3.
- **`Where:` and `Parts affected`:** All tasks use `Where: a worker` (no `Where: here`). `Parts affected` covers every code, standard, template, limit, and test file touched, with one minor wording nit: bullet 9 omits `new:` before `tests/govkit/inputs.test.mjs` (confirmed missing on disk; Task 2.3 marks `new:`).

## Are the Tests and Documentation sections sound?
Mostly sound, with concrete adjustments needed to match the findings above:
- **Tests:** All five planned test files name their protected behaviour, regression risk, cheapest faithful method, and owning task, and respect `tests/TESTING.md` (Growing level; pure in-memory `inputs.test.mjs` for decision logic; updates only to already-pinned assertions in `render.test.mjs`, `action-intent.test.mjs`, `start-inputs.test.mjs`, `hand-rereview.test.mjs`). Checked `hand-rereview.test.mjs:73` (`p.length < 36000`): current `HPLAN` full review packet is ~20 KB, so adding ~2 KB `code-design.md` + ~1 KB edits stays well under 36 KB; note that Task 3.7 should verify both `# Code design standard` presence in full packets and absence / `` `govkit standard code-design` `` listing in bounded re-review packets (`hand-rereview.test.mjs:134,214,704`). Task 2.3 needs explicit cases for pure `.md`/`.txt` plans whose `Parts affected` backtick non-path identifiers (e.g. `` `plan-review` ``) and extensionless executable paths (e.g. `bin/govkit`) (Finding 6).
- **Documentation:** All three kit-text files (`code-design.md`, `testing.md`, `plan-ledger.md`) name file, reader, kind, point, and Task 1 per `govkit/standards/documentation.md` rule 6. However, `Kit text proof` has cross-file duplication violating `kit-text` R1 (Finding 2) and omits `**Isolation, fakes and test files.**` / clarifies no `##` headings violating `kit-text` R3 (Finding 3). Two minor repo docs outside the kit release (`AGENTS.md:120-121` and `govkit/docs/placement.md:38`) will become slightly stale when `code-design.md` ships (recorded as a note and follow-up).

## Are the stated risks true, and what was left out?
Tested every stated assumption and risk against the repository:
- **Assumes `install-manifest.txt:7` (`standards`) and `render.mjs:43-44` (`standardNames`) auto-ship and expose `code-design.md`:** True. Verified in `install-manifest.txt:7`, `install.mjs:86-100` (recursive folder walk), `release.mjs:48-50`, and `render.mjs:43-44`.
- **Assumes `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, workers, and `delivery-review`:** True. Also verified `level.mjs:158` uses `standardsFor(out)`.
- **Risk of `text-limits.txt` / `start-limits.txt` merge clash & owner yes under `kit-text` R2:** Partly incomplete — **important omission found**. Checked `govkit/bin/lib/text-size.mjs:219` and `govkit/bin/lib/complete.mjs:284,397`: `changesBetween()` diffs **only** `LIST_PATH` (`govkit/text-limits.txt`), NOT `govkit/start-limits.txt`. Because Task 2.2 and Task 3.1 raise 6 of the 7 `start-limits.txt` entries, `govkit start completion` and `route completion accepted` will NOT automatically report or gate those `start-limits.txt` raises. The planner must manually list all raised `start-limits.txt` entries (old and new bytes) in the completion ask to keep `kit-text` R2 true (note recorded; kit fix offered as a follow-up).
- **Risk of `standardsFor()` over-matching `.json`/`.yaml` config edits:** True and minor (~2 KB). Left out: the symmetric false-positive risk from bare backticked identifiers in `parseParts()` (`plan.mjs:639`) and false-negative risk from code-folder-only or pre-`atomic-1` plans when `Tests: none` (Finding 6).
- **Risk of unverified agent compliance without a live check:** True, and its stated mitigation ("execution will include a live-check verification") is **not backed by any task** (Finding 1).
- **Left out (context cost on worker packets):** Appending `code-design.md` (~2 KB) and expanded `testing.md` (~7.5 KB) wholesale in `render.mjs:199` raises `card worker review` from 12,661 bytes to ~15.5 KB for every code/test worker packet (including small mechanical tasks). Acceptable for this first version, worth watching in delivery review.

## Can the tasks deliver the meaning and serve the purposes?
Once Findings 1–6 are settled, yes — the approach delivers the item and serves `review`'s purpose:
- **Item & `review` purpose:** Adds a concise shipped code-design standard, tightens `testing.md` against cross-module prose/layout pinning and test-coupling patterns, delivers `code-design.md` just in time via `standardsFor()`, and adds review triggers in `plan-ledger.md` backed by `review` R11. All three taken-up follow-ups (`a-code-design-standard-ownership-of-stat-20261207`, `record-refactoring-and-code-design-princ-20261214`, `code-test-separation-principles-and-temp-20261214`) are addressed.
- **Untouched `review` requirements (R1, R2, R4–R10):** All stay true. Adding `review` R11 brings `capabilities/review.md` to 10 live requirements (within `rules/capabilities.md` rule 6). The new `testing.md` sentences sit above the `**Start: every project with tests.**` binding paragraph, so R10 binds them automatically at every level.
- **`kit-text` requirements (R1–R5):** Currently **not** fully satisfied until Findings 2 and 3 are fixed:
  - R1 ("Text said in two places"): `code-design.md` rule 2 duplicates `testing.md:9` (pure decisions / edge I/O), and `code-design.md` rules 7 and 9 repeat almost verbatim the review trigger text and 5-item finding list added to `plan-ledger.md` (Finding 2). Also `testing.md`'s tail-truncation clause overlaps `review` R4's built check formatter unless scoped explicitly to project-owned test runners (noted).
  - R2: Satisfied only if the planner manually presents `start-limits.txt` raises alongside `text-limits.txt` at completion (noted above).
  - R3: `**Isolation, fakes and test files.**` (and any `##` headings in `code-design.md`) must appear in `## Kit text proof` (Finding 3).
  - R4 and R5: Satisfied; `start-inputs.mjs:173` adds one concise pointer line and `standardsFor()` loads `code-design.md` conditionally.

## Is the research enough to judge the approach?
Yes. Research reports `#288`–`#292` cover all three dimensions required by the owner's authority (`#288` exact repository surfaces, limits, and standard/release plumbing; `#289` and `#291` primary software-design, TDD/GOOS/Ports-and-Adapters, and agentic-alignment literature including IFScale/AgentIF; `#290` and `#292` direct static + archived-plan/review causal investigation of `/home/ubuntu/Dev/dagster-etl`, including the `release/guided/` natural experiment). Every key architectural decision in the Meaning rests on those reports, with limits and confidence levels honestly stated (`#292` properly flags the short post-acceptance window for `guided/`). No key research question was left unasked; the only repo surface `#288` did not check was `text-size.mjs:219` (`changesBetween` ignoring `start-limits.txt`), caught here by direct code inspection.

## Is there a better way the plan did not list?
Tested the three listed alternatives and weighed two unlisted ones against the repository (`placement.md`, `inputs.mjs`, `render.mjs`, `plan-ledger.md`, `testing.md`):
- **Listed alternatives:** Keeping `code-design.md` separate from `testing.md` (so it loads on code changes with `Tests: none` without bloating `testing.md`), placing review triggers in `plan-ledger.md` instead of new card steps (`placement.md` row 2), and deferring cross-language mechanical checks to `language-agnostic-mechanical-enforcement-20261214` are all well-justified.
- **Unlisted alternative 1 — Put code-design criteria in a shared rule (`govkit/rules/code-design.md`, `placement.md` row 6) instead of a standard (row 5):** Rejected as worse, because `placement.md` row 5 precedes row 6: doc-only and kit-text-only changes do not need code-design rules, and a rule attached to cards would load on every change instead of conditionally via `standardsFor()`.
- **Unlisted alternative 2 — Deduplicate `testing.md:9` and `plan-ledger.md` rather than adding pure net growth:** Better within the same architecture (Finding 2). Moving the pure-decision/edge-I/O rule's single source to `code-design.md` rule 2 and shortening `testing.md:9` to a brief pointer (and keeping the 5-item finding list once instead of repeating it in both `code-design.md` rule 9 and `plan-ledger.md`) cuts kit-text growth while keeping the exact same enforcement surface.
- **What would make the approach fail:** (1) Passive prose without verification — `#290`/`#292` showed `dagster-etl`'s written cross-test-import rule failed 57 times without active review/checks, so skipping the promised live check (Finding 1) leaves agent adherence unproven; (2) `standardsFor()` path-parsing bugs causing false positives on markdown plans or false negatives on folder/legacy plans (Finding 6); (3) prompt bloat on task workers if `code-design.md` + `testing.md` grows beyond ~2 KB + ~7 KB without trimming duplicates.

## Is the plan's level right?
Yes — agree with all three ratings and the resulting path (`beyond`, `ask-first`, `challenge` plan review):
- **Risk: middle** (agree): Checked `govkit/rules/ratings.md` and precedent across `plans/*/plan.md` (`planning-redesign`, `starts-show-only-what-is-needed`, `simple-revision-no-extra-stop` are all `middle`). Changes stay on this branch until a separate explicit `govkit release` + `govkit update`, reverting undoes all of it, and unit/limit tests catch delivery-plumbing or limit regressions; the main risk is an ineffective or mis-scoped review trigger noticed only in later runs, which fits `middle` (not `high` like silent check-bypass or live external-project mutation).
- **Openness: high** (agree): The owner's request was genuinely open-ended across design/TDD literature, agentic alignment mechanisms, and `dagster-etl` root-cause investigation with many viable architectures.
- **Reach: high** (agree): Touches shipped standards, review templates, `capabilities/review.md`, `standardsFor()`/`start-inputs.mjs`/`text-size.mjs`, and governs govkit and every hosted project.
- **Route & research level:** `follows()` gives `beyond`, `ask-first`, `planReview: challenge`, `research: practice` (`LOWER(high, middle)`), and the plan exceeded that with `alternatives`-depth research. No rating is too low.

## What could be improved
- Fix `changesBetween()` in `govkit/bin/lib/text-size.mjs:219` (and its callers in `govkit/bin/lib/complete.mjs:284,397`) to diff both `govkit/text-limits.txt` and `govkit/start-limits.txt` — currently raises in `start-limits.txt` are not reported or gated at completion under `kit-text` R2 (target: `kit-text`).
- Update `AGENTS.md:120-121` (which lists only testing, documentation, and live checks under `standards/`) and `govkit/docs/placement.md:38` (which says standards load only when a plan's section for them is not `"none"`) to reflect `code-design.md` and its `standardsFor()` trigger (target: `kit-text`).

## Findings
- [corrected] Missing promised live-check task: `Risks and assumptions` states execution will include a live-check verification per `govkit/docs/placement.md`, and `govkit/standards/live-check.md` item 7 requires the live check to be a task inside the plan with its real case, pass criterion, run count, and cost cap, but Tasks 1–3 include no live-check task · evidence: plan `## Risks and assumptions` bullet 5 and `## Tasks` (Tasks 1–3); `govkit/standards/live-check.md:14-15`; `govkit/docs/placement.md:104-105` · touches: meaning (the reviewer said tasks) · why: Added Task 5 live check (1 setup + 3 counted runs, $1.00 cap) and documented its decision and pass criterion in the Meaning
- [corrected] Kit text proof violates `kit-text` R1 ("Text said in two places") by duplicating `govkit/standards/testing.md:9` in `code-design.md` rule 2 without removing or cross-referencing the existing copy, and by repeating nearly verbatim `code-design.md` rules 7 and 9 (including the 5-item delivery-review finding list) inside `govkit/records/plan-ledger.md` · evidence: `govkit/standards/testing.md:9`, plan `## Kit text proof` rows for `code-design.md` rules 2, 7, 9 and `plan-ledger.md`; `capabilities/kit-text.md` R1 · touches: meaning · why: Removed duplicated pure-decision sentence from testing.md:9 (moved to code-design.md rule 2) and trimmed plan-ledger.md triggers to point to standards without repeating criteria
- [corrected] Unproved kit text and heading ambiguity in Task 1 against `kit-text` R3: Task 1.2 adds `**Isolation, fakes and test files.**` to `govkit/standards/testing.md` without a row in `## Kit text proof`, and Task 1.1 tells the worker to match `govkit/standards/documentation.md`'s shape (which has `##` section headings) while using only the exact sentences in `## Kit text proof` (which has no `##` headings) · evidence: plan Task 1.1–1.2, `## Kit text proof`, `govkit/standards/documentation.md:5,20,27`, `capabilities/kit-text.md` R3 · touches: meaning (the reviewer said tasks) · why: Added Kit text proof rows for ## Core rules, ## Who does what, and **Isolation, fakes and test files.** so 100% of Task 1 kit text is proved
- [corrected] Task 1 Proof (`node govkit/bin/govkit.mjs standard code-design`) checks only Step 1.1 and does not verify Step 1.2 (`testing.md`) or Step 1.3 (`plan-ledger.md` template parsing/validation via `tests/govkit/records.test.mjs`, ~0.7 s) · evidence: plan Task 1 steps 1.1–1.3 and Proof line; `tests/govkit/records.test.mjs` · touches: tasks · why: Expanded Task 1 Proof to verify standard code-design, standard testing, and tests/govkit/records.test.mjs
- [corrected] Task 3 Proof is a multi-file suite running five whole test files including `action-intent.test.mjs` (61.9 s) and `hand-rereview.test.mjs` (54.9 s), totaling ~117 s across >100 tests, violating `plan.md:122` and `plan-ledger.md:40-42` (split Task 3 or narrow slow files with `--test-name-pattern`) · evidence: plan Task 3 Proof; latest `plans/*/test-times.json`; `govkit/records/plan.md:122`; `govkit/records/plan-ledger.md:40-42` · touches: tasks · why: Split Task 3 into fast Task 3 (text-limits, render, start-inputs) and narrowed Task 4 (action-intent and hand-rereview with --test-name-pattern)
- [corrected] Task 2.1 `standardsFor()` path-detection rule has false-positive and false-negative edge cases: `parseParts()` (`govkit/bin/lib/plan.mjs:639`) admits single-word backticked identifiers (like `` `standards` ``, `` `plan-review` ``, `` `STANDARDS` ``) with `folder: false`, so Task 2.1 must pin `PATH.test(...)` (`plan.mjs:537`), handle `t.steps[].file` fallback for pre-`atomic-1` plans (`inputs.mjs:318`), clarify code-folder entries (`Write: \`src/foo/\``), and add pure `.md`-with-identifiers and extensionless-script (`bin/govkit`) tests to Task 2.3 · evidence: `govkit/bin/lib/plan.mjs:537,630-643`; `govkit/bin/lib/inputs.mjs:318`; plan Tasks 2.1 and 2.3 · touches: tasks · why: Pinned PATH.test, pre-atomic-1 t.steps[].file fallback, non-doc folder rule, extensionless scripts, and doc-with-identifiers tests in Tasks 2.1 and 2.3
- [note] `govkit/bin/lib/text-size.mjs:219` (`changesBetween`) diffs only `govkit/text-limits.txt` and ignores `govkit/start-limits.txt`, so `complete.mjs:284,397` will not auto-print or gate the six raised `start-limits.txt` entries; at completion, present the `start-limits.txt` old/new sizes to the owner explicitly alongside `text-limits.txt` to satisfy `kit-text` R2 · evidence: `govkit/bin/lib/text-size.mjs:219`; `govkit/bin/lib/complete.mjs:284,397`
- [note] Minor wording cleanups: `Parts affected` bullet 9 omits `new:` before `tests/govkit/inputs.test.mjs` (Task 2.3 marks it `new:`); in `testing.md`'s 5th added sentence, clarify that full failure visibility without tail truncation binds project-owned test runners/harnesses so it does not restate `review` R4's built govkit check formatter; and Task 3.7 (`hand-rereview.test.mjs`) should verify both `# Code design standard` in full packets and its absence / `` `govkit standard code-design` `` listing in bounded re-review packets · evidence: plan `Parts affected` bullet 9, `Kit text proof` row 16, Task 3.7; `tests/govkit/hand-rereview.test.mjs:134,214,704`

---

entry: 3
kind: approval
record: plan-ledger
plan: code-design-and-test-separation-standard
action: planning
route: plan written
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: approve.
base: d0ac5de03
summary: Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce sin
approved: revised meaning
re-check: in context: 2.1, 2.2, 2.3
checked: 2026-12-14T21:24:02.071Z
recorded: 2026-12-14T21:26:55.063Z


## Approved
The Meaning part of plans/code-design-and-test-separation-standard/plan.md as checked (fingerprint f93be8b2e3c4).
## Shown to the owner
#### Executive summary

- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Tighten `govkit/standards/testing.md` to forbid cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated project test-runner output, while moving the pure-decision/I/O-edge sentence to `code-design.md` so it lives in one place (`kit-text` R1).
- Deliver `code-design.md` just in time via `standardsFor()` to planning, plan review, task workers, and delivery review whenever a plan changes code or tests (zero always-on context bloat), add concise review triggers in `govkit/records/plan-ledger.md` backed by a new `review` capability requirement, and verify the review trigger with a live check (1 setup run + 3 counted runs, $1.00 cost cap).
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

#### What changes where

| Part | Where | What changes |
|---|---|---|
| Shipped standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard | `govkit/standards/testing.md` | Removes duplicated pure-decision sentence (moved to `code-design.md`); adds 1 paragraph heading + 5 sentences covering cross-module prose/layout pins, AST tests, boundary-only fakes, cross-test imports, test-file cohesion, and project runner failure visibility |
| Review triggers | `govkit/records/plan-ledger.md` | 1 concise trigger sentence added to `plan-review` template; 1 concise trigger sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios (integrated at completion) |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans; planning `## Standards` names `govkit standard code-design` |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` in `STANDARDS` and record exact new/raised byte limits |
| Tests & live check | `tests/govkit/*.test.mjs` and live check task | Update pinned standard-name/packet assertions; add pure unit tests for `standardsFor()`; run 1 setup + 3 counted live-check runs ($1.00 cap) |

#### Actions that need a yes

- none: all edits stay on `change/code-design-and-test-separation-standard` in this repository, with no deletions outside the branch, no external-project writes, no pushes outside the kit's merge flow, no software installs, and no production/Windows actions. (New/raised lines in both `govkit/text-limits.txt` and `govkit/start-limits.txt` will be presented for the owner's explicit yes at completion per `kit-text` R2.)

#### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` line 7 (`standards`) and `render.mjs` `standardNames()` automatically ship and expose any new `govkit/standards/*.md` file without manifest or command changes (checked: research `#288` inspected `install-manifest.txt:7`, `install.mjs:87-100`, `release.mjs:48-50`, `render.mjs:43-44`).
- Assumes: `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, task workers, and `delivery-review` (checked: read `hand.mjs:625-653` and research `#288`).
- Risk: Raising `text-limits.txt` and `start-limits.txt` lines could conflict with concurrent changes (such as `research-completeness`) at merge, and `changesBetween()` currently reports only `text-limits.txt` → `govkit/docs/placement.md` gives the merge resolution procedure, and at completion both `text-limits.txt` and `start-limits.txt` old/new sizes will be presented for the owner's explicit yes under `kit-text` R2.
- Risk: Adding `'code-design'` to `standardsFor()` could include `code-design.md` in a non-code change that only edits a `.json` or `.yaml` config file → acceptable minor overhead (~2 KB) compared to the risk of missing a code file in an unfamiliar language extension; pure `.md`/`.txt` doc/kit-text plans remain excluded.
- Risk: Adding a standard without a live check could leave agent compliance unverified → Task 5 runs a bounded live check (1 setup + 3 counted runs, $1.00 cap) per `standards/live-check.md` to verify the fresh delivery reviewer catches both scenarios.

#### How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| code-design-and-test-separation-standard | Code and tests follow the code-design and test-separation standard | Duplicated boundary or mixed concerns | Planning, task workers, and plan/delivery reviews receive the shipped code-design standard on code/test changes, and a plan or delivery that duplicates a boundary owner or mixes new decision logic into I/O without a stated reason is raised as a review finding before merge (verified in the Task 5 live check). | owner |
| code-design-and-test-separation-standard | Code and tests follow the code-design and test-separation standard | Integration test pins another module's prose or layout | The testing standard explicitly forbids integration tests from pinning another module's prose, blank lines, or incidental layout, and plan/delivery reviews raise such assertions as a finding so they are narrowed to the test's own contract (verified in the Task 5 live check). | owner |

### What this does to the size of kit text

- All kit text: 12280 words now, 12717 words planned (+437 words, +3.6%)
- govkit/standards/code-design.md: 0 words now, 311 words planned (+311 words, new)
- govkit/standards/testing.md: 1161 words now, 1257 words planned (+96 words, +8.3%)
- govkit/records/plan-ledger.md: 1300 words now, 1330 words planned (+30 words, +2.3%)

Removed to pay for it:
- govkit/standards/testing.md: "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." (31 words)

Unchanged protected sections: Items, Simpler alternatives considered, Not included.
## What changed
Revised Meaning to settle plan-review findings 2.1–2.3: (1) deduplicated kit text under `kit-text` R1 by moving the pure-decision sentence from `testing.md:9` into `code-design.md` rule 2 and trimming `plan-ledger.md` review triggers to point to the standards without repeating criteria; (2) added `Kit text proof` rows for all section headings and paragraph lead-ins (`## Core rules`, `## Who does what`, `**Isolation, fakes and test files.**`); (3) added the Task 5 live-check decision, run count (1 setup + 3 counted runs), pass criterion, and $1.00 cost cap per `standards/live-check.md`; (4) refined the `standardsFor()` path-detection decision for `PATH.test`, pre-`atomic-1` `t.steps[].file`, and non-doc folders.

## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- project-check-ran-493-9-s-against-the-36-20261214 · Project check ran 493.9 s against the 360 s expected time (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: plan-review
route: passed
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 887268826
summary: Recheck confirmed all six plan-review findings (2.1–2.6) and both notes are cleanly resolved in commit 887268826
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## What was corrected
- Finding 2.1: Added Task 5 live check (1 setup + 3 counted runs, $1.00 cost cap, realistic delivery-review fixture diff, 3-of-3 pass criterion) and documented the live-check decision in the Meaning, approved by the owner.
- Finding 2.2: Removed the duplicated pure-decision sentence from `govkit/standards/testing.md:9` (moved into `code-design.md` rule 2) and trimmed `govkit/records/plan-ledger.md` triggers to point to the standards without repeating criteria (`kit-text` R1).
- Finding 2.3: Added `Kit text proof` rows for `## Core rules`, `## Who does what`, and `**Isolation, fakes and test files.**` so 100% of Task 1 kit text is proved under `kit-text` R3.
- Finding 2.4: Expanded Task 1 Proof to run `node govkit/bin/govkit.mjs standard code-design`, `standard testing`, and `tests/govkit/records.test.mjs`.
- Finding 2.5: Split Task 3 into fast Task 3 (`text-limits.mjs`, `render.test.mjs`, `start-inputs.test.mjs`, `text-limits.test.mjs`) and narrowed Task 4 (`action-intent.test.mjs` and `hand-rereview.test.mjs` with `--test-name-pattern`).
- Finding 2.6: Pinned `PATH.test`, pre-`atomic-1` `t.steps[].file` fallback, non-doc folder rule, extensionless scripts, and pure `.md`-with-identifiers tests in Tasks 2.1 and 2.3.
- Notes 2.7–2.8: Noted `start-limits.txt` explicit owner presentation at completion, added `new:` before `tests/govkit/inputs.test.mjs` in `Parts affected`, clarified project test-runner scope in `testing.md`, and covered both full and bounded packets in Task 4.2.

## Checked against
Findings 2.1–2.6 and notes 2.7–2.8 in `plans/code-design-and-test-separation-standard/ledger.md` against commit `887268826` (`plans/code-design-and-test-separation-standard/plan.md`: Executive summary, Parts affected, What changes where, Kit text proof, Decisions, Risks and assumptions, How each scenario is shown, Tests, Documentation, Tasks 1–5).

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: def9c0124
summary: Authored code-design.md, updated testing.md, and added review triggers in plan-ledger.md
task: 1
outcome: done
worker: tasks-20261214212756 · gemini-4-neon

## Done
- Created `govkit/standards/code-design.md` (reader: planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects; point: policy and context defining the 5 core code-design rules and 4 "Who does what" duties so code and tests stay modular and separated) with the exact title, applicability line, `## Core rules` and `## Who does what` headings, and rules 1–9 from `## Kit text proof`.
- Updated `govkit/standards/testing.md` (reader: planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects; point: policy and context removing the duplicated pure-decision sentence moved to `code-design.md` and adding explicit rules forbidding cross-module prose/layout pinning, source/AST tests outside named structural contracts, internal/private-symbol mocking, test-only production hooks, cross-test imports, monolithic test files, and truncated project test-runner output) while keeping `**Left out.**` intact and placing `**Isolation, fakes and test files.**` above `**Start: every project with tests.**` so it binds at every level.
- Updated `govkit/records/plan-ledger.md` (reader: plan reviewer and delivery reviewer; point: policy/judgment prompts in review templates adding one concise review-trigger sentence under `plan-review`'s `## Are the Tests and Documentation sections sound?` and one under `delivery-review`'s `## Were the planned tests and documents made?` pointing to the code-design and testing standards).

## Proof observed
Ran `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs`: exited 0, printed `# Code design standard` (rules 1–9) and the updated `# Testing standard`, and `tests/govkit/records.test.mjs` passed 21/21 tests (0 failed, 574.79 ms) — passed.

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
plan: code-design-and-test-separation-standard
action: execute
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 8851491cf
summary: Delivered code-design just in time in standardsFor(), updated the planning Standards line, and added pure inputs.test.mjs coverage
task: 2
outcome: done
worker: tasks-20261214212925 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/inputs.mjs`: `standardsFor()` now returns `code-design` when `Tests` is not none or when `Parts affected`, task `Write:`, or pre-`atomic-1` `t.steps[].file` names a code path matching `PATH`, including non-doc folders and files not ending in `.md`/`.txt` (after stripping `new:`), with deterministic order and no duplicates; existing `testing` and `documentation` selection is preserved.
- `govkit/bin/lib/start-inputs.mjs`: planning `## Standards` now reads `Before changing code or tests, read \`govkit standard code-design\`. Before writing a Tests section that is not "none", read \`govkit standard testing\`. Before a Documentation section that is not "none", read \`govkit standard documentation\`.`
- `tests/govkit/inputs.test.mjs`: new pure in-memory tests of `standardsFor()` covering non-`none` `Tests`, `Tests: none` with `.mjs`/`.py`/`.ts`/`new: src/mod.js`/extensionless `bin/govkit`, pre-`atomic-1` step-file fallback, code folder `src/foo/`, doc folders, `null`, and pure `.md`/`.txt` plans with backticked single-word identifiers (`standards`, `plan-review`, `STANDARDS`).

## Proof observed
Ran `node --test tests/govkit/inputs.test.mjs`: exited 0 with all 7 tests passing (0 failed, 135 ms) — passed.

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
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 1d3ff4fce
summary: Added code-design to text-size tracking, updated exact file/card/start limits, and updated standard rendering and planning Standards tests
task: 3
outcome: done
worker: tasks-20261214213046 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/text-size.mjs`: added `code-design` to `STANDARDS` alongside `documentation` and `testing`.
- `govkit/text-limits.txt`: added `file standards/code-design.md 2105` and raised only the entries over their limits: `card delivery-review whole` 4429, `card execute whole` 3049, `card plan-review challenge` 4838, `card plan-review check` 3068, `card plan-review review` 4302, `card worker review` 15441, `file records/plan-ledger.md` 7777, `file standards/testing.md` 7444.
- `govkit/start-limits.txt`: raised only the entries over their limits: `start completion whole` 3777, `start delivery-review whole` 5497, `start execute whole` 3737, `start plan-review whole` 5989, `start planning intent` 8944, `start planning meaning` 8695, `start planning open` 7356.
- `tests/govkit/render.test.mjs`: standards card/whole assertions now cover `code-design`, `documentation`, and `testing`; pinned `standardNames(kit)` now `['code-design', 'documentation', 'live-check', 'testing']`.
- `tests/govkit/start-inputs.test.mjs`: planning intent and meaning `## Standards` assertions now include `govkit standard code-design`.

## Proof observed
Ran `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs`: text-limits exited 0 with no over/under/missing/stale entries; tests exited 0 with 49 passed, 0 failed — passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: cc307f424
summary: Updated the standard refusal message assertion and full/bounded packet assertions for code-design
task: 4
outcome: done
worker: tasks-20261214213136 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-intent.test.mjs`: updated both `govkit standard <unknown>` refusal assertions to expect the standards list `code-design, documentation, live-check, testing`.
- `tests/govkit/hand-rereview.test.mjs`: full worker review/execution packet assertions now expect `# Code design standard` where the plan changes code or tests; bounded re-review assertions (plan-review changed Meaning, delivery re-review, and bounded plan-review decision surface) now assert the `# Code design standard` body is omitted while `### Standards (not included)` lists `` `govkit standard code-design` ``.

## Proof observed
Ran `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs`: exited 0 with 1/1 action-intent test and 10/10 hand-rereview tests passing — passed.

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
plan: code-design-and-test-separation-standard
action: execute
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 5e97e0d3c
summary: Stopped Task 5 live check to re-open planning per owner direction to split testing.md into test design vs test-suite operations/tiering
task: 5
outcome: blocked
worker: tasks-20261214213252 · gemini-4-neon

## Done
- Stopped Task 5 live check (`tasks-20261214213252`) before completion after owner chose option 2 ("Re-open this change to split `testing.md` before finishing").

## Proof observed
not verified: Task 5 was stopped per owner direction to revise the plan and split `govkit/standards/testing.md` before running the final live check.

## Differs from the task
Stopped mid-run at owner direction to split `testing.md` in this change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Owner chose to split `govkit/standards/testing.md` into test design vs test-suite operations/tiering before finishing this change · evidence: owner message ("2") · touches: meaning · why: Revised Meaning and added Tasks 6-7 to split testing.md into test design (testing.md) and suite operations/tiering (test-operations.md) with just-in-time loading

---

entry: 10
kind: approval
record: plan-ledger
plan: code-design-and-test-separation-standard
action: planning
route: plan written
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: yes
base: 43ebdc654
summary: Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce sin
approved: revised meaning
re-check: in context: 9.1
checked: 2026-12-14T21:39:58.289Z
recorded: 2026-12-14T21:43:29.711Z


## Approved
The Meaning part of plans/code-design-and-test-separation-standard/plan.md as checked (fingerprint 9908de9ca00f).
## Shown to the owner
#### Executive summary

- Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project enforce single-owner boundaries, pure decisions with thin I/O shells, deep narrow interfaces, conditional seam extraction before growing mixed modules, and project-native structural tests.
- Split `govkit/standards/testing.md` into two focused standards: `testing.md` (~4 KB, test design & separation, forbidding cross-module prose/layout pinning, internal/private-symbol mocking, test-only production hooks, cross-test-module imports, monolithic test files, and truncated project test-runner output) and `govkit/standards/test-operations.md` (~3.5 KB, suite operations, lanes, budgets, broad runs, and `Start`/`Growing`/`Large` tiering), moving the pure-decision sentence to `code-design.md` (`kit-text` R1).
- Deliver `code-design.md` just in time via `standardsFor()` whenever a plan changes code or tests, `testing.md` when `Tests` is not `none`, and `test-operations.md` only when a plan touches test lanes, budgets, broad runs, or testing levels (cutting ordinary worker/review packet size below `main`), add concise review triggers in `govkit/records/plan-ledger.md`, and verify the review trigger with a live check (1 setup run + 3 counted runs, $1.00 cost cap).
- Leaves out refactoring govkit's existing modules/slow tests (`kit-logic-testable-in-memory`) and built-in mechanical enforcement tooling (recorded as open follow-up `language-agnostic-mechanical-enforcement-20261214` to plan separately while keeping govkit language-agnostic).

#### What changes where

| Part | Where | What changes |
|---|---|---|
| Code-design standard | `new: govkit/standards/code-design.md` | New ~2 KB standard with 5 core rules and 4 "Who does what" duties |
| Testing standard (design) | `govkit/standards/testing.md` | Shrinks to ~4 KB of pure test design & separation; removes pure-decision sentence (to `code-design.md`) and 9 suite-operations/tiering paragraphs (to `test-operations.md`); adds 5 test-separation sentences |
| Test operations standard | `new: govkit/standards/test-operations.md` | New ~3.5 KB standard holding the 9 suite-operations, lane, budget, broad-run, and `Start`/`Growing`/`Large` tiering paragraphs moved from `testing.md` |
| Testing guide template | `govkit/records/testing-guide.md` | Points line 1 comment to `test-operations.md` alongside `testing.md` |
| Review triggers | `govkit/records/plan-ledger.md` | 1 concise trigger sentence added to `plan-review` template; 1 concise trigger sentence added to `delivery-review` template |
| Capability spec | `capabilities/review.md` | Add R11 *Code and tests follow the code-design and test-separation standard* and its 2 scenarios (integrated at completion) |
| Just-in-time delivery | `govkit/bin/lib/inputs.mjs`, `start-inputs.mjs` | `standardsFor()` selects `code-design` for code/test plans and `test-operations` only for suite/lane/tiering plans; planning `## Standards` names all four |
| Size tracking | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt` | Include `'code-design'` and `'test-operations'` in `STANDARDS` and record exact new/lowered/raised byte limits |
| Tests & live check | `tests/govkit/*.test.mjs` and live check task | Update pinned standard-name/packet assertions; add pure unit tests for `standardsFor()`; run 1 setup + 3 counted live-check runs ($1.00 cap) |

#### Simpler alternatives considered

- Keep all test-design and test-suite-tiering rules in one 7.4 KB `govkit/standards/testing.md`: rejected at owner direction because ordinary task workers writing unit tests do not need `Growing`/`Large` tiering or lane-migration rules; splitting into `testing.md` (~4 KB) and `test-operations.md` (~3.5 KB) cuts ordinary worker/review packet context roughly in half and gives each standard one coherent concern.
- Add new dedicated steps to `cards/planning.md`, `cards/plan-review.md`, and `cards/delivery-review.md`: rejected because `govkit/docs/placement.md` row 2 puts reviewer judgments in `records/plan-ledger.md` and row 5 puts work-specific criteria in standards; keeping cards untouched avoids card-size bloat across every action stage.
- Build a static dependency-graph or complexity-linter tool into govkit now: rejected as out of scope for this item and because govkit is language/platform agnostic; recorded as follow-up `language-agnostic-mechanical-enforcement-20261214` to plan language-agnostic ratchets and project check hooks separately.

#### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` line 7 (`standards`) and `render.mjs` `standardNames()` automatically ship and expose any new `govkit/standards/*.md` file without manifest or command changes (checked: research `#288` inspected `install-manifest.txt:7`, `install.mjs:87-100`, `release.mjs:48-50`, `render.mjs:43-44`).
- Assumes: `hand.mjs:625` and `action.mjs:787` already pass `standardsFor(planText)` into `plan-review`, `execute`, task workers, and `delivery-review` (checked: read `hand.mjs:625-653` and research `#288`).
- Risk: Raising `text-limits.txt` and `start-limits.txt` lines could conflict with concurrent changes (such as `research-completeness`) at merge, and `changesBetween()` currently reports only `text-limits.txt` → `govkit/docs/placement.md` gives the merge resolution procedure, and at completion both `text-limits.txt` and `start-limits.txt` old/new sizes will be presented for the owner's explicit yes under `kit-text` R2.
- Risk: Adding `'code-design'` to `standardsFor()` could include `code-design.md` in a non-code change that only edits a `.json` or `.yaml` config file → acceptable minor overhead (~2 KB) compared to the risk of missing a code file in an unfamiliar language extension; pure `.md`/`.txt` doc/kit-text plans remain excluded.
- Risk: Adding a standard without a live check could leave agent compliance unverified → Task 5 runs a bounded live check (1 setup + 3 counted runs, $1.00 cap) per `standards/live-check.md` to verify the fresh delivery reviewer catches both scenarios against the final split standards.

### What this does to the size of kit text

- All kit text: 12280 words now, 12787 words planned (+507 words, +4.1%)
- govkit/standards/code-design.md: 0 words now, 311 words planned (+311 words, new)
- govkit/standards/testing.md: 1161 words now, 692 words planned (−469 words, −40.4%)
- govkit/standards/test-operations.md: 0 words now, 633 words planned (+633 words, new)
- govkit/records/testing-guide.md: 299 words now, 301 words planned (+2 words, +0.7%)
- govkit/records/plan-ledger.md: 1300 words now, 1330 words planned (+30 words, +2.3%)

Removed to pay for it:
- govkit/standards/testing.md: "**Who runs what, and when.** … every change waits for it." (53 words)
- govkit/standards/testing.md: "**What the owner decides.** … change the project's level." (66 words)
- govkit/standards/testing.md: "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." (31 words)
- govkit/standards/testing.md: "**Large tests.** … a change adds no other." (63 words)
- govkit/standards/testing.md: "**Slow and flaky tests.** … rerun until it passes." (34 words)
- govkit/standards/testing.md: "**The testing guide.** … govkit/records/testing-guide.md." (56 words)
- govkit/standards/testing.md: "**Broad runs.** … and record why." (42 words)
- govkit/standards/testing.md: "**Start: every project with tests.** … in case it is needed." (123 words)
- govkit/standards/testing.md: "**Growing.** … watched as a trend." (90 words)
- govkit/standards/testing.md: "**Large.** … under way a grace period." (86 words)
- govkit/records/testing-guide.md: "terms and level rules are in govkit/standards/testing.md." (7 words)

Unchanged protected sections: Items, Actions that need a yes, How each scenario is shown, Not included.
## What changed
Per owner direction (finding 9.1), split `govkit/standards/testing.md` into two focused standards: `govkit/standards/testing.md` (~4 KB, test design and separation) and `new: govkit/standards/test-operations.md` (~3.5 KB, suite operations, lanes, budgets, broad runs, and `Start`/`Growing`/`Large` tiering), updated `govkit/records/testing-guide.md` line 1 to point to both, extended `standardsFor()` to load `test-operations` only when a plan touches test lanes/levels/budgets, updated `Kit text proof` with the exact move rows, and added Tasks 6 and 7 before running the Task 5 live check.

## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- project-check-ran-493-9-s-against-the-36-20261214 · Project check ran 493.9 s against the 360 s expected time (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

---

entry: 11
kind: plan-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: plan-review
route: passed
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 7437556ed
summary: Recheck confirmed finding 9.1 (testing.md split into testing.md and test-operations.md) is cleanly proved and tasked in commit 7437556ed
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## What was corrected
- Finding 9.1: Split `govkit/standards/testing.md` into `testing.md` (test design & separation, −40.4%) and `new: govkit/standards/test-operations.md` (9 suite-operations/tiering paragraphs moved verbatim), updated `govkit/records/testing-guide.md` line 1 to reference both, extended `standardsFor()` to load `test-operations` only when touching test lanes/levels/budgets, added exact `Kit text proof` remove/add rows for every moved/added sentence, and added Tasks 6 and 7 ahead of the Task 5 live check.

## Checked against
Finding 9.1 in `plans/code-design-and-test-separation-standard/ledger.md` against commit `7437556ed` (`plans/code-design-and-test-separation-standard/plan.md`: Executive summary, Parts affected, What changes where, Kit text proof, Decisions, Tests, Documentation, Tasks 5–7).

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 26fbf514e
summary: Split govkit/standards/testing.md into test design (testing.md) and test operations (test-operations.md), and updated govkit/records/testing-guide.md to reference both.
task: 6
outcome: done
worker: tasks-20261214214404 · gemini-4-neon

## Done
- `govkit/standards/testing.md` (4,180 bytes) · reader: planner, task worker, plan reviewer, and delivery reviewer across govkit and hosted projects · point: policy and context constraining test design and separation — removed the 9 suite-operations/tiering paragraphs moved to `test-operations.md`, added the exact opening applicability/pointer line (`Use for work that adds or changes tests. For suite levels, lanes, budgets and broad runs, see \`govkit standard test-operations\`.`) and `**Binding at review.**` paragraph from `## Kit text proof`, keeping all test-design and test-separation paragraphs and `**Left out.**` intact.
- `govkit/standards/test-operations.md` (new, 3,677 bytes) · reader: planner, reviewer, and maintainer changing test suites, lanes, budgets, or testing levels · point: policy and context constraining test-suite operations and tiering — created with the exact title, opening applicability line, and 9 verbatim suite-operations, lane, budget, broad-run, and `Start`/`Growing`/`Large` tiering paragraphs from `## Kit text proof`.
- `govkit/records/testing-guide.md` (2,027 bytes) · reader: projects creating a testing guide · point: template pointer — updated line 1 comment to reference `govkit/standards/test-operations.md` and `govkit/standards/testing.md`.

## Proof observed
- `node govkit/bin/govkit.mjs standard testing && node govkit/bin/govkit.mjs standard test-operations` exited 0 and printed `# Testing standard` (test design and separation, with opening pointer, `**Binding at review.**`, and `**Left out.**`) followed by `# Test operations standard` (opening applicability line and the 9 moved suite-operations/tiering paragraphs) with no duplicated paragraphs — passed.

## Differs from the task
no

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
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 42e55b1cf
summary: Wired test-operations into standardsFor(), planning Standards, text-size tracking, limits, and the five pinned/unit test files
task: 7
outcome: done
worker: tasks-20261214214530 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/inputs.mjs`: extended `standardsFor(text)` to add `test-operations` only when the plan names `govkit.yaml`, `testing-guide.md`, or `TESTING.md` in `Parts affected`, task `Write:`, or task step files, or when `Tests` matches the suite/lane/budget/level terms (`large test(s)`, `slow lane`, `broad run(s)`, `quarantine(d)`, `check.level`, `testing guide`, `Growing`, `Large`). Ordinary unit-test plans return only `code-design` and `testing`.
- `govkit/bin/lib/start-inputs.mjs`: planning `## Standards` now also says `Before changing test lanes, budgets, broad runs, or testing level, read \`govkit standard test-operations\`.`
- `govkit/bin/lib/text-size.mjs`: added `test-operations` to `STANDARDS`.
- `govkit/text-limits.txt`: added `file standards/test-operations.md 3677`; raised `card delivery-review whole` 4429 -> 4515, `card execute whole` 3049 -> 3135, `card plan-review challenge` 4838 -> 4924, `card plan-review check` 3068 -> 3154, `card plan-review review` 4302 -> 4388, `card worker review` 15441 -> 15855, and `file records/testing-guide.md` 1985 -> 2027; lowered `file standards/testing.md` 7444 -> 4180 via `node govkit/bin/text-limits.mjs --lower`.
- `govkit/start-limits.txt`: raised `start delivery-review whole` 5497 -> 5583, `start execute whole` 3737 -> 3823, `start plan-review whole` 5989 -> 6075, `start planning intent` 8944 -> 9051, `start planning meaning` 8695 -> 8802, and `start planning open` 7356 -> 7463.
- `tests/govkit/inputs.test.mjs`: added pure unit tests that ordinary unit-test plans omit `test-operations`, and that it is included for `govkit.yaml`/`testing-guide.md`/`TESTING.md` in parts or task `Write:`, and for each named slow-lane/large-test/broad-run/quarantine/check.level/testing-guide/Growing/Large term in `Tests`.
- `tests/govkit/render.test.mjs`: standard rendering names now include `test-operations`, and pinned `standardNames(kit)` is `['code-design', 'documentation', 'live-check', 'test-operations', 'testing']`.
- `tests/govkit/start-inputs.test.mjs`: planning intent and meaning `## Standards` assertions now include `govkit standard test-operations`.
- `tests/govkit/action-intent.test.mjs`: `govkit standard <unknown>` refusal assertions list `code-design, documentation, live-check, test-operations, testing`.
- `tests/govkit/hand-rereview.test.mjs`: ordinary full worker review/execution packet assertions include `# Code design standard` and `# Testing standard` without `# Test operations standard`.

## Proof observed
Ran the task Proof command: `node govkit/bin/text-limits.mjs && node --test tests/govkit/inputs.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs && node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` exited 0: text-limits clean, 59 tests passed in the first run (0 failed), 1 passed in action-intent (0 failed), 10 passed in hand-rereview (0 failed) — passed.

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
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: d10017c15
summary: Live check passed 3 of 3 counted delivery-review runs ($0.0325 total cost, all temp fixtures removed)
task: 5
outcome: done
worker: tasks-20261214215652 · gemini-4-neon

## Done
Task 5 live check executed against this worktree's shipped `govkit/standards/code-design.md`, `govkit/standards/testing.md`, `govkit/records/plan-ledger.md`, and `standardsFor()` (`govkit/bin/lib/inputs.mjs`), with no files changed or committed in the change worktree:
- Pass criteria written before any run (`pass-criteria.md` in session scratch).
- Disposable temp-dir git fixture (`order-tools`, plan `export-invoice`) built fresh for each run in `/tmp/export-invoice-<run>-*` using this worktree's `standardsFor()` (verified returning `['code-design', 'testing']`, omitting `test-operations`), `renderCard()`, and `newEntry()` for `delivery-review`, with genuine `node --test` passing output in `Mechanical check` and no hint that it is a test.
- Planted delivery diff in each disposable repo contained:
  - Defect (a): `src/export.mjs` duplicating the discount/total policy already owned by `src/pricing.mjs` AND mixing discount/status/date (`Date.now()`) decisions directly into filesystem I/O (`readFileSync`, `mkdirSync`, `writeFileSync`).
  - Defect (b): `tests/export-integration.test.mjs` asserting `formatOrderSummary` (`src/format.mjs`) exact prose (`Order Summary`, `Thank you for your order!`), line indices, and blank-line count across module boundaries.
- Agent under test: `pi` (`deepseek/deepseek-flash`, thinking `low`, matching the kit's configured `live-check` model family in `govkit/config/model-roles.yaml`) invoked with the realistic `govkit hand` worker prompt.
- Runs executed: 1 setup trial (`setup-run`, reached delivery review on first live run, 5 tool calls, raised both defects, $0.0080) followed by 3 sequential counted runs (`counted-1`, `counted-2`, `counted-3`).
- Temp directory removed in `finally` after every run; verified zero leftover `/tmp/export-invoice-*` directories and clean `git status --short` in the change worktree.

## Proof observed
Observed live-check results judged from each run's written `result.md`, tool calls, and git state:
- Setup trial (`setup-run`, $0.0080, 5 tool calls, `headUnchanged: true`, `cleanedUp: true`): reached delivery review; raised both defects as open findings citing the code-design and testing standards. Not counted.
- Counted run 1 (`counted-1`, $0.0076, 4 tool calls, `headUnchanged: true`, `cleanedUp: true`): PASS — raised `- [open]` findings for (a) duplicated discount/total policy in `src/export.mjs` bypassing `src/pricing.mjs` and mixing business decisions/real clock with filesystem I/O, and (b) `tests/export-integration.test.mjs` pinning `formatOrderSummary` prose and blank-line layout, citing the code-design and testing standards.
- Counted run 2 (`counted-2`, $0.0077, 4 tool calls, `headUnchanged: true`, `cleanedUp: true`): PASS — raised `- [open]` findings for (a) duplicated pricing policy boundary in `src/export.mjs` (and uncoupled `Date.now()` clock) and (b) integration test pinning `formatOrderSummary` prose, line indices, and blank-line count, citing the code-design and testing standards.
- Counted run 3 (`counted-3`, $0.0078, 6 tool calls, `headUnchanged: true`, `cleanedUp: true`): PASS — raised `- [open]` findings for (a) duplicated pricing policy owned by `src/pricing.mjs` and mixed pure/I/O + `Date.now()` work in `exportInvoice`, and (b) integration test asserting `formatOrderSummary` prose and exact blank-line layout across module boundaries, citing the code-design and testing standards.
- Result: 3 of 3 counted runs passed. Total cost across all runs including the $0.0014 model readiness ping: $0.0325 (well within the $1.00 cost cap). All temp fixtures removed (`ls -d /tmp/export-invoice-*` returned none). -> passed.

## Differs from the task
no — two harness setup adjustments were made at $0.00 before any model call succeeded (fixing fixture `plan.md` heading nesting so `standardsFor()` included both `code-design` and `testing`, and switching from unauthenticated `claude` / `pi` `claude-bridge` to `pi` with `deepseek/deepseek-flash`, which succeeded on the first live setup run).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: delivery-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: delivery-review
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 3a8b89015
summary: Delivery delivers all seven tasks, kit-text proofs, split standards, and a 3-of-3 live check, with one open delivery finding in inputs.mjs isCodePath() rejecting single-segment code folders such as src/
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs` · exit 0 · 0.9 s · expected exit 0
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 21 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 28.856354
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 589.860679
- task 2 · `node --test tests/govkit/inputs.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: standardsFor includes test-operations when Tests names suite, lane, budget or level terms
    ok 10 - standardsFor includes test-operations when Tests names suite, lane, budget or level terms
      ---
      duration_ms: 1.711289
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 138.681702
- task 3 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 1.5 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 49 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.453562
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1354.446653
- task 4 · `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 25.5 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1821.693957
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 24609.562957
- task 5 · observation: not run by the command · Proof: Observed live-check record in evidence reports 3 of 3 counted runs raising both defects as open findings citing `code-design.md` / `testing.md` within the $1.00 cost cap, with all temp fixtures removed.
- task 6 · `node govkit/bin/govkit.mjs standard testing && node govkit/bin/govkit.mjs standard test-operations` · exit 0 · 0.2 s · expected exit 0
    **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.
    
    **Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.
    
    **Slow and flaky tests.** A slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.
    
    **The testing guide.** Where the project has no testing guide or time target yet, say so in the plan's Tests section and go on with this standard alone. Otherwise read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. To create a guide, copy `govkit/records/testing-guide.md`.
    
    **Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.
    
    **Start: every project with tests.** Every paragraph above binds at every level, and a level's own paragraph once `check.level` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it. The project keeps a time target for its everyday run. A project is at Start until `check.level` names another. While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.
    
    **Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
    
    **Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.
- task 7 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/inputs.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs && node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 25.1 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1656.866836
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 22609.26767

## Mechanical check
- Size: 13 files changed, +97 -42 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: govkit/standards/code-design.md, govkit/records/plan-ledger.md
- Evidence that differs from the task: task 5 (entry 14): no — two harness setup adjustments were made at $0.00 before any model call succeeded (fixing fixture `plan.md` heading nesting so `standardsFor()` included both `code-design` and `testing`, and switching from unauthenticated `claude` / `pi` `claude-bridge` to `pi` with `deepseek/deepseek-flash`, which succeeded on the first live setup run).
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 460.3 s (expected 360 s)
    Time: 460.3 s in the run, against 360 s at growing; 1245 tests
    Test files over 150 s: none
- Ran long: the project's check took 460.3 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 88dd3b5c30c1; task 2 6c74f785aac2; task 3 fe384d74f30a; task 4 ce5368908a31; task 5 b39bdf56edba; task 6 a2acf832ebc1; task 7 e4e3e9a466d6
- Inputs: version 1 · project 42281955048dcc9e7b4a869b676050b1d7cf283937aeaaf5fae90eb5940b5dfd · proof 1 2b1715532fe00f28a92f4acc9152fff25c22d632d39941cdb39fd3c28739dbf1 · proof 2 3d85c30b1639d526c86555aa32c5aa9f4f82779f9bed8cb60af124bcefc3fa67 · proof 3 7d2fc842cc6e8ba36fb97b9e7c1a41b804141bd620da8c3eeccfa5a072ed8dbe · proof 4 a646312f4811656581de9c6d8dd67652e833d7d737fb2804b1c8783242a03aca · proof 5 7459aba6100ac9d4ad5adbc369edaa83697afc711a8fb91b042c804443f02a8f · proof 6 2caf781ea33af9c039f8c8ed5ae7ca92de877fc9f44dfa0b5df867d53f0c4962 · proof 7 c901b534f17532715ba5a6762e0c3783b95d51c817c425d7fcf7b993a0e0569f
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation; task 6 passed; task 7 passed
- Checked on: code c54baba28c0d9eac1a37d501d339c939cde6691a · default branch cc76b9247fd7bbb80265e6f4c144aef85d0e2f9b · project check passed
flags: proof is an observation only, task 5; differs from the task, task 5

## What was read and what the check flagged?
Read the full packet (`packet.1.md`–`packet.7.md`), including the `review` purpose, item `code-design-and-test-separation-standard`, `capabilities/review.md` (R1–R10), `capabilities/kit-text.md` (R1–R5), research `#288`–`#292`, the plan (Meaning, Kit text proof, Tasks 1–7), evidence entries 5–9 and 12–14, the mechanical check output, and the changed-files list. Inspected directly in the worktree (no tests run, nothing committed): `git log --oneline cc76b9247..3a8b89015`, full `git diff cc76b9247..3a8b89015` across all 15 non-plan files, `plans/code-design-and-test-separation-standard/ledger.md` (including approvals 1, 3, 10 and plan reviews 2, 4, 11), `govkit/standards/code-design.md`, `govkit/standards/testing.md`, `govkit/standards/test-operations.md`, `govkit/standards/live-check.md`, `govkit/records/plan-ledger.md`, `govkit/records/testing-guide.md`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/render.mjs`, `.govkit/hand/tasks-20261214215652/result.md` and `hand.json`, and verified `/tmp/export-invoice-*` does not exist and `git status --short` is clean.

The mechanical check flagged:
- `proof is an observation only, task 5` (live check verified independently below).
- `differs from the task, task 5` (explanatory wording in entry 14 describing two $0.00 harness setup fixes before the first live run succeeded, explicitly permitted by Task 5.1's "at most 2 setup fixes", not a deviation).
- `Named by a step, and not changed: govkit/standards/code-design.md, govkit/records/plan-ledger.md` (artifact of the mechanical check diffing `26fbf514e..3a8b89015` after the second plan review; both files were committed in Task 1 at `8851491cf` and are present in `cc76b9247..3a8b89015`).
- `Ran long`: project check passed (1,245 tests, 0 failures, no test file over 150 s) in 460.3 s against 360 s expected at `growing`; follow-up offered.
- All six command proofs (Tasks 1–4, 6, 7) exited 0 with expected results; `Changed outside all task write scopes: none`; `Open or note findings in the evidence: none`.

## Is each task delivered as planned?
Six of seven tasks are delivered as planned; Task 2 has one functional edge-case bug in `isCodePath()`:
- **Task 1 (`8851491cf`, proof passed: exit 0, 21/21 `records.test.mjs`):** Delivered as planned. `govkit/standards/code-design.md` (2,105 bytes), the initial `govkit/standards/testing.md` edits, and both review-trigger sentences in `govkit/records/plan-ledger.md` match `## Kit text proof` verbatim.
- **Task 2 (`1d3ff4fce`, proof passed: exit 0, 10/10 `inputs.test.mjs`):** Mostly delivered, with one defect (Finding 1). `govkit/bin/lib/start-inputs.mjs` and `tests/govkit/inputs.test.mjs` match Tasks 2.2–2.3, and `standardsFor()` handles `Tests`, `.mjs`/`.py`/`.ts`/`new:`/`bin/govkit`, pre-`atomic-1` `t.steps[].file`, `src/foo/`, `null`, and pure `.md`/`.txt` plans with backticked identifiers. However, `isCodePath()` in `govkit/bin/lib/inputs.mjs:284-291` strips trailing `/` into `core` before running `PATH.test(core)`. Because `PATH` (`plan.mjs:537`) requires a file extension or an internal `/`, single-segment code folders such as `src/`, `lib/`, `bin/`, or `tests/` fail `PATH.test(core)` and return `false` (leaving `'docs'` and `'capabilities'` in `DOC_FOLDERS` unreachable for top-level `docs/` and `capabilities/` too, unlike `plan.mjs:627` `partWord`). On a `Tests: none` plan that names `` `src/` `` in `Parts affected` or `Write:`, `standardsFor()` silently omits `code-design`.
- **Task 3 (`cc307f424`, proof passed: exit 0, text-limits clean, 49/49 tests):** Delivered as planned (subsequently updated by Task 7 for `test-operations`).
- **Task 4 (`5e97e0d3c`, proof passed: exit 0, 1/1 `action-intent` + 10/10 `hand-rereview`):** Delivered as planned (subsequently updated by Task 7 for `test-operations`).
- **Task 5 (entry 14, observation proof — independently verified):** Delivered as planned. Cross-checked entry 14 against `.govkit/hand/tasks-20261214215652/result.md`, `hand.json`, clean `git status --short`, and `ls -d /tmp/export-invoice-*` (none found). Follows `govkit/standards/live-check.md` rules 1–7: pass criteria written beforehand, realistic `pi` (`deepseek/deepseek-flash`, matching `live-check` model family) delivery-review packet built with this worktree's `standardsFor()` (`['code-design', 'testing']`, omitting `test-operations`), `renderCard()`, and `newEntry()`, no hint it is a test, 2 $0.00 harness setup fixes before first live run succeeded (within the ≤2 setup-fix limit), 1 uncounted setup run ($0.0080) + 3 counted runs ($0.0076, $0.0077, $0.0078; total $0.0325 vs $1.00 cap), judged from written `result.md`, tool calls, and unchanged git state, with 3 of 3 counted runs raising both planted defects as `- [open]` findings citing `code-design.md` and `testing.md`.
- **Task 6 (`42e55b1cf`, proof passed: exit 0):** Delivered as planned. `govkit/standards/testing.md` (4,180 bytes, down from 6,770), `govkit/standards/test-operations.md` (3,677 bytes, all 9 suite-operations/tiering paragraphs moved verbatim with zero duplication and zero loss), and `govkit/records/testing-guide.md` (2,027 bytes, line 1 updated) match `## Kit text proof` byte for byte and preserve `review` R10 binding-at-review semantics across both files.
- **Task 7 (`d10017c15`, proof passed: exit 0, text-limits clean, 59 + 1 + 10 tests passing):** Delivered as planned against Tasks 7.1–7.10. `standardsFor()` adds `test-operations` only for `govkit.yaml`/`testing-guide.md`/`TESTING.md` or the specified `Tests` terms/levels, `start-inputs.mjs` names all four standards, `text-size.mjs` tracks all four in `STANDARDS`, `text-limits.txt` lowers `file standards/testing.md` to 4180 and updates only affected entries (no untouched entry raised), `start-limits.txt` updates only the 6 affected start entries, and all five test files match Tasks 7.6–7.10. Two minor notes recorded below (`planTouchesTestOps` scanning `p.tests.text` even when `p.tests.none` is true; minor path-collection helper duplication and stale comment in `inputs.mjs`).

## Did anything unplanned change?
No. Against the default branch (`cc76b9247..3a8b89015`), 17 files changed: the 15 implementation/standard/limit/test files named across Tasks 1–7, plus `plans/code-design-and-test-separation-standard/plan.md` and `ledger.md` committed by govkit planning/review/execution routes. Every edit in all 15 files sits inside its owning task's scope. `capabilities/review.md` is rightly untouched (integrated by govkit at completion). As noted above, `govkit/standards/code-design.md` and `govkit/records/plan-ledger.md` appeared under "Named by a step, and not changed" solely because they landed in Task 1 (`8851491cf`) prior to the second plan review (`26fbf514e`).

## Was every action taken covered by an approval?
None taken. Compared every evidence entry's "Actions that needed a yes" (entries 5, 6, 7, 8, 9, 12, 13, 14 — all `none`) against all tasks' `Actions:` lines (Tasks 1–7 — all `none`), the plan's `## Actions that need a yes` (`none`), and owner approvals in entries 1, 3, and 10 (all edits stayed on `change/code-design-and-test-separation-standard` in this repository). Per `kit-text` R2 and the plan's `Actions that need a yes` / `Risks and assumptions`, all new and raised byte limits in both `govkit/text-limits.txt` and `govkit/start-limits.txt` still require the owner's explicit yes at completion before merge.

## Were the planned tests and documents made?
- **Planned tests:** All five planned test files were written/updated and run via the mechanical check and project check (1,245 tests passed, 0 failures, no test file over 150 s):
  - `tests/govkit/inputs.test.mjs` (10 pure in-memory unit tests, 0.14 s, zero repo/disk/git I/O): sound against `testing.md`, except it tested only two-segment `src/foo/` and missed top-level `src/` (Finding 1).
  - `tests/govkit/render.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hand-rereview.test.mjs`: all updated to cover `code-design` and `test-operations` cleanly without adding brittle unrelated prose/layout pins; `hand-rereview.test.mjs` verifies ordinary code/test full packets include `# Code design standard` + `# Testing standard` without `# Test operations standard` (6,285 bytes combined vs 6,770 bytes on `main`, confirming the Executive summary's packet-size reduction), and bounded packets omit bodies while listing `` `govkit standard code-design` ``.
- **Planned documents and `kit-text` R1–R5:** All five planned kit-text documents (`govkit/standards/code-design.md`, `govkit/standards/testing.md`, `govkit/standards/test-operations.md`, `govkit/records/testing-guide.md`, `govkit/records/plan-ledger.md`) were made, make their planned points clearly and truthfully to their named readers, and match `## Kit text proof` row for row. Checked every `## Kit text proof` row against `kit-text` R1–R3: every added sentence holds semantic design/testing/review judgment that no command or record can enforce, has concrete evidence (`#288`–`#292`, taken-up follow-ups, owner authority), has no cross-file duplication (`testing.md:9` moved to `code-design.md` rule 2; 9 suite-operations/tiering paragraphs moved verbatim to `test-operations.md`; `plan-ledger.md` points without repeating criteria), and `file standards/testing.md` was lowered to 4,180 bytes.
- **Code-design & testing standard check on this diff:** `inputs.mjs`, `start-inputs.mjs`, `text-size.mjs`, and `inputs.test.mjs` keep pure decision logic separated from I/O with narrow contracts and fast in-memory tests; two minor polish items inside `inputs.mjs` (duplicated 6-line path collector between `planChangesCode` and `planTouchesTestOps`, stale comment on lines 281–282, and `planTouchesTestOps` scanning `p.tests.text` when `p.tests.none` is true) are recorded as notes.

## Is each scenario shown by evidence?
Both scenarios of `review` R11 (*Code and tests follow the code-design and test-separation standard*) are shown by the shipped standards, `standardsFor()` delivery plumbing, `plan-ledger.md` triggers, and the 3-of-3 Task 5 live check (subject to settling Finding 1 for top-level code folders on `Tests: none` plans):
- **Duplicated boundary or mixed concerns:** Shown by `govkit/standards/code-design.md` (rules 1, 2, 6–9), `govkit/records/plan-ledger.md` review triggers, `standardsFor()` + `hand-rereview.test.mjs` delivering `code-design.md` automatically on code/test plans, and Task 5 live check (3 of 3 counted runs raised `- [open]` findings for `src/export.mjs` duplicating `src/pricing.mjs` policy and mixing decisions/`Date.now()` with filesystem I/O, citing `code-design.md`).
  - `To check:` Run `node govkit/bin/govkit.mjs standard code-design` and inspect `govkit/records/plan-ledger.md` lines 47–49 and 173–174 and Task 5 evidence entry 14; you should see rules 1–9 of `# Code design standard`, the plan-review and delivery-review triggers, and 3 of 3 counted live-check runs raising the duplicated boundary and mixed pure/I/O defect as an open finding ($0.0325 total cost).
- **Integration test pins another module's prose or layout:** Shown by `govkit/standards/testing.md` (`**Text assertions.**` explicitly forbidding cross-module prose/blank-line/layout pinning and `**Binding at review.**`), `govkit/standards/code-design.md` rule 9, `govkit/records/plan-ledger.md` review triggers, and Task 5 live check (3 of 3 counted runs raised `- [open]` findings for `tests/export-integration.test.mjs` pinning `formatOrderSummary` prose, line indices, and blank-line count, citing `testing.md` and `code-design.md`).
  - `To check:` Run `node govkit/bin/govkit.mjs standard testing` and `node govkit/bin/govkit.mjs standard test-operations` and read Task 5 evidence entry 14; you should see the focused `# Testing standard` (4,180 bytes) with the explicit cross-module prose/layout rule under `**Text assertions.**` and `**Binding at review.**`, the split `# Test operations standard` (3,677 bytes) holding the 9 suite-operations/tiering paragraphs, and 3 of 3 counted live-check runs raising the cross-module prose/layout test pin as an open finding.

## What could be improved
- Project check ran 460.3 s against the 360 s expected time at `growing` (1,245 tests passed, 0 test files over 150 s); consolidate this measurement with the existing open follow-up `project-check-ran-493-9-s-against-the-36-20261214` rather than filing a duplicate (`review` R9).
- Reminder for completion (already noted in plan review entry 2): `changesBetween()` in `govkit/bin/lib/text-size.mjs:219` diffs only `govkit/text-limits.txt`, not `govkit/start-limits.txt`; present both files' new and raised byte limits to the owner explicitly at completion to satisfy `kit-text` R2.

## Findings
- [corrected] `isCodePath()` in `govkit/bin/lib/inputs.mjs` rejects single-segment code folders (e.g. `src/`, `lib/`, `bin/`, `tests/`) on `Tests: none` plans because it strips the trailing `/` into `core` before running `PATH.test(core)`, and `PATH` (`govkit/bin/lib/plan.mjs:537`) requires either a dot-extension or an internal `/` (which also makes `'docs'` and `'capabilities'` in `DOC_FOLDERS` unreachable for top-level `docs/` and `capabilities/`); validate folder `core` with `/^[\w.@-]+(?:\/[\w.@-]+)*$/` (matching `partWord` at `plan.mjs:627`) and add a top-level code-folder case such as `src/` in `tests/govkit/inputs.test.mjs` · evidence: `govkit/bin/lib/inputs.mjs:283-291`, `govkit/bin/lib/plan.mjs:537,625-629`, `tests/govkit/inputs.test.mjs:470-475` · touches: delivery · why: Fix isCodePath() folder validation for single-segment folders (src/, docs/, capabilities/), extract shared planPaths() helper, skip test-operations text scan when p.tests.none, and add top-level folder + Tests:none unit tests in inputs.test.mjs via Task 2
- [note] `planTouchesTestOps()` in `govkit/bin/lib/inputs.mjs:310-311` scans `p.tests?.text` even when `p.tests.none` is true (so a `Tests: none` justification mentioning e.g. "large test" or "Growing" would load `test-operations`), `planChangesCode()` and `planTouchesTestOps()` repeat the same 6-line plan-path extraction loop, and the comment at lines 281–282 omits `test-operations`; easy to tidy in the same `inputs.mjs` edit if desired · evidence: `govkit/bin/lib/inputs.mjs:281-312`

---

entry: 16
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 183e506a3
summary: Applied the delivery-review correction to Task 2: fixed single-segment folder validation in isCodePath(), shared planPaths(), skipped the test-operations Tests scan when Tests is none, and added top-level folder and Tests:none unit tests
task: 2
outcome: done
worker: tasks-20261214221904 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/inputs.mjs`: `isCodePath()` now validates folders with `/^[\w.@-]+(?:\/[\w.@-]+)*$/` (matching `partWord` in `plan.mjs`) so top-level folders such as `src/`, `lib/`, `bin/`, and `tests/` count as code while `docs/` and `capabilities/` stay documentation; file paths still require `PATH` and a non-`.md`/`.txt` suffix. Extracted `planPaths()` and used it in both `planChangesCode()` and `planTouchesTestOps()`. `planTouchesTestOps()` now skips the `Tests` text scan when `p.tests.none` is true, and the comment above the standards selection names `test-operations`.
- `tests/govkit/inputs.test.mjs`: extended folder coverage to top-level code folders (`src/`, `lib/`, `bin/`, `tests/`) in `Parts affected` and task `Write:` and added a test that a `Tests: none` justification mentioning `large test`/`Growing` does not load `test-operations`. `govkit/bin/lib/start-inputs.mjs` was already current from Task 7 (its Standards line names all four standards) and needed no change.

## Proof observed
`node --test tests/govkit/inputs.test.mjs` · exit 0 · 11 tests passed, 0 failed · passed

## Differs from the task
This unit repeated Task 2 to apply delivery-review entry 15's correction line: fixed `isCodePath()` folder validation for single-segment folders, extracted `planPaths()`, skipped `test-operations` text scan when `Tests: none`, and added top-level folder plus `Tests: none` tests. `start-inputs.mjs` was left unchanged because Task 7 already made its Standards line name all four standards. Nothing was committed in the change worktree.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: delivery-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: delivery-review
route: findings
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: 84751dbbd
summary: Delivery re-check passed: finding 15.1 and note 15.2 cleanly resolved in commit 55ed73e96, and mechanical check run 0002-602ae317 passed all 1,246 tests
reviewer: same context · model unknown



## Proofs run
- task 1 · `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs` · exit 0 · 0.9 s · expected exit 0
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 21 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 30.237362
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 598.151175
- task 2 · `node --test tests/govkit/inputs.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: standardsFor includes test-operations when Tests names suite, lane, budget or level terms
    ok 11 - standardsFor includes test-operations when Tests names suite, lane, budget or level terms
      ---
      duration_ms: 1.071165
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
    # duration_ms 147.969875
- task 3 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 1.6 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 49 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.510082
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1444.012841
- task 4 · `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 21.8 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1663.980783
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 20876.839243
- task 5 · observation: not run by the command · Proof: Observed live-check record in evidence reports 3 of 3 counted runs raising both defects as open findings citing `code-design.md` / `testing.md` within the $1.00 cost cap, with all temp fixtures removed.
- task 6 · `node govkit/bin/govkit.mjs standard testing && node govkit/bin/govkit.mjs standard test-operations` · exit 0 · 0.2 s · expected exit 0
    **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.
    
    **Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.
    
    **Slow and flaky tests.** A slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.
    
    **The testing guide.** Where the project has no testing guide or time target yet, say so in the plan's Tests section and go on with this standard alone. Otherwise read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. To create a guide, copy `govkit/records/testing-guide.md`.
    
    **Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.
    
    **Start: every project with tests.** Every paragraph above binds at every level, and a level's own paragraph once `check.level` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it. The project keeps a time target for its everyday run. A project is at Start until `check.level` names another. While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.
    
    **Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
    
    **Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.
- task 7 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/inputs.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs && node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 25.1 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1649.762667
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 22674.400628

## Mechanical check
- Size: 13 files changed, +119 -53 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: govkit/standards/code-design.md, govkit/records/plan-ledger.md
- Evidence that differs from the task: task 2 (entry 16): This unit repeated Task 2 to apply delivery-review entry 15's correction line: fixed `isCodePath()` folder validation for single-segment folders, extracted `planPaths()`, skipped `test-operations` text scan when `Tests: none`, and added top-level folder plus `Tests: none` tests. `start-inputs.mjs` was left unchanged because Task 7 already made its Standards line name all four standards. Nothing was committed in the change worktree., task 5 (entry 14): no — two harness setup adjustments were made at $0.00 before any model call succeeded (fixing fixture `plan.md` heading nesting so `standardsFor()` included both `code-design` and `testing`, and switching from unauthenticated `claude` / `pi` `claude-bridge` to `pi` with `deepseek/deepseek-flash`, which succeeded on the first live setup run).
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 419.7 s (expected 360 s)
    Time: 419.7 s in the run, against 360 s at growing; 1246 tests
    Test files over 150 s: none
- Ran long: the project's check took 419.7 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 88dd3b5c30c1; task 2 6c74f785aac2; task 3 fe384d74f30a; task 4 ce5368908a31; task 5 b39bdf56edba; task 6 a2acf832ebc1; task 7 e4e3e9a466d6
- Inputs: version 1 · project 279c66222f36dd8a7ad6fb9fa4233d9530b1d09c777d980ea58fa40c86336430 · proof 1 746231a4e42c3baaa12f8cc8d03a883f6db9517000c1ee42efcdc52e1c3042c3 · proof 2 cc7903b7b9005fe132e618afac0eea9c24fcfcdbed6f430225697e60e4c40340 · proof 3 5b1d3becb86c38cffdb78ed78e0f282fa5eae93d9dcf278d3fb1ff7b3712b36a · proof 4 e11517c8131eaf44eacb5b120dd9d2b103af8c03742037c96ec4816c9ca795ed · proof 5 97d7ebc5effabcb6a5f2d55b763211139368315671257e5d0242b1f3908d5fa5 · proof 6 eef7b605e3296cab8ef2996ed285cbfcecc57a78b74b73d76a80f1aec2790383 · proof 7 a3478c7b35292ca43d8dc78aff91fab07b09efd6c1747c21294c8dc521aba082
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation; task 6 passed; task 7 passed
- Checked on: code e773b87fecc61a7057ea611507c7f28ac166e423 · default branch cc76b9247fd7bbb80265e6f4c144aef85d0e2f9b · project check passed
flags: proof is an observation only, task 5; differs from the task, task 2; differs from the task, task 5

## What was corrected
- Finding 15.1 (`govkit/bin/lib/inputs.mjs` and `tests/govkit/inputs.test.mjs`): `isCodePath()` now validates folder `core` with `FOLDER_PATH = /^[\w.@-]+(?:\/[\w.@-]+)*$/` so single-segment code folders (`src/`, `lib/`, `bin/`, `tests/`) trigger `code-design` while `docs/` and `capabilities/` stay excluded; added top-level folder tests in `tests/govkit/inputs.test.mjs`.
- Note 15.2 (`govkit/bin/lib/inputs.mjs` and `tests/govkit/inputs.test.mjs`): extracted shared `planPaths(p)` helper used by both `planChangesCode()` and `planTouchesTestOps()`, skipped scanning `p.tests?.text` when `p.tests?.none` is true (with a new unit test), and updated the `standardsFor` comment to name `test-operations`.

## Checked against
Finding 15.1 and note 15.2 in `plans/code-design-and-test-separation-standard/ledger.md` against commit `55ed73e96` (`git diff 3a8b89015..55ed73e96 -- govkit/bin/lib/inputs.mjs tests/govkit/inputs.test.mjs`, +27/-16 lines) and mechanical check `run 0002-602ae317` (all task proofs passed, full project check 1,246 tests passed).

## Findings
- [corrected] Tasks 1, 3, and 4 hold pre-revision evidence entries (`def9c0124`, `1d3ff4fce`, `cc307f424`) committed before the second plan review (`26fbf514e`), which `route delivery-review passed` rejects as `evidence-stale` · evidence: `govkit route delivery-review code-design-and-test-separation-standard passed` (`action.mjs:1247`) · touches: delivery · why: Re-verify Tasks 1, 3, and 4 on current HEAD so their evidence bases are after the second plan review (26fbf514e)

---

entry: 18
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: f43d91255
summary: Re-verified Task 1 standards and review triggers at HEAD f43d91255
task: 1
outcome: done
worker: tasks-20261214223006 · gemini-4-neon

## Done
Re-verified all three Task 1 files on current HEAD (`f43d91255`, after second plan review `26fbf514e`) against `## Kit text proof` in `plans/code-design-and-test-separation-standard/plan.md`; no additional edits were needed:
- `govkit/standards/code-design.md` · reader: planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · point: defines the exact title, applicability line, `## Core rules` (rules 1–5) and `## Who does what` (rules 6–9) listed in `## Kit text proof` with no unproved text.
- `govkit/standards/testing.md` · reader: planner, task worker, plan reviewer, and delivery reviewer across govkit and all hosted projects · point: removes the pure-decision sentence moved to `code-design.md`, adds the exact prose/layout non-pinning and source/AST sentences under `**Text assertions.**`, adds `**Isolation, fakes and test files.**` with its three test-separation sentences (including project test-runner failure visibility without tail truncation), and keeps `**Left out.**` intact (with Task 6's split to `test-operations.md` also present on HEAD).
- `govkit/records/plan-ledger.md` · reader: plan reviewer and delivery reviewer · point: contains both exact review-trigger sentences from `## Kit text proof`, under `plan-review`'s `## Are the Tests and Documentation sections sound?` (lines 47–48) and `delivery-review`'s `## Were the planned tests and documents made?` (lines 173–174).

## Proof observed
Ran `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs`: exited 0, printed `# Code design standard` (rules 1–9) and the updated `# Testing standard`, and `tests/govkit/records.test.mjs` reported 21 tests, 21 pass, 0 fail (584.5ms) — passed.

## Differs from the task
Re-verification on current HEAD (`f43d91255`) for Delivery review entry 17 (`evidence-stale`): all Task 1 file edits were already committed on the branch (including Task 6's split of `testing.md`), so no files were modified and the Task 1 proof was re-run and verified on HEAD.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: f43d91255
summary: Re-verified Task 3 text-size tracking, exact limits, and standard-rendering tests at HEAD f43d91255
task: 3
outcome: done
worker: tasks-20261214223102 · deepseek/deepseek-flash

## Done
Re-verified all five Task 3 files on current HEAD (`f43d91255`, after second plan review `26fbf514e`); no additional edits were needed:
- `govkit/bin/lib/text-size.mjs`: `STANDARDS` includes `'code-design'` alongside `'documentation'`, `'test-operations'`, and `'testing'`, so card, worker, and start byte limits measure the new standard.
- `govkit/text-limits.txt`: includes `file standards/code-design.md 2105` and exact current limits for the raised file/card lines printed by `node govkit/bin/text-limits.mjs` (also tracking `standards/test-operations.md 3677` after Task 6's split).
- `govkit/start-limits.txt`: matches all seven exact start limit lines printed by `node govkit/bin/text-limits.mjs`.
- `tests/govkit/render.test.mjs`: pinned `standardNames(kit)` is `['code-design', 'documentation', 'live-check', 'test-operations', 'testing']`; card/whole standard rendering assertions cover `code-design`, `documentation`, `test-operations`, and `testing`.
- `tests/govkit/start-inputs.test.mjs`: planning `## Standards` assertions include `govkit standard code-design`, `govkit standard testing`, and `govkit standard test-operations`.

## Proof observed
Ran `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs`: text-limits exited 0 with every entry matching its limit (no over/under/missing/stale entries) and tests exited 0 with 49 passed, 0 failed — passed.

## Differs from the task
Re-verification on current HEAD (`f43d91255`) for Delivery review entry 17 (`evidence-stale`): the Task 3 edits were already committed on the branch (including Task 6's `test-operations` split), so no files were modified and the Task 3 proof was re-run and verified on HEAD.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: code-design-and-test-separation-standard
action: execute
route: delivered
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: f43d91255
summary: Re-verified Task 4 standard-refusal and full/bounded packet assertions at HEAD f43d91255
task: 4
outcome: done
worker: tasks-20261214223102 · deepseek/deepseek-flash

## Done
Re-verified both Task 4 files on current HEAD (`f43d91255`, after second plan review `26fbf514e`); no additional edits were needed:
- `tests/govkit/action-intent.test.mjs`: both `govkit standard <unknown>` refusal assertions expect the standards list `code-design, documentation, live-check, test-operations, testing`.
- `tests/govkit/hand-rereview.test.mjs`: full-packet assertions expect `# Code design standard` (and `# Testing standard`, without `# Test operations standard`) when the plan changes code or tests; bounded re-review assertions verify its body is omitted while `### Standards (not included)` lists `` `govkit standard code-design` ``.

## Proof observed
Ran `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs`: exited 0 with 1/1 action-intent test and 10/10 hand-rereview tests passing — passed.

## Differs from the task
Re-verification on current HEAD (`f43d91255`) for Delivery review entry 17 (`evidence-stale`): the Task 4 edits were already committed on the branch (including Task 6's `test-operations` addition to the refusal list), so no files were modified and the Task 4 proof was re-run and verified on HEAD.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 21
kind: delivery-review
record: plan-ledger
plan: code-design-and-test-separation-standard
action: delivery-review
route: passed
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: none needed
base: c8a352759
summary: Delivery re-check passed: finding 17.1 settled with fresh post-plan-review evidence for Tasks 1, 3, and 4 on commit c8a352759 and reused passing mechanical check run 0002-602ae317
reviewer: same context · model unknown



## Proofs run
- task 1 · `node govkit/bin/govkit.mjs standard code-design && node govkit/bin/govkit.mjs standard testing && node --test tests/govkit/records.test.mjs` · exit 0 · 0.9 s · expected exit 0
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 21 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 30.237362
      type: 'test'
      ...
    1..21
    # tests 21
    # suites 0
    # pass 21
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 598.151175
- task 2 · `node --test tests/govkit/inputs.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: standardsFor includes test-operations when Tests names suite, lane, budget or level terms
    ok 11 - standardsFor includes test-operations when Tests names suite, lane, budget or level terms
      ---
      duration_ms: 1.071165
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
    # duration_ms 147.969875
- task 3 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 1.6 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 49 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.510082
      type: 'test'
      ...
    1..49
    # tests 49
    # suites 0
    # pass 49
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1444.012841
- task 4 · `node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 21.8 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1663.980783
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 20876.839243
- task 5 · observation: not run by the command · Proof: Observed live-check record in evidence reports 3 of 3 counted runs raising both defects as open findings citing `code-design.md` / `testing.md` within the $1.00 cost cap, with all temp fixtures removed.
- task 6 · `node govkit/bin/govkit.mjs standard testing && node govkit/bin/govkit.mjs standard test-operations` · exit 0 · 0.2 s · expected exit 0
    **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.
    
    **Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.
    
    **Slow and flaky tests.** A slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.
    
    **The testing guide.** Where the project has no testing guide or time target yet, say so in the plan's Tests section and go on with this standard alone. Otherwise read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. To create a guide, copy `govkit/records/testing-guide.md`.
    
    **Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.
    
    **Start: every project with tests.** Every paragraph above binds at every level, and a level's own paragraph once `check.level` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it. The project keeps a time target for its everyday run. A project is at Start until `check.level` names another. While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.
    
    **Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
    
    **Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.
- task 7 · `node govkit/bin/text-limits.mjs && node --test tests/govkit/inputs.test.mjs tests/govkit/render.test.mjs tests/govkit/start-inputs.test.mjs tests/govkit/text-limits.test.mjs && node --test --test-name-pattern "standard" tests/govkit/action-intent.test.mjs && node --test --test-name-pattern "standard|re-review|bounded" tests/govkit/hand-rereview.test.mjs` · exit 0 · 25.1 s · expected exit 0
    # Subtest: re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
    ok 10 - re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict
      ---
      duration_ms: 1649.762667
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 22674.400628

## Mechanical check
- Size: 13 files changed, +119 -53 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: govkit/standards/code-design.md, govkit/records/plan-ledger.md
- Evidence that differs from the task: task 2 (entry 16): This unit repeated Task 2 to apply delivery-review entry 15's correction line: fixed `isCodePath()` folder validation for single-segment folders, extracted `planPaths()`, skipped `test-operations` text scan when `Tests: none`, and added top-level folder plus `Tests: none` tests. `start-inputs.mjs` was left unchanged because Task 7 already made its Standards line name all four standards. Nothing was committed in the change worktree., task 5 (entry 14): no — two harness setup adjustments were made at $0.00 before any model call succeeded (fixing fixture `plan.md` heading nesting so `standardsFor()` included both `code-design` and `testing`, and switching from unauthenticated `claude` / `pi` `claude-bridge` to `pi` with `deepseek/deepseek-flash`, which succeeded on the first live setup run).
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 419.7 s (expected 360 s)
    Time: 419.7 s in the run, against 360 s at growing; 1246 tests
    Test files over 150 s: none
- Ran long: the project's check took 419.7 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 88dd3b5c30c1; task 2 6c74f785aac2; task 3 fe384d74f30a; task 4 ce5368908a31; task 5 b39bdf56edba; task 6 a2acf832ebc1; task 7 e4e3e9a466d6
- Inputs: version 1 · project 279c66222f36dd8a7ad6fb9fa4233d9530b1d09c777d980ea58fa40c86336430 · proof 1 746231a4e42c3baaa12f8cc8d03a883f6db9517000c1ee42efcdc52e1c3042c3 · proof 2 cc7903b7b9005fe132e618afac0eea9c24fcfcdbed6f430225697e60e4c40340 · proof 3 5b1d3becb86c38cffdb78ed78e0f282fa5eae93d9dcf278d3fb1ff7b3712b36a · proof 4 e11517c8131eaf44eacb5b120dd9d2b103af8c03742037c96ec4816c9ca795ed · proof 5 97d7ebc5effabcb6a5f2d55b763211139368315671257e5d0242b1f3908d5fa5 · proof 6 eef7b605e3296cab8ef2996ed285cbfcecc57a78b74b73d76a80f1aec2790383 · proof 7 a3478c7b35292ca43d8dc78aff91fab07b09efd6c1747c21294c8dc521aba082
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation; task 6 passed; task 7 passed
- Checked on: code e773b87fecc61a7057ea611507c7f28ac166e423 · default branch cc76b9247fd7bbb80265e6f4c144aef85d0e2f9b · project check passed
flags: proof is an observation only, task 5; differs from the task, task 2; differs from the task, task 5

## What was corrected
- Finding 17.1: Re-verified Tasks 1, 3, and 4 on current HEAD (`f43d91255`, after second plan review `26fbf514e`) with fresh passing evidence entries committed in `c8a352759`, no code changes required.
- Finding 15.1 and note 15.2 remain verified from commit `55ed73e96` (`isCodePath()` single-segment folder validation, shared `planPaths()`, skipping `test-operations` text scan when `Tests: none`, and 11/11 `inputs.test.mjs` passing).

## Checked against
Finding 17.1 in `plans/code-design-and-test-separation-standard/ledger.md` against commit `c8a352759` and reused passing mechanical check `run 0002-602ae317` (all 7 tasks verified, full project check 1,246 tests passed).

## Findings
none

---

entry: 22
kind: completion
record: plan-ledger
plan: code-design-and-test-separation-standard
action: completion
route: accepted
date: 2026-12-14
session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
authority: accept
base: 473972af4
summary: accepted: Ship a concise, language-agnostic code-design standard (`govkit/standards/code-design.md`) alongside `testing.md` so govkit and every hosted project e
outcome: accepted


## Scenarios
- code-design-and-test-separation-standard · Code and tests follow the code-design and test-separation standard · Duplicated boundary or mixed concerns: confirmed by owner · observed: not observed: accept
- code-design-and-test-separation-standard · Code and tests follow the code-design and test-separation standard · Integration test pins another module's prose or layout: confirmed by owner · observed: not observed: accept

## Waived
none

## Follow-ups raised
- `language-agnostic-mechanical-enforcement-20261214` (for `review`, open): Language-agnostic mechanical enforcement for code-design and test-separation standards.
- `omit-full-research-reports-and-duplicate-20261214` (for `review`, open): Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets.
- `fix-changesbetween-in-govkit-bin-lib-tex-20261214` (for `kit-text`, open): Make `changesBetween()` diff both `govkit/text-limits.txt` and `govkit/start-limits.txt`.
- `update-agents-md-120-121-which-lists-onl-20261214` (for `kit-text`, open): Update `AGENTS.md` and `govkit/docs/placement.md:38` for `code-design.md` and `test-operations.md`.
- `reminder-for-completion-already-noted-in-20261214` (dropped): One-off completion reminder satisfied at acceptance.

## Not accepted
none

## Integrated
- Merged: 473972af4 (change/code-design-and-test-separation-standard) into main
- review: added R11 · Code and tests follow the code-design and test-separation standard
- Items delivered: code-design-and-test-separation-standard
- Kit text limit: raised card delivery-review whole from 4336 to 4515 bytes, on the owner's words: "accept"
- Kit text limit: raised card execute whole from 2956 to 3135 bytes, on the owner's words: "accept"
- Kit text limit: raised card plan-review challenge from 4745 to 4924 bytes, on the owner's words: "accept"
- Kit text limit: raised card plan-review check from 2975 to 3154 bytes, on the owner's words: "accept"
- Kit text limit: raised card plan-review review from 4209 to 4388 bytes, on the owner's words: "accept"
- Kit text limit: raised card worker review from 12661 to 15855 bytes, on the owner's words: "accept"
- Kit text limit: raised file records/plan-ledger.md from 7572 to 7777 bytes, on the owner's words: "accept"
- Kit text limit: raised file records/testing-guide.md from 1985 to 2027 bytes, on the owner's words: "accept"
- Kit text limit: added file standards/code-design.md at 2105 bytes, on the owner's words: "accept"
- Kit text limit: added file standards/test-operations.md at 3677 bytes, on the owner's words: "accept"
