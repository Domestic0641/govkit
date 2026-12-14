# Plan: simple-revision-no-extra-stop

Items: simple-revision-no-extra-stop
Risk: middle: Narrows owner-stop and meaning-change guards across six core govkit/bin/lib modules; reversible in git, with regressions caught by focused tests and next governed runs.
Openness: middle: Allows clear design choices on splitting implementation listings from protected meaning and rendering delta-only revised asks.
Reach: high: Touches six core planning, routing, and review modules (plan.mjs, action.mjs, finding.mjs, hand.mjs, record-cmd.mjs, level.mjs) used by every governed change.

## Executive summary
- Separates implementation listings (`Parts affected` and `Kit text proof`) from owner-approved meaning so updating file lists or proof rows during execution does not trigger a spurious owner re-approval.
- Keeps simple-plan in-scope revisions to one owner stop and skips minting a duplicate governance-ledger approval entry when the item approval is already committed, while still stopping on rating raises, restricted actions, direct requirement edits, or out-of-scope changes.
- Counts one execution-findings routed return as a single round toward the two-round owner stop regardless of how many task evidence entries it files, while still counting distinct unsupervised retries together.
- Unifies the fresh-plan re-review decision across approval checks, owner ask text, hand-over, and verdict, and renders revised-meaning asks as changed-section deltas instead of reprinting the whole plan.
- Fixes related planning and revision guards: switching an unapproved review-first plan to ask-first when openness rises, preserving recorded approvals across action restarts, catching tasks that hand-edit capability files, fixing `parseParts` backticked commands and already-deleted path refs, aligning raised-simple submit checks and `Risk`/`Openness`/`Reach` rows, and checking simple-plan item coverage mechanically.
- Leaves out automatic in-place selection, fresh delivery-reviewer rules, failing-test-name formatting across checks, retrospective second-yes counting, cheaper-planner ask redesign, and executor retry tier escalation.

## Parts affected
- `govkit/bin/lib/plan.mjs`: Split implementation listings (`Parts affected`, `Kit text proof`) out of protected-meaning comparison; fix `parseParts` backticked-command parsing; allow `checkPlanRefs` to accept paths deleted/moved by completed tasks; refuse tasks whose Write list hand-edits `capabilities/` files; add mechanical simple-plan item-coverage check; support section-delta rendering for revised asks · used by: `action.mjs`, `record-cmd.mjs`, `hand.mjs`, `deliver.mjs`, and all governed planning/review commands
- `govkit/bin/lib/action.mjs`: Allow simple-plan in-scope revisions without a second owner stop and skip duplicate governance-ledger approval entries when item approval is already committed; carry recorded approvals across action restarts; unify fresh-plan re-review decision across `fillApproval`, `recheckSaid`, and `planNeedsFresh`; render delta-only revised asks; allow unapproved review-first plans to switch to ask-first when openness rises · used by: `govkit start`, `govkit route`, and every governed stage transition
- `govkit/bin/lib/finding.mjs`: Key execution-findings round counting in `roundsSince` to routed return events/commits rather than per-task evidence entries or identical-attempt adjacency · used by: `action.mjs` and delivery/execution retry stops
- `govkit/bin/lib/hand.mjs`: Consume the single unified fresh-plan re-review decision in `reviewInputs` and pin raised-simple plan-review packets · used by: `govkit hand` and plan-review hand-overs
- `govkit/bin/lib/record-cmd.mjs`: Apply the raised-simple relaxation in `analysePlan`/`dueOf` on `record submit` and name `Risk`/`Openness`/`Reach` in `planGap` record-check rows · used by: `govkit record submit`
- `govkit/bin/lib/level.mjs`: Support transitioning an unapproved review-first plan to ask-first when openness is raised · used by: `govkit level`
- `tests/govkit/`: Add focused unit and integration tests for protected-meaning splits, simple-plan revision routing, duplicate governance-ledger prevention, restart approval preservation, routed-return round counting, unified fresh re-review decisions, delta-only revised asks, review-first-to-ask-first switching, `parseParts`, deleted-path refs, direct requirement-edit refusal, and raised-simple submit/packet checks · used by: `npm test` and `govkit deliver-check`
- Evidence read: Research reports `#261` and `#262` (traced all 16 taken-up follow-ups and 8 candidate groups against `main` at `48af87a75`, `govkit/text-limits.txt`, and existing test files), wanted item `simple-revision-no-extra-stop`, and Phase 1 governance ledger approval.

