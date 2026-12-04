# Plan ledger: owner-facing-approvals

---

entry: 1
kind: approval
record: plan-ledger
plan: owner-facing-approvals
action: planning
route: plan written
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Appprve
base: b80a089d0
summary: The meaning of plan owner-facing-approvals approved from a plain summary, with the constitution wording shown whole.
approved: meaning

## Approved
The Meaning part of the plan at this commit, for the items it names. The
owner was shown this summary, and the constitution wording of the
"Shown to the owner" line whole:

**What will be built**
- *Approvals as plain summaries.* The planning card asks for the intent and the meaning in the form you just approved. Both approval records gain a section that quotes the summary you saw and what was cut.
- *"Approve and plan now" becomes a real route.* It records the intent and goes straight on to the meaning in the same session, with no restart.
- *Approved means shown.* The check I run before asking you stores a fingerprint of each draft. Your approval is refused if a draft changed since, or if no check was run. For the plan, only its meaning is compared, because the tasks are written after your yes. Withdrawing is never refused.
- *Planning asks less.* There's no say-back unless the request is unclear. Only the capabilities the request needs are proposed, and a new one only when no existing one fits, saying why. "Measured by" describes what you will see. A test that has to change is fixed as implementation, without stopping you.
- *Fresh workers by default.* The plan's "Independent review" line defaults to yes. "No" must say why the change is a small, bounded, low-risk edit. Tasks go to a worker unless their Where line gives that reason.

**Constitution changes:** clauses 9, 11, 12, 13 and 14, and one definition, exactly as in the meaning's "Shown to the owner" line.

**What a yes sets going:** I write the tasks, all handed to workers. A fresh worker reviews the plan, workers do the tasks, and a fresh worker reviews the delivery. Then you accept or not. Budget: about $5 for the whole change.

**What I cut:** a new name for the review line; checking the Where line by command (the review judges it); the acceptance ask at completion; and the follow-ups already left open at the intent.

## What changed
first approval

## Follow-ups read
Taken up as at the intent approval (ledger on the records branch): nine
follow-ups by the three items. Left: the other open follow-ups, none of
which bears on these items beyond what the Leaves out line names.

---

entry: 2
kind: plan-review
record: plan-ledger
plan: owner-facing-approvals
action: plan-review
route: findings
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 515fd0f9c
summary: The meaning is sound and delivers its three items, but the tasks do not yet deliver it: the check cannot pass before the tasks exist, so the meaning's fingerprint would be taken after the owner's yes; seven findings, all on the tasks.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: `owner-approvals` Success, "never finds recorded as approved something they did not see"; `work-contexts` Success, "the reviews find what the author missed".
- Wanted items: `approved-is-shown`, "unchanged since the last check run **before the owner was asked**" (its three scenarios); `owner-side-of-planning`, the scenario "what was considered and left out, and why each part that remains is needed"; `fresh-workers-do-the-work`, scenario 1.
- Research: report #4, point (h): `--check` "writes nothing and stores nothing", and point (d): `plan written` is taken after `open`.
- Meaning: the decision "Approved means shown" ("for the plan only its Meaning part is [compared], since the tasks are written after the approval") and the Measured by lines.
- Tasks: task 3's "a `route … --check` that passes … stores", task 4's "without ending the action", and each Proof line.
- Repository, read at 515fd0f9c: `govkit/bin/lib/action.mjs` (start, route, open), `plan.mjs` 362-476, `records.mjs` 89-118, `items.mjs` 78-131, `complete.mjs` (grep), the cards `planning`, `execute`, `plan-review`, `completion`, the rule `independent-review`, the templates `plan`, `plan-ledger`, `governance-ledger`, `govkit/constitution.md`, `trace.md`, `needs.md`, `docs/action-command.md`, `docs/hand-over.md`, `tests/govkit/check-route.test.mjs`, `fixtures.mjs`, `flow.mjs`. No test was run.

## Research sufficient
The meaning rests on one report, #4, outcome `answered`; the command flagged no report as older than its sources, and the only commit since its base is the plan itself.

