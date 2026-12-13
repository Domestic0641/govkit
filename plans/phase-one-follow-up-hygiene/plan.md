# Plan: phase-one-follow-up-hygiene

Items: phase-one-follow-up-hygiene
Risk: middle: All code, record-format, and kit-text changes are reversible in git and covered by focused tests; no live or external side effects. · raised: Relaxes footChanges in govkit/bin/lib/foot.mjs to allow append-only Merged-from body additions on follow-ups (weakens an existing guard, floor middle per ratings rule); all changes are reversible in git and covered by tests.
Openness: middle: How a kept follow-up stores merged detail (append-only body block vs one-line note) is a genuine design choice affecting a stated record rule, alongside similarity-matching and Phase 1 ask format choices.
Reach: middle: Touches follow-up commands and storage (follow-up.mjs, foot.mjs, govkit.mjs), Phase 1 inputs/checks/ask (inputs.mjs, record-cmd.mjs, action.mjs, plan.mjs), kit text (planning.md, follow-ups.md, governance-ledger.md, README.md, text-limits.txt), and tests.

## Executive summary
- Every Phase 1 planning path (including simple and in-place work) will read and account for open follow-ups, and bundle offered, duplicate, or obsolete follow-up keep/merge/drop recommendations into the same Phase 1 owner ask.
- A new `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` command will mark merged follow-ups as `merged` pointing to the kept follow-up and preserve what they added on the kept follow-up.
- `govkit follow-up add` will warn and name similar open or offered follow-ups before filing, and every follow-up will record a permanent `raised-by: owner | agent` mark at filing, labelled visibly (`[owner]`) in lists and Phase 1 so owner-identified issues stand out as a priority signal alongside critical agent-raised defects.
- Filtering `start` inputs by capability on demand (`starts-show-only-what-is-needed`) and project-local custom follow-up kinds are left out.

## Parts affected
- `govkit/bin/lib/follow-up.mjs`: add `merged` status and transitions, `merge` command logic, `raised-by` foot key with visible `[owner]` label in `list`, and similarity warning on `add` · used by: `govkit/bin/govkit.mjs`, `inputs.mjs`, `action.mjs`, `complete.mjs`, `tests/govkit/follow-up.test.mjs`
- `govkit/bin/lib/foot.mjs`: allow append-only `## Merged from <id>` additions to a kept follow-up's body while keeping existing lines immutable · used by: `govkit/bin/lib/store.mjs`, `follow-up.mjs`
- `govkit/bin/lib/records.mjs`: add `raised-by` to `OPTIONAL` so legacy follow-ups stay valid, and allow `## Merged from <id>` headings in `validateEntry` · used by: `follow-up.mjs`, `record-cmd.mjs`, `tests/govkit/records.test.mjs`
- `govkit/bin/govkit.mjs`: register `follow-up merge` verb, options (`--into`, `--owner`), and usage text · used by: CLI callers, `tests/govkit/convenience.test.mjs`
- `govkit/bin/lib/inputs.mjs`: show the `[owner]` label on owner-raised follow-ups in the Phase 1 open follow-ups list · used by: `start planning`
- `govkit/bin/lib/record-cmd.mjs`: require `## Follow-ups read` on every Phase 1 path (including simple and in-place) when open or offered follow-ups exist · used by: `govkit record submit`, `tests/govkit/action-intent.test.mjs`
- `govkit/bin/lib/action.mjs`: populate and check Phase 1 follow-up accounting across all paths · used by: `govkit start planning`, `govkit route planning`
- `govkit/bin/lib/plan.mjs`: include the Phase 1 follow-up keep/merge/drop summary in `intentShown`/`intentParts` so it reaches the owner in the same Phase 1 ask · used by: `route planning "intent approved" --check`, `tests/govkit/check-route.test.mjs`
- `govkit/cards/planning.md`: add Phase 1-only follow-up hygiene step/wording for reading, taking up, and bundling keep/merge/drop into the Phase 1 ask · used by: `govkit/bin/render.mjs`, planners
- `govkit/records/follow-ups.md`: add `merged` status, `raised-by` key, and note the append-only merge addition rule · used by: `govkit/bin/lib/records.mjs`, `tests/govkit/records.test.mjs`
- `govkit/records/governance-ledger.md`: make `## Follow-ups read` apply on all Phase 1 paths (not only `beyond`) and cover keep/merge/drop proposals · used by: `govkit/bin/lib/record-cmd.mjs`, `action.mjs`
- `govkit/records/README.md`: note `merged` status and append-only merge additions in the follow-up row · used by: kit documentation and `text-limits.txt`
- `govkit/rules/follow-ups.md`: mention merge, duplicate warning, and Phase 1 cleanup on every path · used by: planners and agents
- `govkit/text-limits.txt`: update exact byte limits after cuts/edits (with owner yes for any raise) · used by: `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
- `tests/govkit/`: add/update tests in `follow-up.test.mjs`, `convenience.test.mjs`, `action-intent.test.mjs`, `check-route.test.mjs`, `records.test.mjs`, `text-limits.test.mjs` · used by: `npm test`
- Evidence read: research reports `#242` and `#243` (full survey of follow-up commands/storage, Phase 1 checks/asks, `govkit/text-limits.txt` sizes, and pinning tests) and `records:items/phase-one-follow-up-hygiene.md` plus its three taken-up follow-ups.