## Actions that need a yes
- none: all work is local to the change branch and tests; no restricted action (outside-branch deletion, other-project write, push/publish outside normal merge, software install, Windows host action, or production change) is needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Meaning boundary | `plan.mjs`, `action.mjs` | `Parts affected` and `Kit text proof` become implementation listings outside protected meaning; observable sections, items, ratings, decisions, and restricted actions stay protected |
| Simple-plan revisions | `action.mjs`, `plan.mjs` | In-scope edits to `Parts affected` or `Tasks` proceed without a second owner stop or duplicate governance-ledger entry; rating raises, restricted actions, requirement edits, and out-of-scope changes still stop |
| Round counting | `finding.mjs` | `roundsSince` counts one round per routed execution-findings return commit instead of one per task evidence entry |
| Plan re-review & revised ask | `action.mjs`, `hand.mjs`, `plan.mjs` | One enforced re-review decision feeds approval check, ask text, hand-over, and verdict; revised asks show only changed protected-meaning sections |
| Plan checks & restarts | `plan.mjs`, `action.mjs`, `record-cmd.mjs`, `level.mjs` | Fix `parseParts`, deleted-path refs, direct `capabilities/` write refusal, review-first-to-ask-first switching, restart approval carry, raised-simple `analysePlan`, and `Risk`/`Openness`/`Reach` gap rows |

## Kit text proof
not applicable: no kit text changes

## Simpler alternatives considered
- Exempting only `Parts affected` and leaving `Kit text proof` inside protected meaning was rejected because adding or trimming a proof row during execution triggers the exact same spurious owner stop.
- Keeping separate re-review checks in `action.mjs` and `hand.mjs` and only patching the wording in `recheckSaid` was rejected because the two code paths can still disagree on fresh vs. in-context review.
- Reprinting the full plan on a revised-meaning ask with a "What changed" header was rejected because the owner still has to scan unchanged sections to verify what actually moved.

## Decisions

### Protected meaning vs. implementation listings
- **Ask:** Should `Parts affected` and `Kit text proof` be treated as implementation listings outside owner-approved meaning (so updating them alone needs no owner re-approval), while keeping all other Meaning sections protected?
- **Choice:** Treat `Parts affected` and `Kit text proof` as implementation listings outside protected meaning; keep `Executive summary`, `Actions that need a yes`, `What changes where`, `Simpler alternatives considered`, `Decisions`, `Risks and assumptions`, `How each scenario is shown`, `Not included`, `Items`, and ratings protected.
- **Why:** File lists and kit-text proof rows routinely shift when a fix-up task or test fixture is added during execution, without changing what the owner observes or approved; kit-text byte limits remain enforced by checks and at acceptance.
- **Rejected:** Exempting `What changes where` as well (it holds the concrete interface/schema the owner is most likely to correct) or exempting only `Parts affected` (leaves proof-row edits causing the same spurious stop).

### Delta-only revised-meaning asks
- **Ask:** On a revised-meaning ask, should the kit show only the changed protected-meaning sections (listing unchanged sections by name) instead of reprinting the whole plan?
- **Choice:** Render only the changed protected-meaning sections, any new or changed owner decisions and restricted actions, and the enforced re-check decision, with unchanged sections noted by name and the full plan shown on request.
- **Why:** Keeps revised asks short, plain, and focused on what the owner is actually deciding again.
- **Rejected:** Showing a raw line-by-line diff (hard to read in plain words) or reprinting the whole plan (buries the actual change).

### Execution-findings round key
- **Choice:** Key execution-findings rounds in `roundsSince` to the routed return event/commit rather than adjacent identical evidence entries.
- **Why:** One execution-findings route returning multiple tasks is a single cycle, whereas interleaving a recovery hand or returning distinct tasks in one commit currently inflates the round count and triggers premature owner stops.
- **Rejected:** Loosening the adjacency deduplication key (still breaks when a recovery hand sits between entries or when task summaries differ).

