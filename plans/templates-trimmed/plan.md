# Plan: templates-trimmed

Items: templates-trimmed
Risk: middle: Reversible and checked by tests, but trimming all ten record templates and emitting shared instructions across records.mjs, record-cmd.mjs, and action.mjs risks dropping required governance fields, When conditions, or prompts.
Openness: middle: The item leaves no-evidence keep-or-cut choices to the owner, and delivering shared cross-template instructions across describe(), newEntry() worker skeletons, and plan drafts admits multiple workable designs.
Reach: high: Record templates and record-cmd.mjs/records.mjs/action.mjs are used by every governed stage and action across the kit.

## Executive summary
- Trim all ten files in `govkit/records/` to keep only structural fields, `When:` conditions, `(written by the command)` markers, the `> Realizes:` injection line, and genuine writer judgments, removing command-owned explanations, duplicates, outside-fence prose, and the dead governance `review` entry.
- Emit repeated cross-template instructions ("not applicable", Findings format, and follow-up offer) once per draft/packet across `records.mjs` (`newEntry()`), `record-cmd.mjs` (`describe()`), and `action.mjs` (`draftPlanRun`) instead of copying them across fences.
- Lower `govkit/text-limits.txt` to the new measured sizes and sync `govkit/docs/what-every-record-asks.md`.
- Verify with affected structural tests plus a 3-run live end-to-end trial ($12 cost cap) in a disposable Linux project with the changed kit installed.
- Leaves out any requirement changes, changes to command output text other than the single shared-instruction block, and moving header/foot key lists out of `header.md` into code.

## Parts affected
- `govkit/records/`: all ten record templates (`plan.md`, `plan-ledger.md`, `README.md`, `capability.md`, `follow-ups.md`, `governance-ledger.md`, `header.md`, `items.md`, `research.md`, `testing-guide.md`) trimmed to keep-only content · used by: every governed stage, `records.mjs`, `render.mjs`, `record-cmd.mjs`, `framework.mjs`, `plan.mjs`
- `govkit/bin/lib/records.mjs`: emit shared template instructions once in `newEntry()` so handed worker skeletons (`hand.mjs`) and drafts receive them · used by: `hand.mjs`, `record-cmd.mjs`, `action.mjs`
- `govkit/bin/lib/record-cmd.mjs`: emit shared template instructions once in `describe()` and remove the unused `intent-review` mapping · used by: `govkit record new|show|submit` and `start` draft descriptions
- `govkit/bin/lib/action.mjs`: emit shared template instructions once in `draftPlanRun` when drafting `plan.md` · used by: `govkit record new <name> plan`
- `govkit/text-limits.txt`: lower byte limits for all trimmed `records/*.md` files · used by: `text-limits.mjs` and `tests/govkit/text-limits.test.mjs`
- `govkit/docs/what-every-record-asks.md`: update hand-kept template reference to match trimmed templates · used by: maintainers and readers of record schemas
- `tests/govkit/record.test.mjs`: add direct tests for once-only shared instructions across `describe()`, `newEntry()`, and `draftPlanRun`, and removal of `intent-review` · used by: `node --test`
- `new: govkit/audit/templates-trimmed-trial.md`: audit log of the 3-run live end-to-end trial ($12 cost cap) on the trimmed templates · used by: delivery review and owner acceptance
- Evidence read: research reports 109 and 110 (2026-12-09), delta research reports 266, 267, and 268 (2026-12-14), `plans/cards-trimmed/` and `plans/rules-trimmed/` verification precedents, and `records` ledger (70 governance entries, 0 `review` entries).

## Actions that need a yes
- none: all edits stay on `change/templates-trimmed` and the live trial runs in a disposable temporary directory on Linux with cleanup verified.