## Actions that need a yes
- none: all changes are local to the change branch and covered by tests; no external, destructive, or host-level action is needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Follow-up CLI | `govkit follow-up merge <id>... --into <kept-id> --owner "<words>"` | Marks each `<id>` as `status: merged` with `note: merged: <kept-id> (the owner said: <words>)` and appends what it added to `<kept-id>` |
| Follow-up add | `govkit follow-up add` | Warns on stdout/stderr naming similar open/offered follow-ups (still files); writes `raised-by: owner` when `--owner` is given, else `raised-by: agent` |
| Follow-up list & inputs | `govkit follow-up list`, `start planning` | Hides `merged` by default; labels `raised-by: owner` visibly (`[owner]`) as a priority signal without forcing it ahead of critical agent-raised defects |
| Phase 1 approval & ask | `governance-ledger.md`, `record-cmd.mjs`, `plan.mjs` | `## Follow-ups read` applies on every Phase 1 path (simple, in-place, beyond); `intentShown` prints proposed keep/merge/drop actions in the single Phase 1 ask |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/follow-ups.md` | add | - raised-by: <owner \| agent> | Record template (`follow-ups.md`) | Defines the permanent owner-raised foot key validated by `records.mjs`. |
| `govkit/records/follow-ups.md` | add | - status: <offered \| open \| dropped \| taken \| merged \| done> | Record template (`follow-ups.md`) | Adds `merged` to the validated status enum. |
| `govkit/records/follow-ups.md` | remove | - status: <offered \| open \| dropped \| taken \| done> | Record template (`follow-ups.md`) | Replaced by the enum including `merged`. |
| `govkit/records/follow-ups.md` | add | Only the `status` line, the `note` line, and appended merge blocks change after the file is written. | Record template (`follow-ups.md`) | States the append-only merge exception enforced by `foot.mjs`. |
| `govkit/records/follow-ups.md` | remove | Only the `status` line and the `note` line change after the file is written. | Record template (`follow-ups.md`) | Replaced by the updated immutability rule. |
| `govkit/records/governance-ledger.md` | remove | > When: beyond | Record template (`governance-ledger.md`) | Removes the beyond-only gate on `## Follow-ups read` so simple and in-place paths also account for follow-ups. |
| `govkit/records/governance-ledger.md` | add | > Include any offered, duplicate, or obsolete follow-ups to keep, merge, or drop in this Phase 1 ask. | Record template (`governance-ledger.md`) | Prompts the planner to record keep/merge/drop proposals in `## Follow-ups read` for the Phase 1 ask. |
| `govkit/records/governance-ledger.md` | remove | > Then each open follow-up for that capability, read: taken up by the item, left or not applicable; or "none open". | Record template (`governance-ledger.md`) | Removes the duplicate follow-up prompt from `## What it serves` now that `## Follow-ups read` applies on simple paths too. |
| `govkit/cards/planning.md` | add | Read open and offered follow-ups on every path; take up fitting ones and bundle keep, merge or drop into the Phase 1 ask. | Phase 1 planning card (`planning.md`) | Tells the planner the judgment required at Phase 1; cannot be enforced by command alone. |
| `govkit/rules/follow-ups.md` | add | Merge duplicates into the kept follow-up with the owner's yes. | Shared rule (`follow-ups.md`) | States the shared merge rule across actions without duplicating Phase 1 cleanup. |
| `govkit/records/README.md` | add | Follow-ups may also move to merged and append merged detail. | Records overview (`records/README.md`) | Keeps the append-only exception table accurate. |