### Single enforced fresh-plan re-review decision
- **Choice:** Compute one shared decision function used by `fillApproval`, `recheckSaid`, `planNeedsFresh`, and `reviewInputs`: default to in-context re-check when answering findings with at most half of protected meaning replaced; require a fresh reviewer when over half is replaced, on first review after a rating raise, or when a revision goes beyond findings/owner direction (with a recorded reason naming what goes beyond).
- **Why:** Eliminates mismatches where the owner is told "in context" while hand-over launches a fresh reviewer, or where an unchecked draft line forces a fresh review on a small edit.
- **Rejected:** Keeping separate threshold and text checks in `action.mjs` and `hand.mjs`.

## Risks and assumptions
- Assumes: No kit-text file edits are needed because all 16 taken-up follow-ups and both requirement changes are enforced in code (`govkit/bin/lib/*.mjs`) without contradicting existing cards or rules (checked: `#261`, `#262`).
- Assumes: `main` remains at `48af87a75` with no conflicting changes to `plan.mjs`, `action.mjs`, `finding.mjs`, `hand.mjs`, or `record-cmd.mjs` (checked: `git log -n 1 main`).
- Risk: Narrowing protected-meaning checks could let a real meaning change slip past without owner approval → Mitigated by keeping every observable section, rating, item, decision, and restricted action in the protected set and adding focused regression tests for both allowed and refused revisions.
- Risk: Changing round counting in `finding.mjs` could under-count distinct unsupervised retries → Mitigated by keying to routed return commits and testing multi-task single-return vs. two-separate-return vs. interleaved-recovery cases.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| simple-revision-no-extra-stop | The meaning is measured by what the owner will observe | How a scenario is shown | Each scenario in the plan's meaning describes what the owner will observe, naming no test, file, or command. | proof |
| simple-revision-no-extra-stop | The meaning is measured by what the owner will observe | A test detail changes | Updating a test or other implementation detail during execution proceeds without stopping to ask the owner to re-approve the meaning. | proof |
| simple-revision-no-extra-stop | The meaning is measured by what the owner will observe | Implementation listings stay outside meaning | Amending affected file lists or kit-text proof rows without changing observable behavior, items, scenarios, exclusions, owner decisions, or restricted actions proceeds without an owner stop, while changing any protected part still stops. | owner |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | A third round | After two unsupervised rounds of findings since the owner last answered, a third send-back is refused and the planner shows what keeps failing and asks how to go on. | proof |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | Every unsupervised retry counts | Plan-review findings, delivery-review findings, and blocked retries all count together toward the same two-round stop. | proof |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | The owner answers | Recording the owner's answer at a stop resets the round count from that answer. | proof |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | Owner words recorded for another reason | Recording owner words for another reason than answering a stop does not reset the round count. | proof |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | No separate counter | The round count is derived directly from the change's committed records with no separate counter stored. | proof |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | Consecutive execution retries | Returning several tasks in one execution-findings route counts as one round, duplicate reports of one attempt do not count twice, and a second separate return counts as a second round. | owner |
| simple-revision-no-extra-stop | After two rounds of findings the owner is asked | Progress survives an answer | A subsequent correction shows what changed, what recurred, and why the earlier try fell short across answers and restarts, and a third correction or stalled repeat requires a recorded cause assessment and changed approach or stops for direction. | proof |

## Not included
- Automatically selecting done-in-place work or scoped owner waivers (covered by `automatic-in-place`).
- Changing fresh delivery-reviewer rules or showing all failing test names across delivery/merge/release checks (covered by or sequenced with `verification-integrity`).
- Counting how often a plan review sends an approved plan back for a second yes (`count-how-often-a-plan-review-sends-an-a-20261207` left open apart).
- Redesigning or suppressing cheaper-planner model offers in asks (`the-offer-of-a-cheaper-planner-is-put-as-20261208` left open apart).
- Changing executor retry tier escalation policy above `executor` (`on-retry-move-up-a-profile-tier-instead-20261214` left open apart).

## Research relied on
- `#261`: Traced all 12 already-taken follow-ups and 8 candidate groups to their exact seams on `main` at `48af87a75` and established the fit and overlap boundaries with other open items.
- `#262`: Classified remaining open follow-ups for the touched capabilities, verified `govkit/text-limits.txt` has zero headroom, and mapped disjoint module boundaries for mechanical-loop task slicing.

## Tasks

