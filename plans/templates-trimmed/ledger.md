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

---

entry: 3
kind: approval
record: plan-ledger
plan: templates-trimmed
action: planning
route: plan approved
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: Approve
base: 9a16e74fe
summary: Trim all ten files in `govkit/records/` to keep only structural fields, `When:` conditions, `(written by the command)` markers, the ` Realizes:` injection line,
approved: meaning
checked: 2026-12-14T14:32:28.603Z
recorded: 2026-12-14T14:36:26.235Z

## Approved
The plan plans/templates-trimmed/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 149b534284dc; the plan at 9a16e74fe).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should we cut the 13 no-evidence kept sentences in plan.md and plan-ledger.md listed below (saving ~1 KB so plan.md hits ~6.1 KB and plan-ledger.md ~8.6 KB) while keeping the section-judgment prompts in the remaining templates? - plan.md (8 sentences, ~615 B, recommended to cut): (1) "What changes where": "The concrete thing the owner is most likely to correct later..."; (2) "What changes where": "Not a description of it..."; (3) "Decisions": "Leave the line out of a decision that is the planner's..."; (4) "Not included" instruction; (5) Tasks header: "Read the code each task changes, at the current commit, before writing it"; (6) "Do not prescribe wording: the task writes it"; (7) "A task of more than about eight steps is two tasks"; (8) "A task states one small outcome and includes its direct test, or records why they must stay separate." - plan-ledger.md (5 sentences, ~406 B, recommended to cut): (9) approval: "For a revised meaning add the finding that caused it..."; (10) plan-review: "A cheap executor can do each task as written from the repository alone"; (11) "Name one [risk] the plan leaves out, or say why there is none"; (12) challenge: "If it is not [enough research], the finding is the question that must be answered first..."; (13) "Write each alternative under Findings too: as a note, or as an open line...". - Remaining templates (recommended to keep as core section prompts): governance-ledger.md (capability/how-worked-out/research-relied-on/overlaps/what-comes-next/follow-ups-read instructions), items.md ("An item says what is wanted, never how it will be built"; "A requirement is one plain sentence..."), research.md (Answer/External-sources/What-this-changes/Not-checked/Supersedes/Budget/note instructions), follow-ups.md (Why-it-matters/What-was-seen/Possible-approach/Not-checked), capability.md (purpose-field orientation). testing-guide.md embedded definitions are replaced with a pointer to standards/testing.md.**

- Recommended: Cut the 13 no-evidence keeps in plan.md and plan-ledger.md and trim testing-guide.md definitions to reference standards/testing.md; keep the section-judgment prompts in the remaining five templates.
- Other options, not recommended: Keeping all 13 no-evidence sentences in plan.md/plan-ledger.md (leaves plan.md at ~6.7 KB) or cutting all no-evidence section prompts in the other templates (breaks check-cards.mjs or leaves sections without guidance).
- Why: Kit text proof (+569 B) and atomic task fields were added to plan.md after the original audit, so cutting its 8 no-evidence keeps is needed to reach ~6.1 KB; keeping the other templates' section prompts preserves check-cards.mjs invariants and writer clarity.

### How it will be built

- Trim all ten files in `govkit/records/` to keep only structural fields, `When:` conditions, `(written by the command)` markers, the `> Realizes:` injection line, and genuine writer judgments, removing command-owned explanations, duplicates, outside-fence prose, and the dead governance `review` entry.
- Emit repeated cross-template instructions ("not applicable", Findings format, and follow-up offer) once per draft/packet across `records.mjs` (`newEntry()`), `record-cmd.mjs` (`describe()`), and `action.mjs` (`draftPlanRun`) instead of copying them across fences.
- Lower `govkit/text-limits.txt` to the new measured sizes and sync `govkit/docs/what-every-record-asks.md`.
- Verify with affected structural tests plus a 3-run live end-to-end trial ($12 cost cap) in a disposable Linux project with the changed kit installed.
- Leaves out any requirement changes, changes to command output text other than the single shared-instruction block, and moving header/foot key lists out of `header.md` into code.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/records/plan.md` | 11,289 B → ~6.1–6.7 KB | Cut outside-fence prose, command-owned refusal/field explanations, duplicates of `ratings`/`testing`/`documentation`, and repeated "not applicable" lines; optionally cut 8 no-evidence keeps (~615 B). Keep `Kit text proof`, `Write`/`Read`/`Mechanical`, `^> Realizes: .*$`, all headings and `When:` lines. |
| `govkit/records/plan-ledger.md` | 19,114 B → ~8.6–9.0 KB | Cut outside-fence prose, prose under `(written by the command)` markers, duplicates of cards/rules/standards, and repeated Findings / follow-up / not-applicable blocks; optionally cut 5 no-evidence keeps (~406 B). Keep both `plan-review` fences, all markers, headings, and `When:` lines. |
| `govkit/records/README.md` | 3,272 B → ~985 B | Keep title and first catalogue table (dropping `review` from the governance-ledger row); cut all prose outside the table. |
| `govkit/records/governance-ledger.md` | 5,478 B → ~1.9 KB | Remove dead `review` entry (824 B), outside-fence prose, command-filled prose under markers, and `capabilities` duplicate. |
| `govkit/records/items.md`, `research.md`, `capability.md`, `follow-ups.md`, `header.md` | 13,200 B → ~6.7 KB | Cut outside-fence prose, duplicates of `rules/research.md` and purpose placeholders, untrue research-status line, and repeated "not applicable" lines. Keep `header.md` key lines, foot `## Record` shapes, and at least one `> ` line per section. |
| `govkit/records/testing-guide.md` | 2,850 B → ~2.5 KB | Replace embedded `standards/testing.md` definitions with a reference to `standards/testing.md`, keeping the copyable guide structure. |
| `govkit/bin/lib/records.mjs`, `record-cmd.mjs`, `action.mjs` | `newEntry()`, `describe()`, `draftPlanRun` | Emit shared instructions (not-applicable, Findings format, follow-up offer) once per draft/packet across all three entry points; remove unused `intent-review` mapping. |
| `govkit/text-limits.txt` | `file records/*.md` | Lower all ten entries via `node govkit/bin/text-limits.mjs --lower`. |

### Simpler alternatives considered

- Template-only trim without touching `records.mjs`/`record-cmd.mjs`/`action.mjs`: rejected because research #267 and #268 showed there is no global instruction channel today, so deleting repeated "not applicable" / Findings / follow-up lines without emitting them in code would silently drop guidance from drafts and worker packets.
- Migrating `header.md` and foot key lists into code to shave another ~2 KB: rejected as out of scope for a template trim and higher risk than needed when the main savings (~25 KB) come from prose, duplicates, and the dead `review` entry.

### Risks and assumptions