## Simpler alternatives considered
- Reuse `dropped` or `done` with a free-text note instead of a `merged` status: rejected because it loses the distinction between completed, discarded, and merged follow-ups and leaves the kept follow-up without the merged evidence.
- Leave `## Follow-ups read` on `beyond` only and rely on the planner remembering to check follow-ups on simple/in-place work: rejected because R5 requires Phase 1 on any path to account for open follow-ups and bundle keep/merge/drop into the same ask.

## Decisions

### How the kept follow-up carries what a merged follow-up added
- **Ask:** When a duplicate follow-up is merged into a kept follow-up, should we append a `## Merged from <id>` block to the kept follow-up's body (relaxing the body-immutability check for append-only merge blocks only), or keep the body strictly untouched and append a one-line summary to the kept follow-up's `note`?
- **Choice:** Append a `## Merged from <id>` block (carrying what the merged follow-up added: why, what was seen, owner's words, approach) to the kept follow-up's body, and relax `footChanges` in `govkit/bin/lib/foot.mjs` only for append-only additions before `## Record`.
- **Why:** Preserves full multi-line evidence and owner words on the kept follow-up without losing detail in a one-line `note`, while still preventing edits or deletions of existing lines.
- **Rejected:** Appending to the one-line `note` field (truncates/crams multi-line evidence) or leaving the kept follow-up untouched (fails R5's "the kept follow-up carries what the merged one added").

### Similarity warning heuristic on `follow-up add`
- **Choice:** Tokenise summaries into normalised non-stopword sets and warn when an existing `open` or `offered` follow-up shares at least half of the shorter summary's significant words (or contains it), preferring same-capability matches; always print the warning naming the match and still file the follow-up.
- **Why:** Cheap, deterministic, zero dependencies, and catches near-duplicate prose where edit-distance (`didYouMean`) fails.
- **Rejected:** Character edit-distance (misses reworded duplicates) or refusing `add` (R5 specifies a warning, not a refusal).

### Owner-raised mark representation
- **Choice:** Store `raised-by: owner | agent` in `## Record` at filing time (`owner` when `--owner` is passed, `agent` otherwise), frozen by `footChanges`, and display `[owner]` in `list` and Phase 1 inputs so Phase 1 treats owner-identified follow-ups as a priority signal alongside critical agent-raised defects.
- **Why:** Survives all status transitions without inferring from mutable `status` or `note`, requires no migration of existing files (missing `raised-by` defaults to `agent`), and surfaces owner interest without blindly outranking critical agent-found defects.
- **Rejected:** Inferring from `--owner` or `## Owner's words` alone (cannot reliably distinguish owner-raised from later-kept agent follow-ups), or hard-sorting owner-raised items above all agent-raised ones (could bury critical defects noticed by the agent).

## Risks and assumptions
- Assumes: Existing follow-up files on the `records` branch without `raised-by` will still pass `records.mjs` validation when `raised-by` is in `OPTIONAL` (checked: `follow-up.mjs` and `records.mjs` surveyed in `#242` and `#243`).
- Assumes: Any net byte growth in kit-text files that cannot be offset by equal cuts in the same file will be presented for the owner's yes at completion per `kit-text` R2 (checked: `text-limits.mjs` output in `#242` and `#243`).
- Risk: Overly broad similarity matching on `add` could produce noisy warnings → mitigated by filtering common stopwords and requiring >= 50% overlap of significant words (and never blocking `add`).
- Risk: Requiring `## Follow-ups read` on simple/in-place paths could break existing test fixtures that omit it → mitigated by updating affected tests in `action-intent.test.mjs` and `check-route.test.mjs` and auto-filling `none open` when no follow-ups are open.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | Something is noticed | Adding a follow-up similar to an existing open or offered one prints a warning naming the similar follow-up and still files it. | proof |
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | The agent is asked | Task evidence and review records still ask for improvements and offer each answer as a follow-up. | proof |
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | The owner decides | A follow-up raised by the owner carries its permanent owner-raised mark through every status change and is visibly labelled `[owner]` in follow-up lists and Phase 1. | proof |
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | New work is planned | Every Phase 1 ask (including simple and in-place work) accounts for open follow-ups and puts offered, duplicate, or obsolete follow-ups to the owner to keep, merge, or drop in the same ask. | owner |
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | A follow-up is taken up | Approving an item that takes up a follow-up marks that follow-up taken and names the item. | proof |
| phase-one-follow-up-hygiene | Every opportunity to improve is offered as a follow-up | A follow-up is merged into another | Merging a duplicate follow-up marks it merged pointing to the kept follow-up, and the kept follow-up carries what the merged one added. | owner |

## Not included
- Filtering which follow-ups `start` prints by capability or on-demand fetching (belongs to `starts-show-only-what-is-needed`).
- Project-local custom follow-up kinds (belongs to `project-local-kinds-of-follow-up-for-exa-20261209`).
- Re-marking the ten historical follow-ups closed as `done` on 2026-12-07.

## Research relied on
- `#242`: Mapped all follow-up commands/storage (`follow-up.mjs`, `foot.mjs`, `govkit.mjs`), Phase 1 follow-up checks/asks (`inputs.mjs`, `record-cmd.mjs`, `action.mjs`, `plan.mjs`), `text-limits.txt` (zero headroom across all 41 entries), and all pinning test files.
- `#243`: Confirmed exact line anchors, `records.mjs` `OPTIONAL` and `validateEntry` heading checks, `governance-ledger.md` `When:` gates, and `intentSpec`/`intentShown` ask composition.

## Tasks

### Tests

- `tests/govkit/records.test.mjs` and `tests/govkit/text-limits.test.mjs` · follow-up template `merged` status enum, optional `raised-by` key, `## Merged from <id>` heading validation, and exact kit-text byte limits · regression in template validation or kit-text size limits · direct template and size-limit checks · Task 1
- `tests/govkit/foot.test.mjs` · append-only `## Merged from <id>` body blocks allowed while edits/deletions to existing body lines or fixed header keys are still refused · regression in `footChanges` could corrupt existing follow-ups or block merges · unit test directly on `footChanges` · Task 2
- `tests/govkit/follow-up.test.mjs` · `merge` command (`merged` status, `merged: <id>` note, appended `## Merged from <id>` block on kept follow-up, refusal of self/non-open merges, default `list` hiding `merged`, `show` redirect), `add` duplicate warning without refusing, and permanent `raised-by: owner | agent` mark with `[owner]` label · regression in follow-up lifecycle or duplicate detection · direct command tests on a scratch repo · Tasks 2 and 3
- `tests/govkit/convenience.test.mjs` · `follow-up merge` CLI usage and option parsing · regression in CLI option/arity tables · direct CLI help/invocation test · Task 2
- `tests/govkit/action-intent.test.mjs` · `countsLine` with `merged`, `[owner]` label in `start planning` open follow-ups, and `## Follow-ups read` checked on simple paths · regression in Phase 1 inputs or simple-path follow-up enforcement · direct intent-stage tests · Tasks 2, 3, and 4
- `tests/govkit/check-route.test.mjs` and `tests/govkit/record.test.mjs` · `## Follow-ups read` due on all Phase 1 paths and follow-up keep/merge/drop block included in Phase 1 `intentShown` ask · regression in owner-shown Phase 1 ask or template section due-ness · direct route-check and record-draft tests · Task 4

### Documentation

- `govkit/records/README.md` · agents and kit maintainers · policy that shaped the code · document `merged` status and append-only merge additions as part of the follow-up immutability exception · Task 1

### 1. Update kit-text templates, planning card, follow-ups rule, records validation, and text limits
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/records/follow-ups.md`, `govkit/records/governance-ledger.md`, `govkit/records/README.md`, `govkit/cards/planning.md`, `govkit/rules/follow-ups.md`, `govkit/bin/lib/records.mjs`, `govkit/text-limits.txt`, `tests/govkit/records.test.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Mechanical: ineligible: edits kit-text cards, rules, and templates requiring final wording and kit-text placement judgment
Actions: none
- 1.1 `govkit/records/follow-ups.md`: add `- raised-by: <owner | agent>`, add `merged` to the `status` enum, and update the immutability sentence to allow appended merge blocks.
- 1.2 `govkit/records/governance-ledger.md`: remove `> When: beyond` from `## Follow-ups read`, add the keep/merge/drop prompt line from `## Kit text proof`, and remove the duplicate follow-up sentence from `## What it serves`.
- 1.3 `govkit/records/README.md`: note `merged` status and append-only merge detail in the follow-up exception sentence.
- 1.4 `govkit/cards/planning.md`: add the Phase 1-only follow-up hygiene sentence from `## Kit text proof` (keeping Phase 2 projections unchanged).
- 1.5 `govkit/rules/follow-ups.md`: add the merge rule sentence from `## Kit text proof` without duplicating Phase 1 cleanup.
- 1.6 `govkit/bin/lib/records.mjs`: add `'raised-by'` to `OPTIONAL` (`:117`) so legacy follow-ups without it remain valid, and allow `## Merged from <id>` headings in `validateEntry` (`:246`) for follow-up records.
- 1.7 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` and update exact byte sizes for edited kit-text files.
- 1.8 `tests/govkit/records.test.mjs`: update follow-up template validation assertions for `merged`, optional `raised-by`, and `## Merged from <id>` headings.
- 1.9 `tests/govkit/text-limits.test.mjs`: verify all kit-text limits match.
Proof: `node --test tests/govkit/records.test.mjs tests/govkit/text-limits.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: strong-architect: edits cards, rules, and record templates (final wording and kit-text placement)

### 2. Support follow-up merge and append-only merge blocks
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/bin/lib/foot.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/foot.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/convenience.test.mjs`, `tests/govkit/action-intent.test.mjs`
Read: `govkit/bin/lib/store.mjs`, `govkit/bin/lib/records.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/foot.mjs`: add a helper to append a `## Merged from <id>` block before `## Record`, and update `footChanges` to allow only append-only `## Merged from <id>` body blocks before `## Record` while still refusing any edit or deletion of existing body lines or fixed header keys.
- 2.2 `govkit/bin/lib/follow-up.mjs`: add `merged` to `STATUSES` and allow `offered`, `open`, and `dropped` to move to `merged` in `MOVES`; add `merge(ctx, {ids, into, owner})` that validates all ids and rejects merging a follow-up into itself or into a target whose status is not `open` or `offered`, sets each merged follow-up to `status: merged` with `note: merged: <into> (the owner said: <owner>)`, and appends a `## Merged from <id>` block (carrying what the merged follow-up added) to `<into>`.
- 2.3 `govkit/bin/lib/follow-up.mjs`: hide `merged` follow-ups from default `list` output (still shown when `--status merged` is passed) and display the `merged: <into>` redirect in `show`.
- 2.4 `govkit/bin/govkit.mjs`: wire `follow-up merge <id>... --into <kept-id> --owner "<words>"` into `FOLLOW`, `FOLLOW_USAGE`, allowed flags, arity checks, and command dispatch.
- 2.5 `tests/govkit/foot.test.mjs`: add tests covering append-only `## Merged from <id>` acceptance and refusal of non-merge body edits or deletions.
- 2.6 `tests/govkit/follow-up.test.mjs`: add tests for `follow-up merge`, refusal of self/non-open target merges, `countsLine` including `merged`, `list` hiding `merged`, and `show` displaying the target.
- 2.7 `tests/govkit/convenience.test.mjs`: update CLI usage/dispatch assertions to include `follow-up merge`.
- 2.8 `tests/govkit/action-intent.test.mjs`: update the pinned `countsLine` assertion (`:58`) to include `0 merged`.
Proof: `node --test tests/govkit/foot.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/convenience.test.mjs tests/govkit/action-intent.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: small mechanical code and test changes with a single focused command-run proof

### 3. Add duplicate similarity warning on filing and permanent owner-raised mark
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/action-intent.test.mjs`
Read: `govkit/bin/lib/records.mjs`, `govkit/records/follow-ups.md`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/follow-up.mjs`: in `commitFollowUp`, write `raised-by: owner ? 'owner' : 'agent'` in the record foot, and compare the new summary against existing `open` and `offered` follow-ups using normalised non-stopword overlap (>= 50% of the shorter summary's significant words, or substring containment, preferring same `for`), printing a warning naming matching follow-up id(s) and summary before committing; in `followUpsOf`, expose `raisedBy: entry['raised-by'] || 'agent'`.
- 3.2 `govkit/bin/lib/record-cmd.mjs`: include `raised-by: 'agent'` when creating a new follow-up draft (`:310`).
- 3.3 `govkit/bin/lib/follow-up.mjs`: display `[owner]` on `raised-by: owner` follow-ups in `follow-up list` without forcing them ahead of agent-raised follow-ups.
- 3.4 `govkit/bin/lib/inputs.mjs`: display `[owner]` on `raised-by: owner` follow-ups in `start planning` open follow-ups without forcing them ahead of agent-raised follow-ups.
- 3.5 `tests/govkit/follow-up.test.mjs`: add tests for the duplicate warning on `add`, permanent `raised-by` persistence across status changes, and `[owner]` labelling in `list`.
- 3.6 `tests/govkit/action-intent.test.mjs`: add tests for `[owner]` labelling in `start planning` open follow-ups.
Proof: `node --test tests/govkit/follow-up.test.mjs tests/govkit/action-intent.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: small mechanical code and test changes with a single focused command-run proof

### 4. Enforce Phase 1 follow-up accounting on every path and bundle cleanup into the Phase 1 ask
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`, `govkit/records/governance-ledger.md`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/record-cmd.mjs`: make `## Follow-ups read` checked on every Phase 1 path (including `simple`, not only `beyond`) whenever open or offered follow-ups exist for the drafted capabilities.
- 4.2 `govkit/bin/lib/action.mjs`: auto-fill `## Follow-ups read` with `none open` when none are open/offered on any Phase 1 path, and pass `followUps: { offered: <offered list>, proposals: <non-empty lines of ## Follow-ups read excluding "none open"> }` in `intentSpec` (`:68`).
- 4.3 `govkit/bin/lib/plan.mjs`: in `intentShown` / `intentParts` (`:1056`, `:1120`), render a concise `### Follow-ups` block whenever `spec.followUps` has offered follow-ups or non-empty `proposals` (both simple and beyond Phase 1 asks call `intentShown`).
- 4.4 `tests/govkit/action-intent.test.mjs`: add tests verifying `## Follow-ups read` is checked on simple paths.
- 4.5 `tests/govkit/check-route.test.mjs`: add tests verifying the `### Follow-ups` block appears in the Phase 1 ask when offered follow-ups or keep/merge/drop proposals are present.
- 4.6 `tests/govkit/record.test.mjs`: update path-heading assertions (`:308-330`) so `## Follow-ups read` is due on simple as well as beyond paths.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/record.test.mjs` exits 0 with all tests passing.
Where: a worker
Profile: cheap-executor: small mechanical code and test changes with a single focused command-run proof