Each decision and what it rests on:
- Approvals as plain summaries: #4 (a). Supported. "The owner said they do not need" the record text rests on the owner's words and the follow-up taken up, not on research; that is the right source.
- Approve and plan now as a route: #4 (d) for "no route". "In both trials meant a second start" rests on no report; it is the follow-up `approve-and-plan-now-has-no-route-of-its` and experience. Acceptable, but #4 did not look at what a route that does not end the action must do to the start record and the drafts (see below).
- Approved means shown: #4 (h). Supported for "`--check` stores nothing". Unsupported for the claim that a check "run before asking" can hold the plan's Meaning: #4 did not ask when, in the card's order, a `plan written` check can pass.
- Capabilities and say-back: #4 (b), (c). Supported.
- Measured by: #4 (g). Supported.
- Fresh workers: #4 (f), (i). Supported.
- The constitution wording: #4 (a), (i), clauses quoted. Supported.

The basis is thin in four places. Questions that should have been asked and were not:
1. Can `plan written --check` pass before the tasks are written, and does the plan file exist when the owner is asked for the meaning? (It cannot and it does not: `checkPlanWritten` runs `checkPlan`, which refuses template placeholders in Tests, Documentation and the tasks and "the plan has no task", `plan.mjs:426-427, 453-459`; the card opens the change in `write-meaning`, after `approve-meaning`.)
2. What does a route that does not end the action have to do with the drafts folder? (Every route ends with `rmSync(dir)`, `action.mjs:513`; a committed item draft left in place is refused `changed` at the next `open` or route, `items.mjs:125`.)
3. For the route `accepted`, what is there to compare? (Its only draft is the completion entry, which the card writes "with the owner's words", after the answer.)
4. Does any check or test depend on `--check` changing nothing, or on the approval templates' exact sections? (`check-route.test.mjs:31-34, 52-55` snapshot the drafts folders, where the start record lives; `validateEntry` requires an entry's sections to equal the template's, `records.mjs:112`.)
The report's own "Not checked" list names `items.mjs`, `complete.mjs` and `hand.mjs` as read only by grep; questions 2 and 3 fall in exactly those files.

## Research covers
Checked by reading the files listed under "Read together" and by one search of `govkit/`, `docs/` and `AGENTS.md` for the phrases the meaning changes ("exactly as", "exact text", "same context", "very small", "stakes", "depends on judgment", "say back", "--check", "plan now").

Surfaces the meaning touches that #4 lists: the constitution clauses, the planning, execute and plan-review cards, the rule, the plan and ledger templates, `action.mjs`, `plan.mjs`, the tests named, `trace.md`, `needs.md`.

Surfaces #4 missed or did not weigh:
- `govkit/bin/lib/items.mjs` 78-131 (`checkIntentDrafts`, `changedSince`): decides whether drafts survive a route that carries on. Not read.
- `govkit/bin/lib/complete.mjs` 159-237 (`accepted`, its `--check` report) and `govkit/cards/completion.md` step `record-answer`: the fourth owner route task 3 names. Not read.
- `govkit/bin/lib/records.mjs` 89-118 (`validateEntry`, exact sections): bears on the new `## Shown to the owner` section.
- `govkit/docs/action-command.md` 99-121, 139-147, 198 ("What `route` checks", "Owner decisions only on owner routes", "`--check` shows what the route would do"): states the contract task 3 changes.
- `govkit/records/plan.md` 10-12 (the Meaning lead-in "Shown to the owner in these words and recorded unchanged") and `govkit/cards/planning.md` 77-78, 97 (`write-intent`, `write-meaning`: "exactly as approved"): they say what clause 9 stops saying.
- `govkit/records/plan-ledger.md` 82-84 (the "Independence right" question) and the evidence template (88-112), which has no line naming who did a task.
- `tests/govkit/fixtures.mjs:147`, `flow.mjs:33-47, 82`, `hand.test.mjs:72`, `plan.test.mjs:106`: the shared fixture plan says `Independent review: no` with no reason, and the shared helpers take owner routes; `complete`, `open`, `follow-up` and `usage` tests go through them.

## Meaning sound
It delivers its items and serves both purposes. Each decision answers a requirement: the summary asks and the recorded summary (An approval is a plain summary; The minimum is shown), the route (Planning stops only where a decision is needed, scenario 4), the fingerprint (What is recorded as approved is what was shown), the scope and say-back wording (A new capability needs a reason; scenarios 1 to 3), the template and execute wording (The meaning is measured by what the owner will observe), the default "yes" and the Where line (Fresh workers by default). The constitution wording changes only clauses 9, 11 to 14 and one definition, which is what the items name.

Least that is sufficient: yes. Keeping the Independent review line's name, and judging the Where line by review rather than by command, are the cheaper choices and are argued. Nothing could go. Covering `accepted` with the fingerprint is not excess: the item says "the owner route", and the Leaves out line excludes only how the acceptance is asked.

