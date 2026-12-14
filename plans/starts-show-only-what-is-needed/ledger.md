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
