# Plan ledger: simple-revision-no-extra-stop

---

entry: 1
kind: approval
record: plan-ledger
plan: simple-revision-no-extra-stop
action: planning
route: plan written
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: 1. Yes- The edits needed, the specific files and edits needed to implement the change, those are implementation details, unless there's like a serious risk or action that needs approval. Yes, for number two, this is really important. I should approve the plan once and then only be given the relevant changes to approve.
base: 48af87a75
summary: Separates implementation listings (`Parts affected` and `Kit text proof`) from owner-approved meaning so updating file lists or proof rows during execution does
approved: meaning
checked: 2026-12-14T14:34:59.686Z
recorded: 2026-12-14T14:35:12.929Z

## Approved
The Meaning part of plans/simple-revision-no-extra-stop/plan.md as checked (fingerprint 2f51041f6d94).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should Parts affected and Kit text proof be treated as implementation listings outside owner-approved meaning (so updating them alone needs no owner re-approval), while keeping all other Meaning sections protected?**

- Recommended: Treat Parts affected and Kit text proof as implementation listings outside protected meaning; keep Executive summary, Actions that need a yes, What changes where, Simpler alternatives considered, Decisions, Risks and assumptions, How each scenario is shown, Not included, Items, and ratings protected.
- Other options, not recommended: Exempting What changes where as well (it holds the concrete interface/schema the owner is most likely to correct) or exempting only Parts affected (leaves proof-row edits causing the same spurious stop).
- Why: File lists and kit-text proof rows routinely shift when a fix-up task or test fixture is added during execution, without changing what the owner observes or approved; kit-text byte limits remain enforced by checks and at acceptance.

**2. On a revised-meaning ask, should the kit show only the changed protected-meaning sections (listing unchanged sections by name) instead of reprinting the whole plan?**

- Recommended: Render only the changed protected-meaning sections, any new or changed owner decisions and restricted actions, and the enforced re-check decision, with unchanged sections noted by name and the full plan shown on request.
- Other options, not recommended: Showing a raw line-by-line diff (hard to read in plain words) or reprinting the whole plan (buries the actual change).
- Why: Keeps revised asks short, plain, and focused on what the owner is actually deciding again.

### How it will be built

- Separates implementation listings (`Parts affected` and `Kit text proof`) from owner-approved meaning so updating file lists or proof rows during execution does not trigger a spurious owner re-approval.
- Keeps simple-plan in-scope revisions to one owner stop and skips minting a duplicate governance-ledger approval entry when the item approval is already committed, while still stopping on rating raises, restricted actions, direct requirement edits, or out-of-scope changes.
- Counts one execution-findings routed return as a single round toward the two-round owner stop regardless of how many task evidence entries it files, while still counting distinct unsupervised retries together.
- Unifies the fresh-plan re-review decision across approval checks, owner ask text, hand-over, and verdict, and renders revised-meaning asks as changed-section deltas instead of reprinting the whole plan.
- Fixes related planning and revision guards: switching an unapproved review-first plan to ask-first when openness rises, preserving recorded approvals across action restarts, catching tasks that hand-edit capability files, fixing `parseParts` backticked commands and already-deleted path refs, aligning raised-simple submit checks and `Risk`/`Openness`/`Reach` rows, and checking simple-plan item coverage mechanically.
- Leaves out automatic in-place selection, fresh delivery-reviewer rules, failing-test-name formatting across checks, retrospective second-yes counting, cheaper-planner ask redesign, and executor retry tier escalation.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Meaning boundary | `plan.mjs`, `action.mjs` | `Parts affected` and `Kit text proof` become implementation listings outside protected meaning; observable sections, items, ratings, decisions, and restricted actions stay protected |
| Simple-plan revisions | `action.mjs`, `plan.mjs` | In-scope edits to `Parts affected` or `Tasks` proceed without a second owner stop or duplicate governance-ledger entry; rating raises, restricted actions, requirement edits, and out-of-scope changes still stop |
| Round counting | `finding.mjs` | `roundsSince` counts one round per routed execution-findings return commit instead of one per task evidence entry |
| Plan re-review & revised ask | `action.mjs`, `hand.mjs`, `plan.mjs` | One enforced re-review decision feeds approval check, ask text, hand-over, and verdict; revised asks show only changed protected-meaning sections |
| Plan checks & restarts | `plan.mjs`, `action.mjs`, `record-cmd.mjs`, `level.mjs` | Fix `parseParts`, deleted-path refs, direct `capabilities/` write refusal, review-first-to-ask-first switching, restart approval carry, raised-simple `analysePlan`, and `Risk`/`Openness`/`Reach` gap rows |

### Simpler alternatives considered

- Exempting only `Parts affected` and leaving `Kit text proof` inside protected meaning was rejected because adding or trimming a proof row during execution triggers the exact same spurious owner stop.
- Keeping separate re-review checks in `action.mjs` and `hand.mjs` and only patching the wording in `recheckSaid` was rejected because the two code paths can still disagree on fresh vs. in-context review.
- Reprinting the full plan on a revised-meaning ask with a "What changed" header was rejected because the owner still has to scan unchanged sections to verify what actually moved.

### Risks and assumptions

- Assumes: No kit-text file edits are needed because all 16 taken-up follow-ups and both requirement changes are enforced in code (`govkit/bin/lib/*.mjs`) without contradicting existing cards or rules (checked: `#261`, `#262`).
- Assumes: `main` remains at `48af87a75` with no conflicting changes to `plan.mjs`, `action.mjs`, `finding.mjs`, `hand.mjs`, or `record-cmd.mjs` (checked: `git log -n 1 main`).
- Risk: Narrowing protected-meaning checks could let a real meaning change slip past without owner approval → Mitigated by keeping every observable section, rating, item, decision, and restricted action in the protected set and adding focused regression tests for both allowed and refused revisions.
- Risk: Changing round counting in `finding.mjs` could under-count distinct unsupervised retries → Mitigated by keying to routed return commits and testing multi-task single-return vs. two-separate-return vs. interleaved-recovery cases.

### The ratings