## What changes where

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

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/plan.md` | remove | Any section may be answered "not applicable: … ". | `govkit/bin/lib/records.mjs` | Repeated 20+ times across templates; emitted once per draft/packet by code. |
| `govkit/records/plan-ledger.md` | remove | Any section may be answered "not applicable: … ". | `govkit/bin/lib/records.mjs` | Repeated across templates; emitted once per draft/packet by code. |
| `govkit/records/plan-ledger.md` | remove | Each planned test keeps the testing standard. | `govkit/standards/testing.md` | Duplicate of the testing standard already given when Tests is not none. |
| `govkit/records/plan-ledger.md` | remove | Each new or changed test keeps the testing standard. | `govkit/standards/testing.md` | Duplicate of the testing standard already given at delivery review. |
| `govkit/records/README.md` | remove | Two kinds of record, kept apart | `govkit/design.md` | Outside-fence prose never shown to any agent; already covered in design notes. |
| `govkit/records/governance-ledger.md` | remove | ## Entry kind: review | remove | Dead entry kind: 0 entries in 70 ledger records and no card produces it. |
| `govkit/records/research.md` | remove | Written after the owner has said what is wanted. | remove | Contradicts always-on rule (research happens before owner approval) and has no evidence. |
| `govkit/records/items.md` | remove | Any section may be answered "not applicable: … ". | `govkit/bin/lib/records.mjs` | Repeated across templates; emitted once per draft/packet by code. |
| `govkit/records/capability.md` | remove | Any section may be answered "not applicable: … ". | `govkit/bin/lib/records.mjs` | Repeated across templates; emitted once per draft/packet by code. |
| `govkit/records/follow-ups.md` | remove | Any section may be answered "not applicable: … ". | `govkit/bin/lib/records.mjs` | Repeated across templates; emitted once per draft/packet by code. |
| `govkit/records/header.md` | remove | In an item, a capability purpose and a follow-up the header is at the foot | remove | Outside-fence prose never printed to any agent; foot templates already show the shape. |
| `govkit/records/testing-guide.md` | add | See govkit/standards/testing.md for size, timeout, and level definitions. | `govkit/records/testing-guide.md` | Replaces duplicated standard definitions with a single pointer to the maintained source. |

## Simpler alternatives considered
- Template-only trim without touching `records.mjs`/`record-cmd.mjs`/`action.mjs`: rejected because research #267 and #268 showed there is no global instruction channel today, so deleting repeated "not applicable" / Findings / follow-up lines without emitting them in code would silently drop guidance from drafts and worker packets.
- Migrating `header.md` and foot key lists into code to shave another ~2 KB: rejected as out of scope for a template trim and higher risk than needed when the main savings (~25 KB) come from prose, duplicates, and the dead `review` entry.

## Decisions

### Shared repeated instructions emitted once across `records.mjs`, `record-cmd.mjs`, and `action.mjs`
- **Choice:** Emit the shared "not applicable", Findings format, and follow-up offer instructions once per draft/packet in `records.mjs` (`newEntry()`, which also feeds `hand.mjs` worker skeletons), `record-cmd.mjs` (`describe()`), and `action.mjs` (`draftPlanRun` for `plan.md`), then remove the repeated copies from all template fences.
- **Why:** Satisfies the item's requirement that repeated lines be said once for all templates while ensuring planners, reviewers, and handed workers all receive them.
- **Rejected:** Emitting only in `describe()` (misses handed worker packets via `newEntry()` and `plan.md` drafts), putting shared prose in `header.md` (never printed), or keeping copies in every fence (fails the item).

### Remove dead governance `review` entry together with its catalogue and command mapping
- **Choice:** Remove `## Entry kind: review` from `govkit/records/governance-ledger.md`, `review` from `govkit/records/README.md`, and `intent-review` from `govkit/bin/lib/record-cmd.mjs`.
- **Why:** No card produces it and 0 of 70 governance ledger entries use it; removing all three together keeps `entryDef` and `templateOf` consistent.
- **Rejected:** Leaving the dead 824 B entry in place.