Missing: nothing in the meaning itself. Two of its lines are not yet carried by a task (findings 1 and 6).

Scenarios the change can be accepted against: all twenty lines name something the owner can see, except one. "fresh-workers-do-the-work · Fresh workers by default · 1: each normal task's evidence names the worker that did it" cannot be observed as things stand or as the tasks leave them: the evidence template has no such line and the command writes none into an evidence entry (it writes `reviewer` for reviews only, `hand.mjs:281`). See finding 6.

"Planning stops only where a decision is needed · 5" (one stop for a small item) describes what the card already says; no decision is needed, but after the change it works only once finding 1 is corrected, because the one question then covers a Meaning that must be fingerprinted before it is asked.

## Tasks faithful
Meaning line → tasks:
- Shown to the owner (constitution wording) → task 1. Faithful. "The second and third sentences of 14" is exact once the bold title is counted as the first sentence; the new text confirms that reading.
- Decisions: Approvals → task 2 (cards, both approval templates). Partly: see finding 5.
- Decisions: Approve and plan now → task 4. Not sufficient: finding 3.
- Decisions: Approved means shown → task 3. Not faithful: findings 1 and 2.
- Decisions: Capabilities; Measured by → task 2. Faithful.
- Decisions: Fresh workers → tasks 2 and 5. Faithful; task 5 should add that `plan.mjs:399` keeps a reason only for `yes`, so the parse changes as well as the check. A capable executor will find it.
- Measured by, fresh-workers line 1 → no task (finding 6).
No task realizes nothing.