- Risk: middle: Narrows owner-stop and meaning-change guards across six core govkit/bin/lib modules; reversible in git, with regressions caught by focused tests and next governed runs.
- Openness: middle: Allows clear design choices on splitting implementation listings from protected meaning and rendering delta-only revised asks.
- Reach: high: Touches six core planning, routing, and review modules (plan.mjs, action.mjs, finding.mjs, hand.mjs, record-cmd.mjs, level.mjs) used by every governed change.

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
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- show-all-failing-test-names-in-the-mecha-20261214 · Show all failing test names in the mechanical check output instead of truncating to the tail (open when the Meaning was checked)
- reduce-information-shown-to-the-owner-at-20261214 · Reduce information shown to the owner at asks and stops to the absolute essentials (open when the Meaning was checked)
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- regenerate-govkit-docs-what-every-record-20261209 · Regenerate `govkit/docs/what-every-record-asks.md` from the templates (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- two-plan-written-commits-for-change-tags-20261208 · Two `plan written` commits for change tags (86cdbf1 and 8ffe6f0) both carry `Govkit-Worker-Result` lines. If both are counted, the expected times would count results twice (open when the Meaning was checked)
- the-reader-drops-with-nothing-said-a-lin-20261208 · The reader drops, with nothing said, a line before a Procedure's first step and any line of a card's Records or Routes section that has no known form; none exists today, and no check would report one (open when the Meaning was checked)
- the-planning-only-test-every-field-line-20261208 · The planning-only test "every field line the card source gives a step of the planning card is one the parser knows" (`tests/govkit/render.test.mjs:154`) proves nothing of its first half once the check refuses an unknown field on every card; remove that half or the test (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-follow-up-template-s-seen-in-line-na-20261208 · The follow-up template's seen-in line names only a plan or direct work, but the move stores move-from-old-kit (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-cost-measure-gives-a-change-s-own-sh-20261207 · The cost measure gives a change's own share of a planner session that began earlier, and counts sessions the kit did not start (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- small-faults-in-what-the-commands-print-20261207 · Small faults in what the commands print: a notice ('It is committed with the next route.') printed once per line, twelve times, and labelled as an error; a completion command that aborted so the owner was asked for the same yes twice; a merge conflict at completion with no help to resolve it; several decisions bundled into one yes (open when the Meaning was checked)
- govkit-trace-md-and-govkit-needs-md-are-20261207 · `govkit/trace.md` and `govkit/needs.md` are kept by hand and nothing checks that every live requirement has a row or that a named step, section or function exists (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-session-s-use-is-recorded-under-one-mo-20261207 · A session's use is recorded under one model and one agent for a whole action (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: simple-revision-no-extra-stop
action: plan-review
route: findings
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 4473a1ce6
summary: Challenge plan review of simple-revision-no-extra-stop: meaning, ratings, and scope are sound, with four open task-seam findings and one note.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Reviewed commit `4473a1ce6` (`plans/simple-revision-no-extra-stop/plan.md` and approval entry 1 in `plans/simple-revision-no-extra-stop/ledger.md`), the four capability purposes and current requirements (`planning`, `owner-approvals`, `review`, `records`), wanted item `simple-revision-no-extra-stop`, research reports `#261` and `#262`, `govkit/rules/ratings.md`, `tests/TESTING.md`, kit-text files (`govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/findings.md`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`), follow-up `a-planner-of-simple-work-that-fills-the-20261209`, and the six target modules (`govkit/bin/lib/plan.mjs`, `action.mjs`, `finding.mjs`, `hand.mjs`, `record-cmd.mjs`, `level.mjs`) plus existing test files in `tests/govkit/`.

## Do the tasks carry the whole meaning and nothing more?
`Parts affected` lists every file and folder touched by Tasks 1–7 (`plan.mjs`, `action.mjs`, `finding.mjs`, `hand.mjs`, `record-cmd.mjs`, `level.mjs`, `tests/govkit/`), every named source, read, and test file exists, every `Where: a worker` line is appropriate, and every proof is a short, targeted `node --test --test-name-pattern=...` command on one or two existing test files (judged by reading; no tests were run). However, four task-level seams in Tasks 3, 5, 6, and 7 do not match the actual codebase and will either fail existing tests, miss the intended behavior, or violate record truth — see Findings 1–4. One minor regex ambiguity in Task 2.1 (`parseParts`) is recorded as Finding 5 (note).

## Are the Tests and Documentation sections sound?
The `Tests` section is sound against `govkit/standards/testing.md` and `tests/TESTING.md` (Growing level): every entry names an existing test file, the accepted behavior protected, the credible regression risk, the cheapest faithful method (pure in-memory unit tests for `plan.mjs` and `finding.mjs`; focused repository tests only where git/route/record-submit/hand-over lifecycles are tested), and the task that writes it, with no new large tests or >20 s files. `Documentation` (`none`) is sound because all changes are internal kit enforcement and ask rendering under requirements applied to `capabilities/` at completion, and no kit-text file contradicts the plan.

## Are the stated risks true, and what was left out?
Checked `git log -n 1 main` (`48af87a75` matches) and checked `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/findings.md`, `govkit/records/plan.md`, and `govkit/records/plan-ledger.md` against the no-kit-text-edits assumption (true: no card, rule, or template contradicts code-only enforcement). Both stated risks (narrowing protected meaning; under-counting distinct retries) are real and appropriately bounded in the Meaning, except that Task 3's implementation key (`action`, `route`, `base`) fails to deliver the stated round-counting mitigation (see Finding 1). Left-out risk: suppressing legitimate Phase 2 item-revision governance-ledger approvals if duplicate detection keys only on item IDs already in `GOVERNANCE_LEDGER` (see Finding 3), and splitting what is shown to the owner from what `fillApproval` records as approved if `revisedShown` is wired only in `putToOwner0`/`shownBlock` (see Finding 4).

## Can the tasks deliver the meaning and serve the purposes?
The approved Meaning delivers item `simple-revision-no-extra-stop` and serves the purposes of `planning`, `owner-approvals`, `review`, and `records` while keeping every unchanged capability requirement true. As currently specified, however, the tasks cannot fully deliver the Meaning without four task corrections: Task 3.1 breaks an existing `roundsSince` test and miscounts multi-task returns whose `base` headers differ (Finding 1); Tasks 5 and 7.3 leave `preYes` driven by `planUnapproved(repo, t)` at `open` stage, so a `review-first` plan raised to `ask-first` still bypasses the owner ask (Finding 2); Task 6.2 would skip governance-ledger approval on genuine Phase 2 item revisions instead of blocking unneeded `governance-ledger.approval.md` collection when `wants === 0` (Finding 3); and Task 7.3 omits `fillApproval` and `fingerprints()` for `revisedShown`, risking a mismatch between what the owner sees and what is recorded as approved under `owner-approvals` R1/R6 (Finding 4).

## Is the research enough to judge the approach?
Research `#261` and `#262` are sufficient to judge the overall approach, scope boundaries, follow-up dispositions, overlaps with other open items, and kit-text headroom (`govkit/text-limits.txt` has zero headroom). Two seams `#261` explicitly left under `Not checked` (`level.mjs` + `preYes` interaction at `open` stage, and reproducing Group 5's duplicate governance-ledger entry) led directly to Findings 2 and 3 in the tasks, but those are concrete code seams verifiable directly from the repository rather than unanswered architectural questions.

## Is there a better way the plan did not list?
The three rejected alternatives in `Simpler alternatives considered` are reasonable, and no better high-level architecture is missing for the Meaning. At the task-implementation level, two simpler and more faithful designs were not listed: (1) for Task 3 (`roundsSince`), grouping contiguous `evidence` entries of the same `route` broken by non-evidence entries (or stamping/reading the routed commit event) instead of keying on `(action, route, base)` across interleaved reviews (see Finding 1); and (2) for Task 6.2, skipping or refusing `governance-ledger.approval.md` collection on `plan written` when `wants === 0` (no drafted item or purpose change) instead of scanning `GOVERNANCE_LEDGER` by item ID (see Finding 3).

## Is the plan's level right?
Rated by `govkit/rules/ratings.md`:
- **Risk: middle** — agree. Changes are reversible in git, focused tests and governed runs catch regressions, nothing published or external is altered immediately, and the rule's floor requires at least `middle` when narrowing checks or guards.
- **Openness: middle** — agree. The problem admits a few clear design choices (protected-meaning boundary, delta-only revised asks, round key, unified re-review decision) while remaining well-defined.
- **Reach: high** — agree. Touches six core planning, routing, and review modules (`plan.mjs`, `action.mjs`, `finding.mjs`, `hand.mjs`, `record-cmd.mjs`, `level.mjs`) used by every governed change.
The resulting route (`ask-first`) and review level (`challenge`) are right.

## What could be improved
none

## Findings
- [corrected] Task 3.1 keys `roundsSince(text)` on `(action, route, base)` regardless of interleaved non-findings entries, which breaks `tests/govkit/action-corrections.test.mjs:302` (where two `evidence`/`blocked` entries separated by `plan-review`/`passed` share `action: x`, `route: blocked`, `base: abc` and must count as 2 rounds) and still over-counts a single multi-task execute return when earlier tasks committed and changed `base` (`action.mjs:1670` stamps only `route`, not `base`). Group by actual routed return (contiguous `evidence` entries broken by non-evidence entries, or a shared routed-event/commit key) so interleaved reviews still separate rounds and multi-task single returns count once · evidence: `govkit/bin/lib/finding.mjs:28-46`, `govkit/bin/lib/action.mjs:1670`, `tests/govkit/action-corrections.test.mjs:292,302` · touches: tasks · why: Task 3.1 now groups contiguous evidence entries by findings/blocked route (broken by non-evidence entries) instead of (action,route,base).
- [corrected] Tasks 5 and 7.3 cannot deliver switching an unapproved `review-first` plan to `ask-first` at `stage === 'open'`: deleting `started.reviewFirst` in `level.mjs` does not clear `preYes` in `action.mjs:1424`, because `planUnapproved(repo, t)` (`action.mjs:204`) stays true, keeping `ownerless = true` and `stopped = false` so `plan written` skips the approval entry, refuses `partly`, and routes to `plan-review` without asking the owner. Update `preYes` (and `deferredItems`/`ownerless`/`stopped` where needed) in `action.mjs` so an opened unapproved plan whose current `follows(planNow()).way === 'ask-first'` stops for the owner before review · evidence: `govkit/bin/lib/action.mjs:204,1424,1554-1557,1591,1752`, `govkit/bin/lib/level.mjs:142-155` · touches: tasks · why: Task 7.3 now updates preYes/ownerless/stopped/partly in action.mjs so an opened unapproved plan switched to ask-first stops for the owner before review.
- [corrected] Task 6.2 checks `readRecord(repo, GOVERNANCE_LEDGER)` for an existing approval covering the same items/purposes and skips minting an entry, which targets the wrong seam and would suppress recording a real Phase 2 item revision's approval (whose item ID is already in `GOVERNANCE_LEDGER`). Follow-up `a-planner-of-simple-work-that-fills-the-20261209` occurs when `wants === 0` (nothing in items/purposes was drafted) and a simple planner still fills `governance-ledger.approval.md`, which `action.mjs:1601` collects under `byItem`. Skip or refuse `governance-ledger.approval.md` collection on `plan written` when `wants === 0` while still requiring and committing it when `wants > 0` · evidence: `govkit/bin/lib/action.mjs:1582-1601,1623`, follow-up `a-planner-of-simple-work-that-fills-the-20261209` · touches: tasks · why: Task 6.2 now skips governance-ledger.approval.md collection when wants is zero while keeping nonzero wants committed.
- [corrected] Task 7.3 wires `revisedShown` only in `putToOwner0`/`shownBlock`, omitting `fillApproval` (`action.mjs:2185`) and `fingerprints()` (`action.mjs:1778`). Because `shownBlock` reads `## Shown to the owner` written by `fillApproval` and `fingerprints()` hashes `planShown(...)`, updating only `putToOwner0`/`shownBlock` either records the full `planShown` as approved while showing only the delta (breaking `owner-approvals` R1/R6) or breaks `--check` fingerprint matching. Compose `revisedShown` in `fillApproval` (when `revised`) and in `fingerprints()` so checked, shown, and recorded text match · evidence: `govkit/bin/lib/action.mjs:62,1762,1778,2185-2186` · touches: tasks · why: Task 7.3 now composes revisedShown in fillApproval, fingerprints(), and putToOwner0/shownBlock so checked, shown, and recorded text match.
- [note] In Task 2.1 (`parseParts`), ensure the per-word path test uses `PATH` (requiring a `/` or file extension) or a trailing `/`, because the existing regex `/^[\w.@-]+(?:\/[\w.@-]*)*$/` matches bare words like `govkit`, `rule`, and `ratings` in `` `govkit rule ratings` `` · evidence: `govkit/bin/lib/plan.mjs:523,616`

---

entry: 3
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 401de1a5b
summary: task 1: Exclude implementation listings from approval fingerprint and add revised-ask delta helper
task: 1
outcome: done
worker: tasks-20261214144252 · deepseek/deepseek-flash

## Done
Changed `govkit/bin/lib/plan.mjs`:
- `approvedOf` now drops the `Parts affected` and `Kit text proof` sections case-insensitively via `withoutSections`, while keeping the rest of the Meaning (including the Items line, so simple plans stay non-empty); `checkPlan` and `dueOf` are untouched.
- Added exported pure helper `revisedShown(was, now, opts)`, which renders only changed protected-meaning sections, lists unchanged protected sections by name, and includes new or changed owner decisions, changed restricted actions, optional re-check text (`opts.recheck`), and kit-size growth (`opts.sizes`).
Changed `tests/govkit/plan.test.mjs`: added tests named for `approvedOf` and `revisedShown` covering listing exclusion (case-insensitive, protected sections still moving the fingerprint, simple non-empty), changed-section-only output with unchanged names, and delta inclusion of owner decisions, restricted actions and kit-size growth.

## Proof observed
- Command: node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs
- Expected: exits 0 with all matching cases passing.
- Result: 5 matching tests passed, exit 0.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 401de1a5b
summary: task 2: Fix parseParts, deleted-path refs, capabilities write guard, and item-coverage helper
task: 2
outcome: done
worker: tasks-20261214144420 · deepseek/deepseek-flash

## Done
Changed `govkit/bin/lib/plan.mjs`:
- `parseParts` now treats a multi-word backticked span as parts only when every word is a path-like word (PATH or a folder ending in `/`), so command spans such as `govkit rule ratings` contribute nothing; `new:` and folder parsing are preserved.
- `checkPlanRefs` takes an optional `wasThere = () => false` predicate and consults it wherever `!has(p)` is refused: Parts affected existence, step files, atomic Read entries, legacy Proof/Read paths, and the legacy "Read names no file that exists" rule.
- `pathProblem(path, true)` refuses targets under `capabilities/` as protected write targets; Read of `capabilities/` remains allowed.
- Added exported pure helper `itemCoverageProblems({startedItems, plan, items})`, checking item-id equality against `startedItems`, requirement coverage by task Realizes lines, and Write paths lying inside Parts affected.
Changed `tests/govkit/plan.test.mjs`: added unit tests named for `parseParts`, `checkPlanRefs`, `capabilities`, and `itemCoverage` covering command spans, `wasThere` acceptance for deleted/moved paths, capabilities Write refusal vs. Read allowed, and all three item-coverage checks.

## Proof observed
- Command: node --test --test-name-pattern="parseParts|checkPlanRefs|capabilities|itemCoverage" tests/govkit/plan.test.mjs
- Expected: exits 0 with all matching cases passing.
- Result: 7 matching tests passed, exit 0.

## Differs from the task
no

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 401de1a5b
summary: roundsSince counts contiguous same-route evidence entries as one round across tasks, summaries and bases, while reviews and separate returns break the run and count again.
task: 3
outcome: done
worker: tasks-20261214144547 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/finding.mjs`: `roundsSince(text)` now treats contiguous `evidence` entries with the same `findings`/`blocked` route as one round regardless of differing `task`, `summary` or `base`; any non-evidence entry or a different route starts another round, and duplicate evidence of one attempt still adds none.
- `tests/govkit/action-corrections.test.mjs`: renamed the existing rounds-since-owner unit test to match `roundsSince` and added unit cases for multi-task single return with differing base commits (1 round), an interleaved `plan-review` separating two `blocked` rounds (2 rounds), two separate routed returns (2 rounds), and a different route with a duplicate (2 rounds).

## Proof observed
- Command: node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs
- Expected: exits 0 with all matching cases passing.
- Observed: exit 0; 2 matching cases passed, including the existing restart and unparseable-ledger cases.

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 401de1a5b
summary: Applied the raised-simple relaxation, named Risk/Openness/Reach/Path gap rows, and branch-deleted wasThere checks in record-cmd with focused record tests.
task: 4
outcome: done
worker: tasks-20261214144625 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/record-cmd.mjs`: `analysePlan` now detects a plan raised off the simple path from Git history (`writtenCommit` via `git log` trailers plus `readAt`) and applies the same `asShort`/`raised:true` due-section relaxation as `checkPlanWritten`; `planGap` now gives `Risk`, `Openness`, `Reach` and `Path` their own named field rows before the `(the draft)` fallback; `templateNotes` distributes the shared rating instruction to `Risk`, `Openness` and `Reach`; and `analysePlan` passes a merge-base `wasThere` predicate (paths deleted or renamed since the merge-base) into `checkPlanRefs`.
- `tests/govkit/record.test.mjs`: Added tests for raised-simple `record submit` relaxation and named `Risk`/`Openness`/`Reach` gap rows (plus `Path`) with their template instructions.

## Proof observed
- Command: node --test --test-name-pattern="raised|Risk|Openness|Reach|record submit" tests/govkit/record.test.mjs
- Expected: exits 0 with all matching cases passing.

Return these two lines as pinned; a different, missing or repeated one is refused.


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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: 401de1a5b
summary: Clearing persisted reviewFirst when the path changes away from review-first, and announcing the ask-first switch when openness rises on an unapproved review-first plan, with a focused level test.
task: 5
outcome: done
worker: tasks-20261214144823 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/level.mjs`: In `finish()`, when the computed way changes and the new way is not `review-first`, the start record update now deletes `reviewFirst` alongside `check` (and still updates when only `reviewFirst` is present). Added `hasPlanApproval` from the committed plan ledger and, in `setRatings`, a note when an unapproved review-first plan at open stage switches to ask-first: the plan is now ask-first and must be put to the owner before its review.
- `tests/govkit/action-intent.test.mjs`: Added a focused test opening an unapproved review-first plan, raising openness to middle, checking the ask-first notice is printed and the persisted `reviewFirst` flag is cleared.

## Proof observed
- Command: node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs
- Expected: exits 0 with all matching cases passing.
- Observed: exit 0; 9 matching cases passed.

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 401de1a5b
summary: Simple-plan in-scope Parts/Tasks revisions avoid a second owner stop while rating raises, restricted actions, drafted item changes and mechanical item-coverage failures still stop; duplicate governance approval is skipped when wants is zero, approvals carry across restarts, and branch-deleted paths and item coverage are checked.
task: 6
outcome: done
worker: tasks-20261214145031 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: Guarded the simple-plan revision so an in-scope `Parts affected`/`Tasks` edit proceeds without a second owner stop only while `onlyItemYes` holds, protected meaning is unchanged and the plan stays on the simple path; rating raises, restricted-action changes and drafted item changes still stop for the owner.
- `govkit/bin/lib/action.mjs`: On `plan written`, dropped collected `governance-ledger.approval.md` when `wants === 0`, while keeping it required and committed when items or purposes were drafted.
- `govkit/bin/lib/action.mjs`: Carried `approved`, `yesFor`, `yesItem`, `reviewFirst`, `check` and `itemYes` from any prior start record for the same target across `--fresh` and action switches, leaving cleared fields absent.
- `govkit/bin/lib/action.mjs`: Wired branch `wasThere` deletion/move paths and `itemCoverageProblems` into `checkPlanWritten`, refusing mechanical item-coverage failures for simple plans while prose comparison stays with `compare-with-item`.
- `tests/govkit/action-corrections.test.mjs`: Added tests for simple Parts/Tasks revision without a second stop (and its refusals), single governance-ledger approval on repeated simple `plan written`, approval carry across restarts, and mechanical `itemCovered` refusal/pass.

## Proof observed
`node --test --test-name-pattern="simple|governance|restart|itemCovered" tests/govkit/action-corrections.test.mjs` exited 0 with all 15 matching tests passing: passed.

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 401de1a5b
summary: Unified the fresh-plan re-review decision across approval checks, ask text, hand-over and verdict; revised asks now show protected-meaning deltas; review-first-to-ask-first plans stop for the owner and allow partly meaning-only --check.
task: 7
outcome: done
worker: tasks-20261214145611 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: added exported `freshPlanDecision` and used it in `fillApproval` (refusing an `in context` re-check when a fresh reviewer is due), `recheckSaid`, `planNeedsFresh`, `checkIndependent` and `handedWork`; filtered `Parts affected` and `Kit text proof` out of `changedParts`; composed `revisedShown` in `fillApproval`, `fingerprints()`, `putToOwner0` and `shownBlock`; made `preYes`/`deferredItems`/`ownerless` ignore an opened unapproved plan whose current way is `ask-first`, so it stops for the owner and permits partly meaning-only `--check`.
- `govkit/bin/lib/hand.mjs`: used `freshPlanDecision` in `reviewInputs` for bounded-vs-full packets, made raised-simple plan-review packets say the item yes is not a plan approval, and kept the full first-review packet for fresh re-reviews and raised-simple plans.
- `tests/govkit/check-route.test.mjs`: updated the revised-ask expectation and added tests for delta-only revised asks, enforced re-check lines, and partly meaning-only check after a review-first-to-ask-first switch.
- `tests/govkit/hand-rereview.test.mjs`: added tests for bounded in-context, over-half fresh, beyond-findings fresh, first-after-raise fresh, and raised-simple plan-review packets.

## Proof observed
- Command: node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs
- Expected: exits 0 with all matching cases passing.
- Observed: exit 0; 9 matching cases passed, 0 failed.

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
plan: simple-revision-no-extra-stop
action: delivery-review
route: findings
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 8b852b5e4
summary: Delivery review finds project check failure in hand-rereview.test.mjs from capabilities/ write guard and a variable-shadowing bug in fillApproval
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs` · exit 0 · 0.3 s · expected exit 0
    # Subtest: actions: protectedChanges names the section when it changes
    ok 5 - actions: protectedChanges names the section when it changes
      ---
      duration_ms: 7.981844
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
    # duration_ms 238.887039
- task 2 · `node --test --test-name-pattern="parseParts|checkPlanRefs|capabilities|itemCoverage" tests/govkit/plan.test.mjs` · exit 0 · 0.4 s · expected exit 0
    # Subtest: itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
    ok 7 - itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
      ---
      duration_ms: 1.464928
      type: 'test'
      ...
    1..7
    # tests 7
    # suites 0
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 300.989262
- task 3 · `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: roundsSince: contiguous evidence of one route is one round, across tasks or bases; a review, a separate return or another route counts again
    ok 2 - roundsSince: contiguous evidence of one route is one round, across tasks or bases; a review, a separate return or another route counts again
      ---
      duration_ms: 1.210527
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 181.731524
- task 4 · `node --test --test-name-pattern="raised|Risk|Openness|Reach|record submit" tests/govkit/record.test.mjs` · exit 0 · 4.5 s · expected exit 0
    # Subtest: record submit names Risk, Openness, Reach and Path gap rows with their template instructions
    ok 9 - record submit names Risk, Openness, Reach and Path gap rows with their template instructions
      ---
      duration_ms: 426.138833
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4421.083091
- task 5 · `node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs` · exit 0 · 11.1 s · expected exit 0
    # Subtest: atomic task lifecycle: a new plan with no Write line is refused at plan written, on review-first planning
    ok 9 - atomic task lifecycle: a new plan with no Write line is refused at plan written, on review-first planning
      ---
      duration_ms: 941.545197
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 11077.044707
- task 6 · `node --test --test-name-pattern="simple|governance|restart|itemCovered" tests/govkit/action-corrections.test.mjs` · exit 0 · 30.1 s · expected exit 0
    # Subtest: itemCovered: mechanical item coverage refuses a simple plan outside its item and passes inside it
    ok 15 - itemCovered: mechanical item coverage refuses a simple plan outside its item and passes inside it
      ---
      duration_ms: 1696.959718
      type: 'test'
      ...
    1..15
    # tests 15
    # suites 0
    # pass 15
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 30098.323046
- task 7 · `node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 19.5 s · expected exit 0
    # Subtest: raised simple plan-review packet: the item yes is not a plan approval, and the first review is fresh and whole
    ok 9 - raised simple plan-review packet: the item yes is not a plan approval, and the first review is fresh and whole
      ---
      duration_ms: 2071.613217
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 19477.769538

## Mechanical check
- Size: 12 files changed, +602 -85 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 493.9 s (expected 360 s)
    test at tests/govkit/hand-rereview.test.mjs:617:1
    ✖ atomic mixed execute: a worker task after planner work is not handed across it (2388.145221ms)
      Refusal: plan-invalid (retry-safe): task 1: Write lists "capabilities/notes.md", which is protected and cannot be a write target; task 1: step 1.1 edits capabilities/notes.md, which is not on its Write list; task 2: Write lists "capabilities/notes.md", which is protected and cannot be a write target; task 2: step 2.1 edits capabilities/notes.md, which is not on its Write list. Nothing was committed.
          at refuse (file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/refusal.mjs:6:70)
          at checkPlanWritten (file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/action.mjs:2308:44)
          at routeRun (file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/action.mjs:1789:82)
          at file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/action.mjs:1324:48
          at inCommand (file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/git-store.mjs:29:16)
          at route (file:///tmp/govkit-snapshot-78esuZ/govkit/bin/lib/action.mjs:1324:32)
          at route (file:///tmp/govkit-snapshot-78esuZ/tests/govkit/fixtures.mjs:111:123)
          at checked (file:///tmp/govkit-snapshot-78esuZ/tests/govkit/fixtures.mjs:249:80)
          at buildOpenAndPlan (file:///tmp/govkit-snapshot-78esuZ/tests/govkit/flow.mjs:71:3)
          at built (file:///tmp/govkit-snapshot-78esuZ/tests/govkit/fixtures.mjs:84:36) {
        exit: 1
      }
- Proof lines: task 1 13cea65f1edd; task 2 b2c2d7a5283d; task 3 9d427e29ec31; task 4 cb8aeaefa745; task 5 6b88041e80b0; task 6 3109820ed222; task 7 0e9a27c11f31
- Inputs: version 1 · project 3ecbb6f2ef167c5e6628fa94eefeb15c788a565b6c17385af049677eb4ce28c9 · proof 1 4a6838e3e222a12dffab575ff5720330e20c0db182b004d1b2d6a64e73688379 · proof 2 40d4bc01b8f1aff0b70387ea2a49e35c439232f3f18931a631dfd8bfb9dd459a · proof 3 57b57846c0d602f7e13b7967e71e8283a24f0330f2879706e3dc20e93ed954e0 · proof 4 510feeb88272244a64e6c63cf1aa456ed4f524eda33492d48ed59c6330d2a1ab · proof 5 9d550e39ecfcf2662763d76163ab14ee4a4e3dfc4fa1735d5aaff4140d139712 · proof 6 53a60c5089477e9b72f6370a0ed8460e872dcbfd1d2f4aa47e9246ab0bec8af1 · proof 7 3d49b3dded0e129f77e76ee349e9bab36f6fe24ae0ddf1fff970d2fa85555774
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed
- Checked on: code 52e089884e019776c69d5cbc36593f41bd923e36 · default branch 48af87a7590dfaf5ff973978bc49d52853f6a3a2 · project check failed
flags: project check failed

## What was read and what the check flagged?
Read the mechanical check output, the plan `simple-revision-no-extra-stop`, the wanted item and capabilities (`planning`, `owner-approvals`, `review`, `records`), research reports `#261` and `#262`, evidence entries 3–9, the changed-files list, and the diff in `401de1a5b..8b852b5e4` across all 12 changed code and test files.

The mechanical check flagged `project check failed`: all 7 task proofs passed individually, and no files changed outside task write scopes, but the full project check exited 1 in 493.9 s (over the expected 360 s) because `tests/govkit/hand-rereview.test.mjs:617:1` (`atomic mixed execute: a worker task after planner work is not handed across it`) was refused by the new `capabilities/` Write guard (`Write lists "capabilities/notes.md", which is protected and cannot be a write target`).

## Is each task delivered as planned?
- Task 1 (`govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`): Delivered as planned. `approvedOf` strips `Parts affected` and `Kit text proof` case-insensitively, `revisedShown` renders changed protected sections plus unchanged section names, and the mechanical check proof passed (5 tests, exit 0).
- Task 2 (`govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`): Delivered as planned in `plan.mjs` and its own proof passed (7 tests, exit 0), but enforcing `pathProblem(path, true)` to refuse `capabilities/` Write targets broke existing test fixture(s) that write `capabilities/notes.md` (flagged by the project check failure at `tests/govkit/hand-rereview.test.mjs:617`).
- Task 3 (`govkit/bin/lib/finding.mjs`, `tests/govkit/action-corrections.test.mjs`): Delivered as planned. `roundsSince` groups contiguous same-route `evidence` entries into one round across tasks/summaries/bases while non-evidence entries or different routes start a new round; proof passed (2 tests, exit 0).
- Task 4 (`govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`): Delivered as planned. `analysePlan` applies the raised-simple `asShort`/`raised` relaxation and `wasThere` merge-base check, `planGap` names `Risk`/`Openness`/`Reach`/`Path` rows; mechanical check proof passed (9 tests, exit 0). (Minor note: evidence entry 6 omitted its observed-result line and left the template prompt text, though the mechanical check is the proof of record.)
- Task 5 (`govkit/bin/lib/level.mjs`, `tests/govkit/action-intent.test.mjs`): Delivered as planned. `finish()` clears `reviewFirst` when leaving `review-first` and `setRatings` prints the ask-first switch notice; proof passed (9 tests, exit 0).
- Task 6 (`govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`): Delivered as planned. Simple-plan in-scope revisions avoid a second stop, duplicate governance-ledger approvals are skipped when `wants === 0`, approvals carry across restarts, and `wasThere` + `itemCoverageProblems` are wired into `checkPlanWritten`; proof passed (15 tests, exit 0).
- Task 7 (`govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-rereview.test.mjs`): Almost delivered as planned and its proof passed (9 tests, exit 0), with one bug in `govkit/bin/lib/action.mjs` lines 2228–2229: inside `fillApproval`, `const d = freshPlanDecision(...)` shadows the `{t, d, ...}` parameter, so `${d.file}` in the refusal message evaluates to `undefined`.

## Did anything unplanned change?
No. All 12 changed code and test files are named by their respective tasks (`Changed outside all task write scopes: none`, `Named by a step, and not changed: none`), plus `plans/simple-revision-no-extra-stop/ledger.md` for committed evidence entries 3–9.

## Was every action taken covered by an approval?
none taken: compared every evidence entry's "Actions that needed a yes" (entries 3–9: all `none`) with every task's `Actions:` line (all `none`) and the plan's "Actions that need a yes" (`none`).

## Were the planned tests and documents made?
All planned tests across `plan.test.mjs`, `action-corrections.test.mjs`, `record.test.mjs`, `action-intent.test.mjs`, `check-route.test.mjs`, and `hand-rereview.test.mjs` were written, follow the testing standard (small, in-memory where pure, focused repository tests only where git/route lifecycle is under test), and passed their task proofs. However, the full project check failed because existing fixture(s) in `tests/govkit/hand-rereview.test.mjs` still use `capabilities/notes.md` as a Write target. Planned documentation was `none`, and none was added.

## Is each scenario shown by evidence?
- `planning` R9 ("How a scenario is shown", "A test detail changes"): Shown by the plan's observable scenario table and Task 1 / Task 6 proofs.
- `planning` R9 ("Implementation listings stay outside meaning"): Shown by Task 1 (`approvedOf` / `protectedChanges`) and Task 6 (simple-plan `Parts affected`/`Tasks` revision without a second stop) proofs.
  To check: Edit only `Parts affected` or `Kit text proof` on an approved or simple plan and run `bin/govkit route planning <name> -- "plan written"` (or `--check`) to confirm it proceeds without asking for owner re-approval, while editing a protected section still stops.
- `review` R8 ("A third round", "Every unsupervised retry counts", "The owner answers", "Owner words recorded for another reason", "No separate counter", "Progress survives an answer"): Shown by Task 3 `roundsSince` proofs and existing round-counting tests.
- `review` R8 ("Consecutive execution retries"): Shown by Task 3 `roundsSince` unit tests (multi-task single return = 1 round, interleaved `plan-review` = 2 rounds, two separate returns = 2 rounds, duplicate attempt = no extra round).
  To check: Run `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` and confirm multi-task single-return evidence counts as 1 round while separate returns count as 2.
- Overall delivery verdict cannot pass until the project check failure in `tests/govkit/hand-rereview.test.mjs` and the `fillApproval` shadowing bug are fixed.

## What could be improved
- Project check ran 493.9 s against the 360 s expected time · why: review R4 requires offering a follow-up when the project check runs past its expected time · seen: mechanical check on `simple-revision-no-extra-stop` (493.9 s vs 360 s expected) · for: review

## Findings
- [corrected] Project check failed because existing test fixture(s) in `tests/govkit/hand-rereview.test.mjs` (line 617, `atomic mixed execute: a worker task after planner work is not handed across it`) use `capabilities/notes.md` as a Write target, which Task 2's new `capabilities/` write guard now refuses · evidence: mechanical check output (`tests/govkit/hand-rereview.test.mjs:617:1`, exit 1) · touches: delivery · why: Update test fixture in tests/govkit/hand-rereview.test.mjs to use a non-capabilities Write target in Task 7.
- [corrected] In `fillApproval` (`govkit/bin/lib/action.mjs:2228-2229`), `const d = freshPlanDecision(...)` shadows the parameter `d`, causing the refusal message `${d.file}: the re-check line says "in context"...` to print `undefined` instead of the draft file name · evidence: `govkit/bin/lib/action.mjs:2221-2230` · touches: delivery · why: Rename local variable d in fillApproval in govkit/bin/lib/action.mjs so parameter d.file is not shadowed in Task 7.
- [note] Evidence entry 6 (Task 4) omitted its observed-result line and left the template prompt text in `## Proof observed`, though the mechanical check independently passed Task 4's proof · evidence: `plans/simple-revision-no-extra-stop/ledger.md` entry 6 · touches: delivery

---

entry: 11
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 411568aba
summary: Task 7's unified fresh-plan re-review decision, delta-only revised asks, enforced re-check lines, partly check after a switch to ask-first, and raised-simple plan-review packet are intact; fixed the two delivery-review findings by renaming the shadowed decision variable and changing the mixed-execute test fixture's Write target off capabilities/.
task: 7
outcome: done
worker: tasks-20261214151703 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: Renamed the local `freshPlanDecision` result in `fillApproval` from `d` to `decision` so the refusal message uses the outer `d.file` instead of `undefined`.
- `tests/govkit/hand-rereview.test.mjs`: Changed the `MX` mixed-execute fixture's Write target and step from `capabilities/notes.md` to `new: notes.md`, so it no longer violates the new `capabilities/` write guard while keeping the fixture's behaviour.
- Existing Task 7 implementation remains in place: `freshPlanDecision` is shared by `fillApproval`, `recheckSaid`, `planNeedsFresh`, `checkIndependent`, `handedWork`, and `hand.reviewInputs`; `changedParts` excludes `Parts affected` and `Kit text proof`; revised asks and records use `revisedShown`; `preYes` and related flags respect the current ask-first way; and the tests cover the four re-review decision surfaces, delta-only asks, enforced re-check lines, `partly` check after the switch, and raised-simple plan-review packets.

## Proof observed
`node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` exited 0 with all 9 matching cases passing: passed. The corrected fixture was also checked with `node --test --test-name-pattern="atomic mixed execute" tests/govkit/hand-rereview.test.mjs`, which exited 0 with both matching cases passing: passed.

## Differs from the task
The delivery-review finding only named changing the fixture away from `capabilities/`; the fixture uses `new: notes.md` rather than another existing file because the plan check refuses a Write path not present at HEAD unless marked `new:`.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: delivery-review
record: plan-ledger
plan: simple-revision-no-extra-stop
action: delivery-review
route: findings
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: bc2fa137d
summary: Findings 10.1 and 10.2 are fixed and all 7 task proofs pass, but project check failed in delivery-gates.test.mjs:185 because roundsSince collapses consecutive distinct execute retries of the same task
reviewer: same context · model unknown

## What was corrected
Commit `bc2fa137d` fixed both prior delivery-review findings (10.1: updated `tests/govkit/hand-rereview.test.mjs:617` fixture away from `capabilities/notes.md` to `new: notes.md`; 10.2: renamed shadowed `d` to `decision` in `fillApproval` in `govkit/bin/lib/action.mjs`).

## Checked against
Checked against delivery-review findings 10.1 and 10.2, commit `bc2fa137d`, mechanical check `run 0007-4617b2ed` (all 7 task proofs passed; project check failed at `tests/govkit/delivery-gates.test.mjs:185`), and `tests/govkit/delivery-gates.test.mjs:185-208`.

## Findings
- [corrected] Project check failed in `tests/govkit/delivery-gates.test.mjs:185` (`actual: 1, expected: 2`): `roundsSince` in `govkit/bin/lib/finding.mjs` collapses all contiguous `evidence` entries with the same `findings`/`blocked` route into one round even when a subsequent entry repeats a `task` already seen in that round with a different attempt (`!sameAttempt`, e.g. a second execute route after `planning: corrected`). A repeated `task` with a different attempt must start a new round while distinct tasks in one return and duplicate reports of the same attempt stay one round · evidence: `run 0007-4617b2ed` (`tests/govkit/delivery-gates.test.mjs:185`), `govkit/bin/lib/finding.mjs` · touches: delivery · why: Update roundsSince in govkit/bin/lib/finding.mjs (Task 3) so a repeated task with a different attempt starts a new round while distinct tasks in one return and duplicate reports of the same attempt stay one round.

---

entry: 13
kind: owner-answer
record: plan-ledger
plan: simple-revision-no-extra-stop
action: planning
route: delivery corrected
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: Yes
base: 56e83ea2f
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 2
- entry 10
- entry 12

---

entry: 14
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 7fb99bf0c
summary: roundsSince keeps duplicate reports of one attempt in a round and starts a new round for a repeated task with a different attempt
task: 3
outcome: done
worker: tasks-20261214160329 · deepseek/deepseek-flash

## Done
Updated `govkit/bin/lib/finding.mjs` so `roundsSince` treats contiguous evidence entries of one `findings`/`blocked` route as one round across distinct tasks, keeps duplicate reports of the same task attempt (same task, base and summary) in that round, and starts a new round when a repeated task has a different attempt. Any non-evidence entry still breaks the run, and distinct routes still count separately. Added unit tests in `tests/govkit/action-corrections.test.mjs` covering duplicate same-attempt reports, repeated tasks with a new base or summary, multi-task single returns with differing bases, interleaved `plan-review` between blocked rounds, and separate routed returns.

## Proof observed
- Command: node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs
- Expected: exits 0 with all matching cases passing.
- Result: exits 0, 2 subtests pass, 0 fail.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 7fb99bf0c
summary: Task 5's review-first clearing in finish(), ask-first switch notice in setRatings, and focused tests are already present and pass their proof.
task: 5
outcome: done
worker: tasks-20261214160418 · deepseek/deepseek-flash

## Done
Verified that the task 5 changes are already present in the base revision (delivered in the earlier execute commit): `govkit/bin/lib/level.mjs` `finish()` deletes `reviewFirst` from the start record when the way changes away from `review-first`, alongside `check`; `setRatings` prints the ask-first notice when an open, unapproved `review-first` plan switches to `ask-first`; and `tests/govkit/action-intent.test.mjs` contains the focused test `raising openness on an unapproved review-first plan clears reviewFirst and says the plan is now ask-first`. No new edits were needed; nothing was committed.

## Proof observed
- Command: node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs
- Expected: exits 0 with all matching cases passing.
- Result: exits 0, 9 matching cases pass, 0 fail.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
authority: none needed
base: 7fb99bf0c
summary: Updated check-route.test.mjs:238 assertion to match wants===0 skipping governance-ledger.approval.md
task: 7
outcome: done
worker: same context · antigravity · gemini-4-neon · low

## Done
- `tests/govkit/check-route.test.mjs`: Updated line 238 in `an owner route records unchanged drafts; tasks and withdraw are not compared` to expect `['plan-ledger.approval.md', 'plans/p1/plan.md (Meaning)']` now that `wants === 0` intentionally skips collecting `governance-ledger.approval.md`.

## Proof observed
- `node --test --test-name-pattern="an owner route records unchanged drafts" tests/govkit/check-route.test.mjs` exited 0 (pass 1, fail 0).

## Differs from the task
none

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
plan: simple-revision-no-extra-stop
action: delivery-review
route: findings
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: none needed
base: 1391e737c
summary: Merge with main (f3a7f7148, 1391e737c) invalidated pre-merge evidence for tasks 3, 5, 7; re-recording evidence on the merged tree.
reviewer: same context · model unknown

## What was corrected
- Merged `main` into `change/simple-revision-no-extra-stop` (`f3a7f7148`) to resolve a merge conflict in `tests/govkit/record.test.mjs`, and updated one assertion for the trimmed ratings template instruction (`1391e737c`).

## Checked against
- `run 0010-8e0a6305` at `1391e737c` (passed all 7 task proofs and full project check).

## Findings
- [corrected] Merging main (f3a7f7148, 1391e737c) changed the code tree after execute: delivered (478fee732), so repairFreshness requires fresh evidence entries for tasks 3, 5, 7 on the merged tree · evidence: route delivery-review passed refused with repair-outstanding · touches: delivery · why: Re-record evidence for tasks 3, 5, 7 on the merged tree (1391e737c) where delivery check 0010-8e0a6305 already passed all 7 task proofs and the full suite.

---

entry: 18
kind: evidence
record: plan-ledger
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: none needed
base: 0a2645e4b
summary: task 3: Key execution-findings rounds to routed return events (verified on merged tree)
task: 3
outcome: done
worker: this session

## Done
- Confirmed Task 3's `roundsSince` changes in `govkit/bin/lib/finding.mjs` and `tests/govkit/action-corrections.test.mjs` remain intact and passing after merging `main` (`f3a7f7148`, `1391e737c`).

## Proof observed
- Mechanical check `0010-8e0a6305` on `1391e737c` ran `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` (exit 0, 2/2 passing) and the full project suite (exit 0) — passed.

## Differs from the task
no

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: none needed
base: 0a2645e4b
summary: task 5: Allow unapproved review-first plans to switch to ask-first when openness rises (verified on merged tree)
task: 5
outcome: done
worker: this session

## Done
- Confirmed Task 5's changes in `govkit/bin/lib/level.mjs` and `tests/govkit/action-intent.test.mjs` remain intact and passing after merging `main` (`f3a7f7148`, `1391e737c`).

## Proof observed
- Mechanical check `0010-8e0a6305` on `1391e737c` ran `node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs` (exit 0, 9/9 passing) and the full project suite (exit 0) — passed.

## Differs from the task
no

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
plan: simple-revision-no-extra-stop
action: execute
route: delivered
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: none needed
base: 0a2645e4b
summary: task 7: Unify fresh-plan re-review decision and render delta-only revised asks (verified on merged tree)
task: 7
outcome: done
worker: this session

## Done
- Confirmed Task 7's changes in `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/check-route.test.mjs`, and `tests/govkit/hand-rereview.test.mjs` remain intact and passing after merging `main` (`f3a7f7148`, `1391e737c`).

## Proof observed
- Mechanical check `0010-8e0a6305` on `1391e737c` ran `node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` (exit 0, 9/9 passing) and the full project suite (exit 0) — passed.

## Differs from the task
no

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
plan: simple-revision-no-extra-stop
action: delivery-review
route: passed
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: none needed
base: 5ecc0b25d
summary: Delivery passed: all 7 task proofs and the full 1204-test project check pass at 5ecc0b25d (merged cleanly with main).
reviewer: same context · model unknown

## Proofs run
- task 1 · `node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs` · exit 0 · expected exit 0
- task 2 · `node --test --test-name-pattern="parseParts|checkPlanRefs|capabilities|itemCoverage" tests/govkit/plan.test.mjs` · exit 0 · expected exit 0
- task 3 · `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` · exit 0 · expected exit 0
- task 4 · `node --test --test-name-pattern="raised|Risk|Openness|Reach|record submit" tests/govkit/record.test.mjs` · exit 0 · expected exit 0
- task 5 · `node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs` · exit 0 · expected exit 0
- task 6 · `node --test --test-name-pattern="simple|governance|restart|itemCovered" tests/govkit/action-corrections.test.mjs` · exit 0 · expected exit 0
- task 7 · `node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · expected exit 0

## Mechanical check
- Size: 12 files changed, +662 -101 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 426.9 s (expected 360 s); 1204 tests
- Inputs: version 1 · project 1f5d131b205af7cf434c3464bc6f4e380f967b468ccd3b55a02ff1976635c3a9 · proof 1 265bc8bab6fa6369b7e3149a93dc9a7a58de60320fe08c5a0de8ee0f1341b80a · proof 2 7a13f0bb7d01838ff6beb8800ef70d02e51203ebfe681225ff83cd7cbd4cdfc5 · proof 3 0f4736c74f725245e72535c5a65da62246365a208e62df387931f39cb1fb6eec · proof 4 d8fb12523aa848a54d1f91b60227eb093bc327077a6af587b8b2b072ac6667ac · proof 5 c1ac3e29ef69bda2321f155cd4d36416d170e3b6fd1d59eebb3385791db60e38 · proof 6 594ffd341a2876f11647f5e645b8aa7f9d1514ede0bbec3c1e89521dc3a39bfe · proof 7 da2a156894928c35ec00acd260cc1ddb8d07ca24032583121f217e9d9f4c822e
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed
- Checked on: code 1a86743c80075f335570a2aab1b811d815b8f7b8 · default branch f19a118115f975788d2858e39984081072148350 · project check passed

## What was read and what the check flagged?
Read the mechanical check (`run 0010-8e0a6305`, reused at `5ecc0b25d`), the plan, all evidence entries including fresh entries for Tasks 3, 5, and 7 on the merged tree, and the changed files. The check flagged only that the project suite ran long (426.9 s vs 360 s expected, already offered as a follow-up) and no code or scope issues.

## Is each task delivered as planned?
Yes: all 7 tasks are delivered as planned, with all 7 task proofs and all 1204 project tests passing, and all prior findings (10.1, 10.2, 12.1, 17.1) resolved.

## Did anything unplanned change?
No: `Changed outside all task write scopes: none`, `Named by a step, and not changed: none`.

## Was every action taken covered by an approval?
Yes: none taken outside the change's own branch and the project's publishing setting.

## Were the planned tests and documents made?
Yes: all planned unit and integration tests in `tests/govkit/` were added and pass; no kit-text documents needed changes.

## Is each scenario shown by evidence?
Yes: every scenario in item `simple-revision-no-extra-stop` is covered by the passing task proofs and full 1204-test suite.

## What could be improved
- Merging `main` during `delivery-review` to resolve a conflict should not trip `repair-outstanding` when a fresh `deliver-check` has already passed on the merged tree (`govkit/bin/lib/deliver.mjs`).

## Findings
none

---

entry: 22
kind: completion
record: plan-ledger
plan: simple-revision-no-extra-stop
action: completion
route: accepted
date: 2026-12-14
session: d53af222-c558-4ae0-8a6b-896032d6d81c
authority: yes
base: 890be34b5
summary: accepted: Separates implementation listings (`Parts affected` and `Kit text proof`) from owner-approved meaning so updating file lists or proof rows during exec
outcome: accepted


## Scenarios
- simple-revision-no-extra-stop · The meaning is measured by what the owner will observe · How a scenario is shown: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · The meaning is measured by what the owner will observe · A test detail changes: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · The meaning is measured by what the owner will observe · Implementation listings stay outside meaning: confirmed by owner · observed: not observed: yes
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · A third round: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · Every unsupervised retry counts: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · The owner answers: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · Owner words recorded for another reason: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · No separate counter: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · Consecutive execution retries: confirmed by owner · observed: not observed: yes
- simple-revision-no-extra-stop · After two rounds of findings the owner is asked · Progress survives an answer: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.

## Waived
none

## Follow-ups raised
- `reduce-information-shown-to-the-owner-at-20261214` (owner-approvals, open)
- `decompose-multi-guard-tasks-into-smalles-20261214` (planning, open)
- `project-check-ran-493-9-s-against-the-36-20261214` (review, open)
- `allow-govkit-to-recover-or-clear-a-deliv-20261214` (review, open)
- `populate-code-onto-and-inputs-on-reused-20261214` (review, dropped — already fixed in `all-failing-tests-visible`)

## Not accepted
none

## Integrated
- Merged: 890be34b5 (change/simple-revision-no-extra-stop) into main
- planning: changed R9 · The meaning is measured by what the owner will observe
- review: changed R8 · After two rounds of findings the owner is asked
- Items delivered: simple-revision-no-extra-stop
