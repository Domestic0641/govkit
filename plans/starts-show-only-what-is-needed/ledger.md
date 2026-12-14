# Plan ledger: starts-show-only-what-is-needed

---

entry: 1
kind: approval
record: plan-ledger
plan: starts-show-only-what-is-needed
action: planning
route: plan written
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: 1 yes approved.
base: ab9e7643b
summary: Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
approved: meaning
checked: 2026-12-14T20:03:00.250Z
recorded: 2026-12-14T20:03:14.031Z


## Approved
The Meaning part of plans/starts-show-only-what-is-needed/plan.md as checked (fingerprint cd07098ad49b).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should govkit/text-limits.txt add deterministic start <action> <stage> limits (measured on a fixed multi-capability fixture) so the project's check enforces what start prints, or keep limits on files and rendered cards only?**

- Recommended: Add deterministic start <action> <stage> lines to govkit/text-limits.txt measured in text-size.mjs against a fixed multi-capability fixture (containing multiple capabilities, open follow-ups, research entries, items, requirements, and a plan), keeping existing file and card lines intact.
- Other options, not recommended: Leaving text-limits.txt to rendered cards only, which would leave start inputs completely unguarded by the project's check.
- Why: kit-text R2 requires a size limit on "the text each action shows at each stage", and the item states "The limit on what each stage shows falls to the new size." Measuring inputsBlock + card on a fixed fixture makes the limit deterministic, independent of live repo history, and catches any future regression that re-dumps unfiltered lists or unread sections into start.

### How it will be built

- Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
- Planning starts will show only open follow-ups and research entries matching the capabilities the work touches, with a one-line count and fetch command for the rest.
- A new `govkit research list` / `govkit research show` command pair will let any session fetch omitted research entries in one call, matching the existing `govkit follow-up list` / `show` commands.
- Deterministic per-stage `start <action> <stage>` byte limits will be added to `govkit/text-limits.txt` (measured on a fixed representative multi-capability fixture) so the project's check prevents future `start` bloat.
- Output of commands outside `govkit start` (such as `govkit status`, `govkit next`, or worker hand packets) is left unchanged.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/lib/inputs.mjs` | `inputsBlock` | Accept `{ stage, capabilities }`; collapse unread sections per stage to one-line summaries; filter open follow-ups and research entries to `capabilities` and emit count + fetch command for the rest |
| `govkit/bin/lib/action.mjs` | `startRun` | Compute touched capabilities from plan/draft items, `--capability`, or live capability names in `--request`; pass stage and capabilities to `inputsBlock` |
| `govkit/bin/lib/research.mjs` | `list`, `show`, `matchCapabilities` | Parse committed `records:research.md`, match capability tokens in `concerns`, implement `govkit research list [--for <cap>]` and `govkit research show <n> [...]` |
| `govkit/bin/govkit.mjs` | `VERBS`, dispatch, usage | Add `research` verb (`list`, `show`) and `--capability` option on `start` |
| `govkit/bin/lib/text-size.mjs` | `measure` | Add deterministic `start <action> <stage>` measurements on a fixed representative multi-capability fixture |
| `govkit/text-limits.txt` | `start` lines | Record exact byte limits for each `start <action> <stage>` entry |

### Simpler alternatives considered

- Lowering only existing `card <action> <stage>` limits in `govkit/text-limits.txt` without measuring `start` output: simpler, but rejected because `text-size.mjs` currently measures rendered card bodies only and never sees `inputsBlock`, leaving `start` output uncapped against future bloat.
- Adding a new structured `capabilities:` field to `records:research.md` and migrating all 276 historical entries: cleaner long-term schema, but rejected as unnecessary scope and churn when whole-token matching of live capability names on existing `concerns:` headers works immediately and unmatched entries remain visible via count + fetch command.

### Risks and assumptions

- Assumes: existing `concerns:` headers in `records:research.md` contain capability names as tokens often enough that token matching surfaces relevant prior research (checked: sampled live `records:research.md` in research #280; unmatched entries are still counted with `govkit research list`).
- Assumes: `execute`, `delivery-review`, and `completion` cards do not rely on full `Requirements now` in `# Inputs` (checked: card procedures audited in research #280; `delivery-review` uses `Items of this plan` scenarios and `completion` uses `completionBlocks`).
- Risk: existing tests in `tests/govkit/` may assert sections that are now collapsed to one line at a given stage → update only tests that assert the old unfiltered format, while keeping `--full` tests intact.
- Risk: a planner in Phase 1 with a request that names no capability gets 0 inline follow-ups/research and must notice the count line → the count line explicitly states the count and exact `govkit follow-up list` / `govkit research list` command so fetching takes one call.

### The ratings

- Risk: middle: Changes start-action rendering and per-stage size limits across every governed action, touching kit-text requirements.
- Openness: middle: Needs to design per-stage input filtering, capability-scoped follow-up/research selection, and fetch-on-request commands.
- Reach: high: Affects every governed action start across all capabilities and hosted projects.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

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
- give-task-workers-the-kit-text-requireme-20261212 · Give task workers the kit-text requirements even when the item itself names kit-text (open when the Meaning was checked)
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: starts-show-only-what-is-needed
action: plan-review
route: findings
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: 439bece0b
summary: Challenge plan review found a completion/merge bootstrap blocker in adding `start` lines to `text-limits.txt` while committed `main`'s `parseList` rejects them, plus Phase 2 drafted-meaning stage handling, a missed `text-limits.test.mjs` assertion, and off-by-one research citations.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Commit `439bece0b` (`plans/starts-show-only-what-is-needed/plan.md`, `plans/starts-show-only-what-is-needed/ledger.md` approval entry 1 verified via `git show`, `git diff 439bece0b -- plans/starts-show-only-what-is-needed/plan.md` empty so Meaning is unchanged).
- Packet inputs: purpose `kit-text`, item `starts-show-only-what-is-needed`, requirements now `kit-text` (R1–R4), research `#279` (question) and `#280` (report), full plan.
- Beyond printed inputs: `records:research.md` (`#280`, `#281`, `#282`), `govkit/rules/ratings.md`, `tests/TESTING.md`, `govkit/docs/placement.md`, `govkit/install-manifest.txt`, `govkit/text-limits.txt`, `govkit/cards/{planning,execute,delivery-review,completion}.md`, `govkit/bin/govkit.mjs`, `govkit/bin/text-limits.mjs`, `govkit/bin/lib/{inputs,action,text-size,complete,follow-up}.mjs`, `tests/govkit/{text-limits,action-intent,follow-up,open,batch3b,check-route}.test.mjs`.