### Tests
- `tests/govkit/plan.test.mjs`: protects excluding `Parts affected` and `Kit text proof` from `approvedOf` and rendering section-delta revised asks · risk: an edit to `approvedOf` or `revisedShown` re-includes implementation listings or drops changed sections · cheapest faithful test: in-memory unit tests on `plan.mjs` exports with no git setup · written by Task 1.
- `tests/govkit/plan.test.mjs`: protects `parseParts` ignoring backticked commands, `checkPlanRefs` accepting branch-deleted/moved paths via `wasThere`, `pathProblem` refusing `capabilities/` writes while allowing reads, and `itemCoverageProblems` catching item/requirement/part mismatches · risk: regex or guard regressions breaking plan checks · cheapest faithful test: in-memory unit tests with stub predicates · written by Task 2.
- `tests/govkit/action-corrections.test.mjs`: protects `roundsSince` counting one round per routed execution-findings return commit (multi-task single return = 1, interleaved recovery = 1, two separate returns = 2) · risk: adjacency-only dedupe returning and causing premature owner stops · cheapest faithful test: pure unit tests on ledger text in `finding.mjs` · written by Task 3.
- `tests/govkit/record.test.mjs`: protects raised-simple relaxation in `analysePlan` and named `Risk`/`Openness`/`Reach` rows in `planGap` · risk: `record submit` refusing a raised-simple plan or collapsing rating errors into `(the draft)` · cheapest faithful test: focused `record submit` tests in existing `record.test.mjs` · written by Task 4.
- `tests/govkit/action-intent.test.mjs`: protects clearing persisted `reviewFirst` and announcing ask-first switch when openness rises on an unapproved review-first plan · risk: stale `reviewFirst` flag bypassing owner approval after openness rises · cheapest faithful test: focused `level()` test beside existing rating-raise pins · written by Task 5.
- `tests/govkit/action-corrections.test.mjs`: protects simple-plan in-scope revisions without a second owner stop, skipping duplicate governance-ledger approvals, preserving recorded approvals across `--fresh`/action restarts, and mechanical `itemCovered` checks · risk: spurious owner stops, duplicate ledger entries, or dropped approvals on restart · cheapest faithful test: focused route/start tests in existing `action-corrections.test.mjs` · written by Task 6.
- `tests/govkit/check-route.test.mjs` and `tests/govkit/hand-rereview.test.mjs`: protects the unified fresh-plan re-review decision across approval, ask text, hand-over, and verdict, delta-only revised-meaning asks, `partly` check after review-first-to-ask-first switch, and raised-simple plan-review packets · risk: ask text disagreeing with hand-over or full plan reprinting on revision · cheapest faithful test: focused route and packet tests in existing files · written by Task 7.

### Documentation
- none: all changes are internal kit enforcement and ask rendering under existing documented requirements (`planning` R9 and `review` R8, applied to `capabilities/` at completion); no user-facing documentation or policy outside the requirements changes.

### 1. Exclude implementation listings from approval fingerprint and add revised-ask delta helper
Realizes: The meaning is measured by what the owner will observe
Write: `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/plan.mjs`: Strip `Parts affected` and `Kit text proof` sections (case-insensitively) inside `approvedOf` so updating them alone does not move the approval fingerprint, while keeping non-empty `approvedOf` for simple plans and leaving `checkPlan`/`dueOf` requiredness unchanged.
- 1.2 `govkit/bin/lib/plan.mjs`: Add exported pure helper `revisedShown(was, now, opts)` that renders only the changed protected-meaning sections, lists unchanged protected sections by name, and includes any new or changed owner decisions, restricted actions, and kit-size growth.
- 1.3 `tests/govkit/plan.test.mjs`: Add unit tests verifying `approvedOf` ignores `Parts affected` and `Kit text proof` edits while still changing on protected sections, and verifying `revisedShown` outputs only changed sections plus unchanged section names.
Proof: `node --test --test-name-pattern="approvedOf|revisedShown|protectedChanges" tests/govkit/plan.test.mjs` exits 0 with all matching cases passing.
Where: a worker
Profile: cheap-executor: pure functions and in-memory unit tests in plan.mjs with a direct command proof.