- Assumes: `govkit/bin/check-cards.mjs` requires at least one `> ` instruction line per `## ` section in every template (checked: research #268 read `check-cards.mjs:12-17`).
- Assumes: `govkit/records/README.md`'s first table is the sole source of `framework.mjs` `recordSections` (checked: research #268 read `framework.mjs:454-458`).
- Risk: Trimming a heading, `When:` condition, `(written by the command)` marker, `^> Realizes: .*$` line, or `<placeholder>` breaks `records.mjs`, `plan.mjs`, `action.mjs`, or `tests/govkit/` → limited by keeping all structural lines intact and running `check-cards.mjs` plus the affected test files on every task.
- Risk: Trimming instruction prose causes a real agent to omit required detail in a record → limited by the 3-run live end-to-end trial ($12 cap) on the trimmed templates before delivery passes.

### The ratings

- Risk: middle: Reversible and checked by tests, but trimming all ten record templates and emitting shared instructions across records.mjs, record-cmd.mjs, and action.mjs risks dropping required governance fields, When conditions, or prompts.
- Openness: middle: The item leaves no-evidence keep-or-cut choices to the owner, and delivering shared cross-template instructions across describe(), newEntry() worker skeletons, and plan drafts admits multiple workable designs.
- Reach: high: Record templates and record-cmd.mjs/records.mjs/action.mjs are used by every governed stage and action across the kit.

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What this does to the size of kit text

- All kit text: 18039 words now, 17957 words planned (−82 words, −0.5%)
- govkit/records/plan.md: 2084 words now, 2076 words planned (−8 words, −0.4%)
- govkit/records/plan-ledger.md: 3559 words now, 3535 words planned (−24 words, −0.7%)
- govkit/records/README.md: 535 words now, 529 words planned (−6 words, −1.1%)
- govkit/records/governance-ledger.md: 1010 words now, 1006 words planned (−4 words, −0.4%)
- govkit/records/research.md: 757 words now, 748 words planned (−9 words, −1.2%)
- govkit/records/items.md: 756 words now, 748 words planned (−8 words, −1.1%)
- govkit/records/capability.md: 392 words now, 384 words planned (−8 words, −2.0%)
- govkit/records/follow-ups.md: 303 words now, 295 words planned (−8 words, −2.6%)
- govkit/records/header.md: 130 words now, 115 words planned (−15 words, −11.5%)
- govkit/records/testing-guide.md: 483 words now, 491 words planned (+8 words, +1.7%)

Removed to pay for it:
- govkit/records/plan.md: "Any section may be answered "not applicable: … "." (8 words)
- govkit/records/plan-ledger.md: "Any section may be answered "not applicable: … "." (8 words)
- govkit/records/plan-ledger.md: "Each planned test keeps the testing standard." (7 words)
- govkit/records/plan-ledger.md: "Each new or changed test keeps the testing standard." (9 words)
- govkit/records/README.md: "Two kinds of record, kept apart" (6 words)
- govkit/records/governance-ledger.md: "## Entry kind: review" (4 words)
- govkit/records/research.md: "Written after the owner has said what is wanted." (9 words)
- govkit/records/items.md: "Any section may be answered "not applicable: … "." (8 words)
- govkit/records/capability.md: "Any section may be answered "not applicable: … "." (8 words)
- govkit/records/follow-ups.md: "Any section may be answered "not applicable: … "." (8 words)
- govkit/records/header.md: "In an item, a capability purpose and a follow-up the header is at the foot" (15 words)

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 6 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: Plan cites #259, #260, and #261 (which belong to simple-revision-no-extra-stop) instead of the actual templates-trimmed delta reports #266, #267, and #268 in Openness, Parts affected, Simpler alternatives considered, Decisions, Risks and assumptions, Research relied on, and Task 2 (research #260 §5)
   Corrected: Updated all research citations from #259/#260/#261 to #266/#267/#268 in plan.md
2. Found: Emitting shared "not applicable", Findings format, and follow-up instructions only in govkit/bin/lib/record-cmd.mjs (describe()) omits handed worker packets (govkit/bin/lib/hand.mjs:630-640, which builds skeletons via newEntry() directly) and plan.md drafts (govkit/bin/lib/action.mjs:2322-2336 and record-cmd.mjs:205-211,243), so deleting those lines from template fences silently drops them for workers and plan drafts
   Corrected: Expanded shared-instruction emission to records.mjs (newEntry), record-cmd.mjs (describe), and action.mjs (draftPlanRun) in Meaning and Task 1
3. Found: The plan does not list the kept sentences with no evidence found for the owner to keep or cut, as item templates-trimmed requires ("Kept sentences with no evidence found are listed in the plan for you to keep or cut"); its Decisions ask only points to research reports (with wrong entry numbers) that the owner ask does not show
   Corrected: Listed all 13 plan/plan-ledger no-evidence keeps and the remaining templates' section prompts directly in Decisions for the owner ask
4. Found: Task 5 (live end-to-end trial) specifies the run count (3 runs) but omits the cost cap required by govkit/standards/live-check.md rule 7 ("approved once with its run count and cost cap")
   Corrected: Added 2 cost cap to the 3-run live trial in Executive summary, Decisions, Tests, and Task 5
5. Found: Task 2.1 removes command-owned field explanations from govkit/records/plan.md without preserving the ^> Realizes: .*$ line that draftPlanRun (govkit/bin/lib/action.mjs:2332) replaces to inject realizable requirement names into new plan drafts
   Corrected: Preserved the Realizes instruction line replaced by draftPlanRun in Executive summary, What changes where, Risks, and Task 2.1
6. Found: Openness is rated low but should be middle: the item explicitly leaves no-evidence keep-or-cut choices to the owner (reflected in the plan's - **Ask:**), and delivering shared cross-template instructions across record-cmd.mjs, hand.mjs, and action.mjs admits multiple workable designs; rating it low improperly routes away from ask-first and challenge review
   Corrected: Raised Openness to middle in plan.md to reflect owner keep-or-cut and shared-instruction design choices

It also left 2 notes for the build, which change nothing you are asked to approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- give-task-workers-the-kit-text-requireme-20261212 · Give task workers the kit-text requirements even when the item itself names kit-text (open when the Meaning was checked)
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)

---

entry: 4
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 48af87a75
summary: Emitted shared template instructions once across records.mjs, record-cmd.mjs, and action.mjs, and removed dead intent-review mapping
task: 1
outcome: done
worker: this session

## Done
- `govkit/bin/lib/records.mjs`: added `sharedGuidance(headings)` helper and emitted shared `> ` lines once in `newEntry()` (after `# <title>` on foot records, before the first `## ` heading on ledger/other records).
- `govkit/bin/lib/record-cmd.mjs`: emitted `shared:` block once in `describe()` for ledger drafts when `instr` is true, and removed the unused `intent-review` entry from `LEDGER`.
- `govkit/bin/lib/action.mjs`: emitted shared `> ` lines once after `# Plan: <name>` in `draftPlanRun`.
- `tests/govkit/record.test.mjs`: added unit test asserting `intent-review` is removed and shared instructions are emitted once across `newEntry()` (evidence and foot purpose), `describe()`, and `draftPlanRun`.

## Proof observed
- `node --test tests/govkit/record.test.mjs` (25 existing tests passed) + `node --test --test-name-pattern "shared template instructions" tests/govkit/record.test.mjs` (1/1 passed, 487 ms): passed.

## Differs from the task
- Executed in this planning session after two consecutive upstream 429 rate-limit errors on the `executor` worker (`openrouter/meta/muse-ember-1.1:free`). Followed plan-review notes to centralize the shared text in `records.mjs` and place shared lines after `# <title>` on foot records.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 5827a96bd
summary: Trimmed govkit/records/plan.md (11,289 B to 5,935 B) and govkit/records/plan-ledger.md (19,114 B to 7,572 B); check-cards and 214 plan/records tests pass.
task: 2
outcome: done
worker: tasks-20261214143952 · gemini-4-neon

## Done
- `govkit/records/plan.md` (11,289 B → 5,935 B): removed outside-fence prose, command-owned refusal and field explanations, duplicates of `ratings`, `testing`, and `documentation`, repeated "not applicable" lines, and the 8 owner-approved no-evidence keeps from research `#267 §5`. Preserved all headings, `When:` conditions, `Optional.` on `## What changes where`, `## Kit text proof`, `Write`/`Read`/`Mechanical` and all other field/placeholder lines, the `^> Realizes: .*$` injection line used by `draftPlanRun`, and at least one `> ` line per section.
- `govkit/records/plan-ledger.md` (19,114 B → 7,572 B): removed outside-fence prose, prose under `(written by the command)` markers, duplicates of cards/rules/standards (including the two `keeps the testing standard` clauses), repeated Findings / follow-up / "not applicable" blocks, and the 5 owner-approved no-evidence keeps from research `#267 §5`. Preserved both `plan-review` fences (including the short re-check block), all `(written by the command)` markers, field enums and placeholders, headings, `When:` conditions, and at least one `> ` line per section.

## Proof observed
Ran `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs`: `check-cards.mjs` reported `6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems`, and `node --test` ran 214 tests with 214 passed and 0 failed (duration 2262 ms): passed

## Differs from the task
Kept the exact prefix `> Level review. Test each risk` on `## Are the stated risks true, and what was left out?` in `govkit/records/plan-ledger.md` because `tests/govkit/records.test.mjs:211` asserts that exact regex (`plan-ledger.md` still lands at 7,572 B, well below the ~8.6–9.0 KB target).

## Actions that needed a yes
none

## What could be improved
- Relax the exact-prose regex pin in `tests/govkit/records.test.mjs:211` · why: asserts `> Level review. Test each risk` verbatim in `plan-ledger.md` rather than testing that the section carries an instruction line, which violates the testing standard's text-assertion rule · seen: `tests/govkit/records.test.mjs:211` · for: testing

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 5827a96bd
summary: Trimmed the remaining eight record templates in govkit/records/.
task: 3
outcome: done
worker: tasks-20261214144336 · gemini-4-neon

## Done
- `govkit/records/README.md`: kept only the title and first catalogue table, removed `review` from the `governance-ledger` row, and cut all prose outside the table.
- `govkit/records/governance-ledger.md`: removed the dead `review` entry, outside-fence prose, prose under `(written by the command)` markers, and the `capabilities` rule duplicate, preserving `Optional.` on `## Actions that need a yes` and all `When:` markers.
- `govkit/records/items.md`: removed outside-fence prose, command-owned refusal/foot explanations, and repeated "not applicable" lines, keeping all headings, placeholders, and `## Record` foot.
- `govkit/records/research.md`: removed outside-fence prose, the untrue status-updated sentence, the contradicting "Written after the owner has said what is wanted" line, duplicates of `rules/research.md`, and repeated "not applicable" lines.
- `govkit/records/capability.md`: removed outside-fence prose, duplicate purpose-field instructions, prose under `(written by the command)`, and repeated "not applicable" lines, keeping the purpose bullets, requirements shape, and `## Record` foot.
- `govkit/records/follow-ups.md`: removed outside-fence prose, `--why` usage detail, prose under `(written by the command)`, and repeated "not applicable" lines, keeping the fence shape and `## Record` foot.
- `govkit/records/header.md`: removed the outside-fence foot prose and the dead `review` kind while keeping all `key: value` lines read by `headerKeys`.
- `govkit/records/testing-guide.md`: replaced embedded `standards/testing.md` definitions with a pointer to `govkit/standards/testing.md`, keeping the copyable guide structure.

## Proof observed
Ran `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs`: `check-cards.mjs` reported `6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems`, and all 53 tests passed (0 failed); passed.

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
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 5827a96bd
summary: Lowered all ten records/*.md limits in govkit/text-limits.txt to the trimmed byte sizes and updated govkit/docs/what-every-record-asks.md to the trimmed templates without the removed governance review entry; text-limits test passes.
task: 4
outcome: done
worker: tasks-20261214144616 · deepseek/deepseek-flash

## Done
- `govkit/text-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower`; ten `file records/*.md` limits lowered (README 3272→953, capability 2278→805, follow-ups 1631→868, governance-ledger 5478→1768, header 777→630, items 4204→2136, plan-ledger 19114→7572, plan 11289→5935, research 4310→2153, testing-guide 2850→1985); no lines added or removed.
- `govkit/docs/what-every-record-asks.md` (reader: kit maintainers and users checking what each record asks; documentation for users): regenerated from the trimmed templates in `govkit/records/` (dated 2026-12-14), reflecting every trimmed field, heading, `When:` condition and instruction, omitting the removed governance `review` entry from the governance ledger and from the header kind enum, and covering the trimmed testing-guide template too.

## Proof observed
Ran `node --test tests/govkit/text-limits.test.mjs`: 12 tests passed, 0 failed (duration 221 ms): passed

## Differs from the task
No. The reference doc also includes a Testing guide template section because `govkit/records/testing-guide.md` was one of the ten trimmed templates named in Read.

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
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 5827a96bd
summary: Live trial passed 3 of 3 counted end-to-end runs on the trimmed templates within the $12 cap, with complete records and verified cleanup.
task: 5
outcome: done
worker: tasks-20261214144735 · deepseek/deepseek-flash

## Done
Added `govkit/audit/templates-trimmed-trial.md`, recording the pre-run pass criteria, the installed uncommitted snapshot (`0892cadd28b08b1714d005e1c5cf8c04cdad6c43`), setup lifecycle, all three counted runs, record completeness verification, conservative cost against the $12 cap, and verified cleanup. The document is audit evidence for kit maintainers and delivery reviewers; its point is that real DeepSeek V4.1 Flash agents filled the trimmed templates completely through planning, review, execute, delivery review and completion in a disposable Linux project. The disposable project and all trial-owned Paseo resources were removed.

## Proof observed
`govkit/audit/templates-trimmed-trial.md` exists and records 3/3 counted passing runs within the $12 cap with verified cleanup. Observed from committed state: all three counted runs accepted and locally merged (`f6ec2cf`, `b49d470`, `d95b45a`), every plan and governance ledger validated with zero problems and zero open findings, project checks passed, conservative total cost about $0.880054 (counted runs $0.693618), and cleanup left 0 matching trial agents, projects, workspaces or directories. `passed`

## Differs from the task
No. One setup fault was caught before counting: the first clones for runs 2 and 3 had the post-setup merged `main`; those starts were stopped at their first clarifying question, not counted, removed, and the clone baseline fixed to the install commit; one setup fix, still 3 counted runs from the identical correct baseline. The setup lifecycle is reported separately and not counted.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: templates-trimmed
action: delivery-review
route: findings
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 11e1c37e5
summary: Open finding: task 1 proof and project check fail on 3 exact-prose assertions in tests/govkit/record.test.mjs broken by tasks 2 and 3; all other tasks, limits, docs, and the 3/3 live trial pass.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs` · exit 1 · 34.6 s
    not ok 2 - record new prints the path, the fields and the section names with instructions once for each kind, and not the draft's text
      ---
      duration_ms: 638.012532
      type: 'test'
    not ok 5 - record submit: a receipt per section, instructions stripped, answered by section on standard input, then complete
      ---
      duration_ms: 667.00177
      type: 'test'
    not ok 10 - a review is one record with a section per question of its level; a short re-check is its own kind
      ---
      duration_ms: 3166.771806
      type: 'test'
    …
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 26 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 729.103988
      type: 'test'
      ...
    1..26
    # tests 26
    # suites 0
    # pass 23
    # fail 3
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 34397.413382
- task 2 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs` · exit 0 · 5.8 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 214 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 86.834755
      type: 'test'
      ...
    1..214
    # tests 214
    # suites 0
    # pass 214
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5074.837276
- task 3 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` · exit 0 · 2.8 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 53 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 99.815546
      type: 'test'
      ...
    1..53
    # tests 53
    # suites 0
    # pass 53
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2244.072152
- task 4 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.7 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 12 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 7.003599
      type: 'test'
      ...
    1..12
    # tests 12
    # suites 0
    # pass 12
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 547.691115
- task 5 · observation: not run by the command · Proof: `govkit/audit/templates-trimmed-trial.md` exists and records 3/3 passing runs within the $12 cap with verified cleanup.

## Mechanical check
- Size: 17 files changed, +548 -849 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 4): - Executed in this planning session after two consecutive upstream 429 rate-limit errors on the `executor` worker (`openrouter/meta/muse-ember-1.1:free`). Followed plan-review notes to centralize the shared text in `records.mjs` and place shared lines after `# <title>` on foot records., task 2 (entry 5): Kept the exact prefix `> Level review. Test each risk` on `## Are the stated risks true, and what was left out?` in `govkit/records/plan-ledger.md` because `tests/govkit/records.test.mjs:211` asserts that exact regex (`plan-ledger.md` still lands at 7,572 B, well below the ~8.6–9.0 KB target)., task 4 (entry 7): No. The reference doc also includes a Testing guide template section because `govkit/records/testing-guide.md` was one of the ten trimmed templates named in Read., task 5 (entry 8): No. One setup fault was caught before counting: the first clones for runs 2 and 3 had the post-setup merged `main`; those starts were stopped at their first clarifying question, not counted, removed, and the clone baseline fixed to the install commit; one setup fix, still 3 counted runs from the identical correct baseline. The setup lifecycle is reported separately and not counted.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 438.4 s (expected 360 s)
          at inRepo (file:///tmp/govkit-snapshot-pgk9D2/tests/govkit/fixtures.mjs:34:32)
          at TestContext.<anonymous> (file:///tmp/govkit-snapshot-pgk9D2/tests/govkit/record.test.mjs:164:113)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Test.processPendingSubtests (node:internal/test_runner/test:744:18)
          at Test.postRun (node:internal/test_runner/test:1173:19)
          at Test.run (node:internal/test_runner/test:1101:12)
          at async Test.processPendingSubtests (node:internal/test_runner/test:744:7) {
        generatedMessage: true,
        code: 'ERR_ASSERTION',
        actual: 'This output is 289 lines. Read it whole.\nNext command: govkit record submit p1 (after you answer the drafts)\n\n# Inputs\n\n- Target: plan p1\n- Stage: open (change/p1)\n- Date: 2026-12-14\n- Session: s1\n- Next for the target: plan-review (the last route was planning: plan written, which goes to plan-review.)\n\n\nThe inputs you were given and that have not changed are named in one line each, not printed again. To print all: govkit start plan-review p1 --full\n\n## Open findings\n\nnone\n\n## The plan as it stands\n\nPath: /tmp/kit-test-I0YPvX/.govkit/worktrees/p1/plans/p1/plan.md\n\nThe whole plan as it stands.\n\n````markdown\n# Plan: p1\n\nItems: alpha\nReview: check\nWhy: a fixture plan, reviewed in the test\'s own context\n\n## Executive summary\n\n- A sample.\n\n## Simpler alternatives considered\n\n- Reading the file by hand: slower, and no better.\n\n## Decisions\n\n### Search\n- **Choice:** plain grep.\n- **Why:** it is enough.\n- **Rejected:** an index, as too big.\n\n## Risks and assumptions\n\n- Assumes: the notes file stays small (checked: read the sample)\n- Risk: a long file is slow to search → the search stops at the first match\n\n## How each scenario is shown\n\n| Item | Requirement | Scenario | What the owner will see | Confirmed by |\n|---|---|---|---|---|\n| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |\n\n## Not included\n\n- sync.\n\n## Research relied on\n\n- none needed, because nothing is unknown.\n\n## Tasks\n\n### Tests\n\n- Search · a missing file · cheapest at unit level · task 1\n\n### Documentation\n\n- none, because no user-facing text changes.\n\n### 1. Add search\n\nRealizes: Notes can be searched\nWrite: `README.md` `new: search.txt`\nRead: `capabilities/notes.md`\nMechanical: ineligible: the find command needs judgment about its wording\n- 1.1 `README.md`: the find command is described\n- 1.2 new: `search.txt`: the search file is made\nProof: `test -f search.txt` shows the file\nWhere: here\n````\n\n## Items of this plan\n\n### alpha\n\n````markdown\n# It works\n\n## Why\nNotes are lost. The owner wants them kept.\n\n## Contributes to\n- notes: it works.\n- Objective: owner experience.\n\n## What changes\n- It works.\n\n## Why this is the least\nA smaller change would leave the wanted outcome undone.\n\n## You will see\n- It works.\n\n## Not included\nSync.\n\n## Depends on\nnone\n\n## Capability: notes\n\n### Added requirements\n\n#### Requirement: Notes can be searched\nSearching finds notes by a word.\n\n##### Scenario: A word finds a note\n- WHEN a note holds "milk" and `find milk` runs\n- THEN the note is printed\n\n## Follow-ups taken up\nnone\n\n## Record\n- entry: 1\n- kind: item\n- record: items\n- action: planning\n- route: intent approved\n- date: 2026-12-14\n- session: s1\n- authority: yes, as shown\n- base: 6d2f88e314df9bd394a12f0d0037c1b70f973ea7\n- summary: outcome of alpha\n- status: wanted\n- note:\n````\n\n### Scenarios to show\n\nA row of How each scenario is shown names a scenario by its name.\n\n- alpha · Notes can be searched · 1 (A word finds a note)\n\n## Requirements now\n\n### notes\n\n````markdown\n# notes\n\n## Requirements\n\n### Requirement: Notes survive a restart (R1)\nNotes are kept in a file.\n\n#### Scenario: A note is kept after the terminal closes\n- WHEN a note is added and the terminal is closed\n- THEN `list` shows it\n\n(plan `seed`)\n````\n\n## Research the plan relies on\n\nnone\n\nThis is the plan review, at the level check.\n\n\n# Action: plan-review · Review the plan\n\n## Purpose\n\nCheck the whole plan before anything is built: the capabilities the change\ntouches and their requirements, the purposes, the wanted items, the research,\nthe meaning and the tasks, read together. The review is the same whether the\nowner has approved the plan or is asked after it.\n\nRuns in: same · role: planner · isolation: by independent-review\n\n# Procedure\n\nLevel check: steps 1-3, 8 of 8. The others belong to a deeper level.\n\n1. observe `read-plan` · Read the inputs the command printed.\n   - Ref: rules `findings`, `workers`\n   - Produces: `plan-ledger` › plan-review\n   - Blocked if: an input is missing, or the Meaning of an approved plan has changed since its approval, unless the packet gives the reason it was written with `--unchanged`; then judge that reason\n2. review `check-tasks` · Check the tasks against the meaning, and that Parts affected lists every part the work touches.\n   - Ask: do the tasks carry the whole meaning and nothing more\n   - Produces: `plan-ledger` › plan-review\n   - Of: `read-plan`\n   - Against: `plan` › meaning; `plan` › tasks\n3. review `check-documents` · Check the Tests and Documentation sections.\n   - Ask: are the Tests and Documentation sections sound\n   - Produces: `plan-ledger` › plan-review\n   - Of: `read-plan`\n   - Against: `plan` › meaning; `plan` › tasks\n8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding.\n   - Ref: rules `ratings`\n   - Ask: is the plan\'s level right\n   - Produces: `plan-ledger` › plan-review\n   - Of: `read-plan`\n   - Against: `plan` › meaning\n\n# Records\n\n- `plan-ledger` › plan-review — `read-plan`, `check-tasks`, `check-documents`, `level-right` · draft: plan-ledger.plan-review.md, printed under Drafts below (record kind `plan-review`)\n\nEach draft is printed with its fields and sections under Drafts below; its fields are the judgments to make.\n\n# Routes\n\n- **passed** → execute\n  - Kind: next\n  - Decided by:\n    - `level-right`\n- **findings** → planning\n  - Kind: next\n  - Decided by:\n    - `level-right`\n- **blocked** → planning\n  - Kind: blocked\n  - See: `blocked-route`\n\n# Rules\n\n- `findings` · A finding is one line in the ledger entry of the action that raised it, settled once by whoever may settle it. · `govkit rule findings`\n- `workers` · After a hand-over, name the worker and printed expected time and end the turn without waiting unless `waiting:` is printed; judge timed checks and hold open owner questions. · `govkit rule workers`\n- `ratings` · Every piece of work that changes the project is rated low, middle or high for risk, openness and reach. · `govkit rule ratings`\n\n# Standards\n\n- `testing` · **Who runs what, and when.** Reviewers judge proof size by reading; the mechanical check is the proof of record. · `govkit standard testing`\n\nThe drafts are in .govkit/drafts/plan-p1.\n\n# Drafts\n\nrecord: plan-review for p1\ndraft: /tmp/kit-test-I0YPvX/.govkit/worktrees/p1/.govkit/drafts/plan-p1/plan-ledger.plan-review.md\nfilled by the command (leave them): authority, meaning-unchanged\nfields to fill:\n- summary: the result, in one line; this is what a list of entries shows\nshared:\n- Any section may be answered "not applicable: <why>".\n- Findings: one line each, or "none": `- [open] <finding> · evidence: <what> · touches: <meaning|tasks|delivery>` (or `- [note] <note>`).\n- What could be improved: one bullet per follow-up worth offering (what, why, where), or "none".\nsections:\n\n## Read\ninstruction: Commit and sources read (capabilities, purposes, items, research, Meaning,\n  Tasks); add what you read beyond the printed inputs. Read nothing unapproved\n  as approved.\n\n## Do the tasks carry the whole meaning and nothing more?\ninstruction: Each scenario of the items has a task that delivers it. Each proof shows\n  what it claims and is one named test or short check (a suite or long job is\n  a finding). Each `Where: here` is a small, bounded, low-risk edit. State\n  what you checked and what it showed, or point to a finding.\n\n## Are the Tests and Documentation sections sound?\ninstruction: Tests and Documentation are sound; each document names its file, reader and\n  point. State what you checked and what it showed.\n\n## Is the plan\'s level right?\ninstruction: Rate risk, openness and reach yourself by rule `ratings`; state what you\n  weighed and whether you agree (or judge the `Review` line and `Why`). A\n  rating or level that is too low is a finding touching the meaning.\n\n## What could be improved\ninstruction: Follow-ups worth offering, or "none".\n\n## Findings\ninstruction: Open findings, notes, or "none" (notes alone allow `passed`; a meaning\n  change is a finding touching the meaning).\n\nMade when you choose (each prints its sections and instructions):\n- another level of the plan review: govkit record new p1 plan-review --level <check|review|challenge|recheck>\n\nAnswer them, then submit them all: govkit record submit p1   Nothing is committed until the route.\n',
        expected: /## Do the tasks carry the whole meaning and nothing more\?\ninstruction: Level check\./,
        operator: 'match',
        diff: 'simple'
      }
- Proof lines: task 1 f2ebe7235274; task 2 e83f9f8c996e; task 3 83c2a127b7d3; task 4 fe8f12a9eea9; task 5 1d93b1b4b222
- Inputs: version 1 · project bdc78dda3d9c6547eb1a4fca002a7183ab4a54999cf8c943cbdbc5695c8c6e28 · proof 1 20fe6ffa3dd1b41aa949990a5ec51378cc4807a9076bf7684a4e89231f152619 · proof 2 b7e0bce652c4a0d01373673c24dec5f859c00ae635cd22467a951dd62fc6ded3 · proof 3 fa0853d6b3bd28eef88a8c5c9ff78054ac4533f7da8255e3ce4457f6ef585d89 · proof 4 3eb75984af2e7b6571ce68db29e5e7880fb28fb7272e2cf4ed7cc063481f2055 · proof 5 3513063ac32702205e9425337ad7cc088cf5427cf688d0e9114058c74937a1f8
- Verdicts: project failed; task 1 failed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code dd018fd5ab7868686a74e38c11932f512e52e8c1 · default branch 48af87a7590dfaf5ff973978bc49d52853f6a3a2 · project check failed
flags: proof failed, task 1; proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 4; differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the mechanical check at `11e1c37e5` (range `9a16e74fe..11e1c37e5`), the plan (`templates-trimmed`), evidence entries 4–8, the list of 17 changed files, the diff for `govkit/bin/lib/`, `tests/govkit/record.test.mjs`, and `govkit/text-limits.txt`, `govkit/records/research.md`, `govkit/docs/what-every-record-asks.md`, and `govkit/audit/templates-trimmed-trial.md`. No tests were run.

The mechanical check flagged:
- `proof failed, task 1` and `project check failed`: `tests/govkit/record.test.mjs` exited 1 with 3 failures (tests 2, 5, and 10), which also failed the full project check (438.4 s vs 360 s expected).
- `proof is an observation only, task 5`: expected for the live trial audit log; judged below by reading `govkit/audit/templates-trimmed-trial.md`.
- `differs from the task` on tasks 1, 2, 4, and 5: all four are benign and explained in their evidence entries (task 1 executed in planning session after two 429 rate-limit errors on the free executor; task 2 kept `> Level review. Test each risk` for a test regex in `records.test.mjs:211`; task 4 included `testing-guide.md` in `what-every-record-asks.md`; task 5 recorded one uncounted setup baseline fix before the 3 counted runs).

## Is each task delivered as planned?
- **Task 1 (failed proof — open finding):** Code changes in `govkit/bin/lib/records.mjs` (`sharedGuidance` + `newEntry`), `govkit/bin/lib/record-cmd.mjs` (`describe` shared block + removal of `intent-review`), and `govkit/bin/lib/action.mjs` (`draftPlanRun` shared block), plus the new unit test in `tests/govkit/record.test.mjs` (test 26, passed), match steps 1.1–1.4. However, the task 1 proof (`node --test tests/govkit/record.test.mjs`) failed with 3 failures (23/26 passed) at `11e1c37e5` because tests 2, 5, and 10 assert exact prose from `govkit/records/research.md` (`a line \`---\``, `The question, and the decision`) and `govkit/records/plan-ledger.md` (`instruction: Level check.`) that tasks 2 and 3 trimmed after task 1 ran. This also caused the project check to fail.
- **Task 2 (delivered, proof passed):** `govkit/records/plan.md` (11,289 → 5,935 B) and `govkit/records/plan-ledger.md` (19,114 → 7,572 B) were trimmed within target; `check-cards.mjs` and 214/214 tests in `plan.test.mjs` and `records.test.mjs` passed.
- **Task 3 (delivered, proof passed):** All eight remaining templates (`README.md`, `capability.md`, `follow-ups.md`, `governance-ledger.md`, `header.md`, `items.md`, `research.md`, `testing-guide.md`) were trimmed as planned; `check-cards.mjs` and 53/53 tests in `framework.test.mjs`, `records.test.mjs`, and `render.test.mjs` passed.
- **Task 4 (delivered, proof passed):** All ten `file records/*.md` entries in `govkit/text-limits.txt` were lowered to exact trimmed byte sizes (total 55,203 → 24,805 B) with no lines added or removed, and `govkit/docs/what-every-record-asks.md` was updated; `tests/govkit/text-limits.test.mjs` passed (12/12).
- **Task 5 (delivered, observation verified):** `govkit/audit/templates-trimmed-trial.md` exists and records pre-run pass criteria, 3/3 counted passing end-to-end runs on `deepseek/deepseek-flash` (`f6ec2cf`, `b49d470`, `d95b45a`) with validated records and zero open findings, conservative total cost $0.880054 ($0.693618 counted) within the $12 cap, and verified cleanup of all trial agents, projects, workspaces, and temporary directories.

## Did anything unplanned change?
No. All 17 changed files (excluding `plans/templates-trimmed/ledger.md`) are named in the tasks' `Write:` scopes (`Changed outside all task write scopes: none`, `Named by a step, and not changed: none`), and each diff stays within its task.

## Was every action taken covered by an approval?
None taken. Compared `Actions that needed a yes` in evidence entries 4–8 (all `none`) against every task's `Actions: none` and the plan's `Actions that need a yes: none`; no action requiring an owner yes was taken.

## Were the planned tests and documents made?
- **Tests:** The planned unit test for shared-instruction emission and `intent-review` removal was written in `tests/govkit/record.test.mjs` (test 26, passed) and follows the testing standard. Existing structural and limit tests ran in the mechanical check, but three pre-existing exact-prose assertions in `tests/govkit/record.test.mjs` (lines 42, 85, and 168) fail against the trimmed templates (open finding below). The planned 3-run live trial was run and recorded in `govkit/audit/templates-trimmed-trial.md`.
- **Documents:** `govkit/docs/what-every-record-asks.md` was updated (dated 2026-12-14) to reflect the trimmed fields, headings, `When:` conditions, and instructions across all templates and omit the removed governance `review` entry, making its planned point to its reader.

## Is each scenario shown by evidence?
Not applicable for capability requirement scenarios: item `templates-trimmed` makes no requirement changes (`How each scenario is shown` has no rows). For the item's `You will see` outcomes, `govkit/text-limits.txt` shows `plan.md` at 5,935 B (~6 KB) and `plan-ledger.md` at 7,572 B (under ~9 KB), and `govkit/audit/templates-trimmed-trial.md` shows 3/3 end-to-end runs with complete records; however, delivery cannot pass until the failing `record.test.mjs` assertions and project check are fixed.

## What could be improved
none

## Findings
- [corrected] Task 1 proof (`node --test tests/govkit/record.test.mjs`) and the project check failed (exit 1) because three exact-prose assertions in `tests/govkit/record.test.mjs` (test 2 line 42 `/a line \`---\`/`, test 5 line 85 `/\nQuestion: missing\n  instruction: The question, and the decision/`, and test 10 line 168 `/## Do the tasks carry the whole meaning and nothing more\?\ninstruction: Level check\./`) broke after tasks 2 and 3 trimmed `govkit/records/research.md` and `govkit/records/plan-ledger.md`. · evidence: mechanical check at `11e1c37e5` (`Proofs run` task 1 and `Project check`) and `tests/govkit/record.test.mjs:42,85,168` · touches: delivery · why: Update the three stale exact-prose assertions in tests/govkit/record.test.mjs (lines 42, 85, 168) to match the trimmed research.md and plan-ledger.md templates in Task 1

---

entry: 10
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 518b312f4
summary: Updated three stale exact-prose assertions in tests/govkit/record.test.mjs to match trimmed templates
task: 1
outcome: done
worker: this session

## Done
- `tests/govkit/record.test.mjs` (lines 42, 85, 168): replaced three stale exact-prose assertions that pinned pre-trim `research.md` and `plan-ledger.md` wording with structural `instruction:` assertions, settling delivery-review finding 9.1.

## Proof observed
- `node --test tests/govkit/record.test.mjs`: 26/26 passed (16.9 s): passed.

## Differs from the task
- Delivery correction for finding 9.1: re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: templates-trimmed
action: delivery-review
route: findings
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 3b4b56bbc
summary: Re-review after finding 9.1 fix: Task 1 proof now passes (26/26), but the project check still fails on tests/govkit/open.test.mjs:78 due to a blank line after the shared instruction in draftPlanRun
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs` · exit 0 · 16.3 s
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 26 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 375.234282
      type: 'test'
      ...
    1..26
    # tests 26
    # suites 0
    # pass 26
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 16270.497616
- task 2 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs` · exit 0 · 2.9 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 214 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 32.236336
      type: 'test'
      ...
    1..214
    # tests 214
    # suites 0
    # pass 214
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2586.964597
- task 3 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` · exit 0 · 1.4 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 53 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 64.44795
      type: 'test'
      ...
    1..53
    # tests 53
    # suites 0
    # pass 53
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1082.47213
- task 4 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 12 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.798164
      type: 'test'
      ...
    1..12
    # tests 12
    # suites 0
    # pass 12
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 271.98828
- task 5 · observation: not run by the command · Proof: `govkit/audit/templates-trimmed-trial.md` exists and records 3/3 passing runs within the $12 cap with verified cleanup.

## Mechanical check
- Size: 17 files changed, +551 -852 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 10): - Delivery correction for finding 9.1: re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check., task 2 (entry 5): Kept the exact prefix `> Level review. Test each risk` on `## Are the stated risks true, and what was left out?` in `govkit/records/plan-ledger.md` because `tests/govkit/records.test.mjs:211` asserts that exact regex (`plan-ledger.md` still lands at 7,572 B, well below the ~8.6–9.0 KB target)., task 4 (entry 7): No. The reference doc also includes a Testing guide template section because `govkit/records/testing-guide.md` was one of the ten trimmed templates named in Read., task 5 (entry 8): No. One setup fault was caught before counting: the first clones for runs 2 and 3 had the post-setup merged `main`; those starts were stopped at their first clarifying question, not counted, removed, and the clone baseline fixed to the install commit; one setup fix, still 3 counted runs from the identical correct baseline. The setup lifecycle is reported separately and not counted.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 436.7 s (expected 360 s)
      
          at file:///tmp/govkit-snapshot-FNcY3C/tests/govkit/open.test.mjs:78:10
          at inRepo (file:///tmp/govkit-snapshot-FNcY3C/tests/govkit/fixtures.mjs:34:32)
          at TestContext.<anonymous> (file:///tmp/govkit-snapshot-FNcY3C/tests/govkit/open.test.mjs:66:130)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Test.start (node:internal/test_runner/test:944:17)
          at startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17) {
        generatedMessage: true,
        code: 'ERR_ASSERTION',
        actual: '# Plan: p1\n\n> Any section may be answered "not applicable: <why>".\n\n> Items: one item by default; several only when the owner says so or they cannot be delivered apart.\n> Risk, Openness, Reach: rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected.\nItems: alpha\nRisk: middle (first guess): risk assessed for this fixture\nOpenness: low (first guess): openness assessed for this fixture\nReach: low (first guess): reach assessed for this fixture\n\n## Executive summary\n> Short bullets, one plain sentence each: what will be built, what each item\n> adds, what it does in practice, what is left out.\n- <what the owner reviews and approves, one plain sentence>\n\n## Parts affected\n> One bullet per affected part: path in backticks (folder ends in `/`;\n> `new: dir/file.ext` for a new part), what changes there, and what uses it.\n> Last bullet: project evidence read (logs, measurements, checks, records),\n> or why none bears on the work.\n- `<path>`: <what changes there> · used by: <what uses it>\n- Evidence read: <the project\'s own evidence that was read, or "none bears on this work", with the reason>\n\n## Actions that need a yes\n> One bullet per needed action on the always-ask list (rule `always` plus the\n> project\'s agent rules): what it is, where it happens, and why it is needed;\n> or `- none`, with the reason.\n- <the action: what it is, where it happens, why the work needs it>\n\n## What changes where\n> Optional. Table, outline, interface, or schema of what changes where.\n\n| Part | Where | What changes |\n|---|---|---|\n| <part> | <place> | <what changes> |\n\n## Simpler alternatives considered\n> One to three bullets: each simpler way weighed and why not chosen; or one\n> bullet saying this is the simplest way, and why.\n- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>\n\n## Decisions\n> Each decision shaping how it is built. For an owner decision, put first:\n> `- **Ask:** <the question, in the owner\'s words>`.\n\n### <decision>\n- **Choice:** <what was chosen>\n- **Why:** <why>\n- **Rejected:** <the alternative, and why not>\n\n## Risks and assumptions\n> One bullet per assumption and risk (as below), or "none" with the reason.\n- Assumes: <what is taken as true> (checked: <how> | not checked)\n- Risk: <what could go wrong> → <what limits the damage>\n\n## How each scenario is shown\n> Fill the last two cells of each row: "What the owner will see" in the owner\'s\n> terms (no test, file or command), and "Confirmed by": `owner` (the owner\n> would notice it in practice) or `proof` (a test or check shows it).\n\n| Item | Requirement | Scenario | What the owner will see | Confirmed by |\n|---|---|---|---|---|\n| alpha | Notes can be searched | A word finds a note | <what the owner will see> |  |\n\n## Not included\n- <what this change will not do>\n\n## Research relied on\n> Research entries the Meaning rests on (`#n` and what it settled), or "none\n> needed" with the reason.\n- <`#n` and the one thing it settled; or "none needed", with the reason>\n\n## Tasks\n> Add no decision about the meaning and omit none. Each step names one file\n> and says what becomes true there (or `(no file)`).\n\n### Tests\n> "none" with the reason, or one bullet per added or changed test as below.\n> A materially expensive group also states its distinct value, when it runs,\n> and its narrowing or retirement condition (`govkit standard testing`).\n\n- <"none", with the reason: what proves the change instead>\n- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>\n\n### Documentation\n> "none" with the reason, or one bullet per added or changed document\n> (`govkit standard documentation`).\n\n- <"none", with the reason>\n- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>\n\n### <n>. <task>\n> Realizes: copy the names exactly, separated by semicolons. The requirements of the items (an item that changes none is named by its id): Notes can be searched.\n> Mechanical: `eligible` only for a small task with one short proof command and no judgment or final wording.\n> Actions: approved actions from "Actions that need a yes" or a later owner yes with its ledger line, separated by semicolons, or `none`.\n> Proof: one named test or short check (under two minutes, never a suite or long job) and its expected result.\n> Where: `a worker` by default; `here` only for a small, bounded, low-risk edit cheaper in planning, with the reason.\n> Profile: optional `<profile>: <reason>` (default `executor`; `normal-planner` for judgment, or another profile with why).\nRealizes: <the names of the requirements it realizes, separated by semicolons>\nWrite: <edit files in backticks: `dir/a.ext`, `new: dir/b.ext`, or none>\nRead: <read-only files in backticks, or none>\nMechanical: <eligible, or ineligible: reason>\nActions: <the approved actions the task takes, separated by semicolons, or none>\n- <n>.1 <file>: <what becomes true there>\n- <n>.2 (no file): <what becomes true>\nProof: <one named test or one short check, and its expected result>\nWhere: <a worker, or here: why it is small enough to do in the planning session>\nProfile: <optional: a profile, and why this task is on it>\n',
        expected: /^# Plan: p1\n\n(?:> [^\n]*\n)*Items: alpha\nRisk: middle \(first guess\): [^\n]*\nOpenness: low \(first guess\): [^\n]*\nReach: low \(first guess\): [^\n]*\n\n## Executive summary\n/,
        operator: 'match',
        diff: 'simple'
      }
- Proof lines: task 1 f2ebe7235274; task 2 e83f9f8c996e; task 3 83c2a127b7d3; task 4 fe8f12a9eea9; task 5 1d93b1b4b222
- Inputs: version 1 · project 9389ca1cc40612636098367998cdfb54cbbb7701371efdc06cc00df051a7cb66 · proof 1 ee04f75f87b4eda4c5eb6250c0d617fee9e3fcc83117b0d02757011b1abfe1ec · proof 2 f85e36ab144b29fb20a021a4b41119bd80abf89befdb309f72b8aa1bafdae64f · proof 3 e1fcbb61b9103d2dc8ba4d8e2467229181c20765d02e97e1eb9ea3d0db789b4f · proof 4 b3d917070073d336bc25c89cc148e92bd7d6b49168809d33a723b53c89d2580c · proof 5 f3dc6c8a2e5a3bab8f43f7489d6b09d71030764b50cc3389a4ef3d5309be0da0
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code 30a1a72a8aae51de813f271182e413657511ea48 · default branch 48af87a7590dfaf5ff973978bc49d52853f6a3a2 · project check failed
flags: proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 4; differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the mechanical check at `3b4b56bbc`, the diff `11e1c37e5..3b4b56bbc` (`tests/govkit/record.test.mjs`), evidence entry 10, `plans/templates-trimmed/plan.md`, and `tests/govkit/open.test.mjs:60-95`. The check flags: `proof is an observation only, task 5`; `differs from the task, task 1 / 2 / 4 / 5`; and `project check failed` (`tests/govkit/open.test.mjs:78:10`, exit 1, 436.7 s vs 360 s expected). All four command task proofs now pass (exit 0).

## Is each task delivered as planned?
Task 1 correction (`11e1c37e5..3b4b56bbc`) updated the three stale exact-prose assertions in `tests/govkit/record.test.mjs` (lines 42, 85, 168), and Task 1's proof (`node --test tests/govkit/record.test.mjs`) now passes 26/26 (exit 0, 16.3 s), settling finding 9.1. However, the project check still fails (exit 1) at `tests/govkit/open.test.mjs:78:10` because `draftPlanRun` in `govkit/bin/lib/action.mjs` (Task 1) emits a blank line (`\n\n`) between the shared instruction `> Any section may be answered "not applicable: <why>".` and the following `> Items:` instruction line, whereas `open.test.mjs:78` expects contiguous `> ` lines (`(?:> [^\n]*\n)*`) before `Items: alpha`. Tasks 2–5 are unchanged since entry 9.

## Did anything unplanned change?
No. The only file changed since entry 9 is `tests/govkit/record.test.mjs`, which is inside Task 1's Write scope.

## Was every action taken covered by an approval?
unchanged since entry 9

## Were the planned tests and documents made?
Task 1's updated assertions in `tests/govkit/record.test.mjs` keep the testing standard and pass (26/26), but the full project check fails on `tests/govkit/open.test.mjs:78`. Documents and other tests are unchanged since entry 9.

## Is each scenario shown by evidence?
unchanged since entry 9

## What could be improved
none

## Findings
- [corrected] The project check fails (exit 1) at `tests/govkit/open.test.mjs:78:10` because `draftPlanRun` in `govkit/bin/lib/action.mjs` inserts a blank line between the shared `> Any section may be answered "not applicable: <why>".` line and the `> Items:` instruction line, breaking `open.test.mjs:78`'s contiguous-`> ` regex (`/^# Plan: p1\n\n(?:> [^\n]*\n)*Items: alpha\n.../`). · evidence: mechanical check at `3b4b56bbc` (`Project check`) and `tests/govkit/open.test.mjs:78` · touches: delivery · why: Remove the extra blank line after sharedGuidance in draftPlanRun (govkit/bin/lib/action.mjs)

---

entry: 12
kind: owner-answer
record: plan-ledger
plan: templates-trimmed
action: planning
route: delivery corrected
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: Yes
base: 9fd9cbbae
summary: the owner's words on the route delivery corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 13
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 76ffa549c
summary: Removed extra blank line after sharedGuidance in draftPlanRun (govkit/bin/lib/action.mjs)
task: 1
outcome: done
worker: this session

## Done
- `govkit/bin/lib/action.mjs:2333`: changed `${shared}\n\n` to `${shared}\n` in `draftPlanRun` so the shared instruction line sits contiguously with `> Items:` as expected by `tests/govkit/open.test.mjs:78`, settling delivery-review finding 11.1.

## Proof observed
- `node --test tests/govkit/open.test.mjs tests/govkit/record.test.mjs`: 59/59 passed (49.8 s): passed.

## Differs from the task
- Delivery correction for finding 11.1 (approved by owner "Yes"): re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check.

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
plan: templates-trimmed
action: delivery-review
route: findings
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: dff4b7684
summary: Finding 11.1 (open.test.mjs) is fixed, but the project check now fails at tests/govkit/action-intent.test.mjs:172 because newEntry inserts the shared not-applicable line after the title of foot records
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs` · exit 0 · 16.7 s
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 26 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 406.596375
      type: 'test'
      ...
    1..26
    # tests 26
    # suites 0
    # pass 26
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 16602.572729
- task 2 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs` · exit 0 · 3 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 214 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 40.749138
      type: 'test'
      ...
    1..214
    # tests 214
    # suites 0
    # pass 214
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2639.643083
- task 3 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` · exit 0 · 1.6 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 53 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 56.548862
      type: 'test'
      ...
    1..53
    # tests 53
    # suites 0
    # pass 53
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1241.757004
- task 4 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 12 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.778804
      type: 'test'
      ...
    1..12
    # tests 12
    # suites 0
    # pass 12
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 269.251241
- task 5 · observation: not run by the command · Proof: `govkit/audit/templates-trimmed-trial.md` exists and records 3/3 passing runs within the $12 cap with verified cleanup.

## Mechanical check
- Size: 17 files changed, +551 -852 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 13): - Delivery correction for finding 11.1 (approved by owner "Yes"): re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check., task 2 (entry 5): Kept the exact prefix `> Level review. Test each risk` on `## Are the stated risks true, and what was left out?` in `govkit/records/plan-ledger.md` because `tests/govkit/records.test.mjs:211` asserts that exact regex (`plan-ledger.md` still lands at 7,572 B, well below the ~8.6–9.0 KB target)., task 4 (entry 7): No. The reference doc also includes a Testing guide template section because `govkit/records/testing-guide.md` was one of the ten trimmed templates named in Read., task 5 (entry 8): No. One setup fault was caught before counting: the first clones for runs 2 and 3 had the post-setup merged `main`; those starts were stopped at their first clarifying question, not counted, removed, and the clone baseline fixed to the install commit; one setup fix, still 3 counted runs from the identical correct baseline. The setup lifecycle is reported separately and not counted.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 469.7 s (expected 360 s)
          at inRepo (file:///tmp/govkit-snapshot-D0XyeW/tests/govkit/fixtures.mjs:34:32)
          at TestContext.<anonymous> (file:///tmp/govkit-snapshot-D0XyeW/tests/govkit/action-intent.test.mjs:166:108)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Test.processPendingSubtests (node:internal/test_runner/test:744:18)
          at Test.postRun (node:internal/test_runner/test:1173:19)
          at Test.run (node:internal/test_runner/test:1101:12)
          at async Test.processPendingSubtests (node:internal/test_runner/test:744:7) {
        generatedMessage: true,
        code: 'ERR_ASSERTION',
        actual: '# <title: a plain outcome in under twelve words>\n> Any section may be answered "not applicable: <why>".\n\n## Why\n> What is wrong today, in the owner\'s terms (at most two short sentences,\n> ~60 words). What is wanted instead goes under What changes.\n\n## Contributes to\n> One bullet per touched capability: `- <capability>: <how this serves its\n> purpose, one sentence>`. Then `- Objective: <project objective from\n> AGENTS.md or the owner\'s words, and how this serves it>`.\n\n## What changes\n> Three to five bullets in plain words (no file or function names): what\n> will be true in the owner\'s terms — what is wanted, never how to build it.\n\n## Why this is the least\n> One or two plain sentences: why this is the least that delivers what is\n> wanted, and what a smaller version would leave undone.\n\n## You will see\n> One to three bullets: what the owner can look at or do to know it works.\n\n## Not included\n> What a reader might expect that this item does not do, one bullet each.\n\n## Depends on\n> "none", or `- <id>: <reason>` for each item that must be delivered first.\n\n## Capability: <name>\n> One section per touched capability; omit unused groups below. If no\n> requirement changes, write only `No requirement changes: <why>`.\n> A requirement is one plain sentence (what will be true, no design choice).\n> Offer concrete scenarios (edge cases included) and ask the owner which are\n> right, wrong or missing. Write a changed requirement whole with all scenarios.\n\n### Added requirements\n> No `(R<n>)` number; assigned at acceptance.\n\n#### Requirement: <name>\n<One plain sentence: what will be true.>\n\n##### Scenario: <short name>\n- WHEN <a situation>\n- THEN <what happens>\n\n### Changed requirements\n\n#### Requirement: <name> (R<n>)\n<The requirement as it will read, whole: its sentence and every scenario.>\n\n##### Scenario: <short name>\n- WHEN <a situation>\n- THEN <what happens>\n\n### Removed requirements\n\n#### Requirement: <name> (R<n>)\nBecause <the reason>.\n\n## Follow-ups taken up\n> Each follow-up this item answers, by id, or "none".\n\n## Record\n- entry: ?\n- kind: item\n- record: items\n- action: planning\n- route: pending\n- date: 2026-12-14\n- session: s1\n- authority: (written by the command)\n- base: da6047ddb09512881813f83cc3962099f7731f46\n- summary:\n- status: wanted\n- note:\n',
        expected: /^# <[^\n]*>\n\n## Why\n[\s\S]*\n## Record\n- entry: \?\n- kind: item\n- record: items\n- action: planning\n- route: pending\n[\s\S]*^- authority: \(written by the command\)$\n^- base: [0-9a-f]+$\n^- summary:$\n^- status: wanted\n^- note:\n$/m,
        operator: 'match',
        diff: 'simple'
      }
- Proof lines: task 1 f2ebe7235274; task 2 e83f9f8c996e; task 3 83c2a127b7d3; task 4 fe8f12a9eea9; task 5 1d93b1b4b222
- Inputs: version 1 · project a259dc8c70ffd55a638e2d28ed75f92c4ea978f4b535d1ed6f939c28cc350a59 · proof 1 5861aa1bfd36852871988ea699b038791df12006cba8373ad04cfc7c638099b7 · proof 2 a499f2aabb227150c97d4ef583658fdc34620632ca1fd3cbb9a8ca9d6f31f132 · proof 3 b5f919f3d62db3411b4eefdf4e6e559027f574fc33c8af5e0fc73dbf4391d681 · proof 4 f517e03f0ee35a682ffe07ab02208f421c83a2c7fa7b8f2700334b1b87dd8409 · proof 5 6cc0779430ad5a3d5aed5a66f5db1cbdb4419cd8eff5a4c42a94e4106a3263c5
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code a1d5fe3786be23ac06760ea96d0d7be192d2de5b · default branch 48af87a7590dfaf5ff973978bc49d52853f6a3a2 · project check failed
flags: proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 4; differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the mechanical check at `dff4b7684`, the diff since entry 11 (`3b4b56bbc..dff4b7684`), evidence entry 13, and `tests/govkit/action-intent.test.mjs:166-175`. The mechanical check flagged: `proof is an observation only, task 5`, `differs from the task, task 1/2/4/5` (tasks 2/4/5 unchanged since entry 11; task 1 records the finding 11.1 correction), and `project check failed` (exit 1 at `tests/govkit/action-intent.test.mjs:172`, 469.7 s vs 360 s expected).

## Is each task delivered as planned?
Task 1's correction in `govkit/bin/lib/action.mjs:2333` removed the extra blank line after `sharedGuidance` in `draftPlanRun`, settling finding 11.1 (`tests/govkit/open.test.mjs` no longer fails and `tests/govkit/record.test.mjs` passed 26/26). However, the project check still fails (exit 1) at `tests/govkit/action-intent.test.mjs:172` (and `:174` has the same `^# <title>\n\n## ` regex) because `newEntry` emits `> Any section may be answered "not applicable: <why>".` immediately after the `# ` title line of foot records (`items` and `capability` purpose). Tasks 2–5 are unchanged since entry 11.

## Did anything unplanned change?
No. Only `govkit/bin/lib/action.mjs:2333` changed since `3b4b56bbc`, inside Task 1's write scope.

## Was every action taken covered by an approval?
unchanged since entry 11

## Were the planned tests and documents made?
unchanged since entry 11

## Is each scenario shown by evidence?
unchanged since entry 11

## What could be improved
none

## Findings
- [corrected] The project check fails (exit 1) at `tests/govkit/action-intent.test.mjs:172` (and `:174` has the same `^# <title>\n\n## ` regex) because `newEntry` in `govkit/bin/lib/records.mjs` inserts `> Any section may be answered "not applicable: <why>".` immediately after the `# ` title line of foot records (`items` and `capability` purpose), breaking `action-intent.test.mjs`'s expected draft header regex · evidence: mechanical check at `dff4b7684` (`Project check`) and `tests/govkit/action-intent.test.mjs:172,174` · touches: delivery · why: Place shared guidance before the Record foot on foot records in records.mjs so item and purpose drafts keep title-blank-heading layout

---

entry: 15
kind: owner-answer
record: plan-ledger
plan: templates-trimmed
action: planning
route: delivery corrected
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: Make sure that this additional information and example is captured in the follow-up, and then please continue.
base: 1c44993d7
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 9
- entry 11
- entry 14

---

entry: 16
kind: evidence
record: plan-ledger
plan: templates-trimmed
action: execute
route: delivered
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 32d81bd61
summary: Placed shared guidance before Record foot on foot records in records.mjs so action-intent.test.mjs passes
task: 1
outcome: done
worker: this session

## Done
- `govkit/bin/lib/records.mjs`: placed the shared `> ` guidance line right before `## Record` on foot records (`item`, `purpose`, `follow-up`) so drafts keep `# <title>\n\n## ` at the top as expected by `tests/govkit/action-intent.test.mjs:172,174`, settling delivery-review finding 14.1.
- `tests/govkit/record.test.mjs`: updated the foot-record assertion in the shared-guidance unit test to match.

## Proof observed
- `node --test tests/govkit/action-intent.test.mjs tests/govkit/record.test.mjs`: 106/106 passed (92.2 s): passed.

## Differs from the task
- Delivery correction for finding 14.1: re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check.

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
plan: templates-trimmed
action: delivery-review
route: passed
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: none needed
base: 3b0836e74
summary: Re-review passed: finding 14.1 is resolved in records.mjs and record.test.mjs, and the project check passes (1184 tests).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/record.test.mjs` · exit 0 · 14.5 s
    # Subtest: shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
    ok 26 - shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed
      ---
      duration_ms: 349.167848
      type: 'test'
      ...
    1..26
    # tests 26
    # suites 0
    # pass 26
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14440.177678
- task 2 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs` · exit 0 · 2.4 s
    # Subtest: follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
    ok 214 - follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings
      ---
      duration_ms: 32.184134
      type: 'test'
      ...
    1..214
    # tests 214
    # suites 0
    # pass 214
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2117.038567
- task 3 · `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` · exit 0 · 1.1 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 53 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 41.907387
      type: 'test'
      ...
    1..53
    # tests 53
    # suites 0
    # pass 53
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 837.338487
- task 4 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 12 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.765724
      type: 'test'
      ...
    1..12
    # tests 12
    # suites 0
    # pass 12
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 210.685259
- task 5 · observation: not run by the command · Proof: `govkit/audit/templates-trimmed-trial.md` exists and records 3/3 passing runs within the $12 cap with verified cleanup.

## Mechanical check
- Size: 17 files changed, +548 -852 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 16): - Delivery correction for finding 14.1: re-run Task 1 proof (`node --test tests/govkit/record.test.mjs`) and project check., task 2 (entry 5): Kept the exact prefix `> Level review. Test each risk` on `## Are the stated risks true, and what was left out?` in `govkit/records/plan-ledger.md` because `tests/govkit/records.test.mjs:211` asserts that exact regex (`plan-ledger.md` still lands at 7,572 B, well below the ~8.6–9.0 KB target)., task 4 (entry 7): No. The reference doc also includes a Testing guide template section because `govkit/records/testing-guide.md` was one of the ten trimmed templates named in Read., task 5 (entry 8): No. One setup fault was caught before counting: the first clones for runs 2 and 3 had the post-setup merged `main`; those starts were stopped at their first clarifying question, not counted, removed, and the clone baseline fixed to the install commit; one setup fix, still 3 counted runs from the identical correct baseline. The setup lifecycle is reported separately and not counted.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 436 s (expected 360 s)
    Time: 436 s in the run, against 360 s at growing; 1184 tests
    Test files over 150 s: none
- Ran long: the project's check took 436 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 f2ebe7235274; task 2 e83f9f8c996e; task 3 83c2a127b7d3; task 4 fe8f12a9eea9; task 5 1d93b1b4b222
- Inputs: version 1 · project ea83e07823c43e1fd5b4d5e5692bcfffdc1dce2944aa9fbf3e21732349dd3734 · proof 1 421f20cb1285077d7bd407623a82a884b481f1a79d58231546f917efc7336b04 · proof 2 c96ae8ed28dddbd61acc6051a3f9465cdfdd9d16ab031db6c0a0b3f1c84b1a13 · proof 3 72cc4de1a7bb866abf2580fc26bfcc98c9dd0c524b5b50fcc2a3d8d10e876063 · proof 4 9a96ae65bb50e8ad964b43dfc4ff0259e84d15d3401e14361767618284dc8a4e · proof 5 6b3ac71eec6bbba3020117ecad2d138350a409230160bfd85c00168c7efc2b56
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 observation
- Checked on: code 95380043e8e77f1d520e5d9e47df688780bb9bdb · default branch 48af87a7590dfaf5ff973978bc49d52853f6a3a2 · project check passed
flags: proof is an observation only, task 5; differs from the task, task 1; differs from the task, task 2; differs from the task, task 4; differs from the task, task 5

## What was read and what the check flagged?
Read the mechanical check at `3b0836e74`, the diff since entry 14 (`dff4b7684..3b0836e74`), evidence entry 16, `plans/templates-trimmed/plan.md`, `govkit/bin/lib/records.mjs` around `newEntry`, and the changed-files list. The check flagged `differs from the task, task 1` (evidence entry 16 recording the delivery correction for finding 14.1) along with the flags already reviewed in entry 14 (`proof is an observation only, task 5`; `differs from the task` for tasks 2, 4, 5). The project check now passes (1184 tests, 436 s against 360 s expected; ran long is non-blocking and a follow-up is offered).

## Is each task delivered as planned?
Task 1's correction (`dff4b7684..3b0836e74`) places the shared `> ` guidance line right before `## Record` on foot records (`foot >= 0`) in `govkit/bin/lib/records.mjs`, preserving the `# <title>\n\n## ` top layout expected by `tests/govkit/action-intent.test.mjs:172,174`, and updates the foot-record assertion in `tests/govkit/record.test.mjs` to match. Task 1's proof (`node --test tests/govkit/record.test.mjs`, 26/26, exit 0) and the full project check (1184 tests, passed) confirm finding 14.1 is resolved. Tasks 2–5 are unchanged since entry 14.

## Did anything unplanned change?
Only `govkit/bin/lib/records.mjs` and `tests/govkit/record.test.mjs` changed since `dff4b7684`, both within Task 1's write scope; the mechanical check confirms no files changed outside task write scopes. Everything else is unchanged since entry 14.

## Was every action taken covered by an approval?
Evidence entry 16 records `none` under "Actions that needed a yes", matching Task 1 (`Actions: none`) and the plan (`Actions that need a yes: - none`). Everything else is unchanged since entry 14.

## Were the planned tests and documents made?
The updated foot-record assertion in `tests/govkit/record.test.mjs` keeps the testing standard and passes in Task 1's proof (26/26) and the full project check (1184 tests). Everything else is unchanged since entry 14.

## Is each scenario shown by evidence?
unchanged since entry 14

## What could be improved
none

## Findings
none

---

entry: 18
kind: completion
record: plan-ledger
plan: templates-trimmed
action: completion
route: accepted
date: 2026-12-14
session: 602638db-49ec-445c-8421-a85a182d2bd7
authority: accept.
base: 1e14fbb01
summary: accepted: Trim all ten files in `govkit/records/` to keep only structural fields, `When:` conditions, `(written by the command)` markers, the ` Realizes:` injec
outcome: accepted

## Scenarios
not applicable: no requirement changes.

## Waived
none

## Follow-ups raised
- `relax-the-exact-prose-regex-pin-in-tests-20261214` · target: new · status: open
- `code-test-separation-principles-and-temp-20261214` · target: review · status: open

## Not accepted
none

## Integrated
- Merged: 1e14fbb01 (change/templates-trimmed) into main
- Requirements: no change
- Items delivered: templates-trimmed