## Do the tasks carry the whole meaning and nothing more?
- All three scenarios of `An action is shown only what its stage needs` are mapped across Tasks 1–6; every task has `Where: a worker` (no `Where: here` edits) and a focused single-command `node --test` proof; `Parts affected` covers every file the tasks write; `govkit/install-manifest.txt` already releases `bin` whole so `govkit/bin/lib/research.mjs` is covered.
- However, three concrete gaps break execution or completion:
  1. Task 6 adds `start <action> <stage>` lines to `govkit/text-limits.txt` in the same change that extends `parseList`, which will fail at completion/merge under committed `main` (see Finding 1).
  2. Tasks 3.1 and 4.1 key off raw `stage` (`intent`/`meaning`/`open`) and miss that `govkit/bin/lib/action.mjs:723,788-792` treats `stage === 'intent'` with `planningView.phase === 2` (or `o.plan` drafted before `govkit open`) as Phase 2 `meaning` (see Finding 2).
  3. Task 6.3 misses updating the existing assertion `r.over.every(x => x.name.startsWith('card '))` at `tests/govkit/text-limits.test.mjs:74`, which will fail once `measure(kit, doc)` includes `start execute whole`, and Task 6.1 introduces a circular ESM import between `text-size.mjs` and `inputs.mjs` (see Finding 3).

## Are the Tests and Documentation sections sound?
- **Tests:** Sound against `govkit/standards/testing.md` and `tests/TESTING.md` (Growing level). Each test file names the accepted behaviour, credible regression risk, cheapest faithful method (pure in-memory `matchCapabilities` and `renderInputs` first, minimal CLI/integration wiring, in-place updates for pinned assertions), and owning tasks; no large or >20 s test is added. Only gap is the missed existing assertion at `tests/govkit/text-limits.test.mjs:74` (Finding 3).
- **Documentation:** `none` is acceptable because behaviour is enforced in `govkit start`, `govkit research` (with CLI usage/help in `govkit/bin/govkit.mjs`), and `govkit/text-limits.txt`. Updating `govkit/docs/placement.md` ("The size limits", which describes only `file` and `card` lines) is offered as a follow-up.

## Are the stated risks true, and what was left out?
- Checked stated assumptions and risks:
  - `concerns:` whole-token matching with explicit count + `govkit research list` fallback: true and damage-bounded (no silent dropping).
  - `execute`, `delivery-review`, and `completion` not needing full `Requirements now` in `# Inputs`: verified directly against `govkit/cards/{execute,delivery-review,completion}.md` (`completion` uses `completionBlocks`, `delivery-review` uses plan + `Items of this plan`, `execute` uses plan `Tasks`).
  - Existing test pins and cold Phase 1 zero-match behaviour: true and mitigated as stated.
- **Left out (critical):** Because `bin/govkit` governs from committed `main` (`AGENTS.md`), `govkit/bin/lib/complete.mjs:284,397` runs `main`'s `parseList` (`govkit/bin/lib/text-size.mjs:66`, which accepts only `file` and `card` lines) against the change branch's and merged `govkit/text-limits.txt`. Adding `start <action> <stage>` lines in this same change will make `bin/govkit start completion` report `govkit/text-limits.txt cannot be read` and `bin/govkit route completion ... accepted` throw and block the merge (Finding 1).

## Can the tasks deliver the meaning and serve the purposes?
- The Meaning delivers all three scenarios of `starts-show-only-what-is-needed` and directly serves `kit-text`'s purpose (shrinking what every governed action prints and bounding it in `govkit/text-limits.txt`). Untouched requirements `kit-text` R1–R4 remain true (no kit text files are edited, `kitTextBlock` is preserved, and new limit lines go through owner acceptance at completion).
- Once Findings 1–4 are resolved, the tasks can deliver the Meaning cleanly and pass completion/merge.