### 2. Fix parseParts, deleted-path refs, capabilities write guard, and item-coverage helper
Realizes: The meaning is measured by what the owner will observe
Write: `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/plan.mjs`: Update `parseParts` so a multi-word backticked span contributes parts only when every word matches `PATH` (requiring a `/` or dotted file extension) or a trailing `/` for folders, preventing command spans like `` `govkit rule ratings` `` from yielding bare directory parts.
- 2.2 `govkit/bin/lib/plan.mjs`: Add optional `wasThere = () => false` predicate to `checkPlanRefs` and consult it wherever `!has(p)` is refused so revisions can cite paths deleted or moved by completed tasks.
- 2.3 `govkit/bin/lib/plan.mjs`: Refuse `capabilities/` targets in `pathProblem(path, true)` (for `Write` lists) while keeping `Read` of `capabilities/` allowed.
- 2.4 `govkit/bin/lib/plan.mjs`: Add exported pure helper `itemCoverageProblems({startedItems, plan, items})` checking item-id equality, requirement coverage, and write-within-parts containment.
- 2.5 `tests/govkit/plan.test.mjs`: Add unit tests for `parseParts` command spans, `checkPlanRefs` `wasThere`, `capabilities/` Write refusal vs. Read allowed, and `itemCoverageProblems`.
Proof: `node --test --test-name-pattern="parseParts|checkPlanRefs|capabilities|itemCoverage" tests/govkit/plan.test.mjs` exits 0 with all matching cases passing.
Where: a worker
Profile: cheap-executor: pure validation helpers and in-memory unit tests in plan.mjs with a direct command proof.

### 3. Key execution-findings rounds to routed return events
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/finding.mjs`, `tests/govkit/action-corrections.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/finding.mjs`: Update `roundsSince(text)` so contiguous `evidence` entries with the same `findings`/`blocked` route count as one round regardless of distinct `task`, `summary`, or `base` (broken by any non-evidence entry such as `plan-review`), while distinct routed returns or blocks count together and duplicate reports of one attempt never count twice.
- 3.2 `tests/govkit/action-corrections.test.mjs`: Add unit tests for `roundsSince` covering multi-task single-return (including differing `base` commits) = 1 round, interleaved `plan-review` separating two `blocked` rounds = 2 rounds, and two separate routed returns = 2 rounds, keeping existing restart and unparseable-ledger tests passing.
Proof: `node --test --test-name-pattern="roundsSince" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
Where: a worker
Profile: cheap-executor: single pure function and unit tests in finding.mjs with a direct command proof.

