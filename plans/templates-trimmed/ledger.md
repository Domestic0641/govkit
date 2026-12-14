# Plan ledger: templates-trimmed

---

entry: 1
kind: plan-review
record: plan-ledger
plan: templates-trimmed
action: plan-review
route: findings
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 7fb46d7e3
summary: Six open findings: wrong research citations (#259-#261 vs #266-#268), shared instructions missing from worker packets and plan drafts, no-evidence keeps not listed for the owner, missing live-check cost cap, unguarded Realizes replace hook, and Openness rated too low.
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Commit `7fb46d7e3`: `plans/templates-trimmed/plan.md`, item `templates-trimmed`, capability `kit-text` purpose and requirements (R1–R4), research `#109`, `#110`, `#259`–`#261` (packed) and the actual `templates-trimmed` delta reports `#266`–`#268` on `records:research.md`. Also read `govkit/rules/ratings.md`, `govkit/standards/live-check.md`, `govkit/bin/check-cards.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/records/plan.md`, `govkit/records/testing-guide.md`, `govkit/docs/what-every-record-asks.md`, and `tests/govkit/record.test.mjs`. No tests were run.

## Do the tasks carry the whole meaning and nothing more?
Checked Tasks 1–5 against `Parts affected`, `Meaning`, and repository code:
- **Parts affected is incomplete:** emitting shared instructions only in `govkit/bin/lib/record-cmd.mjs` (`describe()`) misses `govkit/bin/lib/hand.mjs` (worker packets) and `govkit/bin/lib/action.mjs` (`draftPlanRun` for `plan.md`), neither of which is listed in `Parts affected` or Task 1 (see finding 2).
- **Task 2 cites wrong research entry:** Task 2.1 and 2.2 tell the worker to cut the 8 and 5 no-evidence keeps from `research #260 §5`, but `#260` is a `simple-revision-no-extra-stop` question with no `§5`; the actual report is `#267` (see finding 1). A worker cannot complete Task 2 as written from the repository alone.
- **Task 2 risks breaking `action.mjs:2332`:** Task 2.1 removes command-owned field explanations from `govkit/records/plan.md` without preserving the `> Realizes:` line that `draftPlanRun` (`govkit/bin/lib/action.mjs:2332`) replaces to inject realizable requirement names into new plan drafts (see finding 5).
- **Proofs and `Where:` lines:** Tasks 1–4 each name targeted, short command proofs (`record.test.mjs`, `check-cards.mjs` + affected test files, `text-limits.test.mjs`), and all five tasks use `Where: a worker`, which is sound. Task 5's live-check proof is missing its required cost cap (see finding 4).
- **`Kit text proof` (`kit-text` R3):** all ten `govkit/records/*.md` files have rows, and the single `add` row (`testing-guide.md` pointer to `govkit/standards/testing.md`) replaces duplicated standard prose in accordance with R1.

## Are the Tests and Documentation sections sound?
- **Tests:** The unit test in `tests/govkit/record.test.mjs`, the affected structural/limit tests, and the 3-run disposable live trial (with distinct value and retirement condition) follow `standards/testing.md`. However, `Tests` omits a test covering shared-instruction delivery to handed worker packets (`hand.mjs`) because Task 1 only covers `describe()` (see finding 2), and the live trial omits the cost cap required by `govkit/standards/live-check.md` rule 7 (see finding 4).
- **Documentation:** `govkit/docs/what-every-record-asks.md` names its file, reader, kind ("documentation for users"), point to make, and owning task (Task 4), matching `standards/documentation.md` point 6.

## Are the stated risks true, and what was left out?
Checked both assumptions and both risks against the repository:
- **Assumption 1 (`check-cards.mjs` requires at least one `> ` line per `## ` section):** True, verified at `govkit/bin/check-cards.mjs:11-14`.
- **Assumption 2 (`README.md`'s first table is the sole source of `framework.mjs` `recordSections`):** True, verified in `framework.mjs` via `#268` and `check-cards.mjs`.
- **Risk 1 (trimming structural lines breaks parsers/tests):** True and mitigated by keeping structural lines and running `check-cards.mjs` plus affected tests, except for the unmentioned `> Realizes:` regex hook at `govkit/bin/lib/action.mjs:2332` (see finding 5).
- **Risk 2 (trimming prose causes agents to omit required detail):** Understated as written because deleting "not applicable", Findings format, and follow-up bullet instructions from template fences while emitting them only in `record-cmd.mjs` `describe()` leaves every handed worker packet (`hand.mjs:630-640`) and `plan.md` draft (`action.mjs:2322-2336`) without those instructions at all (see finding 2).
- **Research surface coverage:** The plan's `Research relied on` cites `#259`, `#260`, and `#261` instead of the actual `templates-trimmed` delta reports `#266`, `#267`, and `#268` (see finding 1).

## Can the tasks deliver the meaning and serve the purposes?
Not as currently written:
- **Item `templates-trimmed` gap:** The item states "Kept sentences with no evidence found are listed in the plan for you to keep or cut." The plan's `Decisions` section asks the owner to cut 13 sentences in `plan.md`/`plan-ledger.md` and keep prompts in the other templates without listing the sentences in the plan (citing wrong research numbers `#260 §5` and `#259 §5` instead) (see finding 3).
- **Shared-line gap:** The item states "The lines repeated across sections are said once for all templates." Emitting them only in `record-cmd.mjs` `describe()` omits handed worker packets (`hand.mjs`) and `plan.md` drafts (`action.mjs`), so the tasks cannot deliver complete guidance to all record writers (see finding 2).
- **Capability `kit-text` (R1–R4):** No requirements change; R1–R4 stay true once the plan's citations, shared-line delivery, and owner keep-or-cut list are fixed.

## Is the plan's level right?
Rated independently by `govkit/rules/ratings.md`:
- **Risk: middle — agree.** Reversible via git revert, checked by unit tests and a live trial, but trimming all ten templates and moving shared guidance to code risks dropping governance prompts or parser hooks across every stage.
- **Reach: high — agree.** All ten record templates and `record-cmd.mjs` (plus `hand.mjs`/`action.mjs`) are used by every governed stage and action across the kit.
- **Openness: low — disagree (too low; should be `middle`).** By `govkit/rules/ratings.md`, openness is rated on the problem as the owner brings it ("low when it allows one obvious answer, middle when it allows a few... Choosing an answer does not lower it"). Here the item explicitly leaves keep-or-cut choices for no-evidence sentences to the owner (and the plan itself carries an `- **Ask:**` decision), and there are multiple workable designs for emitting shared lines across `record-cmd.mjs`, `hand.mjs`, and `action.mjs` as well as handling `testing-guide.md` and key lists. Rating openness `low` skips `ask-first` and `challenge` review; this is a finding touching the meaning (see finding 6).

## What could be improved
none

## Findings
- [corrected] Plan cites `#259`, `#260`, and `#261` (which belong to `simple-revision-no-extra-stop`) instead of the actual `templates-trimmed` delta reports `#266`, `#267`, and `#268` in `Openness`, `Parts affected`, `Simpler alternatives considered`, `Decisions`, `Risks and assumptions`, `Research relied on`, and Task 2 (`research #260 §5`) · evidence: `plans/templates-trimmed/plan.md` and `records:research.md` entries 259–268 · touches: meaning · why: Updated all research citations from #259/#260/#261 to #266/#267/#268 in plan.md
- [corrected] Emitting shared "not applicable", Findings format, and follow-up instructions only in `govkit/bin/lib/record-cmd.mjs` (`describe()`) omits handed worker packets (`govkit/bin/lib/hand.mjs:630-640`, which builds skeletons via `newEntry()` directly) and `plan.md` drafts (`govkit/bin/lib/action.mjs:2322-2336` and `record-cmd.mjs:205-211,243`), so deleting those lines from template fences silently drops them for workers and plan drafts · evidence: `govkit/bin/lib/hand.mjs:630-640`, `govkit/bin/lib/record-cmd.mjs:205-211,243`, `govkit/bin/lib/action.mjs:2322-2336` · touches: meaning · why: Expanded shared-instruction emission to records.mjs (newEntry), record-cmd.mjs (describe), and action.mjs (draftPlanRun) in Meaning and Task 1
- [corrected] The plan does not list the kept sentences with no evidence found for the owner to keep or cut, as item `templates-trimmed` requires ("Kept sentences with no evidence found are listed in the plan for you to keep or cut"); its `Decisions` ask only points to research reports (with wrong entry numbers) that the owner ask does not show · evidence: `plans/templates-trimmed/plan.md` `## Decisions` ("No-evidence kept sentences") and item `templates-trimmed` `## What changes` · touches: meaning · why: Listed all 13 plan/plan-ledger no-evidence keeps and the remaining templates' section prompts directly in Decisions for the owner ask
- [corrected] Task 5 (live end-to-end trial) specifies the run count (3 runs) but omits the cost cap required by `govkit/standards/live-check.md` rule 7 ("approved once with its run count and cost cap") · evidence: `plans/templates-trimmed/plan.md` `## Tests` and Task 5; `govkit/standards/live-check.md:14-15` · touches: meaning · why: Added 2 cost cap to the 3-run live trial in Executive summary, Decisions, Tests, and Task 5
- [corrected] Task 2.1 removes command-owned field explanations from `govkit/records/plan.md` without preserving the `^> Realizes: .*$` line that `draftPlanRun` (`govkit/bin/lib/action.mjs:2332`) replaces to inject realizable requirement names into new plan drafts · evidence: `govkit/bin/lib/action.mjs:2332` and `govkit/records/plan.md:179` · touches: tasks · why: Preserved the Realizes instruction line replaced by draftPlanRun in Executive summary, What changes where, Risks, and Task 2.1
- [corrected] `Openness` is rated `low` but should be `middle`: the item explicitly leaves no-evidence keep-or-cut choices to the owner (reflected in the plan's `- **Ask:**`), and delivering shared cross-template instructions across `record-cmd.mjs`, `hand.mjs`, and `action.mjs` admits multiple workable designs; rating it `low` improperly routes away from `ask-first` and `challenge` review · evidence: `plans/templates-trimmed/plan.md` ratings and `## Decisions`; `govkit/rules/ratings.md:25-28` · touches: meaning · why: Raised Openness to middle in plan.md to reflect owner keep-or-cut and shared-instruction design choices

---

entry: 2
kind: plan-review
record: plan-ledger
plan: templates-trimmed
action: plan-review
route: passed
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 0ec528727
summary: All six findings from entry 1 are corrected and the challenge-level checks pass with two implementation notes for Task 1.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Commit `0ec528727` (diff `7fb46d7e3..0ec528727`): `plans/templates-trimmed/plan.md`, `plans/templates-trimmed/ledger.md` (entry 1), item `templates-trimmed` and capability `kit-text` purpose on `records`, `capabilities/kit-text.md` (R1–R4), and research `#109`, `#110`, `#266`, `#267`, `#268`. Also read `govkit/rules/ratings.md`, `govkit/standards/live-check.md`, `govkit/bin/check-cards.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `tests/govkit/record.test.mjs`, and `tests/govkit/records.test.mjs`. No tests were run.

## Do the tasks carry the whole meaning and nothing more?
Checked all corrections touching Meaning, Parts affected, and Tasks 1–5:
- **Parts affected and Task 1 (finding 2):** `Parts affected` and Task 1 now include `govkit/bin/lib/records.mjs` (`newEntry()`, feeding `hand.mjs` worker skeletons and drafts), `govkit/bin/lib/record-cmd.mjs` (`describe()` and `intent-review` removal), and `govkit/bin/lib/action.mjs` (`draftPlanRun` for `plan.md`), with `govkit/bin/lib/hand.mjs` on Task 1's `Read:` list and direct unit tests in `tests/govkit/record.test.mjs`. Implementation note for Task 1's executor: on foot records (`items`, `capability`, `follow-ups`), shared `> ` lines must not be placed before `# <title>` (which would trip `record-cmd.mjs:473` for `purpose`), and `describe()` (`record-cmd.mjs:155-156`) already prints `> ` lines from non-ledger drafts, so avoid double-printing them (see note 1).
- **Research citations in Task 2 (finding 1):** Task 2.1 and 2.2 now cite `research #267 §5` (matching `records:research.md` entry 267), and all other citations in the plan are updated from `#259`/`#260`/`#261` to `#266`/`#267`/`#268`.
- **`> Realizes:` hook in Task 2.1 (finding 5):** Task 2 now lists `govkit/bin/lib/action.mjs` in `Read:`, and Task 2.1 explicitly preserves `^> Realizes: .*$` replaced by `draftPlanRun` (`action.mjs:2332`).
- **Task 5 cost cap (finding 4):** Task 5.1, 5.2, and Proof now specify the `$12` cost cap alongside the 3 counted runs and verified cleanup.
- Everything else in Tasks 3–4 and `Kit text proof` is unchanged since entry 1.

## Are the Tests and Documentation sections sound?
- **Tests:** Updated to cover shared-instruction emission across `describe()`, `newEntry()` (handed worker skeletons), and `draftPlanRun` (`plan.md`) in `tests/govkit/record.test.mjs` (finding 2), and the Task 5 live end-to-end trial now states both its run count (3 counted runs) and `$12` cost cap per `govkit/standards/live-check.md` rule 7 (finding 4), with distinct value and retirement condition intact.
- **Documentation:** unchanged since entry 1.

## Are the stated risks true, and what was left out?
- **Risk 1 (structural breakage):** Updated to name `^> Realizes: .*$` and `action.mjs` alongside headings, `When:` conditions, `(written by the command)` markers, and `<placeholder>`s (finding 5); verified against `action.mjs:2332` and `check-cards.mjs:11-16`.
- **Risk 2 (prose trimming causes omitted record detail):** Now accurate because shared guidance reaches all three entry points (`newEntry()`, `describe()`, `draftPlanRun`) and the 3-run live trial includes its `$12` cost cap (findings 2 and 4).
- **Assumptions and research citations:** Citations updated to `#268` (finding 1); both assumptions remain verified against `check-cards.mjs:12-17` and `framework.mjs:454-458`.
- **Left out:** One low-severity implementation hazard in Task 1—putting shared `> ` lines ahead of `# <title>` in `newEntry()` on foot records would fail `record-cmd.mjs:473` (`purpose` must start with `# <id>\n`), and printing shared lines in both `newEntry()` and non-ledger `describe()` would duplicate them—captured as note 1 rather than an open finding because Task 1's tests catch both immediately.

## Can the tasks deliver the meaning and serve the purposes?
Yes:
- **Item `templates-trimmed` no-evidence keep-or-cut list (finding 3):** `## Decisions` now lists all 13 no-evidence kept sentences in `plan.md` (8) and `plan-ledger.md` (5) individually and summarizes the remaining templates' section prompts directly under `- **Ask:**`, which `plan.mjs:88-98` (`bullets`) collects whole into the owner ask.
- **Shared cross-template instructions (finding 2):** Emitting once across `records.mjs` (`newEntry()`), `record-cmd.mjs` (`describe()`), and `action.mjs` (`draftPlanRun`) delivers shared guidance to planners, reviewers, and handed workers alike.
- **Capability `kit-text` (R1–R4):** Unchanged requirements stay true; R1 placement, R2 lowered limits, and R3 kit-text proof are satisfied.

## Is the research enough to judge the approach?
Yes. Every decision and claim in the Meaning rests on `#109`, `#110`, `#266`, `#267`, and `#268` (all checked against `main` `48af87a75` and current `govkit/bin/lib/` code):
- Per-unit verdicts, homes, no-evidence keep lists, and projected sizes (~6.1–6.7 KB for `plan.md`, ~8.6–9.0 KB for `plan-ledger.md`, and the eight remaining templates) rest on `#109`, `#110`, `#266`, and `#267`.
- Structural parser/validator invariants (`templateOf`, `entryDef`, `check-cards.mjs`, `README.md` catalogue table, `text-limits.mjs --lower`), test pins, `what-every-record-asks.md`, and live-trial verification precedents (`cards-trimmed`, `rules-trimmed`) rest on `#268`.
- The one unchecked item noted in `#110`/`#266` (whether trimming `capability.md`'s `requirements` fence affects `templatePlaceholders`) does not affect this plan because Task 3.5 preserves the requirements shape. No blocking question was left unasked.

## Is there a better way the plan did not list?
Tested both rejected alternatives in `Simpler alternatives considered`—template-only trim (correctly rejected: drops shared guidance because `header.md` prose is never rendered) and migrating `header.md`/foot key lists into code (correctly rejected: out of scope for ~2 KB at higher risk)—and checked two further alternatives against `govkit/bin/lib/records.mjs`, `record-cmd.mjs`, and `action.mjs`:
1. **Single shared-guidance helper in `records.mjs` (refinement of Task 1):** Defining one helper in `records.mjs` (used by `newEntry()`, `draftPlanRun`, and ledger-only branches of `describe()`) avoids duplicating the shared-instruction string across three modules and avoids double-printing on non-ledger `describe()`. Captured as note 2 (fits within Task 1 without changing the Meaning).
2. **Putting shared "not applicable" / Findings guidance in `govkit/rules/always.md`:** Worse than code emission because `always.md` is loaded in every session even when no record is filled (breaks `kit-text` R1 P3/P5 and raises `always.md`'s size limit).
What could make the chosen approach fail: dropping the last `> ` line from any `## ` section (`check-cards.mjs:13`), placing a `> ` line before `# <title>` on a `purpose` draft (`record-cmd.mjs:473`), or over-trimming a writer-judgment prompt so real agents omit required detail in the Task 5 live trial.

## Is the plan's level right?
Rated independently by `govkit/rules/ratings.md`:
- **Risk: middle — agree.** Reversible via git revert and bounded by structural tests plus the `$12`-capped live trial, but trimming all ten record templates and adding shared-instruction emission across `records.mjs`, `record-cmd.mjs`, and `action.mjs` risks dropping governance prompts or parser hooks across every stage.
- **Openness: middle — agree (corrected from `low`).** The item explicitly leaves no-evidence keep-or-cut choices to the owner (`- **Ask:**` in `Decisions`), and delivering shared cross-template instructions across `newEntry()`, `describe()`, and `draftPlanRun` admits a few workable designs.
- **Reach: high — agree.** All ten record templates and `records.mjs`/`record-cmd.mjs`/`action.mjs` are used by every governed stage and action across the kit.

## What could be improved
none

## Findings
- [note] In Task 1, placing shared `> ` lines before `# <title>` in `newEntry()` on foot records would trip `record-cmd.mjs:473` (`purpose` must start with `# <id>\n`), and `describe()` (`record-cmd.mjs:155-156`) already prints `> ` lines from non-ledger drafts, so the executor should place shared lines after `# <title>` on foot records and avoid duplicating them in `describe()` · evidence: `govkit/bin/lib/records.mjs:216-217`, `govkit/bin/lib/record-cmd.mjs:155-156,473`
- [note] Alternative considered (refinement, no meaning change): centralize the shared-instruction text in one helper in `govkit/bin/lib/records.mjs` consumed by `newEntry()`, `draftPlanRun`, and ledger branches of `describe()` rather than duplicating string literals across the three files; putting the text in `govkit/rules/always.md` was rejected as worse under `kit-text` R1/R2 · evidence: `govkit/bin/lib/records.mjs:201-218`, `govkit/bin/lib/record-cmd.mjs:134-161`, `govkit/bin/lib/action.mjs:2322-2339`
