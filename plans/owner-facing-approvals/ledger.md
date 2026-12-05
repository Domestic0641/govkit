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

---

entry: 4
kind: plan-review
record: plan-ledger
plan: owner-facing-approvals
action: plan-review
route: findings
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: e4d310f7c
summary: Second review, of the corrected tasks: the meaning is unchanged and sound and the seven earlier corrections hold, but the check still cannot store the fingerprint before the owner is asked, because it refuses an unfilled approval entry first; six findings, all on the tasks.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: `owner-approvals` Success, "never finds recorded as approved something they did not see"; `work-contexts` Success, "tasks and reviews are made by fresh workers".
- Wanted items: `approved-is-shown`, "unchanged since the last check run before the owner was asked"; `owner-side-of-planning`, the scenario "When the intent is one small item, then the intent and the meaning are approved in one stop", which carries no condition about review; `fresh-workers-do-the-work`, scenario 3.
- Research: report #4, point (h) (`--check` "runs everything above it ... and then returns a report") and point (i) (`needs-independent` refuses `passed` when the plan says `yes` and no review was taken).
- Meaning: the decision "Approved means shown" ("The approval entry itself, written after the answer, is not compared") and the decision "Fresh workers" ("reads 'yes' by default"). The Meaning part at e4d310f7c is the same text as at 515fd0f9c (compared).
- Tasks: task 2's new order of the meaning stage, task 3's "stores it whenever the Meaning part passes its own checks", task 4's "keeps the start record", task 5's "the shared fixture plan's line ... to `yes`".
- Ledger: entry 2 (the first review's seven findings, each marked corrected) and entry 3; each correction was looked up in the plan's diff from 515fd0f9c.
- Repository, read at e4d310f7c: `govkit/bin/lib/action.mjs` 95-636 whole, `plan.mjs` 340-476, `items.mjs` 70-135, `records.mjs` 85-125, `render.mjs` 35-132, `hand.mjs` 255-300, `complete.mjs` 150-240, `framework.mjs` 225-330; the cards `planning`, `execute`, `plan-review`, `delivery-review`, `completion`; the rule `independent-review`; the templates `plan`, `plan-ledger`, `governance-ledger`; `govkit/constitution.md` whole; `trace.md`, `needs.md`, `docs/action-command.md`, `docs/hand-over.md` 60-110, `docs/completion.md` (Cost); `tests/govkit/fixtures.mjs`, `flow.mjs`, `check-route.test.mjs` 20-70, `plan.test.mjs` 388-414; `govkit.yaml`. No test was run.

## Research sufficient
The meaning rests on report #4, outcome `answered`; the packet flags no report as older than its sources. Each decision and what it rests on is as the first review recorded (ledger entry 2), and the Meaning has not changed since: Approvals #4 (a); Approve and plan now #4 (d); Approved means shown #4 (h); Capabilities and say-back #4 (b), (c); Measured by #4 (g); Fresh workers #4 (f), (i); the constitution wording #4 (a), (i). None is unsupported as a decision.

The corrected tasks rest on reading done after the first review that no report records. That reading answered the four questions the first review named, and left these unasked:
1. Which refusals come before the plan check in a `plan written --check`, and before the store point in `intent approved --check` and `accepted --check`? (An unfilled approval or completion entry is refused `record-missing` first: `action.mjs:374-377, 386-387`. Finding 1.)
2. What do the shared test helpers do when the fixture plan says `yes`? (`passPlanReview` and `passDeliveryReview` take `passed` in the same context, which `needs-independent` refuses. Finding 2.)
3. Which tests read text that task 2 changes? (`plan.test.mjs:395` uses the Where placeholder of the real template. Finding 2.)
4. What does a start record that outlives a route carry into the next one? (`usage0` and `hands`, from which every route writes its usage trailers. Finding 3.)
The basis is otherwise enough; no question outside the repository arises.

## Research covers
Checked by reading the files listed under "Read together", by one search of `govkit/`, `AGENTS.md` and `README.md` for the phrases the meaning changes, and one search of `tests/govkit/` for the card and template text the tasks change.

Report #4 lists the surfaces the meaning touches. Surfaces it did not read or weigh that the tasks now depend on:
- `govkit/bin/lib/action.mjs:366-389`: the order of the route's checks; the draft collection refuses before any plan check.
- `govkit/bin/lib/action.mjs:305-318` and `govkit/bin/lib/usage.mjs`: the usage trailers taken from the start record.
- `govkit/bin/lib/render.mjs:51-58` (`splitOf`) and `action.mjs:160-163`: a `when: on <route>, <route>` list is split at commas, and the stage split is worked out from the `next` routes.
- `tests/govkit/flow.mjs:33-47` (`planFor`, `passPlanReview`, `passDeliveryReview`), `tests/govkit/hand.test.mjs:72`, `tests/govkit/plan.test.mjs:7, 395`.
- `govkit/docs/action-command.md:173`, `govkit/needs.md` row L8, `govkit/trace.md` row 17: statements the tasks make untrue.

## Meaning sound
Unchanged since the owner approved it, and still sound: each decision answers a requirement of its items, as the first review set out, and nothing in it could go. The reading this time found no decision the repository contradicts. Two points bear on it without changing it:
- "The approval entry itself, written after the answer, is not compared" is a decision the command does not yet allow: today a check passes only with the approval entry filled (finding 1). The tasks must make the command agree with the meaning, not the other way round.
- "Planning stops only where a decision is needed · 5" (one stop for one small item) has no condition in the item or in clause 2. The card's present condition would narrow it once "yes" is the default (finding 4).

Each of the twenty Measured by lines names something the owner can see. Line "Fresh workers by default · 1" now has task 6 behind it.

## Tasks faithful
Meaning line → tasks: Shown to the owner → task 1; Approvals, Capabilities, Measured by → task 2; Approve and plan now → task 4; Approved means shown → task 3 (with task 2's order); Fresh workers → tasks 2 and 5; Measured by, fresh-workers line 1 → task 6. No task realizes nothing.

The seven corrections of the first review are in the plan as their lines say. What they leave:
- Task 2 with task 3 (finding 1): task 2 puts the check before the ask and the approval entry after the answer; task 3 names only the refusal "Tests, Documentation or the tasks are not yet written". With the approval entry unfilled, the check refuses `record-missing` before it reaches the plan, so nothing is stored, the route then refuses `no-check`, and the first check that can store runs after the owner's yes. That is the first review's first finding again, by another door. The same holds for `intent approved` (the approval entry is required once an item is drafted) and for `accepted` (the completion entry is required, and the card writes it after the answer).
- Task 5 (finding 2): `yes` in the shared fixture makes every flow helper that passes a review in its own context fail.
- Task 4 (finding 3): the kept start record carries the usage reading and the hands of the intent stage into `plan written`, so they are counted twice against the Budget.
- Task 2 (finding 4): the one-stop sentence of `approve-intent` is not mentioned.
- Task 4 (finding 5): the route's name holds a comma.

Proofs: tasks 1, 4, 5 and 6 would show what they claim. Task 3's third test would show its scenario only if the approval entry is unfilled when the check runs, which the Tests line does not say. Task 2's proof shows the cards load; the wording is for the delivery review.

Cheap executor: tasks 1 and 6, yes. Task 2, yes, apart from findings 1 and 4; `check-cards` will tell it that the record line `plan › meaning` must name the step that now writes it. Tasks 3, 4 and 5, not yet (findings 1, 2, 3).

Small points, no finding: task 1 and task 2 both say they apply the trace rows; the row 7 edit is in neither task's list by number, and task 1's proof allows "only those ... rows" (9, 11, 12, 14). Say in task 1 that it applies every row edit of the Documentation section and drop the sentence from task 2. Task 5's "none for `yes`" should read "`yes` needs none", so that a `yes` with a reason, as this plan has, still passes. The last line `open` prints (`action.mjs:624`, "Then: ... plan written --owner") will be out of step with the new order; the executor of task 3 may correct it.

Where lines: every task goes to a worker and says so. One worker at a time runs for a plan (`docs/hand-over.md`), so worker A's files and worker B's do not collide if A goes first; the plan's numbering implies that order and the whole-suite run at the end of task 6 depends on it.

## Requirement changes right
Every requirement in the three items is an `add`, in two capabilities with no requirements on the default branch. There is no `change` and no `remove`. The branches show one open change, this one, so no other plan relies on these items.

## Tests reviewed
- Refuses a draft changed since the check; refuses without a check: each one behaviour, one in-process call, the cheapest faithful proof. Right.
- The real-order test (Meaning checked with no task, tasks written, route records; Meaning edited, route refuses): the right test for the credible risk. It must also be run with the approval entry not yet filled when the check runs, or it passes while the scenario fails (finding 1).
- `accepted` after the completion entry is written: right. It should take its check before the completion entry is filled, for the same reason.
- "Approve and plan now ..." through `open` and `plan written` with one approval on records: right. Add one assertion: the usage of the intent stage is not on the `plan written` commit again (finding 3), or leave that to the executor's own tests and say so.
- The Independent review line tests, changed in place: right.
- "A taken evidence entry names its worker", with the fake launcher: right, and cheap.
- Helpers updated, not bypassed, and one whole-suite run as worker B's last proof: right; a shared assumption changes, which the standard allows a broad run for. The line "the shared fixture plan's `Independent review: no` becomes `yes`" is wrong (finding 2).
- Missing: the test `plan.test.mjs:395` reads the Where placeholder that task 2 rewrites; no task changes it (finding 2).
- No test for card and template wording: sound.

## Documentation reviewed
- `govkit/constitution.md`: the owner's approved wording; no edit needed.
- `govkit/trace.md` rows 7, 9, 11, 12, 14 as drafted: true to the tasks; no edit needed to their wording. Missing: row 17 names `write-meaning` as the step that puts work on its own branch; after task 2 that step is `develop-meaning`. Replace "`cards/planning.md`, `write-meaning`;" with "`cards/planning.md`, `develop-meaning`;" in row 17.
- `govkit/needs.md` row L11 as drafted: no edit needed. Missing: row L8, "Create the change's branch and worktree | `write-meaning`": replace `write-meaning` with `develop-meaning`.
- `govkit/docs/action-command.md`, the two edits as drafted: written for their reader and true once finding 1 is corrected; replace "a check (`--check`) must have passed before" with "a check (`--check`) must have been run before", since the meaning's check is stored although the tasks are not yet written. Missing: in "What the command checks in a plan", replace "The independent-review line says `no`, or `yes` with a reason." with "The independent-review line says `yes`, or `no` with the reason the change is a small, bounded, low-risk edit."
(finding 6)

## Independence right
"yes: both" is right. The change rewrites the constitution and the rule every later approval is recorded by, and a fault in the fingerprint either blocks every owner route or gives false assurance. It depends on judgment: both reviews found the same kind of fault, in the order of steps, that the author's context did not see. The owner asked for both reviews to be handed over.

## Findings
- [corrected] The fingerprint still cannot be stored before the owner is asked. Task 2 has the check run before the ask and the approval entry written after the answer; but a `--check` refuses `record-missing` for an unfilled `plan-ledger` approval on `plan written`, for an unfilled `governance-ledger` approval once an item or purpose is drafted, and for an unfilled completion entry on `accepted`, before it reaches the plan check or any point where task 3 could store. Task 3 excepts only the refusal for unwritten Tests, Documentation and tasks. Say in task 3 that under `--check` an owner route does not refuse an approval or completion entry that is not yet filled (it reports it as still to write, stores the fingerprints, and the real route still requires the entry), and in the Tests line for the real-order test and for `accepted` that the check is taken with that entry unfilled. The other way, drafting the approval entry before the check, contradicts the meaning's "written after the answer" · evidence: `govkit/bin/lib/action.mjs:368-377, 386-387, 432, 441-457`; `govkit/cards/planning.md:113-115`; `govkit/cards/completion.md:27-31, 39`; `tests/govkit/check-route.test.mjs:27, 43` (both existing check tests fill the approval first); plan tasks 2 and 3, Tests lines 3 and 4 · touches: tasks · corrected: task 3 says a check does not refuse an unfilled approval or completion entry, stores the fingerprints and reports it as still to write; the Tests lines take the check with that entry unfilled
- [corrected] Task 5 and the Tests section change the shared fixture plan's line to `yes`. The helpers `passPlanReview` and `passDeliveryReview` take `passed` in the same context, which the command refuses `needs-independent` when the plan says `yes`; every flow through `toCompletion` (the `complete`, `open`, `follow-up` and `usage` tests) would fail. The fixture should read `no: <a reason>`, and the two `.replace('- **Independent review:** no', …)` calls that depend on its exact text change with it. Also unassigned: `tests/govkit/plan.test.mjs:395` uses the Where placeholder of the real template, which task 2 rewrites, and `plan.test.mjs` is in the project's merge check; give that test to task 5 · evidence: `govkit/bin/lib/action.mjs:300-301`; `tests/govkit/flow.mjs:36, 50-54, 61-65`; `tests/govkit/fixtures.mjs:147`; `tests/govkit/hand.test.mjs:72`; `tests/govkit/plan.test.mjs:7, 395`; `govkit.yaml`; plan task 5 and the last Tests line · touches: tasks · corrected: the fixture reads `no: <reason>`, the dependent replace calls and plan.test.mjs:395 given to task 5
- [corrected] Task 4 keeps the start record across the route `intent approved, plan now` and does not say what of it is reset. Every route writes its usage trailers from the record's first usage reading and its list of hands; kept as they are, the session's use up to the intent approval and each research worker are written again on the `plan written` commit and counted twice in the plan's cost, which is what the Budget stop is measured against. Say that the kept record takes a new usage reading and an empty list of hands at the route (and drops the intent check's fingerprints, so `plan written` needs its own check) · evidence: `govkit/bin/lib/action.mjs:247-251, 305-318, 436, 611`; `govkit/docs/completion.md:84-91`; plan task 4 · touches: tasks · corrected: task 4 says the kept start record takes a new usage reading, an empty list of hands and no fingerprints
- [corrected] Task 2 rewrites the `approve-intent` Ask line and does not say what becomes of its sentence "When the intent is one small item and no independent review is needed, ask this together with `approve-meaning`, as one question." Once "yes" is the default, the condition "no independent review is needed" would allow one stop only for a small, bounded, low-risk edit, which neither the item's scenario nor clause 2 says; dropped, the scenario has no wording at all. Say that the sentence stays without that condition, and that for one stop the change is opened and the Meaning written and checked before the single ask · evidence: `govkit/cards/planning.md:73-76`; `govkit/constitution.md:92-93`; item `owner-side-of-planning`, "Planning stops only where a decision is needed", scenario 5; plan task 2 · touches: tasks · corrected: task 2 keeps the one-stop sentence without the independent-review condition, opening and checking the Meaning before the single ask
- [corrected] The route name `intent approved, plan now` holds a comma, and a record's `when: on <route>, <route>` condition is split at commas in two places, so this route could never be named in such a condition and would be read as two routes if it were. The name is not in the meaning or the items; choose one without a comma (for example `intent approved and planning`) in tasks 3 and 4, the Tests section and the `action-command.md` edit · evidence: `govkit/bin/lib/action.mjs:160-163`; `govkit/bin/lib/render.mjs:52`; plan tasks 3 and 4 · touches: tasks · corrected: the route is named `intent approved and planning` throughout
- [corrected] The Documentation section leaves three statements untrue after the tasks: `govkit/docs/action-command.md` "The independent-review line says `no`, or `yes` with a reason"; `govkit/needs.md` row L8 and `govkit/trace.md` row 17, which name `write-meaning` as the step that creates the change's branch, where task 2 moves that to `develop-meaning`. The drafted `action-command.md` edit also says a check "must have passed", where the meaning's check is stored without passing. The exact edits are in "Documentation reviewed"; add them to the section and to tasks 5, 2 and 3 · evidence: `govkit/docs/action-command.md:173`; `govkit/needs.md` row L8; `govkit/trace.md:26`; plan Documentation section · touches: tasks · corrected: the three edits added to the Documentation section and to tasks 2, 3 and 5

---

entry: 5
kind: approval
record: plan-ledger
plan: owner-facing-approvals
action: planning
route: plan written
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Ok appprve
base: e0a973ad7
summary: The tasks corrected a second time are sent back to the plan review, the meaning unchanged, with the owner's yes; the owner accepted the recommendation to finish with the stop at $12.
approved: meaning

## Approved
The Meaning part as approved in entry 1, unchanged, with the tasks
corrected after the second plan review's six findings, sent back to
review. The owner was asked to record "re-send the corrected tasks to
review, meaning unchanged" with their yes, and was told the cost stood at
$5.69 against the $5 budget, with about $10-12 expected; the
recommendation was "raise the stop to $12 and finish". They answered "Ok
appprve". The Budget line is not edited: the stop of $12 is this
answer's, recorded here.

## What changed
The meaning: nothing. The tasks: the six findings of the second plan
review, each corrected as its line says.

## Follow-ups read
As in entry 1.

---

entry: 6
kind: plan-review
record: plan-ledger
plan: owner-facing-approvals
action: plan-review
route: passed
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 7ebf8a2e9
summary: Third review, of the tasks corrected twice: the meaning is unchanged and sound, the thirteen earlier corrections hold, and the tasks now deliver it; no finding, eight points left for the delivery review to check, one follow-up for the kit.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: `owner-approvals` Success, "never finds recorded as approved something they did not see"; `work-contexts` Success, "tasks and reviews are made by fresh workers".
- Wanted items: `approved-is-shown`, "unchanged since the last check run before the owner was asked", and its Leaves out, "It cannot prove what the owner actually read"; `owner-side-of-planning`, the scenario "for a project with none or with some, then only those the request needs are proposed"; `fresh-workers-do-the-work`, scenario 1.
- Research: report #4, point (d) (`plan written` also commits the intent drafts, so one stop already works in the command) and point (h) (`--check` stores nothing).
- Meaning: the decisions "Approved means shown" and "Approve and plan now", and the twenty Measured by lines. The Meaning part at 7ebf8a2e9 is the same text as at 515fd0f9c, the first `plan written` (compared by diff).
- Tasks: task 3's "Under `--check`, an owner route does not refuse an approval entry or a completion entry that is not yet filled", task 4's "a new usage reading, an empty list of hands and no stored fingerprints", task 5's fixture line `no: a fixture plan, reviewed in the test's own context`, and the route name `intent approved and planning`.
- Ledger: entries 2 and 4 (thirteen findings, each marked corrected) and entry 5; each of the six corrections of the second review was looked up in the plan's diff from e0a973ad7.
- Repository, read at 7ebf8a2e9: `govkit/bin/lib/action.mjs` 95-636 whole, `plan.mjs` 340-476, `items.mjs` 70-135, `records.mjs` 85-125, `render.mjs` 25-132, `framework.mjs` 225-400, `hand.mjs` 225-300, `complete.mjs` 150-240; `govkit/constitution.md` 40-235; the cards `planning` and `execute` whole, `plan-review` 36-85, `delivery-review` 50-66, `completion` 12-60; the rule `independent-review`; the templates `plan`, `plan-ledger` (approval, plan-review, evidence), `governance-ledger` (approval), `header`; `trace.md`, `needs.md` 40-100, `docs/action-command.md` 95-200, `docs/hand-over.md` 60-105, `docs/placement.md`, `standards/live-check.md`, `config/model-roles.yaml`, `govkit.yaml`; in `tests/govkit/`, `render.test.mjs` 30-60, `action.test.mjs` 45-70 and searches of every file. No test was run.

## Research sufficient
The meaning rests on report #4, outcome `answered`. The packet flags no report as older than its sources, and `main` still stands at the report's base (b80a089d0), so nothing it read has moved.

Each decision and what it rests on: Approvals, #4 (a); Approve and plan now, #4 (d); Approved means shown, #4 (h); Capabilities and the say-back, #4 (b), (c); Measured by, #4 (g); Fresh workers, #4 (f), (i); the constitution wording, #4 (a), (i). None is unsupported. The claims that rest on the owner's words and not on research ("the owner said they do not need" the record text; "in both trials meant a second start") have the right source: the follow-ups taken up.

The basis was thin where the two earlier reviews said, and the reading done since has filled it: every question they named is now answered in the tasks. Three questions no report or review asked, which I checked myself:
1. Does a second `next` route, or moving `govkit open` into `develop-meaning`, shift the card's stage split? It does not: `splitOf` cuts at the first step named on a record with `when: on <a next route>` (`render.mjs:51-58`), which stays `develop-meaning` while that step stays on the `plan › meaning` record line; the new route shows at the intent stage because `approve-intent` decides it.
2. What does a second `start` of the same action do to the start record? It builds the record anew and carries over only the drafts, the first usage reading, the hands and a returned review (`action.mjs:221-254`), so stored fingerprints are dropped and the owner route then refuses `no-check`. That fails on the safe side.
3. Does anything validate entries already committed against a template that gains a section? No: `validateEntry` runs only on drafts (`action.mjs:416`, `items.mjs:108`, `follow-up.mjs:79`), so the approval entries already in the ledgers are not made invalid by `## Shown to the owner`.
No question outside the repository arises.

## Research covers
Checked by reading the files listed under "Read together", by one search of `govkit/`, `AGENTS.md`, `README.md` and `govkit.yaml` for the phrases the meaning changes ("stakes", "depends on judgment", "same context", "exact text", "exactly as", "very small", "say back", "plan now", "--check"), and by searches of `tests/govkit/` for the card, template and route text the tasks change.

Report #4, with the two earlier reviews, covers every surface the meaning touches. Each place the search found that states what the change makes untrue is named in a task or in the Documentation section: the constitution (task 1); `cards/planning.md` 27-30, 44-51, 70-99, `cards/execute.md` 16-18, `cards/plan-review.md` 46-48 and 58-60, the rule, `records/plan.md` 10-12, 20-25 and 65, `records/plan-ledger.md` 82-84 and the two approval templates (task 2); `docs/action-command.md` 99-121, 173 and 198, `needs.md` rows L8 and L11, `trace.md` rows 7, 9, 11, 12, 14 and 17.

Surfaces not weighed before, none of which changes the plan:
- `govkit/docs/placement.md`, "A change that edits the kit": it asks for a placement table as the meaning's "Shown to the owner", for the wording of a card or rule to be drafted in the plan, and for a live check when the text changes what an agent does. See "Documentation reviewed" and "Meaning sound".
- `tests/govkit/render.test.mjs:49` asserts the intent stage's routes as an exact list, which task 4 lengthens; `tests/govkit/open.test.mjs:62` asserts the last line `open` prints.
- `govkit/PLAN.md:175` repeats the old review default. It is the build plan's own history and is left as it is.
- `govkit/docs/hand-over.md:73-76` is already untrue on `main` (the follow-up line under Findings).

## Meaning sound
Unchanged since the owner approved it, and sound. Each decision answers a requirement of its items: the summary asks and the recorded summary (An approval is a plain summary; The minimum is shown before the approval), the route (Planning stops only where a decision is needed, scenario 4), the fingerprint (What is recorded as approved is what was shown), the scope and say-back wording (A new capability needs a reason; scenarios 1 to 3), the template and execute wording (The meaning is measured by what the owner will observe), the default "yes" and the Where line (Fresh workers by default). The constitution wording changes one definition and clauses 9 and 11 to 14, which is what the items name, and I found no other clause it contradicts.

Least that is sufficient: yes. Keeping the review line's name, judging the Where line by review and not by command, and comparing only the Meaning part of the plan are each the cheaper choice and are argued. Nothing could go. Nothing is missing from the meaning.

Can the change be accepted against each scenario? The seven lines of `approved-is-shown` and of "Fresh workers by default" are shown by the command and its tests. Of the thirteen lines of `owner-side-of-planning`, one is shown by a test (scenario 4 of "Planning stops only where a decision is needed", the route); the others say what the owner will get "at the next intent approval", "at the next meaning approval" and the like. The kit that governs this change is the one on `main`, so those can be observed only in the first change planned after the merge; at completion the evidence for them is the delivered card and template text, and the completion entry should say so and not call them shown. The owner approved these lines in these words three times, the completion ask has a place for "what only the owner can observe", and the kit's live-check standard is marked "not yet tried" and was not asked for; so this is recorded here and is not a finding.

## Tasks faithful
Meaning line → tasks: Shown to the owner → task 1; Decisions: Approvals, Capabilities, Measured by → task 2; Approved means shown → task 3, with task 2's order of the meaning stage; Approve and plan now → task 4; Fresh workers → tasks 2 and 5; Measured by, fresh-workers line 1 → task 6. No task realizes nothing, and no meaning line is without a task.

The six corrections of the second review are in the plan as their lines say, and each now agrees with the code:
- The check before the ask (task 3): the two refusals that came first, `record-missing` for the unfilled approval or completion entry (`action.mjs:376, 387`), are lifted under `--check` only; the Meaning's own problems can be told from the rest because `checkPlan` labels each message (`plan.mjs:420-476`).
- The fixture (task 5): `no: <reason>` keeps `passPlanReview` and `passDeliveryReview` clear of `needs-independent`, which reads only the value (`action.mjs:291`).
- The kept start record (task 4): a new usage reading and no hands stop the double count in `usageTrailers`; `open` copies the record whole into the worktree (`action.mjs:611`), and the drafts it removed are skipped there and at `plan written` because an absent draft reads as untouched (`items.mjs:77`, `action.mjs:371`).
- The one-stop sentence (task 2): `open` already accepts drafted, unapproved items (`action.mjs:580`), so the change can be opened and the Meaning checked before the single ask.
- The route name has no comma.

Would each proof show its scenario? Tasks 3 to 6: yes; each names a test that takes the real order of calls, and the last proof of task 6 runs the whole suite once. Task 1: yes, a diff read against the meaning. Task 2: `check-cards` and one render show that the cards load and the text is there; whether the wording does what the items ask is for the delivery review.

Can a cheap executor follow each task from the repository alone? Yes. Each names its files, the code path and, where the order of work matters, the order. Points the delivery review should check, none of which needs the plan changed:
1. `scope` (task 2): the present sentence "For a project with no capabilities yet, propose the whole division first" must go or be rewritten; the item's scenario covers "a project with none", and the task says only what the step proposes.
2. Task 3: a draft the check never saw (an item or purpose drafted after it) must count as changed, not as absent from the comparison.
3. Task 3: the `no-check` refusal belongs after the draft checks, where the drafted `action-command.md` text puts it ("after item 5"); placed earlier it would mask the refusals that about twenty existing tests in `action.test.mjs` assert on an owner route.
4. Task 4: "Then: govkit open … and its items" has no plan to read items from; it should print the ready items as `intent approved` does, since one item is the default for a plan.
5. Tests the tasks break and do not name, all found by the whole-suite run: `render.test.mjs:49` (the intent stage's route list, task 4) and, if the executor corrects the last line `open` prints to the new order, `open.test.mjs:62`.
6. Task 2's proof runs neither `render.test.mjs` nor `framework.test.mjs`, which assert the planning card's structure (the stage cut at step 12, the step labels); a fault there surfaces only in worker B's run at the end of task 6 and would come back to the planner.
7. The trace rows 7 and 17 are given to task 1 by the Documentation section and to task 2 by the tasks; one worker does both, so nothing is lost.
8. The proof of task 6 says the whole suite runs "under 10 minutes"; no measurement stands behind that (the open follow-up on slow tests says the files were never timed apart). If it does not, the run is split by file, not repeated.

Where lines: every task goes to a worker and says so, which is right under the meaning's own default. Worker A (tasks 1 and 2) must finish before worker B starts: tasks 4 and 5 edit files and placeholders task 2 writes. The numbering gives that order and one worker runs at a time for a plan.

The Budget line still reads $5 with a stop at $7.50; the owner's answer in ledger entry 5 sets the stop at $12. The planner holds that answer; the command's cost block will not.

## Requirement changes right
Every requirement in the three items is an `add`, in two capabilities (`owner-approvals`, `work-contexts`) that have a purpose on the records branch and no requirements on the default branch. There is no `change` and no `remove`, so none can be aimed wrong. The two other wanted items on the records branch (`stale-shown-in-lists`, `wanted-items-compatible`) touch only `wanted-items`, and `git branch -a` shows one `change/` branch, this one; nothing else relies on these requirements.

## Tests reviewed
- "An owner route refuses a draft changed since the check" and "… refuses without a check": one behaviour each, one in-process call on a scratch repository; the cheapest faithful proof. Right.
- "An owner route records unchanged drafts; tasks and withdraw are not compared", in the real order with the approval entry unfilled at the check: this is the test for the fault both earlier reviews found, and it now takes the order in which the fault would show. Right. It holds three behaviours; acceptable as one scratch run.
- "accepted compares nothing written after the answer", the check taken with the completion entry unfilled: right.
- "Approve and plan now records the intent and goes on to the meaning", through `open` and `plan written` with one approval on records: right. The double count of usage is left to the executor's own tests; under the testing standard that is where it belongs.
- The Independent review line tests in `plan.test.mjs`, changed in place with the case `no: <reason>`: right.
- "A taken evidence entry names its worker", with the fake launcher: right, and cheap.
- Existing tests updated to run the check and not given a bypass, the fixture and the placeholder test assigned, and one whole-suite run as worker B's last proof: right; a shared assumption changes, which the standard allows a broad run for.
- Missing: nothing the meaning promises of the command is without a test. One case the executor should add under the standard's own rule, because no planned test would fail without it: a draft added after the check (point 2 above).
- No test for card and template wording: sound; prose presence is not a test.

## Documentation reviewed
- `govkit/constitution.md` · policy, for the owner and every agent · the owner's approved wording, compared clause by clause with the present text at lines 49-52, 78-81, 126-130, 142-169: each replacement lands on a sentence that exists, and "the second and third sentences" of clause 14 is exact with the bold title counted first. No edit needed, and none is open to a review.
- `govkit/trace.md` rows 7, 9, 11, 12, 14 and 17 as drafted · policy context, for whoever edits the kit · each is true to what the tasks build; rows 2, 5 and 13 stay true as they are. No edit needed.
- `govkit/needs.md` rows L8 and L11 as drafted: true after tasks 2 and 5. No edit needed.
- `govkit/docs/action-command.md`, the three edits as drafted: something the code cannot show (why a check must come first, and what the tie does not prove), written for its reader and true to tasks 3 and 5. No edit needed.
- Not drafted in the plan: the new wording of the planning, execute and plan-review cards, the rule and the templates, which task 2 describes by content and leaves to worker A. `docs/placement.md` asks that such wording be drafted in the plan so that the plan review can give exact edits, and the project's own instructions put final wording on a stronger model than the worker role's. Both earlier reviews took the description as enough, the content of each sentence is fixed by the meaning's decisions and by task 2, and the delivery review is independent and reads every changed sentence against the items' scenarios. I leave it there and raise no finding; the delivery review should give exact edits where the wording falls short, most of all for the rule, which every later plan is judged by.
- Nothing else is missing that a reader will need.

## Independence right
"yes: both" is right. A mistake would be costly in the sense of the definition this change itself writes: it rewrites the constitution and the rule by which every later approval is recorded, and a fault in the fingerprint either blocks every owner route or gives false assurance. It depends on judgment: two reviews in a row found a fault in the order of steps that the author's context did not see. The owner asked for both reviews to be handed over, which alone settles it. Under the new default the line would read "yes" with no reason needed, and task 5 keeps a "yes" with a reason valid.

## Findings
none

Follow-up, for the kit (target: `work-contexts`, hand-over), not part of this change: `govkit/docs/hand-over.md:73-76` says a delivery review "runs on the planner role: it has no reviewer profile of its own", while `govkit/config/model-roles.yaml` gives both reviews to the plan-reviewer role since commit b80a089d0, which changed the file and the tests and not this document. Why it matters: the document is the one place that says which model made a review the owner relies on. Evidence: `govkit/config/model-roles.yaml` (role `plan-reviewer`, its comment and workflows); `git show --stat b80a089d0`. Possible approach: correct the two sentences in a direct edit.

---

entry: 7
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: constitution and trace rows updated to the "Shown to the owner" wording
task: 1
outcome: done

## Done
`govkit/constitution.md`: the "Independent review needed" definition replaced by "Small, bounded, low-risk edit" (text as in the meaning); the Plan definition's phrase changed; clauses 9, 11, 12, 13 and the second and third sentences of 14 (with the first kept) replaced with the meaning's text. Line wrapping of replaced passages is mine; the words are the meaning's. `govkit/trace.md`: rows 9, 11, 12, 14 replaced with the Documentation section's rows; row 17 now names `develop-meaning`; row 7 now adds the "left out" part of `approve-intent` and `approve-meaning`.

## Proof observed
Compared each new passage with the meaning's text by copy while writing it (applied by script with exact-match assertions on every old text, each matching once). `git diff --stat`: constitution.md 28+/24-, trace.md 6+/6-; only the named sentences and rows changed. Quoted new text, e.g. clause 9: "The owner approves a plain summary of what is recorded (outcome, owner's time)." Not diffed against `main` by name (worktree base 5b81395b5 is the comparison). passed

## Differs from the task
no

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: cards, rule and templates changed for plain-summary approvals and fresh workers
task: 2
outcome: done

## Done
`cards/planning.md`: `understand` only when unclear; `scope` proposes only needed capabilities (existing if fits, new only if none), ask says which and why; both Ask lines ask for a plain summary recorded word for word, with the reason each remaining part is needed; `develop-meaning` now opens the change, writes the Meaning, says Independent review is "yes" unless a small, bounded, low-risk edit, and runs `govkit route planning <plan name> "plan written" --check`; `approve-meaning` asks about the written Meaning; `write-meaning` writes only the approval entry; "as summarised to and approved by the owner" wording; one-stop sentence keeps no review condition and says the change is opened and Meaning written and checked before the single ask; records line for `plan › meaning` now lists only `develop-meaning`. Routes untouched. `cards/execute.md`: every task handed unless its Where line gives the reason; changed test/detail is an implementation correction. `cards/plan-review.md`: `independence-right` judges a "no" and its reason; `tasks-faithful` judges each Where line keeping a task here. `rules/independent-review.md` rewritten. `records/plan.md`: Measured by, Independent review, Where and Meaning lead-in as specified. `records/plan-ledger.md`: Independence right question; "Shown to the owner" section after Approved. `records/governance-ledger.md`: same section. `trace.md` rows applied in task 1.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems". `node govkit/bin/render.mjs planning` shows the new `understand`, `scope` and both Ask lines. `git status`: only the named files (cards execute/plan-review/planning, constitution, three records, rule, trace) modified. passed

## Differs from the task
Slightly: `write-meaning` Mutates line changed to "the plan-ledger approval entry" and the plan-meaning records line dropped `write-meaning`, to match "writes only the approval entry". `plan-review` Notes still mention the old rule wording only generally; not changed.

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: Owner routes now refuse without a check or after a draft changed since it; --check stores the fingerprints
task: 3
outcome: done

## Done
In `govkit/bin/lib/action.mjs`: `route --check` on `intent approved`, `intent approved and planning`, `plan written` and `accepted` stores `check: {group, drafts}` (SHA-1 per draft it would commit; for `plan written` also the Meaning part of the plan file) in the start record; an unfilled approval or completion entry is reported ("still to write after the owner answers: ...") and not refused under `--check`. For `plan written`, a Meaning that passes its own checks is fingerprinted even when Tests, Documentation or tasks are not written: the check stores it, then refuses `plan-invalid` with "meaning checked; tasks not yet written: ...". The owner route refuses `no-check` and `changed-since-check` (both stop, the latter naming each draft); `accepted` needs only a check; `withdrawn` is never refused; a retry after an earlier records commit is not compared. `intent approved` and `intent approved and planning` share one check. `govkit/bin/lib/plan.mjs`: new `tasksPartProblem` to tell tasks-part problems from Meaning problems. `open` drops a stored check from the record it carries. Tests first in `tests/govkit/check-route.test.mjs` (four named tests plus one for `accepted` without a check); helpers `checked` (fixtures.mjs), `openAndPlan`, `accept`, new `finish` (flow.mjs) and the callers in action, complete, follow-up, hand, open and usage tests now run the check first; the check-route snapshot helper leaves out the start record's `check` key. `govkit/docs/action-command.md` edits applied.

## Proof observed
`node --test --test-name-pattern="owner route|accepted compares" tests/govkit/check-route.test.mjs`: 6 passed, 0 failed (the 4 named tests, the no-check `accepted` test, and the older owner-route test). The whole suite later passed once (task 6). passed

## Differs from the task
Small: (a) under `--check` the `plan written` call refuses with `plan-invalid` after storing the fingerprint, as the task's wording "the check then refuses" says; it does not return a passing report. (b) `accept` in flow.mjs runs the check without the test's seams (`beforeMerge` etc.), and the new `finish` helper takes a completion that an earlier call cut, which needs no check; callers that used `accept(repo)` from the primary checkout use `finish(repo)`. (c) The docs addition sits as a continuation of item 5 of "What `route` checks".

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: Route intent approved and planning commits the intent, keeps the start record and goes on to open and plan written
task: 4
outcome: done

## Done
`govkit/cards/planning.md`: new route `intent approved and planning` → planning, kind next, decided by `approve-intent` → approve and plan now. `govkit/bin/lib/action.mjs`: the route commits what `intent approved` commits (the name tests now use `startsWith('intent approved')` or the list of intent routes), then `carryStart` removes the committed drafts and keeps the start record marked `carriedOn`, with `hands: []`, no stored check, no records-commit marks and a new usage reading; the output prints the meaning-stage steps (12 to 15, taken from the open stage of the card) and `Then: govkit open <name> --items <ids>`, with no "Run: govkit start planning". Test `approve and plan now records the intent and goes on to the meaning` in `tests/govkit/check-route.test.mjs`; `tests/govkit/render.test.mjs` now expects the new route on the intent card.

## Proof observed
`node --test --test-name-pattern="approve and plan now" tests/govkit/check-route.test.mjs`: 1 passed (it goes through `open` and `plan written` with no `start` and finds one approval entry on records); `node govkit/bin/check-cards.mjs`: "6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems". passed

## Differs from the task
no

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: Independent review line: yes by default, no needs a small-edit reason
task: 5
outcome: done

## Done
`govkit/bin/lib/plan.mjs`: the parse keeps the reason of `no`; the check requires a reason for `no` ("no needs the reason the change is a small, bounded, low-risk edit") and none for `yes`. Tests in `tests/govkit/plan.test.mjs`: the sample plan, the parse and check cases (added `no: <reason>` passes, `yes` alone passes, `no` alone is refused) and the Where placeholder case at the old line 395 now use task 2's placeholder. The shared fixture plan line in `tests/govkit/fixtures.mjs` is `no: a fixture plan, reviewed in the test's own context`; `tests/govkit/flow.mjs` (`planFor`) and `tests/govkit/hand.test.mjs` (`HPLAN`, `planned` callers, `yes: ...` values) replace the line by pattern. `govkit/needs.md` rows L8 and L11 and the `govkit/docs/action-command.md` independent-review line edited as the Documentation section says.

## Proof observed
`node --test --test-name-pattern="Independent review" tests/govkit/plan.test.mjs`: 2 passed, 0 failed. passed

## Differs from the task
The `.replace` calls became regular-expression replaces (`/- \*\*Independent review:\*\* .*/`) so one call serves any value; the `yes: ...` strings in hand.test.mjs became `yes`, since `yes` no longer carries a reason.

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 5b81395b5
summary: A taken evidence entry names its worker
task: 6
outcome: done

## Done
`govkit/records/plan-ledger.md`, evidence entry: header key `worker:` after `outcome:` ("the hand that did the tasks, with its model; `here` when the planning session did them"). `govkit/bin/lib/hand.mjs`: when `hand wait` takes a tasks result it sets `worker: <hand id> · <model>` on each entry (the idempotent-take comparison uses the entries as set). Test `a taken evidence entry names its worker` in `tests/govkit/hand.test.mjs`, written first.

## Proof observed
`node --test --test-name-pattern="names its worker" tests/govkit/hand.test.mjs`: 1 passed. Then `node --test tests/govkit/*.test.mjs` once: 282 passed, 0 failed (about 87 seconds). passed

## Differs from the task
no

## Findings
none

---

entry: 13
kind: delivery-review
record: plan-ledger
plan: owner-facing-approvals
action: delivery-review
route: findings
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: b060faa02
summary: All six tasks are delivered as written and the suite passes (282 of 282, run by the reviewer); three findings are open: the scope step still proposes the whole division for a project with no capabilities, the check's "tasks not yet written" message tells the agent to check again after the owner has answered, and the execute card's sentence on a changed test conflicts with the testing standard; one wrong pointer in a code comment.
reviewer: independent · claude-bridge/claude-fable-5-2

## Tasks delivered
Read: the diff 5b81395b5..b060faa02 of every changed file, the plan, the six evidence entries, the rendered planning card. Run by the reviewer at b060faa02: `node govkit/bin/check-cards.mjs` ("6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems"); `node --test tests/govkit/*.test.mjs` once (282 passed, 0 failed, 93 s); one scratch run of the one-stop path (below).

- Task 1 (constitution and trace table): matches. The definition, the Plan definition's phrase, clauses 9, 11, 12, 13 and the second and third sentences of 14 read word for word as the meaning's "Shown to the owner" line; nothing else in `govkit/constitution.md` changed. Trace rows 9, 11, 12, 14, 7 and 17 are the Documentation section's rows. The proof (the diff, compared by copy) was observed and shows it; I compared each passage again. Two replaced lines are left unwrapped (the Plan definition, clause 14): cosmetic.
- Task 2 (cards, rule, templates): matches, with one gap. `understand`, both Ask lines, `develop-meaning` (opens, writes the Meaning, runs the check), `write-meaning`, `write-intent`, the one-stop sentence, the execute and plan-review cards, the rule and the three templates are as the task says; `check-cards` passes and the rendered card shows them. The two differences the evidence names (the Mutates line of `write-meaning`, the records line for `plan › meaning`) follow from "writes only the approval entry" and are right. The gap: `scope` keeps "For a project with no capabilities yet, propose the whole division first" beside the new "Propose only the capabilities the request needs" (finding 1). The plan template's lead-in now reads "Approved by the owner before the tasks are written. Approved by the owner from the summary recorded in the approval entry.": as the task worded it, but it says "Approved by the owner" twice.
- Task 3 (the check's fingerprint): matches. `--check` stores `check: {group, drafts}` in the start record; the owner route refuses `no-check` and `changed-since-check` (stop, naming each draft); the approval and completion entries are not compared; the plan is compared by its Meaning part only; `withdrawn` is never refused; one check serves both intent routes; `open` drops a stored check. Proof observed: the four named tests and the `accepted` no-check test pass. Two behaviours beyond the task's words, both sound: a retry after an earlier records commit is not compared again, and a completion whose merge is already on the default branch is finished without a check. One defect in the message of the meaning-only check (finding 2).
- Task 4 (approve and plan now as a route): matches. The route is on the card; it commits what `intent approved` commits, removes the committed drafts, keeps the start record (`carriedOn`, no hands, no check, a new usage reading), prints steps 12 to 15 and "Then: govkit open <name> --items <ids>". Proof observed: the named test goes on through `open` and `plan written` with no `start`, finds one approval entry on records, and shows `plan written` refused `no-check` until its own check is run.
- Task 5 (the Independent review line): matches. `yes` needs no reason, `no` needs one, with the refusal text asked for; `needs-independent` is untouched. The fixture, `flow.mjs`, `hand.test.mjs`, the Where-placeholder case, `needs.md` (L8, L11) and the `action-command.md` line are changed as planned. The `.replace` calls became pattern replaces and the `yes: …` test values became `yes`: both follow from the new rule. Proof observed.
- Task 6 (a taken evidence entry names its worker): matches. The template has `worker:`; `hand wait` sets `worker: <hand id> · <model>` on each taken task entry, overwriting what the worker wrote; the named test passes, and the whole suite passed once as the task's last proof.

## Nothing unplanned
- `tests/govkit/action.test.mjs`, `complete.test.mjs`, `follow-up.test.mjs`, `open.test.mjs`, `usage.test.mjs`: only callers of an owner route now run the check first (`checked`, `accept`, `finish`, `takePlan`), as the Tests section's last entry plans for the shared helpers. No assertion was weakened; none got a bypass.
- `tests/govkit/render.test.mjs`: one expectation, the new route on the intent-stage card (task 4).
- `plans/owner-facing-approvals/ledger.md`: the evidence entries of this change.

## Tests and documents delivered
Tests: each planned test exists under its planned name and passes in the reviewer's run: "an owner route refuses a draft changed since the check" (names beta, not alpha; an edited approval entry is not a change), "an owner route refuses without a check", "an owner route records unchanged drafts; tasks and withdraw are not compared" (the real order: Meaning checked with no task and the entry unfilled, tasks written, recorded; a Meaning edited after a check refused; withdrawn taken), "accepted compares nothing written after the answer, and needs a check", "approve and plan now records the intent and goes on to the meaning", the Independent review cases in `plan.test.mjs`, "a taken evidence entry names its worker". Each would fail if its behaviour broke. They were committed in the same commit as the code (b060faa02), since a worker commits nothing; the plan leaves "tests before code when tasks are handed" out.

Documents: `constitution.md`, `trace.md` and `needs.md` read as the plan's wording and are true of what was built. `docs/action-command.md`: the three edits are applied with the planned words; the first sits as a continuation of item 5 where the plan said "after item 5", which reads well. It is true of the code, with the limit it states itself. The comment above `fingerprints` in `govkit/bin/lib/action.mjs` points to item 6 of that list, which is a different check (finding 4). Nothing documented needs removing.

## Scenarios shown
owner-side-of-planning
- An approval is a plain summary · 1, 2, 3: shown by the Ask lines of `approve-intent` and `approve-meaning`, by `write-intent` and `write-meaning` ("as summarised to and approved by the owner"), and by the `## Shown to the owner` section in both approval entries, which the command refuses when empty. What the owner will observe comes at the next approval.
- A new capability needs a reason · 1, 2: shown by `scope` and the `approve-intent` Ask line.
- The minimum is shown before the approval · 1: shown by "what was left out" and "Say why each part that remains is needed" in both Ask lines.
- Planning stops only where a decision is needed · 1, 2: shown by `understand`. · 3: not fully shown: for a project with no capabilities the card still asks for the whole division (finding 1). · 4: shown by the route and its test. · 5: shown by the card's one-stop sentence and by a scratch run of mine: item drafted, `open`, Meaning written, `plan written --check` stores the fingerprints of the item draft and the Meaning with both approval entries unfilled, and one `plan written --owner` commits the item, the intent approval and the plan.
- The meaning is measured by what the owner will observe · 1: shown by the plan template's Measured by placeholder. · 2: shown by the execute card's sentence, which as worded conflicts with the testing standard (finding 3).

approved-is-shown
- What is recorded as approved is what was shown · 1, 2, 3: shown by the tests. The requirement ties the approval to "the last check run before the owner was asked"; the message printed by the meaning-only check weakens that in practice (finding 2).

fresh-workers-do-the-work
- Fresh workers by default · 1: shown by the execute card, the Where placeholder and the `worker:` line with its test. · 2: shown by the Where placeholder and `tasks-faithful`. · 3: shown by the rule, by `yes` as the default with `needs-independent` unchanged, and by the `reviewer` line the command writes. · 4: shown by `no` needing its reason, and `independence-right`.

Once finding 1 is corrected, the requirements as the items change them are true of what was built; findings 2 and 3 are needed for them to hold in practice.

## Findings
- [corrected] The `scope` step keeps "For a project with no capabilities yet, propose the whole division first", which contradicts its new first sentence and the scenario "When capabilities are proposed, for a project with none or with some, then only those the request needs are proposed" (owner-side-of-planning · Planning stops only where a decision is needed · 3); task 2 did not say to remove it · evidence: govkit/cards/planning.md, step 6 `scope`, lines 47-48 · touches: tasks · corrected: task 7 (a) deletes the sentence
- [corrected] The meaning-only check ends "The Meaning's fingerprint was stored; write Tests, Documentation and the tasks, then check again", is a `plan-invalid` refusal ending "Nothing was committed", and prints no "Ask the owner" line. In the real order the tasks are written after the owner answers, so an agent that follows it runs the last check after the answer, and a Meaning edited between the ask and that check is then recorded as approved; the message should say to ask the owner now, then write the entry and the tasks and take the route (the test asserts only the message's first words) · evidence: govkit/bin/lib/action.mjs lines 459-462; my scratch run of `plan written --check` on a Meaning-only plan · touches: delivery · corrected: task 7 (b) changes the message to ask the owner now, and its test assertion
- [corrected] The execute card's new sentence "A test or other detail that has to change is an implementation correction, recorded in the evidence, not a change of meaning" conflicts with the testing standard given to the same worker ("each [planned test] is … changed afterwards only by a plan correction, so that the promise does not bend to the code") and sits beside the card's own note "the proof itself is never changed to pass": the card should say that a planned test or proof changes through a correction of the tasks, without an owner stop, and only other detail in the evidence · evidence: govkit/cards/execute.md step 2 and Notes; govkit/standards/testing.md, "The plan's tests and the executor's" · touches: tasks · corrected: task 7 (c) rewrites the sentence: a planned test or proof changes through a tasks correction without an owner stop; other detail in the evidence
- [corrected] The comment above `fingerprints` cites "docs/action-command.md, 'What `route` checks', item 6"; the text is in item 5, and item 6 is the action's own checks · evidence: govkit/bin/lib/action.mjs line 441 · touches: delivery · corrected: task 7 (d)

---

entry: 14
kind: approval
record: plan-ledger
plan: owner-facing-approvals
action: planning
route: plan written
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Ok
base: 9049093c5
summary: Task 7, the delivery review's four corrections, sent through review and execution, the meaning unchanged, with the owner's "Ok"; the stop raised to $14.
approved: meaning

## Approved
The Meaning part as approved in entry 1, unchanged, with task 7 added
for the delivery review's four findings. The owner was offered: option 1,
"Through the kit (I recommend this)": their yes as the re-send approval, a
worker for the four fixes, a fresh delivery review, then acceptance, at
about $3 more, with the stop raised to $14; or option 2, pause. Asked
"Which one? If it's 1, please confirm the stop at $14", they answered
"Ok". Read as option 1 with the stop at $14, and told so. Shown to the owner: the four findings in plain words, the two options above, and the cost of
$9.83 so far as the kit reports it.

## What changed
The meaning: nothing. The tasks: task 7 added.

## Follow-ups read
As in entry 1.

---

entry: 15
kind: plan-review
record: plan-ledger
plan: owner-facing-approvals
action: plan-review
route: findings
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: b4f334100
summary: Fourth review, of task 7 added after the delivery review: the meaning is unchanged and sound and three of the four corrections are right, but the new execute-card sentence says a planned test is corrected through planning "without a stop for the owner", which the command does not allow and which departs from the meaning; one finding, on the tasks. The plan has already been sent back twice by its review.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: `owner-approvals` Success, "The owner is stopped only where a decision is needed … and never finds recorded as approved something they did not see".
- Wanted items: `owner-side-of-planning`, the requirement "The meaning is measured by what the owner will observe", scenario 2 ("it is corrected as implementation and is not put to the owner as a change of meaning"), and "Planning stops only where a decision is needed", scenario 3 ("for a project with none or with some"); `approved-is-shown`, "unchanged since the last check run before the owner was asked".
- Research: report #4, point (h) (`ownerRoutes`: `plan written` is refused `needs-owner` without the owner's words) and point (c) (the `scope` sentence on the whole division).
- Meaning: the decision "Measured by" ("the execute card says a changed test or detail is an implementation correction, not a change of meaning") and its Measured by line ("when a test has to change during the work, you are not stopped for it; the change appears in the evidence"). The Meaning part at b4f334100 is the same text as at 515fd0f9c, the first `plan written` (compared by diff: no difference).
- Tasks: task 7, the only change to the plan since the review that passed (entry 6, at 7ebf8a2e9; `git diff 5b81395b5 HEAD` on the plan shows seven added lines and nothing else). Tasks 1 to 6 are delivered (entries 7 to 12) and were not reviewed again.
- Ledger: entry 13 (the delivery review's four findings, each marked corrected by task 7) and entries 3, 5 and 14 (each re-send of corrected tasks, with the owner's words).
- Repository, read at b4f334100: `govkit/cards/planning.md` and `govkit/cards/execute.md` whole; `govkit/bin/lib/action.mjs` 20-34, 80-96, 355-475, 570-600; `govkit/docs/action-command.md` 99-121; `tests/govkit/check-route.test.mjs` 98-150; `govkit/rules/findings.md`; `govkit/standards/testing.md`, "The plan's tests and the executor's"; the follow-ups on the records branch. `node govkit/bin/check-cards.mjs` was run once (no problems). No test was run.

## Research sufficient
The meaning is unchanged and rests on report #4, outcome `answered`; the packet flags no report as older than its sources, and `main` still stands at the report's base (b80a089d0). What entry 6 said of each decision's support still holds.

Task 7 rests on the delivery review (entry 13), not on a report. Each of its four statements about the repository was checked and is true: the `scope` sentence is at `govkit/cards/planning.md:47-48`; the message's ending is at `govkit/bin/lib/action.mjs:461` and the test that asserts its first words at `tests/govkit/check-route.test.mjs:133`; the execute card's sentence is at `govkit/cards/execute.md:19-20`; the comment is at `action.mjs:441`, and the text it cites is item 5 of "What `route` checks" (`action-command.md:112-121`).

One question was not asked before task 7 (c) was written: can a correction of the plan's tasks go through planning without the owner? It cannot; see the finding.

## Research covers
Checked by reading the files above and by one search of `govkit/`, `tests/`, `docs/`, `AGENTS.md` and `README.md` for the four texts task 7 changes ("whole division", "then check again", "tasks not yet written", "other detail that has to change", "item 6"). Each occurs only where the task says, besides `govkit/docs/front-half-proposal.md:149`, which is the history of a proposal and is rightly left. No test asserts the `scope` sentence or the execute sentence; one test asserts the message. No surface is missed.

## Meaning sound
Unchanged since the owner approved it (entry 1), and sound, as entry 6 found; nothing new bears on it. It is still the least that is sufficient. Entry 6's note stands: most lines of `owner-side-of-planning` can be observed only in the first change planned after the merge.

The Budget line still reads $5 with a stop at $7.50; the owner's words in entry 14 set the stop at $14, and `govkit status` reports $11.22 so far. The planner holds that; the meaning is not changed for it.

## Tasks faithful
Tasks 1 to 6: as reviewed in entry 6; unchanged.

Task 7, part by part:
- (a) deleting "For a project with no capabilities yet, propose the whole division first." realizes the decision "Capabilities" and scenario 3 of "Planning stops only where a decision is needed". The step reads whole without it. Right.
- (b) the new ending of the meaning-only check realizes "Approved means shown". It is true of the code: the real route recomputes the fingerprints and leaves out the approval entry, and the test at lines 128-137 already takes `plan written` after the tasks are written with no second check. The parenthesis "the route compares only the Meaning" is a little narrow (item, purpose and research drafts the check saw are compared too), which changes nothing the executor does. Right.
- (c) does not realize the decision it names. See the finding.
- (d) "item 6" becomes "item 5": true to `action-command.md`. Right.

The proof (`--test-name-pattern="owner route"`, which takes in the test of line 128; `check-cards`; the diff) would show (a), (b) and (d). A cheap executor can follow each part from the repository alone: every text to replace is quoted and found once. The sentence of (c) is wrapped over two lines in the card, which a worker will manage.

The Where line, "a worker: four small edits in three files, handed under the default", is right.

## Requirement changes right
Every requirement in the three items is an `add`; there is no `change` and no `remove`. The one other ready item (`wanted-items-compatible`) touches only `wanted-items`, and no other plan is open on these capabilities (`govkit status`). Nothing else relies on these requirements.

## Tests reviewed
- The planned tests of tasks 3 to 6: as reviewed in entry 6, unchanged.
- Task 7 (b) makes the test "an owner route records unchanged drafts; tasks and withdraw are not compared" assert the message's new ending. The message is what an agent acts on at the one moment the order of steps matters, and the delivery review found that the old ending led the wrong way; one more pattern in an existing in-process test is the cheapest guard. Acceptable. The Tests section does not mention the changed assertion; the task names it, which is enough.
- No test for (a), (c), (d): sound; they are card prose and a comment.
- Nothing is missing.

## Documentation reviewed
- The Documentation section is unchanged, and its texts are applied (entries 7 to 12). No edit needed.
- Task 7 adds no document. Its two card sentences are worded in the task itself:
  - (a) a deletion: no edit needed.
  - (b) the message "ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner": written for the agent that reads it, and true. No edit needed.
  - (c) not true as drafted; see the finding. A wording that keeps to the meaning and to the command as it is: replace the drafted sentence with "A worker never changes a planned test or proof itself: it returns it. The planning session decides the correction and records what changed and why in the evidence, where the delivery review judges it; any other detail that has to change is recorded in the evidence too. Neither is a change of meaning, and neither is put to the owner." Whether that satisfies the testing standard's "changed afterwards only by a plan correction" is the planner's call to make; the other way is in the finding.
- `govkit/docs/action-command.md` needs no edit for (b): it does not describe the message.

## Independence right
"yes: both" is right, for the reasons entry 6 gave, and this round bears it out: the fault below lies in a sentence about when the owner is stopped, in a change whose subject is that.

## Findings
- [corrected] Task 7 (c) has the execute card say that a planned test or proof that has to change "is corrected in the plan's tasks, through planning, without a stop for the owner". The command does not allow that: the only route from planning back to the review is `plan written`, which is refused `needs-owner` without the owner's words whatever changed, requires a filled approval entry and, since task 3, a check; `checkReviewedPlan` then requires the plan to be reviewed again. This change's own three corrections of tasks each stopped the owner (entries 3, 5 and 14), and the offered follow-up "A plan review's findings on the tasks alone cannot go back to review without a new owner approval" records the same. The sentence also departs from the meaning it is said to realize: the decision says a changed test "is an implementation correction", and its Measured by line says "you are not stopped for it; the change appears in the evidence", where the task puts the change in the plan's tasks and, in practice, before the owner. A card that promises "without a stop for the owner" on an owner route invites recording an approval that was not given. Reword (c) so that it is true of the kit as it is: either the correction stays in execute, decided by the planning session and not the worker, recorded in the evidence and judged by the delivery review (wording under "Documentation reviewed"; it keeps the meaning word for word, and the testing standard's "plan correction" must then be read as the planner's correction), or it says "through planning" and drops "without a stop for the owner", in which case that Measured by line cannot be shown for a planned test until the follow-up is delivered, which touches the meaning and is the owner's to decide · evidence: plan task 7 (c); `govkit/bin/lib/action.mjs:363-367` and `88-93`; `govkit/cards/planning.md` Routes; ledger entries 3, 5, 14; `records:follow-ups/a-plan-review-s-findings-on-the-tasks-al-20261204.md`; the plan's Meaning, decision "Measured by" and its second Measured by line · touches: tasks · corrected: task 7 (c) takes the reviewer's wording, the owner's choice X after the third send-back

---

entry: 16
kind: approval
record: plan-ledger
plan: owner-facing-approvals
action: planning
route: plan written
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: X
base: 8f51c59e2
summary: Task 7 (c) takes the plan reviewer's wording, the owner's choice X after the plan was sent back a third time.
approved: meaning

## Approved
The Meaning part as approved in entry 1, unchanged, with task 7 (c)
reworded. Under the two-rounds rule the owner was shown what keeps
failing (one sentence promising a tasks correction without an owner
stop, untrue of the kit) and offered X (the reviewer's wording, quoted to
them in full), Y (drop the sentence, a follow-up) or Z (pause), with X
recommended, about $14-15 expected and the stop to be raised to $16. They
answered "X". The $16 was not confirmed: the stop stays at $14.

## What changed
The meaning: nothing. The tasks: task 7 (c) reworded.

## Follow-ups read
As in entry 1.

---

entry: 17
kind: plan-review
record: plan-ledger
plan: owner-facing-approvals
action: plan-review
route: passed
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 4a5e2324d
summary: Fifth review, of task 7 with its part (c) reworded: the meaning is unchanged and sound, the one change since the last review is the execute-card sentence, which is now true of the kit and keeps to the meaning word for word; the four corrections can each be followed from the repository; no finding, three points for the delivery review to check.
reviewer: independent · claude-bridge/claude-fable-5-2
meaning-unchanged: yes

## Read together
- Purposes: `owner-approvals` Success, "The owner is stopped only where a decision is needed … and never finds recorded as approved something they did not see"; `work-contexts` Success, "tasks and reviews are made by fresh workers".
- Wanted items: `owner-side-of-planning`, "The meaning is measured by what the owner will observe", scenario 2 ("it is corrected as implementation and is not put to the owner as a change of meaning"), and "Planning stops only where a decision is needed", scenario 3 ("for a project with none or with some"); `approved-is-shown`, "unchanged since the last check run before the owner was asked".
- Research: report #4, point (c) (the `scope` sentence on the whole division) and point (h) (owner routes; `--check` stored nothing at the report's base).
- Meaning: the decision "Measured by" ("the execute card says a changed test or detail is an implementation correction, not a change of meaning") and its second Measured by line ("you are not stopped for it; the change appears in the evidence"). `git diff 515fd0f9c HEAD` on the plan has its first difference in the Tests section: the Meaning part is the text of the first `plan written`.
- Tasks: task 7. `git diff 8f51c59e2 HEAD` on the plan shows one changed line, the Do line of task 7, and in it only part (c). Tasks 1 to 6 are delivered (ledger entries 7 to 12) and were not reviewed again.
- Ledger: entry 13 (the delivery review's four findings), entry 15 (the fourth review's one finding and the wording it offered) and entry 16 (the owner's "X" for that wording).
- Repository, at 4a5e2324d: `govkit/cards/execute.md` and `govkit/cards/worker.md` whole; `govkit/cards/planning.md` 20-135; `govkit/cards/delivery-review.md` 28-45; `govkit/bin/lib/action.mjs` 425-500 and the lines that set `pending`; `tests/govkit/check-route.test.mjs` 95-150; `govkit/docs/action-command.md` 105-122; `govkit/standards/testing.md`, "The plan's tests and the executor's"; `govkit/records/plan-ledger.md` 128-140. `node govkit/bin/check-cards.mjs` was run once (no problems). No test was run.

## Research sufficient
The meaning is unchanged and rests on report #4, whose outcome is `answered`. The packet flags no report as older than its sources, and `main` still stands at the report's base (b80a089d0). Each decision's support is as the earlier reviews recorded it; nothing in this round bears on it.

Task 7 rests on the delivery review (entry 13) and, for part (c), on the fourth plan review (entry 15), not on a report. Each statement it makes about the repository was checked again at this commit and is true:
- (a) the sentence is in step `scope`, `govkit/cards/planning.md:47-48`, once.
- (b) the ending "write Tests, Documentation and the tasks, then check again" is at `govkit/bin/lib/action.mjs:461`, once; the test that asserts the message is "an owner route records unchanged drafts; tasks and withdraw are not compared" (`tests/govkit/check-route.test.mjs:133`).
- (c) the sentence to replace is at `govkit/cards/execute.md:19-20`, once.
- (d) the comment is at `action.mjs:441`; the text it cites is the continuation of item 5 in `govkit/docs/action-command.md:112-119`, and item 6 is the action's own checks.

The question the fourth review found unasked (can a correction of the tasks go through planning without the owner?) is no longer in play: the new wording keeps the correction in `execute`, whose two routes, `delivered` and `findings`, are not owner routes. No other question is missing.

## Research covers
Checked by reading the files above and by one search of `govkit/`, `tests/`, `docs/`, `AGENTS.md` and `README.md` for the texts task 7 changes ("whole division", "then check again", "tasks not yet written", "item 6") and of the cards, rules, standards, records and docs for what bears on (c) ("plan correction", "planned test", "proof itself", "never changed to pass"). Each text to change occurs only where the task says, besides `govkit/docs/front-half-proposal.md:149`, a proposal's history, rightly left. What bears on (c) and is not changed: the testing standard's "changed afterwards only by a plan correction", the execute card's note "the proof itself is never changed to pass", and the delivery review's "Each planned test exists, was committed as planned". They are weighed under "Tasks faithful". No surface is missed.

## Meaning sound
Unchanged since the owner approved it (entry 1) and sound, as the third review found; it delivers the three items and serves both purposes. It is still the least that is sufficient: nothing could go, nothing is missing. Each scenario can be accepted against, most of those of `owner-side-of-planning` only at the first change planned after the merge.

The Budget line still reads $5 with a stop at $7.50. The owner's words set the stop at $14 (entry 14), the $16 was not confirmed (entry 16), and `govkit status` reports about $12.19 so far. The planner holds that; the meaning is not changed for it.

## Tasks faithful
Tasks 1 to 6: delivered, unchanged in the plan, as reviewed in entry 6.

Task 7 realizes the three decisions it names and no other line; no part of it realizes nothing.
- (a) → decision "Capabilities", and scenario 3 of "Planning stops only where a decision is needed". The step reads whole without the sentence ("… and why. Talk it through until the owner agrees."). Right.
- (b) → decision "Approved means shown". The new ending is true of the code: the real route recomputes the fingerprints, leaves the approval entry and the tasks out, and the test at lines 128-137 already takes `plan written` after the tasks are written with no second check. The task's parenthesis "the route compares only the Meaning" is narrow (item, purpose and research drafts the check saw are compared too); it is an aside to the executor, not text to be written, and changes nothing done.
- (c) → decision "Measured by". The new sentence is the one the fourth review offered and the owner chose (entry 16), copied without a difference. It now holds on each count the earlier wording failed:
  - True of the command: the correction is decided in `execute` and recorded in the evidence; neither route of `execute` asks for the owner, and `assess-returns` already says "Correct inside the task".
  - True to the meaning: the item's scenario says "corrected as implementation and is not put to the owner as a change of meaning", the decision says "an implementation correction, not a change of meaning", and the Measured by line says "you are not stopped for it; the change appears in the evidence". The sentence says each of these.
  - Consistent with what stands beside it. The worker card has a worker "Correct only what is inside the unit" and return a unit it cannot complete, which is "it returns it". The testing standard's "changed afterwards only by a plan correction" is carried over from the old kit, and its header says to read the minimal kit's actions where it names an old one; read as the planning session's decided and recorded correction, it is kept in its purpose (the promise does not bend to the code, because the one who wrote the code does not change the test and the delivery review judges the change). The note "the proof itself is never changed to pass" still stands: a proof corrected for a stated reason, on record and judged, is not a proof changed to pass.
- (d) → decision "Approved means shown" (the comment that points to its documentation). Right.

The proof (`--test-name-pattern="owner route"`, which runs the test of line 128 with its changed assertion; `check-cards`; the diff) would show (a), (b) and (d), and that (c) was applied as worded. A cheap executor can follow each part from the repository alone: every text to replace is quoted and found once. The sentences of (a) and (c) are each wrapped over two lines in their card, which a worker will manage.

The Where line, "a worker: four small edits in three files, handed under the default", is right.

For the delivery review to check, none of them a fault in the plan:
1. The sentence of (c) is in the execute card, which a tasks worker is not given. That is the right place for it (it tells the planning session what to do with a return), and the worker is held by its own card and the testing standard; the delivery review should see that the applied sentence reads as an instruction to the planning session and that the step still reads whole.
2. After (b), the check's message must still begin "meaning checked; tasks not yet written:", which the plan (task 3) and the test both rely on; only the ending changes.
3. The diff of task 7 should hold exactly: one deleted sentence in `planning.md`, one sentence replaced in `execute.md`, one message ending and one comment in `action.mjs`, one assertion in `check-route.test.mjs`.

## Requirement changes right
Every requirement in the three items is an `add`; there is no `change` and no `remove`. Both capabilities have no requirements yet on the default branch. The one other wanted item (`wanted-items-compatible`, ready) touches only `wanted-items`, and `govkit status` shows no other open plan. Nothing else relies on these requirements.

## Tests reviewed
- The planned tests of tasks 3 to 6: delivered and unchanged in the plan, as reviewed in entry 6.
- Task 7 (b) makes the existing test "an owner route records unchanged drafts; tasks and withdraw are not compared" assert the message's new ending. The behaviour protected is named (the agent is told to ask the owner at the one moment the order of steps decides whether "approved is shown" holds), the risk is credible (the delivery review found the old ending led the other way), and one more pattern in an in-process test that already exists is the lowest cost. The message is text an agent acts on, not prose judged for quality, so an exact-text assertion on its ending is within the standard. The Tests section does not list the changed assertion; the task names it, which is enough for a one-line change.
- No test for (a), (c) and (d): sound. They are card prose and a comment; the standard says prose presence is no proof, and the delivery review reads them.
- Nothing is missing.

## Documentation reviewed
- The Documentation section is unchanged since entry 6 and its texts are applied (entries 7 to 12). No edit needed.
- Task 7 adds no document; it words two kit texts in the task itself:
  - (a) a deletion. No edit needed.
  - (b) "ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner": for the agent that reads the refusal, and true of the code. No edit needed.
  - (c) "A worker never changes a planned test or proof itself: it returns it. The planning session decides the correction and records what changed and why in the evidence, where the delivery review judges it; any other detail that has to change is recorded in the evidence too. Neither is a change of meaning, and neither is put to the owner.": policy the code cannot show, written for the planning session that runs `execute`, and true (see "Tasks faithful"). No edit needed.
  - (d) a pointer in a comment, true once changed. No edit needed.
- `govkit/docs/action-command.md` does not quote the check's message and needs no edit for (b). Nothing a reader will need is missing.

## Independence right
"yes: both" is right. The owner asked for both reviews to be handed to a worker, and the change rewrites the kit's own rules of approval: a mistake would be recorded approvals the owner did not give, and most of the change is card wording that only judgment can check. The last two rounds bear it out: each fault found lay in a sentence about when the owner is stopped.

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: owner-facing-approvals
action: execute
route: delivered
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 02d2a6395
summary: Task 7: four corrections from the delivery review applied
task: 7
outcome: done

## Done
(a) Deleted the "no capabilities yet" sentence in `govkit/cards/planning.md` (scope step). (b) In `govkit/bin/lib/action.mjs` the meaning-only check message now ends "ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner."; the assertion in `tests/govkit/check-route.test.mjs` checks that ending. (c) Replaced the execute card sentence in `govkit/cards/execute.md` with the worker-returns-test wording. (d) Comment "item 6" became "item 5" in `action.mjs`.

## Proof observed
`node --test --test-name-pattern="owner route" tests/govkit/check-route.test.mjs`: 4 tests, all pass (after dropping a `$` anchor I had put in the new assertion regex). `node govkit/bin/check-cards.mjs`: no problems. `git diff --stat` shows four files: action.mjs, execute.md, planning.md, check-route.test.mjs. passed

## Differs from the task
no

## Findings
none

---

entry: 19
kind: delivery-review
record: plan-ledger
plan: owner-facing-approvals
action: delivery-review
route: passed
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: 0f10f76d7
summary: Second delivery review, of the whole delivery at 0f10f76d7: all seven tasks are delivered as written, the four corrections of task 7 are exactly the four edits and one assertion planned, the suite passes (282 of 282, run by the reviewer) and a scratch run of the real order behaves as the items say; no finding, two follow-ups offered.
reviewer: independent · claude-bridge/claude-fable-5-2

## Tasks delivered
Read: the packet; the diff `main...0f10f76d7` of every changed file under `govkit/` and `tests/govkit/check-route.test.mjs`; the diff `02d2a6395..0f10f76d7` (task 7); the ledger's entries 13 to 18; the planning card as rendered at each stage. Run by the reviewer at 0f10f76d7: `node govkit/bin/check-cards.mjs` ("6 actions, 5 rules, 7 records, 2 topics, 8 profiles: no problems"); `node --test tests/govkit/*.test.mjs` once (282 passed, 0 failed, 96 s); a comparison by script of each new constitution passage with the meaning's text; one scratch run of the one-stop path on a plan as `govkit open` writes it (below). The worktree was clean before and after.

- Task 1 (constitution and trace table): matches. The definition, the Plan definition's phrase, clauses 9, 11, 12, 13 and the second and third sentences of clause 14 are each found in `govkit/constitution.md` word for word as the meaning's "Shown to the owner" line gives them (compared with whitespace collapsed; the sentence of clauses 11 and 12 is found twice, the others once). Nothing else in the file changed. Trace rows 9, 11, 12, 14, 7 and 17 are the Documentation section's rows. The proof (the diff, compared by copy) was observed and shows what it claims. Two replaced lines are left unwrapped: cosmetic.
- Task 2 (cards, rule, templates): matches. `understand` runs only for an unclear request; `scope` proposes only what the request needs and says which capability is existing or new and why; both Ask lines ask for a plain summary with what was left out, why each remaining part is needed and what a yes sets going, recorded word for word; `develop-meaning` opens the change, writes the Meaning and runs the check; `write-meaning` writes only the approval entry; the one-stop sentence stands without the review condition; the execute and plan-review cards, the rule and the three templates are as the task says. The two differences the evidence names (the Mutates line of `write-meaning`, the records line of `plan › meaning`) follow from the task. `check-cards` passes and the rendered card shows the steps (intent stage 1 to 11, open stage 2 and 12 to 15; the second `next` route does not move the split). The plan template's lead-in says "Approved by the owner" twice in a row: it is the task's wording applied, and reads clumsily, no more.
- Task 3 (the check's fingerprint): matches. `--check` on an owner route stores `check: {group, drafts}` in the start record; the owner route refuses `no-check` and `changed-since-check` (both stop, the second naming each draft); the approval and completion entries are left out; the plan is compared by its Meaning part; `withdrawn` is not refused; one check serves both intent routes; `open` drops a stored check. Proof observed: the named tests pass in my run. A retry after an earlier records commit is not compared again, which is beyond the task's words and sound.
- Task 4 (approve and plan now): matches. The route is on the card (kind next, decided by `approve-intent` → approve and plan now); the code commits what `intent approved` commits, removes the committed drafts, keeps the start record with `carriedOn`, no hands, no check and a new usage reading, and prints the meaning-stage steps and "Then: govkit open <name> --items <ids>". Proof observed: the named test passes.
- Task 5 (the Independent review line): matches. `yes` needs no reason, `no` needs one, with the refusal text asked for; `needs-independent` is untouched; the fixture, `flow.mjs`, `hand.test.mjs`, the Where-placeholder case, `needs.md` rows L8 and L11 and the `action-command.md` line are as planned. The pattern replaces and the plain `yes` values in the tests follow from the new rule. Proof observed.
- Task 6 (a taken evidence entry names its worker): matches. The evidence template has `worker:`; `hand wait` sets `worker: <hand id> · <model>` on each entry of a tasks result. Proof observed: the named test passes, and the suite passed whole.
- Task 7 (the four corrections): matches exactly. The diff `02d2a6395..0f10f76d7` outside the ledger is: (a) the sentence "For a project with no capabilities yet, propose the whole division first." gone from `scope`, the step reading whole without it; (b) the meaning-only check's message still begins "meaning checked; tasks not yet written:" and now ends "ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner.", with the one test assertion changed to require that ending; (c) the execute card's sentence replaced by the planned wording, copied without a difference (the wording the owner chose, ledger entry 16); it reads as an instruction to the planning session and the step reads whole; (d) the comment says "item 5". Nothing else changed. Proof observed: the "owner route" tests and `check-cards` pass in my run; the diff shows the four edits and the one assertion.

## Nothing unplanned
- `tests/govkit/action.test.mjs`, `complete.test.mjs`, `follow-up.test.mjs`, `open.test.mjs`, `usage.test.mjs`: callers of an owner route now run the check first, through the shared helpers the Tests section's last entry names (`checked`, `accept`, the new `finish`). Planned there as a consequence of task 3, though the file list shows "no task". None got a bypass.
- `tests/govkit/render.test.mjs`: one expectation, the new route on the intent-stage card (task 4).
- `plans/owner-facing-approvals/ledger.md` and `plan.md`: this change's own records.

## Tests and documents delivered
Tests: each planned test exists under its planned name in the planned file and passed in the reviewer's run of the whole suite: "an owner route refuses a draft changed since the check, and names it", "an owner route refuses without a check", "an owner route records unchanged drafts; tasks and withdraw are not compared", the `accepted` test, "approve and plan now records the intent and goes on to the meaning", the Independent review cases of `plan.test.mjs`, "a taken evidence entry names its worker". Each asserts the behaviour through `route`, `open` or `hand wait` and would fail if it broke. They were committed in the same commit as their code, since a worker commits nothing; the plan leaves "tests before code when tasks are handed" out. Task 7 changed one assertion of a planned test, as its Do line says; the assertion became stricter.

The test's Meaning-only plan cuts everything after "## Tasks", which is not what `govkit open` writes (the template's Tests, Documentation and task placeholders stay). I ran that case myself on the plan as `open` writes it: the check reports the five placeholder problems as "meaning checked; tasks not yet written", stores the fingerprints of the item draft and of the Meaning, and ends with the new message. The code holds where the test does not reach.

Documents: `constitution.md` reads as the reviewed wording. `trace.md`, `needs.md` (L8, L11) and the three edits of `docs/action-command.md` are applied with the planned words and are true of the code, the last with the limit it states itself ("it cannot prove what the owner read"). The first `action-command.md` edit sits as a continuation of item 5, where the plan said "after item 5", and the code comment now points there. Nothing documented repeats what the code shows; nothing is named for removal.

## Scenarios shown
What can be shown before the merge is the kit's text, its code and its tests; what the owner will observe for most lines of `owner-side-of-planning` comes at the first change planned with the merged kit, as the plan reviews said.

owner-side-of-planning
- An approval is a plain summary · 1, 2: the Ask lines of `approve-intent` and `approve-meaning`. · 3: "Record the summary word for word in the approval entry" in both Ask lines, and the `## Shown to the owner` section in both approval templates.
- A new capability needs a reason · 1, 2: `scope` ("an existing one when its purpose fits, and a new one only when none fits … The ask says which is existing and which is new, and why") and the `approve-intent` Ask line.
- The minimum is shown before the approval · 1: "what was left out" and "Say why each part that remains is needed" in both Ask lines.
- Planning stops only where a decision is needed · 1, 2: `understand`. · 3: `scope`, now without the whole-division sentence (task 7 a); the gap of the first delivery review is closed. · 4: the route `intent approved and planning` and its test, which goes on through `open` and `plan written` with no `start`. · 5: the one-stop sentence of `approve-intent`, and my scratch run: item drafted, `open`, Meaning written, `plan written --check` with both approval entries unfilled, then one `plan written --owner` commits the item, the intent approval and the plan.
- The meaning is measured by what the owner will observe · 1: the Measured by placeholder of `records/plan.md`. · 2: the execute card's sentence (task 7 c): the worker returns a planned test, the planning session decides and records the correction in the evidence, and it is not put to the owner. The testing standard's "changed afterwards only by a plan correction" is left as it is and is read as that correction; the plan review weighed this (entry 17) and the owner chose the wording (entry 16).

approved-is-shown
- What is recorded as approved is what was shown · 1: the test, and my scratch run (the item draft rewritten after the check: refused `changed-since-check`, naming `item.alpha.md` and saying to check again and show the owner the changed text). · 2: the test (`no-check`, "run … --check"). · 3: the test, and my scratch run (the draft put back: the route commits). The check's message now tells the agent to ask the owner at that point (task 7 b), so the last check is the one before the ask.

fresh-workers-do-the-work
- Fresh workers by default · 1: the execute card ("Hand every task on … unless its Where line says why"), the Where placeholder, and the `worker:` line with its test. This change's own evidence entries carry no `worker:` line, because the kit that governed it is the one on `main`; the line appears from the next change on. · 2: the Where placeholder and `tasks-faithful`. · 3: the rule, `yes` as the default with `needs-independent` unchanged, and the `reviewer` line the command writes. · 4: `no` refused without its reason, and `independence-right`.

The requirements, once added as the items say, are true of what was built.

## Findings
none

Follow-ups noticed, for the planning session to add (not findings: neither makes a requirement untrue):
- Target `owner-approvals`: the last line `govkit open` prints is still "Then: govkit route planning <name> "plan written" --owner "<their words>"", with no mention of the check. After "approve and plan now" or on the one-stop path no `start` runs at the open stage, so the hint to check first is not printed there; an agent that follows the line is refused `no-check` and told what to run, so nothing wrong is recorded. Seen in my scratch run and at the end of `open` in `govkit/bin/lib/action.mjs`. A possible approach: have the line name `--check` first.
- Target the kit's direct-work plan: `govkit/PLAN.md`, in its list of decisions (line 175), still says "A review is independent when the stakes are high or the plan depends on judgment", which this change replaces with the fresh-worker default. The same list could note the new default. `records/plan.md`'s lead-in "Approved by the owner … Approved by the owner …" could be joined into one sentence at the same time.

---

entry: 20
kind: completion
record: plan-ledger
plan: owner-facing-approvals
action: completion
route: accepted
date: 2026-12-05
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Appprve
base: f9f6f9c5d
summary: The owner accepted the change: plain-summary approvals, approval refused when a draft changed since its check, fresh workers and reviews by default.
outcome: accepted

## Scenarios
- owner-side-of-planning · An approval is a plain summary · 1: at the next intent approval, you get each item with its capability highlighted, the new-or-existing reason, and what a yes sets going, without record text. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · An approval is a plain summary · 2: at the next meaning approval, you get what will be built, what it does in practice and what a yes sets going, in plain words. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · An approval is a plain summary · 3: in the approval record you can open, the summary you were shown appears word for word. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · A new capability needs a reason · 1: when an item fits an existing capability, the ask says how it adds to it and no new capability is proposed. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · A new capability needs a reason · 2: when a new capability is proposed, the ask says what it is and why the item belongs there. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · The minimum is shown before the approval · 1: each approval ask has a "what I cut" part before you answer. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · Planning stops only where a decision is needed · 1: a clear request goes straight to a proposal, with no say-back stop. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · Planning stops only where a decision is needed · 2: an unclear request gets one question about what is unclear, then a proposal. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · Planning stops only where a decision is needed · 3: the capabilities proposed are only the ones the items touch. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · Planning stops only where a decision is needed · 4: after "approve and plan now", the next thing you see is the meaning, with no restart in between. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · Planning stops only where a decision is needed · 5: for one small item, you are asked once, for intent and meaning together. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · The meaning is measured by what the owner will observe · 1: in the meaning you approve, each "Measured by" line describes what you will see, naming no test, file or command. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- owner-side-of-planning · The meaning is measured by what the owner will observe · 2: when a test has to change during the work, you are not stopped for it; the change appears in the evidence. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- approved-is-shown · What is recorded as approved is what was shown · 1: when a draft is edited after the check, the kit refuses to record your approval and names the draft. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- approved-is-shown · What is recorded as approved is what was shown · 2: when no check was run, the kit refuses to record your approval and says to check first. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- approved-is-shown · What is recorded as approved is what was shown · 3: when nothing changed, your approval is recorded as before. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- fresh-workers-do-the-work · Fresh workers by default · 1: each normal task's evidence names the worker that did it. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- fresh-workers-do-the-work · Fresh workers by default · 2: a task the planner did itself says in its Where line why it was a small, bounded, low-risk edit. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- fresh-workers-do-the-work · Fresh workers by default · 3: each review entry says it was made by an independent worker, with its model. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.
- fresh-workers-do-the-work · Fresh workers by default · 4: a change whose reviews stayed in the planner's context says why in its meaning, which you saw. · evidence: tasks 1-7 evidence entries and the second delivery review (282 of 282 tests, a scratch run in the real order); shown to the owner in plain words; reported by the agent, the owner to observe at the next change.

## Waived
none. The owner was told the cost stood at $14.11 against the $14 stop and accepted with "Appprve".

## Follow-ups raised
- Task-only and delivery corrections need a new owner approval · owner-approvals · open
- Worker costs show as $0 (hand wait cost: 0) · new capability · open
- A later item on model selection and context management · work-contexts · open
- hand-over.md names the old reviewer role · work-contexts · open
- open's last line omits the check · owner-approvals · open
- PLAN.md states the old review rule · new capability · open
- Duplicate Paseo workspaces per change · new capability · open
- Research report's answers field · new capability · open
- Intent approval's "What comes next" filled early · owner-approvals · open
- Meaning-stage steps print only after open · new capability · open

## Not accepted
none

## Integrated
- Merged: f9f6f9c5d (change/owner-facing-approvals) into main
- owner-approvals: added R1 · An approval is a plain summary
- owner-approvals: added R2 · A new capability needs a reason
- owner-approvals: added R3 · The minimum is shown before the approval
- owner-approvals: added R4 · Planning stops only where a decision is needed
- owner-approvals: added R5 · The meaning is measured by what the owner will observe
- owner-approvals: added R6 · What is recorded as approved is what was shown
- work-contexts: added R1 · Fresh workers by default
- Items delivered: owner-side-of-planning, approved-is-shown, fresh-workers-do-the-work