### 4. Apply raised-simple relaxation and named rating rows in record-cmd
Realizes: The meaning is measured by what the owner will observe
Write: `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/plan.mjs`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/record-cmd.mjs`: In `analysePlan`, detect a simple plan raised off-path from git (`readAt`/`trailersWhere` with no import cycle to `action.mjs`) and apply the `asShort`/`raised:true` relaxation so `record submit` matches `checkPlanWritten`.
- 4.2 `govkit/bin/lib/record-cmd.mjs`: In `planGap`, add named branches for `Risk`, `Openness`, `Reach`, and `Path` before the `(the draft)` fallback so each factor renders its own named row and template instruction.
- 4.3 `govkit/bin/lib/record-cmd.mjs`: Wire the branch-deleted/moved `wasThere` predicate (paths removed/renamed since merge-base) into `checkPlanRefs` in `analysePlan`.
- 4.4 `tests/govkit/record.test.mjs`: Add tests for raised-simple `record submit` relaxation and named `Risk`/`Openness`/`Reach` gap rows.
Proof: `node --test --test-name-pattern="raised|Risk|Openness|Reach|record submit" tests/govkit/record.test.mjs` exits 0 with all matching cases passing.
Where: a worker
Profile: cheap-executor: bounded record-cmd.mjs fixes and focused tests with a direct command proof.

### 5. Clear persisted reviewFirst and announce ask-first switch in level
Realizes: The meaning is measured by what the owner will observe
Write: `govkit/bin/lib/level.mjs`, `tests/govkit/action-intent.test.mjs`
Read: `govkit/bin/lib/plan.mjs`
Mechanical: eligible
Actions: none
- 5.1 `govkit/bin/lib/level.mjs`: In `finish()`, when `follows(before).way !== follows(after).way` and the new way is not `review-first`, delete `reviewFirst` from the start record alongside `check`.
- 5.2 `govkit/bin/lib/level.mjs`: In `setRatings`, when an unapproved review-first plan switches to ask-first at open stage, print a clear note that the plan is now ask-first and must be put to the owner before review.
- 5.3 `tests/govkit/action-intent.test.mjs`: Add a test verifying that raising openness on an unapproved review-first plan clears `reviewFirst` and prints the ask-first notice.
Proof: `node --test --test-name-pattern="review-first|ask-first|level" tests/govkit/action-intent.test.mjs` exits 0 with all matching cases passing.
Where: a worker
Profile: cheap-executor: small bounded edit in level.mjs and focused test with a direct command proof.

### 6. Simple-plan revisions, duplicate governance skip, restart approval carry, and item-coverage check
Realizes: The meaning is measured by what the owner will observe; After two rounds of findings the owner is asked
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/target.mjs`
Mechanical: ineligible: coordinates multiple routing, governance-ledger, and start-record guards in action.mjs
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: Allow simple-plan in-scope revisions to `Parts affected` or `Tasks` to proceed without a second owner stop when `onlyItemYes` holds and no protected meaning changed, while still stopping on rating raises, restricted actions, drafted item changes, or item-coverage failures.
- 6.2 `govkit/bin/lib/action.mjs`: Skip (or refuse) collecting `governance-ledger.approval.md` on `plan written` when `wants === 0` (nothing in items or purposes was drafted), while still requiring and committing it when `wants > 0` so real Phase 2 item revisions are always recorded.
- 6.3 `govkit/bin/lib/action.mjs`: Preserve recorded approvals (`approved`, `yesFor`, `yesItem`, `reviewFirst`, `check`, `itemYes`) in `startRun` whenever `prior.target === t.label` across `--fresh` and action switches, without resurrecting fields deliberately cleared by `openRun`.
- 6.4 `govkit/bin/lib/action.mjs`: Wire `wasThere` (branch deletions/moves) and `itemCoverageProblems` into `checkPlanWritten`, refusing mechanical item-coverage failures while keeping prose comparison on `compare-with-item`.
- 6.5 `tests/govkit/action-corrections.test.mjs`: Add tests for simple-plan Parts/Tasks revision without a second stop, single governance-ledger entry on repeated simple `plan written`, approval preservation across `--fresh`/action restarts, and mechanical `itemCovered` refusal/pass.
Proof: `node --test --test-name-pattern="simple|governance|restart|itemCovered" tests/govkit/action-corrections.test.mjs` exits 0 with all matching cases passing.
Where: a worker

### 7. Unify fresh-plan re-review decision and render delta-only revised asks
Realizes: The meaning is measured by what the owner will observe; After two rounds of findings the owner is asked
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/lib/plan.mjs`
Mechanical: ineligible: spans action.mjs and hand.mjs with cross-surface re-review and delta-ask contracts
Actions: none
- 7.1 `govkit/bin/lib/action.mjs`: Extract one enforced `freshPlanDecision` helper and use it in `fillApproval` (refusing contradictory draft `re-check:` lines), `recheckSaid`, `planNeedsFresh`, `checkIndependent`, and `handedWork`.
- 7.2 `govkit/bin/lib/hand.mjs`: Use the same `freshPlanDecision` in `reviewInputs` so packet generation, approval check, ask text, and verdict always agree, and pin raised-simple plan-review packets.
- 7.3 `govkit/bin/lib/action.mjs`: Filter `Parts affected` and `Kit text proof` out of `changedParts`; compose `revisedShown` in `fillApproval` (when `revised`), `fingerprints()`, and `putToOwner0`/`shownBlock` so checked, shown, and recorded text match; and update `preYes` (and `deferredItems`/`ownerless`/`stopped`/`partly`) so an opened unapproved plan whose current `follows(planNow()).way === 'ask-first'` stops for the owner before review and allows `partly` meaning-only `--check`.
- 7.4 `tests/govkit/check-route.test.mjs`: Add tests covering delta-only revised asks, enforced re-check lines, and `partly` check after a review-first-to-ask-first switch.
- 7.5 `tests/govkit/hand-rereview.test.mjs`: Add tests covering all four re-review decision surfaces (<=half in-context, >half fresh, first-after-raise fresh, beyond-findings fresh) and pinning raised-simple plan-review packets.
Proof: `node --test --test-name-pattern="revised|re-check|fresh|raised" tests/govkit/check-route.test.mjs tests/govkit/hand-rereview.test.mjs` exits 0 with all matching cases passing.
Where: a worker