### No-evidence kept sentences (owner keep-or-cut)
- **Ask:** Should we cut the 13 no-evidence kept sentences in `plan.md` and `plan-ledger.md` listed below (saving ~1 KB so `plan.md` hits ~6.1 KB and `plan-ledger.md` ~8.6 KB) while keeping the section-judgment prompts in the remaining templates?
  - `plan.md` (8 sentences, ~615 B, recommended to cut): (1) "What changes where": "The concrete thing the owner is most likely to correct later..."; (2) "What changes where": "Not a description of it..."; (3) "Decisions": "Leave the line out of a decision that is the planner's..."; (4) "Not included" instruction; (5) Tasks header: "Read the code each task changes, at the current commit, before writing it"; (6) "Do not prescribe wording: the task writes it"; (7) "A task of more than about eight steps is two tasks"; (8) "A task states one small outcome and includes its direct test, or records why they must stay separate."
  - `plan-ledger.md` (5 sentences, ~406 B, recommended to cut): (9) approval: "For a revised meaning add the finding that caused it..."; (10) plan-review: "A cheap executor can do each task as written from the repository alone"; (11) "Name one [risk] the plan leaves out, or say why there is none"; (12) challenge: "If it is not [enough research], the finding is the question that must be answered first..."; (13) "Write each alternative under Findings too: as a note, or as an open line...".
  - Remaining templates (recommended to keep as core section prompts): `governance-ledger.md` (capability/how-worked-out/research-relied-on/overlaps/what-comes-next/follow-ups-read instructions), `items.md` ("An item says what is wanted, never how it will be built"; "A requirement is one plain sentence..."), `research.md` (Answer/External-sources/What-this-changes/Not-checked/Supersedes/Budget/note instructions), `follow-ups.md` (Why-it-matters/What-was-seen/Possible-approach/Not-checked), `capability.md` (purpose-field orientation). `testing-guide.md` embedded definitions are replaced with a pointer to `standards/testing.md`.
- **Choice:** Cut the 13 no-evidence keeps in `plan.md` and `plan-ledger.md` and trim `testing-guide.md` definitions to reference `standards/testing.md`; keep the section-judgment prompts in the remaining five templates.
- **Why:** `Kit text proof` (+569 B) and atomic task fields were added to `plan.md` after the original audit, so cutting its 8 no-evidence keeps is needed to reach ~6.1 KB; keeping the other templates' section prompts preserves `check-cards.mjs` invariants and writer clarity.
- **Rejected:** Keeping all 13 no-evidence sentences in `plan.md`/`plan-ledger.md` (leaves `plan.md` at ~6.7 KB) or cutting all no-evidence section prompts in the other templates (breaks `check-cards.mjs` or leaves sections without guidance).

### End-to-end verification via disposable live trial
- **Choice:** Run affected structural tests plus 3 counted full-lifecycle runs (cost cap: $12, matching `cards-trimmed`/`rules-trimmed`) in a disposable Linux project with the changed kit installed, recorded in `govkit/audit/templates-trimmed-trial.md`, with fixture tests covering template families not reached in a single small change (purpose foot, follow-up foot, capability requirements).
- **Why:** Matches `govkit/standards/live-check.md` rule 7 and the `cards-trimmed`/`rules-trimmed` precedents that fixture tests alone cannot prove real agents produce complete records from trimmed templates.
- **Rejected:** Fixture tests alone.

