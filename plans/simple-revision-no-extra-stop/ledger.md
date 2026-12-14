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
