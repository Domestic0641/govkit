# Plan ledger: phase-one-follow-up-hygiene

---

entry: 1
kind: approval
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: planning
route: plan written
date: 2026-12-13
session: f3050983-197d-4ad5-baab-a041f4936936
authority: Approve
base: fa843adba
summary: Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete follow-up
approved: meaning
checked: 2026-12-13T23:14:51.934Z
recorded: 2026-12-13T23:15:02.671Z

## Approved
The Meaning part of plans/phase-one-follow-up-hygiene/plan.md as checked (fingerprint 2130da0ff48d).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. When a duplicate follow-up is merged into a kept follow-up, should we append a ## Merged from <id> block to the kept follow-up's body (relaxing the body-immutability check for append-only merge blocks only), or keep the body strictly untouched and append a one-line summary to the kept follow-up's note?**

- Recommended: Append a ## Merged from <id> block (carrying what the merged follow-up added: why, what was seen, owner's words, approach) to the kept follow-up's body, and relax footChanges in govkit/bin/lib/foot.mjs only for append-only additions before ## Record.
- Other options, not recommended: Appending to the one-line note field (truncates/crams multi-line evidence) or leaving the kept follow-up untouched (fails R5's "the kept follow-up carries what the merged one added").
- Why: Preserves full multi-line evidence and owner words on the kept follow-up without losing detail in a one-line note, while still preventing edits or deletions of existing lines.

### How it will be built

- Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete follow-up keep/merge/drop recommendations into the same Phase 1 owner ask.
- A new `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` command will mark merged follow-ups as `merged` pointing to the kept follow-up and preserve what they added on the kept follow-up.
- `govkit follow-up add` will warn and name similar open or offered follow-ups before filing, and every follow-up will record a permanent `raised-by: owner | agent` mark at filing, labelled visibly (`[owner]`) in lists and Phase 1 so owner-identified issues stand out as a priority signal alongside critical agent-raised defects.
- Filtering `start` inputs by capability on demand (`starts-show-only-what-is-needed`) and project-local custom follow-up kinds are left out.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Follow-up CLI | `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` | Marks each `<id>` as `status: merged` with `note: merged: <kept-id> (the owner said: <words>)` and appends what it added to `<kept-id>` |
| Follow-up add | `govkit follow-up add` | Warns on stdout/stderr naming similar open/offered follow-ups (still files); writes `raised-by: owner` when `--owner` is given, else `raised-by: agent` |
| Follow-up list & inputs | `govkit follow-up list`, `start planning` | Hides `merged` by default; labels `raised-by: owner` visibly (`[owner]`) as a priority signal without forcing it ahead of critical agent-raised defects |
| Phase 1 approval & ask | `governance-ledger.md`, `record-cmd.mjs`, `plan.mjs` | `## Follow-ups read` applies on every Phase 1 path (simple, in-place, beyond); `intentShown` prints proposed keep/merge/drop actions in the single Phase 1 ask |

### Simpler alternatives considered

- Reuse `dropped` or `done` with a free-text note instead of a `merged` status: rejected because it loses the distinction between completed, discarded, and merged follow-ups and leaves the kept follow-up without the merged evidence.
- Leave `## Follow-ups read` on `beyond` only and rely on the planner remembering to check follow-ups on simple/in-place work: rejected because R5 requires Phase 1 on any path to account for open follow-ups and bundle keep/merge/drop into the same ask.

### Risks and assumptions

- Assumes: Existing follow-up files on the `records` branch without `raised-by` will still pass `records.mjs` validation when `raised-by` is optional for legacy records (checked: `follow-up.mjs` and `records.mjs` surveyed in `#1`).
- Assumes: Any net byte growth in kit-text files that cannot be offset by equal cuts in the same file will be presented for the owner's yes at completion per `kit-text` R2 (checked: `text-limits.mjs` output in `#1`).
- Risk: Overly broad similarity matching on `add` could produce noisy warnings → mitigated by filtering common stopwords and requiring >= 50% overlap of significant words (and never blocking `add`).
- Risk: Requiring `## Follow-ups read` on simple/in-place paths could break existing test fixtures that omit it → mitigated by updating affected tests in `action-intent.test.mjs` and `check-route.test.mjs` and auto-filling `none open` when no follow-ups are open.

### The ratings

- Risk: low: All code, record-format, and kit-text changes are reversible in git and covered by focused tests; no live or external side effects.
- Openness: middle: How a kept follow-up stores merged detail (append-only body block vs one-line note) is a genuine design choice affecting a stated record rule, alongside similarity-matching and Phase 1 ask format choices.
- Reach: middle: Touches follow-up commands and storage (follow-up.mjs, foot.mjs, govkit.mjs), Phase 1 inputs/checks/ask (inputs.mjs, record-cmd.mjs, action.mjs, plan.mjs), kit text (planning.md, follow-ups.md, governance-ledger.md, README.md, text-limits.txt), and tests.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 17992 words now, 18049 words planned (+57 words, +0.3%)
- govkit/records/follow-ups.md: 293 words now, 303 words planned (+10 words, +3.4%)
- govkit/records/governance-ledger.md: 1016 words now, 1014 words planned (−2 words, −0.2%)
- govkit/cards/planning.md: 2026 words now, 2049 words planned (+23 words, +1.1%)
- govkit/rules/follow-ups.md: 185 words now, 201 words planned (+16 words, +8.6%)
- govkit/records/README.md: 525 words now, 535 words planned (+10 words, +1.9%)

Removed to pay for it:
- govkit/records/follow-ups.md: "- status: <offered \| open \| dropped \| taken \| done>" (11 words)
- govkit/records/follow-ups.md: "Only the status line and the note line change after the file is written." (14 words)
- govkit/records/governance-ledger.md: "> When: beyond" (2 words)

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
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: plan-review
route: findings
date: 2026-12-13
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: dcd3792b3
summary: Challenge review found 6 open findings across risk rating, wrong research citation, kit-text duplication, missing records.mjs edits, task ordering, and unspecified Phase 1 ask parsing.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Read commit `dcd3792b3` (`plans/phase-one-follow-up-hygiene/plan.md` and `ledger.md`), capability `planning` purpose and requirements, `kit-text` requirements, item `phase-one-follow-up-hygiene` and its three taken-up follow-ups on `records`, research entries `#1`, `#240`-`#243` on `records:research.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, `govkit/text-limits.txt`, and the affected source/template/test files (`foot.mjs`, `follow-up.mjs`, `records.mjs`, `store.mjs`, `record-cmd.mjs`, `inputs.mjs`, `action.mjs`, `plan.mjs`, `govkit.mjs`, `follow-ups.md`, `governance-ledger.md`, `README.md`, `planning.md`, `rules/follow-ups.md`, and pinned assertions in `tests/govkit/`).

## Do the tasks carry the whole meaning and nothing more?
All named files exist, all `Where:` lines delegate to workers, and each proof runs 2-3 focused test files rather than the full suite. However, four task-level defects prevent the tasks from delivering the meaning as written:
- `govkit/bin/lib/records.mjs` is missing from `Parts affected` and every task's `Write:` list, even though `OPTIONAL` (`records.mjs:117`) must include `'raised-by'` for legacy follow-ups and `validateEntry` (`records.mjs:246`) rejects extra `## Merged from <id>` headings (see finding 4).
- Tasks 2 and 3 cannot pass their proofs before Task 4: Task 2 writes `raised-by` through `commitFollowUp`/`newEntry`/`validateEntry` before Task 4.1 adds `raised-by` to `govkit/records/follow-ups.md`, and Task 3 tests `## Follow-ups read` on simple paths before Task 4.2 removes `> When: beyond` from `govkit/records/governance-ledger.md` (see finding 5).
- Task 3 does not specify how `action.mjs` parses keep/merge/drop proposals from `## Follow-ups read` (or how `in-place` / `askShown` paths carry them), so a cheap executor cannot implement it from the repository alone; and Task 1 changes `STATUSES`/`countsLine` (`follow-up.mjs:23,56`) without updating the pinned `countsLine` assertion in `tests/govkit/action-intent.test.mjs:58` (see finding 6).
- `tests/govkit/foot.test.mjs` and `tests/govkit/record.test.mjs` are named in Tasks 1 and 3 and in `Tests`, while `Parts affected` enumerates only six of the eight test files under `tests/govkit/` (the folder itself is listed).

## Are the Tests and Documentation sections sound?
The `Tests` section keeps the testing standard: every planned test is small, in-process, focused on one behaviour and a credible regression risk, and no large tests are added. The `Documentation` section correctly names `govkit/records/README.md`, its reader (`agents and kit maintainers`), its kind (`policy that shaped the code`), and its point. Two minor gaps: `tests/govkit/action-intent.test.mjs:58` (`countsLine` pin) and `tests/govkit/follow-up.test.mjs:43` (`HEADER` pin) need explicit coverage in the tasks that break them (finding 6), and `govkit/docs/what-every-record-asks.md:219-223,255,438` and `govkit/docs/action-command.md:191` may go stale when `governance-ledger.md` changes (note 3).

## Are the stated risks true, and what was left out?
- Assumption 1 (legacy follow-ups without `raised-by` still pass `records.mjs` validation) is false as planned: `records.mjs:117` (`OPTIONAL`) does not include `'raised-by'` and no task edits `records.mjs` (see finding 4). It also cites `#1` instead of `#242`/`#243` (see finding 2).
- Assumption 2 (net kit-text byte growth presented at completion per `kit-text` R2) holds, though Task 4.6 should note that `text-limits.mjs --lower` never raises limits and any net raise is written by hand for owner approval at completion; it also cites `#1`.
- Risks 1 (noisy similarity warnings) and 2 (test fixtures omitting `## Follow-ups read`) are true and reasonably mitigated.
- Left out: (a) `validateEntry` (`records.mjs:246`) rejecting `## Merged from <id>` headings on merged-into follow-ups; (b) `merge` edge cases (merging a follow-up into itself, or into a `merged`/`dropped`/`done`/`taken` target) and keeping `footChanges`' append-only allowance strictly scoped to `## Merged from <id>` blocks (note 2); (c) the `countsLine` output ripple across `action-intent.test.mjs:58` and `follow-up.test.mjs:264,282` (finding 6).

## Can the tasks deliver the meaning and serve the purposes?
The Meaning aligns with item `phase-one-follow-up-hygiene` and serves the `planning` capability's purpose, and all unchanged `planning` requirements remain true. However, the plan breaks `kit-text` R1 and R3 and cannot be delivered by the tasks as written:
- `## Kit text proof` puts the Phase 1 follow-up cleanup instruction in both `govkit/cards/planning.md` and `govkit/rules/follow-ups.md` (already pasted into `planning.md`), violating `kit-text` R1 ("Text said in two places").
- `Parts affected` says `govkit/records/governance-ledger.md` will cover keep/merge/drop proposals, yet `## Kit text proof` and Task 4.2 only remove `> When: beyond` from `## Follow-ups read`, leaving `## What it serves` (`> When: simple`) asking for open follow-ups a second time and omitting any keep/merge/drop instruction (see finding 3).
- Missing `records.mjs` edits, broken task/proof ordering, and unspecified Phase 1 ask parsing block delivery (findings 4, 5, 6).

## Is the research enough to judge the approach?
The plan cites `#1` in `Parts affected`, `Risks and assumptions`, and `Research relied on`, which in `records:research.md` is an unrelated 2026-12-04 question for `stale-item-in-lists` (causing the review packet to omit the real research; see finding 2). Reading the actual reports `#242` and `#243` (answering `#240` and `#241`) directly from `records:research.md` shows the underlying research is thorough and sufficient to judge the approach and alternatives—in fact, `#243` already identified `records.mjs:117` (`OPTIONAL`), `countsLine` ripples, `What it serves`, and `in-place` handling, which the plan then dropped.

## Is there a better way the plan did not list?
- **Single-source kit text with zero or lower net growth:** Instead of duplicating the Phase 1 follow-up cleanup instruction across `govkit/cards/planning.md` and `govkit/rules/follow-ups.md`, keep the rule once in `govkit/rules/follow-ups.md` (tightening its existing last paragraph) and put the Phase 1 keep/merge/drop prompt in `govkit/records/governance-ledger.md`'s `## Follow-ups read` while removing the duplicate follow-up sentence from `## What it serves`. This satisfies `kit-text` R1 and reduces kit-text growth (see finding 3).
- **Duplicate warning in `commitFollowUp`:** Checking similarity in `commitFollowUp` (or a shared helper called by both `add` and `followSubmit` in `record-cmd.mjs:346`) would cover long-form follow-ups filed via `govkit record submit` as well as short-form `follow-up add` (see note 1).
- **What would make the approach fail:** omitting `raised-by` from `OPTIONAL` in `records.mjs:117` (breaks legacy follow-up validation), running Tasks 2-3 before Task 4's template changes, leaving `## Follow-ups read` parsing unspecified in Task 3, or allowing `footChanges` to accept arbitrary body appends / `merge` into non-open targets.

## Is the plan's level right?
- **Risk: low → too low (should be middle).** Under `govkit/rules/ratings.md`, "Work that weakens or removes a check or a guard is at least middle." Relaxing `footChanges` in `govkit/bin/lib/foot.mjs` to allow body additions weakens the append-only immutability guard on follow-up records (see finding 1).
- **Openness: middle → agree.** Genuine design choices exist (how merged detail is stored on the kept follow-up, similarity heuristic, owner-raised representation, Phase 1 ask format).
- **Reach: middle → agree.** Touches two interdependent areas (follow-up storage/CLI and Phase 1 planning inputs/checks/asks) plus kit text and tests, not one isolated part and not the whole kit.
- **Route:** With Risk `middle`, Openness `middle`, Reach `middle`, the path remains `beyond` / `ask-first` with `challenge` plan review.

## What could be improved
none

## Findings
- [corrected] Risk is rated low, but relaxing footChanges in govkit/bin/lib/foot.mjs to allow body additions weakens an existing append-only guard; govkit/rules/ratings.md requires at least middle for work that weakens or removes a check or guard · evidence: plan.md (Risk line and Decisions), govkit/bin/lib/foot.mjs:39-46, govkit/rules/ratings.md:21 · touches: meaning · why: Raised Risk to middle via govkit level for relaxing footChanges on append-only merge blocks.
- [corrected] The plan cites research #1 (a 2026-12-04 question for stale-item-in-lists) instead of the actual reports #242 and #243 for phase-one-follow-up-hygiene, so the review packet loaded the wrong research entry · evidence: plan.md (Parts affected, Risks and assumptions, Research relied on), records:research.md entries 1, 242, 243 · touches: meaning · why: Updated research citations in Parts affected, Risks and assumptions, and Research relied on to #242 and #243.
- [corrected] Kit text proof duplicates the Phase 1 follow-up cleanup instruction in both govkit/cards/planning.md and govkit/rules/follow-ups.md (violating kit-text R1, "Text said in two places") and omits both the keep/merge/drop guidance promised in Parts affected for govkit/records/governance-ledger.md and removal of the duplicate follow-up prompt in ## What it serves · evidence: plan.md (Parts affected, Kit text proof), govkit/records/governance-ledger.md:49-53,87-91, govkit/rules/follow-ups.md:12, capabilities/kit-text.md R1/R3 · touches: meaning · why: Removed Phase 1 cleanup duplication from rules/follow-ups.md and added governance-ledger.md keep/merge/drop prompt and What it serves removal to Kit text proof.
- [corrected] govkit/bin/lib/records.mjs is missing from Parts affected and every task Write list, yet OPTIONAL (records.mjs:117) must include raised-by so legacy follow-ups stay valid and validateEntry (records.mjs:246) rejects extra ## Merged from <id> headings on merged-into follow-ups · evidence: plan.md (Parts affected, Risks and assumptions, Task 2), govkit/bin/lib/records.mjs:117,231,246 · touches: tasks · why: Added govkit/bin/lib/records.mjs to Parts affected and Task 1 Write list for OPTIONAL raised-by and Merged-from heading validation.
- [corrected] Tasks 2 and 3 cannot pass their own proofs before Task 4: Task 2 writes raised-by via commitFollowUp/newEntry/validateEntry before Task 4.1 adds raised-by to govkit/records/follow-ups.md, and Task 3 tests ## Follow-ups read on simple paths before Task 4.2 removes > When: beyond from govkit/records/governance-ledger.md · evidence: plan.md (Tasks 2, 3, 4), govkit/bin/lib/follow-up.mjs:63,136, govkit/bin/lib/records.mjs:209,230, govkit/records/governance-ledger.md:88 · touches: tasks · why: Moved kit-text templates, records.mjs, and text-limits to Task 1 so Tasks 2-4 pass their own proofs in order.
- [corrected] Task 3 does not specify how action.mjs parses keep/merge/drop proposals from ## Follow-ups read (or how in-place/askShown paths carry them), making it unimplementable by a cheap executor from the repository alone; and Task 1 adds merged to STATUSES/countsLine without updating the pinned countsLine assertion in tests/govkit/action-intent.test.mjs:58 · evidence: plan.md (Tasks 1, 3), govkit/bin/lib/follow-up.mjs:23,56, govkit/bin/lib/action.mjs:68,1644-1645, tests/govkit/action-intent.test.mjs:58 · touches: tasks · why: Specified intentSpec followUps contract in Task 4 and added action-intent.test.mjs countsLine update to Task 2.
- [note] Placing the duplicate-similarity warning in commitFollowUp (or a shared helper called by both add and followSubmit in record-cmd.mjs:346) would also cover long-form follow-ups filed via govkit record submit · evidence: govkit/bin/lib/record-cmd.mjs:346, govkit/bin/lib/follow-up.mjs:116-149
- [note] Task 1.2 should reject merging a follow-up into itself or into a non-open/non-offered target (e.g. merged, dropped, done, taken) and keep footChanges' append-only allowance strictly scoped to ## Merged from <id> blocks · evidence: plan.md (Task 1.1, 1.2), govkit/bin/lib/foot.mjs:39-46
- [note] govkit/docs/what-every-record-asks.md:219-223,255,438 and govkit/docs/action-command.md:191 mention What it serves and Follow-ups read and may go stale when governance-ledger.md changes · evidence: records:research.md entry 243

---

entry: 3
kind: approval
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: planning
route: plan written
date: 2026-12-13
session: f3050983-197d-4ad5-baab-a041f4936936
authority: Yes
base: d8752526d
summary: Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete follow-up
approved: revised meaning
re-check: in context: answers the 3 meaning findings from plan-review (risk floor middle, research citations #242/#243, kit-text proof deduplication and governance-ledger prompt) and adds records.mjs to Parts affected
checked: 2026-12-13T23:20:47.491Z
recorded: 2026-12-13T23:21:38.718Z

## Approved
The Meaning part of plans/phase-one-follow-up-hygiene/plan.md as checked (fingerprint e87bf407a3bb).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. When a duplicate follow-up is merged into a kept follow-up, should we append a ## Merged from <id> block to the kept follow-up's body (relaxing the body-immutability check for append-only merge blocks only), or keep the body strictly untouched and append a one-line summary to the kept follow-up's note?**

- Recommended: Append a ## Merged from <id> block (carrying what the merged follow-up added: why, what was seen, owner's words, approach) to the kept follow-up's body, and relax footChanges in govkit/bin/lib/foot.mjs only for append-only additions before ## Record.
- Other options, not recommended: Appending to the one-line note field (truncates/crams multi-line evidence) or leaving the kept follow-up untouched (fails R5's "the kept follow-up carries what the merged one added").
- Why: Preserves full multi-line evidence and owner words on the kept follow-up without losing detail in a one-line note, while still preventing edits or deletions of existing lines.

### How it will be built

- Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete follow-up keep/merge/drop recommendations into the same Phase 1 owner ask.
- A new `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` command will mark merged follow-ups as `merged` pointing to the kept follow-up and preserve what they added on the kept follow-up.
- `govkit follow-up add` will warn and name similar open or offered follow-ups before filing, and every follow-up will record a permanent `raised-by: owner | agent` mark at filing, labelled visibly (`[owner]`) in lists and Phase 1 so owner-identified issues stand out as a priority signal alongside critical agent-raised defects.
- Filtering `start` inputs by capability on demand (`starts-show-only-what-is-needed`) and project-local custom follow-up kinds are left out.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Follow-up CLI | `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` | Marks each `<id>` as `status: merged` with `note: merged: <kept-id> (the owner said: <words>)` and appends what it added to `<kept-id>` |
| Follow-up add | `govkit follow-up add` | Warns on stdout/stderr naming similar open/offered follow-ups (still files); writes `raised-by: owner` when `--owner` is given, else `raised-by: agent` |
| Follow-up list & inputs | `govkit follow-up list`, `start planning` | Hides `merged` by default; labels `raised-by: owner` visibly (`[owner]`) as a priority signal without forcing it ahead of critical agent-raised defects |
| Phase 1 approval & ask | `governance-ledger.md`, `record-cmd.mjs`, `plan.mjs` | `## Follow-ups read` applies on every Phase 1 path (simple, in-place, beyond); `intentShown` prints proposed keep/merge/drop actions in the single Phase 1 ask |

### Simpler alternatives considered

- Reuse `dropped` or `done` with a free-text note instead of a `merged` status: rejected because it loses the distinction between completed, discarded, and merged follow-ups and leaves the kept follow-up without the merged evidence.
- Leave `## Follow-ups read` on `beyond` only and rely on the planner remembering to check follow-ups on simple/in-place work: rejected because R5 requires Phase 1 on any path to account for open follow-ups and bundle keep/merge/drop into the same ask.

### Risks and assumptions

- Assumes: Existing follow-up files on the `records` branch without `raised-by` will still pass `records.mjs` validation when `raised-by` is in `OPTIONAL` (checked: `follow-up.mjs` and `records.mjs` surveyed in `#242` and `#243`).
- Assumes: Any net byte growth in kit-text files that cannot be offset by equal cuts in the same file will be presented for the owner's yes at completion per `kit-text` R2 (checked: `text-limits.mjs` output in `#242` and `#243`).
- Risk: Overly broad similarity matching on `add` could produce noisy warnings → mitigated by filtering common stopwords and requiring >= 50% overlap of significant words (and never blocking `add`).
- Risk: Requiring `## Follow-ups read` on simple/in-place paths could break existing test fixtures that omit it → mitigated by updating affected tests in `action-intent.test.mjs` and `check-route.test.mjs` and auto-filling `none open` when no follow-ups are open.

### The ratings

- Risk: middle: All code, record-format, and kit-text changes are reversible in git and covered by focused tests; no live or external side effects. · raised: Relaxes footChanges in govkit/bin/lib/foot.mjs to allow append-only Merged-from body additions on follow-ups (weakens an existing guard, floor middle per ratings rule); all changes are reversible in git and covered by tests.
- Openness: middle: How a kept follow-up stores merged detail (append-only body block vs one-line note) is a genuine design choice affecting a stated record rule, alongside similarity-matching and Phase 1 ask format choices.
- Reach: middle: Touches follow-up commands and storage (follow-up.mjs, foot.mjs, govkit.mjs), Phase 1 inputs/checks/ask (inputs.mjs, record-cmd.mjs, action.mjs, plan.mjs), kit text (planning.md, follow-ups.md, governance-ledger.md, README.md, text-limits.txt), and tests.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 17992 words now, 18041 words planned (+49 words, +0.3%)
- govkit/records/follow-ups.md: 293 words now, 303 words planned (+10 words, +3.4%)
- govkit/records/governance-ledger.md: 1016 words now, 1012 words planned (−4 words, −0.4%)
- govkit/cards/planning.md: 2026 words now, 2049 words planned (+23 words, +1.1%)
- govkit/rules/follow-ups.md: 185 words now, 195 words planned (+10 words, +5.4%)
- govkit/records/README.md: 525 words now, 535 words planned (+10 words, +1.9%)

Removed to pay for it:
- govkit/records/follow-ups.md: "- status: <offered \| open \| dropped \| taken \| done>" (11 words)
- govkit/records/follow-ups.md: "Only the status line and the note line change after the file is written." (14 words)
- govkit/records/governance-ledger.md: "> When: beyond" (2 words)
- govkit/records/governance-ledger.md: "> Then each open follow-up for that capability, read: taken up by the item, left or not applicable; or "none open"." (20 words)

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
Answers the plan-review findings on the Meaning: raised Risk to middle for relaxing `footChanges` on append-only merge blocks, corrected research citations to `#242` and `#243`, added `govkit/bin/lib/records.mjs` to Parts affected, and deduplicated Kit text proof (`governance-ledger.md` and `rules/follow-ups.md`).

## Follow-ups read
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- an-unapproved-review-first-plan-cannot-s-20261213 · An unapproved review-first plan cannot switch to ask-first when openness rises (open when the Meaning was checked)
- catch-plan-tasks-that-hand-edit-requirem-20261212 · Catch plan tasks that hand-edit requirements applied by completion (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: plan-review
route: passed
date: 2026-12-13
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: 43833e52c
summary: In-context re-check passed: all 6 findings from entry 2 are resolved in commit 43833e52c.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit 43833e52c: plans/phase-one-follow-up-hygiene/plan.md; items phase-one-follow-up-hygiene; purposes planning; research reports #242 and #243; the inputs printed by the start.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every file edited by Tasks 1–4 is listed in Parts affected (including `govkit/bin/lib/records.mjs` added in Task 1). Task ordering is fixed: Task 1 updates kit-text templates, `records.mjs` validation (`OPTIONAL` `raised-by` and `## Merged from <id>` headings), and `text-limits.txt` first, so Tasks 2, 3, and 4 each pass their own focused proofs in order. Task 2 includes the `tests/govkit/action-intent.test.mjs:58` `countsLine` update and rejects self/non-open merges. Task 4 specifies the exact `intentSpec` `followUps` contract for `action.mjs` and `plan.mjs`.

## Are the Tests and Documentation sections sound?
Yes. Every test file in `### Tests` names the behaviour protected, regression risk, cheapest method, and owning task; `### Documentation` covers `govkit/records/README.md` with its reader, kind, and point.

## Are the stated risks true, and what was left out?
Yes. Legacy follow-ups without `raised-by` remain valid because `records.mjs` adds `raised-by` to `OPTIONAL`; kit-text net growth is tracked for owner confirmation at completion; `footChanges` relaxation is strictly scoped to append-only `## Merged from <id>` blocks.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Tasks 1–4 deliver all six scenarios of `planning` R5 and serve the `planning` capability without duplicating kit text (`governance-ledger.md` and `rules/follow-ups.md` deduplicated).

## Is the research enough to judge the approach?
Yes. The plan now cites `#242` and `#243`, which mapped every affected file, line anchor, validation rule, and pinning test.

## Is there a better way the plan did not list?
No. The simpler alternatives (reusing `done`/`dropped` or leaving `## Follow-ups read` beyond-only) are weighed and rejected for clear reasons; the owner approved append-only `## Merged from <id>` blocks.

## Is the plan's level right?
Yes. Risk is now `middle` (matching the guard-relaxation floor in `govkit/rules/ratings.md`), Openness is `middle`, and Reach is `middle`.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: execute
route: delivered
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: c2fc9c0f4
summary: Updated follow-up and governance-ledger templates, planning card, follow-ups rule, records README, records validation, text limits, and tests for Task 1.
task: 1
outcome: done
worker: tasks-20261213232228 · gemini-4-neon

## Done
- `govkit/records/follow-ups.md`: added `- raised-by: <owner | agent>`, added `merged` to the `status` enum, and updated the immutability sentence to allow appended merge blocks.
- `govkit/records/governance-ledger.md`: removed `> When: beyond` from `## Follow-ups read`, added the keep/merge/drop prompt line from `## Kit text proof`, and removed the duplicate follow-up sentence from `## What it serves`.
- `govkit/records/README.md` (document; reader: agents and kit maintainers; point: documents `merged` status and append-only merge detail as part of the follow-up immutability exception in the Ledgers paragraph).
- `govkit/cards/planning.md`: added the Phase 1-only follow-up hygiene sentence from `## Kit text proof` to Phase 1 step 6 (`shape-items`), leaving Phase 2 projections (`simple`, `meaning`, `open`) unchanged.
- `govkit/rules/follow-ups.md`: added `Merge duplicates into the kept follow-up with the owner's yes.` without duplicating Phase 1 cleanup.
- `govkit/bin/lib/records.mjs`: added `'raised-by'` to `OPTIONAL` so legacy follow-ups without it remain valid, and updated `validateEntry` to allow unique trailing `## Merged from <id>` headings (with valid follow-up ids and non-empty bodies) on `follow-ups` records.
- `govkit/text-limits.txt`: ran `node govkit/bin/text-limits.mjs --lower` (lowering `file records/governance-ledger.md` 5507 -> 5478) and updated exact byte limits for the 7 raised entries (`card planning intent` 6851 -> 6979, `card worker research` 4266 -> 4329, `card worker review` 12598 -> 12661, `file cards/planning.md` 12545 -> 12673, `file records/README.md` 3209 -> 3272, `file records/follow-ups.md` 1569 -> 1631, `file rules/follow-ups.md` 1032 -> 1095) for owner acceptance at completion.
- `tests/govkit/records.test.mjs`: added validation tests for `status: merged`, optional `raised-by` (omitted, empty, `owner`, `agent`, and invalid rejection), and trailing `## Merged from <id>` headings (valid, empty, duplicate, invalid id, and non-follow-up rejection).

## Proof observed
`node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exited 0 (33 tests, 33 pass, 0 fail): passed

## Differs from the task
no (`tests/govkit/text-limits.test.mjs` required no code edits because its existing tests already verify exact byte limits and all four planning projections).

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
plan: phase-one-follow-up-hygiene
action: execute
route: delivered
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: c2fc9c0f4
summary: Follow-up merges work end to end: footChanges accepts only appended Merged-from blocks, follow-up merge folds duplicates into a kept follow-up, merged ones are marked and hidden from the default list, and the CLI wires --into.
task: 2
outcome: done
worker: tasks-20261213232446 · deepseek/deepseek-flash

## Done
Changed, all in the change worktree and uncommitted:

- `govkit/bin/lib/foot.mjs`: exported `MERGED_HEADING`, `mergeBlocksAdded(oldBody, newBody)` (true only when the new body is the old one with `## Merged from <id>` blocks appended) and `appendMergedBlock(raw, id, lines)` (adds such a block to the body, before `## Record`, keeping the foot at the foot). `footChanges` now reports "its text above the foot was changed" only when the body changed and the change is not merge-only, so edits inside an appended block, deletions, plain appended lines and non-merge headings are still refused, as are changes to fixed header keys.
- `govkit/bin/lib/follow-up.mjs`: `STATUSES` gains `merged` (`offered, open, taken, dropped, done, merged`); `MOVES` lets `offered`, `open` and `dropped` move to `merged`; the moves wording is one helper (`movesText`) used by `set` and `merge`. New `merge(ctx, {ids, into, owner})` requires the owner's words and `--into`, checks every id and the target before writing (an id equal to `into` and a target that is not `open` or `offered` are refused as `bad-target`, an id that cannot move to `merged` as `bad-move`), sets each merged follow-up to `status: merged` with `note: merged: <into> (the owner said: <owner>)`, appends to the kept one a `## Merged from <id>` block carrying that follow-up's title and its sections demoted to `###`, and commits all files in one commit on the records branch. `list` hides `merged` follow-ups unless `--status merged` is given; `show` adds the redirect line `merged: <into> (see follow-ups/<into>.md)`.
- `govkit/bin/govkit.mjs`: `follow-up merge` added to the header comment, `USAGE`, `FOLLOW` (`opts: ['into', 'owner']`), `FOLLOW_USAGE`, `--into` to the value flags, the subcommand list in the refusal, the arity check (`[2, Infinity]`), the import and the dispatch.
- `tests/govkit/foot.test.mjs`: one test for merge-only acceptance (one and two appended blocks, a merge with a note change, deletion, an edit inside a block, a plain line, a non-merge heading, a bad merge id, a fixed header key, and a text with no foot).
- `tests/govkit/follow-up.test.mjs`: three tests — a two-way merge (statuses, note, one commit, block order, sections carried, the kept file still passing `validateEntry`, list hiding merged), refusals (no owner, no `--into`, unknown id, self-merge, a taken target, re-merging a merged one), and `countsLine`/`list --status merged`/`show` redirect.
- `tests/govkit/convenience.test.mjs`: a test for the `follow-up merge` help line, bare-merge, `--into` without a value and unknown-option usage errors, and a real CLI merge followed by `list --status merged`.
- `tests/govkit/action-intent.test.mjs`: the pinned `countsLine` assertion now ends `0 done, 0 merged`.

## Proof observed
- Command: node --test tests/govkit/foot.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/convenience.test.mjs tests/govkit/action-intent.test.mjs
- Expected: exits 0 with all tests passing.

Observed: 118 tests, 118 pass, 0 fail (about 90 s), so the run exited 0.

## Differs from the task
- The two pinned `countsLine` lines in `tests/govkit/follow-up.test.mjs` ("Follow-ups: …" in the start planning test and "Follow-ups this change raised: …" in the start completion test) had to gain `, 0 merged` too, because `countsLine` reads `STATUSES`. The task named only the `action-intent.test.mjs:58` line; these two are the same forced change.
- The existing `bad-move` assertions in `tests/govkit/follow-up.test.mjs` now read "done or merged" and "open, dropped, done or merged" (the moves `set` lists), which the added `merged` move changes. No behaviour of `set` changed apart from the wording it prints.
- `tests/govkit/follow-up.test.mjs` pins each new follow-up's header keys (`HEADER`); that list now holds `raised-by` (and the value is asserted empty), because the follow-up template gained the optional `raised-by` key in Task 1. Filing it is Task 3's work; this task only keeps the test true to the template.
- `merged` is placed last in `STATUSES` and in each `MOVES` list, so the counts line reads `… 0 done, 0 merged` and the moves read "… done or merged".
- The merged block carries the merged follow-up's title as its first line and its sections demoted to `###`, so the block adds only one `## ` heading and `validateEntry` accepts the kept file. The task did not name the block's inner layout.

## Actions that needed a yes
none

## What could be improved
- `govkit follow-up set <id> merged --owner "…"` is now allowed by `MOVES` but writes no `## Merged from` block, giving a merged follow-up with no kept target · why: the only route to `merged` should be `merge`, which needs an `--into` target · seen: govkit/bin/lib/follow-up.mjs (MOVES and set) · for: govkit
- `govkit/bin/lib/records.mjs` and `govkit/bin/lib/foot.mjs` each keep their own `## Merged from <id>` heading pattern · why: two copies of one rule can drift · seen: records.mjs (MERGED_HEADING) and foot.mjs (MERGED_HEADING) · for: govkit

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: execute
route: delivered
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: c2fc9c0f4
summary: Added a duplicate-similarity warning and permanent raised-by marks to follow-ups, with [owner] labels in follow-up list and start planning.
task: 3
outcome: done
worker: tasks-20261213233238 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/follow-up.mjs`: `commitFollowUp` writes `raised-by: owner | agent` at filing; before committing it compares the new summary with the existing open and offered follow-ups by normalised non-stopword words (substring containment, or at least half of the shorter summary's words in common, same `for` named first) and prints a warning naming each matching id, status, target and summary, then files the follow-up anyway and names `govkit follow-up merge` as the remedy. `followUpsOf` exposes `raisedBy` (defaulting to `agent` for legacy files). `follow-up list` prints `[owner]` after the id for an owner-raised follow-up, and does not reorder.
- `govkit/bin/lib/inputs.mjs`: `start planning`'s `## Open follow-ups` lines carry the `[owner]` label the same way, in the existing newest-first order.
- `govkit/bin/lib/record-cmd.mjs`: a new follow-up draft gets `raised-by: agent` on its foot.
- `tests/govkit/follow-up.test.mjs`: new tests for the duplicate warning (name and order of similar open/offered follow-ups, same target first, dropped/done ones left out, still filed), for `raised-by` at filing and across taken/open/dropped moves, and for the `[owner]` label in `list` without reordering; updated the pinned `raised-by` and open-block lines they replace.
- `tests/govkit/action-intent.test.mjs`: new test for the `[owner]` label in `start planning` open follow-ups, newest first.

## Proof observed
- Command: node --test tests/govkit/follow-up.test.mjs tests/govkit/action-intent.test.mjs
- Expected: exits 0 with all tests passing.

Ran: 109 tests, 109 pass, 0 fail, exit 0.

## Differs from the task
No.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 8
kind: evidence
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: execute
route: delivered
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: c2fc9c0f4
summary: Every Phase 1 path now answers open and offered follow-ups, the ask shows a Follow-ups block with the offered ones and the keep/merge/drop proposals, and the section is due on simple as well as beyond paths.
task: 4
outcome: done
worker: tasks-20261213235520 · deepseek/deepseek-flash

## Done
All changes are in the change worktree and uncommitted.

- `govkit/bin/lib/record-cmd.mjs` (4.1): `followUpsStatus` now counts the follow-ups that are `open` or `offered` for the capabilities the drafts touch (`intentCapabilities`), instead of only `open`, so `## Follow-ups read` stays unchecked until answered on the simple path as well as beyond it; it reads `followUpsOf` and names each id to answer.
- `govkit/bin/lib/action.mjs` (4.2): `intentSpec` passes `followUps: {offered, proposals}` from the new `followUpsSpec`, which takes the offered follow-ups of the intent's capabilities and the non-empty, non-instruction lines of the draft's `## Follow-ups read` with `none open` left out; `fillIntentApproval` writes `none open` only when neither an open nor an offered follow-up is due, on any Phase 1 path; `intentCaps` is shared by both.
- `govkit/bin/lib/plan.mjs` (4.3): new `followUpsShown` renders a `### Follow-ups` block (the offered ones, `[owner]` marked, then the keep/merge/drop proposals) when either list is non-empty, and `intentParts` pushes it after the item blocks; `intentShown` and the simple/in-place ask both compose through `intentParts`, so one block reaches both.
- `tests/govkit/action-intent.test.mjs` (4.4): a test that an offered follow-up leaves `## Follow-ups read` incomplete on the simple path and passes once answered, plus the pinned counts-line assertion with `merged`.
- `tests/govkit/check-route.test.mjs` (4.5): two tests — the ask holds `### Follow-ups` with the offered follow-up and the keep/merge/drop proposals in one ask and one yes; and it holds the proposals alone, or no block at all, when nothing is offered; two earlier fixtures answer `none open` so their drafts do not read as proposals.
- `tests/govkit/record.test.mjs` (4.6): the path-heading test now expects `Follow-ups read` in the simple draft's headings and `Follow-ups read: ok` in the simple ask, and no longer lists it among the beyond-only sections.

## Proof observed
- Command: node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs
- Expected: exits 0 with all tests passing.

Observed: 133 tests, 133 pass, 0 fail (about 111 s), so the run exited 0.

## Differs from the task
- The first full run of the pinned command failed one of 4.5's own new tests: it expected one offered follow-up in the block, but the fixture filed three and filing leaves each `offered`. The block was right (the task asks for the offered list); the fixture was not. The test now marks its kept and duplicate follow-ups `open` after filing, so only the offered one is listed, and the pinned command passed again after that change.
- 4.1's message changed from "N open follow-up to answer" to "N open or offered follow-up(s) to answer", because an offered one is settled in the same ask; the existing action-intent assertion that pins it was updated to match.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The check-route test's message says the follow-ups block "reaches the owner on the simple path", while its fixture's ratings make the beyond ask · evidence: tests/govkit/check-route.test.mjs:89

---

entry: 9
kind: delivery-review
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: delivery-review
route: passed
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: none needed
base: e594f22e5
summary: All four tasks are delivered as planned with passing proofs and project check, no unplanned changes or unapproved actions, and all R5 scenarios and kit-text proofs satisfied.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` · exit 0 · 1.6 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 33 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.764244
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 33
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1407.04377
- task 2 · `node --test tests/govkit/foot.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/convenience.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 102.1 s · expected exit 0
    # Subtest: parseItem: the old layout gives an item that checkItem refuses
    ok 123 - parseItem: the old layout gives an item that checkItem refuses
      ---
      duration_ms: 3.831261
      type: 'test'
      ...
    1..123
    # tests 123
    # suites 0
    # pass 123
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 102035.473622
- task 3 · `node --test tests/govkit/follow-up.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 94.2 s · expected exit 0
    # Subtest: add --kit with no kit found refuses, names where it looked, and writes nothing
    ok 110 - add --kit with no kit found refuses, names where it looked, and writes nothing
      ---
      duration_ms: 886.075319
      type: 'test'
      ...
    1..110
    # tests 110
    # suites 0
    # pass 110
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 94077.187537
- task 4 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs` · exit 0 · 110.4 s · expected exit 0
    # Subtest: an item draft overwritten without its foot is restored by submit, and the follow-up too
    ok 133 - an item draft overwritten without its foot is restored by submit, and the follow-up too
      ---
      duration_ms: 747.327581
      type: 'test'
      ...
    1..133
    # tests 133
    # suites 0
    # pass 133
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 110332.512235

## Mechanical check
- Size: 21 files changed, +438 -73 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/text-limits.test.mjs
- Evidence that differs from the task: task 1 (entry 5): no (`tests/govkit/text-limits.test.mjs` required no code edits because its existing tests already verify exact byte limits and all four planning projections)., task 2 (entry 6): - The two pinned `countsLine` lines in `tests/govkit/follow-up.test.mjs` ("Follow-ups: …" in the start planning test and "Follow-ups this change raised: …" in the start completion test) had to gain `, 0 merged` too, because `countsLine` reads `STATUSES`. The task named only the `action-intent.test.mjs:58` line; these two are the same forced change. - The existing `bad-move` assertions in `tests/govkit/follow-up.test.mjs` now read "done or merged" and "open, dropped, done or merged" (the moves `set` lists), which the added `merged` move changes. No behaviour of `set` changed apart from the wording it prints. - `tests/govkit/follow-up.test.mjs` pins each new follow-up's header keys (`HEADER`); that list now holds `raised-by` (and the value is asserted empty), because the follow-up template gained the optional `raised-by` key in Task 1. Filing it is Task 3's work; this task only keeps the test true to the template. - `merged` is placed last in `STATUSES` and in each `MOVES` list, so the counts line reads `… 0 done, 0 merged` and the moves read "… done or merged". - The merged block carries the merged follow-up's title as its first line and its sections demoted to `###`, so the block adds only one `## ` heading and `validateEntry` accepts the kept file. The task did not name the block's inner layout., task 4 (entry 8): - The first full run of the pinned command failed one of 4.5's own new tests: it expected one offered follow-up in the block, but the fixture filed three and filing leaves each `offered`. The block was right (the task asks for the offered list); the fixture was not. The test now marks its kept and duplicate follow-ups `open` after filing, so only the offered one is listed, and the pinned command passed again after that change. - 4.1's message changed from "N open follow-up to answer" to "N open or offered follow-up(s) to answer", because an offered one is settled in the same ask; the existing action-intent assertion that pins it was updated to match.
- Open or note findings in the evidence: 8.1 [note] The check-route test's message says the follow-ups block "reaches the owner on the simple path", while its fixture's ratings make the beyond ask · evidence: tests/govkit/check-route.test.mjs:89
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 423.3 s (expected 360 s)
    Time: 423.3 s in the run, against 360 s at growing
- Ran long: the project's check took 423.3 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 f383703d9721; task 2 05f9ec38cbe9; task 3 fa55251655ab; task 4 aff95699d14c
- Inputs: version 1 · project d287a30e6161752233ed2a0053adc7be2cf3b9db7e396cb62866c4c5f049ac15 · proof 1 35f68025a701fa5a6b4ea60c1f32b70ab5fbca95253eaa35193cfd8f21f4d32a · proof 2 cff10e3da1abb4fba9bae2850e6c3de52c513a4e46c335363c5e07dc2b7ccabe · proof 3 e14281c0e3162b5139c33af32dcf33d44db6d9581792af54c25c1bbdd9a81e1f · proof 4 8f8f6825e35017472b3a713f5e7c29e25388986fc2479407a2c7aef02a0e8a78
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed
- Checked on: code 2a7265efc929dffe1f36e4047a803a6c96bf84c2 · default branch 61ccded38217485b9bc79a5c0dadbb22cdf8a2ad · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 4

## What was read and what the check flagged?
Read the mechanical check (`c2fc9c0f4..e594f22e5`, 21 files changed, +438 -73 lines), the plan (`phase-one-follow-up-hygiene`), evidence entries 5–8, the changed-files list, and the diffs across all 21 changed files.

The mechanical check passed all four task proofs and the full project check (423.3 s against 360 s expected; ran long, follow-up offered). It flagged:
- `tests/govkit/text-limits.test.mjs` named by Task 1 and unchanged (existing tests already assert exact byte limits and all four planning projections).
- `differs from the task` on Tasks 1, 2, and 4: all minor, expected ripples (two extra pinned `countsLine` strings, `bad-move` wording, and `HEADER` key in `follow-up.test.mjs`; merged block inner layout; a fixture fix in 4.5's new test and `open or offered` wording in 4.1).
- One `[note]` finding in evidence entry 8 (`8.1`: an assertion message in `tests/govkit/check-route.test.mjs:89` says "on the simple path" while the fixture's ratings produce the beyond ask).

## Is each task delivered as planned?
- **Task 1:** Delivered as planned. `govkit/records/follow-ups.md`, `govkit/records/governance-ledger.md`, `govkit/records/README.md`, `govkit/cards/planning.md`, and `govkit/rules/follow-ups.md` match every row of `## Kit text proof` and satisfy `kit-text` R1 (no duplication of command behaviour, Phase 1-only card wording, shared merge rule in `rules/follow-ups.md`). `govkit/bin/lib/records.mjs` adds `'raised-by'` to `OPTIONAL` and validates unique trailing `## Merged from <id>` headings on `follow-ups` records. `govkit/text-limits.txt` matches exact byte sizes (1 lowered, 7 raised for owner acceptance at completion per `kit-text` R2). Proof passed (33/33, 1.6 s).
- **Task 2:** Delivered as planned. `govkit/bin/lib/foot.mjs` exports `MERGED_HEADING`, `mergeBlocksAdded`, and `appendMergedBlock`, relaxing `footChanges` only for append-only `## Merged from <id>` blocks before `## Record`. `govkit/bin/lib/follow-up.mjs` adds `merged` to `STATUSES` and `MOVES`, implements `merge(ctx, {ids, into, owner})` with target/self/move validation and single-commit writes, hides `merged` from default `list` (shown with `--status merged`), and prints the redirect in `show`. `govkit/bin/govkit.mjs` wires `follow-up merge`. Proof passed (123/123, 102.1 s).
- **Task 3:** Delivered as planned. `govkit/bin/lib/follow-up.mjs` writes `raised-by: owner | agent` at filing, prints a duplicate-similarity warning for matching `open`/`offered` follow-ups (normalised non-stopword overlap >= 50% or substring containment, same `for` first) without refusing, exposes `raisedBy` in `followUpsOf`, and labels `[owner]` in `list` without reordering. `govkit/bin/lib/record-cmd.mjs` sets `raised-by: 'agent'` on new follow-up drafts. `govkit/bin/lib/inputs.mjs` labels `[owner]` in `start planning` open follow-ups. Proof passed (110/110, 94.2 s).
- **Task 4:** Delivered as planned. `govkit/bin/lib/record-cmd.mjs` checks `## Follow-ups read` for `open` or `offered` follow-ups on every Phase 1 path. `govkit/bin/lib/action.mjs` auto-fills `none open` only when neither open nor offered follow-ups are due and passes `followUps: {offered, proposals}` in `intentSpec`. `govkit/bin/lib/plan.mjs` renders `### Follow-ups` via `followUpsShown` in `intentParts`, covering both simple and beyond Phase 1 asks. Proof passed (133/133, 110.4 s).

## Did anything unplanned change?
No. Every changed file is named by its task (`Changed, and no step or Read line names it: none`), and all diffs stay within their planned tasks.

## Was every action taken covered by an approval?
none taken — all four evidence entries (5–8) report `none` under "Actions that needed a yes", matching all four tasks' `Actions: none` and the plan's `Actions that need a yes: none`.

## Were the planned tests and documents made?
- **Tests:** All planned tests (`records.test.mjs`, `text-limits.test.mjs`, `foot.test.mjs`, `follow-up.test.mjs`, `convenience.test.mjs`, `action-intent.test.mjs`, `check-route.test.mjs`, `record.test.mjs`) were written or verified and passed in the mechanical check. New and changed tests follow the testing standard (small, in-process, deterministic, no real-clock sleeps, clean up temporary repos).
- **Documents:** `govkit/records/README.md` was updated for agents and kit maintainers to document `merged` status and append-only merge detail in the follow-up immutability exception; it makes its planned point and is true of what was built.

## Is each scenario shown by evidence?
All six scenarios of `Every opportunity to improve is offered as a follow-up (R5)` are shown by evidence:
- **Something is noticed:** shown by `tests/govkit/follow-up.test.mjs` (duplicate warning naming similar open/offered follow-ups while still filing).
- **The agent is asked:** preserved and shown by `tests/govkit/follow-up.test.mjs` and `tests/govkit/record.test.mjs` in the passing project check.
- **The owner decides:** shown by `tests/govkit/follow-up.test.mjs` and `tests/govkit/action-intent.test.mjs` (permanent `raised-by: owner | agent` surviving status transitions and `[owner]` label in `list` and `start planning`).
- **New work is planned:** shown by `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, and `tests/govkit/record.test.mjs`.
  To check: run `bin/govkit route planning <name> "intent approved" --check` on a Phase 1 draft (including a simple-path draft) with an offered or open follow-up for its capability, and see `### Follow-ups` listing the offered follow-ups and keep/merge/drop proposals in the same Phase 1 ask.
- **A follow-up is taken up:** preserved and shown by `tests/govkit/action-corrections.test.mjs` and `tests/govkit/follow-up.test.mjs` in the passing project check.
- **A follow-up is merged into another:** shown by `tests/govkit/foot.test.mjs`, `tests/govkit/follow-up.test.mjs`, and `tests/govkit/convenience.test.mjs`.
  To check: run `bin/govkit follow-up merge <dup-id> --into <kept-id> --owner "<words>"`, then `bin/govkit follow-up show <dup-id>` and `bin/govkit follow-up show <kept-id>`, and see `<dup-id>` marked `status: merged` with its redirect to `<kept-id>` and `<kept-id>` carrying the appended `## Merged from <dup-id>` block.

## What could be improved
none

## Findings
none

---

entry: 10
kind: completion
record: plan-ledger
plan: phase-one-follow-up-hygiene
action: completion
route: accepted
date: 2026-12-14
session: f3050983-197d-4ad5-baab-a041f4936936
authority: Accept
base: a978e5f8d
summary: accepted: Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete
outcome: accepted

## Scenarios
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · Something is noticed: confirmed by proof · accepted on the proof: `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all tests passing.
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · The agent is asked: confirmed by proof · accepted on the proof: `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all tests passing.
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · The owner decides: confirmed by proof · accepted on the proof: `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all tests passing.
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · New work is planned: confirmed by owner · observed: not observed: Accept
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · A follow-up is taken up: confirmed by proof · accepted on the proof: `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all tests passing.
- phase-one-follow-up-hygiene · Every opportunity to improve is offered as a follow-up · A follow-up is merged into another: confirmed by owner · observed: not observed: Accept

## Waived
none

## Follow-ups raised
- reassess-heartbeat-check-timing-and-expe-20261213 · for sessions · open
- wait-for-mechanical-delivery-check-to-fi-20261214 · for review · open

## Not accepted
none

## Integrated
- Merged: a978e5f8d (change/phase-one-follow-up-hygiene) into main
- planning: changed R5 · Every opportunity to improve is offered as a follow-up
- Items delivered: phase-one-follow-up-hygiene
- Kit text limit: raised card planning intent from 6851 to 6979 bytes, on the owner's words: "Accept"
- Kit text limit: raised card worker research from 4266 to 4329 bytes, on the owner's words: "Accept"
- Kit text limit: raised card worker review from 12598 to 12661 bytes, on the owner's words: "Accept"
- Kit text limit: raised file cards/planning.md from 12545 to 12673 bytes, on the owner's words: "Accept"
- Kit text limit: raised file records/README.md from 3209 to 3272 bytes, on the owner's words: "Accept"
- Kit text limit: raised file records/follow-ups.md from 1569 to 1631 bytes, on the owner's words: "Accept"
- Kit text limit: raised file rules/follow-ups.md from 1032 to 1095 bytes, on the owner's words: "Accept"