Would each proof show its scenario?
- Task 1: yes (a diff read against the meaning's text).
- Task 2: `check-cards` and one render show that the cards load and the new wording is present, which is all a wording task can prove; the review reads the wording. It does not run the tests that validate approval entries against the changed templates (`action.test.mjs` has hand-written `## Approved` entries); that run falls to worker B by accident of order.
- Task 3: no. Its third test checks, edits the tasks, then routes, on a plan whose tasks were already written when the check passed. In real use the check is run before the tasks exist, where it cannot pass. The test would pass while the scenario "unchanged since the last check run before the owner was asked" fails for every meaning. Its proof also runs three of the eight test files that take owner routes.
- Task 4: no. The test asserts the records commit and the printed step names. It does not take `open` and `plan written` afterwards, which is the promise ("no second start").
- Task 5: yes for the check. "Covered further by task 3's single run of hand.test.mjs" is not true if task 3 is done first.

Can a cheap executor follow each from the repository alone? Tasks 1, 2 and 5: yes, apart from the unclear placement in task 2 ("before `## Approved`'s successor sections"). Tasks 3 and 4: no; each leaves a design choice open that decides whether the item is delivered (findings 1 to 3).

Where lines: every task goes to a worker, and each says so. Right under the meaning's own new default.

## Requirement changes right
Every requirement in the three items is an `add`, in two capabilities that have no requirements on the default branch yet. There is no `change` and no `remove`, so none can be aimed wrong. The records branch holds these three items only, and no other plan is open (`git branch -a`: one `change/` branch), so nothing else relies on them. The capability `wanted-items` has a purpose and no item here; the meaning's Leaves out line names its item as outside.

## Tests reviewed
- "An owner route refuses a draft changed since the check" · protects scenario 1 of approved-is-shown against the comparison being dropped · one in-process call on a scratch repository: right, and the cheapest.
- "An owner route refuses without a check" · scenario 2 · right.
- "An owner route records unchanged drafts; tasks and withdraw are not compared" · three behaviours in one test, where the standard asks for one each; acceptable as one scratch run, but it misses the credible risk, which is not "the comparison is too wide" but "the check cannot be run when the meaning is shown" (finding 1). It needs the real order: Meaning written, check passes with no task, tasks written, route records; and Meaning edited after that check, route refuses.
- "Approve and plan now records the intent and goes on to the meaning" · asserting step labels in the output is a stable contract of the command, acceptable. Missing its second half: `open`, then `plan written` in the same session with no `start`, and the intent approval recorded once, not twice (finding 3).
- The Independent review line tests in `plan.test.mjs` · changed in place, no new file: right. Add the case `no: <reason>` passes.
- "Existing tests … updated to run the check, not given a bypass": right as a rule, and the helpers `approveIntent` (`fixtures.mjs:127-134`), `openAndPlan` and `accept` (`flow.mjs:42-47, 82`) are where to do it; but the proofs do not run the files that depend on them (finding 4).
- Missing: no test that `accepted` can still be taken after the completion entry is written with the owner's words (finding 2).
- No test is planned for the card and template wording. Sound: prose presence is not a test; the reviews read it.

## Documentation reviewed
- `govkit/constitution.md` · policy, for the owner and every agent · the wording is the meaning's own, approved by the owner: no edit needed, and none is open to a review. It is true to the items. One observation, not an edit: the definition's last sentence, "Only such work is done or reviewed in the planner's own context", reads as if research and planning themselves were excluded; clauses 13 and 14 make the sense clear.
- `govkit/trace.md` · policy context, for whoever edits the kit · rows 9, 11, 12 and 14 as drafted are true to what the tasks build. Edits:
  - replace row 7's "`cards/planning.md`, `shape-items`;" with "`cards/planning.md`, `shape-items`, and the "left out" part of `approve-intent` and `approve-meaning`;" (the asks now serve clause 7).
  - row 13: no edit needed; its four places stay true.
- Missing, and a reader will need them:
  - `govkit/needs.md`, row L11: replace "The Independent review line starts with `no` or `yes`, and `yes` has a reason" with "The Independent review line starts with `yes` or `no`, and `no` has a reason: why the change is a small, bounded, low-risk edit". Left as it is, the row is false after task 5.
  - `govkit/docs/action-command.md`, "What `route` checks", item 5: add after it "For the owner's routes `intent approved`, `intent approved, plan now`, `plan written` and `accepted`, a check (`--check`) must have passed before, and every draft it saw must be unchanged since; otherwise the route is refused (`no-check`, `changed-since-check`) and the changed text is shown to the owner again. This ties what is recorded as approved to what was checked before the owner was asked; it cannot prove what the owner read." And in "Completion", replace "`--check` shows what the route would do." with "`--check` shows what the route would do and records what it checked." This is the policy behind the code, in the one document that states what a route checks.
  (finding 7)

## Independence right
"yes: both" is right. A mistake here would be costly in the way the definition means: the change rewrites the constitution and the rule by which every later approval is recorded, and a fault in the fingerprint would either block every owner route or give a false assurance that approved means shown. It also depends on judgment: tasks 3 and 4 turn on the order of the planning steps, which the author's own context did not catch. The owner asked for both reviews to be handed over, which alone settles it.

## Findings
- [corrected] Task 3 cannot deliver "unchanged since the last check run before the owner was asked" for a meaning: a `plan written` check passes only when Tests, Documentation and at least one task are filled, and the plan file exists only after `govkit open`, which the card runs after the owner's yes; so the first check that can pass, and the fingerprint task 3 stores "when it passes", comes after the approval and after any edit. The task must say that the Meaning's fingerprint is stored by a check run when the Meaning is written and the tasks are not (a check of the Meaning part alone, or `--check` storing it although the task checks fail), task 2 must put `govkit open` and the writing of the Meaning before the `approve-meaning` ask, and the third planned test must follow that order (check with no task, write tasks, route records; edit the Meaning after the check, route refuses) · evidence: `govkit/bin/lib/plan.mjs:426-427, 453-459`; `govkit/bin/lib/action.mjs:432, 441-457, 533-545`; `govkit/cards/planning.md:89-99`; plan task 3 and Tests line 3 · touches: tasks · corrected: task 3 stores the Meaning's fingerprint at a check run before the tasks exist; task 2 reorders the meaning stage so the change is opened and the Meaning written and checked before the ask; the third test follows that order
- [corrected] Task 3 names `accepted` among the routes that compare, and excepts only the two approval entries; the only draft of `accepted` is the completion entry, which the completion card writes with the owner's words after the answer, so the route would refuse `changed-since-check` on every acceptance, or the executor must guess. Say that the completion entry is not compared (the route then needs only that a check was run), or name what is, and add that case to the test · evidence: `govkit/cards/completion.md:27-31, 55-56`; `govkit/records/plan-ledger.md:146-167`; plan task 3 · touches: tasks · corrected: the completion entry is not compared; `accepted` needs only that a check ran; a test added
- [corrected] Task 4 leaves open how the action goes on after `intent approved, plan now`, and its test would not show it: every route removes the drafts folder and the start record (`action.mjs:513`), and an item or purpose draft that was just committed and is kept is refused `changed` by the next `open` or route, while a kept approval draft would be committed a second time by `plan written`; the route's target `planning` also prints "Run: govkit start planning", against "no second start". The task must say what the start record and drafts hold after the route (committed drafts dropped or re-based, the research and plan drafts kept), and that a check of either intent route serves both, since the owner chooses between them after the check; the test must go on through `govkit open` and `plan written` with no `start` and assert one intent approval on the records branch · evidence: `govkit/bin/lib/action.mjs:478-485, 513, 519-522, 571-580`; `govkit/bin/lib/items.mjs:78-83, 125-131`; plan task 4 and Tests line 4 · touches: tasks · corrected: task 4 says the committed drafts are removed, the start record kept and marked, what is printed, and that either intent check serves both; its test goes through `open` and `plan written` and counts one approval
- [corrected] The proofs of tasks 3 and 5 do not run the tests their changes break. Owner routes are taken through shared helpers used by `complete`, `open`, `follow-up`, `usage` and `plan` tests, and the shared fixture plan says `Independent review: no` with no reason; the existing `--check` tests assert that a check changes nothing in the drafts folders, where the start record lives. Task 3's proof runs three files and the project's own check omits `action`, `hand`, `complete`, `open` and `follow-up`, so a broken file could be merged unseen. Name the helpers and assertions to change, and make the last proof of worker B one run of `node --test tests/govkit/*.test.mjs` after task 5 (a shared assumption changed, which the testing standard allows a broad run for) · evidence: `tests/govkit/fixtures.mjs:127-134, 147`; `tests/govkit/flow.mjs:33-47, 82`; `tests/govkit/hand.test.mjs:72`; `tests/govkit/check-route.test.mjs:31-34, 52-55`; `govkit.yaml` · touches: tasks · corrected: the helpers and assertions are named; worker B's last proof is one run of the whole suite
- [corrected] Task 2 leaves text that the new clause 9 and the items make untrue, and one scenario without wording: (a) the plan template's lead-in "Shown to the owner in these words and recorded unchanged" and the steps `write-intent` and `write-meaning` ("exactly as approved") still say the owner approved the record text; (b) the plan-ledger template's "Independence right" question still asks about stakes and judgment, while the card step is changed; (c) the Ask lines are given "what was left out" but not "why each part that remains is needed", which the scenario of "The minimum is shown before the approval" requires; (d) "add a section before `## Approved`'s successor sections" does not say where the section goes: say "directly after `## Approved`" · evidence: `govkit/records/plan.md:10-12`; `govkit/cards/planning.md:77-78, 97`; `govkit/records/plan-ledger.md:82-84`; item `owner-side-of-planning`, requirement "The minimum is shown before the approval"; plan task 2 · touches: tasks · corrected: task 2 adds (a) to (d)
- [corrected] The Measured by line "each normal task's evidence names the worker that did it" has nothing behind it: the evidence template has no such line, the command writes none into an evidence entry, and no task adds one. Add it to a task (for example the command writing a `worker:` line into each evidence entry it takes from a hand, with the template key and a test), or the line cannot be shown at completion; rewording the line instead would touch the meaning · evidence: `govkit/records/plan-ledger.md:88-112`; `govkit/bin/lib/hand.mjs:279-290`; plan Measured by, fresh-workers-do-the-work line 1 · touches: tasks · corrected: task 6 added: hand wait writes a `worker:` line into a taken evidence entry, with the template key and a test
- [corrected] The Documentation section omits two texts the change makes false or incomplete: `govkit/needs.md` row L11 ("`yes` has a reason") and `govkit/docs/action-command.md` ("What `route` checks" and "`--check` shows what the route would do"). The exact edits are in "Documentation reviewed", with one optional edit to row 7 of `govkit/trace.md`; add them to the section and to tasks 3 and 5 · evidence: `govkit/needs.md:61`; `govkit/docs/action-command.md:99-121, 198` · touches: tasks · corrected: needs.md and action-command.md edits added to the Documentation section and to tasks 5 and 3; the trace row 7 edit taken

---

entry: 3
kind: approval
record: plan-ledger
plan: owner-facing-approvals
action: planning
route: plan written
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Yes to both
base: 55389f834
summary: The corrected tasks are sent back to the plan review, the meaning unchanged, with the owner's yes.
approved: meaning

## Approved
The Meaning part as approved in entry 1, unchanged, with the tasks
corrected after the plan review's seven findings, sent back to review.
The owner was asked: "May I record 're-send the corrected tasks to review,
meaning unchanged' with your yes?"

## What changed
The meaning: nothing. The tasks: the seven findings of the plan review
(entry 2), each corrected as its line says; task 6 added.

## Follow-ups read
As in entry 1. The follow-up on a later item on model selection and
context management is filed with the owner's yes.