## Risks and assumptions
- Assumes: `govkit/bin/check-cards.mjs` requires at least one `> ` instruction line per `## ` section in every template (checked: research #268 read `check-cards.mjs:12-17`).
- Assumes: `govkit/records/README.md`'s first table is the sole source of `framework.mjs` `recordSections` (checked: research #268 read `framework.mjs:454-458`).
- Risk: Trimming a heading, `When:` condition, `(written by the command)` marker, `^> Realizes: .*$` line, or `<placeholder>` breaks `records.mjs`, `plan.mjs`, `action.mjs`, or `tests/govkit/` → limited by keeping all structural lines intact and running `check-cards.mjs` plus the affected test files on every task.
- Risk: Trimming instruction prose causes a real agent to omit required detail in a record → limited by the 3-run live end-to-end trial ($12 cap) on the trimmed templates before delivery passes.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|

## Not included
- Changing any kit requirement or governance rule (only where each sentence lives and whether it is needed).
- Migrating `header.md` or `## Record` foot key lists out of templates into code.
- Adding a generator script for `govkit/docs/what-every-record-asks.md` (tracked in existing open follow-ups).
- Trimming `start` action inputs (`starts-show-only-what-is-needed`, which waits on this item).

## Research relied on
- `#109` and `#110`: original sentence-by-sentence audit of all record templates (2026-12-09).
- `#266`: delta audit of the 8 non-plan templates at `48af87a75`, including `testing-guide.md`, dead governance `review` entry, outside-fence prose, and no-evidence keep list.
- `#267`: delta audit of `plan.md` and `plan-ledger.md` at `48af87a75`, `Kit text proof` and atomic-task deltas, repeated-line counts, no-evidence keep list, and projected sizes (~6.1–6.7 KB and ~8.6–9.0 KB).
- `#268`: parser/validator invariants (`templateOf`, `entryDef`, `check-cards.mjs`, `README.md` table), test pins, `text-limits.mjs --lower`, `what-every-record-asks.md`, and live-trial precedent from `cards-trimmed` and `rules-trimmed`.

## Tasks

### Tests
- Shared-instruction emission and `intent-review` removal · protects once-only printing of "not applicable", Findings format, and follow-up offer across `describe()`, `newEntry()` (handed worker skeletons), and `draftPlanRun` (`plan.md`), and confirms dead `intent-review` is gone · risk: deleting repeated fence lines without emitting them across all three paths would silently drop writer guidance · cheapest faithful test: in-memory unit tests in `tests/govkit/record.test.mjs` · Task 1.
- Existing structural and limit tests (`check-cards.mjs`, `plan.test.mjs`, `records.test.mjs`, `record.test.mjs`, `render.test.mjs`, `framework.test.mjs`, `text-limits.test.mjs`) · protect template parsing, due sections, headings, enums, and exact byte limits · cheapest faithful test: run only affected test files per task · Tasks 1–4.
- Live end-to-end trial (3 counted runs, $12 cost cap, in a disposable Linux project) · protects real agent record completion on trimmed templates · risk: synthetic fixtures inject canned records and cannot show an agent fills trimmed templates completely · materially expensive group: runs once in Task 5 for this change only, retired once `templates-trimmed` merges · Task 5.

### Documentation
- `govkit/docs/what-every-record-asks.md` · reader: kit maintainers and users checking what each record asks · kind: documentation for users · point to make: reflect the trimmed fields, headings, and instructions of all record templates (and omit the removed governance `review` entry) · Task 4.

### 1. Emit shared template instructions once across all draft/packet paths and remove dead `intent-review` mapping
Realizes: templates-trimmed
Write: `govkit/bin/lib/records.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/records/plan-ledger.md`
Mechanical: ineligible: adds shared-instruction emission across three entry points and removes dead mapping with direct unit tests
Actions: none
- 1.1 `govkit/bin/lib/records.mjs`: emit the shared template guidance ("not applicable", Findings format where applicable, follow-up offer where applicable) once in `newEntry()` so handed worker skeletons (`hand.mjs`) and drafts receive it.
- 1.2 `govkit/bin/lib/record-cmd.mjs`: emit the shared template guidance once in `describe()`, and remove the unused `intent-review` entry mapping.
- 1.3 `govkit/bin/lib/action.mjs`: emit the shared template guidance once in `draftPlanRun` when drafting `plan.md`.
- 1.4 `tests/govkit/record.test.mjs`: add direct tests verifying that `describe()`, `newEntry()`, and `draftPlanRun` emit the shared instruction once and that `intent-review` is no longer mapped.
Proof: `node --test tests/govkit/record.test.mjs` passes.
Where: a worker
Profile: executor: bounded code and unit test edit

### 2. Trim `plan.md` and `plan-ledger.md`
Realizes: templates-trimmed
Write: `govkit/records/plan.md`, `govkit/records/plan-ledger.md`
Read: `govkit/docs/placement.md`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: final wording and kit-text placement judgment
Actions: none
- 2.1 `govkit/records/plan.md`: remove outside-fence prose, command-owned refusal/field explanations, duplicates of `ratings`/`testing`/`documentation`, repeated "not applicable" lines, and the 8 no-evidence keeps from research #267 §5 (subject to owner approval), preserving all headings, `When:` lines, `Kit text proof`, `Write`/`Read`/`Mechanical` fields, the `^> Realizes: .*$` line replaced by `draftPlanRun`, and at least one `> ` line per section (target ~6.1 KB).
- 2.2 `govkit/records/plan-ledger.md`: remove outside-fence prose, prose under `(written by the command)` markers, duplicates of cards/rules/standards, repeated Findings / follow-up / not-applicable blocks, and the 5 no-evidence keeps from research #267 §5 (subject to owner approval), preserving both `plan-review` fences, all markers, headings, `When:` lines, and at least one `> ` line per section (target ~8.6–9.0 KB).
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/plan.test.mjs tests/govkit/records.test.mjs` passes.
Where: a worker
Profile: strong-architect: final wording and placement judgment for kit-text record templates

### 3. Trim the remaining eight record templates
Realizes: templates-trimmed
Write: `govkit/records/README.md`, `govkit/records/capability.md`, `govkit/records/follow-ups.md`, `govkit/records/governance-ledger.md`, `govkit/records/header.md`, `govkit/records/items.md`, `govkit/records/research.md`, `govkit/records/testing-guide.md`
Read: `govkit/docs/placement.md`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/framework.mjs`, `govkit/standards/testing.md`
Mechanical: ineligible: final wording and kit-text placement judgment
Actions: none
- 3.1 `govkit/records/README.md`: keep only the title and first catalogue table, removing `review` from the governance-ledger row and cutting all prose outside the table.
- 3.2 `govkit/records/governance-ledger.md`: remove the dead `review` entry, outside-fence prose, prose under `(written by the command)` markers, and the `capabilities` duplicate.
- 3.3 `govkit/records/items.md`: remove outside-fence prose, command-owned refusal/foot explanations, and repeated "not applicable" lines, keeping all headings, placeholders, and `## Record` foot.
- 3.4 `govkit/records/research.md`: remove outside-fence prose, the untrue status-updated sentence, the contradicting "Written after the owner has said what is wanted" line, duplicates of `rules/research.md`, and repeated "not applicable" lines.
- 3.5 `govkit/records/capability.md`: remove outside-fence prose, duplicate purpose-field instructions, and repeated "not applicable" lines, keeping the purpose bullets, requirements shape, and `## Record` foot.
- 3.6 `govkit/records/follow-ups.md`: remove outside-fence prose, `--why` usage detail, and repeated "not applicable" lines, keeping the fence shape and `## Record` foot.
- 3.7 `govkit/records/header.md`: remove the outside-fence foot prose while keeping all `key: value` lines read by `headerKeys`.
- 3.8 `govkit/records/testing-guide.md`: replace embedded `standards/testing.md` definitions with a pointer to `govkit/standards/testing.md`, keeping the copyable guide structure.
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` passes.
Where: a worker
Profile: strong-architect: final wording and placement judgment for kit-text record templates

### 4. Lower `govkit/text-limits.txt` and sync `govkit/docs/what-every-record-asks.md`
Realizes: templates-trimmed
Write: `govkit/text-limits.txt`, `govkit/docs/what-every-record-asks.md`
Read: `govkit/records/README.md`, `govkit/records/capability.md`, `govkit/records/follow-ups.md`, `govkit/records/governance-ledger.md`, `govkit/records/header.md`, `govkit/records/items.md`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `govkit/records/research.md`, `govkit/records/testing-guide.md`
Mechanical: ineligible: updates hand-maintained reference doc to match trimmed templates
Actions: none
- 4.1 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every `file records/*.md` limit matches its trimmed byte size.
- 4.2 `govkit/docs/what-every-record-asks.md`: update the reference doc to match the trimmed templates and omit the removed governance `review` entry.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes.
Where: a worker
Profile: executor: mechanical limit lowering and reference doc sync

### 5. Run live end-to-end trial on the trimmed templates
Realizes: templates-trimmed
Write: `new: govkit/audit/templates-trimmed-trial.md`
Read: `govkit/standards/live-check.md`
Mechanical: ineligible: live end-to-end trial in disposable Linux project
Actions: none
- 5.1 (no file): install the changed kit into a disposable temporary Linux project and run 3 counted end-to-end runs (cost cap: $12) of a small change through planning, review, execute, delivery review, and completion, verifying every record is complete and removing the temporary project afterwards.
- 5.2 `new: govkit/audit/templates-trimmed-trial.md`: record the pre-run criteria, all 3 counted runs, record completeness results, cost against the $12 cap, and verified cleanup.
Proof: `govkit/audit/templates-trimmed-trial.md` exists and records 3/3 passing runs within the $12 cap with verified cleanup.
Where: a worker
Profile: executor: runs disposable live trial and records evidence
