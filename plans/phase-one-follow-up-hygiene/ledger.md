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