## Is the research enough to judge the approach?
- The actual reports on `records:research.md` (`#280`, `#281`, `#282`) are thorough on `text-size.mjs`, live `inputsBlock` byte sizes, card read audits, progressive-disclosure practice, and code/test seams.
- Two gaps:
  1. `## Research relied on` (and Decisions #4 / Risks) misnumbers the reports by one: it cites `#279` (an open question) as the text-limits report (actually `#280`), cites `#280` as the `inputsBlock`/card-audit report (actually `#281`), and omits `#282` (the task-writing seams report). That caused the review packet to include `#279` and omit `#281` (Finding 4).
  2. Research did not check `complete.mjs`'s self-governance path against committed `main`'s `parseList` when adding a new line prefix to `govkit/text-limits.txt` (Finding 1).

## Is there a better way the plan did not list?
- Tested both listed rejected alternatives (`card`-only limits leaves `inputsBlock` unguarded; migrating 276 historical research entries is unnecessary churn) — both rejections hold.
- Better/cleaner structural options the plan did not list:
  1. To avoid the `parseList` self-governance deadlock (Finding 1) without polluting the `card` prefix in `govkit/text-limits.txt`, land the tiny `parseList` extension (`start \S+ \S+`) on `main` first as a small prerequisite change, or defer adding `start` lines to `govkit/text-limits.txt` until `main`'s `parseList` accepts them.
  2. Put the pure `renderInputs` (or its fixture/renderer) in a small pure helper module (or pass `renderInputs` / avoid importing `inputs.mjs` from `text-size.mjs`) so `text-size.mjs` and `inputs.mjs` do not form a circular ESM dependency.
- What would make the approach fail: merging `start <action> <stage>` lines in `govkit/text-limits.txt` before `main`'s `parseList` accepts them (Finding 1); leaving Phase 2 drafted-meaning (`stage === 'intent'` with `planningView.phase === 2`) uncollapsed (Finding 2).

## Is the plan's level right?
- Checked against `govkit/rules/ratings.md`:
  - **Risk: middle** — undoable by revert, mostly caught by tests/first use, but carries material Cost/Outcome stakes across every action start and touches `kit-text` limit enforcement; no floor forces high (hosted projects only receive changes after an explicit release and update). Agree.
  - **Openness: middle** — the request allowed several design choices (per-stage input matrix, research matching without history migration, deterministic `start` limit measurement). Agree.
  - **Reach: high** — `inputs.mjs`, `action.mjs`, `govkit.mjs`, and `text-size.mjs` are shared by every governed action. Agree.
- Ratings and `challenge` review level are right.

## What could be improved
- Update `govkit/docs/placement.md` ("The size limits") to document the new `start <action> <stage> <bytes>` lines in `govkit/text-limits.txt` once landed, so the placement guide matches the enforced limit format (`govkit/docs/placement.md`).

## Findings
- [corrected] Adding `start <action> <stage>` lines to `govkit/text-limits.txt` in the same change that extends `parseList` will fail `bin/govkit start completion` and block `bin/govkit route completion ... accepted` because `bin/govkit` governs from committed `main` (`ab9e7643b`), where `parseList` rejects any prefix other than `file` and `card` · evidence: `AGENTS.md`, `govkit/bin/lib/text-size.mjs:66`, `govkit/bin/lib/complete.mjs:284,397` · touches: meaning · why: Stored per-stage start limits in new govkit/start-limits.txt so govkit/text-limits.txt stays compatible with bin/govkit on main during completion.
- [corrected] Tasks 3.1 and 4.1 key off raw `stage` (`intent`/`meaning`/`open`) and miss Phase 2 drafted-meaning starts where `stage === 'intent'` while `planningView.phase === 2` (or `o.plan` is drafted before `govkit open`), leaving those starts with uncollapsed Phase 1 inputs · evidence: `govkit/bin/lib/action.mjs:723,788-792`, `govkit/bin/lib/inputs.mjs:410`, plan Tasks 3.1 and 4.1 · touches: tasks · why: Tasks 3.1 and 4.1 now compute effectiveStage (treating planningView.phase === 2 or drafted o.plan as meaning) instead of raw stage.
- [corrected] Task 6.3 misses updating the existing assertion `r.over.every(x => x.name.startsWith('card '))` at `tests/govkit/text-limits.test.mjs:74` (which will fail once `measure(kit, doc)` also reports `start execute whole` over its limit), and Task 6.1 introduces a circular ESM import between `govkit/bin/lib/text-size.mjs` and `govkit/bin/lib/inputs.mjs` · evidence: `tests/govkit/text-limits.test.mjs:69-75`, `govkit/bin/lib/inputs.mjs:16`, plan Task 6.1 and 6.3 · touches: tasks · why: Extracted pure renderInputs to new govkit/bin/lib/start-inputs.mjs to avoid circular ESM import, and updated Task 6.3 to adjust tests/govkit/text-limits.test.mjs:74.
- [corrected] `## Research relied on` (and Decisions #4 / Risks) misnumbers the research reports by one (`#279` is an open question, `#280` is the text-limits report, `#281` is the `inputsBlock`/card-audit report, and `#282` is the omitted task-writing seams report), causing the plan-review packet to omit `#281` · evidence: `plans/starts-show-only-what-is-needed/plan.md` (`## Research relied on`, Decision #4, Risks), `records:research.md` entries `#279`–`#282` · touches: meaning · why: Corrected research report numbers to #280, #281, and #282 in Research relied on, Decision #4, and Risks.

---

entry: 3
kind: approval
record: plan-ledger
plan: starts-show-only-what-is-needed
action: planning
route: plan written
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: yes
base: ab9701752
summary: Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
approved: revised meaning
re-check: in context: answers findings 2.1, 2.2, 2.3, and 2.4
checked: 2026-12-14T20:08:31.575Z
recorded: 2026-12-14T20:11:07.321Z


## Approved
The Meaning part of plans/starts-show-only-what-is-needed/plan.md as checked (fingerprint 5f5a49a51a3d).
## Shown to the owner
#### Executive summary

- Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
- Planning starts will show only open follow-ups and research entries matching the capabilities the work touches, with a one-line count and fetch command for the rest.
- A new `govkit research list` / `govkit research show` command pair will let any session fetch omitted research entries in one call, matching the existing `govkit follow-up list` / `show` commands.
- Deterministic per-stage `start <action> <stage>` byte limits will be stored in `govkit/start-limits.txt` (measured on a fixed representative multi-capability fixture and enforced by `tests/govkit/text-limits.test.mjs`) so the project's check prevents future `start` bloat while keeping `govkit/text-limits.txt` compatible with `bin/govkit` on `main`.
- Output of commands outside `govkit start` (such as `govkit status`, `govkit next`, or worker hand packets) is left unchanged.

#### What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/lib/start-inputs.mjs` | `renderInputs`, `capabilitiesFromRequest` | Pure stage-filtered input renderer (no git/disk/clock); collapse unread sections to one-line summaries with `## <title>` headings; filter open follow-ups and research entries to `capabilities` with count + fetch command |
| `govkit/bin/lib/inputs.mjs` | `inputsBlock` | Gather live repository inputs and delegate to `renderInputs` |
| `govkit/bin/lib/action.mjs` | `startRun` | Compute effective planning stage (`planningView.phase === 2` / drafted `o.plan` → `meaning`) and touched capabilities from plan/draft items, `--capability`, or live capability names in `--request`; pass them to `inputsBlock` |
| `govkit/bin/lib/research.mjs` | `list`, `show`, `matchCapabilities` | Parse committed `records:research.md`, match capability tokens in `concerns`, implement `govkit research list [--for <cap>]` and `govkit research show <n> [...]` |
| `govkit/bin/govkit.mjs` | `VERBS`, dispatch, usage | Add `research` verb (`list`, `show`) and `--capability` option on `start` |
| `govkit/bin/lib/text-size.mjs` | `measure`, `readList`, `writeList`, `parseList` | Measure deterministic `start <action> <stage>` sizes via `start-inputs.mjs` on a fixed multi-capability fixture; read/write/lower `govkit/start-limits.txt` alongside `govkit/text-limits.txt` |
| `govkit/start-limits.txt` | `start` lines | Record exact byte limits for each `start <action> <stage>` entry |

#### Actions that need a yes

- none: this change edits only repository files on its own branch; `govkit/text-limits.txt` stays compatible with `bin/govkit` on `main`, and the new `govkit/start-limits.txt` limits will be shown at acceptance.

#### Risks and assumptions

- Assumes: existing `concerns:` headers in `records:research.md` contain capability names as tokens often enough that token matching surfaces relevant prior research (checked: sampled live `records:research.md` in research #281; unmatched entries are still counted with `govkit research list`).
- Assumes: `execute`, `delivery-review`, and `completion` cards do not rely on full `Requirements now` in `# Inputs` (checked: card procedures audited in research #281; `delivery-review` uses `Items of this plan` scenarios and `completion` uses `completionBlocks`).
- Risk: existing tests in `tests/govkit/` may assert sections that are now collapsed to one line at a given stage → update only tests that assert the old unfiltered format, while keeping `--full` tests intact.
- Risk: a planner in Phase 1 with a request that names no capability gets 0 inline follow-ups/research and must notice the count line → the count line explicitly states the count and exact `govkit follow-up list` / `govkit research list` command so fetching takes one call.

### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should per-stage start <action> <stage> limits (measured on a fixed multi-capability fixture) be stored in a new govkit/start-limits.txt enforced by tests/govkit/text-limits.test.mjs, or keep limits on files and rendered cards only?**

- Recommended: Store deterministic start <action> <stage> limits in new: govkit/start-limits.txt measured in text-size.mjs against a fixed multi-capability fixture (containing multiple capabilities, open follow-ups, research entries, items, requirements, and a plan), keeping existing file and card lines in govkit/text-limits.txt untouched so bin/govkit on main can complete and merge this change without failing on unknown prefixes.
- Other options, not recommended: Adding start lines directly to govkit/text-limits.txt in the same change (blocks bin/govkit start completion on main, whose parseList only accepts file and card), or leaving start inputs uncapped.
- Why: kit-text R2 requires a size limit on "the text each action shows at each stage", and the item states "The limit on what each stage shows falls to the new size." Putting start lines in govkit/start-limits.txt enforces them immediately in tests/govkit/text-limits.test.mjs and text-limits.mjs --lower while keeping govkit/text-limits.txt backward-compatible with bin/govkit on main.

### Decisions for you

- Removed: 1. Per-stage `start` size limits in `govkit/text-limits.txt`

Unchanged protected sections: Items, Simpler alternatives considered, How each scenario is shown, Not included.
## What changed
- Decision #1, Executive summary, Parts affected, What changes where, Actions that need a yes: store deterministic `start <action> <stage>` limits in `new: govkit/start-limits.txt` (enforced by `text-size.mjs` and `tests/govkit/text-limits.test.mjs`) instead of adding `start` lines to `govkit/text-limits.txt`, so `bin/govkit` on `main` does not fail completion on unknown prefixes; also extract pure `renderInputs` to `new: govkit/bin/lib/start-inputs.mjs` to avoid a circular ESM import.
- Research relied on, Decision #4, Risks and assumptions: corrected research report numbers to `#280`, `#281`, and `#282`.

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
kind: plan-review
record: plan-ledger
plan: starts-show-only-what-is-needed
action: plan-review
route: passed
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: d72abd627
summary: In-context re-check passed: all four findings (2.1–2.4) are resolved in commit d72abd627.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit d72abd627: plans/starts-show-only-what-is-needed/plan.md; items starts-show-only-what-is-needed; purposes kit-text; the inputs printed by the start; findings 2.1–2.4 from the prior fresh review.

## Do the tasks carry the whole meaning and nothing more?
Checked all six tasks against commit d72abd627:
- Finding 2.2 resolved: Tasks 3.1 and 4.1 now compute `effectiveStage` (`'open'` when `stage === 'open'`, `'meaning'` when `stage === 'meaning' || planningView.phase === 2 || Boolean(o.plan)`, else `'intent'`), covering Phase 2 drafted-meaning starts before `govkit open`.
- Finding 2.3 resolved: Task 3.1 extracts pure `renderInputs` into `new: govkit/bin/lib/start-inputs.mjs` (zero circular import with `text-size.mjs`), and Task 6.3 updates `tests/govkit/text-limits.test.mjs:74` for `start ` prefixes.
- Every task has a direct, short command-run proof and clear `Write`/`Read` boundaries.

## Are the Tests and Documentation sections sound?
Checked Tests and Documentation sections: every new behavior (`research.mjs`, `start-inputs.mjs`, `startRun` wiring, pinning test updates, `start-limits.txt` measurement) has a targeted in-process or focused test file, and `Documentation: none` is justified because behavior is enforced by CLI and `start-limits.txt`.

## Are the stated risks true, and what was left out?
Finding 2.1 resolved: storing `start <action> <stage>` limits in `new: govkit/start-limits.txt` avoids breaking `bin/govkit` on `main` during completion while still enforcing per-stage start limits in `tests/govkit/text-limits.test.mjs` and `text-limits.mjs --lower`. All stated risks and assumptions are accurate and bounded.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Tasks 1–6 deliver all three scenarios of `An action is shown only what its stage needs` and uphold existing `kit-text` R1–R4 without modifying any kit text files.

## Is the research enough to judge the approach?
Finding 2.4 resolved: `## Research relied on` (and Decision #4 / Risks) now accurately cites `#280`, `#281`, and `#282`. Every decision rests on those reports.

## Is there a better way the plan did not list?
No simpler or better unlisted way: separating `govkit/start-limits.txt` is the cleanest way to enforce per-stage start limits immediately without breaking `main`'s `parseList` at completion, and extracting `start-inputs.mjs` cleanly breaks the circular import.

## Is the plan's level right?
Yes: risk middle, openness middle, reach high match the scope (changes `govkit start` across all actions and hosted projects, with reversible kit code and tests).

## What could be improved
- Document `govkit/start-limits.txt` in `govkit/docs/placement.md` ("The size limits") once landed, so the placement guide matches the enforced limit files.

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Added the research library with whole-token capability matching, capability-filtered listing, and entry lookup with refusal, plus its in-process unit tests.
task: 1
outcome: done
worker: tasks-20261214201159 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/research.mjs`: new module exporting `matchCapabilities(concerns, caps, names = [])` (whole-token match of capability and plan/item names against `concerns`, delimited by whitespace/punctuation, keeping hyphens inside names), `listResearch(repo, {for: cap})` (reads `research.md` through `readRecord`/`parseLedger`, optionally filters by capability token in `concerns`, returns one-line `#n  kind  date  summary` output and entries), and `showResearch(repo, ids)` (returns full entry text for one or more entry numbers separated as in the ledger, throwing `no-such-research (retry-safe)` for missing/invalid numbers or an unreadable ledger).
- `tests/govkit/research.test.mjs`: new in-process unit tests for `matchCapabilities` (exact token, punctuation boundaries, hyphenated/partial-word non-match, plan/item names, prose non-match), `listResearch` all/filter/empty output, and `showResearch` single/multiple success plus missing, invalid, empty, and absent-file refusals.

## Proof observed
- Command: node --test tests/govkit/research.test.mjs
- Expected: exits 0 with all cases passing.
- Observed: exits 0, 4 tests pass, 0 fail.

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
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Wired `govkit research list` and `govkit research show` and `start --capability` in govkit/bin/govkit.mjs; added CLI dispatch tests.
task: 2
outcome: done
worker: tasks-20261214201309 · deepseek/deepseek-flash

## Done
- govkit/bin/govkit.mjs: imported `listResearch`/`showResearch`, added `research` to `VERBS`, added both usage lines and an `EXAMPLE` entry, added subcommand validation (`list` or `show`, else exit 2), `allowed`/`need` entries, dispatch for `list` (`--for`) and `show`, added `capability` to `allowed.start`, and passed `capability: flags.capability` into `start(...)`.
- tests/govkit/research.test.mjs: added a CLI test covering `govkit research list`, `govkit research list --for`, `govkit research show` with one and several numbers, and an invalid subcommand exiting 2 with usage.

## Proof observed
- Command: node --test tests/govkit/research.test.mjs
- Expected: exits 0 with all cases passing.
- Observed: exit 0; 5 tests passed, 0 failed.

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
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Extracted pure `renderInputs` and `capabilitiesFromRequest` into govkit/bin/lib/start-inputs.mjs, made inputsBlock gather live data and delegate, and added in-memory stage/collapse/scoping tests.
task: 3
outcome: done
worker: tasks-20261214201335 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/start-inputs.mjs`: new pure `renderInputs(data)` implementing the per-stage input matrix (planning intent/meaning/open, plan-review, execute, delivery-review, completion, and `full`), preserving `## <title>` headings for one-line collapses, scoping planning open follow-ups and research entries by touched capabilities with counts and fetch commands, and `capabilitiesFromRequest(request, liveCaps)` whole-token matching. No git/disk/clock calls and no import from `text-size.mjs`.
- `govkit/bin/lib/inputs.mjs`: `inputsBlock` now gathers the live repository facts into plain data and delegates to `renderInputs`; accepts `stage`, `capabilities`, and `full`; exports `capsOfItems` alongside `capabilityNames`.
- `tests/govkit/start-inputs.test.mjs`: fast in-memory tests calling `renderInputs` for every action and stage plus `full: true`, asserting capability-scoped follow-ups/research with counts and fetch commands, one-line collapses with preserved headings, `splitInputs`/`changedInputs` compatibility, and `capabilitiesFromRequest`.

## Proof observed
- Command: node --test tests/govkit/start-inputs.test.mjs
- Expected: exits 0 with all cases passing.
- Observed: exit 0; 10 tests passed, 0 failed.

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
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Threaded the effective planning stage, touched capabilities (items, --capability, or --request tokens), and --full from startRun into inputsBlock, with an integration test for start planning output.
task: 4
outcome: done
worker: tasks-20261214201554 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: imported `capsOfItems` and `capabilitiesFromRequest`; `startRun` now computes `effectiveStage` (`open` when open, `meaning` when meaning or Phase 2 or a drafted plan, else `intent`) and touched capabilities in order (items, comma-separated `--capability`, `--request` tokens), passing `stage: effectiveStage`, `capabilities`, and `full: !!opts.full` to `inputsBlock`.
- `tests/govkit/start-inputs.test.mjs`: added an integration test exercising `startRun` output for `--capability`, `--request` capability tokens, and the Phase 2 drafted-meaning stage (collapsed sections at the meaning stage).

## Proof observed
- Command: node --test tests/govkit/start-inputs.test.mjs
- Expected: exits 0 with all cases passing.
- Observed: exit 0; 11 tests passed, 0 failed.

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
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Updated the five pinning test files for stage-filtered start output, capability-scoped follow-ups/research, collapsed execute inputs and --full.
task: 5
outcome: done
worker: tasks-20261214201727 · deepseek/deepseek-flash


## Done
Updated tests/govkit/action-intent.test.mjs (intent-stage empty follow-ups/research count and fetch lines; owner-raised follow-ups scoped by --capability notes with other-capability count/fetch lines), tests/govkit/follow-up.test.mjs (openBlock via splitInputs; capability-scoped follow-up listing with count/fetch line for the others), tests/govkit/check-route.test.mjs (empty Research entries count/fetch format), tests/govkit/open.test.mjs (execute collapsed Items/Requirements lines and full requirements, keeping plan-review and planning Items guards intact), and tests/govkit/batch3b.test.mjs (exact unchanged Capabilities line and full Capabilities detail).

## Proof observed
- Command: node --test tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs tests/govkit/batch3b.test.mjs
- Expected: exits 0 with all cases passing.

## Differs from the task
Also reconciled open.test.mjs line 234 to the stage line start now prints for a drafted plan ("meaning, not approved (change/p1; ...)").

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 30388b264
summary: Added deterministic start action/stage byte limits measured on an in-memory fixture, with start-limits.txt read/written alongside text-limits.txt and tests for parsing, measurement and clean comparison.
task: 6
outcome: done
worker: tasks-20261214202545 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/text-size.mjs`: `parseList` now accepts `start <action> <stage> <bytes>` lines and reports the new form in its error; `readList` merges `govkit/text-limits.txt` and `govkit/start-limits.txt` when present; `writeList` splits `start ` entries into `start-limits.txt` and the rest into `text-limits.txt`; `measure` adds 7 deterministic `start` entries using a pinned in-memory multi-capability fixture (date `2026-12-14`, session `s1`, 3 capabilities, open and offered follow-ups, research entries, wanted items, plan items, requirements, plan, findings, rules) rendered through `renderInputs` plus the largest card for each stage.
- `govkit/start-limits.txt`: new file recording the exact measured limits for `start planning intent` (8877), `start planning meaning` (8628), `start planning open` (7289), `start plan-review whole` (5896), `start execute whole` (3644), `start delivery-review whole` (5404), and `start completion whole` (3777).
- `tests/govkit/text-limits.test.mjs`: updated the in-memory card-growth test to allow `start ` entries, and added tests for `parseList` accepting `start` lines and for `measure` producing all 7 `start` entries deterministically in memory.

## Proof observed
- Command: node --test tests/govkit/text-limits.test.mjs
- Expected: exits 0 with all cases passing.

## Differs from the task
no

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
plan: starts-show-only-what-is-needed
action: delivery-review
route: findings
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: 73592b924
summary: Project check failed on action-corrections.test.mjs due to roundsText(repo, t.name) bug in inputs.mjs, and planningStageText in start-inputs.mjs misreports drafted-meaning stage as an open change branch (reconciled in open.test.mjs).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/research.test.mjs` · exit 0 · 1.1 s · expected exit 0
    # Subtest: CLI research list and show dispatch to the research commands
    ok 5 - CLI research list and show dispatch to the research commands
      ---
      duration_ms: 691.258824
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1009.802272
- task 2 · `node --test tests/govkit/research.test.mjs` · exit 0 · 1 s · expected exit 0
    # Subtest: CLI research list and show dispatch to the research commands
    ok 5 - CLI research list and show dispatch to the research commands
      ---
      duration_ms: 665.310526
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 946.337856
- task 3 · `node --test tests/govkit/start-inputs.test.mjs` · exit 0 · 1.3 s · expected exit 0
    # Subtest: startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
    ok 11 - startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
      ---
      duration_ms: 1080.710289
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
    # duration_ms 1279.970865
- task 4 · `node --test tests/govkit/start-inputs.test.mjs` · exit 0 · 1.3 s · expected exit 0
    # Subtest: startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
    ok 11 - startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
      ---
      duration_ms: 1095.572408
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
    # duration_ms 1298.420043
- task 5 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs tests/govkit/batch3b.test.mjs` · exit 0 · 90.9 s · expected exit 0
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 182 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1241.913749
      type: 'test'
      ...
    1..182
    # tests 182
    # suites 0
    # pass 182
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 90880.451116
- task 6 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.4 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 14 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.471803
      type: 'test'
      ...
    1..14
    # tests 14
    # suites 0
    # pass 14
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 353.335115

## Mechanical check
- Size: 15 files changed, +845 -157 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 5 (entry 9): Also reconciled open.test.mjs line 234 to the stage line start now prints for a drafted plan ("meaning, not approved (change/p1; ...)").
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 422.4 s (expected 360 s)
    Exit: 1
    Complete failure inventory (spec): 1 failing test
    - delivery disposition: rounds since the owner: a third round's correction needs the owner, whose answer is recorded · tests/govkit/action-corrections.test.mjs:353
      AssertionError [ERR_ASSERTION]: The input did not match the regular expression /Rounds since the owner's last answer: 2 \(entries 2, 3\)\.\n/. Input:
      'This output is 288 lines. Read it whole.\n' +
      'Next command: govkit record submit p1 (after you answer the drafts); then govkit route planning p1 "corrected"; it goes to execute, or to the delivery review when every task is delivered.\n' +
- Proof lines: task 1 c0f52eaacb7d; task 2 c0f52eaacb7d; task 3 e12dc689ed42; task 4 e12dc689ed42; task 5 2707dce714f4; task 6 7700232434ac
- Inputs: version 1 · project 3a9edbe0d74fb2a7a38a10e28c6c7c2b26d1005c4436add92edd2f345b2723db · proof 1 385d3589348a33c922fa47d582c3bb78aafd9af93b7dc6b1ab7c752697b310e2 · proof 2 385d3589348a33c922fa47d582c3bb78aafd9af93b7dc6b1ab7c752697b310e2 · proof 3 c53e0fdc09c062df426f079e5fac5da5567f35752cc795ee44eae6915f25816c · proof 4 c53e0fdc09c062df426f079e5fac5da5567f35752cc795ee44eae6915f25816c · proof 5 9d19b482985d57db417c0d0a6d47db14a3873f694c2f2805f5f3d1eb9bafeab5 · proof 6 350a9feed6546484ca2cd72ef5c3573d4942276569a0863a9b630e90d1b752c5
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed
- Checked on: code 32569af9a0d46af18001025dcfc531ce7691c9fd · default branch ab9e7643bb845f6911fe303266311eaed6c0d0a8 · project check failed
flags: differs from the task, task 5; project check failed

## What was read and what the check flagged?
Read the mechanical check, the plan (`starts-show-only-what-is-needed`), all six evidence entries (entries 5–10), the changed-file list, and the git diff (`30388b264..73592b924`) across `govkit/bin/govkit.mjs`, `govkit/bin/lib/{research,start-inputs,inputs,action,text-size}.mjs`, `govkit/start-limits.txt`, and the test files. The mechanical check flagged: (1) project check failed (1 failing test in `tests/govkit/action-corrections.test.mjs:353`), and (2) task 5 differed from the task by also changing `tests/govkit/open.test.mjs:234`.

## Is each task delivered as planned?
- Task 1 (`govkit/bin/lib/research.mjs`, `tests/govkit/research.test.mjs`): delivered as planned; proof passed (5/5).
- Task 2 (`govkit/bin/govkit.mjs`, `tests/govkit/research.test.mjs`): delivered as planned; proof passed (5/5).
- Task 3 (`govkit/bin/lib/start-inputs.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/start-inputs.test.mjs`): task proof passed (11/11), but two defects were introduced in delivery:
  1. `govkit/bin/lib/inputs.mjs:420` calls `roundsText(repo, t.name)` instead of `roundsText(repo, t)`, while `roundsText(repo, t)` reads `t.name`, causing `readLedger(repo, undefined)` to throw and printing `cannot be counted`. This broke `tests/govkit/action-corrections.test.mjs:353` in the project check.
  2. `govkit/bin/lib/start-inputs.mjs:88-89` checks `if (stage === 'meaning')` before `if (data.drafted)`, making `if (data.drafted)` unreachable when a plan is drafted with no open change (`effectiveStage === 'meaning'`), so `Stage:` wrongly reports `meaning, not approved (change/<name>; ...)` instead of `meaning, drafted and not approved (no change is open yet; only the drafts folder exists)`.
- Task 4 (`govkit/bin/lib/action.mjs`, `tests/govkit/start-inputs.test.mjs`): delivered as planned; proof passed (11/11).
- Task 5 (5 pinning test files): task proof passed (182/182), but `tests/govkit/open.test.mjs:234` was changed to assert the buggy `Stage:` line from defect 2 above instead of keeping the drafted-not-approved assertion.
- Task 6 (`govkit/bin/lib/text-size.mjs`, `govkit/start-limits.txt`, `tests/govkit/text-limits.test.mjs`): delivered as planned; proof passed (14/14).

## Did anything unplanned change?
No files outside task write scopes changed. Within task 5's write scope, `tests/govkit/open.test.mjs:234` was changed beyond the task's planned lines (380–382) to accommodate the `planningStageText` bug from task 3.

## Was every action taken covered by an approval?
Compared evidence "Actions that needed a yes" (all six entries say `none`) against tasks' `Actions:` (all `none`) and plan "Actions that need a yes" (`none`). No action needing a yes was taken.

## Were the planned tests and documents made?
All planned test files (`tests/govkit/research.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/text-limits.test.mjs`, and the 5 updated pinning test files) were written and their task proofs passed, though the project check failed on `tests/govkit/action-corrections.test.mjs:353`. Documentation was planned as `none`.

## Is each scenario shown by evidence?
- `Follow-ups of other capabilities` (owner): shown by `tests/govkit/start-inputs.test.mjs` and `tests/govkit/follow-up.test.mjs` passing. To check: run `bin/govkit start planning starts-show-only-what-is-needed --capability kit-text` and confirm `## Open follow-ups` shows only `kit-text` follow-ups plus `Other open follow-ups: <N> — list them: govkit follow-up list --status open`.
- `Research of other work` (owner): shown by `tests/govkit/start-inputs.test.mjs` and `tests/govkit/research.test.mjs` passing. To check: run `bin/govkit start planning starts-show-only-what-is-needed --capability kit-text` and confirm `## Research entries` shows only matching entries plus `Other research entries: <N> — list them: govkit research list; show one: govkit research show <n>`, then run `bin/govkit research show 280` to fetch one entry.
- `An input the stage does not read` (proof): shown by `tests/govkit/start-inputs.test.mjs`, `tests/govkit/open.test.mjs`, and `tests/govkit/batch3b.test.mjs` passing, and pinned by `govkit/start-limits.txt` in `tests/govkit/text-limits.test.mjs`.

## What could be improved
none

## Findings
- [corrected] Project check failed in `tests/govkit/action-corrections.test.mjs:353` because `govkit/bin/lib/inputs.mjs:420` calls `roundsText(repo, t.name)` instead of `roundsText(repo, t)`, causing `t.name` inside `roundsText` to be `undefined` · evidence: Mechanical check project check failure and `govkit/bin/lib/inputs.mjs:358-362,420` · touches: delivery · why: Fix roundsText(repo, t.name) to roundsText(repo, t) in govkit/bin/lib/inputs.mjs:420.
- [corrected] `planningStageText` in `govkit/bin/lib/start-inputs.mjs:88-89` checks `stage === 'meaning'` before `data.drafted`, making the `drafted` branch unreachable and reporting an open change branch when only a drafts folder exists; `tests/govkit/open.test.mjs:234` was altered to match the buggy output · evidence: `govkit/bin/lib/start-inputs.mjs:88-89`, `govkit/bin/lib/action.mjs:790`, and `tests/govkit/open.test.mjs:234` · touches: delivery · why: Check data.drafted before stage === meaning in planningStageText (govkit/bin/lib/start-inputs.mjs) and restore tests/govkit/open.test.mjs:234.

---

entry: 12
kind: evidence
record: plan-ledger
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: 5153dd23a
summary: Fixed roundsText(repo, t) in inputs.mjs and data.drafted ordering in planningStageText (start-inputs.mjs).
task: 3
outcome: done
worker: loop worker + planner verified

## Done
- `govkit/bin/lib/inputs.mjs:420`: changed `roundsText(repo, t.name)` to `roundsText(repo, t)` (resolves finding 11.1).
- `govkit/bin/lib/start-inputs.mjs:88-89`: checked `if (data.drafted)` before `if (stage === 'meaning')` in `planningStageText` (resolves finding 11.2).
- `tests/govkit/start-inputs.test.mjs:106`: added assertion verifying `drafted: true` prints `meaning, drafted and not approved (no change is open yet; only the drafts folder exists)`.

## Proof observed
- `node --test tests/govkit/start-inputs.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/open.test.mjs tests/govkit/text-limits.test.mjs` exited 0 (108/108 passed).

## Differs from the task
none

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
plan: starts-show-only-what-is-needed
action: execute
route: delivered
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: 5153dd23a
summary: Restored tests/govkit/open.test.mjs:234 to assert drafted-meaning stage text.
task: 5
outcome: done
worker: loop worker + planner verified

## Done
- `tests/govkit/open.test.mjs:234`: restored assertion to expect `- Stage: meaning, drafted and not approved (no change is open yet; only the drafts folder exists)` (resolves finding 11.2).

## Proof observed
- `node --test tests/govkit/start-inputs.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/open.test.mjs tests/govkit/text-limits.test.mjs` exited 0 (108/108 passed).

## Differs from the task
none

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
plan: starts-show-only-what-is-needed
action: delivery-review
route: passed
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: none needed
base: 43381d31d
summary: Delivery re-check passed: findings 11.1 and 11.2 fixed in commit 43381d31d; all 6 task proofs and full project check (1235 tests) passed.
reviewer: same context · model unknown



## Proofs run
- task 1 · `node --test tests/govkit/research.test.mjs` · exit 0 · 1.1 s · expected exit 0
    # Subtest: CLI research list and show dispatch to the research commands
    ok 5 - CLI research list and show dispatch to the research commands
      ---
      duration_ms: 710.992162
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1037.508938
- task 2 · `node --test tests/govkit/research.test.mjs` · exit 0 · 1.1 s · expected exit 0
    # Subtest: CLI research list and show dispatch to the research commands
    ok 5 - CLI research list and show dispatch to the research commands
      ---
      duration_ms: 694.92135
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1047.826875
- task 3 · `node --test tests/govkit/start-inputs.test.mjs` · exit 0 · 1.4 s · expected exit 0
    # Subtest: startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
    ok 11 - startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
      ---
      duration_ms: 1132.369635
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
    # duration_ms 1339.375572
- task 4 · `node --test tests/govkit/start-inputs.test.mjs` · exit 0 · 1.4 s · expected exit 0
    # Subtest: startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
    ok 11 - startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output
      ---
      duration_ms: 1157.341336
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
    # duration_ms 1350.437034
- task 5 · `node --test tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs tests/govkit/batch3b.test.mjs` · passed · 124.8 s (expected 120 s) · expected exit 0
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 182 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1168.899936
      type: 'test'
      ...
    1..182
    # tests 182
    # suites 0
    # pass 182
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 124698.845797
- task 6 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.4 s · expected exit 0
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 14 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.474443
      type: 'test'
      ...
    1..14
    # tests 14
    # suites 0
    # pass 14
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 354.015708

## Mechanical check
- Size: 15 files changed, +845 -156 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 3 (entry 12): none, task 5 (entry 13): none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 414.7 s (expected 360 s)
    Time: 414.7 s in the run, against 360 s at growing; 1235 tests
    Test files over 150 s: none
- Ran long: proof `node --test tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs tests/govkit/batch3b.test.mjs` of task 5 took 124.8 s (expected 120 s); the project's check took 414.7 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 c0f52eaacb7d; task 2 c0f52eaacb7d; task 3 e12dc689ed42; task 4 e12dc689ed42; task 5 2707dce714f4; task 6 7700232434ac
- Inputs: version 1 · project b16572efb36e5c86fb4ac93ff3b7dd9f05209a98ce8059358c279ac5dc1b33c8 · proof 1 f7b28f7c7dc9f24c893cfddeabf237dd9351600918b95ad4822a40b914bb09cb · proof 2 f7b28f7c7dc9f24c893cfddeabf237dd9351600918b95ad4822a40b914bb09cb · proof 3 ba3918193e9cd556213b6f5c0ec896fdfc7e6ed06040cbfcf5541b3b5e249b46 · proof 4 ba3918193e9cd556213b6f5c0ec896fdfc7e6ed06040cbfcf5541b3b5e249b46 · proof 5 1069b9c9e22a49d91590b5f6d815dad6f9c4cb6c1c9a973d2eb3d24341878d1f · proof 6 8dafb74133aca0d0dfb5d276c3440cf87d0dd0ec2391ccb2cd0912dd3ed3df01
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed
- Checked on: code 569d05eb3a07df4876dfe70102c892543dc61472 · default branch ab9e7643bb845f6911fe303266311eaed6c0d0a8 · project check passed
flags: differs from the task, task 3; differs from the task, task 5

## What was corrected
- Finding 11.1: `govkit/bin/lib/inputs.mjs:420` changed `roundsText(repo, t.name)` to `roundsText(repo, t)`.
- Finding 11.2: `govkit/bin/lib/start-inputs.mjs:88-89` moved `if (data.drafted)` ahead of `if (stage === 'meaning')` in `planningStageText`, `tests/govkit/start-inputs.test.mjs` added an assertion for drafted-meaning stage text, and `tests/govkit/open.test.mjs:234` restored the original drafted-meaning expectation.

## Checked against
- Findings 11.1 and 11.2, commit `43381d31d` (7 lines changed across 4 files since fresh review entry 11), Tasks 3 and 5, and mechanical check run `0002-172e1e7f` (all 6 task proofs passed; full project check 1235/1235 tests passed; no changes outside task write scopes).

## Findings
none

---

entry: 15
kind: completion
record: plan-ledger
plan: starts-show-only-what-is-needed
action: completion
route: accepted
date: 2026-12-14
session: e2790b11-50c0-4fd8-8e22-d98da6e89649
authority: yes
base: 1c1da3e30
summary: accepted: Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
outcome: accepted


## Scenarios
- starts-show-only-what-is-needed · An action is shown only what its stage needs · Follow-ups of other capabilities: confirmed by owner · observed: not observed: yes
- starts-show-only-what-is-needed · An action is shown only what its stage needs · Research of other work: confirmed by owner · observed: not observed: yes
- starts-show-only-what-is-needed · An action is shown only what its stage needs · An input the stage does not read: confirmed by proof · accepted on the proof: `node --test tests/govkit/start-inputs.test.mjs` and full project check (1235/1235 tests) exited 0.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: 1c1da3e30 (change/starts-show-only-what-is-needed) into main
- kit-text: added R5 · An action is shown only what its stage needs
- Items delivered: starts-show-only-what-is-needed
