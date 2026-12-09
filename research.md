entry: 1
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 7e630ff63
summary: Which repository surfaces list wanted items or decide that one is stale, and when does an item become stale?
concerns: the request "the item list shows a stale item as ready" (plan stale-item-in-lists); the capability and items it needs
status: answered by report 2

## Question
Two questions, asked together because one reading of the code answers both.

1. Which repository surfaces relate to this work: every place that lists
   wanted items with a state, every place that decides an item is stale, and
   the tests and documents that describe either?
2. When does a wanted item become stale: what event makes it so, and at what
   point in the actions could that be seen?

The decisions they serve: which lists the item must cover (one requirement
or several); whether "stale" in a list can mean exactly what `govkit open`
refuses as stale; and, for the owner's addition ("to exit planning we should
have no stale items; checked in review as well"), where a check can stand,
given when requirements actually change.

## Where to look
The repository only: `govkit/bin/lib/`, `tests/govkit/`, `govkit/docs/`,
`govkit/cards/`, `govkit/records/`, `govkit/constitution.md`. Nothing
outside it can change the decision.

## Budget and stop
About half an hour of reading. Stop when every caller of the list function
and of the staleness check has been read.

## Handed to
Answered here: the surfaces are few and the planner needs them in view to
shape the requirements.

---

entry: 2
kind: report
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: none needed
base: 7e630ff63
summary: One function builds every item list and never asks whether an item is stale; an item goes stale only when the default branch moves (a completion or direct work), never during planning.
concerns: the request "the item list shows a stale item as ready" (plan stale-item-in-lists); the capability and items it needs
answers: 1
outcome: answered

## Answer
Observed, at commit 7e630ff63.

1. Every list of wanted items is built by `itemLines` from the view of
   `projectItems` (both in `govkit/bin/lib/inputs.mjs`). An item's state
   comes from `itemStates` (`govkit/bin/lib/plan.mjs`): delivered, in
   progress, waiting on its dependencies, else `ready`. None of the three
   calls the staleness check, so a stale item with its dependencies
   delivered is shown as `ready`, and passes the `--ready` filter.
2. Staleness is decided by one function, `staleOf` (`inputs.mjs`), and has
   three causes: a requirement the item changes or removes does not read at
   the default branch as it did at the item's base; the item adds a
   requirement whose name is live at the default branch; the item changes
   or removes a requirement and its base is not a commit of the repository.
   `govkit open`, the route `plan written` and completion (`--check`, the
   route `accepted`, and again inside the merge) refuse on it with
   `item-stale`.
3. Requirements live on the default branch and change only when a change is
   merged at completion, or by direct work. So an item becomes stale at
   another change's completion (or a direct edit), not when another item is
   approved. Two wanted items that change the same requirement are both
   fresh until one is delivered; the other is stale from that merge on.
4. No check compares wanted items with each other for touching the same
   requirement. `checkItems` checks only dependencies (unknown ids, cycles);
   `checkItem` checks one item against the requirements at the default
   branch. The planning card's `shape-items` step asks the planner to settle
   overlaps by judgment.
5. A stale item is made fresh by drafting it again and taking an owner's
   route: the command then writes the present default commit as its base
   (`checkIntentDrafts` collects an untouched draft of a stale item for this
   reason).

Inferred: a list can use `staleOf` as it is, so "stale" in a list would mean
exactly what `open` refuses. Each list call would read the requirements of
each wanted item's capabilities at two commits; the cost was not measured.

Confidence: high for 1 to 5; they were read, not run.

## Repository surfaces
- `govkit/bin/lib/inputs.mjs` · `itemLines`, `itemLine`, `projectItems`,
  `staleOf` · the list and the staleness check · `exists`
- `govkit/bin/lib/plan.mjs` · `itemStates`, `checkItems`, `checkItem` ·
  where `ready` is derived; no staleness, no item-against-item check ·
  `exists`
- `govkit/bin/lib/items.mjs` · `items` (`govkit items`, with `--ready`,
  `--all`, `--capability`), `checkIntentDrafts` · a list caller; what a
  planning route checks of item drafts · `exists`
- `govkit/bin/lib/action.mjs` · `next` without a name (a list), `readyLines`
  ("What can be planned now" after `intent approved`), `open` and the route
  `plan written` (the `item-stale` refusals, and `item-not-ready`) ·
  `exists`
- `govkit/bin/lib/inputs.mjs` · `inputsBlock` · "Wanted items" in the
  planning inputs · `exists`
- `govkit/bin/lib/hand.mjs` · `status` ("Wanted items") · a list caller ·
  `exists`
- `govkit/bin/lib/complete.mjs` · "Now ready" after completion; the
  `item-stale` refusals of completion · `exists`
- `tests/govkit/action.test.mjs`, `complete.test.mjs`, `hand.test.mjs`,
  `open.test.mjs` · assert list lines by exact text, and the `item-stale`
  refusals; fixtures that make an item stale exist in `open.test.mjs` and
  `complete.test.mjs` · `exists`
- `govkit/docs/action-command.md` ("Opening a change") · says an item is
  ready only when it is not stale, which the lists do not honour;
  `govkit/docs/completion.md` · `exists`
- `govkit/cards/planning.md`, `govkit/cards/plan-review.md` · neither names
  stale items; the review has no step that reads the other wanted items for
  staleness · `exists`
- `govkit/constitution.md` clause 18 · "If a requirement an item changes has
  changed underneath, the change is not completed until the item is approved
  again" · `exists`
- Capabilities, wanted items, follow-ups, other research, open plans: none
  recorded (the records branch does not exist yet).

## External sources
none needed

## What this changes
- The list item can be one requirement over one function: every list shows
  staleness the same way, and "stale" can mean exactly what `open` refuses.
- The owner's addition cannot be read as "catch it when planning changes a
  requirement": planning changes none. It can stand in two places: a check
  at planning's exits and at the plan review that no wanted item is stale;
  and a check that no two wanted items touch the same requirement, which is
  where a later staleness is foreseeable. Which of these is wanted is the
  owner's to say.

## Not checked
- The cost of running `staleOf` for every wanted item on every list call.
- `legacy/`: the old kit had no wanted items in this form.
- The tests were read, not run.

## Supersedes
none

---

entry: 3
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: b80a089d0
summary: Which repository surfaces carry the owner's approvals, the say-back and scope steps, approve-and-plan-now, minimum sufficiency, where tasks run, the Measured by line, the owner route's check, and the review default?
concerns: govkit kit (cards, rules, records, commands, constitution)
status: open

## Question
Which repository surfaces relate to this work, and for each, what does it
say or do now? The work is: (a) how the planning and execute cards present
approvals to the owner (the approve-intent and approve-meaning asks; the
"exactly as it will be recorded" wording); (b) the say-back step
(`understand`); (c) the scope step's "whole division" instruction; (d) the
"approve and plan now" option: is there a route for it, what the command
does with it, and how a small item becomes one stop; (e) minimum
sufficiency: where any card, rule, template or standard mentions it; (f)
where tasks run: the plan's Where line, the execute card, clause 14 of the
constitution; (g) the "Measured by" line of the plan template and any check
on it; (h) the owner routes (`govkit route ... --check` and the routes that
record an owner's approval, such as "intent approved" and the meaning
approval): what `--check` records, whether anything compares a draft at
route time with the draft at the last check; (i) the independent-review
default: clause 13, the plan's Independent review line, the
`independent-review` rule, the plan-review and delivery-review cards,
`needs-independent` in the code, and the tests covering each.

Decision it serves: which capabilities this change needs, how the request
divides into wanted items, what requirements each item states, and how
large each is (one stop or two).

## Where to look
The repository only: govkit/constitution.md, govkit/cards/, govkit/rules/,
govkit/records/, govkit/standards/, govkit/preamble/, govkit/bin/ (lib
included), tests/govkit/, govkit/docs/placement.md, govkit/trace.md,
govkit/needs.md, govkit.yaml, and the records branch (`git show
records:<path>`; items/ and ledger.md). Do not read legacy/ except to note
whether the old kit had a presentation of approvals worth naming
(legacy/framework.md, one search). No outside sources: none of the rule's
conditions hold.

## Budget and stop
About 30 minutes of reading, no test runs. List every surface with path
and line numbers, and quote the relevant sentence or code line. Stop when
each of (a) to (i) has its surfaces listed, or when the budget is spent,
saying what is left.

## Handed to
A worker: it is a mechanical inventory, and keeps the planner's context
clear.

---

entry: 4
kind: report
record: research
action: planning
route: intent approved
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: none needed
base: b80a089d0
summary: The cards already hold the approval asks, say-back, scope, one-stop wording, minimum sufficiency and independent-review default; "approve and plan now" has no route, `--check` records nothing and nothing compares a draft with its last check, and no card or check covers a Where line's reason.
concerns: govkit kit (cards, rules, records, commands, constitution); plan owner-facing-approvals
answers: 3
outcome: answered

## Answer

Observed (all at base b80a089d0; no tests run):

(a) Approval asks. `govkit/cards/planning.md` has two owner stops. `approve-intent` (lines 70-76): "show each purpose and each item exactly as it will be recorded, the order, and any follow-ups to confirm." `approve-meaning` (lines 89-93): "approve the Meaning part exactly as it will be recorded, with the requirements the items add, change or remove beside it." The cards give no format for the ask, only the content. `execute.md` has no owner stop. Constitution clauses 2, 5 and 9 (lines 90-106, 126-130) say the owner approves "the exact text that will be recorded". Clause 9 covers wanted items and the meaning; the Ask line of `approve-intent` carries it to purposes too.

(b) Say-back (`understand`, planning.md lines 27-30): "When there is a request: say back, in two or three sentences, what the owner is asking for and why, and ask what is unclear. Go on when the owner agrees with the restatement." It is a judge step with no Stop, so it is not a stop the command knows about. It has no route, no record, and no check. Only the card text holds it. `tests/govkit/action.test.mjs:62` asserts only that the step label exists at the intent stage.

(c) Scope (`scope`, planning.md lines 44-51): "Propose which capabilities the request touches: existing ones, a new one, or a different division, with one line each on what it covers and leaves out. For a project with no capabilities yet, propose the whole division first. Talk it through until the owner agrees." The "whole division" instruction applies only to a project with no capabilities yet. Nothing in it bounds how much of the division is proposed when capabilities already exist. It is judgment prose, with no check.

(d) "Approve and plan now". It exists only as an option word. The Options line of `approve-intent` is "approve and plan now / approve and stop / revise / withdraw" (planning.md:71). The route `intent approved` (planning.md:124-127) is decided only by `approve-intent → approve and stop`. No route is decided by "approve and plan now", and nothing in `govkit/bin` or `tests/govkit` mentions it. The command prints, after `intent approved`, "What can be planned now ... Run: govkit start planning <a name> / Then: govkit open <a name> --items <id>" (`govkit/bin/lib/action.mjs:521-522`). So "plan now" today means taking `intent approved`, then `start planning`, then `open`, then `plan written`. The one-stop path for a small item exists in code but is not named. `plan written` also commits the intent drafts: `intentRoute` is true for both routes (action.mjs:365) and `checkIntentDrafts` is called with `collect: intentRoute`. `open` checks the item drafts "as a planning route would (the approval is not required yet)" (action.mjs:579-580). `tests/govkit/check-route.test.mjs:39-64` shows `plan written` committing `items/beta.md` on records together with the plan on the change branch. The card text for the one-stop case is planning.md:74-76: "When the intent is one small item and no independent review is needed, ask this together with `approve-meaning`, as one question." The constitution backs it (clause 2, lines 92-93; table line 231). `govkit/docs/front-half-proposal.md:324-325` listed it as open point 5 ("The proposal keeps them apart"); the constitution later settled it. The command cannot judge "small", and nothing checks "no independent review is needed" before the combined ask. Inferred: a small item becomes one stop by the card's wording alone, and the route taken is `plan written`.

(e) Minimum sufficiency. It is a constitution clause (7, lines 117-120: a purpose, wanted item, meaning and task list "each hold what is needed ... and no more. The wanted items are the fewest"). `govkit/trace.md:15` maps clause 7 to `cards/planning.md` `shape-items`, `cards/plan-review.md` `meaning-sound`, and the plan-review ledger's "Meaning sound" section. In the cards it appears twice. `shape-items` (planning.md:52-53): "the fewest that deliver what the owner wants". `meaning-sound` (plan-review.md:41-42): "is the least that is sufficient; no fewer items would do". `records/plan-ledger.md:55-58` asks "Is it the least that is sufficient: what could go, what is missing?" The plan-review `tasks-faithful` step says "the whole meaning and nothing else" (line 46). Missing: any mention in `scope`, `shape-requirements`, `develop-meaning`, `write-tasks`, the research rule, any standard, or the `plan` template. The always rules do not mention it. The legacy kit had a named rule `planning.minimum-sufficiency` ("the smallest complete objective", legacy/framework.md:270-274); the new kit has no such rule. No check in code.

(f) Where tasks run. The plan template line is `- **Where:** <here, or a separate context, and why>` (`govkit/records/plan.md:65`). `plan.mjs:466-473` rejects an empty Where and a placeholder only; it does not check the content or the reason. Constitution clause 14 (lines 163-169): execution "runs in a separate context, on the cheapest capable worker, whenever that saves tokens or keeps the planner's context clear. It runs in the planner's context only for a very small change, or for one or two small edits after a review." `execute.md` (lines 16-17): "Hand the tasks on, singly or in groups ... or do them here when they are very small." Its Notes (lines 44-46) allow the planner to run the action here or hand it whole to an executor. Neither card says to read the task's Where line. `trace.md:23` maps clause 14 to `cards/execute.md`, `cards/worker.md` and the planning Notes. Tests: `tests/govkit/plan.test.mjs:126,133` use "Where: here"; 395 and 412 test the placeholder and the empty Where.

(g) "Measured by". Template `records/plan.md:20-23`: one line per scenario of each requirement the items add or change: "`<item id> · <requirement name> · <scenario number>: <the evidence that will show it>`". The check (`plan.mjs:429-441`, via `checkPlan`, called from `checkPlanWritten`, action.mjs:578) requires one line per scenario and rejects a line that matches no scenario. It does not judge whether the evidence would show the scenario. It does require the line to start with the item, requirement and number, so each line names the scenario it covers. `needs.md:60` (L10). Tests: `plan.test.mjs:396-398`. `complete.mjs:87` reads the lines to build the completion view. A review judges them: `tasks-faithful` ("each proof would show what it claims"), `criteria-shown` (delivery-review.md:39-41). Plan review's `meaning-sound` says "is each scenario one the change can be accepted against?" (plan-ledger.md:58).

(h) Owner routes and `--check`. `ownerRoutes` (action.mjs:113) lists the routes decided by a step that has a Stop. In planning that is `plan written` (by `approve-meaning` → approve), `intent approved` and `withdrawn` (planning.md:119-132). In completion it is `accepted`, from card `accept`. Without `--owner` the real route is refused `needs-owner` (action.mjs:362-363); with `--check` it is allowed. `--check` (action.mjs:441-455) runs everything above it (draft parsing, entry checks, intent drafts, plan checks, independent-review check) and then returns a report: "check passed: ... can be taken", the paths it would commit, and "Ask the owner, then: govkit route ... --owner". It writes nothing and stores nothing: no `updateStart` call lies on that path, and `tests/govkit/check-route.test.mjs:21-64` asserts the snapshot of refs, status, worktrees and drafts is unchanged. `start` prints the hint "Before you ask the owner, check the drafts: govkit route <action> <name> "<route>" --check" (action.mjs:269-270; test action.test.mjs:54, check-route.test.mjs:66-68). The owner's words are written into the entry's `authority` line when the real route runs (action.mjs:~405: `owner || '(the owner, asked after this check)'`). Nothing compares the draft at route time with the draft at the last check, or with what the owner was shown. The only draft comparisons found: "untouched" by SHA-1 against the start record (action.mjs:~367); a kept draft being unchanged since `start`/`hand wait` (independent review only: `ind.sha1`, action.mjs:252-254, 296-298); the item and purpose drafts' `was` (changed by another session between check and commit: `changedSince`, test action.test.mjs:384-420); and `meaningUnchanged` (action.mjs:~311-318), which compares the plan's Meaning at HEAD with the Meaning at the newest `plan written` commit, for the plan-review entry. The approval-recorded names are: the route `intent approved` (records `governance-ledger` approval, items and purposes on the records branch), `plan written` (plan-ledger approval on the change branch), and for a re-approval the same route with `approved: revised meaning`. The meaning approval's header carries no hash of the Meaning shown.

(i) Independent-review default. Clause 13 (constitution.md:155-162): "The default is: review in the same context ... Each step beyond the default needs a reason ... The planner proposes, with the meaning, whether independent review is needed, where the owner sees it and may change it." Clauses 11 and 12 (lines 142-151) say each review "is independent when the stakes are high or the plan depends on judgment". Plan line `records/plan.md:24-25`: "<no | yes: high stakes | yes: depends on judgment | yes: both> — <the reason, when yes>". The rule `rules/independent-review.md`: "Otherwise each review is made in the context that holds the work. That is the default. A 'yes' needs its reason on the plan's Independent review line, which the owner sees with the meaning and may change. A review the owner asks for is independent unless they say otherwise." The cards: planning step `develop-meaning` refs the rule (planning.md:82-88); plan-review `independence-right` (plan-review.md:58-64) judges the line "for what a mistake would cost and for how much the plan depends on judgment"; both review cards have `Isolation: by independent-review` and Notes saying the review runs in a worker when the rule says so (plan-review.md:79-85; delivery-review.md:59-62). The delivery review has no judgment of the line. Code: `plan.mjs:373,399` parses it (`independentReview: {value, reason}`; value `no` or `yes`; the reason after the first colon); `plan.mjs:443-446` checks `no`/`yes` and a reason for `yes`. `needs-independent` (action.mjs:300-301, in `checkIndependent`, called at action.mjs:421 on every route of a review action): when the plan at HEAD says `yes` and no review was taken for this commit, the route `passed` or `findings` is refused `needs-independent` (stop) with "run: govkit hand <name> --unit <action>". The related refusals are `not-independent`, which refuses a draft that claims `independent` without a taken review, and `review-edited`. Hand-over rules: `docs/hand-over.md:91-101`; roles at lines 73-76. Tests: `tests/govkit/hand.test.mjs:305-326` (needs-independent; no/yes; not-independent), 407-434 and 495-501 (the taken review and its head); `plan.test.mjs:366,375,399-400`; `render.test.mjs:49` (the rule loads in the open stage, not the intent stage). `needs.md:61,75-76,96-97` map L11, R4, R5, D4, D5.

Inferred: (1) the constitution's wording of the one-stop and independent-review defaults is already carried by the cards, so what is missing is the command-side handling of "approve and plan now", not the clause. (2) Nothing in the code can tell the owner what was shown. The entry's `authority` line holds only their words. Confidence: high for the surfaces and quoted lines. Limits: I did not run any test, and read the large functions of action.mjs only along the paths named.

## Repository surfaces

- `govkit/constitution.md` lines 90-106 (clauses 2, 5), 117-130 (7, 9), 142-151 (11, 12), 155-169 (13, 14), 228-235 (action table): the guarantees behind each item (a) to (i). exists
- `govkit/cards/planning.md` lines 27-30 (`understand`), 44-51 (`scope`), 52-58 (`shape-items`), 70-79 (`approve-intent`, `write-intent`), 82-93 (`develop-meaning`, `approve-meaning`), 118-132 (routes): carries (a) to (e), (h), (i). exists
- `govkit/cards/execute.md` lines 16-23, 44-48: the hand-or-do-here choice; does not read the Where line. exists
- `govkit/cards/plan-review.md` lines 41-42, 58-64, 79-85; `govkit/cards/delivery-review.md` lines 12-13, 59-62: minimum sufficiency (`meaning-sound`), the independent-review default and Isolation. exists
- `govkit/cards/worker.md`: the worker card, where tasks run when handed. exists but not used for the Where line
- `govkit/rules/independent-review.md`: the default and what independent means. exists. `govkit/rules/research.md`, `findings.md`, `follow-ups.md`, `always.md`: no mention of minimum sufficiency, say-back or where tasks run. exists but not used
- A rule or standard for minimum sufficiency: none found; searched `govkit/rules`, `govkit/standards`, `govkit/cards`, `govkit/records`, `govkit/preamble`. missing
- `govkit/records/plan.md` lines 14-33 (Meaning labels incl. Measured by 20-23 and Independent review 24-25), 60-65 (task block incl. Where): exists
- `govkit/records/plan-ledger.md` lines 10-28 (approval entry: `approved:`, no hash of the Meaning shown), 30-70 (plan-review questions): exists. `govkit/records/governance-ledger.md` lines 9-44 (approval entry; "What comes next" records the owner's choice of what is next): exists
- `govkit/bin/lib/action.mjs`: lines 113 (`ownerRoutes`), 252-254, 269-270 (the `--check` hint), 288-301 (`checkIndependent`, `needs-independent`), 311-318 (`meaningUnchanged`), 359-375 (stopped routes, `needs-owner`, `intentRoute`), 421, 441-455 (`--check` report), 521-522 (after `intent approved`), 565-590 (`checkPlanWritten`, `open`): the route logic. exists
- `govkit/bin/lib/plan.mjs` lines 347-353 (`parseMeasured`), 373-399, 429-446 (Measured by and Independent review checks), 466-473 (task fields, Where non-empty only): exists
- `govkit/bin/lib/hand.mjs` lines 281-284 (writes `reviewer: independent`), `govkit/docs/hand-over.md` lines 73-76, 91-101: exists
- `govkit/bin/govkit.mjs` lines 6, 27-28 (`--check` is a switch of `route`): exists
- `tests/govkit/check-route.test.mjs` lines 21-64; `action.test.mjs` 54, 62-63, 384-420; `plan.test.mjs` 366-412; `hand.test.mjs` 305-326, 407-434, 495-501; `render.test.mjs` 43, 49: exist. No test covers "approve and plan now", the say-back, the scope step, the one-stop ask, minimum sufficiency or the reason on a Where line. missing
- `govkit/trace.md` lines 10, 15, 18, 22, 23, 30; `govkit/needs.md` lines 60-61, 75-76, 96-97; `govkit/docs/placement.md`: clause-to-surface maps. trace.md has no row for the say-back or the one-stop ask. exists
- `govkit/docs/front-half-proposal.md` lines 324-325: the open point on a one-stop approval, kept apart by the proposal and settled by constitution clause 2. exists but not used
- Records branch: `git show records:ledger.md` and `records:items/` exist (the approval ledger and item files); I read only the head of `ledger.md` and the file list, not any item. exists but not used
- `govkit.yaml`, `govkit/config/`: no setting about approvals, scope or review default was found by search; not opened beyond grep. none found
- Open plans: none looked up. Git branches: `main`, `records`, `intent-rebuild`, `remotes/legacy/minimal-kit`; no `change/*` branch listed. none found
- `legacy/framework.md` lines 270-281: the old intent step `approve-and-pursue-now` ("Present one finished objective ... Show it in prose adapted to the owner ... never as files", Options "approve and pursue now / approve and leave for now / revise / route elsewhere / withdraw"); the old rule `planning.minimum-sufficiency` (line 270-274 cites it: "the smallest complete objective"). Worth naming as a presentation of approvals. exists but not used

## External sources

none needed (no condition of the research rule holds).

## What this changes

- (a)-(c): the ask wording, the say-back and the scope step are card prose only. Any change to them is a card change, with no command or test behind it, so it needs a check by wording (`check-cards`, render tests) at most. The ask lines say what to show ("exactly as it will be recorded") and not how; the old kit's rule on presentation in prose (legacy/framework.md:272) is a model, not a binding.
- (d): "approve and plan now" is a named option with no route, so a change that wants it to mean something has two choices: keep it as a card instruction (the one-stop ask, route `plan written`), or add a route. The one-stop path already works through `plan written` with item drafts, so one small item can already be one stop in the command. The open question is how the card tells the planner when it applies ("small", "no independent review needed").
- (e): minimum sufficiency has a clause and two review steps but is absent from the steps that write: `scope`, `shape-requirements`, `develop-meaning`, `write-tasks`. A change could add it there, or as a rule, without new code.
- (f): Where is checked only as non-empty. Clause 14 and the execute card agree on "separate context unless very small", but nothing ties a Where line to that. A change touches `records/plan.md`, `execute.md`, and perhaps `plan-review.md` `tasks-faithful`.
- (g): the Measured by check is only coverage by name. Whether the evidence would show the scenario is judged by reviewers.
- (h): a change that wants the owner to approve exactly what was shown has no command support: `--check` stores nothing and the approval entry holds no hash. Adding one would be new code in `action.mjs` (a check record in the start file, compared at the real route) with tests.
- (i): the review default is carried by clause 13, the rule, the plan line, the card `independence-right` and the command refusal `needs-independent`; each has tests except the delivery review's own judgment of the line (there is none). Any change to the default touches the rule, the plan template, `plan.mjs` and `hand.test.mjs`.
- Sizing: items (a)-(c), (e), (f) and (i) are text and can be small. Item (d) as a route, and (h), need code and tests. Whether the whole is one stop or two depends on whether the owner wants the code changes (d, h) in the same item; this report does not decide it.

## Not checked

- No tests were run, per the budget.
- `govkit/bin/lib/hand.mjs`, `items.mjs`, `inputs.mjs`, `render.mjs`, `complete.mjs`, `config.mjs` and `govkit/config/*` were not read beyond grep hits.
- The wanted items and ledger on the records branch were not read; an overlap with a wanted item on these topics was not looked for.
- `govkit/audit/*` (inventories, final-review files) were not read; they mention "plan now" and "small item" in files such as `final-review-report.md`.
- `govkit/cards/worker.md`, `completion.md`, `govkit/standards/*` were read only through grep.
- Line numbers marked "~" in `action.mjs` (authority line, untouched test, `meaningUnchanged`) are approximate.
- Open `change/*` plans: no branch list beyond `git branch -a`.

## Supersedes

none

---

entry: 5
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: e858f17f6
summary: Which surfaces relate to checking the shown summary, cheap corrections, command-run proofs and the two card rules; can a re-review resume the earlier reviewer under Paseo; and can the command run a task's proof?
concerns: owner-approvals, work-contexts; plan observed-proofs-and-cheap-corrections (the owner's request of 2026-12-05, parts 1 to 4)
status: answered by report 6

## Question
Three questions, asked together because one reading of `govkit/bin/lib/action.mjs`, `hand.mjs`, `launch.mjs` and their tests answers them.

1. Which repository surfaces relate to this work: code, tests, cards, rules, templates and documents that (a) fingerprint drafts at `route … --check` and compare them at the owner route, or write the approval entries (`governance-ledger` and `plan-ledger` approval, their "Shown to the owner" and "What comes next" sections); (b) carry a correction after a plan review or a delivery review back to execute or to review (the `findings` route, `plan written` with an unchanged Meaning, `checkReviewedPlan`, `nextOf`, the admission in `start`); (c) build a review packet or start a worker (`hand`, `reviewInputs`, `startWorker`, `usageOf`, `usageTrailers`); (d) write or read an evidence entry's "Proof observed" and a task's Proof line (`hand wait`, `tasksInputs`, `plan.mjs` task parsing, existing plans under `plans/*/plan.md`); (e) say how the owner is asked (the always-on rules, the follow-ups rule, the completion and planning cards) and when `write-tasks` is printed (`open`'s output, `meaningSteps`, the `plan-invalid … tasks not yet written` refusal). For each surface: path and lines, what it does now, and in what order the command does it.
   Decision served: which files the tasks change and in what order, so that each task can be done as written.

2. Under Paseo, can `govkit hand` for a bounded re-review send a new packet to the agent of the earlier review hand (`paseo send <id> --no-wait --prompt …`) instead of starting a fresh one? Observe, on a throwaway agent if needed: the agent's `paseo inspect --json` Status right after `send --no-wait` (is there a window where it still reads `idle`, so `hand wait` would take a missing result?); whether `LastUsage` is cumulative across turns (so a resumed hand needs the usage at send time subtracted); what `send` does to an archived or deleted agent. Under the command-line form (`pi -p --no-session`) say whether any resume exists. Also: how `tests/govkit/hand.test.mjs` and `launch.test.mjs` fake the launcher, so a resume can be tested without Paseo.
   Decision served: whether "a re-review continues the earlier reviewer" is built for Paseo only, with a fresh worker otherwise, and what `hand wait` and the cost trailers must do differently for a resumed hand.

3. Can `hand wait` run a returned task's proof itself? Look at how Proof lines are written in the existing plans (`plans/*/plan.md` on main and on any change branch): are the commands always in backticks, and can a command be told apart from a name in backticks? Would a separate line in the task (for example "Run: `<command>`") be needed? Where in `handWait` the run fits (after the result is valid, before or after it is taken into the draft), with what working folder, time limit and output kept; how a test can prove it with a fake command; and whether `checkReviewedPlan`, the `start` admission and `nextOf` let a planning route go straight to `execute` when the plan is unchanged since its passed review.
   Decision served: the form of the proof the command runs, where the run sits, and whether a delivery correction can go to execute without a plan review.

## Where to look
The repository only: `govkit/bin/lib/`, `govkit/bin/govkit.mjs`, `tests/govkit/`, `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/docs/`, `plans/`, `govkit.yaml`. For question 2, the installed `paseo` command (`paseo --help`, `paseo send --help`, `paseo inspect`), which is a current tool the work depends on (research rule, first condition). Nothing else.

## Budget and stop
About 30 minutes of reading and at most a few minutes on one throwaway Paseo agent with a one-line prompt on the cheapest model; archive it afterwards. Stop when each question has a firm answer or a named limit.

## Handed to
A research worker (Sonnet): the reading is mechanical and large, and the planning session needs only the answers.

---

entry: 6
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: none needed
base: e858f17f6
summary: No code compares the owner's shown summary with the approval entry (fingerprints cover only items, purposes, research drafts and the Meaning); a re-review can resume the earlier reviewer under Paseo (send revives even an archived agent; usage is cumulative and the first inspect after send read running every time) but not under the command line; a task's proof cannot be run from its Proof line (backticks mix commands and names), so it needs its own Run line, and a delivery correction cannot reach execute without a card and nextOf change plus a way past the written-after-review check.
concerns: owner-approvals, work-contexts; plan observed-proofs-and-cheap-corrections (the owner's request of 2026-12-05, parts 1 to 4)
answers: 5
outcome: answered

## Answer

All three answers rest on code read at commit e858f17f6 and, for question 2, on a throwaway Paseo agent (paseo 0.11.2). Observed and inferred are marked.

### Question 1: the surfaces, and the order the command works in

**(a) Fingerprints and the approval entries (observed in code).**
- `route` (`govkit/bin/lib/action.mjs:339-575`) works in this order: find the card's route, adding the default `blocked` and `findings` (349-352); read the start record (358-360); `checkReviewedPlan` for execute, delivery-review and completion (361); pending-commit checks (362-371); decide `free` and `stopped` (375-376); refuse `needs-owner` when the route is the owner's and no words came, unless `--check` (379-382); collect drafts (387-401); item and purpose drafts (403-412); parse and check each ledger draft and write `authority`, `date`, `route` (414-442); independent-review check for the two reviews (444); open findings (446-449); dirty worktree for a review (451-454); `checkPlanWritten` for `plan written` (455); the fingerprint comparison (457-473); the `plan-invalid … tasks not yet written` refusal (474-477); then the commits.
- The fingerprint is `fingerprints()` (457-464) and runs only when the route is in `CHECKED_ROUTES` (30: `intent approved`, `intent approved and planning`, `plan written`, `accepted`) and the route is an owner route (`stopped`). It hashes the text of each item and purpose draft, each collected ledger draft that is not an `approval` or `completion` entry (so a research draft is hashed), and, for `plan written`, the plan's Meaning part (462). It does NOT hash the approval entry. `--check` stores it with `storeCheck()` (465, called at 499); the real route compares it (466-473) and refuses `no-check` or `changed-since-check`. `accepted` is handled in `complete.mjs` (`accepted`, called at action.mjs:503) and shows its text from `completionBlocks`.
- So the "shown summary" text (the approval entries' `## Shown to the owner`, in `govkit/records/plan-ledger.md:21` and `govkit/records/governance-ledger.md:20`, and `## What comes next` in the governance ledger, line 36) is only a section the validator checks is non-empty and not the template guidance (`records.mjs:89-119`, sections must be exactly the template's, in order). Nothing compares it with anything the command checked or showed. The command writes only `authority` (`action.mjs:433`), `date`, `route` and, for a plan-review, `meaning-unchanged` (437-438).
- The `Ask:` wording that tells the agent what to show lives in the cards: planning step 10 `approve-intent` (`govkit/cards/planning.md:70-81`) and step 13 `approve-meaning` (99-107), completion step 2 `accept` (`govkit/cards/completion.md:20-26`). The follow-ups rule (`govkit/rules/follow-ups.md`, section "The owner decides, once") says to show every `offered` follow-up at the next owner stop and ask one question about them all. The always-on rules 1 and 5 (`govkit/rules/always.md:8-17, 55-63`) say what authority is and how to speak to the owner.
- `start` prints the hint for the owner route at the end (`action.mjs:273-277`): "check the drafts" with `--check`, or, when the Meaning is unchanged since its approval, the free route.
- Tests: `tests/govkit/check-route.test.mjs` lines 29 (intent check), 48 (plan written check), 75 (hints), 98 (changed since check), 115 (no check), 128 (unchanged drafts, tasks and withdraw not compared), 150 and 161 (accepted), 168 (approve and plan now).

**(b) Carrying a correction back (observed).**
- `findings` is a default route to `planning` (`action.mjs:349`; `FINDINGS_TARGET` from `framework.mjs`). Both reviews and execute also list it on their cards (`plan-review.md` routes, `delivery-review.md:107-111`, `execute.md:43-46`), all with `to` = planning.
- `nextOf` (120-138) reads the trailers of the newest route commit on the change's branch (`trailersOf`, 60). Line 135: when the last route is `findings` or `blocked`, the next action is `planning`, whatever the card's `to` is. Only other routes use `last.to` (136).
- `start`'s admission (196-197): on an open change, any action other than `planning`, `plan-review` and `delivery-review` must equal `nextOf`'s action, else `not-next`. So `execute` can be started only when the last route said `to: execute`; the two reviews can be started at any time.
- `checkReviewedPlan` (88-104), run by `start` (200), `route` (361) and `hand` for tasks and delivery-review (`hand.mjs:194`): refuses `plan-moved` when (1) no `plan-review` commit with route `passed` for this target exists on the change branch (`reviewedPlan`, 65-67); (2) a `planning` commit with route `plan written` exists that is NOT an ancestor of the passed review (`writtenPlan`, 70; check at 93-94), i.e. the plan was written again after the review passed; (3) an item of the reviewed plan was dropped or changed on the records branch since (95-98); (4) `plans/<name>/plan.md` at HEAD or in the worktree differs from the reviewed commit's (99-103).
- `plan written` with the Meaning unchanged since approval (`free`, 375; `approvedMeaning`, 293-299; `meaningUnchanged`, 284-290): no owner words, no check, the approval entry skipped (393), and the route commit still carries `Govkit-Route: plan written`, `Govkit-To: plan-review` (481). It is a `writtenPlan` commit, so after it `checkReviewedPlan` refuses execute until a new plan review passes.
- The record of what was reviewed: a passing plan review writes a `Govkit-Items` trailer (480-481).
- A re-review is bounded in `reviewInputs` (`hand.mjs:115-165`): `earlier` is the ledger's committed reviews of this kind with route `findings` or `passed` (122); `from` is the newest one's `base`; `meaningMoved` compares the Meaning at `from` and at HEAD (124); a bounded packet gives earlier finding lines, whether the Meaning is unchanged, the diff since, and (delivery) evidence added since (156-164); a moved Meaning gives the full packet with the diff (155).
- Cost trailers for hands: `usageTrailers` (`action.mjs:320-334`) writes `Govkit-Usage` as the calling session's use since `start` (`usage0`, read at 252-254) and one `Govkit-Worker-Usage` per hand id in `started.hands`, from the `usage` stored in that hand's `hand.json` (326-331).
- The follow-up's rule for who settles a finding is `govkit/rules/findings.md` ("Who settles it"): a delivery finding "send the correction to `execute`, then review it". NOTE the mismatch (observed): the delivery-review card routes `findings` to `planning`, and `nextOf` forces `planning` after any `findings` route (135). So the rule's text is not what the command does.
- Tests that cover this: `tests/govkit/action.test.mjs` (admission, 131-145), `tests/govkit/open.test.mjs` (plan-moved and the free route; see its test names for plan changed after review), `tests/govkit/hand.test.mjs` lines 577-638 (the four re-review packet tests), `tests/govkit/usage.test.mjs` 118-165.

**(c) Building a packet and starting a worker (observed).**
- `hand` (`hand.mjs:170-246`), in order: validate unit and started action (172-181); a launcher must exist (182); scan this target's earlier hands: a `running` or `unknown` one blocks, a returned result not taken blocks, an ended one is marked `failed` later (183-193, 200); `checkReviewedPlan` for tasks and delivery-review (194); build inputs (195-196); resolve the role and `hasModel` (197-198); build the packet with the result skeleton and the standards (201-217); `ensureWorkspace` (226); `startWorker` (227-229) with prompt "Read the file <packet> in full and do exactly what it says. Commit nothing. <size> When you are done, write the result file it names and reply with one line."; write `hand.json` with `ref`, `model`, `head`, `state: running` (240-243).
- Hands live in `<checkout>/.govkit/hand/<id>/` (`packet.md`, `result.md`, `hand.json`, `worker.log`); `ID` pattern at line 25.
- `startWorker`/`workerState`/`usageOf`/`lastWords` are in `govkit/bin/lib/launch.mjs` (91-125, 134-155, 173-183, 157-170).

**(d) Evidence and the Proof line (observed).**
- A task is parsed in `plan.mjs:386-393`: each `### <n>. <title>` block under `## Tasks` gives `{n, title, realizes, do, proof, where}` from bullets `- **Label:** value` at column 0 (`bullets`, 45-55, which accepts any label and joins continuation lines). `checkPlan` (461-477) requires the four fields non-empty and no template placeholder. Any extra bullet (for example `- **Run:**`) parses without error and is ignored today; adding it to the task record is one line in `parsePlan`.
- The evidence entry (`govkit/records/plan-ledger.md`, "Entry kind: evidence") has header keys `task`, `outcome`, `worker` and sections `Done`, `Proof observed`, `Differs from the task`, `Findings`, exactly in that order (validator `records.mjs:107-118`). `Proof observed` is written by the worker and must end in one word (`passed`, `not applicable`, `not verified`, `waived`); nothing checks that.
- `tasksInputs` (`hand.mjs:93-110`) gives the worker each task's block, the Meaning lines it realizes, and Tests and Documentation. `handWait` (268-338) fills `worker` (326) and appends the entries to `plan-ledger.evidence.md` in the calling action's drafts.
- The execute card (`govkit/cards/execute.md`, step 3 `assess-returns`) asks the planner to judge "was the proof observed"; the delivery-review card (step 2) asks the same of the reviewer; the plan-review card step 5 asks whether "each proof would show what it claims".

**(e) When `write-tasks` is printed (observed).**
- `write-tasks` is step 15 of `planning.md` (113-119), a step of the open stage. `start planning` at the open stage prints it as part of the card (`renderCard`, stage `open`); `splitOf` (`render.mjs:51-57`) finds the cut: steps after `approve-intent`'s end route.
- `open` (`action.mjs:630-708`) prints only `opened:`, items, worktree, plan file, drafts, workspace line, "Go on in the worktree" and "Then: govkit route planning <name> "plan written" --owner …" (695-696). It prints no steps.
- After `intent approved and planning` (`carryOn`, 561) the route output includes `meaningSteps` (573; function 622-626): the steps numbered above the cut (12 to 15), so `write-tasks` is printed there too, then `Then: govkit open …`.
- The refusal: under `--check` for `plan written`, `checkPlanWritten(…, {partly: true})` (455, 584-608) lets problems that `tasksPartProblem` recognises (`plan.mjs:412`: Tests, Documentation, tasks) stand as `pending` (597). If `pending` is non-empty, `route` stores the Meaning's fingerprint and THROWS `plan-invalid (retry-safe): meaning checked; tasks not yet written: …. The Meaning's fingerprint was stored; ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner.` (474-477). So a successful check of an early Meaning is reported as a refusal. Test: `check-route.test.mjs:133`. The real route with an unfinished tasks part gets the plain `plan-invalid` list (598).
- Order when the owner's answer comes: approve-meaning (ask) → write-meaning (approval entry) → write-tasks → `route … --owner`, where `route` refuses `no-check`/`changed-since-check` if the Meaning's text changed since the check.

### Question 2: resuming the earlier reviewer under Paseo

Observed on one throwaway agent (`pi`, `claude-bridge/claude-haiku-5-5`, thinking low, in an empty git folder under /tmp; paseo 0.11.2), then deleted; its workspace was archived.

1. **`paseo send <id> --no-wait --json --prompt …` works on an idle agent.** It took about 1 second and printed `{"status":"sent"}`. The agent kept its earlier context (cached tokens rose to 11,721 on the second turn). A `--prompt-file` option also exists.
2. **The race you asked about.** After each of 5 sends (one with a trivial prompt, three with a 30-line prompt and one on the revived agent), the first `inspect --json` taken right after `send` returned read `Status: running`. In the first run its `UpdatedAt` (01:48:16.004) was earlier than the moment `send` returned (01:48:16.055), i.e. the daemon had already flipped to running before `send` returned. I never saw `idle` before the run finished; so `hand wait` would not take a missing result in these trials. Limit: 5 trials on a fast, tiny prompt; an `idle` window cannot be ruled out. A cheap guard exists in what `inspect` already gives: `UpdatedAt` (not read by `workerState` today) is later than the send time once the new run has started.
3. **`LastUsage` is cumulative across turns** (observed): turns gave InputTokens 2, 4, 6, 8, 10, 12 and OutputTokens 5, 10, 75, 141, 207, 212 across successive sends; CachedTokens 0, 11,721, 23,795, 35,924, 48,169, 60,531. `usageOf` (`launch.mjs:173-183`) returns the cumulative number. So a resumed hand must store (new reading − the reading before the send), or the earlier reading from the first hand's stored `usage`. `usageTrailers` (`action.mjs:326-331`) currently prints `h.usage` straight, which would count the earlier turns twice.
4. **An archived agent is revived by `send`** (observed): after `paseo archive`, `inspect` gave `Status: closed`, `Archived: true` and `LastUsage: null` (so `usageOf` returns null and a baseline read at that moment would be missing); `send --no-wait` exited 0 with `sent`, the agent ran, and `inspect` then gave `Status: idle`, `Archived: false` and usage that had continued from the earlier total (InputTokens 12, not 2). So the baseline for an archived agent must come from the earlier hand's stored `usage`, not from a fresh read.
5. **A deleted agent** (observed): `inspect` exits 1 with `AGENT_NOT_FOUND`; `send` exits 1 with `SEND_FAILED … Agent not found`. `workerState` already maps a "not found" message to `gone` (`launch.mjs:141`), so a resume that fails this way can fall back to a fresh hand.
6. **Under the command line.** `startWorker` runs `pi -p --no-session --model … <prompt>` detached (`launch.mjs:117`), so no session is kept and there is no resume. `pi --help` (observed) lists `--session <path|id>`, `--session-id <id>`, `--continue` and `--fork`, so a resume would need `startWorker` to stop passing `--no-session` and to name a session id; I did not try it. Inferred: build the resume for Paseo only, as the decision asks, and start a fresh worker otherwise.
7. **Other facts a resume must handle (inferred from code).**
   - The packet, result path and `hand.json` belong to a hand folder. The old `result.md` is still in the earlier hand's folder; a resumed hand needs its own folder (new id, new `packet.md`, new `result.md`) so `handWait` does not read a stale result. The `send` prompt can keep the sentence "Read the file <new packet> in full…".
   - `handWait` polls `workerState(l, h.ref)`; the same `ref` can serve the new hand. `hand`'s scan for blocking hands looks at `running`/`unknown` hands only (184-193), so the earlier hand (state `returned`) does not block.
   - Where the earlier hand is found: each `hand.json` records `unit`, `target`, `ref`, `model`, `head`, `state`. The plan ledger does not record the hand id, and the `independent` record (with `hand`) in the start record is removed at the route (`rmSync(dir)` at `action.mjs:563`). So the earlier hand must be found by scanning `.govkit/hand/*/hand.json` for the same target and unit (the code has `handDirs`, `hand.mjs:76`).
   - The model of a resumed hand stays the earlier one. The entry's `reviewer` line is written by `handWait` from `h.model` (318).
   - `handWait`'s check that the branch did not move since the hand (`h.head`, 309-314) works unchanged with the new hand's own `head`.
8. **How the tests fake the launcher (observed).**
   - `tests/govkit/hand.test.mjs:15-42` writes a Node script named `paseo` into a temp folder, with `answers.json` keyed by the longest matching argument prefix (`run`, `inspect`, `logs`, `project ls` …); every call is appended to `calls.jsonl`. An answer with `result` writes that text as `result.md` beside the packet whose path the prompt names (regex `Read the file (\S+) in full` on the LAST argument, `hand.test.mjs:20`). `set(over)` rewrites the answers between calls, so a test can change what `inspect` returns after a "send". The default `inspect` answer is `{Status: 'idle', LastUsage: {CostUsd: 0.25}}` (line 33): no `Model`, so `usageOf` returns null in these tests.
   - `tests/govkit/usage.test.mjs:63-83` is the same pattern with `inspect <id>` answers carrying `Model` and token counts (`used(model, i, o, c)`), and `set()` is used between `start` and `route` (line 123). A resume test would add a `send` answer (with `result` when the prompt's last argument holds the packet path) and change the `inspect` answer to higher cumulative numbers; the resumed hand's stored usage is then checked against the difference.
   - `tests/govkit/launch.test.mjs:14-38, 98-145` is the unit-level fake of the launcher functions (`startWorker`, `workerState`), with the same answers file.
   - No Paseo or `pi` is called by any test; `GOVKIT_LAUNCHER=none` is `NOLAUNCH` in `fixtures.mjs:12`.

### Question 3: can `hand wait` run a task's proof?

1. **Proof lines today (observed in the two plans on main; there is no other change branch and no plan on `records` or `intent-rebuild`).** Ten Proof lines: `plans/owner-facing-approvals/plan.md` lines 132, 139, 146, 153, 160, 167, 174; `plans/stale-item-in-lists/plan.md` lines 119-121, 135-139, 152-154.
   - Every one starts with a backticked command, but the backticks are not only commands. Line 139 of owner-facing-approvals: "`node govkit/bin/check-cards.mjs` passes; `node govkit/bin/render.mjs planning` shows the new `understand`, `scope` and both Ask lines" holds two commands and two step names (`understand`, `scope`) in the same sentence. Line 132 ends in prose instructions ("compare by copy, quote the diff in the evidence"), line 146 says "the whole suite runs once at the end of task 6", line 167 chains `…passes; then, as the last proof of worker B, `node --test tests/govkit/*.test.mjs` passes once (under 10 minutes)`.
   - A command can wrap across lines inside one backtick span (stale-item-in-lists 119-120, 135-137, 152-153), and the line then continues with "`: the three new or extended tests fail on …`", i.e. an expected FAILURE is stated for the first run.
   - Several proofs are not a pure command result: "shows only those sentences and rows", "the diff touches only the named files", "`git diff` shows only these four edits".
   - So a command cannot be told apart from a name by backticks alone (inferred from these ten lines; a first-token test such as "is an executable" would misread `scope` as a command and miss `git diff` ones with prose conditions).
2. **A separate line is needed (inferred).** A task bullet `- **Run:** `<command>`` would parse already as an unknown bullet (`bullets`, `plan.mjs:45-55`, accepts any label) and would be ignored by `checkPlan`. To use it, `parsePlan` needs one more field (`run: byLabel(bl, 'Run')`, near `plan.mjs:391-392`) and `checkPlan` can leave it optional so the two existing plans stay valid. The Run line must be one command (or a list) in a form the command can start. There is a precedent in the kit for the argument-array form: `govkit.yaml` `check.command: ["node", "--test", …]` is run with `spawnSync(cmd, args, {cwd, timeout: c.timeout*1000, encoding, maxBuffer: 1<<26, stdio: ['ignore','pipe','pipe']})` and no shell (`integrate.mjs:94`; config parse `config.mjs:35-41`, default timeout 600 s). A plan-text Run line would be a shell string; running it needs a shell (`sh -c`) or a splitter, and the line is reviewed text, not a command the owner approved. The review of the plan (task 5 of the plan-review card, "each proof would show what it claims") is where such a line is judged.
3. **Where the run fits in `handWait` (observed code, recommended placement inferred).** `handWait` reads the result (`290`), the worker's usage (`292`), computes `resultProblem` (`299`) and returns `failed` when invalid (`300-305`), then checks `live` (`307-308`), the review-head check for reviews (`309-314`), and takes the entries into the draft (`315-333`), notes the hand (`334`) and writes `returned` (`335`). A tasks proof run belongs after `resultProblem` passes and `live` is confirmed (so a failed or untaken result is not run), and before the entries are written (at `326`, where `taken` is built), so that the run's outcome is in the entry that is taken. A run after the draft is written would need to edit the draft again.
   - Working folder: `repo` of the call, which is the change's worktree when the change is open (the same folder the worker was told to work in, `Work in: ${repo}`); the worker commits nothing, so the worktree holds the worker's changes uncommitted.
   - Limit: `launch.mjs` uses a 60 s limit for launcher calls (`LIMIT_MS`, line 10); the project check uses its own `timeout` (default 600 s). `handWait` itself is synchronous and its own wait is bounded by `--timeout` (default 540); a proof of up to 10 minutes (the suite) does not fit inside a single default `hand wait` call plus the poll, so a limit has to be a separate, stated number.
   - Output kept: the tail of stdout and stderr (the check keeps a `tail`, `integrate.mjs:95`), the exit status and the signal/timeout reason. Where: the evidence entry's `## Proof observed` section is the only free-text place, because the validator requires exactly the four sections (`records.mjs:112`); a new section or a new header key needs a template change. Alternatively the run result goes in `hand.json` and a file in the hand folder, and `Proof observed` quotes it.
   - A fake command test: `hand.test.mjs`'s `fake()` already writes `result.md` with a filled skeleton (`writeResult`, line ~87); a test would give task 1 a Run line such as `node -e "process.exit(0)"` and another with `exit 1`, run `handWait`, and assert the entry text and `hand.json` hold the status and output. No launcher change is needed. The plan used by those tests is `HPLAN` in `hand.test.mjs:62-71` (tasks have `**Do:**`/`**Proof:**`; a `**Run:**` bullet would be added there) and `fixtures.mjs`'s `PLAN`.
4. **Can a planning route go straight to `execute` when the plan is unchanged since its passed review? (observed, not possible today).** Four things stand in the way:
   - `planning`'s only route to continue is `plan written`, which goes `to: plan-review` (`planning.md` Routes) and always leaves a `plan written` commit (`action.mjs:481`). `checkReviewedPlan` (93-94) then refuses execute because that commit is after the review.
   - After `findings` from either review `nextOf` returns `planning` whatever the card says (135).
   - `start`'s admission (196-197) refuses `execute` unless `nextOf` says `execute`.
   - Even if a planning route with `to: execute` existed, `route` treats a route that is not the owner's and not `plan written` as: planning drafts other than research are skipped (393) and `checkPlanWritten` does not run (455), so the plan would not be validated; this suits "no change to the plan", but nothing would stop an unreviewed edit except `checkReviewedPlan` itself (99-103: it refuses when the plan file differs from the reviewed commit, at HEAD or in the worktree).
   - What would work with the existing checks (inferred): a new route on the open stage of the planning card, with `to: execute` and no `plan written` commit, plus a change in `nextOf` line 135 so that this route (not `findings`) decides, and the delivery-review card's `findings` route to `execute` as `govkit/rules/findings.md` already says. `checkReviewedPlan` and the admission need no change for the plan-unchanged case; they already refuse the case where the plan changed. The ordering and the "two rounds" limit in the findings rule are written in prose only; no code counts rounds (grep for `round` found none in `govkit/bin`).

## Repository surfaces

- `govkit/bin/lib/action.mjs` (708 lines): `start` 188-279, `route` 339-575, `nextOf` 120-138, `checkReviewedPlan` 88-104, `reviewedPlan`/`writtenPlan` 65-70, `CHECKED_ROUTES` 30, fingerprints 457-473, `usageTrailers` 320-334, `meaningUnchanged` 284, `approvedMeaning` 293, `checkPlanWritten` 584-608, `carryStart` 611-620, `meaningSteps` 622-626, `open` 630-708. Shows everything in question 1 (a), (b), (e) and the `free` route. Related: all three questions. `exists`.
- `govkit/bin/lib/hand.mjs` (381 lines): `hand` 170-246, `reviewInputs` 115-165, `tasksInputs` 93-110, `resultProblem` 250-267, `handWait` 268-338, `status` 341-380. Shows the packet, the bounded re-review, the hand record and the place a proof run or a resume would sit. `exists`.
- `govkit/bin/lib/launch.mjs` (206 lines): `startWorker` 91-125, `workerState` 134-155, `usageOf` 173-183. Paseo and command-line forms; no `send` function. A resume needs a new launcher function. `exists` (no resume: `missing`).
- `govkit/bin/lib/plan.mjs` (479 lines): `parsePlan` task parsing 386-393, `checkPlan` 461-477, `tasksPartProblem` 412. No Run field. `exists` (a Run field: `missing`).
- `govkit/bin/lib/usage.mjs` (71 lines): `usageLine`, `parseUsage`, `usageOfTarget`, `costLine`. Carries the trailers' form; no delta logic. `exists`.
- `govkit/bin/lib/records.mjs` (160 lines): `validateEntry` 89-119 (exact sections), `appendEntry` 122. Limits where a run's output can go. `exists`.
- `govkit/bin/lib/integrate.mjs` (184 lines) and `config.mjs` (53 lines): the project check runs through `spawnSync` with a timeout from `govkit.yaml` (`integrate.mjs:94`; `config.mjs:35-41`). A precedent for running a command. `exists`.
- `govkit/bin/lib/inputs.mjs` (388 lines): `inputsBlock` 328-388 builds what `start` prints. `exists`.
- `govkit/bin/lib/target.mjs`, `items.mjs`, `store.mjs`, `git-store.mjs`, `complete.mjs`, `render.mjs`: helpers read for the order of work (`pendingCommit`, `updateStart`, `splitOf`, `accepted`). `exists`.
- `govkit/cards/planning.md`, `execute.md`, `plan-review.md`, `delivery-review.md`, `completion.md`, `worker.md`: steps, Ask lines, routes. Key lines: planning 70-119, routes 131-149, notes 151-168 (the free route is described in the notes, 162-165); delivery-review routes 102-110 (`findings → planning`); execute 2-3 (a worker never changes a proof); completion 20-26. `exists`.
- `govkit/rules/findings.md`, `follow-ups.md`, `always.md`, `independent-review.md`, `research.md`: the owner's asks, who settles a finding, the two-rounds rule, independent review. `findings.md` says a delivery finding goes to `execute`; the delivery-review card and `nextOf` send it to `planning`. `exists`.
- `govkit/records/plan.md`, `plan-ledger.md`, `governance-ledger.md`, `research.md`, `header.md`: the plan template (task fields Realizes, Do, Proof, Where), the evidence entry, the approval entries (`Shown to the owner`, `What comes next`). `exists`.
- `govkit/docs/action-command.md`, `hand-over.md`, `completion.md`, `placement.md`: design text. `action-command.md:100-138` says what `route` checks and the free `plan written` route; `hand-over.md` "A re-review" (lines ~65-75) and "One worker at a time" describe what a resume would change. `exists`; placement says where each sentence lives (read before editing a card, rule, template or standard).
- `tests/govkit/action.test.mjs`, `check-route.test.mjs`, `hand.test.mjs`, `launch.test.mjs`, `usage.test.mjs`, `plan.test.mjs`, `open.test.mjs`, `fixtures.mjs`, `flow.mjs`: the tests and fixtures named above; the fake `paseo` is in `hand.test.mjs:15-42`, `usage.test.mjs:63-83`, `launch.test.mjs:14-38`. `exists`.
- `plans/owner-facing-approvals/plan.md` and `ledger.md`, `plans/stale-item-in-lists/plan.md` and `ledger.md`: the only existing plans; the Proof lines read for question 3. `exists`. No plan on any other branch (`records`, `intent-rebuild` hold none).
- `govkit.yaml`: `publication: manual`; check = nine test files, timeout 120. Run at completion, not at `hand wait`. `exists`.
- `.govkit/drafts/plan-observed-proofs-and-cheap-corrections/`: the drafts of this plan's own planning (not read beyond the folder listing). `exists`.
- Open plans: none other than this one (`status` was not run; the two plans on main are completed).
- Records: research ledger on the `records` branch, entries 1 to 4 (questions and reports on stale items and on owner-facing approvals). Neither concerns this question; report 4 says "`--check` records nothing and nothing compares a draft with its last check", which was true before the plan owner-facing-approvals was delivered and is not now (see Supersedes). `exists`.
- A command that runs a task's proof, a Paseo `send` function, a field for a task's Run line, and any code that counts review rounds: `missing` (searched `govkit/bin`, `govkit/cards`, `govkit/records`, `tests/govkit`).

## External sources

The installed `paseo` command, version 0.11.2 (`paseo --version`), read on 2026-12-05: `paseo --help`, `paseo send --help`, `paseo inspect --help`, `paseo archive --help`, `paseo wait --help`, `paseo run --help`, and the observed behaviour of `run`, `send --no-wait --json`, `inspect --json`, `archive`, `delete` and `workspace archive` on one throwaway agent (title `probe-resume`, label `govkit-probe=1`, folder `/tmp/paseo-probe-1`). The agent was deleted (not only archived, so that `send` to a deleted agent could be observed) and its workspace `wks_eb595de2e47bb0c0` was archived; `paseo ls -a` shows none left. `pi --help` (installed) for the session options. Nothing else outside the repository.

## What this changes

- The "shown summary" check is new work: no existing code or fingerprint covers the approval entry's `Shown to the owner` text; a check would have to be added in `route` between the collect step (387-401) and the fingerprint (457-473), or in the card's `Ask`, and cannot use `fingerprints()` as it stands because approval and completion entries are excluded on purpose (they are written after the answer, 461 and 396).
- Cheap corrections are blocked in two places, not one: the cards' `findings → planning` routes and `nextOf` line 135 (which forces `planning` after any `findings`). The `plan written` free route (375-376) lets corrected tasks go back to review without the owner, but it always sends them to `plan-review`. A delivery correction going straight to `execute` needs a card route and a `nextOf` change; `checkReviewedPlan` already allows it when the plan is byte-identical to the reviewed one and no `plan written` commit follows the review.
- A resumed re-review is buildable for Paseo only. It needs: a launcher `send`, a new hand folder and packet that still names the result path, a stored baseline so `Govkit-Worker-Usage` is a delta, a fallback to a fresh hand when `send` fails (deleted agent), and a decision about the possible idle-after-send window (guard with `UpdatedAt` or accept the 5-of-5 observation). Under the command line it stays a fresh worker.
- Running a proof needs its own `Run` line on a task; backticked text in Proof cannot be used. It also needs a decision on shell versus argument array, a time limit separate from the 60 s launcher limit, and where the output goes (inside `Proof observed`, since the template allows no other section).
- The order of tasks follows the dependency: plan field and parse (`plan.mjs`) before the run in `handWait` before the cards and records that mention it; the resume needs launcher before `hand` before `handWait` before the usage trailer; the corrections route needs the card and `nextOf` before the rule and doc text.

## Not checked

- The full suite and individual tests were not run (the question did not need it).
- `govkit/bin/lib/complete.mjs` `accepted` and `completionBlocks` were read only for what they compare; their behaviour was not traced end to end.
- `git-store.mjs`, `items.mjs`, `follow-up.mjs`, `store.mjs` and `framework.mjs` were read only by their exports and by the calls above.
- `tests/govkit/open.test.mjs` and `complete.test.mjs` were located but not read in full; the test names cited for the free route and plan-moved are by file only.
- The idle-after-send window was sampled 5 times on one fast model; not stress-tested. Whether `UpdatedAt` is reliable under load was not tested.
- The command-line resume was not tried (`pi --help` only).
- `govkit/standards/` and `govkit/docs/completion.md` were not read (the question named other places).
- No other branch holds a plan (checked with `git ls-tree` on `records` and `intent-rebuild`); remote branches of `legacy` were not searched.

## Supersedes

none. Report 4 (research ledger entry 4) says `--check` "records nothing and nothing compares a draft with its last check"; that was true when it was written and the plan `owner-facing-approvals` has since delivered the stored fingerprint, so that sentence now reads differently, but this report does not overturn a finding of it.

---

entry: 7
kind: question
record: research
action: planning
route: plan written
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: 0fb24c318
summary: Which repository surfaces relate to composing the intent ask from the items?
concerns: owner-approvals
status: answered by report 8

## Question
Which repository surfaces relate to composing the intent ask from the items:
where the intent approval's summary is written, printed and fingerprinted?
It decides which files the change touches and whether the check's
fingerprints need changing.

## Where to look
The repository only: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/items.mjs`,
`govkit/bin/lib/plan.mjs`, `govkit/records/governance-ledger.md`,
`govkit/cards/planning.md`, the route tests.

## Budget and stop
A few minutes of reading; stop when each surface is named.

## Handed to
Answered here: the surfaces are few and were read while shaping the item.

---

entry: 8
kind: report
record: research
action: planning
route: plan written
date: 2026-12-05
session: 01a245eb-2fba-7515-8603-14d895af5314
authority: none needed
base: 0fb24c318
summary: The intent summary is written by hand in the governance approval draft; the plan approval is already filled by fillApproval from planShown; the fingerprints already cover every text the composed summary would be built from.
concerns: owner-approvals
answers: 7
outcome: answered

## Answer
Observed: the intent approval's "Shown to the owner" is written by the agent
in `governance-ledger.approval.md` and printed as is by `putToOwner` through
`shownBlock`. A plan's approval is filled by `fillApproval` from `planShown`,
which replaces whatever was written there. `checkIntentDrafts` already
parses each drafted item (`parseItem`: title, why, whatChanges, notIncluded,
capabilities) and each drafted purpose before the entries are built. The
check fingerprints each item and purpose draft and the approval draft, so a
summary composed from them changes only when one of them changes.
Inferred: a fill for the governance approval, beside `fillApproval`, needs
no change to the fingerprints. Confidence high.

## Repository surfaces
- `govkit/bin/lib/action.mjs`: the entries loop, `fillApproval`, `putToOwner`, `shownBlock`, `fingerprints`: exists
- `govkit/bin/lib/items.mjs`: `checkIntentDrafts`, the drafted items and purposes: exists
- `govkit/bin/lib/plan.mjs`: `parseItem`, `planShown`: exists
- `govkit/records/governance-ledger.md`: the approval template, "Shown to the owner" written by the agent: exists
- `govkit/cards/planning.md`: `write-intent` tells the agent to write the summary: exists
- `govkit/docs/action-command.md`: what route checks and fills: exists
- `tests/govkit/check-route.test.mjs`: the intent check's printed text: exists
- An intent summary composed from the items: missing

## External sources
none needed

## What this changes
Rules in one fill function beside `fillApproval`, a template line, a card
sentence and the tests; rules out any fingerprint change.

## Not checked
How `govkit open` carries a governance approval into the worktree beyond
moving the draft unchanged.

## Supersedes
none

---

entry: 9
kind: note
record: research
action: planning
route: plan written
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: none needed
base: 2213544e5
summary: The plan ledger alone gives the count: review entries with route findings after the last entry whose authority holds the owner's words; the correction routes (plan written without the owner, --unchanged, delivery corrected) are where a stop can bite, and none writes a ledger entry today.
concerns: review R8 (After two rounds of findings the owner is asked); plan correction-rounds-stop

## Question
Can a command count the rounds of findings since the owner's last answer from the plan's ledger alone, and at which route can it stop a third correction? It decides where the check sits and how the owner's answer restarts the count.

## What was read
`govkit/bin/lib/action.mjs` (nextOf, route: the free and `--unchanged` paths of `plan written`, `needs-owner`, the open-findings guard), `govkit/bin/lib/finding.mjs`, `govkit/records/plan-ledger.md`, `govkit/rules/findings.md`, `plans/observed-proofs-and-cheap-corrections/ledger.md`.

## Answer
Sure from the code: every plan-review and delivery-review entry, in-context re-checks included, carries `route: findings` or `passed`, and only owner-decided entries (the plan approval) carry an `authority` other than "none needed", so the count is the review entries with route findings after the last such entry. A correction goes back only by `plan written` with no owner (free or `--unchanged`) or `delivery corrected`; neither writes a ledger entry, so an owner's "go on" given there leaves no trace today and needs one written by the command. In the sample ledger the stop would have come at the third findings review after the approval (entry 10), counting plan and delivery reviews together, or at entry 11 counting the plan's alone.

---

entry: 10
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1d5d5fef0
summary: What does govkit consist of in a project that uses it, and how did the old kit release, install and update itself?
concerns: install-and-upgrade
status: open

## Question
Which files and settings make up govkit in this repository, which of them are the kit's and which are the project's own, and how did the old kit (OSGK v1) cut a release, install it into a project and update it later? Name every repository surface that relates: `govkit/`, `bin/govkit`, `govkit.yaml`, the generated block in `AGENTS.md`, `capabilities/`, the `records` branch, `.govkit/`, the tests; in `legacy/` and `~/Dev/openspec-governance-kit`: `install.mjs`, `agents-block.mjs`, the release steps, the manifest of installed files, the doc map and any other overlay a project could add to the kit, and how an update treated files the project had edited.
The decision it serves: what the install and update command copies, generates or leaves alone; whether a release is a tag, a package or a folder; whether the doc map or any overlay is still needed; and what of the old mechanism is reused.

## Where to look
This repository and `~/Dev/openspec-governance-kit` (its `bin/`, `docs/`, release notes, GitHub workflow, tags). Outside sources, briefly, for how comparable tools ship files into a host repository and update them without losing local edits (for example OpenSpec's own `init` and `update`, project-template updaters such as copier or cruft, vendoring by git subtree): name the options and what each costs.

## Budget and stop
Worth a thorough read of both repositories; outside reading only enough to name three or four options with their trade-offs. Stop when the list of kit-owned and project-owned files is complete and each option is described.

## Handed to
A research worker: each answer needs a wide read of repositories the planning session should not load into its own context.

---

entry: 11
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1d5d5fef0
summary: Which projects on this host use the old kit, at which version, and what do they hold that must be carried over?
concerns: install-and-upgrade
status: open

## Question
For every project checked out under `~/Dev` that has the old kit installed: its kit version, whether it has local changes to kit files, and what it holds in the old kit's and OpenSpec's structures: specs, open and archived changes, roadmaps, improvement proposals, memory, ledgers, project rules in `AGENTS.md`, skills, GitHub workflows. Count each kind and say which changes are open (in progress) and at what stage. Say which projects are alike and which differ, and how.
The decision it serves: whether one migration process fits all projects; what is migrated (to capabilities, wanted items, follow-ups, plans or history) and what is archived as it is; and in which order the projects are upgraded.

## Where to look
Every directory under `~/Dev` (and its worktree folders) that contains `.openspec-kit/`, `openspec/` or an OSGK block in `AGENTS.md`. Read-only: change nothing in those projects. No outside sources.

## Budget and stop
A table per project is enough; do not read every spec, only count and sample. Stop when every project is listed and the differences between them are named.

## Handed to
A research worker: each answer needs a wide read of repositories the planning session should not load into its own context.

---

entry: 12
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1d5d5fef0
summary: What in dagster-etl is built on the old kit beyond its standard use, and what is the domain pack idea?
concerns: install-and-upgrade
status: open

## Question
In `~/Dev/dagster-etl`: what is the ETL change process (its skills, rules, commands, cards or schemas), how does it depend on the old kit's structure and commands, and which other agent skills or frameworks does the project carry (in `.agents/`, `.claude/`, `.pi/`, `docs/`, `roadmaps/`) that refer to the old kit? Also: where is the "domain pack" idea written down (search this repository, `~/Dev/openspec-governance-kit`, `~/Dev/dagster-etl` and its roadmaps, and the follow-ups on this repository's `records` branch), and what does it propose?
The decision it serves: whether dagster-etl can be upgraded with the same process as the other projects, what must be adapted first, and whether a project's own repeatable governed process (such as an ETL change) can be expressed with govkit's cards, records and routes, and what the kit would have to offer for that.

## Where to look
`~/Dev/dagster-etl` (read-only), `~/Dev/openspec-governance-kit`, this repository including `legacy/`, `govkit/audit/` and `git show records:follow-ups/…`. No outside sources.

## Budget and stop
Thorough for the ETL change process and the domain pack idea; a list with one line each for the other skills. Stop when the dependencies on the old kit are listed and the domain pack idea is found or shown not to be written anywhere.

## Handed to
A research worker: each answer needs a wide read of repositories the planning session should not load into its own context.

---

entry: 13
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1d5d5fef0
summary: govkit has no install or update command yet; five hosted projects hold the old kit at v2.5.8 with no local edits and three changes in flight; dagster-etl's ETL process sits beside the old kit and calls it in two places; the domain pack idea is written in the kit repository, not in dagster-etl.
concerns: install-and-upgrade
answers: 1, 2, 3
outcome: answered

## Answer

Naming used below. **v1 kit**: the first kit, tags `v1.0.0` to `v2.5.8` in `~/Dev/openspec-governance-kit` (its last tag is `v2.5.8`; the repository's `v1-final` tag is the last commit before the cutover to the second kit). It is what the hosted projects hold. **v2 kit**: the second kit, `.openspec-kit/` in the kit repository and `legacy/` here; no release was ever cut from it. **govkit**: this repository's `govkit/`.

### Question 1: what govkit consists of, and how the old kit shipped and updated

**Observed: what govkit is in this repository.**
- Kit-owned (written by the kit, changed only through its own changes): `govkit/` whole (`bin/` with `bin/lib/` 28 modules, `cards/` 6, `records/` 9 templates, `rules/` 6, `standards/` 4, `preamble/` 2, `config/` with `model-roles.yaml` and `prices.yaml`, plus `design.md`, `needs.md`, `trace.md`, `docs/`, `audit/`, `PLAN.md`). Of these, `audit/`, `PLAN.md`, `docs/` and `trace.md` are this repository's build history, not what a project needs; a project needs `bin/`, `cards/`, `records/`, `rules/`, `standards/`, `preamble/`, `config/`.
- Kit-owned, in the repository root: `bin/govkit` (a sh launcher). It runs `govkit/` as committed on the default branch, unpacked into `~/.cache/govkit/self/<tree id>` (`bin/govkit` lines 7-25), never the checkout. It is written for the repository that develops the kit; in a hosted project it would have nothing to run (`PLAN.md` step 9 and the follow-up `govkit-can-be-installed-in-and-updated-i-20261205` on the `records` branch say so).
- Generated: the block between `BEGIN GOVKIT STATIC RULES` and `END GOVKIT STATIC RULES` in `AGENTS.md`, from `node govkit/bin/render.mjs --static`. Nothing writes it into another project yet (the old writer `legacy/bin/agents-block.mjs` does the same job for the v2 kit).
- Project-owned: `govkit.yaml` (settings read at the default branch by `govkit/bin/lib/config.mjs`: `publication`, `check`, `review`, `actions`; any other key is refused); the text of `AGENTS.md` outside the block; `capabilities/<name>.md` (requirements, default branch); `plans/<name>/plan.md` and `ledger.md` (on each change's branch, then merged); the `records` branch (never checked out: `capabilities/<name>/purpose.md`, `items/`, `ledger.md`, `research.md`, `follow-ups/`; 100 files now); the project's own tests.
- Local only: `.govkit/` (`drafts`, `hand`, `sessions`, `worktrees`). It is excluded through `.git/info/exclude`, not through a tracked `.gitignore`, so a fresh clone or a hosted project would not ignore it. (Observed: `.gitignore` has no `.govkit` line; `git check-ignore` confirms the exclude file does it.)
- Tests: `tests/govkit/` (22 files). `govkit.yaml`'s check lists 21 of them, so the project's check is the kit's own tests; a hosted project would declare its own check and would not carry these.
- Carried over, not govkit: `legacy/` (material), `scripts/release.mjs`, `scripts/osgk-release-bundle.mjs`, `osgk-release`, `osgk-test`, `docs/`, `.osgk/integration-check.yaml`, `.agents/skills/openspec-*`, `tests/*.test.mjs`. The repository's `AGENTS.md` says these are not yet sorted.
- Observed gap: standards are read from the kit's folder, outside the project (`PLAN.md`, "Raised by the toy run"); that is fine while the kit is one folder and says nothing about where a project's copy lives.

**Observed: how the v1 kit released.** `scripts/release.mjs` (still here; its comment says the v2 kit has no updater) takes a patch, minor or major suggestion from the highest `vX.Y.Z` tag on the GitHub remote, fetches the default branch, builds a deterministic ustar `osgk-release.tar.gz` through `scripts/osgk-release-bundle.mjs` (fixed owner and timestamps, file list from the manifest, plus `release-manifest.json` with the sha256 and mode of every file), asks the owner to type `yes`, creates a draft GitHub release from the exact source commit, publishes it as latest and immutable, then runs `gh release verify` and `gh release verify-asset` (attestations, with 6 retries for a race). So a release was: a tag, a GitHub immutable release, one bundle asset with a manifest. Not a package registry entry. 93 tags exist.

**Observed: how the v1 kit installed and updated.** `.openspec-kit/bin/osgk-updater.mjs` (869 lines at `v1-final`; `osgk upgrade`) read the bundle's release manifest (`osgk-release-manifest/v1`: `managedFiles` with path, sha256, executable bit; `agentsBlock` with sha256; `compatibilityContract`), and wrote an install record `.openspec-kit/install-state.json` (`osgk-install-state/v3`: tag, bundle and manifest hashes, managed file list with hashes, AGENTS block hash). An upgrade:
1. checked the installed state against the files on disk (`checkInstalled`, lines 190-208): any managed file missing, changed (sha256, line endings ignored on Windows) or with a changed executable bit, or a changed managed block, is `managed-drift` and the updater stops. It does not merge or overwrite a locally edited managed file.
2. prepared an isolated branch and worktree, applied the plan (`planTransformation`: install the manifest's files, remove files the new release dropped), replaced only the managed block of `AGENTS.md` (`prefix + block + suffix`), ran an integration step, validated the target's accepted specs under the incoming OpenSpec version when that version changed, wrote the new install state;
3. integrated directly on the default branch after one disclosed approval, or stopped at `--prepare`.
So the v1 rule for edited files was refusal, not merge; the project's own text sits outside the managed paths and the block and is never touched. Project-owned places: `AGENTS.md` outside the markers, `.osgk/` (`model-roles.yaml`, `integration-check.yaml`), everything under `openspec/`, `roadmaps/`, `improvements/`, `docs/` and the project's own `.agents/skills/` (dagster-etl has 7). The 153 managed files of a v1 install: `.agents/skills` 10 (`osgk-*`), `.openspec-kit/{bin 18, config 28, docs 27, lib 40, pi 3, standards 18, templates 4}`, `README.md`, `distribution.txt`, `.pi/extensions/osgk.ts`, `osgk`, `osgk.cmd`. The `docs/documentation-map.md` sits outside the managed set: v1's documentation standard (`standards/documentation-map.md`) says "a project may maintain `docs/documentation-map.md`", so the map was a project-owned optional file that names where a project's documents go. dagster-etl has one and `AGENTS.md` links it.

**Observed: how the v2 kit installed (unreleased).** `legacy/bin/install.mjs` (69 lines): refuse a v1 install (`.openspec-kit/distribution.txt` or any `.agents/skills/osgk-*`), refuse a non-root folder, refuse when the project's kit folder is the kit itself; then `rm -rf` the project's `.openspec-kit/`, copy every path of `legacy/install-manifest.txt` (44 lines; `bin/lib/` and so on, not the front end or `vendor/`), write the `osgk` wrapper, `.pi/extensions/osgk-session.js` and the static block (`agents-block.mjs write` replaces text between markers, or adds the block at the top; text outside is never changed; it refuses two blocks or a missing marker), and add `/ideas/` and `/follow-ups/` to `.gitignore`. It commits nothing. `legacy/README.md`: "There is no separate upgrade command"; running the installer again replaces the folder. There is no install record, so drift cannot be seen. An in-flight kit change, `change/kit-upgrade-and-release-bundle` (worktree in `~/Dev/openspec-governance-kit/.osgk-worktrees/`), is the unfinished port of the v1 updater (its idea, `ideas/release-and-upgrade/idea.md`, items 1-3, requirements R1-R19 in that idea's `research.md`); I did not read that change's files.

**Observed: the doc map and other overlays.** The "documentation map" is two things: (a) the kit repository's own `docs/documentation-map.md`, which places the kit's documents (not shipped); (b) the optional project-owned file above. The v2 kit's `docs/placement-model.md` and this repository's `govkit/docs/placement.md` are about where a sentence of kit text lives, not a project file. govkit's documentation standard (`govkit/standards/documentation.md`) is given by command when a plan's Documentation section is not "none". Neither a doc map nor any installer step for one exists in govkit. The only overlay mechanism built in govkit is `govkit.yaml` `actions.<action>.rules` (one-line rules) and `actions.<action>.read` (paths to read); the v1 kit's overlay was `.osgk/` plus project text in `AGENTS.md`; the v2 kit's planned overlay for a project is `.osgk/pack.yaml` (see question 3).

**Inferred options for the install and update command** (what it copies, generates or leaves alone):
- *Copy and replace the kit folder, with an install record (the v1 updater's model).* Copy the kit-owned folders; generate the `AGENTS.md` block and the launcher; leave `govkit.yaml`, `capabilities/`, the `records` branch and project text alone. Record tag, file hashes and block hash; refuse on drift; replace the managed block only. Cost: needs a bundle manifest and a record file; drift means the owner or an agent must undo local edits first. Already proven for 5 projects.
- *Run the kit from one shared place, not copied into each project.* `bin/govkit` already runs from a cache folder keyed by tree id; hosted projects would hold only the launcher, `govkit.yaml` and the block, and pin a kit version. Cost: no copy to drift, no hashes needed, one upgrade = change the pin; but the project cannot read or edit kit files by itself, offline use needs the cache, and a pin to a git commit or tag needs a source (a tag or a folder) the launcher can reach. Fits "standards are read from the kit's own folder".
- *Template updaters (copier, cruft).* copier (docs, `copier.readthedocs.io/en/stable/updating/`): `.copier-answers.yml`, regenerates the old and the new template output, merges them with the project's edits, conflicts inline or as `.rej` files; requires a clean tree and a tagged template. cruft (`cruft.github.io/cruft/`): `.cruft.json` holds the template commit and a `skip` list; `cruft update` shows the diff and applies it; its page does not say how conflicts are resolved. Cost: merge conflicts in kit files the project edited are the project's to resolve; a kit file edited by a project is exactly what the kit does not want.
- *Vendoring by `git subtree`.* The kit folder is committed into the project; `git subtree pull --squash` merges a newer version like any merge and keeps local edits (git docs, `git-subtree.adoc`); no metadata file, history is the record. Cost: conflicts as for copier; the project's history carries kit commits or squashes; no way to refuse on edit.
- *OpenSpec's own model (`openspec init`/`update`).* The README says `openspec update` refreshes the agent instruction files that were generated into the project; it says nothing on edited files. That is the v1 "generate and overwrite managed files" model without a drift check; I did not find its detail.

### Question 2: projects under `~/Dev` that hold the old kit

**Observed.** Nine directories under `~/Dev` carry an OSGK trace; five hold the v1 kit, one holds the v2 kit as the kit's own source, two are v2 test checkouts, and this repository is govkit. All are clean (`git status` empty). The five v1 projects are all at tag `v2.5.8` with the same bundle hash `8d92e767…` and 153 managed files each; I recomputed every managed file's sha256 against `install-state.json`: **0 drifted in each**. So no project has local changes to kit files.

| Project | Kit | Specs | Archived changes | In-flight changes | Roadmaps (active/archived) | Improvements | Project skills | Own AGENTS.md lines outside block | Other |
|---|---|---|---|---|---|---|---|---|---|
| `adr-delivery` | v1 v2.5.8 | 9 | 16 | 2 (below) | 1 / 0 | 0 | 0 (10 `osgk-*`, 10 `openspec-*`) | 41 | `.osgk/model-roles.yaml`; 12 old `change/*` branches (10 merged); no workflow |
| `adr-production` | v1 v2.5.8 | 5 | 9 | 0 (one branch is the upgrade merge only) | 1 / 0 | 0 | 0 | 7 | 6 old change branches |
| `paseo-remote-exec` | v1 v2.5.8 | 2 | 15 | 0 | 1 / 1 | 5 | 0 | 6 | 4 old change branches |
| `test-offload` | v1 v2.5.8 | 1 | 1 | 1 | 0 / 0 | 0 | 0 | 0 | the block is the whole file; this is the smallest |
| `dagster-etl` | v1 v2.5.8 (+ `install-public-plan.json`) | 72 | 260 | 1 change, plus project and trial branches | 8 / 3 (10 entries in `roadmaps/`, one is `reviews`) | 51 | 7 own (+ 10 + 10) | 169 | `.pi/mcp.json`, `settings.json`; `.github/workflows/tests.yml`; `.osgk/integration-check.yaml`; 30+ branches |
| `osgk-decision-tests` | v2 kit (manifest, no install record) | 2 | 12 | 0 | 1 / 1 | 5 | 0 (10 `openspec-*`) | static-block file | v2 test checkout |
| `alpha-notes` | v2 kit (`.openspec-kit2/`, `osgk`) | 1 | 1 | 0 | 0 / 0 | 0 | 0 | static-block file | v2 test checkout; one idea on the `ideas` branch; `.osgk/model-roles.yaml` |
| `openspec-governance-kit` | v2 kit source | 7 | 240 | 3 change worktrees (`decision-point-tests`, `kit-upgrade-and-release-bundle`, `placement-guide`) | 2 | 103 | 1 | n/a | 9 ideas, 115 follow-ups on branches and folders; GitHub `tests.yml` |
| `osgk-minimal` | govkit | none (no `openspec/`) | none | the plans folder, 5 plans | none | none | none | n/a | the `records` branch |

Memory folders (`memory`, `.memory`): none in any project. Ledgers: the v1 kit kept them inside each change folder (`evidence.md`, `plan-review.md`) and in the roadmap's `review.md`; I counted none separately. Only `dagster-etl` carries a project GitHub workflow.

**In-flight changes (observed from branch tips and `tasks.md`; "open" = a `change/*` branch ahead of the default branch with a change folder):**
- `adr-delivery` `change/fix-sharepoint-401-reauth`: 12 commits ahead, last 2026-11-28; tasks 20 done, 2 open; the stage is execution (task 6.4, a release rebuild waiting for the owner's approval on `work-laptop`); plan review had 5 rounds.
- `adr-delivery` `change/phase3-retry-bounced`: 4 ahead, last 2026-11-27; tasks 9 done, 0 open; the last commit is "Change Review round 1", so it is at delivery review (a completion is not recorded).
- `dagster-etl` `change/pbir-report-source-adoption`: 47 ahead, last 2026-12-06 (today); tasks 54 done, 3 open; in execution (task 11.7, a budget overrun measured); it runs in a Paseo worktree.
- `test-offload` `change/home-laptop-admin-setup`: 10 ahead, last 2026-11-29; tasks 13 done, 10 open; in execution, stopped on an escalation (VPN route).
- `dagster-etl` project branches that are not v1-kit changes: `project/naming-valuation-dashboard` (100 ahead, last 2026-11-27, a catalogue project with owner approvals), `project/arbor-dax-extraction` (4 ahead), `trial/improve-etl-change-projects` (17 ahead), `scratch/catalogue-kept-current-8-4` (4 ahead), `change/report-only-ci` (1 ahead, already archived on its branch). These are ETL-process work, not kit changes.
- `adr-production` `change/glossary-file-name-matching` is 1 commit ahead: it is the v2.5.8 upgrade merge only; not open.
All other `change/*` branches (about 40) are merged or archived leftovers.

**Alike and different.**
- `adr-delivery`, `adr-production`, `paseo-remote-exec`, `test-offload`: the same shape: pure v1 install, no project skills, a small own `AGENTS.md`, specs and archived changes under `openspec/`, at most one roadmap, no project workflow. Differences are size (1 to 16 specs) and in-flight work (two of them have it).
- `dagster-etl`: the same install, but 10 times larger and with its own process on top (question 3).
- The two v2 test checkouts and the kit repository are not to be upgraded in the same way: they hold no hosted work; they were built to test the v2 kit and can be re-created or dropped.
- Not found: `paseo-remote-exec-v1`, `paseo-remote-exec-v1b` and `remote-exec-baseline` that the kit's idea of 2026-11-30 lists as hosted projects; they are not under `~/Dev` now.

**Inferred.** One migration process fits the four small v1 projects; it has two variable steps (an in-flight change must be finished or parked first; roadmaps, improvements and archived changes are kept as history). dagster-etl needs the same process plus adaptation. Suggested order: test-offload (smallest; the kit repository's own idea picks one simple project to prove), then paseo-remote-exec and adr-production (no in-flight work), then adr-delivery (after its two changes finish), then dagster-etl. This is a recommendation, not a finding.

**What each kind would become (inferred; the owner decides):** `openspec/specs/<cap>/spec.md` to `capabilities/<name>.md` requirements (the kit's `migrate-records.mjs` and `tests/govkit/migrate.test.mjs` show a record-layout migration exists for govkit's own records, not for OpenSpec specs); archived changes, improvements and roadmaps kept as history in place (counts: 301 archived, 51+10 improvements, 13 roadmaps across the five); open changes finished under the old kit first; roadmap items and improvement proposals not yet done become wanted items or follow-ups; project text in `AGENTS.md` kept.

### Question 3: what dagster-etl builds on the old kit, and the domain pack idea

**Observed: the ETL change process.** It is a separate toolkit that uses the old kit for session handling and nothing else. Parts:
- `uv run etl-change` (Python, `src/dagster_etl/change/`, about 30 modules including `launch.py`, `card.py`, `batch.py`, `job.py`, `git.py`, `plan.py`, `ledger.py`) with 14 commands (`start`, `prepare`, `verify`, `graph`, `next`, `status`, `log`, `launch`, `sessions`, `report`, `capture`, `reads`, `compare`, `prune`), described in the 596-line skill `.agents/skills/change-etl/SKILL.md`, which also has `references/` (`method.md`, `review.md`, `process-template.md`, `dax/`, `m.md`, `polars.md`).
- Files per project: `migration/projects/<P>/{plan.md, process.md, lessons.md, project.yaml, batches/<B>/report.md}`; per job: `migration/jobs/<J>/` (`brief.md`, `card.md`, frozen inputs under `data/change/frozen/`); `migration/table-improvements.md` (the improvement list), `migration/AGENTS.md`.
- Roles: a planner session talks to the owner, writes the plan and batch checklist, and starts workers (cheap models) per batch; the worker follows a generated `card.md`, runs `verify`, logs fixes, commits its own paths and returns a note. The project routes edits by kind in a table in `AGENTS.md` ("ETL table changes: every change to an ETL table or column runs as an `etl-change` job… running the job is OPERATE").
- Specs: `openspec/specs/etl-change-controller/spec.md` (requirements such as one exact comparator and a declared scope).
- Related project skills (one line each): `catalogue-capture` (capture business meaning of a column as a catalogue entry); `catalogue-document-intake` (turn owner business documents into triaged quote notes, with scripts); `change-table` (a stub: only a `scripts/__pycache__`, no `SKILL.md`; leftover); `query-published-data` (read-only questions over published data with `etl-query`); `query-tabular-models` (DAX over the Arbor models); `use-dagster-etl` (choose the route to get, refresh or publish data).
- Project rules `.agents/rules/` (9 files: governance, code, testing, documentation, architecture, infrastructure, windows-hosts, runtime-retention, strategy), linked from `AGENTS.md`.

**Observed: how it depends on the old kit.**
- Code: `src/dagster_etl/change/launch.py:40`, `card.py:29` and the skill call `.openspec-kit/bin/session-handoff.mjs` (`start --work --work-id`, `mark-planner`, `profile --entry osgk-change-execute`, `return --work-id`); `git.py:158` calls `.openspec-kit/bin/paseo-workspace.mjs`; `tests/change/test_launch.py` asserts the exact `session-handoff.mjs return …` text. These are v1 helpers; the v2 kit replaced them with `osgk session` (found in `ideas/release-and-upgrade/ledger.md` line 1: "the overlay is mostly a session-launcher migration"); govkit has `hand` and `launch.mjs` instead and no such helper.
- Names and files: `OSGK_LOCK_WAIT_FILE` and `OSGK_HOST_TEST_LOCK` (`src/dagster_etl/release/`, tests), `.osgk/integration-check.yaml` (a test: `tests/release_evidence/test_change_lane_budget.py`), `tests/test_selection.yaml` (lists `.openspec-kit/**`, `osgk`, `osgk.cmd`, `.osgk/**` as paths that select tests), `tests/install/test_source_line_endings.py` and `test_package_effective_identity.py` (read `.openspec-kit/install-state.json`, `osgk`, `osgk.cmd`, `.pi/extensions/osgk.ts`), `.agents/rules/testing.md` (refers to `.openspec-kit/standards/testing-and-evidence.md`), `docs/development-workflow.md` and `docs/spec-document-map.md` (links into `.openspec-kit/docs/getting-started.md` and the spec `change-lifecycle-governance`). `AGENTS.md` itself uses the v1 block (`BEGIN OPENSPEC GOVERNANCE KIT`, line 170 to the end) and refers to `osgk-roadmap-develop`.
- Skills: ten `osgk-*` and ten `openspec-*` skills are managed (v1) and not project-owned; `.agents/rules/documentation.md` says so.
- Roadmaps: 10 folders in `roadmaps/` (for example `etl-change-process`, `data-governance-migration-and-reporting`, `streamline-release-process`, `managed-runtime`) run through `osgk-roadmap-develop`; `docs/work-map.md` and `.agents/rules/strategy.md` ("interim rule for owner priorities, … roadmap upkeep") depend on it. The kit repository's idea treats the fate of these roadmaps and this strategy rule as an owner decision (ledger line 1).
- Other frameworks: `.pi/mcp.json` and `.pi/settings.json` (Pi model default), `.pi/extensions/osgk.ts` (managed), no `.claude/` or `.codex/` in the project; the `~/Dev/dagster-etl` tree holds `.tmp/vpn-session-analysis-*` (session logs, not a framework).

**Inferred: can dagster-etl take the same upgrade process?** The install and update parts yes: the managed file set has no drift. Four things must be adapted first: (1) the launch and return helpers (`launch.py`, `card.py`, `git.py`, their tests and the skill's planner procedure) call v1 helpers that govkit does not have; govkit's `hand` covers a worker handed one unit and its return, but not a long-lived `--work-id` planner with `mark-planner` and batches of jobs; (2) `AGENTS.md`'s v1 block must be replaced (the project's 169 own lines stay); (3) the 10 roadmaps and the strategy rule need an owner decision (wanted items, history, or both); (4) tests that read `install-state.json`, `osgk`, `osgk.cmd` and `.pi/extensions/osgk.ts` need updating. One change is in flight there (`pbir-report-source-adoption`, active today), so the upgrade cannot start before it ends.

**Inferred: can the ETL change process be expressed in govkit's cards, records and routes?** Partly. It is a repeatable governed process with a planner, workers, per-job proof (`verify` pass or fail), batches, a plan with an approval line, an owner merge and a return note; these map onto govkit's plan, tasks, worker, evidence and acceptance. What it has that govkit's fixed five actions do not: job and batch as units below a task; machine proofs frozen before the work; project-specific actions (`prepare`, `verify`, `report`) with their own refusals; project record layouts (`migration/projects/<P>/…`); a project-specific routing table of edit kinds. For govkit to express it the kit would have to offer (this is inference, not a design): a project-declared card or action set with its own routes and records; a way for a project to name its own record templates and where they live; worker hand-off for a planner session that stays alive across many workers; a project check that can vary per task. govkit has `govkit.yaml` `actions.<action>.rules` and `read` only, which add text to the five cards and cannot add an action.

**Observed: the domain pack idea.** It is written down, and only in the kit repository and its audit; not in `dagster-etl`, `dagster-etl-roadmaps`, `dagster-etl-runs` or this repository's `records` branch (I searched all follow-up and item files on `records` for "pack", "domain" and "dagster": nothing). Places:
- `~/Dev/openspec-governance-kit/.openspec-kit/docs/domain-packs.md` (also `legacy/docs/domain-packs.md` here; recorded 2026-10-27, "not accepted design"): a core plus packs; a pack "adds and binds, never edits"; what transfers (action schema, pathway, ledgers, most rules) and what does not (the verification rules, worker profiles, the artifact set); an "authority by surface" extension (stakeholders with authority over parts); OpenSpec custom schema as a first choice for a pack; three levels (core and software pack; the pack as a hosted project; a report project that installs both); pack pins a core version; build the pack contract before the first pack; two repositories or two folders; open questions on standards as specs, surface scope, repository shape.
- `ideas/domain-packs/idea.md` (intent approved 2026-11-30, "left for now"): four done items (core factored into generic and software; a pack contract as one kit change including authority by surface; a checker that a pack redeclares no core id; one pilot pack for dagster-etl's data processing and reporting, "its next governed work runs on v2 through it"); owner words quoted: dagster-etl is "applying that to an ETL domain, data reporting and data manipulation"; "A pack may also adapt the framework's parts for its domain: its own cards, tooling, and session and routing rules."
- `ideas/release-and-upgrade/idea.md` and its `research.md` entry 4 (pack-shape) and the follow-up `follow-ups/2026-11-30-interim-dagster-overlay-to-generalize.md`: the interim dagster-etl overlay is a `.osgk/pack.yaml` manifest with a bindings table of every kit name it uses, parts only in project-owned places, five rules (outside `.openspec-kit/`, names only through the table, no copied kit text, only stable surfaces, pinned kit version); no kit seam needed; plus a names check inside the upgrade change; the skills-and-routing part is the one a pack contract would most likely re-form.
- `improvements/archive/2026-11-30-domain-packs/improvement.md` in the kit repository: the archived packet.
- This repository: `govkit/audit/underway.md` and `govkit/audit/machinery.md` mention the idea and the old "overlay" only in passing (the placement guide overlay, and the old templates "overlay for OpenSpec's artifacts"); govkit has not taken the domain pack idea up. The word "overlay" has three senses in these papers: v1/v2's `.osgk` project files; the dagster-etl compatibility overlay; the placement-guide "overlay" for kit-writing. They must not be conflated.

## Repository surfaces

- `govkit/` (all folders) · the kit proper: cards, records, rules, standards, preamble, config, bin · exists
- `govkit/bin/lib/config.mjs`, `govkit.yaml` · project settings; only publication, check, review and per-action rules/read · exists
- `govkit/bin/lib/paths.mjs` · names the records branch, `change/` prefix, `.govkit/` folders · exists
- `bin/govkit` · launcher for this repository only, runs main from a cache folder · exists but not used outside this repository
- `AGENTS.md` (block between `BEGIN/END GOVKIT STATIC RULES`) · generated by `render.mjs --static`; nothing installs it elsewhere · exists
- `capabilities/*.md` (8) and the `records` branch (100 files) · the project's meaning and records · exists
- `.govkit/` · local state, excluded in `.git/info/exclude` only · exists
- `tests/govkit/` (22 files) · the kit's tests; `govkit.yaml` check lists 21 · exists
- `govkit/bin/migrate-records.mjs`, `tests/govkit/migrate.test.mjs` · migrates govkit's own records from an older layout; not a migration of OpenSpec projects · exists
- `govkit/PLAN.md` step 9, "Raised by the toy run" · cutover and migration not started; the install step must settle where standards live · exists
- `records:follow-ups/govkit-can-be-installed-in-and-updated-i-20261205.md` · the follow-up that asks for install and update; status offered · exists
- `legacy/bin/install.mjs`, `agents-block.mjs`, `install-manifest.txt`, `README.md` · v2 kit installer, block writer, 44-line payload list; replace-whole, no record · exists
- `scripts/release.mjs`, `scripts/osgk-release-bundle.mjs`, `osgk-release`, `tests/osgk-release-bundle.test.mjs` · v1/v2 release tooling, still in this repository, point at `Domestic0641/openspec-governance-kit` · exists but not used by govkit
- `~/Dev/openspec-governance-kit` (tags `v1.0.0`…`v2.5.8`, 93; `v1-final`) · the old kit's repository; `.github/workflows/tests.yml` is report-only, there is no release workflow · exists
- `~/Dev/openspec-governance-kit`, `v1-final:.openspec-kit/bin/osgk-updater.mjs`, `docs/install-or-upgrade.md`, `distribution.txt`, `standards/documentation-map.md` · v1 updater, procedure, managed set, doc map · exists
- `~/Dev/openspec-governance-kit/docs/documentation-map.md` · placement of the kit repository's own documents · exists, not shipped
- `~/Dev/openspec-governance-kit/.openspec-kit/docs/domain-packs.md`, `ideas/domain-packs/idea.md`, `ideas/release-and-upgrade/{idea.md,ledger.md,research.md}`, `follow-ups/2026-11-30-interim-dagster-overlay-to-generalize.md`, `improvements/archive/2026-11-30-domain-packs/` · the domain pack and overlay papers · exists
- `~/Dev/openspec-governance-kit` branch `change/kit-upgrade-and-release-bundle` (worktree) · in-flight port of the v1 updater for the v2 kit · exists, not read
- `~/Dev/{adr-delivery,adr-production,paseo-remote-exec,test-offload,dagster-etl}` · v1 installs at v2.5.8, install-state, clean, no drift · exists
- `~/Dev/{osgk-decision-tests,alpha-notes}` · v2 test checkouts · exists
- `~/Dev/dagster-etl/src/dagster_etl/change/`, `.agents/skills/change-etl/`, `migration/`, `openspec/specs/etl-change-controller/` · the ETL change process · exists
- `~/Dev/dagster-etl/.agents/rules/`, `docs/documentation-map.md`, `docs/work-map.md`, `roadmaps/`, `improvements/`, `.osgk/integration-check.yaml`, `.pi/`, `.github/workflows/tests.yml`, `tests/` (the files named above) · other points that refer to the old kit · exists
- `~/Dev/dagster-etl/.agents/skills/change-table/` · only `scripts/__pycache__`, no `SKILL.md` · exists but not used
- `~/Dev/{dagster-etl-roadmaps,dagster-etl-runs,ADR-worktrees,adr-*-worktrees}` · empty folders · missing content
- `~/Dev/paseo-remote-exec-v1`, `-v1b`, `remote-exec-baseline` · listed in an old idea as hosted projects · missing

## External sources

- copier, "Updating a project", https://copier.readthedocs.io/en/stable/updating/ (read 2026-12-06, current stable docs): `.copier-answers.yml`; regenerates old and new template output, merges with project edits; conflict `inline` or `rej`; needs a clean tree and a tagged template.
- cruft, https://cruft.github.io/cruft/ (read 2026-12-06): `.cruft.json` with template commit and a `skip` list; `cruft update` shows a diff and applies it; `cruft check` and `cruft diff`; conflict handling not on the page.
- git-subtree, https://github.com/git/git/blob/master/contrib/subtree/git-subtree.adoc (read 2026-12-06): `git subtree pull --squash` merges like a normal merge; no metadata file.
- OpenSpec README, https://raw.githubusercontent.com/Fission-AI/OpenSpec/main/README.md (read 2026-12-06): `openspec update` refreshes the generated agent instructions; nothing on edited files.
- Options for the install and update command are listed under question 1; the v1 updater's record-and-refuse model is the one tried here.

## What this changes

- The command's job is settled in shape by the v1 evidence: copy the kit-owned folders, generate the `AGENTS.md` block and the launcher, record what was installed with hashes, refuse on drift, and leave `govkit.yaml`, `capabilities/`, the `records` branch and project text alone. Whether to copy or to run the kit from a shared pinned place (the launcher already does so for this repository) is the real choice; the cost of each is in question 1.
- A release was a tag, a GitHub immutable release and one manifest-checked bundle; the release script and bundler exist here and need only be repointed.
- The doc map is a project-owned optional file; nothing in govkit needs it, so the install need not write one. The only overlay govkit has is `govkit.yaml` `actions`; the v2 `.osgk/pack.yaml` shape was never built.
- Migration: one process for four small projects, a larger one for dagster-etl; two in-flight changes in `adr-delivery`, one in `test-offload`, one in `dagster-etl` must finish or be parked first; there is nothing to carry from memory folders; nothing in any project has local kit edits.
- The domain pack idea concerns whether the kit can host a project's own governed process; govkit currently cannot add an action, only extra rules and reads. If the owner wants dagster-etl's ETL change inside govkit, that is a kit capability to decide before dagster-etl moves, or dagster-etl keeps its toolkit beside govkit and only its launch helpers are replaced.
- A defect found while reading: `.govkit/` is ignored only in the local exclude file; a project install must add it to a tracked ignore file (the v2 installer did that for `/ideas/` and `/follow-ups/`).

## Not checked

- The in-flight kit change `change/kit-upgrade-and-release-bundle` and its files; I did not read it, so its state and design are unknown.
- The bodies of `osgk-updater.mjs` beyond the drift check, the plan and the apply steps; the refusal list and the leftover and worktree handling are not described here.
- `~/.paseo/worktrees/*` content of the in-flight changes beyond branch tips (task counts are from `tasks.md` at the branch tip).
- Specs, roadmaps and improvements were counted, not read; counts of "active" roadmaps come from folder names, not statuses.
- Whether `openspec update` preserves edits (its page says nothing); copier's and cruft's behavior is from their docs, not tried.
- dagster-etl's Python code beyond the lines named; the unread parts of the 596-line skill; `docs/` beyond greps; whether `etl-change` could call govkit's `hand` (no trial).
- Tests were not run (none were asked for).

## Supersedes

none

---

entry: 14
kind: note
record: research
action: planning
route: plan written
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 78aab3283
summary: test-offload holds the old kit as five listed paths, one spec of 12 requirements, one archived change and one change in flight; the old spec format is nearly the kit's own.
concerns: move-from-old-kit

## Question
What exactly does test-offload hold of the old kit, and how far is a spec from a capability file? It decides what the move must do by command and what by judgment.

## What was read
In `~/Dev/test-offload`: `.openspec-kit/distribution.txt`, `.openspec-kit/install-state.json`, `AGENTS.md`, `openspec/specs/remote-test-runner/spec.md`, `openspec/changes/archive`, the branches and worktrees, a search for the old kit's names; and the same counts in `~/Dev/paseo-remote-exec` and `~/Dev/adr-production`. Here: `capabilities/review.md`, `govkit/bin/lib/install.mjs`.

## Answer
Sure, read directly. The old kit lists its own files in `.openspec-kit/distribution.txt` (the kit folder, the `osgk-*` skills, `osgk`, `osgk.cmd`, `.pi/extensions/osgk.ts`) and its block in `AGENTS.md` sits between two markers; in test-offload the whole of `AGENTS.md` is that block. A spec has a Purpose, then `### Requirement:` and `#### Scenario:` with bold WHEN and THEN, so a command can rewrite it into a capability file; grouping, purposes and what is out of date need judgment. One change is in flight (`home-laptop-admin-setup`, 10 commits, stopped on 29 November at "VPN disconnected"). `README.md`, `laptop/wsl/provision.sh` and `parity/` name the old kit. No roadmaps or improvement proposals there.

---

entry: 15
kind: note
record: research
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
authority: none needed
base: f024ec231
summary: Every hand-over takes its model from the kit's own role file only; the old kit merged four layers (kit, host, project, change); the project settings file refuses unknown keys; two hosted projects and this host still hold old-kit model files.
concerns: model-selection

## Question
Where does a hand-over take its model today, what did the old kit do, and where can host, project and change choices live? It serves the shape of the model-selection item.

## What was read
`govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/config.mjs`, `govkit/config/model-roles.yaml`, `tests/govkit/launch.test.mjs`, `legacy/bin/lib/model-roles.mjs`, `legacy/framework.md` (model-roles), `~/.config/osgk/model-roles.yaml` and the `.osgk/model-roles.yaml` of two hosted projects.

## Answer
`resolveRole` (launch.mjs:14) reads only the kit's `config/model-roles.yaml` and its default tier; `hand` has no model option (hand.mjs:276). The old kit merged kit, host (`~/.config/osgk/model-roles.yaml`), project (`.osgk/model-roles.yaml`) and change layers, a higher layer replacing a role's pair whole, workflow lists kept by the kit, an owner-named pair above all. `govkit.yaml` is the project's own file (install leaves it) but `parseConfig` refuses any key but publication, check, review, actions. The old host file sets the plan reviewer to Opus, unlike govkit's Fable. Sure: read directly.

---

entry: 16
kind: note
record: research
action: planning
route: intent approved and planning
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: f024ec231
summary: Update commits nothing and refuses on any local change/ branch; it never rewrites an existing launcher; release tags without looking for a tag already on the commit; a follow-up lives only on its project's records branch.
concerns: projects-stay-current

## Question
What update, release and follow-up add do today that the sweep, the launcher refresh, the leftover-branch fix, the second-tag refusal and a follow-up for the kit must change; this serves the requirements of the item projects-stay-current.

## What was read
`govkit/bin/lib/install.mjs`, `govkit/bin/lib/release.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/inputs.mjs` (openPlans), `capabilities/distribution.md`, `govkit/docs/install-and-update.md`.

## Answer
The project's installed update fetches the release and runs the release's own apply code, so new update behaviour reaches existing installs only if it lives in that apply code. Apply refuses on every local `change/*` branch (any branch, merged or not), commits nothing, and writes `bin/govkit` only when it is missing; release tags the next number with no check for a `govkit-v` tag already on the commit; follow-ups are files on the project's own records branch with no way to mark one for the kit. Sure: read directly.

---

entry: 17
kind: note
record: research
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d052768de
summary: Paseo lists its projects with their folders and every agent with its folder and a status of running, idle or closed; a project's publication policy pushes the default branch under balanced or always, and change branches too only under always.
concerns: projects-stay-current

## Question
How the update can find Paseo's projects and tell that an agent is working in a change, and what a project's publication policy allows to be pushed; this serves the plan's decisions on the sweep and on skipping a change.

## What was read
`paseo project ls --json`, `paseo ls --json` and `paseo ls --help` run on this host; `govkit/bin/lib/config.mjs`, `govkit/bin/lib/complete.mjs` (publication).

## Answer
`paseo project ls --json` gives each project's folder (10 today, one at `/`); `paseo ls --global --json` gives each agent's folder (written with `~`) and status, running only while it works (5 running, 34 idle, 3 closed when read). Completion pushes the default and records branches under balanced or always, and change branches only under always; manual pushes nothing. Sure: observed and read directly.

---

entry: 18
kind: note
record: research
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fd81684ec
summary: Outside practice keys the handling of a change on how permanent and how far-reaching a mistake is, on how uncertain the work is, and on how many dependent parts it touches, in two or three tiers; on our own thirteen pieces of work, seams between parts predicted the mistakes and line counts did not; a stronger model at low effort reviewed a plan better than a mid model at medium effort but did not plan better.
concerns: The two model comparisons are one plan each. The research report and the four replays were written outside the kit, by visible workers, on 2026-12-06; this note is their record.

## Question
Which factors should decide how much process a piece of work gets, what should each decide, and which model strength does each role need? It serves the capability `proportion` and its two items.

## What was read
Outside sources (the 2015 Amazon shareholder letter on one-way and two-way doors; ITIL 4 change enablement; Ship / Show / Ask; DORA on change approval; Anthropic on measuring agent autonomy and on building effective agents; the Knight Institute's levels of autonomy; the Google SRE workbook on canarying). Our own record: `plans/*/plan.md` and `plans/*/ledger.md` of the nine changes, the direct batches in the history of `main`, and the session logs of the three changes merged on 2026-12-06. Two replays of the plan review of `plans/move-from-old-kit/plan.md` and two replays of the planning of `plans/projects-stay-current/plan.md`, each on two models.

## Answer
- Every source keys on how permanent a mistake is and on what it affects beyond the work itself; several also on how quickly a mistake shows, on how uncertain or new the work is, and on dependencies. None uses more than three working tiers. DORA found that more outside approval did not lower failure rates.
- Rated on three factors, ten of our thirteen pieces of work would have been handled as they needed. The misses: changes that fail silently were rated low because a revert fixes them; a second fresh delivery review after a small correction found nothing; size in lines misled both ways.
- Nearly every finding that mattered sat where two parts meet, or outside the project: a document or a test in a part the plan did not name. The largest batch by lines (unused code removed) had no mistake. A fresh plan review earned its cost wherever six or more parts were touched or anything outside the project was affected; a fresh delivery review only where the delivered parts depended on each other, or the harm could not be undone.
- Plan review replay (eight findings of the original review, all later corrected): the strongest model at low effort raised five as must-fix for $1.72; a mid model at medium effort three for $1.41; the original, strongest at medium, eight for $2.08.
- Planning replay (six of the original review's findings applied): both models avoided five; both missed the most serious; the strongest at low effort cost $3.40, the mid model at medium $2.27, and asked the owner twelve questions against five.
- The direct batches of 2026-12-04 to 12-06 had no review of their briefs and one check of each result by the planner; their mistakes came from the briefs (too few tests named, badly worded proofs) and were cheap to correct. Eight of twelve rated pieces were planned on the strongest model; by the ratings three needed it.


---

entry: 19
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fd81684ec
summary: Which repository surfaces must change so that a piece of work is rated on three factors and its steps, asks and records follow the ratings, including a simple path with one ask and no plan review?
concerns: the item work-is-rated and the plan levels
status: open

## Question
Which repository surfaces relate to the item `work-is-rated` (read it whole: `git show records:items/work-is-rated.md`), and what would each have to change? It decides the plan's tasks and how large the change is. Answer in these parts, each as a list of surfaces with file and line and one line on what it does today:
1. Where the plan's review level (check, review, challenge, recheck) is set, stored, read and acted on: commands, cards, records, rules, tests. The three ratings would replace it.
2. Every place that fixes the order "the owner approves the meaning, then the tasks are written, then the plan is reviewed" (`open --approved`, the routes of planning and plan review, `nextOf`, fingerprints of what the owner was shown, the completion guards). The item asks for the review before the owner's one approval. Say which guards assume the present order and what each would refuse under the new one.
3. What the shortest possible simple path could reuse: the item `One small item` ask (intent and meaning in one stop), the level `check`, the evidence and delivery-check entries, `complete`. List what a run needs today from request to merge that the simple path would drop (plan review entry, acceptance ask, intent approval apart from meaning approval, purposes, research entries), and where each is enforced.
4. How a card step and a record section are shown or hidden today (stage-limited steps, `when:` lines on records, level-limited review questions, `record submit` completeness): the mechanism a condition on a rating could extend, with the functions that implement it.
5. Every text that tells an agent about direct work or the review levels and would become untrue: `govkit/rules/*.md`, `govkit/cards/*`, `govkit/preamble/*`, `govkit/docs/*`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` (both parts), `README.md`, the standards.
6. Tests that pin any of the above (file and test name), so the plan can say which change.
7. The open follow-up `the-meaning-stage-steps-print-only-after-20261204` (`bin/govkit follow-up show …`): what it says and whether this work would settle or worsen it.

## Where to look
The repository only: `govkit/bin/` (especially `lib/action.mjs`, `lib/hand.mjs`, `lib/deliver.mjs`, `lib/complete.mjs`, `lib/plan.mjs`, `lib/record-cmd.mjs`, `lib/framework.mjs`), `govkit/cards/`, `govkit/records/`, `govkit/rules/`, `govkit/preamble/`, `govkit/docs/`, `govkit/design.md`, `capabilities/`, `tests/govkit/`, `AGENTS.md`. No outside sources: research entry 18 holds them.

## Budget and stop
About 40 minutes of reading. Stop when each of the seven parts lists every surface found; say plainly where a part was not finished. No recommendation on design is asked for: surfaces and what they do today.

## Handed to
A worker: the reading is wide (seven parts across commands, cards, records and tests) and would crowd the planning session's context.


---

entry: 20
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: fd81684ec
summary: The plan level is read in about 30 places across 12 commands, 3 cards, 2 templates and 9 test files; the order "approve, then tasks, then review" is fixed by about 14 guards in action.mjs, complete.mjs and deliver.mjs, and a review before the one ask needs a plan with tasks to exist before `open` makes the branch the review and every later guard read from.
concerns: the item work-is-rated and the plan levels
answers: 1
outcome: answered

## Answer

### Part 1: where the review level is set, stored, read and acted on

Observed. The level is one word, `check | review | challenge`, on the plan's `Review:` line with a `Why:` line, in the Meaning part of `plans/<name>/plan.md`. A plan that sets none reads as `review`. There is no `recheck` level in the plan: `recheck` is only the short entry kind of a re-check in context. (The packet says four levels; the plan holds three.)

Set
- `govkit/records/plan.md:18-24` template lines `Review: <check | review | challenge>` / `Why:`; the planner writes them at step `develop-meaning` (`govkit/cards/planning.md:87-93`, "Set the level of the plan review", Ref rules `independent-review`).
- `govkit/bin/lib/level.mjs:1-60` `level()`: `govkit level <plan> <level> --owner|--why`. Agent may only raise, owner lowers; rewrites the `Review`/`Why` lines (`rewrite`, l.18-27) and commits on its own with trailer `Govkit-Level`. Wired at `govkit/bin/govkit.mjs:13,28,59,73,133`. The owner's change does not move the approved Meaning.
- `govkit/rules/independent-review.md:1-104` the rule: "What to weigh" (factors, l.9-32), "The three levels" (l.34-37), "Who reviews" (l.39-64), "The decision" (l.78-85).
- Draft: `govkit/bin/lib/record-cmd.mjs:218-227` `recordNew` takes `--level` (default from the plan, `planLevel`); `record new <plan> plan-review --level <l>`.

Stored
- `govkit/bin/lib/plan.mjs:11-24` `LEVELS`, `OLD_LEVEL`, `inLevel`, `levelOf`, `planLevel`, `withoutLevel`; `:517-531` `parseReview` (also reads the old four-depth line and `Independent review: yes|no`); `:626-633` `checkPlan` requires a valid level and a Why when the section `Review` is present; `:36` `approvedOf` = Meaning without the Review/Why lines; `:775-779` `protectedChanges` leaves them out.
- Plan-review entry header `level:` (`govkit/records/plan-ledger.md:52`), written by the command at `action.mjs:745` and by `start` at `action.mjs:338` and `hand.mjs:291-292`. `records.mjs:93` lists `level` among keys an entry may leave empty (old entries).
- Commit trailer `Govkit-Level` (`level.mjs`).

Read and acted on
- Who reviews: `action.mjs:468-475` `planNeedsFresh(...,yes)` (yes = level is not `check`); `:477-506` `checkIndependent` refuses `needs-independent` when the level is review/challenge and no independent entry exists (l.499-503), or when the Meaning was revised without `re-check: in context`, or over half replaced.
- Hand-over: `action.mjs:248-256` `handedWork` (a first plan review at review/challenge is handed with `govkit hand … --unit plan-review --wait`); `hand.mjs:181-182` adds the heading "Review level" to the packet; `inputs.mjs:17-25` `levelText` lists the steps of the level for the reviewer; `action.mjs:307` adds it to `start`.
- Card steps: `render.mjs:62-85` `renderCard` with `options.level` filters steps by `inLevel` and prints "Level X: steps … The others belong to a deeper level" (l.82); `action.mjs:384,403` pass the level; `action.mjs:384-388` the held-card key includes the level. Step labels `check-*`, `review-*`, `challenge-*` in `govkit/cards/plan-review.md` (steps 2-7); step 8 `level-right` ("Is the plan's level right") applies to every level.
- Record sections: `records.mjs:99-110` `questionHeading`, `levelOfEntry`, `sectionsFor`; `:126-129` `newEntry` keeps the sections of the entry's level; `:160` `validateEntry`; `record-cmd.mjs:138-139,366` (show / analyse use `sectionsFor`); `:163-164,234,244` (instructions are given once for each kind and level); `:253` hint "another level of the plan review". Template: `govkit/records/plan-ledger.md:46-106` (sections "Level check/review/challenge …").
- Owner text: `plan.mjs:685-692` `LEVEL_HOW`, `planHow` ("How it is reviewed: …") inside `planShown` / `askShown`; `:723-726` `planNotes` (an unchecked assumption at level check is a note).
- Delivery side: not read from the level. `deliver.mjs:252-276` `needsFresh` decides who reviews a delivery from flags, size, "this session" evidence; the test `deliver.test.mjs:144` pins "whatever the plan review level". A delivery review entry is always `challenge`-shaped (`records.mjs:103`).
- Models: `govkit/config/model-roles.yaml:17-19` role `plan-reviewer` (`stage-1-plan-review`); `models.mjs:20`. Excluded by the item (profiles-follow-the-ratings).

Tests that pin these: part 6.

Replacement note (inferred): the three ratings would replace the `Review`/`Why` pair and the level word. The level also drives (a) who reviews, (b) which steps print, (c) which sections the entry holds, (d) the owner's "How it is reviewed" text, (e) `govkit level`. Each of those five uses has its own code path above.

### Part 2: where the order "meaning approved, tasks written, plan reviewed" is fixed

Observed. Today's order: intent stage (no branch) -> drafts of plan Meaning in the drafts folder -> `route planning <n> "plan written" --check` -> owner's yes -> `govkit open --approved "<words>"` makes the branch and worktree -> tasks written in the worktree -> route `plan written` (commits intent + approval entry + plan) -> `plan-review` (needs the branch) -> `execute`.

- `govkit/cards/planning.md`: steps 12-15 (`develop-meaning`, `write-meaning`, `approve-meaning` "Stop: always", `write-tasks`) in that order; l.101-113 says "On yes, open the change ... On no, the drafts are deleted and nothing else exists"; l.94-98 says the check "stores the fingerprint ... before the tasks are written"; route `plan written` -> `plan-review` (l.127-131, decided by `approve-meaning` -> approve and `write-tasks`); records `plan › tasks` "when: on plan written" (l.124).
- `render.mjs:52-59` `splitOf`: the intent/open stage cut is found from records whose `when:` is `on <a next route>` (here `plan › meaning`, `plan-ledger › approval`, `plan › tasks` at steps 12-15). Steps 1-11 print at the intent stage, 12-15 only after `open` (or when the plan draft exists, `action.mjs:277-278,384`).
- `target.mjs:31` `stageOf`: stage `open` iff the change branch exists. `action.mjs:151-157` `checkAction`: every action but `planning` refuses `not-open` before the branch. `nextOf` `action.mjs:166-183`: with no branch it always answers `planning`; with a branch it follows the last route's `Govkit-To`; `findings`/`blocked` return to `planning`.
- `open`: `action.mjs:1102-1160` `openRun` needs `--approved` words (l.1105-1106), a plan draft, a stored check of group `plan written` (l.1114-1115), compares the draft's fingerprints with the check (l.1116-1121; error `changed-since-check`), makes the branch/worktree (l.1136-1139), stores `approved` and `yesFor` in the start record (l.1143), moves drafts, prints "Then: write the tasks ... then govkit route planning … plan written" (l.1150). `readyToPlan` `:1058-1086` refuses `plan-exists` if the branch exists and `item-not-ready` unless the items are wanted-and-ready (or drafted in this action: `overlay`).
- `draftPlan` `:1088-1100` writes only `plan.md` and `plan-ledger.approval.md` in the drafts folder.
- Fingerprints of what the owner was shown: `action.mjs:35` `CHECKED_ROUTES = [intent approved, intent approved and planning, plan written, accepted]`; `:43` `printOf`; `:792-806` `fingerprints`/`storeCheck`/the `no-check` and `changed-since-check` refusals; `:793` only when the route is a stopped (owner) route. The plan-written fingerprint is the Meaning only (`:797` `(Meaning)` key), so the tasks may be written after the ask.
- `plan written` before the branch: `:586-591` `meaning` flag: without `--check` it refuses `not-open` ("the owner's yes opens it"); with `--check` it passes without tasks (`:803-811`, `checkPlanWritten` with `partly`, `:990-1022`; the pending list is "tasks not yet written").
- Owner yes carried through `open`: `:645-647` `yes` (owner's words from `open` stand for the first `plan written` while `yesFor` equals the Meaning's hash, `:640-641`), `YES_RECORDED` (`:63`).
- `plan written` at the open stage: `:653-654` `onWritten`; `:654-656` `free` / `use-corrected` (a reviewed, unchanged Meaning goes by `corrected`); `:701-725` `unchanged`; `corrected` is allowed only after a plan review was routed since `plan written` (`:451-456` `reviewedSinceWritten`, `correctable`).
- Reviewed-plan guards (`action.mjs:99` `REVIEWED_ACTIONS = execute, delivery-review, completion`): `:102-105` `reviewedPlan` = newest `plan-review: passed` commit on the branch, else the oldest `corrected`; `:106-111` `standingPlan`; `:130-149` `checkReviewedPlan`: refuses `plan-moved` when no review passed ("no review of this plan has passed on its branch"), when the plan was `plan written` again after the review, when an item moved/dropped since, or the plan text changed after the review. Called at `start` (`:285`), at `route` (`:590`; also for `planning delivery corrected`).
- `planNeedsFresh` `:468-475` reads `approval` entries (`approved: revised meaning`, `re-check`) positioned against the review entries in the ledger, so it assumes an approval entry exists before a review.
- Completion: `complete.mjs:182-184` `accepted` needs the last route to be `delivery-review: passed`; `:200-204` re-reads `reviewedPlan` and refuses `plan-moved` (the message tells the agent to run `govkit start plan-review`); `:114-118` `completionBlocks` prints the last plan-review and delivery-review entries (a missing plan review prints "none").
- `deliver.mjs:219` uses `reviewedPlan(repo,t).commit` as base of the mechanical check (also `:136,142,172,209` text "Since the plan review passed"); `deliver.mjs:259-260` compares lines against "since the plan review"; `action.mjs:329-342,483` call `needsFresh` with `base: reviewedPlan(...).commit`. So the delivery check has no base on a plan that was never reviewed.
- Round counting: `finding.mjs:45` `roundsSince` anchors on plan-review/delivery-review entries; the `findings` rule `govkit/rules/findings.md:50-69`.
- Docs that state the order: `govkit/docs/action-command.md:140-190` (what `route` checks; "before the tasks are written"), `:290-302` ("The plan does not move after its review"), `govkit/cards/planning.md:154-173` notes, `capabilities/owner-approvals.md` R4/R8 scenarios (part 5).

What each guard would refuse under "review first, one ask" (inferred; not run):
- `nextOf` / `checkAction` (`not-open`): a plan-review cannot start before the branch. For a review before the ask, either the branch exists before the yes (then `open` would no longer be "the yes"), or the review runs on the drafts folder. The latter has no action, ledger, trailers or `reviewedPlan` there: `route` of a review action reads `planLedger` on the branch (`action.mjs:340-343,725-745`).
- `openRun`: its requirement of `--approved` and the `plan written` check group would refuse a review entry already in the ledger? No: it never looks at the ledger. It would still require the check fingerprints of the Meaning only; the tasks would then be inside the ask but not in the fingerprint (`:797`), so the ask would show tasks the check did not compare (that is `checkPlanWritten` with `partly`, `:1016`).
- `route plan written` after `open`: refuses `use-corrected` (`:654-656`) if a review has run and the Meaning is unchanged, and refuses `needs-owner` (`:699-703`) if the review changed the Meaning and no `--owner` is given. Under the new order the owner's yes would come after the review, so these two refusals would fire on the normal path.
- `checkReviewedPlan`: its `written` vs `reviewed` order test (l.133-136) says the plan written again after the review is `plan-moved`. The new order puts "plan written" (the tasks) before the review, which matches, but `execute` would still need the owner's yes recorded somewhere: nothing checks an approval entry before `execute` (the guards check a passed review, not an approval).
- `planNeedsFresh` `fresh` test (`ap > prior`) assumes the approval after the review is a revision; with the approval last it would always read as "revised meaning" and force a fresh reviewer.
- `correctable` / `reviewedSinceWritten` / `approvedMeaning` (`:444-456`): `corrected` needs both an approval entry and a review since `plan written`; with the approval after the review these read the wrong way round.
- Owner-count guards: `roundsSince` counts since "the last approval, completion or owner-answer entry holding the owner's words"; a findings round that happens before the single approval is not restarted by any owner words.
- Completion `accepted` (`complete.mjs:182`) and `completionBlocks` need no change for the order itself.

Confidence: high on what is read; the "would refuse" lines are inferences from reading, none was run.

### Part 3: the shortest simple path

Reusable today
- The `One small item` ask: `planning.md:72-79` (step `approve-intent`: plan drafted and Meaning written before the stop; one `plan written --check`; one answer passed to `govkit open`; route `plan written` records both approvals). Code: `action.mjs:773-778` `putToOwner` (gov + pl + `wants` -> `askShown`), `plan.mjs:718-722` `askShown`, `:688` `PLAN_YES`; `action.mjs:1102-1160` `open`; `intentRoute` includes `plan written` (`:659`). Test `open.test.mjs:210` pins it.
- Level `check`: review in the planner's own context, no fresh reviewer (`action.mjs:481-483`, `hand-packets.test.mjs:283`). But the review entry, route `passed` and `reviewedPlan` are still required (see below).
- Evidence entries (`plan-ledger › evidence`), `deliver-check` (`deliver.mjs`) and the delivery-review entry, `cost` (`complete.mjs:44` `costBlock`; usage trailers `action.mjs:508-521`), `complete` (`accepted`, `complete.mjs:162-345`) all exist and can be reused as they are.
- Workers: `hand.mjs` units `research | tasks | plan-review | delivery-review` (`UNITS`, l.26), named by role (`launch.mjs:113` `WORKER_ROLES`), cost measured (`usage.mjs`, `hand` usage in `action.mjs:513-519`). Reusable for the simple path's workers.

What a run needs today from request to merge, and what the simple path would drop (with where each is enforced)
1. Intent approval apart from the Meaning approval: enforced by two routes and two stops (`intent approved` / `intent approved and planning`, then `plan written --check` + `open`), `planning.md:68-79,101-114`, `CHECKED_ROUTES` (`action.mjs:35`). The combined ask already avoids the second stop; it still writes two approval entries (`governance-ledger › approval` and `plan-ledger › approval`) in one route (`action.mjs:651-668,771-778`). Dropping it needs no change for the stop; the two entries stay.
2. Purposes: `capability › purpose` is "when: a capability is new or its purpose changes" (`planning.md:119`); `checkIntentDrafts` (`items.mjs:73-118`) collects only touched drafts; not enforced otherwise.
3. Research entries: `research › question/report/note` are `when:` conditional (`planning.md:116-118`); no guard needs one. `checkPlan` (`plan.mjs:620-624`) requires the plan section `Research relied on` to say "none" or cite `#n` (and `n <= researchCount`, `action.mjs:1008`). So only the section is enforced, not an entry. Step `plan-research` (judge, `planning.md:32-35`) and `conduct-research` are procedure only.
4. Plan sections: `MEANING_LABELS` (`plan.mjs:9`) forces Review, Executive summary, Simpler alternatives considered (1-3 bullets), Decisions, Risks and assumptions, How each scenario is shown (a row per scenario), Not included, Research relied on, plus Tests, Documentation and Tasks (`plan.mjs:600-678`; mirrored in `record-cmd.mjs:520-528` `analysePlan`). The item's simple-path record lists only seven things (words, ratings, parts affected, tasks, evidence, check, cost): `Simpler alternatives`, `Decisions`, `Risks and assumptions`, `Research relied on`, `Not included` would not be asked on it. Where each is required: `plan.mjs:603-636,639-644`.
5. Plan review entry: required by the guards in part 2 (`reviewedPlan`/`checkReviewedPlan`, `action.mjs:130-149`, called from `start` l.285 and `route` l.590 for execute, delivery-review, completion; `complete.mjs:200-204`; `deliver.mjs:219`) and by `nextOf` (`plan written` -> `plan-review`, `planning.md:127`; `execute` start refuses `not-next`, `action.mjs:281-282`). The simple path would need a different "reviewed" anchor for the delivery check's base, e.g. the `plan written` commit (`writtenPlan`, `action.mjs:112`).
6. Acceptance ask: card `completion.md:20-31` `accept` step "Stop: always"; `ownerRoutes` (`action.mjs:163`) makes `accepted` an owner route (`stopped`, l.639); `no-check`/`changed-since-check` on it (l.801-806); `complete.mjs:187` `follow-ups-offered`; `completionEntry` (`complete.mjs:154-161`). Simple work "merged on the yes to its one ask" would need `accepted` to be reachable with the yes already recorded (the mechanism for the first `plan written` is `yes`/`YES_RECORDED`, `action.mjs:645-647`), plus the guard at `complete.mjs:182-184` that wants `delivery-review: passed` stays satisfiable.
7. Delivery check: `deliver.mjs` + delivery-review card (`delivery-review.md`), reused; its base needs item 5.
8. Follow-up asks: `rules/follow-ups.md` "The owner decides, once" and `complete.mjs:187`; they are asked at the same stop and need no change for the order.
9. Offered follow-ups at the intent stop: `inputs.mjs:397-405` prints them; `planning.md:80-86`.

### Part 4: how a step and a record section are shown or hidden

Observed mechanisms (each could carry a rating condition):
- Stage-limited steps: `render.mjs:52-59` `splitOf(a)` finds the cut from records whose `when:` names a `next` route; `:62-85` `renderCard` prints `all.slice(0,cut)` for `intent` and `[...settle, ...all.slice(cut)]` for `open`; text "Intent stage: steps … The others print once the change is open" (l.80-81); `action.mjs:384` `cardStage` (open when a plan draft exists, `:277-278`); `meaningSteps` (`action.mjs:1040-1048`) re-prints steps 12-15 after `approve and plan now`. Test `render.test.mjs:36` pins the stages.
- Level-limited steps: `plan.mjs:17` `inLevel(label, level)` by label prefix; `render.mjs:74` filters; `inputs.mjs:17-25` `levelText` for a worker; record lines reduced to the shown steps (`render.mjs:85`).
- `when:` on a record (card text `· when: <text>`): parsed at `framework.mjs:164-165`, shown by `recordLine` (`:209`), enforced by `action.mjs:200-219` `draftsOf`/`needOf` (`on <routes>` = required on those routes; no `when` = required unless the route leaves early; other text = optional, collected when touched; none matched = skip), `action.mjs:665-679` (the collect loop: `record-missing` when a required draft is untouched), and `framework.mjs:330-339` (invariant 4: a record no step writes on some terminal route needs a `when:`). `when:` text other than `on …` is free prose; nothing evaluates it.
- Level-limited sections of a record: `records.mjs:99-110` (`sectionsFor`); `newEntry` keeps only the sections of the entry's level (`:126-129`); `validateEntry` checks the entry against the same list (`:160-168`) and accepts the short re-check form (`SHORT_SECTIONS`, `:97`).
- `record submit` completeness: `record-cmd.mjs:359-411` `analyseLedger` (rows for header fields and for each section of `sectionsFor(...)`; a section left as the template wrote it is "missing"); `:520-528` `analysePlan` (rows for plan sections, tasks only at the open stage); `:576-587` `receive` stores a receipt per file (`complete` when no row is left); `:593-607` `gate` is the route's check (validates a record never submitted or changed since its receipt; refuses `record-incomplete`). `record-cmd.mjs:30-41,264-265` map file names to kinds and make a short plan-review draft a `recheck`.
- Plan sections are not conditional: `plan.mjs:600-678` `checkPlan` requires every label in `MEANING_LABELS`; `present` is used only for `Review`, alternatives, risks, research (`:626-661`).

Inferred: a rating condition could extend (a) `inLevel`/`sectionsFor` (replace the level by a function of the three ratings), (b) the `when:` prose of a record (it would need a parser: today only `on <route>` is read), (c) `splitOf` (a stage keyed by a rating, not by route kinds), and (d) `checkPlan`/`analysePlan` (conditional `MEANING_LABELS`). The step labels' prefix convention (`check-`, `review-`, `challenge-`) is the only existing per-step condition and it is keyed to the plan-review card alone.

### Part 5: texts that tell an agent about direct work or the review levels

Direct work (would become untrue or incomplete once "direct work" is the simple path inside the kit):
- `AGENTS.md:7-17` (two ways to work), `:56-66` ("Direct work"), `:62-63` quoted commit message rule, `:161-174` (block copied from `govkit/rules/always.md`: rule 4, "Yes, but the owner says to do it directly", "No: do what the owner directed, directly", "Never take 'directly' from urgency"), `:78,92,253` (uses of "directly" about the kit command or the self-pin; not about work, no change needed).
- `govkit/rules/always.md:39-55` rule 4 "When the kit applies" (the static block; the AGENTS.md block is generated from it by `node govkit/bin/render.mjs --static`, so both change together).
- The other part of AGENTS: the global `~/.pi/agent/AGENTS.md` (not in this repository; "Linux first", "Test offload") says nothing about direct work or levels, so it is untouched. (Observed in the project context, not a file under the repository.)
- `govkit/rules/follow-ups.md:42,45` and `govkit/cards/planning.md:82`, `govkit/docs/install-and-update.md:124`, `govkit/docs/what-every-record-asks.md:582`, `govkit/records/follow-ups.md:40`, `govkit/records/capability.md:42` use "direct work"/"seen-in: direct work" as a name of where a follow-up came from; they would need the new name of that path.
- `capabilities/authority.md:47-56` scenarios "The owner says to do it directly", "Direct work makes a requirement untrue", "Urgency or small size" (the item's `authority` change replaces R4); `capabilities/*.md` carry `(plan direct-2026120x)` source lines (history, not rules).

Review levels:
- Rule `govkit/rules/independent-review.md` (whole), cited by `planning.md:92`, `delivery-review.md:13,18`, `plan-review.md:15,59`, `govkit/design.md:51-54`, `govkit/trace.md:104-110`, `govkit/needs.md:60 (L11), :74-75 (R4,R5), :95-96 (D4,D5)`.
- Cards: `planning.md:87-93` (develop-meaning), `plan-review.md` (whole: steps 2-8 and routes; note l.75 "Run `govkit record new <plan> plan-review --level …`"), `delivery-review.md` (ref only), `worker.md:17,37`.
- Records: `govkit/records/plan.md:18-24` and `plan-ledger.md:46-106`; `govkit/docs/what-every-record-asks.md:270-275,382-420` (a generated mirror of the templates).
- Docs: `govkit/docs/action-command.md:22` (`govkit level`), `:35-36` (`record new --level`), `:86`, `:189`, `:278-279`, `:295-302`; `govkit/docs/hand-over.md:65,109,200-215`; `govkit/docs/completion.md` (grep: no level text); `govkit/docs/front-half-proposal.md` and `example-agent-run.md` (history/example, level text appears in the run output, e.g. l.729,802,994,1053).
- `README.md:22-37` (five actions, "plan review ... by a fresh reviewer when the change deserves one", "the owner is asked at three stops"), `govkit/design.md:51-54` (Review defined as three levels), `:109` (Planning "in one stop for one small item"), `govkit/trace.md:42,104-106` ("Review is in proportion" -> `level.mjs`), `govkit/needs.md:60,74-75,95-96`.
- Rules: `govkit/rules/findings.md:33,56` (no new plan review after `corrected`; two rounds), `govkit/rules/research.md:6,24-31` ("will be reviewed at the level challenge", "Outside sources, in proportion"); `govkit/records/research.md:31` repeats the "level challenge" condition.
- Standards: `govkit/standards/testing.md:8` and `documentation.md:34` name the plan review as a judge; neither mentions levels. `testing-guide.md`: "Every level" is about test levels, unrelated.
- Capabilities (`capabilities/`, changed only through the item's own blocks): `review.md:28-80` (three levels, R3 "Review is in proportion" to be removed by the item), `research.md:43` ("reviewed at the level challenge"), `owner-approvals.md:18-21,67-69,121,129` ("at which level the plan will be reviewed", "One small item"), `completion.md`, `authority.md`. There is no `proportion` capability yet (the item names it as new).
- `govkit/preamble/*` (`blocked-route.md`, `findings-route.md`): no direct-work or level text. `govkit.yaml`: no level text (review.fresh_delivery_over_lines is in the config, about delivery size).

### Part 6: tests that pin these

(All in `tests/govkit/`.)
Level and review:
- `action-intent.test.mjs:600` "review level: a check is taken in context, a review or a challenge needs an independent reviewer; the draft and the card carry the level"; `:617` "a plan review at the level check is done by the planner, so its start is not short"; `:623` "the plan-review card of a check prints only the check steps"; `:630` "an old entry header with `depth:` is still a valid entry"; `:639` "govkit level: an agent may raise it with a reason, only the owner lowers it, and the approval of the Meaning stands"; `:668` "an old 'Independent review: no' line reads as a check"; `:579` "a re-review may be made in context after an independent review"; `:544` "delivery corrected goes to execute only with the reviewed plan".
- `plan.test.mjs:486` (Review line and Why), `:496` (planLevel; a plan that sets none reads review), `:504` (approved Meaning leaves out Review and Why), `:544` (a Review level that is no level), `:601` (planNotes: unchecked assumption at check), `:607` (inLevel).
- `hand-packets.test.mjs:258` (D independent review: needs-independent; review-edited), `:283` (a plan at the level check needs no independent review, and refuses a draft that claims one), `:373,386` (fix 2, fix 3), `:456` (fix 9); `hand-rereview.test.mjs:51,113,124,135` (first review packet, bounded packet, over half replaced, after --unchanged), `:159`.
- `records.test.mjs:153,171,195,203,211` (short entry; "hold one section for each question of their level"; instructions; accepted at each level; short re-check); `record.test.mjs:161` ("a review is one record with a section per question of its level; a short re-check is its own kind"), `:229`.
- `action-corrections.test.mjs:185` (re-check: a revised Meaning is re-reviewed in context only when the approval says so), `:20` (--unchanged), `:66,101` (corrected), `:174` (a review with only [note] lines).
- `deliver.test.mjs:134,144,160,172` (who reviews a delivery, "whatever the plan review level"), `:105,122,151`.
- `framework.test.mjs:41` ("a review step without a review entry is reported"); `render.test.mjs:17,36` (the planning card, the two stages).
- Fixtures that hard-code `Review: check|review|challenge`: `fixtures.mjs:200`, `flow.mjs:54`, `hand-shared.mjs:67`, `hand-rereview.test.mjs:64`, `plan.test.mjs:146-150,686,773`, `open.test.mjs:70,172` (the draft's `Review: <…` placeholder lines). A change of the `Review`/`Why` lines touches every plan these build.
The order of approval, open, tasks and review:
- `open.test.mjs:58,86,110,137,151,166` (before the yes only the drafts hold the plan), `:210` (one small item with the intent: the combined ask), `:225` (a no deletes the drafts and nothing else), `:244,271,328` (plan written; corrected after findings needs no owner), `:361,387,467,480` (the yes given at open stands for the first plan written), `:501`.
- `check-route.test.mjs:37,59,87,110,131,159,172,181,235,266` (checks, `no-check`, `changed-since-check`, "the early plan check does not refuse on the template's untouched Tasks part", approve and plan now).
- `complete-clones-and-checks.test.mjs:98,119` (plan-review passed records each item's blob; plan-moved at start, route and accepted), `:229-257` (project check once); `complete-merge.test.mjs:21,191,244` (accepted, not accepted, start completion prints reviews).
- `action-intent.test.mjs:24` (next: planning until a change is open), `:284,303` (plan written needs a plan draft; intent approved refused once open).
- `action-corrections.test.mjs:278,300,331` (rounds since the owner; the third round; owner-answer).
Direct work text: no test pins "direct work" wording in AGENTS.md, rules or docs. `install.test.mjs`, `release.test.mjs` pin which files the kit ships (a new rule/record file would need an entry there; not read in detail).

### Part 7: the open follow-up `the-meaning-stage-steps-print-only-after-20261204`

Observed (via `bin/govkit follow-up show`): open, for "new capability", seen in `owner-facing-approvals`, entry 1 dated 2026-12-04, note "open: Keep all." It says the steps of the meaning stage print only after `govkit open`, yet the Meaning is developed and approved before it; and `plan written --check` cannot check the Meaning until the tasks exist (it refused on the Tasks placeholders before the Meaning was asked). Possible approach: none written.
Current code (observed): the second half is already handled. `--check` fingerprints a passing Meaning with tasks pending (`action.mjs:803-811`, `checkPlanWritten` `partly`, `:990-1022`; test `check-route.test.mjs:172`). The first half is only partly handled: after "approve and plan now" `carryStart`/`meaningSteps` print steps 12-15 (`action.mjs:1040-1048,917-918`), and a `start` with a plan draft in the drafts folder prints the open stage (`:277-278,384`); a repeat `start` before `draft plan` still prints only the intent-stage steps (steps 1-11, `splitOf`).
Effect of this work (inferred): it would settle the follow-up if the stage cut stops depending on the branch and the new order (Meaning and tasks drafted, reviewed, then one ask) puts steps 12-15 in one stage before the ask; the plan-written check could then check the whole plan. It would worsen it if the ratings add a third boundary (review before the ask) and the cut is again keyed to `open` (because `splitOf` keys on route kinds and `stageOf` keys on the branch) so that the review-before-ask steps print only after something that happens later than they do. Nothing was run to confirm.

### Not finished
No part was cut short. Limits: the three prefix-less test helper files and `install.test.mjs`/`release.test.mjs` were counted, not read; `docs/completion.md`, `docs/hand-over.md` and `docs/placement.md` were grepped for level/direct text, not read whole; test lists in part 6 are by title, none was run.

## Repository surfaces
- `govkit/bin/lib/level.mjs`: `govkit level`, sets the Review line; exists.
- `govkit/bin/lib/plan.mjs` (l.9-24, 36, 517-531, 600-678, 685-726, 775-779): level parse, check, owner text, protected parts; exists.
- `govkit/bin/lib/action.mjs` (l.35, 63, 99-149, 163-183, 248-256, 277-278, 384-403, 421-520, 586-811, 990-1022, 1040-1160): start, route, open, reviewed-plan guards, fingerprints; exists.
- `govkit/bin/lib/complete.mjs` (l.44, 100-135, 154-215): costs, completion blocks, accepted guards; exists.
- `govkit/bin/lib/deliver.mjs` (l.136-276): delivery check base and who reviews; exists.
- `govkit/bin/lib/hand.mjs` (l.26-33, 181-182, 285-306), `inputs.mjs` (l.17-25, 397-405), `render.mjs` (l.52-98), `records.mjs` (l.91-168), `record-cmd.mjs` (l.30-41, 138-139, 163-164, 190-265, 359-411, 520-607), `framework.mjs` (l.164-165, 209, 330-339), `target.mjs` (l.31-56), `items.mjs` (l.73-118), `finding.mjs` (l.45), `models.mjs` (l.20), `launch.mjs` (l.113), `govkit/bin/govkit.mjs` (l.13, 28, 59, 73, 133, 151); exist.
- `govkit/cards/planning.md`, `plan-review.md`, `delivery-review.md`, `completion.md`, `execute.md`, `worker.md`; exist.
- `govkit/records/plan.md`, `plan-ledger.md`, `README.md`, `header.md`; exist.
- `govkit/rules/independent-review.md`, `always.md`, `findings.md`, `research.md`, `follow-ups.md`; exist.
- `govkit/docs/action-command.md`, `hand-over.md`, `what-every-record-asks.md`, `install-and-update.md`, `placement.md`; exist.
- `govkit/design.md`, `trace.md`, `needs.md`, `README.md`, `AGENTS.md` (project), `govkit.yaml`, `govkit/config/model-roles.yaml`; exist.
- `capabilities/review.md`, `research.md`, `owner-approvals.md`, `authority.md`, `completion.md`, `planning.md`; exist. A `proportion` capability: missing (the item adds it).
- `tests/govkit/*.test.mjs` and `fixtures.mjs`, `flow.mjs`, `hand-shared.mjs`; exist (titles in part 6).
- `records:items/work-is-rated.md` (the item, read whole); exists. Follow-up `the-meaning-stage-steps-print-only-after-20261204`; exists, status open.
- `~/.pi/agent/AGENTS.md` (global part of AGENTS, outside the repository): seen only in the session's project context; exists, no direct-work text.

## External sources
none needed. The packet limits this to the repository; research entry 18 holds the outside sources.

## What this changes
- Size: the ratings touch five separate uses of the level (who reviews, which steps print, which entry sections, owner text, `govkit level`) and the plan's two lines; replacing them is a change to `plan.mjs`, `action.mjs`, `inputs.mjs`, `render.mjs`, `records.mjs`, `record-cmd.mjs`, `level.mjs`, `hand.mjs`, two templates, three cards and about nine test files. The order change is a separate, larger piece: `reviewedPlan` and its eight call sites assume a review on a branch that exists only after the owner's yes.
- The decision with the most weight: where a plan review runs when it comes before the one ask. Today it cannot run before `open` (`checkAction` `not-open`; the ledger, trailers and `reviewedPlan` live on the branch). The item says "nothing is built before a yes", which allows the branch to exist earlier only if the plan counts as not built; `open.test.mjs:166,225` and the `withdrawn` bare-removal path (`action.mjs:739-741`) pin "nothing exists before the yes".
- The simple path needs a different base for the delivery check and for `checkReviewedPlan` (no passed review exists), and `accepted` would need to be reachable from the recorded yes. These are the guards listed in parts 2 and 3.
- Direct work is described in `AGENTS.md`, `govkit/rules/always.md` and the follow-up wording only; no code reads it, so replacing it with the simple path is a text change plus the `authority` requirement.
- The follow-up (part 7) is settled or worsened by how the stage cut is redefined.

## Not checked
- No code path or test was run; every "would refuse" is an inference from reading.
- `install.test.mjs`, `release.test.mjs` and `govkit/bin/lib/install.mjs`/`release.mjs` were not read to see whether a new file must be registered to ship.
- `govkit/docs/completion.md`, `hand-over.md`, `placement.md` were grepped, not read whole; `front-half-proposal.md` and `example-agent-run.md` were treated as history.
- The self-improvement follow-ups and the follow-ups taken up by the item (`two-tracks-in-one-framework-governed-wor-20261206`, `direct-work-and-strategy-work-start-thei-20261206`) were not read.
- `status` output and `bin/govkit` launcher were not read for level text.

## Supersedes
none

---

entry: 21
kind: note
record: research
action: planning
route: intent approved and planning
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ee6aa1001
summary: The old kit named each production, destructive, private-data and permission effect for the owner's yes and let the owner say "plan only" to hold a reviewed plan; govkit has neither; outside tools keep a fixed always-ask list a project can add to, apply only what was approved, and gate the run apart from the plan.
concerns: authority, owner-approvals

## Question
How did the old kit name risky effects and hold an approved plan, what does govkit do today, and how do other tools gate risky agent actions? It serves the item on actions that always need the owner's yes and on holding a plan.

## What was read
`legacy/framework.md` (the effect envelope, lines 571-600, 795-802, 1121-1141), `govkit/bin/lib/plan.mjs` (`planShown`, `simpleShown`, `follows`), `govkit/cards/planning.md`, `govkit/cards/execute.md`, `capabilities/owner-approvals.md`, `capabilities/authority.md`, `plans/levels/ledger.md` (line 168). Outside: code.claude.com/docs/en/permissions, code.visualstudio.com/docs/agents/run/approvals, developer.hashicorp.com/terraform/cli/commands/apply, openai.github.io/openai-agents-python/human_in_the_loop.

## Answer
The old kit's approved design held an effect envelope naming every effect beyond local edits and tests, sensitive ones one by one; an effect outside it blocked execution; "plan only" at approval made the plan review end in hold until the owner started it. govkit's ask, cards and execute hold no field, step or option for either (sure: read whole). Outside, agent tools keep a fixed list of actions that always ask, layered so a project adds rules; Terraform applies exactly the saved plan that was approved, anything new needs a new plan; pipelines and agent SDKs pause at a gate apart from planning and resume on a person's word.

---

entry: 22
kind: question
record: research
action: planning
route: plan written
date: 2026-12-07
session: 01a251a3-e522-769a-8c3d-d91576811339
authority: none needed
base: fb10024f2
summary: Are the principles behind the six profiles and the pick sound: is low effort safe for planning and for review, when does high effort pay, when is Haiku enough against Sonnet for execution, and by which criteria is work matched to a model and an effort?
concerns: profiles-follow-the-ratings
status: open

## Question
The decision it serves: the kit's default model and effort for each of the six profiles (cheap executor Haiku medium, executor Sonnet medium, normal planner Opus low, strong planner Opus medium, normal architect Fable 5.2 low, strong architect Fable 5.2 medium), and the rule that picks a profile for each role (planner by openness and reach, plan reviewer one profile above the planner in a fresh session, delivery check on the planner's profile, tasks on the executor, or the cheap executor when mechanical, or the normal planner when they need judgment). The owner fixed the shape of the rule; a default or a cell of the pick changes only if the evidence says it is unsafe or wasteful. Answer each part, saying how strong the evidence is and what it was measured on:
1. Effort. Is low effort safe for writing a plan, for reviewing one, and for rating work at intake? Where does low effort measurably fail? When does high effort (or higher) pay for its cost, and is it right that no profile uses it? Is a stronger model at low effort better than a weaker one at medium or high, for planning and for review?
2. Haiku against Sonnet for execution. For which kinds of task is the smallest current model enough, and where does it fail (long tasks, many files, following a written task exactly, tool use)? Is "mechanical, with a proof that checks it" a sound line?
3. Criteria. By which characteristics of the work do published routing schemes and vendors' guidance choose a model and an effort before the work starts? Do any use how open the problem is and how many parts it touches, as ours do, or something we lack (context length, checkability, cost of a miss)?
4. Review. Does a reviewer need to be stronger than the author, or is a fresh session of the same strength enough, for plans and for code?
5. Proof. What would show from a project's own records (each session's model, cost, findings and corrections are kept) that its rules are right or wrong, and how much data that takes?
End with: each default and each cell of the pick the evidence supports, each it contradicts with the change it suggests, and each it leaves undecided.

## Where to look
The repository first: research entries 18 and 21 (`bin/govkit` prints nothing for them directly; read them on the records branch: `git show records:research.md`, or the path `git ls-tree -r --name-only records` shows), `govkit/docs/ratings-policy.md`, `govkit/config/model-roles.yaml`. Then outside, compared from sources, since openness is rated high: current primary sources first, each with its address and date: Anthropic's documentation on choosing models and on effort ("Optimizing for cost and intelligence", the model overview, the effort and extended thinking pages, the orchestrator and advisor cookbooks), published measurements of effort levels and of small against mid models on agentic coding (benchmark reports with cost per task), surveys of model routing and cascading (for example arXiv 2603.04445), and studies of review by a stronger, a different or a fresh model (for example "Fresh Eyes Beat a Second Family", arXiv 2610.01471). Entry 21 read only extracts of the first and third of these; read them properly. Say plainly where a claim rests on a vendor's own figures, on one study, or on a blog.

## Budget and stop
About 30 minutes and at most 6 dollars. Stop when each of the five parts has an answer with its strength of evidence, or when two further sources add nothing that would change a default or a cell. Do not run experiments of your own. Change no file in the repository.

## Handed to
A worker: it is outside reading across several sources, which would crowd the planning session's context.


---

entry: 23
kind: report
record: research
action: planning
route: plan written
date: 2026-12-07
session: 01a251a3-e522-769a-8c3d-d91576811339
authority: none needed
base: fb10024f2
summary: Low effort is steepest-losing on Opus at the step the kit uses (low to medium: review misses 11 more of 55 wrong patches; open research tasks lose 13 to 34 points) but nearly free on well-specified coding; Haiku is enough only when a command-run proof checks it; no source keys the model on openness and reach, they key on checkability, context size and cost of a miss; the one cell the evidence contradicts is a delivery check on the normal planner at low effort.
concerns: profiles-follow-the-ratings
answers: 1
outcome: answered

## Answer

Strength marks: [V] = Anthropic's own figures, internal, directional (the page says so); [S] = one outside study, small sample; [B] = a blog or independent benchmark site, one run per cell; [R] = our own record (entry 18, one run per cell). Numbers are as the source gives them; nothing was re-run.

### 1. Effort

- **Low for writing a plan.** No source tests plan writing directly. The closest measures:
  - [V] Opus 5.5 at low solved 87.4% of SWE-bench Pro tasks (well-specified, test-checked) against 92.8% at medium (the default), 95.3% at high, 96.7% at xhigh (single run), at $0.11, $0.21, $0.29, $0.74 per task. Low matched Sonnet 5.5 at its default (87.6%) for about 7% more per solved task.
  - [V] On open work the loss is much larger: Opus 5.5 at low scored 34 points under medium on an internal defect-search benchmark (10 runs per setting), 13.3 under on DRACO (research), 14.0 under on a physics set, 3.4 under on HLE. Fable 5.2 at low was 4.3 under high on defect search, and 3.3 under on DeepResearch Bench II (not measurably under at medium).
  - [R] Entry 18: a replay of the planning of one plan on the strongest model at low effort avoided five of six known review findings, like the mid model at medium, and missed the most serious one; it did not plan better, and asked the owner twelve questions against five (n = 1 per cell).
  - Reading: low is cheap and holds on checkable, well-specified work, and fails on open work. That matches our rule that the normal planner takes only low-openness work (both ratings low, or one middle and the other low). Inference; not measured on plans.
- **Low for reviewing.** This is where the evidence is clearest, and it is against low.
  - [S] arXiv 2611.33639 (preregistered for Opus 5.5; Sonnet 5.5 and Haiku 5.5 exploratory; 90 agent-written Django patches, 55 wrong): a reviewer at low accepted wrong patches more often than at high in every model (false success .67 against .45 for Opus, .65 against .49 Sonnet, .78 against .51 Haiku). For Opus almost all the gain came from low to medium (11 more wrong patches caught of 55; medium to high added 1; medium non-inferior to high within 15 points, 20% cheaper). For Sonnet and Haiku most came from medium to high. Opus at low was beaten on both cost and agreement by Haiku at high. Even the best setting accepted at least 45% of wrong patches. One run per review; labels from strengthened tests that may over-demand.
  - [R] Entry 18: for the plan review replay, the strongest model at low raised five of eight known findings as must-fix ($1.72); the same model at medium raised eight ($2.08); a mid model at medium three ($1.41). One run per cell.
  - [V] Haiku 5.5 guide: at low, in long agent prompts, it is more likely to skip a search, stop early or skip a check; at low and medium it sometimes reports a code change as done with no check run.
  - Reading: low is unsafe for a review that is the gate. Medium is the floor the evidence supports for Opus.
- **Low for rating work at intake.** Not measured by any source. Anthropic puts classification and routing on the smallest model at low to medium effort, but those are labelling tasks with a known label set; our rating is a judgment whose misses (entry 18: silent failures rated low) were what cost us. Evidence: none direct. Left undecided.
- **When high or more pays.**
  - [V] Opus 5.5: medium to high +2.5 points for +38% cost per task; high to xhigh +1.4 points (single run) for 2.5 times the cost. Fable 5.2: "most of the gain in capability is already present at high"; xhigh for long-running work (over 30 minutes) where a gain is measured; max "often for only a small gain".
  - [V] If failures can be detected, run low and re-run only failures at high: about 97% solved at about $0.17 per task, against 95.3% at $0.29 for everything at high (Opus 5.5, SWE-bench Pro). It needs a trustworthy failure signal and costs latency on the failures.
  - [V] Fable 5.2 medium over low: DeepResearch Bench II 55.0 against 54.5 (not measurable) for 1.45 times the cost; high 57.7 for 3.2 times low's cost.
  - Reading: it is sound that no profile uses high or above by default. The evidence supports an escalation, not a default: raise effort on a failure the proof or a review has found.
- **Stronger model at low against weaker at medium or high.**
  - [V] For well-specified coding: Opus 5.5 at low ≈ Sonnet 5.5 at its default (high), and Opus medium ≈ Fable 5.1 at its default for about a fifth of the cost per solved task. Fable 5.2 at low solved 94.6% of SWE-bench Pro problems for $0.39 per solved task against 93.1% for $0.22 for Opus 5.5 at medium.
  - [S] For review of code patches, the order is by effort, not by model: Sonnet at high (.49) and Haiku at high (.51) accepted fewer wrong patches than Opus at low (.67). The result is within one model family and three models.
  - [R] For plan review: strongest at low beat a mid model at medium (five findings against three). For planning: no better. One run each.
  - Reading: "stronger at low beats weaker at medium" holds on coding that tests check and for plan review on our one replay; it does not hold for code review, where low is the weak setting.

### 2. Haiku against Sonnet for execution

- Enough, with a proof that checks it:
  - [V] Anthropic: Haiku 5.5 "suits high-volume and latency-sensitive work with checkable outputs"; 93% of 79 Managed Agents tasks passed at medium (single run), about $0.011 per pass; 85% on GPQA against 91% for Sonnet and Opus, at a tenth to a twentieth of the cost per correct answer. Its guide says to start Haiku at medium "for most work, including agentic coding".
  - [B] EyesInAI (24 tasks, hidden tests, 9 tier-by-effort cells, one run per task): Haiku medium passed 21 of 24 for $0.93; Sonnet medium 19 for $3.15; Opus high 23 for $13.04. Differences of one to three tasks, no pattern with effort (Haiku and Sonnet were not better at higher effort); every failed run of the 30 claimed it was done.
  - [B] VulcanBench (23 tasks; compiled from vendors' published reports, not re-run): at the same effort Haiku solved fewer tasks than Sonnet from low to high (13, 13, 17 against 15, 17, 20), equal at xhigh (22) and one fewer at max, for 1.9 to 4 times less cost.
- Where it falls short:
  - [V] Anthropic says plainly that Sonnet 5.5 and Opus 5.5 "remain better choices for complex agentic coding tasks like those measured by Terminal-Bench 4.0" (Haiku 39.2% at max against Sonnet 70.6%, as reported by a blog from the launch table [B]). Orchestrator test: Haiku subagents on coding cut cost 32% and pass rate about 4 points, "about what a mix of low and medium without subagents would give".
  - [V] Haiku guide: stops early in long coding-agent prompts at low (low to medium roughly halves it and doubles output tokens); reports done without running a check at low and medium; skips tool calls with thinking off; weaker on strict instruction following unless at high.
  - [V] Prompts over 100,000 tokens are billed at 5 times the price on Haiku 5.5, so its cost advantage ends on a task that reads many files.
  - [V] AA-Omniscience knowledge accuracy 36% (vs 44 to 55% for others, as reported in [B]): it knows less, so a task that needs a fact it must recall is a risk.
- "Mechanical, with a proof that checks it" is a sound line. It is the line Anthropic uses (checkable outputs), and every failure mode above is a missed check or an early stop, which a proof run by the command (not the agent's claim) catches. Two refinements the evidence supports: the proof must be run by the command, because agents of every size reported done on a failing change; and "mechanical" should also mean few files and small context.

### 3. Criteria used by published schemes

- Anthropic's choosing and cost pages: capability needed, speed, cost; compare on cost per completed task, and on the hardest tenth, not the median; try Haiku first for high-volume work whose output can be checked; run low and re-run failures when a verifier exists; add a second model only after an effort sweep and only for two shapes: routine work with a long cost tail, or work larger than one context window; "advisor" only when the executor consults it (consult rate), and recheck at each release.
- The routing survey (arXiv 2603.04445, TMLR 2026; abstract and taxonomy only, the 166,000-character body was not read in full) groups routers by what they key on: query difficulty, human preference, clustering, uncertainty, learned policy, cascading (retry upward on a failure signal), plus when the decision is made and what information it uses.
- Entry 18 [R]: outside practice keys handling on how permanent and far-reaching a mistake is, how uncertain the work is, and how many dependent parts it touches, in two or three tiers.
- Against ours: openness is the uncertainty/difficulty criterion and reach is the dependent-parts criterion, so the planner pick has support from the process-routing literature, but none of the model-routing sources keys on exactly those two. What they use that we do not:
  1. Checkability (is there a verifier, a proof): the strongest single lever in Anthropic's guidance. We use it only in the executor rule.
  2. Context length (work larger than one window; Haiku's 100k-token price step).
  3. Cost of a miss: our ratings carry risk, but the pick ignores it. A high-risk change that is low in openness and reach gets a normal planner, a strong-planner plan review and a delivery check on the normal planner.
- The Anthropic effort guidance also varies by model: Fable 5.2 starts at high, Opus 5.5 and Haiku 5.5 at medium, Sonnet 5.5 at medium for well-specified agentic coding and high for harder or longer. Our six cells sit at or below each model's starting effort except Haiku and Sonnet at medium; the vendor says to step down only where evals show quality holds, and ours are evidenced by one replay.

### 4. Review: stronger than the author, or a fresh session enough?

- [S] arXiv 2610.01471 (Song, October 2026; its v2 title is "When Does a Second Model Help? Cross-Model Review in LLM Verification", not the title in the packet; 30 artifacts, 150 planted errors, 900 sessions, one generator, three reviewer models from two developers, older models: GPT-5.4, Gemini 2.5 Pro and Flash): a top-tier cross-model reviewer was not significantly different in F1 from a fresh session of the generator's own model (32.1 to 32.3 against 28.6); a lightweight cross-model reviewer scored no better (24.0 to 27.0, at or below same-session self-review at 27.1). The two find partly different errors (41% overlap), and one fresh plus one cross-model review matched more planted errors than two fresh ones (56.7% against 42.7%). The author says model difference and reviewer capability are not separated. The gap between a fresh session and the same session was 1.5 points. So: capability of the reviewer matters (8.3 points between best and worst cross-model reviewer); model identity is not shown to matter; a fresh session adds a small amount alone.
- [S] arXiv 2610.01023 (Groundability, Not Scale Alone): a weaker reviewer can audit a stronger agent's patch when given decisive execution evidence (official tests); reviewer size was not a consistent predictor. Where such evidence is missing (generated checks), over-rejection was about two thirds.
- [S] arXiv 2611.33639 above: within one family, review quality followed effort more than model size (Haiku at high ≈ Opus at medium on agreement, unresolved, at 8% of the cost).
- [R] Entry 18: on one plan, a stronger model at low reviewed better than a mid model at medium.
- Reading: for plans, a stronger reviewer is supported by one replay and by the capability result; a fresh session of equal strength is plausible and cheap but the one study's top-tier reviewer was a different, stronger family. For code, a fresh equal-strength session at medium or above, with the proof results in front of it, is supported; being stronger than the author is not required, effort is. Evidence for plans is thin.
- [S] arXiv 2603.03406 (Review Beats Planning) was read as an abstract only: a reasoning model reviewing a code specialist's output beat reasoning-model-plans-then-code on HumanEval+. Not applied.

### 5. Proof from a project's own records

- What would show the rules right or wrong, from what is kept (model, cost, findings, corrections per session):
  1. Escape rate by reviewer profile: defects found by a later stage (delivery review, the owner, a merged-then-fixed change) that an earlier review on that profile should have caught, counted per plan, split by rating cell.
  2. First-pass rate by executor profile: tasks whose command-run proof passed on the first run, and delivery findings per task, by profile and by whether the task was marked mechanical.
  3. Intake errors: how often a rating is changed after the first look, by the profile that did the first look.
  4. Cost per accepted change by profile and rating cell (Anthropic's measure: cost per completed task, tail included).
  5. The count of two-round stops (findings or blocked routes) by planner profile.
- How much data (my arithmetic, standard two-proportion sample size, 80% power, 5% two-sided, unpaired): to see the difference found in the effort study (a miss rate of .45 against .67) about 80 true defects in each arm; to see 85% against 90% first-pass about 690 tasks per arm; to see 80% against 95% about 75 per arm. Our record has 13 pieces of work in entry 18, so only large differences can be seen from routine records. Also, the profile is chosen by the rating, so comparing profiles across ratings compares easy against hard work: only a comparison inside one rating cell, or a paired replay, is clean.
- A paired replay (same plan or same delivery reviewed on two profiles, as entry 18 did) is the cheap design: entry 18's replays cost $1.41 to $3.40 each, so ten plans on two profiles is about $30 to $70 (my estimate from those figures). Anthropic's own four-step method is the same idea: outcome checks, cost beside score, a sweep across effort, shadow run.
- Also unproved: whether the kit's `thinking` level reaches the model as Anthropic's `effort`. EyesInAI notes that for Claude Code the reply does not report the effort used; thinking-token counts rising with the setting are only a sign.

### The defaults and the pick, against the evidence

Supported:
- Executor Sonnet 5.5 at medium [V]: Anthropic's start for well-specified agentic coding; it states to move to high for harder or longer tasks. Medium cost 59% of high at about 7 points lower on SWE-bench Pro (2 runs) and 62.7 against 77.8 on the internal coding benchmark (1 run), so a hard task that fails its proof is the case for a one-step raise, not a changed default.
- Cheap executor Haiku 5.5 at medium, for mechanical work with a command-run proof [V][B].
- Normal planner Opus 5.5 at low, only for low-openness, low-reach plans: well-specified work loses about 5 points at low [V]; open work loses 13 to 34. The pick already keeps open work off it. Evidence is indirect (no plan-writing measure).
- Plan reviewer for a normal planner = strong planner (Opus at medium): the low-to-medium step is where Opus review quality is gained [S][R].
- Normal architect Fable 5.2 at low for the biggest-but-still-simple intake and planning work [V]: 94.6% of SWE-bench Pro for $0.39 per solved task; 4.3 points under high on defect search at 37% lower cost.
- Tasks on the executor, with the plan's line for another profile with a reason (cheap executor for mechanical work, normal planner for judgment) [V] (Anthropic: route by checkability; use a stronger model for work that fails a proof).
- No profile at high or above [V]: gains above medium are small and uneven, and escalating on a failure is cheaper than a default.
- A fresh session for the review [S]: not contradicted; the evidence for a fresh session over the same session is small.

Contradicted (with the change it suggests):
- Delivery check on the planner's profile, when the planner is the normal planner (Opus at low): Opus at low accepted .67 of wrong patches against .45 at high and was beaten by Haiku at high [S]. Change: a fresh delivery check is never on a profile at low effort; for a normal planner it takes the strong planner profile (Opus at medium), as `model-roles.yaml` already does today (delivery-reviewer: Opus medium, owner 2026-12-06). For other planners the planner's profile stands (Opus medium, Fable low or medium) as the effort floor is then medium or the model is the stronger one.
- Plan review of a high-risk change that is low in openness and reach: the pick gives it a normal planner and a strong-planner review, and the check on the same normal planner; nothing in the pick sees risk. Not contradicted by a measure, but the cost-of-miss criterion that every process source uses is absent from it. Suggested: when risk is high, move the reviewer one profile up. Weak evidence; only [R] and the process sources in entry 18.

Undecided:
- Intake rating at normal architect low: no measure.
- Strong architect Fable 5.2 at medium against normal architect at low: on DeepResearch Bench II medium was not measurably above low (55.0 against 54.5, 3 runs) while high was 3.3 above for 3.2 times the cost; the step that pays is medium to high, if any. The two architect cells may differ little on research-like work. One benchmark. Test with a paired replay before changing.
- Reviewer for the strong architect (top of the ladder): no profile is one above. The evidence says a fresh session of equal strength is not clearly worse than a different top-tier one [S], so a fresh strong architect is plausible; the rule needs a stated choice.
- Planning (as against review) at low or medium: only one replay [R].
- Effort at Sonnet medium for long tasks: Anthropic says high for longer or harder tasks; the plan's task line can carry a raise, but the default for tasks over many files is untested.

## Repository surfaces

- `govkit/config/model-roles.yaml` · today's roles: planner Opus 5.5 low, first-line Opus medium; plan-reviewer Fable 5.2 medium; delivery-reviewer Opus 5.5 medium (owner, 2026-12-06); worker Sonnet 5.5 medium (first-line Opus low); live-check on another provider. Shows the delivery reviewer already above low; the new rule would lower it for normal-planner work · `exists`
- `govkit/docs/ratings-policy.md` · the three ratings; fresh plan review where six or more parts or outside effects; fresh delivery review where parts depend on each other or harm cannot be undone (high risk); "Not decided here: which model each role runs on" names `profiles-follow-the-ratings` · `exists`
- research entries on the records branch (`git show records:research.md`; the local branch and origin/records both end at entry 20): entry 18 (the outside-practice note and the two replays: the evidence for a stronger model at low reviewing better and not planning better) · `exists`. Entry 21 is not on the records branch or in `.govkit` here; I read its draft `.govkit/drafts/plan-profiles/research.note.md` instead (the note whose extracts of the Anthropic guide and the fresh-session study this report replaces) · `exists but not used` as an evidence source beyond what it cites
- `.govkit/drafts/plan-profiles/plan.md` · the plan under review: six profiles, the pick (planner by openness and reach; reviewer one above; delivery check on the planner's profile; tasks on the executor with an optional profile line) · `exists`
- `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`: not re-read; entry 21's draft and the plan describe them (one function decides a role's model from five levels, never sees ratings) · `exists`
- A way to run the pick by risk, or a floor of medium effort for reviewer roles: `missing`.
- Project records of model, cost, findings and corrections per session as the proof source: `exists` in the plans' ledgers and session logs; no command aggregates them by profile · `missing` as a measure.

## External sources

Read in full or in the part named; dates as shown on the source.
- Anthropic, "Optimizing for cost and intelligence", https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence (read 2026-12-07; figures from Anthropic's internal benchmarks, SWE-bench Pro subset, DeepResearch Bench II, DRACO, an internal defect-search set; sections Compare models, Tune effort, Re-run failures, Combine models, Measure on your own workload) · shows the effort and model figures above · vendor's own figures.
- Anthropic, "Effort", https://platform.claude.com/docs/en/build-with-claude/effort (read in part, through Best practices) · per-model start effort and what low and high are for · vendor.
- Anthropic, "Choosing the right model", https://platform.claude.com/docs/en/about-claude/models/choosing-a-model · matrix and "tuning effort is often a better lever than switching models" · vendor.
- Anthropic, Claude Haiku 5.5 overview (released 2026-10-07) https://platform.claude.com/docs/en/models/haiku-5-5/overview and "Prompting Claude Haiku 5.5" https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-haiku-5-5 · failure modes of low effort and long agent prompts; the 100k-token price step · vendor.
- Anthropic, "Prompting Claude Opus 5.5" (read through its Calibrate effort section) and the Fable 5.2 page (matches only) · vendor.
- arXiv 2611.33639, "How Much Effort Does an AI Code Reviewer Need? Evidence from Claude 5.5 Models on Plausible-but-Wrong Patches" (preregistered for Opus; abstract, results sections, discussion read; 810 reviews, $50.69) · [S].
- arXiv 2610.01471 v2 (6 October 2026), Song, "When Does a Second Model Help? Cross-Model Review in LLM Verification" (abstract, results, guidelines, limitations read) · [S]. The packet's title "Fresh Eyes Beat a Second Family" did not appear at this address; I could not confirm the two are the same paper. The earlier fresh-session paper it builds on, arXiv 2603.12123, was not read.
- arXiv 2610.01023, "Groundability, Not Scale Alone" (abstract only) · [S].
- arXiv 2603.04445 v3 (30 August 2026), routing and cascading survey (abstract; body fetched but not read in full) · survey.
- arXiv 2603.03406, "Review Beats Planning" (abstract in a search result only).
- EyesInAI tier-by-effort bake-off (data as of 2026-10-15; 24 tasks, one run per task and setting, effort not verified by the harness) https://eyesinai.com/claude-effort-bakeoff · [B].
- VulcanBench, Haiku 5.5 against Sonnet 5.5 and others (2026-10-12; numbers from each vendor's own published reports, not re-run) https://vulcanbench.com/benchmarks/swe-v4-haiku55-vs-frontier.html · [B].
- ai.satyajit.si, "Claude Haiku 5.5: what '75% less to run' is made of" (a blog re-reading the launch table and system card) · [B]; used only for the Terminal-Bench 4.0 and ProgramBench numbers, which I did not check against Anthropic's announcement.
- Not opened: Anthropic's orchestrator and advisor cookbook notebooks (the cost page's own summary of the advisor and orchestrator measurements was read instead); Anthropic "Building effective agents" and "measuring agent autonomy" (already in entry 18).

## What this changes

- No change to the six profiles' defaults is demanded by the evidence.
- One cell of the pick should change: the fresh delivery check should not run on a low-effort profile. For work whose planner is the normal planner, it takes the strong planner profile (Opus at medium). This is the only place the evidence calls the owner's shape unsafe, and the existing roles file already does it.
- The "mechanical, with a proof" line should say the proof is run by the command and the task is small (few files). Haiku's reports of done cannot stand in for the proof.
- Worth a decision, not a finding: whether risk (cost of a miss) moves the reviewer up a rung, and what reviews the top rung. Both are gaps the evidence points to and none contradicts.
- The proof of the rules is a within-cell comparison or a paired replay, not routine records, given our volume; the owner should know that routine records will not settle small differences.

## Not checked

- Whether the claude-bridge provider passes the kit's `thinking` level as Anthropic's `effort`, and whether it takes effect inside a running session.
- Any measure of plan writing or plan review at low against medium beyond entry 18's single replays; all the outside review evidence is on code patches or planted errors in documents.
- The body of the routing survey, the earlier fresh-session paper (2603.12123), the Anthropic cookbook notebooks, and any non-Anthropic routing scheme's decision criteria beyond the survey's abstract; the two further sources were not expected to change a default or a cell.
- Fable 5.2 against Opus 5.5 for review of plans; no study found.
- The figures from blogs were not cross-checked with the vendors' announcements.
- Cost figures: Anthropic's per-task costs are on its own harness and caching; ours differ.

## Supersedes

none. It adds to entry 18 (which it does not overturn: its two replays are cited as one-run evidence) and replaces entry 21's extract-only reading of the Anthropic guide and the fresh-session study. One correction to carry forward: the fresh-session study is arXiv 2610.01471, v2 titled "When Does a Second Model Help?"; its finding is that a top-tier cross-model reviewer is not significantly different from a fresh same-model session, not that the fresh session beats a second family.

---

entry: 24
kind: note
record: research
action: planning
route: plan written
date: 2026-12-07
session: 01a251a3-e522-769a-8c3d-d91576811339
authority: none needed
base: fb10024f2
summary: Every hand-over takes its model from one function that knows roles but not ratings; a session's own model and effort can be read from the launcher; outside practice decides the model before the work from what the work is like, pairs a strong planner with cheaper executors, and finds a fresh session matters more for a review than a different model, with the checker's strength mattering for plans.
concerns: profiles-follow-the-ratings

## Question
Where is each role's model decided today, what would have to know the ratings for a profile to be picked, and can the kit tell which model the session at work is on? It serves the decision how the six profiles are held and picked. A short look outside: is it established practice to choose the model before the work from what the work is like, and to review on a stronger model?

## What was read
`govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/plan.mjs` (`follows`, `parseTask`), `govkit/config/model-roles.yaml`, `govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/rules/ratings.md`, research entry 18, the host's model file, this session's environment and its Paseo record. Outside: Anthropic's guide "Optimizing for cost and intelligence" and the preregistered study "Fresh Eyes Beat a Second Family" (both read through an extract), and the search summaries of a 2026 survey of model routing and cascading and of Anthropic's orchestrator cookbook (summaries only).

## Answer
In the repository (read in the code, sure): `resolveModels` is the one place a role's model is decided, from five levels (kit, host, project, change, hand-over), and `govkit hand` is its only caller that starts a session; it is given the plan's name but never the ratings or the task. A task's labelled lines are a fixed list (Realizes, Read, Proof, Where). The project settings refuse unknown keys. No command starts a planning session. This host's file names a model for all four working roles, so on this host a role choice would win over every pick. A Paseo session's record gives its model and effort (`paseo inspect <agent> --json`: Model, Thinking), and pi sets `PI_PROVIDER`, `PI_MODEL` and `PI_REASONING_LEVEL`; whether either follows a change of model inside a running session was not tried. Outside (a short look, not a comparison): choosing the model once, before the work, from the work's characteristics is the established form called routing, as against retrying on a stronger model after a failure, which needs a trustworthy failure signal; a strong model that plans with cheaper ones that execute is a documented pattern, which Anthropic found ahead only for routine work with a long cost tail and work larger than one context, and it advises tuning effort before adding a second model; for reviews, the study found a fresh session of the same model caught as much as a different model family, and that for checking plans the checker's capability mattered more. Entry 18 found on our own record that a stronger model at low effort reviewed a plan better than a mid model at medium effort but did not plan better. Together these support a reviewer one step above the planner in a fresh session, and do not argue against any rule the owner fixed.

---

entry: 25
kind: question
record: research
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ee6aa1001
summary: Which repository surfaces must change so that listed actions are named in every plan ask, an unapproved one stops the work, actions taken are recorded and checked, and approved work can be held and released?
concerns: risky-actions-need-a-yes
status: open

## Question
Which repository surfaces relate to the item `risky-actions-need-a-yes`, and for each, what must change and what depends on it? Specifically: (1) where the plan ask and the simple ask are composed, checked and fingerprinted (`planShown`, `simpleShown`, `askShown`, the check of `plan written` and `open`), and how an actions block and a closing choice (approve and begin / approve and hold / revise / withdraw) would enter them; (2) where in the plan the actions would be written so the command can compose the block (a Meaning section or a line in Parts affected), and what checks the plan's sections; (3) every place that sends approved work on to be built (plan review `passed` → execute, simple `plan written` → execute, `hand --unit tasks`, launch) where a hold must stop it, and where the owner's go-ahead could be recorded and shown in `govkit status`/`next`; (4) where the kit's list and a project's additions would live (a rule text, `govkit.yaml` and its reader, which refuses unknown keys) and what reads them; (5) where a worker is told what it may do and returns (the worker card, the task packet in `hand.mjs`) and where the evidence entry and the delivery review could record and compare actions taken; (6) the simple path's end report; (7) the tests that pin each of these. The answer decides the plan's parts affected, the way chosen (where the actions live, how hold is stored), and its reach. Do not propose touching `govkit/bin/lib/models.mjs` or `launch.mjs` beyond reading them: another plan changes them.

## Where to look
The repository at the current main: `govkit/bin/lib/` (plan.mjs, action.mjs, record-cmd.mjs, hand.mjs, config.mjs, complete.mjs, deliver.mjs, integrate.mjs, inputs.mjs, target.mjs), `govkit/cards/`, `govkit/records/`, `govkit/rules/`, `govkit/standards/`, `govkit.yaml`, `tests/govkit/`, `capabilities/`, `govkit/trace.md`, `govkit/needs.md`, `plans/levels/` (how the last change of the ask was built), and research entries 20 and 21. The outside comparison is already in entry 21; no new outside reading unless a surface shows a choice entry 21 does not cover.

## Budget and stop
About an hour of reading. Stop when every surface above is listed with file, function or step, what changes there and the tests that pin it, and when for (2) and (3) the two or three workable ways are named with what each costs in code and tests. Cover every part the recommendation touches even if short.

## Handed to
A research worker: the surface list is wide (about a dozen commands, cards and tests) and reading it here would crowd the planning session's context.

---

entry: 26
kind: report
record: research
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: none needed
base: ee6aa1001
summary: Five surfaces change: the ask text and its fingerprint (plan.mjs shown functions, action.mjs printOf/putToOwner), the plan's Meaning (one new labelled section, checked by checkPlan), every hand-on to execute (action.mjs guards, hand.mjs tasks unit), a hold recorded as a commit trailer like Govkit-Level and read by next/status, and a fixed list in a rule plus a new govkit.yaml key; nothing today names or holds risky actions.
concerns: risky-actions-need-a-yes
answers: 1
outcome: answered

## Answer

Marks: observed = read in code or records at base ee6aa1001; inferred = my reading of how a change would fit. Line numbers are from the files as read; those marked "about" were read in a range and not pinned. Nothing was run or changed.

### 1. Where the asks are composed, checked and fingerprinted

Observed.
- `govkit/bin/lib/plan.mjs` holds `planShown`, `askShown` and `simpleShown`. They compose what the owner is shown: the Meaning sections, the ratings, then a closing `### If you say yes` block. Tests pin that ending literally (`tests/govkit/plan.test.mjs` about 786, 793, 940-942, 945+; `check-route.test.mjs` 37, 52-53, 77, 294, 341; `open.test.mjs` 219, 478).
- `govkit/bin/lib/action.mjs`: `putToOwner` (about 906-918) composes the owner text through `simpleShown` or `askShown` and writes `owner-text.md` through `askFile`. `printOf` (line 43) fingerprints an approval draft with `shown()`, so the approval entry's "Shown to the owner" must equal what the command composes. `CHECKED_ROUTES` (line 35) is: intent approved, intent approved and planning, plan written, accepted. Those routes run the check; `open` is where an owner yes at the intent stage is carried (line 767: it stands for the first `plan written` while the Meaning is unchanged).
- The closing text today is a yes block with one recommended next step ("Say yes to ..."); there is no choice list.

Inferred change.
- An actions block (each listed action named, or "none") and a four-way closing choice (approve and begin, recommended; approve and hold; revise; withdraw) are added inside `planShown`, `askShown` and `simpleShown`, composed by the command from the plan's actions line. Because `printOf` fingerprints what `shown()` returns, the block and the choice enter the fingerprint with no new mechanism, and a draft that omits or alters them fails the existing "what is recorded is what was shown" check (owner-approvals R6).
- The literal-ending assertions in the tests above all change; this is the largest test cost.
- Rule 5 of the always text says an ask ends "Say yes to <recommended>"; the four-way choice must be reconciled with it (the owner text for the item already says the recommended choice is approve and begin).
- A listed action found in the work but not named in the plan stops the work and asks about that one alone: this is a new refusal, outside the plan ask; it fits the existing `refuse(...)` pattern (`govkit/bin/lib/refusal.mjs`) with route-blocked as its way out.

### 2. Where the actions are written in the plan

Observed.
- `govkit/bin/lib/plan.mjs` line 9, `MEANING_LABELS`: Review, Executive summary, Simpler alternatives considered, Decisions, Risks and assumptions, How each scenario is shown, Not included, Research relied on. `parsePlan` reads them, `checkPlan` checks that each due section is present and not a placeholder, `meaningOf`/`approvedOf` define what the approval covers (Items line down through Research relied on).
- `govkit/records/plan.md`: simple plans hold ratings, Parts affected and tasks, and write tasks before the ask. Beyond-simple plans write tasks after the approval, so tasks cannot carry the actions for the first ask.
- `Parts affected` is a ratings-era section (the levels change) that the simple path shows.

Inferred change.
- Best fit: a new labelled Meaning section (for example "Risky actions") present on every path including simple, with "none" allowed. Reasons: it is inside the span the owner approves, so a later edit counts as a change of meaning and needs a new yes (authority R2); `checkPlan` already checks labelled sections; the command can read lines from it to compose the block. A line in Parts affected would also reach the simple path but sits outside Meaning, so a change to it would not trigger re-approval.
- Needs: add the label to `MEANING_LABELS`, the template `govkit/records/plan.md`, the `parsePlan` result, `checkPlan` (due on all paths, "none" valid), the `follows()`/`isDue` gating (no `When: beyond`), and the plan fixtures in `tests/govkit/plan.test.mjs`, `open.test.mjs`, `check-route.test.mjs`, `hand-packets.test.mjs` line 60 (it asserts which Meaning sections reach the packets).
- Execution-time check (an action listed but not named): the delivery review's `nothing-unplanned` and `stays-within-plan` steps (`govkit/cards/delivery-review.md` 3-4) are the natural judgment homes, and the evidence entry (`govkit/records/plan-ledger.md`, "Done", "Differs from the task") is where actions taken are recorded. A new evidence section "Actions taken" would make them checkable by the command (compare against the plan's list); otherwise they are prose only.

### 3. Every place approved work is sent on to be built

Observed. Approved work reaches building by these routes, all decided in `action.mjs` from the last route trailers (`nextOf`, line 205; consumed at 238, 352, 671; `hand.mjs` 262 and 487):
- plan-review `passed` -> execute (`govkit/cards/plan-review.md` Routes).
- simple path: `plan written` -> execute directly (no plan review).
- `hand --unit tasks` (`govkit/bin/lib/hand.mjs` `handRun`, about 250+, which reads the next action at 262, refuses on running workers, and requires a started action); the execute card's step `hand-tasks` calls it.
- launch (the launcher `hand.mjs` uses to start workers; not read in full).
- There are about 14 guards fixing approve -> tasks -> review order in `action.mjs`, `complete.mjs`, `deliver.mjs` (entry 20 of the research record), and the rating-lowered guard (about 560-575) which already reads `Govkit-Level` commit trailers.
- Where the go-ahead could be recorded: `govkit level` (`govkit/bin/lib/level.mjs`) already writes an owner-worded commit with a trailer `Govkit-Level: ... set by the owner: ...`. Owner-worded records are also the approval entry (authority line) and the `owner-answer` entry (`action.mjs` 659, 883).
- Where it could be shown: `nextOf`'s text (printed by `govkit next <name>`, test at `action-intent.test.mjs` 24-30) and `status` in `hand.mjs` (about 487: per open plan it prints `next:`; tests `hand-packets.test.mjs` 328-336, `open.test.mjs` 411).
- `inputs.mjs` `endedOn` (line 139) is the existing pattern for "a route that goes to no action ends the plan": a hold is similar in kind (a state read from the last trailer) but must not end the plan.

Inferred change.
- A hold needs one place to say "waiting for the owner's go-ahead". Cleanest: a commit trailer on the change branch (for example `Govkit-Hold: held · <owner's words>` and `Govkit-Hold: released · <owner's words>`), written by a new small command (model: `level.mjs`), and read by one function that `nextOf` consults. When the last hold trailer is "held", `nextOf` returns "waiting for the owner's go-ahead" in place of `execute`. That one change stops plan-review `passed` -> execute and simple `plan written` -> execute at the start of `execute`, and stops `hand --unit tasks` because `handRun` already asks `nextOf` (262). It does not need to touch each of the 14 guards, provided they all go through `nextOf`; I did not check each one, so that is inferred. `govkit start execute` itself (line 352) also calls `nextOf` and is covered if the same function is used.
- Approve-and-hold means the plan is still written, reviewed and fixed (planning, plan-review run); only execute and the tasks hand-off wait. So the hold stops at the execute boundary, not earlier. The go-ahead "release" is the owner's words, not a yes read from the repository state (always rule 1).
- Launch: not read; whatever launches a worker for tasks must be confirmed to go through `handRun`'s check. If it can be started separately, it needs the same guard.
- `status`/`next` display: add the hold to the line each prints for an open plan, and to the `status` list so the owner sees held plans.
- Where the go-ahead is recorded for audit: the owner's words go in an `owner-answer` entry (existing kind, `action.mjs` 659) or a new ledger kind; the existing kind says "words on a route that needs no owner" and fits only loosely. Needs a decision.

### 4. Where the list and a project's additions live

Observed.
- Rules: `govkit/rules/*.md` have `Applies: always | pasted`; `always.md` is rendered into the project's agent text (`render.mjs --static`) at install; `pasted` rules are loaded by cards that cite them (`framework.mjs` `uncitedRules` at line 81 and the citation check at 301 require a pasted rule to be cited by a step). `govkit/docs/placement.md` row 6/7: two or more actions -> a rule; must hold before any action -> `always.md`; a value a project chooses -> a setting.
- Settings: `govkit/bin/lib/config.mjs` `parseConfig` accepts only `TOP = ['publication','check','review','actions','models']`; `actions.<action>` takes only `rules` and `read` (`ACTION_KEYS`); an unknown key is refused with `ConfigError` (test `action-intent.test.mjs` 365). `readConfig(repo, ref)` reads from git at a ref, not the working tree. Project text reaches packets via `inputs.mjs` `rulesBlock` (line 292, called at 424 and 458) as "## Project rules for this action".
- The install manifest (`govkit/install-manifest.txt`) lists the kit's files; rules and code ship with the release.

Inferred change.
- The fixed list: one rule text (say `govkit/rules/risky-actions.md`, `Applies: pasted`, cited by planning, plan-review, execute and delivery-review steps; or the list in code so the command can name them in the ask). The command composes the ask block and a refusal from the list, so the list must be machine-readable: either a constant in the command with the rule text as prose, or the rule parsed. Placement row 1 ("a built command does this -> the command") favours the list in code with the rule giving the judgment (what counts as "outside the branch", "live data").
- Project additions: a new top-level key in `govkit.yaml` (for example `risky-actions: [<text>, ...]`) means editing `TOP`, `parseConfig`, the default object `out`, the header comment, and the test fixtures; "never remove" is met because the key only adds to the fixed list. Alternative with no parser change: reuse `actions.<action>.rules` (project rules text per action); it reaches packets as prose but the command cannot read it to compose the ask block, so it is weaker.
- Readers that must consume the combined list: the ask composers (item 1), `checkPlan` (an action in the work not in the plan), the delivery-review packet inputs (`inputs.mjs`), and execute/worker packets (so a worker knows what to stop at).

### Confidence and limits
- High for items 1, 2 and 4 on the code paths named; medium for item 3 (the claim that `nextOf` is the single choke point rests on the call sites I read, not on all the guards).
- No source outside the repository was needed.

## Repository surfaces

- `govkit/bin/lib/plan.mjs`: `MEANING_LABELS` (line 9), `parsePlan`, `checkPlan`, `meaningOf`/`approvedOf`, `planShown`, `askShown`, `simpleShown`, ratings and `follows()`; where the ask and the Meaning sections are composed and checked. exists
- `govkit/records/plan.md`: plan template with Meaning, Parts affected and tasks; the place a new section would be added. exists
- `govkit/bin/lib/action.mjs`: `CHECKED_ROUTES` (35), `printOf` (43), `YES_RECORDED` (70), `nextOf` (205), `putToOwner`/`askFile` (about 906-918), owner-answer (659, 883), the yes at open (767). exists
- `govkit/bin/lib/complete.mjs`: `accepted`, `simpleReport` (134), `yesOf`; the merge refuses without the recorded yes; where a report of actions taken could appear. exists
- `govkit/bin/lib/hand.mjs`: `handRun` (about 250+, next at 262), `status` (487); the tasks hand-off and the display of the next action. exists
- `govkit/bin/lib/level.mjs`: owner-worded commit with a `Govkit-Level` trailer; the model for recording a hold or go-ahead. exists
- `govkit/bin/lib/inputs.mjs`: `endedOn` (139), `openPlans` (148), `rulesBlock` (292), packet inputs; reads trailers and project rules. exists
- `govkit/bin/lib/config.mjs`: `parseConfig`, `TOP`, `ACTION_KEYS`, `readConfig`; refuses unknown keys. exists
- `govkit/bin/lib/framework.mjs`: rule citation and `Applies` checks (81, 301, 401-407); a new pasted rule must be cited. exists
- `govkit/cards/plan-review.md`, `execute.md`, `delivery-review.md`, `planning.md`: routes `passed` -> execute, step `hand-tasks`, steps `nothing-unplanned`/`stays-within-plan`. exists
- `govkit/records/plan-ledger.md`: approval, evidence ("Done", "Differs from the task"), owner-answer entry kinds; where actions named and taken are recorded. exists
- `govkit/rules/always.md`, `ratings.md` (the risk floors: "cannot be undone ... other people, other projects, live data, money or anything published, is high"), `govkit/docs/placement.md`: where a fixed list and its judgment text would go. exists
- A named list of risky actions, an actions section of the plan, an actions block in the ask, a hold or go-ahead record, a `risk` or actions key in `govkit.yaml`: none found (searched `govkit/bin`, `govkit/cards`, `govkit/rules`, `govkit/records`, `capabilities/` for hold, Windows and action lists; the only matches are the ratings floor above and unrelated "holds" wording). missing
- Tests that pin the ask text: `tests/govkit/plan.test.mjs`, `check-route.test.mjs`, `open.test.mjs`, `action-intent.test.mjs`, `hand-packets.test.mjs`, `complete-merge.test.mjs`. exists
- `capabilities/owner-approvals.md` (R1, R6, R7, R8, R9) and `capabilities/authority.md` (R1, R2): the requirements the ask and approval changes must keep. exists
- `.govkit/drafts/plan-risky-effects-and-hold/owner-text.md`: the draft item text for this change. exists
- `records` branch `research.md` entries 20 and 21 (plan level readers and guards; old kit's effects and "plan only"): earlier answers this builds on. exists

## External sources

none needed: the repository answers the question. (Entry 21 holds the outside-tool comparison already.)

## What this changes

- The change is mostly one composing function (the ask) plus one gate function (`nextOf`) plus one new plan section and one setting key; it does not need to touch each guard if every guard goes through `nextOf`.
- The ask tests are the main cost: the literal ending of the ask is pinned in about six test files.
- A hold stops at the execute boundary; planning and plan review still run.
- The simple path needs the block too: its ask is composed by `simpleShown`, and its tasks are written before the ask, so the actions section must be written then.
- Open decisions for the owner or planner: whether the hold lives as a commit trailer or a ledger entry; whether the list is code or a parsed rule; whether the new section is Meaning (re-approval on change) or Parts affected.

## Not checked

- `govkit/bin/lib/launch.mjs` (whether a worker can be launched around `handRun`), `deliver.mjs` guards one by one, and `govkit/bin/lib/render.mjs`/`install` handling of a new rule file.
- The exact current text of `govkit/rules/always.md` and the rest of `ratings.md`.
- The `plan written`/`open` flow in `action.mjs` lines about 1000-1100 beyond the lines named.
- Line numbers marked "about" were read in a range, not pinned.
- Nothing was run.

## Supersedes

none

---

entry: 27
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 02dc75492
summary: Which repository surfaces start, name, place, wait for, take in and close sessions, and which would change so that orchestration rides on the routes and hand-overs with one engine and one adapter per host?
concerns: session-orchestration
status: open

## Question
Which repository surfaces relate to session orchestration: every place that starts a session, names it, makes or archives a workspace, waits for a worker, takes a result into the drafts, or closes anything; every card step, rule, document and requirement that tells an agent to hand over or wait (`--wait` included); and every test that pins them? For each, what it does today and how it relates.

Decisions it serves: which requirements the item adds or changes and in which capability; whether the launcher (`govkit/bin/lib/launch.mjs`, two forms in one file) is already a clean seam for "one engine, one adapter per host" or what must move; which routes can start the hand-over that necessarily follows (the plan review by a fresh reviewer, a fresh delivery review, the move of planning to a new session at the owner's yes to what is wanted); where the change's branch, worktree and workspace are made today (`govkit open`) and what breaks if they are made at the first hand-over or at the start of planning instead (the rule that nothing is committed on the change's branch before the owner's first yes, and that a no removes everything); and whether a second process (a watcher) that runs `govkit hand wait` can collide with the planning session writing the same drafts or the start record (`updateStart`, the draft files, `hand.json`).

Also say what the hand-on of planning (`handPlanningOn`, `govkit hand --unit planning`) already does and lacks for a move at the intent route, and how simple work hands its tasks today.

## Where to look
`govkit/bin/lib/hand.mjs`, `launch.mjs`, `action.mjs` (routes, `autoStart`, `open`, the withdrawn route's removals), `complete.mjs` (archiving at completion), `models.mjs`, `inputs.mjs`, `paths.mjs`, `govkit/bin/govkit.mjs`; `govkit/cards/`, `govkit/rules/`, `govkit/docs/hand-over.md`, `govkit/standards/live-check.md`; `capabilities/execution.md`, `planning.md`, `model-selection.md`, `authority.md`; `tests/govkit/` (launch, hand, usage, integrate tests); the commit cb5d4af64 (independent, role-first titles); the follow-ups merged into this work (`bin/govkit follow-up show` each id in `govkit/audit/follow-ups-sorted-20261207.md`, section D, first three lines) and the follow-up scratch-sessions-live-checks-scratch-tri-20261207. Nothing outside the repository.

## Budget and stop
About 40 minutes. Stop when every surface is listed with what it shows, and each decision above has the facts it needs. Do not design the change.

## Handed to
A worker: it is an inventory of many files, and the planning session keeps its context for the design.

---

entry: 28
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 02dc75492
summary: What does Paseo 0.20.1 really do, tried live: start in a named workspace, a message that waits behind a running turn, archive and revive, a hidden (background) workspace, project delete, and what survives a daemon restart?
concerns: session-orchestration
status: open

## Question
Tried live on this host's Paseo (0.20.1), not read from its help: which of these work, exactly as the kit would call them from a plain process (no model in the loop) and from inside an agent session?

1. `paseo run --background --workspace <id> --cwd <path>` starts a session in a named workspace; and whether a workspace can be made for a folder before any session exists in it.
2. A plain process waits for an agent to stop (`paseo wait`, or polling `paseo inspect`): what it sees when the agent finishes, errors, is interrupted, is archived, or stops to ask a permission or a question; whether "idle" is ever reported in the middle of a turn.
3. `paseo send <id> --behavior queue --no-wait` from a plain process to (a) an idle agent, (b) an agent in the middle of a turn, (c) an agent whose turn a person is typing into, (d) an archived agent, (e) an agent after `paseo restart` of the daemon: is the message delivered, when, in what order, does it start a turn by itself, and can the sender learn that it was delivered or read? Compare `steer` in case (b). Is a queued message lost if the recipient's turn is interrupted?
4. `paseo archive <id>` on an idle worker: is its log still readable, does `paseo send` revive it (research entry 6 says yes; confirm on 0.20.1), and does it leave the workspace list?
5. A hidden run: `paseo workspace create --background` and `paseo run` in it: is it absent from `paseo ls`, `paseo workspace ls` and `paseo project ls` (and from the desktop lists as far as the command line can tell), and how is it shown on request (`--background`, `-a`)?
6. `paseo project delete <id>` and `paseo workspace archive <id>` for a throwaway folder under /tmp: do they remove the project and its workspaces from the lists, also while an agent is still in it, and is anything left behind? Does starting an agent with `--cwd` in a new /tmp folder always make a new project?
7. Whether Paseo itself can notify a session when an agent it started stops (the MCP tool `create_agent` has `notifyOnFinish`): does the command line offer it, does it survive `paseo agent detach`, and how does the notice arrive?

Decisions it serves: whether the return of a worker can be made mechanical (a watcher process that takes the result with `govkit hand wait` and then sends the planner one line), which send behaviour it uses, how it knows the planner picked up, and what the fallback is when delivery cannot be known; whether finished workers are archived at once; whether scratch sessions are hidden, removed, or both; whether the change's workspace can exist before its first session.

## Where to look
The live Paseo on this host. Use only throwaway agents on the cheapest model the host offers, with one-line prompts, each labelled `govkit-research=session-orchestration`, in one throwaway folder under /tmp. Touch no existing agent, workspace or project. Archive every agent and delete every project and workspace you made before you finish, and list in the report what you made and that it is gone (`paseo ls -a --label …`, `paseo project ls`). Do not restart the daemon while other agents are running a turn unless `paseo restart --help` or the docs say running agents survive it; if it cannot be tried safely, say so and give what the docs say. Paseo's own documentation and source, where installed, for what cannot be tried.

## Budget and stop
About 45 minutes and at most 15 throwaway agents. Stop when each of the seven has an observed answer or a stated reason it could not be tried.

## Handed to
A worker: the trials are mechanical and their output would crowd the planning session.

---

entry: 29
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 02dc75492
summary: How do established agent orchestrators make a worker's return reach its coordinator without the coordinator polling or a model having to remember, and which failure cases do they test?
concerns: session-orchestration
status: open

## Question
In the old kit (`legacy/`), returns from workers came late or were missed. What was the mechanism there, and what do its records say went wrong? And outside this project: how do established tools make a background worker's result reach the session that asked for it, with no model having to remember anything (for example Claude Code's background tasks and subagents, Codex, LangGraph or Temporal-style durable completion signals, plain job queues with at-least-once delivery and acknowledgement)? Name two or three patterns, what each guarantees, and the failure cases each is tested against (worker crash, coordinator busy, coordinator gone, message lost, delivered twice).

Decision it serves: the design of the return (a watcher that takes the result and sends until the planner's next command acknowledges it, against the worker sending its own message, against Paseo's own notice), and the proof the plan must ask for before the owner accepts it. The owner asked that the return be mechanical, impossible to miss or break, and need no reasoning; the plan's reviewer will judge this design, its proof and its alternatives.

## Where to look
`legacy/framework.md`, `legacy/bin/` and the old kit's records and roadmaps for returns, waits and their failures (`govkit/audit/` holds the inventories); this repository's follow-ups about workers returning. Outside: a short look at primary documentation only, each source with its locator and date.

## Budget and stop
About 30 minutes. Stop at three patterns with their guarantees and failure cases, or when the old kit's fault is identified and two outside patterns are described.

## Handed to
A worker: reading the old kit and outside documentation is cheap work apart from the design.

---

entry: 30
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 02dc75492
summary: The launcher is already one seam (Paseo form and plain-command form with the same operations), but nothing in the kit waits, notifies or closes by itself; live Paseo 0.20.1 trials show queue sends are delivered after the turn but cannot be confirmed, archive is reversible by send, hidden workspaces work, project delete orphans agents, and Paseo has no command-line notify; the old kit's own tests lost a queued delivery.
concerns: session-orchestration
answers: 1, 2, 3
outcome: answered

## Answer

### Question 1 — repository surfaces (observed by reading HEAD 02dc75492)

Observed:
- **One launcher, one seam.** `govkit/bin/lib/launch.mjs` (265 lines) has two forms with the same operations: Paseo when `paseo` is on PATH, else a plain command line (`pi -p`, detached, output to a file). Operations: `resolveRole`, `hasModel`, `ensureWorkspace`, `startWorker`, `workerState`, `lastWords`, `usageOf`, `renameSession`, `archiveWorkspaces`, `archiveNotes`, `launcherFor`. Every outside call is `spawnSync` with an argument array and a 60 s limit. Callers use only `ctx.launcher`, so a host adapter is already "another form of this module" (`govkit/docs/hand-over.md` says so). What is missing for "one engine, one adapter per host": the operations the new item needs (`send`/notify a session, wait-for-idle, archive one session, hide/remove a workspace) do not exist; `workerState` is the only waiting primitive and it reports state, it does not wake anyone. `child: !!env.PASEO_AGENT_ID` and the `PASEO_AGENT_ID` uses in `action.mjs` (455, 645, 1204, `renameLine`) read Paseo's environment outside the launcher: they must move behind it.
- **Start.** `hand.mjs` calls `ensureWorkspace` and `startWorker` (about lines 345 and 389). Units: planning, research, tasks, plan-review, delivery-review. `handPlanningOn` (hand.mjs:370) starts a detached session titled `planning · <plan>` from a brief file (`--brief` required), resolves the model, labels it (`govkit-plan`, `govkit-unit`, `govkit-hand`), makes the plan's workspace only when the change is already `open`, writes `hand.json` with state `handed-on`, and says "Not waited for: the new session owns this change". It lacks: no check that the old planning session stops writing, no wake/notice to or from the new session, no route that calls it (the intent routes `intent approved` / `intent approved and planning` in `action.mjs` lines 36-37, 484, 718-733 do not start it), and no hand-back.
- **Wait and take-in.** `handWait` (hand.mjs:446) polls the worker until it ends, parses `result.md` (`resultProblem`), and takes it into the drafts through `receive` from `record-cmd.mjs` (line 498); it notes the hand id with `updateStart` (line 478). A review whose branch moved since handing is failed. Stale hands are marked failed at line 309. `--wait` is an option of `hand`; `govkit hand wait <id> [--timeout]` is the second form. Nothing calls it for the planner except the card text.
- **Name.** `renameLine`/`workspaceLine` in `action.mjs` (286, 295; called at 511 and 1331) rename the calling Paseo session `planning · <plan>` and print the workspace line. Titles are role-first since cb5d4af64.
- **Make.** `govkit open` (`action.mjs` ~1284-1346, `openRun`) makes the change's branch, worktree and the plan's one workspace; it prints that the calling session cannot be moved into the workspace. `govkit start` makes none (test "C workspaces: start makes none").
- **Close.** `complete.mjs` `removeChange` (~360-380, cleanup line 202) removes worktree, branch, drafts and, when `ctx.launcher` is set, calls `archiveWorkspaces` and `archiveNotes`; the same function runs on withdrawal. Finished worker sessions are never archived singly.
- **Cards and rules that say hand over or wait.** `govkit/cards/execute.md` step 2 (`delegate hand-tasks`: `govkit hand <name> --unit tasks --tasks … ` then `govkit hand wait`); `planning.md` line 64 (research: `--unit research --wait`); `plan-review.md` line 78 (first review by a worker handed the inputs); `action.mjs` `handedWork` (~306) prints `govkit hand <n> --unit plan-review --wait` when a fresh reviewer is needed, `--unit delivery-review --wait` when `needsFresh`, and `--unit tasks --tasks … --wait` when every task names a worker in Where. Preamble `blocked-route.md` and `findings-route.md` hold the default routes. Rules `rules/ratings.md` (who runs on what).
- **Routes.** planning: plan written → plan-review; corrected / delivery corrected → execute; intent approved → intent recorded (end); intent approved and planning → planning; withdrawn → end. plan-review: passed → execute, findings → planning. execute: delivered → delivery-review. delivery-review: passed → completion. completion: accepted → end, not accepted → planning. So the hand-overs that necessarily follow start from: `plan written` (plan review by a fresh reviewer), `delivered` (fresh delivery review when `needsFresh`), and `intent approved and planning` / owner's yes (move of planning to a new session). Today only the first two are printed as instructions to the agent; none is started by the route command.
- **Where branch, worktree and workspace are made.** Only at `govkit open` (after the owner's first yes). Before it the drafts live under `.govkit/drafts` and a hand-over uses the planner's own workspace (`handPlanningOn` passes `ws.id` only when `open`). If they were made at the first hand-over or the start of planning, the "nothing committed on the change's branch before the first yes, a no removes everything" rule would need the removal path (`removeChange`, withdrawn route) to cover a branch and worktree that exist earlier; the workspace alone is cheap to make early (live trial: a workspace can exist with no session, see Q2.1), the branch and worktree are not. Inferred, not tested.
- **Watcher collision (inferred from the code, not run).** `updateStart` writes `.start.json` under a `.start.lock` folder lock, stale after 10 s, so a second process calling `handWait` serialises with the planner on the start record. `hand.json` is rewritten with plain `writeJson` (no lock) by `handWait` and `hand`; the draft files are written by `receive`; the plan-review/delivery-review result drafts are written only by `handWait`. A watcher that runs `govkit hand wait` and the planner must not both call it for the same id; with a single watcher per hand the only shared writes are `.start.json` (locked) and the result draft (one writer). The earlier defect "two `draft` calls at once lose one" (audit/final-review-report.md, row 6) is the known precedent for unlocked draft writes.
- **How simple work hands tasks.** The simple path builds through a worker: `handedWork` offers `--unit tasks --tasks … --wait` when every task names a worker; otherwise the tasks are done in the planner session.
- **Capabilities.** `capabilities/execution.md` R1 (tasks go to a fresh worker unless small) and R6 (a worker returns its result and commits nothing; plan direct-20261205); `capabilities/authority.md` line 68 (session with no direction); `capabilities/distribution.md` lines 75, 129, 155, 161-163 (update refuses when Paseo shows an agent running in a change's worktree). No requirement says that a hand-over returns to the handing session, that the planner does not end its turn between hand-over and return, or that finished sessions are closed.
- **Tests that pin these surfaces** (matching-line counts): `tests/govkit/hand-packets.test.mjs` 126 (incl. "C workspaces: start makes none; open prints the workspace line", "C withdrawn archives…", "profile: planning is handed on… not waited for", the wait tests, "fix 1: a review whose branch moved…"), `launch.test.mjs` 82 (resolveRole, launcherFor, ensureWorkspace, archiveWorkspaces, hasModel, startWorker detach / other-folder stop / uncertain start, renameSession), `hand-rereview` 38, `install` 25, `usage` 23, `move-from-old-kit` 15, `sweep` 9, `hand-shared` 6, `deliver` 6, `action-intent` 6, `follow-up` 4, `hold` 3, `fixtures` 3, `action-corrections` 3, `models` 2, `convenience` 2, single hits in integrate, git-store, flow, complete-merge, complete-clones-and-checks, check-route.
- **Docs.** `govkit/docs/hand-over.md` (approved 2026-12-04; launcher, workspaces one per plan, models), `govkit/PLAN.md`, `front-half-proposal.md`, `action-command.md`, `ratings-policy.md`, `example-agent-run.md`, `install-and-update.md`, `govkit/standards/live-check.md`.
- **Follow-ups merged into this item.** `session-orchestration-one-strategy-sessi-20261207` (owner: agree to do it as a next item): one strategy session per project, one planner session per change in its own workspace with all its sessions, a planner that hands on without blocking and is woken by the worker's return, finished worker sessions closed. `a-reviewer-or-a-worker-always-returns-to-20261207` (owner: any reviewer and worker must return to the planner automatically; every stop must follow the requirements; merged, status done); others read: `a-change-and-all-its-sessions-sit-in-one-20261206`, `a-change-s-workspace-is-made-at-its-firs-20261207`, `scratch-sessions-live-checks-scratch-tri-20261207`, `once-work-starts-on-a-change-the-plannin-20261205` (details only partly read).
- No Paseo `send`, `wait` or `notifyOnFinish` call exists in `govkit/bin`, `docs`, `cards` or `rules`.

### Question 2 — live trials on Paseo 0.20.1 (observed unless marked)

Provider `pi`, model `claude-bridge/claude-haiku-5-5`, thinking low; about 14 throwaway agents, all labelled `govkit-research=session-orchestration`, in /tmp/gk-so-trial and /tmp/gk-so-trial2.

1. **Named workspace; workspace before a session.** `paseo workspace create --isolation local --path <dir> --title T` made a workspace and its project with no agent present. `paseo run --no-wait --workspace <id> --cwd <dir> …` ran in it. Returned in about 5 s with the agent id. `--background` on `run` is deprecated (use `--no-wait`). **Hazard:** a plain `env -u PASEO_AGENT_ID` is not enough; `PASEO_WORKSPACE_ID` (and `PASEO_AGENT_CWD`) in the environment make `run` without `--workspace` use the caller's workspace and ignore `--cwd` (my first such run landed in the osgk-minimal workspace; I archived it). Plain-process starts must unset all three or always pass `--workspace`.
2. **Plain-process wait.** `paseo wait <id> --timeout N --json` returned `idle` exactly when the turn ended (23:21:20 for a 15 s three-step turn); polling `paseo inspect` showed `running` for the whole turn with no mid-turn `idle`. Error (bad model) → status `error` with the message, wait rc 0 (the plain process must read the status, not the exit code). Interrupted (`paseo stop`) → `idle`, the wait returns at once (so interrupt looks like finish: result file missing is the only sign). Archived → `inspect` shows `Status: closed, Archived: true`; `wait` on it returned `idle` immediately. Permission/question stop: not tried (pi sessions in mode `default` showed no pending permission; `PendingPermissions` is a field of `inspect`).
3. **Queue send from a plain process.** (a) idle agent: starts a turn at once ("The agent is idle, so your message starts a turn now"). (b) mid-turn: reply "Queued, not delivered yet"; the message was read after the turn ended and ran as a second turn (two cases, 20 s and 8 s turns), in order; the sender gets no read receipt: `send --no-wait` returns only `queued`; the only proof is the agent's log (`paseo logs`) showing the `[User]` line. `paseo wait` started before the queue send returned at the end of the first turn, not the second (a waiter can miss the queued turn). `steer` (b): joined the running turn and the final reply included it ("first steered"). Default send (no `--behavior`) from a plain process behaved as `steer`-like delivery (status `sent`); from inside an agent session the default was `steer` ("Steering the running turn"). (c) a person typing: not tried (no UI). (d) archived agent: send revived it (`Archived false`, it replied "revived"). (e) after daemon restart: not tried (see below). A queued message survived an interrupt of the running turn: queued "queued-survived" was answered together with the later follow-up after `stop` — but it did not start a turn by itself; it waited until the next send.
4. **Archive.** `paseo archive <id>` on an idle agent: `Status closed`, absent from `paseo ls`, present in `ls -a`; `paseo logs` still readable; `send` revives it; the workspace stayed in the list.
5. **Hidden run.** `workspace create --background` then `run --workspace`: the agent is absent from `paseo ls` (0 results), shown by `ls --background` and `ls -a` (1); the workspace is absent from `workspace ls` and shown by `workspace ls --background` (flag `background: true`); the project (`gk-so-trial`) appears in `project ls` regardless. Desktop lists: not observable from the command line.
6. **Delete and archive.** `paseo workspace archive <ws>` with an agent running in it: archived the workspace and set its agent to `closed`; `removedDirectory: false`, the folder and its `.git` stayed. `paseo project delete <prj>` removed the project and its workspaces from the lists (`removedWorkspaceIds`), the folder stayed — but an agent still running in it survived as an **orphan**: `inspect`, `logs` and `send` still worked, and it ran a turn, yet it was in no `ls`/`ls -a` list. Archive each agent before deleting the project. Starting with `--cwd <new folder>` and no `--workspace` (plain process) made a project and a new workspace on the first run, and a **new workspace every run** in the same project (two runs, two workspaces).
7. **Notify.** The command line has no notify option: `run`, `send` and `wait` have no `notifyOnFinish` flag. The MCP tools `create_agent` and `send_agent_prompt` have it; for an agent-scoped caller it defaults to true and the daemon (`finish-subscriptions`, read in the installed server source) enqueues a message to the caller when the child finishes, errors or needs permission, as `steer` (queued until turn end where steering is unsupported); the subscription is stored durably (`json-store`) and restored after a restart, requires that the child's parent label match the caller unless the child is created detached, and is dropped when a message from the child to the caller is enqueued first. `paseo run` from inside an agent set `ParentAgentId` on the child; during the trials no notice reached this session (observed: none; it was not the tool path). `paseo agent detach <id>` "makes a subagent independent without stopping or moving it": its effect on the subscription was not tried; the MCP source (`requireParentOwnership: !detached`) says a detached child needs no parent ownership.

Restart: `paseo restart` "restarts the selected daemon worker, retaining its supervisor launch"; this session itself runs under the daemon, so it was not tried. Source (`agent-storage.js`): a record keeps `resumeOnStartup` when the agent was not idle or errored; terminals survive unless `--kill-terminals`. What happens to a queued message across a restart: not tried.

Cleanup: all agents archived (labelled list: 0 not archived), both projects deleted (project list equals the baseline, 10), temporary folders removed. The 9 agents left in the lists were archived by id; agents orphaned by `project delete` no longer appear in any list (4538f86a was archived by id before the delete cleared the list). One workspace in osgk-minimal, `profiles` (wks_95d119f2098ede6d), was archived at 23:29:26, not by me (my stray agent was in a different workspace); it matches another session completing that plan.

### Question 3 — returns in the old kit and outside

Old kit (observed from `legacy/`): the return was a packet delivered to the receiving session when its turn ended: a kit extension handled `agent_settled` and started a separate process (`session.mjs settled`) that waited until the harness reported the session idle and then delivered through the adapter (`legacy/docs/harness-adapters.md`, "return, the notice"). Corrected by a test (design gap P3): a message sent from `agent_settled` can arrive between two turns, where Paseo's `wait` returns. Recorded failures (`legacy/docs/test-environment.md` lines 236-238): `paseo ls --all` left out archived agents so a closed worker went missing from step records; and "the driver missed a queued delivery: in S-4 the return reached A 3 s after its turn ended; the driver did not see it and sent 'Check the worker.' five minutes later" — mitigation: "Nothing yet; the scorer reads the session files". The framework's rule "When a worker session stops" (framework.md:824): the dispatching session reads the session record, because a reply can misstate what was done; a worker that stops without returning is a blocked return, with one fresh retry for a temporary cause. Also (framework.md:1927): sessions stay open after returning and are closed by the session that started them. In this repository the owner's follow-up says the reviewer did not return and the planner had to be prompted twice.

Outside (primary documentation, fetched 2026-12-07, only the page text read):
1. **At-least-once queue with acknowledgement** (Amazon SQS standard queues, https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html): messages are stored redundantly and delivered at least once; "Design your applications to be idempotent". Duplicates and redelivery are the stated failure case; receive/delete, visibility timeout and dead-letter queues are known SQS features but were not on the fetched page.
2. **Durable event log and replay** (Temporal Event History, https://docs.temporal.io/encyclopedia/event-history): "a complete and durable log of everything that has happened"; on a worker crash the workflow replays the history and "resumes progress from the point of failure". It does not describe signal delivery guarantees on that page.
3. **Completion notice into the parent's next turn** (Claude Code subagents, https://code.claude.com/docs/en/sub-agents): a background subagent's results "reach Claude as a completion notification in a later turn"; an API error marks it failed with the last output; transcripts persist (30 days default) and a finished subagent can be resumed. No guarantee against a busy or gone receiver is stated. Paseo's own notice (installed source and `skills/paseo/SKILL.md`) is the same pattern with durable, restart-restored subscriptions, suppressed when the caller is inactive or already reported, and one notice per outcome.
Not fetched: Codex and LangGraph documentation; their claims are not given.

## Repository surfaces

- `govkit/bin/lib/launch.mjs` — the launcher, two forms, same operations; `exists` (the seam); no send, wait-for-idle, single-session archive, or hide operation: `missing`.
- `govkit/bin/lib/hand.mjs` — `govkit hand`, `handWait`, `handPlanningOn`, the hand folder and `hand.json`; `exists`; no wake or notice to the planner: `missing`.
- `govkit/bin/lib/action.mjs` — routes, `handedWork`, `open`/`openRun`, `renameLine`, `workspaceLine`, `PASEO_AGENT_ID` uses; `exists`; route-started hand-over: `missing`.
- `govkit/bin/lib/complete.mjs` — `removeChange`, archive at completion and withdrawal; `exists`.
- `govkit/bin/lib/target.mjs` — `.start.json` lock, `ensureExcluded`, `draftDir`; `exists`.
- `govkit/bin/lib/record-cmd.mjs` (`receive`), `models.mjs`, `inputs.mjs` (`sessionOf`), `govkit/bin/govkit.mjs` (CLI, `GOVKIT_LAUNCHER=none`); `exists`.
- `govkit/cards/execute.md`, `planning.md`, `plan-review.md`, `govkit/preamble/` (default routes); `exists`.
- `govkit/docs/hand-over.md`, `govkit/standards/live-check.md`, `govkit/docs/placement.md`, other docs listed above; `exists`.
- `capabilities/execution.md` (R1, R6), `authority.md`, `distribution.md`; `exists`; a requirement for automatic return, hand-over by route and closing finished sessions: `missing`.
- `tests/govkit/launch.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-shared.test.mjs`, `usage.test.mjs`, `install.test.mjs`, and others listed under Question 1; `exists`.
- `govkit/audit/follow-ups-sorted-20261207.md`, `govkit/audit/final-review-report.md`; `exists`.
- `legacy/docs/harness-adapters.md`, `legacy/docs/test-environment.md`, `legacy/framework.md` (lines 824, 1927); `exists` (material only).
- Installed Paseo 0.20.1 server source (`@getpaseo/cli/node_modules/@getpaseo/server/dist/server/server/agent/finish-subscriptions`, `tools/paseo-tools.js`, `skills/paseo/SKILL.md`); read, outside the repository.

## External sources

- Paseo 0.20.1, live on this host, 2026-12-07 (CLI help and trials) and its installed server source and bundled skill file.
- https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html (fetched 2026-12-07).
- https://docs.temporal.io/encyclopedia/event-history (fetched 2026-12-07).
- https://code.claude.com/docs/en/sub-agents (fetched 2026-12-07).
Options found for the return: (A) a watcher process runs `govkit hand wait` and sends the planner one line (queue send, re-sent until the planner's next command acknowledges it: the at-least-once pattern, needs an idempotent line); (B) the worker sends its own message at the end (the old kit's approach, lost a delivery in S-4); (C) Paseo's own notice (MCP tools only, durable, not reachable from the command line).

## What this changes

- The launcher needs new operations (send, wait-for-idle, archive one session, hide) and the `PASEO_*` environment reads must move behind it; the two-form structure is a usable seam.
- A mechanical return cannot rely on `paseo send` being confirmed: queue send gives no read receipt, so the plan must define the acknowledgement as something the planner's next `govkit` command records (hand folder state), resend until then, and treat the line as idempotent. `paseo wait` can miss a queued second turn and reports an interrupt as `idle`, so the watcher must judge by `hand.json`/result file, not by status alone.
- Paseo's own finish notice exists only through MCP tools (`notifyOnFinish`), not the command line; the kit's launcher cannot use it from a plain process.
- Closing: archive is reversible (send revives) and keeps logs, so archiving a finished worker at once is safe; hidden (`--background`) workspaces give hidden sessions; project delete orphans agents, so archive agents first.
- A new requirement is needed in `execution` (or `review`) for a hand-over that returns to the handing session without the owner; none exists. The routes that must start a hand-over are plan written, delivered and the owner's yes at the intent route.
- Plain-process starts must not inherit `PASEO_WORKSPACE_ID`.

## Not checked

- Messages queued across `paseo restart` and the daemon restart itself (this session runs under the daemon).
- A person typing into the recipient's turn; permission and question stops (no pi permission prompt arose); the effect of `paseo agent detach` on a finish subscription; desktop lists.
- Codex, LangGraph, SQS acknowledgement/visibility timeout and Temporal signals in documentation; failure tests of the outside tools were not read.
- Watcher collision was inferred from the code, not run; follow-ups other than the first two were read only in part.
- Whether a worker's final turn is visible as finished while its result file is still being written (not tried).

## Supersedes

none

---

entry: 31
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8bde219f4
summary: For each part the plan session-orchestration changes: the exact functions and lines, what each does now, and the tests and texts that pin today's behaviour
concerns: session-orchestration
status: open

## Question
The plan `plans/session-orchestration/plan.md` (read its Meaning whole first, above all "Parts affected", "What changes where" and "Decisions") is approved and its tasks are to be written. Research entry 30 lists the surfaces; do not repeat it. For the tasks, give the facts below at this commit, each with file, function and line numbers, and quote the few lines that matter. Do not design or recommend.

1. `govkit/bin/lib/action.mjs`: where the routes `plan written` (planning) and `delivered` (execute) are committed and what the command prints after them; the functions that decide a fresh reviewer is due (`planNeedsFresh`, `needsFresh`, `handedWork`) and what each needs as input; `autoStart`; how held work is read (`nextOf(...).held`); every read of `PASEO_AGENT_ID` (lines 296, 455, 645, 1204, 1334) and what it is used for. Could the route call the hand-over (`hand` in hand.mjs) after its commit without an import cycle? Say which modules import which.
2. `govkit/bin/lib/complete.mjs`: `removeChange` and its callers (completion, the withdrawn route): what it removes, in what order, and where a step "close every worker session named in the change's hand records" would sit; where the hand records (`.govkit/hand/*/hand.json`) of a change live when the change ends and whether they still exist at that point.
3. `govkit/bin/govkit.mjs`: how a verb is dispatched, where `ctx` (repo, env, launcher) is built, how `hand wait` is parsed, and the one place where "before any command for a change, take in and announce a waiting result" could run; which verbs take a change's name and how the name is known there.
4. `govkit/bin/lib/hand.mjs` `handWait`: every write it makes (hand.json, the draft files through `receive`, `.start.json` through `updateStart`) in order, and which of them is guarded by a lock today (`target.mjs`); what `taking: true` is for; what a second concurrent call for the same id would do today.
5. The texts that tell an agent to hand over with `--wait` or to wait: every line in `govkit/cards/*.md`, `govkit/rules/*.md`, `govkit/preamble/`, `govkit/docs/hand-over.md`, `govkit/docs/*.md`, `AGENTS.md` (the block rendered from the kit's rules: say which source file it is rendered from), and the strings in `action.mjs` and `hand.mjs` that print such a command (`retryLine`, `handedWork`, the "Then: govkit hand wait" line).
6. Tests: for each of `tests/govkit/launch.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-shared.test.mjs`, `usage.test.mjs` and any other that pins the above: how the launcher is faked (the fake `paseo` script or injected launcher, with the file and helper name), which test names pin `--wait` in printed text, pin "start makes no workspace", pin archiving at completion or withdrawal, and how long each of these test files takes to run alone (run each once with `node --test <file>` and give the seconds).
7. `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md` "What is where": the lines that list capabilities or trace hand-over parts, so a new capability `sessions` and a new file `govkit/bin/lib/watch.mjs` can be added in the same form.

Decision it serves: the tasks of the plan: which file each step names, which tests change, and how the work is cut into tasks of at most eight steps.

## Where to look
The files named above in this worktree, at HEAD. Nothing outside the repository. Change no file; the test runs in point 6 are the only commands besides reading.

## Budget and stop
About 30 minutes. Stop when each of the seven points has its facts with line numbers.

## Handed to
A worker: an inventory of many files; the planner keeps its context for writing the tasks, as the owner asked.


---

entry: 32
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8bde219f4
summary: Facts for the tasks of session-orchestration at 8bde219f4, with lines: the two routes and the fresh-reviewer deciders, every PASEO_AGENT_ID read, the completion order, the verb dispatch, handWait's writes and locks, every text with --wait, the tests, and the lists to extend
concerns: session-orchestration
answers: 1
outcome: answered

## Answer
All paths are under `govkit/bin/lib/` unless stated. Observed means read in the code or run; inferred is marked. Line numbers are at 8bde219f4.

### 1. action.mjs

**Where the two routes commit.** Both go through `routeRun` (698). A route has two commit steps, and both are the same code for `plan written` (action planning) and `delivered` (action execute):
- Records branch: `commitRecords({repo, files, message, ...})` at 1031, inside the retry loop 1021-1036. It only runs when there are non-plan-ledger entries or artifacts (`onRecords.length || artifacts.length`, 1019). For `delivered` there are none, so it is skipped.
- The change's branch: `git commit -q --allow-empty -F - ...` at 1066, then `lines.push('commit: <sha> on <branch>: <paths>')` at 1068. It runs when `stage === 'open' && !bare` (1043). `plan written` from the intent stage is not here: at the intent stage the first `plan written` is taken after `open`, and `open` makes the branch (`openRun` 1286). For a review action (`isReview(a)`) only the plan ledger is staged; for planning and execute it is `git add -A` (1056).
- After the commits: `committed` (1076), `publishAlways` (1077, push under policy `always`), then `rmSync(dir …)` of the drafts folder (1081) unless `carryOn` (the `intent approved and planning` route, 1080).
- Workspace archiving (1082-1093) only for `bare` or `withdrawn`.

**What the command prints after them** (1095-1100):
`out = [...lines, ...spaces, kept?, owner-answer note?, 'next: ${r.to} for ${t.label}']`; then `if (ACTIONS.includes(r.to) && !carryOn) out.push(runLine(r.to, t))` (1096), which is `Run: govkit start <to> <name>` (203). The return is `{output: (auto ? auto[1]… : '') + out.join('\n') + '\n', commits: lines, to: r.to}` (1100). So the route prints no hand line today. A reviewer is started by a separate `govkit start` then `govkit hand`.
- What `r.to` is for `plan written`: the card's route target (`r`, resolved earlier in `routeRun`); `nextOf` (207) then sends a later `next` to `plan-review` when `!reviewedPlan(repo, rt)` (222-224) and to `execute` on the simple path (the comment at 111 and 768).
- `delivered`: `r.to` is the delivery review (the route's card target). The route does not run the mechanical check.

**The deciders (inputs):**
- `planNeedsFresh(repo, t, action, es, yes)` (604-611, not exported). Needs: `repo`; `t` (`{name,label}`); `action` (`'plan-review'`); `es` = parsed entries of the plan's ledger at HEAD (`parseLedger(readAt(repo,'HEAD',planLedger(t.name)))`, as 308 and 614 do); `yes` = `ratedPlan(planText) || level !== 'check'` (`ratedPlan` is 599). It reads `readAt` of the plan at the base of the last review entry and at HEAD for the over-half test (`lineDiff`). It returns `{fresh, replaced, first}`. `first: yes && indAt < 0` (no earlier independent plan-review entry).
- `needsFresh(repo, {name, es, dc, base})` (deliver.mjs:256). Needs `dc` = the mechanical check at HEAD: `if (!dc || dc.head !== head) return {missing: true}` (257-258). So it cannot answer at a `delivered` route unless `dc.head` equals the HEAD it reads. It calls `changedLines` (git diff), reads `readConfig(...).review.fresh_delivery_over_lines` (264, default `FRESH_OVER_LINES`), the evidence entries ("this session"), and the plan's ratings. `base` is `reviewBase(repo,t)` = `reviewedPlan(repo,t).commit` (deliver.mjs:24). It returns `{missing}` or `{fresh, why}` or `{fresh:false, recheck}`.
- Where `dc` comes from today: only `startRun` for action `delivery-review` (402-409): `dc = checkFor(repo, t, {held: prior?.deliverCheck, fresh, es, again: true, ctx})` then `need = needsFresh(...)`; it stores `deliverCheck: dc` in `.start.json` (420). `checkFor` (deliver.mjs:~212-224) runs each task's proof and the project check (minutes; `deliverCheckCommandRun` sets the limits). The route `delivered` runs none of it. `checkIndependent` (612) reads `started.deliverCheck` at the review's own routes (618).
- `handedWork(repo, t, action, stage, dc, done)` (306-323, not exported). Needs: repo, t, action (the started action), stage (`'open'` only; else null), `dc` (null for non-delivery-review), `done` (Map of delivered tasks). It calls `planNeedsFresh` (310), `needsFresh` (314) and `parsePlan(...).tasks`. It returns `{what, cmd}` or `{what, none:true}` or null. Its callers: only `startRun` at 474 (`opts.auto || opts.full ? null : handedWork(...)`), which turns it into the short start text (496-497).
- The three `cmd` strings, each ending `--wait`: 311 (`govkit hand ${t.name} --unit plan-review --wait`), 315 (`... --unit delivery-review --wait`), 320 (`... --unit tasks --tasks … --wait`).

**autoStart** (689-696, exported). Signature `autoStart(ctx, t, actions, {any=false})`. It reads `heldBy(ctx).starts` (the session's memory, `session.mjs:17`, a file `.govkit/sessions/<session>.json` under the primary checkout, keyed by `GOVKIT_SESSION ?? PI_SESSION_ID`), `load(ctx.kitRoot)`, `nextOf(ctx, doc, t).action`. If `next` is one of `actions` and (this session started it before, or `any` and it is not planning), it runs `start(ctx, {action, name, auto: true})` (693) and returns `[readStart(draftDir), 'started … again: …', r.records]`. Callers: `routeRun` 727 (`autoStart(ctx, t, [action])`) and `handRun` 279 (`autoStart(ctx, t, UNITS[unit], {any:true})`). So `hand --unit plan-review` after `plan written` starts the plan review itself, and `hand --unit delivery-review` after `delivered` starts the delivery review (and runs `checkFor`, 408).

**Held work.** `nextOf` (207-236) returns `held` at 230-232: `const held = last.to === 'execute' && hasBranch(repo, t.name) ? holdOf(repo, t) : null; if (held?.state === 'held') return {action: null, held, last, why: heldLine(t, held)}`. `holdOf` is `level.mjs:171`. Reads of `.held`: `nextRun` 246; `startRun` 360 (refuses every action except planning, plan-review, delivery-review while held); `handRun` 263-264 (`unit === 'tasks'` only: `const held = nextOf(ctx, doc, t).held; if (held) throw refuse('held', …)`); `status` 549 (`held = r.held ?? null`). So a held change still gets its plan reviewed (plan-review is allowed, 360) and a hand of `plan-review` or `delivery-review` is not refused by the hold; `tasks` is.

**Every read of `PASEO_AGENT_ID`:**
- 296 `renameLine(ctx, t)`: `id = ctx.env?.PASEO_AGENT_ID`; if set, `renameSession(ctx.launcher, id, 'planning · <name>')` (launch.mjs:115); prints `session: renamed to …` or `not renamed (…)`; called at 1329 (`openRun`) and 508-509 (`startRun`, when action is planning or stage open).
- 455 `startRun`: `const agent = env?.PASEO_AGENT_ID`; with a Paseo launcher it records `record.usage0 = {ref: agent, ...usageOf(launcher, agent)}` (the calling session's usage at the start, for `Govkit-Usage`).
- 645 `usageTrailers(ctx, started)`: only when `ctx.env.PASEO_AGENT_ID === u0.ref` does it write the `Govkit-Usage` trailer (difference since the start).
- 1204 `carryStart`: re-reads usage of that id and sets `usage0` after `intent approved and planning`.
- 1334 `openRun` output: if set, prints "The change's workspace is …; this session cannot be moved into it and stays where it is …".
- Same variable elsewhere in `bin/lib`: `hand.mjs:345` and `:389` (`startWorker(l, {child: !!env?.PASEO_AGENT_ID, …})`: detach the new session from its parent), `launch.mjs:205` (`sessionNow`: reads the session's model and thinking via `paseo inspect <id>`). None stores the id in a hand record: `hand.json` (362) holds `id, unit, action, target, plan, numbers, head, role, profile, provider, model, …, launcher, ref, workspace, state, started, logFile` and no handing-session field. The `session:` header of drafts is `sessionOf(env)` = `GOVKIT_SESSION ?? PI_SESSION_ID ?? 'unknown'` (`inputs.mjs:38`), not the Paseo id.

**Could a route call `hand` after its commit without an import cycle?** Observed imports:
- `hand.mjs` imports `action.mjs` (line 24: `autoStart, targetOf, checkout, nextOf, draftDir, readStart, updateStart, …`) and `complete.mjs`, `deliver.mjs`, `record-cmd.mjs`, `launch.mjs`, etc.
- `action.mjs` imports (lines 4-29) `complete.mjs`, `deliver.mjs`, `record-cmd.mjs`, `launch.mjs`, `session.mjs`, `target.mjs`, `inputs.mjs`, `items.mjs`, `models.mjs`, `follow-up.mjs`, `finding.mjs`, … and NOT `hand.mjs`.
- Who imports `hand.mjs`: `govkit.mjs:38` and tests only (`grep` for `hand.mjs` and `import(` in `govkit/bin` finds nothing else).
- Cycles already present: `action.mjs` ⇄ `complete.mjs` (complete.mjs:19 imports from action), `action.mjs` ⇄ `deliver.mjs` (deliver imports action), `action.mjs` ⇄ `record-cmd.mjs` (record-cmd imports action and complete), `hand.mjs` → `action.mjs` → `complete.mjs` → `action.mjs`. They work because each use is inside a function body.
- So `action.mjs` importing `hand.mjs` would add the cycle `action.mjs → hand.mjs → action.mjs`. Inferred (not run): it loads, because `hand.mjs` uses no `action.mjs` binding at module evaluation: its top level (25-34) defines `UNITS`, `TEMPLATE`, `WORKFLOW = UNIT_WORKFLOW` (from `models.mjs`), `DRAFT`, `ID`, `REVIEWS`, and `export {Refusal}` (567), which is a live re-export of the binding `action.mjs` itself re-exports from `refusal.mjs`. The entry `govkit.mjs` loads `action.mjs` at 35 before `hand.mjs` at 38. The new `watch.mjs` would be a leaf if it imports only `hand`-independent modules; if it calls `handWait`'s take-in it imports `hand.mjs`, and `govkit.mjs` imports `watch.mjs`.

### 2. complete.mjs

**`removeChange(ctx, t, {force=false})`** (368-384). In order:
1. `primary = primaryTop(repo)`, `wt = worktreeOf(repo, branch)`, `wtPath = wt ?? join(primary, worktreeDir(name))` (369-370).
2. If the process stands inside the worktree it `process.chdir(primary)` (372).
3. `cleanup({repo: primary, plan, force})` (integrate.mjs:166-188): `git worktree remove --force <wt>` (180) unless the worktree has uncommitted or untracked files outside `.govkit/drafts/plan-<name>/` and `.govkit/hand/` (173-179: those two folders do not count as dirty), then `git worktree prune`, then `git branch -d|-D` (184).
4. If `ctx.launcher`: `archiveWorkspaces(launcher, {repo: primary, paths: [primary, wtPath], title: name})` then `archiveNotes` (375-377). `archiveWorkspaces` (launch.mjs:246) returns early unless `l.kind === 'paseo'` and the repo is a Paseo project; it archives each workspace named `title` whose `cwd` is one of `paths`.
5. `rmSync(<wtPath>/.govkit/drafts/plan-<name>)` (379).
Errors in any of it are caught into `kept` (381). It returns `{removed, kept, primary}`.

**Callers.** (a) `finish` (386), called from `accepted` at 324 (already merged) and 334, and at 340; `finish` calls `removeChange(ctx, t)` at 401, after the merge and publication and after `planCostLine` is computed (399, "the running kit may live in the worktree about to be removed"). (b) `routeRun` at 1084: `removeChange(ctx, t, {force:true})` when `bare` (a withdrawn plan with nothing committed on its branch). (c) The `withdrawn` route with commits does not call `removeChange`: it keeps the branch and worktree and only runs `archiveNotes(archiveWorkspaces(...))` at 1089-1092 (paths: primary and the worktree).

**Where "close every worker session named in the change's hand records" would sit.** Observed: no step reads hand records in `complete.mjs` today (no `HAND` or `hand` in it). It would have to read `<wtPath>/.govkit/hand/*/hand.json` before step 3, because step 3 removes the worktree and, with it, the folder. In `removeChange` that is between 372 and 373, so it covers `accepted` (via `finish` 401) and the `bare` withdrawal (1084). The non-bare `withdrawn` route (1088-1093) is a separate place and needs the same step before or beside 1089. In `finish`, `removeChange` is the last cleanup step and runs after the merge (so a close step in `removeChange` runs after the merge commit; "a call cut short after the merge is finished by taking the route again", `docs/completion.md:53`).

**Where hand records live and whether they exist at the end.**
- A hand folder is `<ctx.repo>/.govkit/hand/<id>/` (`handRun` 313-314 `join(repo, HAND, id)`; `HAND = '.govkit/hand'`, `paths.mjs:6`). `ctx.repo` is the primary checkout before `open` (intent stage: research handed there) and the change's worktree after `open`. So a change's hands are in two places: the primary's `.govkit/hand/` (research handed before `open`) and the worktree's. `handDirs(top)` (101) lists the folders that hold a `hand.json`; `status` and `handRun` scan `worktrees(repo)`, `handWait` searches `[ctx.repo, primaryTop, ...worktrees]` (448).
- `.govkit/` is excluded from git (`ensureExcluded`, target.mjs:~77-84), so the records are untracked. At `accepted` they still exist when `removeChange` starts (the worktree is intact until step 3). After step 3 the worktree's copies are gone; the primary's copies remain (nothing removes them). On the non-bare `withdrawn` route the worktree is kept, so its records remain. They hold `ref` (the session id), `state`, `workspace`, `launcher`, `taken`.
- Hand states seen in the code: `running`, `unknown`, `failed`, `returned` (with `taken: true`), and `handed-on` (planning handed on, 400; `unit: 'planning'`). A `planning` hand's session is the new planner, not a worker.

### 3. govkit.mjs

- **Dispatch.** `argv.slice(2)` → `[verb, ...rest]` (74). `VERBS` (76) is checked (81); then a loop over `rest` (84-91) fills `flags` and `pos`: `VALUE` (50) options take the next word, `SWITCH` (`--fresh --full --kit --check --ready --all --wait --json --no-project-check --instructions`) are booleans, any other `--x` is a usage error. Per-verb checks 92-111 (`allowed` option lists at 97, arity `need` at 100). Then `try {` at 112. The dispatch is one `if/else if` chain on `verb` from 120 to 167 (`next`, `install`, `rule`/`standard`, `start`, `hand`+wait, `hand`, `models`, `deliver-check`, `level`, `hold`, `measure`, `update`, `version`, `release`, `status`, `open`, `draft`, `items`, `item`, `record`, `finding`, `follow-up`, and the final `else` is `route`, 167). `process.stdout.write(r.output)` is at 168; the catch at 169 prints a `Refusal` to stderr and sets `process.exitCode`.
- **`ctx` is built** at 118: `{repo: top && named ? planCheckout(top, named) : top ?? null, cwd, env: process.env, kitRoot, launcher: launcherFor(process.env), say: line => writeSync(1, …)}`. `top` is `git rev-parse --show-toplevel` of `cwd` (113). `planCheckout` is target.mjs:34 (the plan's worktree once its branch exists, else the primary). `launcherFor` is launch.mjs:36: `{kind:'cli', cli}` or `{kind:'paseo', cli}`, null for `GOVKIT_LAUNCHER=none`. Tests build a ctx by hand (`fixtures.mjs`, `hand-shared.mjs`: `ctx(repo, {launcher, pollMs, env, afterCheck, …})`).
- **`hand wait` is parsed** by `const waiting = verb === 'hand' && pos[0] === 'wait'` (92). Arity `hand: [waiting ? 2 : 1, waiting ? 2 : 1]` (100): `hand wait <id>` has two positional words. `--timeout` must be digits when waiting (106); for `hand <name>` without `wait`, `--timeout` needs `--wait` (105); `--unit` is needed unless waiting (104). Dispatch: `verb === 'hand' && waiting` → `handWait(ctx, {id: pos[1], timeout})` (124); `hand` → `hand(ctx, {name: pos[0], unit, brief, questions, tasks, model, thinking})` (126), and `if (flags.wait === true && r.id) { const w = handWait(ctx, {id: r.id, …}); r = {output: r.output + w.output}; }` (127). `named` for `hand wait` is `undefined` (117: `hand: waiting ? undefined : pos[0]`), so `ctx.repo` is the checkout the command was typed in; `handWait` then finds the hand's checkout itself (448).
- **Verbs that take a change's name, and where it is** (the `named` map, line 117): `next` pos[0]; `start` pos[1]; `route` pos[1]; `draft` pos[0]; `open` pos[0]; `hand` pos[0] (not for `wait`); `finding` pos[1]; `record` pos[1]; `level` pos[0]; `hold` pos[0]; `deliver-check` pos[0]; `measure` pos[0]. Names not in the map: `models` (pos[0] is the plan, or `set` then pos[1]; ctx.repo is the typed-in checkout), `follow-up` (`--plan <name>`), `status` (no name), `hand wait` (the plan is `h.plan` inside the hand record), `items`, `item`, `rule`, `standard`, `install`, `update`, `version`, `release`. For the named verbs the name is known at 117 before ctx is built (so `planCheckout` can pick the worktree).
- **The one place** where "before any command for a change, take in and announce a waiting result" could run in this file: after 118 and before the `if (verb === 'next')` chain at 120, using `named` (a name, known for 12 verbs) and `ctx`; the output would be prefixed where `process.stdout.write(r.output)` is (168). Inferred: `status` and `models` have no `named` entry, so a hook keyed on `named` would not cover them; `status` (hand.mjs:527) lists hands itself.

### 4. hand.mjs `handWait` (446-525)

Writes, in order, per outcome (every `writeJson` is an unlocked `writeFileSync` of `hand.json`, 48):
1. Start uncertain and no result (453-455): `writeJson(file, {...h, state:'failed', why, ended})` (454), `dropParts` (deletes `packet.<n>.md`, 429). Returns.
2. A hand already past running (456): no write.
3. Poll loop (463-468) with `workerState(l, h.ref)` every `ctx.pollMs ?? 5000` ms until not running/unknown or `timeout` s (default 540); timeout returns "still running…" with no write.
4. Reads `result.md` (469), `usageOf` (472), the start record of the handing action (`readStart(dir)`, 476).
5. Invalid result (480-484): `writeJson(file, {...h, state:'failed', why, workerState, cost, usage, ended})` (482), `dropParts`, and `noteHand()` if the action is live and usage was read (483).
6. Result valid but its action is not started: refusal `not-started` (488), no write.
7. A review whose branch moved (490-493): `writeJson(file, failed…)` (491), `dropParts`, `noteHand()`.
8. Review path (499-505): `writeFileSync(draftPath, written)` (501; the reviewer line is set to `independent · <model>`), then `takeIn` → `receive` (record-cmd.mjs:584), which does `writeFileSync(path, text)` (591) and `updateStart(dir, …receipts…)` (593); then `updateStart(dir, … independent …)` (504).
9. Other units (505-516): `writeJson(file, {...h, taking: true})` (506); read the draft; `writeFileSync(draftPath, written)` (515) unless this result is already in the draft (514, "taken before"); `takeIn` → `receive` (writes the draft again, 591, and `updateStart` receipts, 593).
10. `noteHand()` = `updateStart(dir, … hands …)` (518).
11. `writeJson(file, {...h, taking: undefined, state:'returned', taken:true, workerState, cost, usage, ended})` (519); `dropParts` (519).
12. `fileImprovements(ctx, {entries, plan})` (520): commits one follow-up file on the records branch per new "What could be improved" bullet (follow-up.mjs:169; `commitFollowUp`).
13. Output built from `resultSummary`, `costText` (`workerFromLog` may read the session log), the receipt lines.

**Locks today** (target.mjs): only `updateStart` (58-77) takes a lock: a folder `<drafts>/.start.lock` made with `mkdirSync` (64), up to 1000 tries with 5-20 ms pauses, stale after 10 s (67), `.start.json` written to a temp file and renamed (72-73). Guarded: steps 8 (two `updateStart`s), 9 (the receipts one inside `receive`), 10. Not guarded: every `hand.json` write (454, 482, 491, 506, 519, and `handRun`'s 309, 362); `writeFileSync(draftPath)` (501, 515, and 591 in `receive`); `normalResult`/`result.md` reads; `fileImprovements`' commit has its own records-branch retry (`ConflictError`, action.mjs-style) in `commitRecords`. `check-lock.mjs` is a different lock (the project check).

**`taking: true`** (506) is written to `hand.json` before the draft is touched on the non-review path, and removed (`taking: undefined`, 519) when the hand is marked returned. Observed: nothing in `govkit/` or the tests reads it except one test that sets it (`hand-packets.test.mjs:445`, test "fix 7: a result taken twice (a wait cut short) is not appended twice") to simulate a call cut short between 506 and 519. The state stays `running` while `taking` is set, so a second `handWait` goes through the whole path again, and the draft dedupe at 514 (`taken.every(e => have.includes(e.raw.trim()))`) is what prevents a second append. Inferred: `taking` is a marker of an interrupted take-in; no code branches on it.

**A second concurrent call for the same id today** (inferred from the code, not run): both read `hand.json` as `running` (449), both poll, both read `result.md`, both reach the take-in. On the review path both write the same draft text and both `receive`. On the other path each reads the draft at 507; if both read before either writes, both append (the dedupe at 514 compares against what each read); if the second reads after the first wrote, 514 finds the entries and does not append. Both then write `returned` and both run `fileImprovements` (which skips a follow-up already filed for the same summary, 173). `updateStart` serialises the `.start.json` writes only. Nothing refuses the second caller; no lock covers 506-519.

### 5. Texts that tell an agent to hand over with `--wait` or to wait

Strings in code:
- `action.mjs:311`, `:315`, `:320`: the three `cmd` strings, each `… --wait`. Printed at `action.mjs:497`: `- Hand it and wait for it: ${handed.cmd}` (also under `## What will be handed`, 496) and the heading `## When it returns` (497).
- `deliver.mjs:280` (`whoReviews`): `Who reviews: a fresh session, because <why>. Run: govkit hand <name> --unit delivery-review --wait`. Printed in the delivery review's start inputs (`action.mjs:410`).
- `action.mjs`, refusals that tell an agent to run `govkit hand … ` without `--wait`: 637-639 (`needs-independent`: "run: govkit hand <name> --unit <action>"), 619 (`again`), 633; they do not say wait.
- `hand.mjs:365`: the last line of the `hand` output, `Then: govkit hand wait ${id}`.
- `hand.mjs:445` `retryLine`: `Next: hand it again: govkit hand <plan> --unit <unit> [--tasks …|--questions …] --wait; or do the work in this session; if it fails again, take the route blocked.` Printed at 455 (via 454 branch), 466 area, 471 and 493 and for a `failed` hand read again (457).
- `hand.mjs:466`: `<id>: unknown: <detail>\nThen: govkit hand wait <id>`; `:467`: `still running after <n> s (session <ref>); wait again: govkit hand wait <id>`.
- `hand.mjs:291-295` (refusals `worker-out`): `…then run govkit hand wait <id>`, `…wait for it: govkit hand wait <id>`, `…its result is waiting: run govkit hand wait <id> first`. `hand.mjs:354` and `:395`: `The hand <id> was written in state unknown; govkit hand wait <id> settles it.` `hand.mjs:488`: `…start it again, then run govkit hand wait <id>.`
- `hand.mjs:556` and `:560` (`status`): `unknown (the start was uncertain); run: govkit hand wait <id>` and `ended (<state>); run: govkit hand wait <id>`.
- `govkit.mjs`: usage line (USAGE, line 49) and `EXAMPLE.hand` (line 60: `govkit hand my-plan --unit tasks --tasks 1,2 --wait`) and `NOTE.hand` (69: `--wait and \`hand wait\` give up after --timeout seconds (540 by default) …`), the header comment at line 15, the `--timeout goes with --wait` check at 105.

Texts that the agent reads:
- `govkit/cards/planning.md:64` (step `conduct-research`): "Otherwise ask a worker (`govkit hand --unit research --wait`)."
- `govkit/cards/execute.md:21-22` (step `hand-tasks`): "(`govkit hand <name> --unit tasks --tasks 1,2,3`, listing every task number, then `govkit hand wait`)".
- `govkit/cards/plan-review.md:15` and `delivery-review.md:13`: `by independent-review` (the Isolation field, no command). `delivery-review.md:73`: "The command runs the mechanical check when this action starts… Who…" (a paragraph about who reviews; it names no command in the lines checked: not quoted in full).
- `govkit/rules/ratings.md:129-132` ("What independent means"): "The review action hands it over with `govkit hand --unit plan-review` or `--unit delivery-review` with `--wait`, which brings the reviewer's entry back."
- `govkit/rules/always.md:106` (rule 6): "(`govkit hand <name> --unit planning`)" — handing planning on; no wait. This line is rendered into `AGENTS.md:222`.
- `govkit/preamble/*.md` (`blocked-route.md`, `findings-route.md`): no hand or wait text.
- `govkit/docs/hand-over.md`: 129-131 ("`govkit hand wait <id>`, or `govkit hand … --wait` in the same call as the hand, waits and reports `running`, `returned` or `failed`…"); 142-143 ("One worker at a time for a target."); 144-149 (unknown start blocks another hand; "A finished worker's result that has not been taken also blocks another hand"); 339 ("Nothing is waited for and nothing returns" for planning handed on); 405 ("Not carried: … packets between sessions (`return`, `send`, `wait`, `branch`); the per-target lock"). Lines 25-37 describe the launcher as "two forms with the same four operations: make sure a workspace exists, start a worker, read a worker's state, read its last words". Lines 51-61: workspaces, the rename, and "When the plan ends… every workspace titled with the plan's name … is archived". 98-112 (not read in full): the packets and the workflow roles.
- `govkit/docs/action-command.md:16` (the `govkit hand … [--wait [--timeout <s>]]` and `govkit hand wait <id>` row), `:42` ("`hand wait` reports an incomplete result as incomplete"), and `:13` (row for `start`).
- `govkit/docs/example-agent-run.md:88-89`: the command list `govkit hand … [--wait [--timeout <seconds>]]` and `govkit hand wait <id> [--timeout <seconds>]`.
- `govkit/docs/ratings-policy.md:595`: "It is not waited for" (planning handed on).
- `govkit/docs/completion.md:80`, `govkit/standards/testing.md:10`: contain the word "wait"/"waits" in other meanings (follow-ups; proofs); not hand-over.
- `govkit/records/plan.md:135`: "Hand a task whose feasibility is unclear to a research worker (`govkit hand …`" — no `--wait`.
- `AGENTS.md` (this repository's): the block between line 92 (BEGIN) and 234 (END) is rendered by `renderStatic` (render.mjs:35) from `doc.topics` and the rules whose `appliesOf(r) === 'always'`, i.e. `govkit/rules/always.md` (the numbered rules 1-6). That block holds no `--wait`; its hand mention is `AGENTS.md:222`, from `rules/always.md:106`. `AGENTS.md:82` ("ask in the reply, and wait for the answer") is outside the block and is about the owner. `AGENTS.md:266` ("`hand` and `hand wait`" in the list of `govkit.mjs` commands) is outside the block, in "What is where".

### 6. Tests

**How the launcher is faked.**
- `tests/govkit/hand-shared.mjs`: `FAKE` (a Node script, 15-27), `BASE` answers (36-37), and `fake(over)` (38-45) returning `{l: {kind:'paseo', cli}, set, calls}`. The script appends its argv to `calls.jsonl`, answers from `answers.json` by the longest matching prefix of the arguments (`{out, err, code}`), and an answer to `run` with `result` writes `result.md` beside the packet named in the prompt (so a worker "returns"). It is a script in an OS temp folder; no real `paseo` is called. `ctx(repo, extra)` (hand-shared 51ish) adds `pollMs: 5`. Used by `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hold.test.mjs`.
- `tests/govkit/launch.test.mjs`: its own `FAKE_PASEO` (14-27) and `fakePaseo(answers)` (28-35) (same protocol, no `result`), returning `{l, dir, calls}`. The command-line form is tested with a real detached `pi` stand-in script (test at 178).
- `tests/govkit/usage.test.mjs`: its own `FAKE` (64-76), `BASE` (78-80), `fake()` (80-85) returning `{l, set}`; a ctx with `env: {GOVKIT_SESSION, PASEO_AGENT_ID: 'me'}`.
- The tests take a launcher by injecting `ctx.launcher`; the CLI test (`hand-packets.test.mjs:340`) uses `GOVKIT_LAUNCHER=none`.

**Run time, each file alone once (`node --test <file>`, seconds, all passed):**
- `launch.test.mjs`: 2.2 s (19 tests)
- `hand-packets.test.mjs`: 56.8 s (40 tests)
- `hand-rereview.test.mjs`: 37.6 s (17 tests)
- `usage.test.mjs`: 4.0 s (8 tests)
- `hand-shared.mjs` is a helper with no tests of its own (node --test on it: 0.2 s, 1 pass, nothing of the kit).
- Others that pin the same texts (also timed once): `deliver.test.mjs` 68.5 s (30 tests); `action-intent.test.mjs` 35.0 s (45); `hold.test.mjs` 3.2 s (2); `complete-merge.test.mjs` 83.0 s (28; it uses no launcher).

**Test names that pin the texts and behaviours:**
- `--wait` in printed text:
  - `action-intent.test.mjs:609`: asserts `- Hand it and wait for it: govkit hand p1 --unit plan-review --wait` in the short start of a plan review (the test containing line 609; name not read in full; it asserts `## What will be handed`).
  - `hand-rereview.test.mjs:271`, in test `start: an execute whose tasks all name a worker is short, with the exact hand line; --full prints all; a task done here keeps the full start` (267): `Hand it and wait for it: govkit hand p1 --unit tasks --tasks 1,2 --wait`.
  - `deliver.test.mjs:394`: `govkit hand p1 --unit delivery-review --wait` in the `whoReviews` line (the `fresh` branch of a helper used by the tests around 380-400).
  - `Then: govkit hand wait <id>`: `hand-packets.test.mjs:51` (test `B packet research …`, 29) and `:587` (`doesNotMatch(… /^Then: govkit hand wait/m …)` in `profile: planning is handed on …`, 571).
  - `wait again: govkit hand wait` / `run: govkit hand wait`: `hand-packets.test.mjs:189` (test `wait: running at the timeout changes nothing …`, 182), `:333` (test `C open with a launcher names the plan workspace …; status lists … workers`, 318), `:408` (`fix 4`, 399), `:434` (`fix 6`, 429); `:350` asserts `help` prints `govkit hand wait <id>` (test `govkit.mjs: hand and status verbs, with GOVKIT_LAUNCHER=none`, 340).
  - No test asserts `retryLine`'s `--wait` text (searched `hand it again` and `--wait` in `tests/govkit/*.mjs`; only `hand-packets.test.mjs:366` matches `hand it again` and it is the "branch moved" text).
- "start makes no workspace": `hand-packets.test.mjs:295`, test `C workspaces: start makes none; open prints the workspace line on the worktree with a launcher; no line and no call without one` (asserts `calls().length === 0` after `start`, 300-301). Related: `hand-packets.test.mjs:47` (`before open, no workspace is made`) and `hand-rereview.test.mjs:308` (`no workspace before open`), in test `C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change's one workspace after open` (299).
- Archiving at withdrawal: `hand-packets.test.mjs:306`, test `C withdrawn archives the plan's workspaces on the primary and the worktree, and keeps what fails` (asserts the archive calls `['wA','wB']` and the `removed:`/`kept:` lines, 313-315). `launch.test.mjs:73`, test `archiveWorkspaces archives each workspace of the title on the given folders, and keeps a failure with its reason`.
- Archiving at completion: none found. `grep -in archive tests/govkit/*.mjs` outside `launch`, `hand-packets:306-315` and `move-from-old-kit` finds nothing; `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs` run with no launcher (their header says so), so `accepted`'s `removeChange` archive step (complete.mjs:375-377) is not exercised by a launcher in any test (observed by search).
- The launcher operations: `launch.test.mjs` tests `launcherFor` (43), `ensureWorkspace` (58, 65, 81), `archiveWorkspaces` (73), `hasModel` (88), `startWorker` (98, 109, 129, 137, 142), `renameSession` (120), `workerState` (149, 155), `lastWords` (171), the command-line form (178), `resolveRole` (36, 203), `sessionNow` (210). There is no contract test over both adapters, no test of `send`/`close`/`name`/capabilities (none of those operations exist).
- Waiting and taking: `hand-packets.test.mjs` 182 (wait failures), 205 (fenced/CRLF result), 221 (returned and taken, a second wait changes nothing), 247, 259 (independent review), 399-448 (fixes 4-7: unknown, ended-not-taken blocks a hand, a result taken twice), 467 (research at the intent stage), 486 (hand starts the action itself), 535 (hand starts the next action though never started). `hand-rereview.test.mjs:285` (`a taken worker result files its improvements as offered follow-ups, once`). `usage.test.mjs:118,135,154` (usage trailers, worker usage).
- Held work: `hold.test.mjs` (`hand(... unit:'tasks')` refused `held`, status shows held).

### 7. The lists to extend

- `govkit/design.md`, the section `## Capabilities` (line 92): a table `| Capability | What it is |` (94-95) with one row per capability, lines 96-106: `authority` (96), `owner-approvals` (97), `planning` (98), `proportion` (99), `research` (100), `review` (101), `execution` (102), `records` (103), `completion` (104), `distribution` (105), `project-processes` (106; "It has no requirements yet"). Each row is `` | `name` | one sentence | ``. Only the rows at 96, 105 and 106 were numbered by grep; the rows between them follow in the order listed, one line each. The design file also mentions the concerns at lines 16, 75, 164-166.
- `govkit/trace.md`: 124 lines; opening text 1-6; one `## <capability>` heading per capability, each with a `| Requirement | Served by |` table, in alphabetical order: `authority` (8), `completion` (18), `distribution` (28), `execution` (39), `model-selection` (47), `owner-approvals` (54), `planning` (67), `proportion` (86), `records` (95), `research` (104), `review` (112). Alphabetically a `sessions` section would follow `review` (the last section, 112 to the end at 124). Rows that trace hand-over parts today: `execution` 45 (`bin/lib/hand.mjs`; "A worker returns its result and commits nothing"), `model-selection` 51-52 (`bin/lib/launch.mjs` (`resolveRole`), `bin/lib/hand.mjs`), `owner-approvals` 64 (`hand.mjs` tasks refused; `status` shows held), `review` 117 and 121 (`hand.mjs`, `needsFresh`, `whoReviews`, `rules/ratings.md` "What independent means"), `distribution` 35 (`paseoProjectFolders` in `launch.mjs`). A row has the form `| <the requirement's title as in capabilities/<cap>.md> | <paths in backticks, with function names, tests> |`.
- `govkit/needs.md`: 159 lines; opening text 1-11 (kinds: input, write, check, git, dispatch); sections `## Every action` (13), `## purpose` (32), `## planning` (42), `## plan-review` (79), `## execute` (90), `## delivery-review` (101), `## completion` (113), `## worker` (130), `## Follow-ups` (137), `## Not yet settled` (145), `## Clauses no command is asked to serve` (155). Rows are `| <letter+number> | <kind> | <need> | <asked by> |`. Hand-over needs: planning `L33` (76: "Planning handed on … recorded and not waited for"), execute `E2` (95), `E3` (96: a worker for a task or group of tasks), `E6` (99), worker `W1` (133) and `W2` (134: "Take the returned drafts into the calling action's working tree; the worker commits nothing"). Needs rows are grouped by card, not by capability, so a `sessions` capability has no section there; the rows for a new route start or a notice would go under the card they serve (`planning`, `execute`, `delivery-review`, `plan-review`).
- `AGENTS.md`, "What is where" (the bullet list from about line 240): line 244 `capabilities/` bullet; 245-246 `govkit/design.md` ... ; 262-266 `govkit/bin/` bullet listing `govkit.mjs` commands (266: "`items`, `item show` and `item drop`, `hand` and `hand wait`, `hold`, …"); lines 271-276 the sentence "Read `govkit/rules/capabilities.md` before writing a requirement… For the kit's own capabilities, the stages are `planning`, `execution`, `review` and `completion`, and the concerns that hold at every stage are `authority`, `model-selection`, `owner-approvals`, `records` and `research`." A new `sessions` is a concern (it holds at every stage: planning, execution, review, completion), so it would be added to that list at 275-276. `AGENTS.md` does not list `launch.mjs` or `hand.mjs` by name (grep).
- `capabilities/` today: authority, completion, distribution, execution, model-selection, owner-approvals, planning, proportion, records, research, review (11 files; no `sessions.md`). `govkit/rules/capabilities.md` rule 0 (line 11) is "Stage or concern".
- Not listed anywhere found: a list of `bin/lib/*.mjs` files (grep for `launch.mjs` in `AGENTS.md`, `design.md`, `needs.md` finds none); `trace.md` names files in its rows only.

## Repository surfaces
- `plans/session-orchestration/plan.md` — the approved Meaning; read first. exists. Note: `git status` shows `plans/session-orchestration/` as untracked in this worktree at the time of the run (inferred: the plan was not committed on this branch yet).
- `govkit/bin/lib/action.mjs` — `routeRun` (698), `nextOf` (207), `handedWork` (306), `planNeedsFresh` (604), `checkIndependent` (612), `usageTrailers` (643), `autoStart` (689), `carryStart` (1202), `openRun` (1286). exists.
- `govkit/bin/lib/deliver.mjs` — `needsFresh` (256), `whoReviews` (277), `checkFor`, `reviewBase` (24). exists.
- `govkit/bin/lib/hand.mjs` — `handRun` (260), `handPlanningOn` (370), `handWait` (446), `status` (527), `retryLine` (445). exists.
- `govkit/bin/lib/complete.mjs` — `removeChange` (368), `finish` (386), `publishAlways`. exists.
- `govkit/bin/lib/integrate.mjs` — `cleanup` (166). exists.
- `govkit/bin/lib/launch.mjs` — `launcherFor` (36), `run`/`runJson` (71, 79), `renameSession` (115), `startWorker` (133), `workerState` (178), `sessionNow` (204), `lastWords` (216), `usageOf` (232), `archiveWorkspaces` (246). exists.
- `govkit/bin/lib/target.mjs` — `planCheckout` (34), `updateStart` with its lock (58-77), `ensureExcluded`. exists.
- `govkit/bin/lib/record-cmd.mjs` — `receive` (584), `gate` (601). exists.
- `govkit/bin/lib/session.mjs` — `heldBy`, `remember` (the session's memory file). exists.
- `govkit/bin/lib/paths.mjs` — `HAND` (6). exists.
- `govkit/bin/govkit.mjs` — the dispatcher. exists.
- `govkit/bin/lib/watch.mjs` — missing (to be new).
- `capabilities/sessions.md` — missing (to be new).
- Cards, rules, docs, standards texts listed in point 5. exists.
- Tests: `tests/govkit/launch.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-shared.mjs`, `usage.test.mjs`, `hold.test.mjs`, `deliver.test.mjs`, `action-intent.test.mjs`, `complete-merge.test.mjs`. exists.

## External sources
none needed: the repository answers the questions.

## What this changes
Facts the tasks can rely on (no recommendation made):
- A route that starts a reviewer has a ready seam: `autoStart(..., {any:true})` already starts the next action from `hand` (279). For the delivery review, `needsFresh` needs a mechanical check at the HEAD it reads; the only code that makes one is `startRun` for `delivery-review` (408), and the route `delivered` has none, so the "fresh review due" answer after `delivered` has to come from that start (or `checkFor`) at the new HEAD. For the plan review it needs only the ledger and plan text (`planNeedsFresh`).
- `hand.json` has no field for the handing session, and the Paseo session id is read only from `env.PASEO_AGENT_ID` (five places in `action.mjs`, two in `hand.mjs`, one in `launch.mjs`); `session:` in records is a different id (`GOVKIT_SESSION`/`PI_SESSION_ID`).
- Hand folders sit in the worktree after `open` and in the primary before it, and are deleted with the worktree by `cleanup` (integrate.mjs:180). The "close every worker session" step must read them before `removeChange` step 3 (complete.mjs:373); the non-bare `withdrawn` route is a second place (action.mjs:1088-1093).
- `handWait` has no lock round `hand.json` or the draft writes; `taking` is written and never read. Two takers can both append on the non-review path if both read the draft before either writes. The plan's "take-in by one taker at a time" needs a new lock; the only lock now is `updateStart`'s `.start.lock`.
- `--wait` appears in 8 code strings and 5 documents/cards (point 5), and 7 test assertions in 4 files pin printed `--wait` or `hand wait` text (point 6). The tests that pin `--wait` in printed commands are `action-intent.test.mjs:609`, `hand-rereview.test.mjs:271`, `deliver.test.mjs:394` (change with the route and start texts); `hand-packets.test.mjs:51`, `:189`, `:333`, `:350`, `:408`, `:434` pin `hand wait` text that the plan keeps (`--wait` stays for hosts that cannot wake a session).
- No test covers archiving at `accepted`; the withdrawn route and `archiveWorkspaces` are covered.
- Cutting into tasks of at most eight steps (inferred from the sizes): `launch.mjs` plus its tests (`launch.test.mjs`, 2.2 s) is separable from `hand.mjs`/watcher; the `action.mjs` route change is separable; `complete.mjs` plus `hand` records is small; docs/trace/needs/AGENTS are separable. The slow files are `hand-packets` (57 s), `hand-rereview` (38 s), `deliver` (69 s), `action-intent` (35 s), `complete-merge` (83 s); none is near 10 minutes.

## Not checked
- The text of `govkit/docs/hand-over.md` lines 76-118 and 150-395 beyond the lines grepped (packets, roles, models, planning handed on); `govkit/docs/ratings-policy.md` beyond line 595; the full text of `cards/delivery-review.md:73`.
- Whether the import cycle `action.mjs → hand.mjs` loads: inferred from the module tops, not run.
- The two-taker behaviour of `handWait`: inferred from the code, not run (no test does it; the plan says a test is to be written).
- The exact `r.to` of `plan written` and `delivered` (set from the card's routes via `framework.mjs`, not read here).
- What `govkit measure`, `usage.mjs` and `models.mjs` print about workers; not relevant to the question.
- The live Paseo behaviour (research entry 30 holds it).
- The tests of `check-route`, `follow-up`, `models`, `hold` for other `hand` text beyond the grep for `--wait`, `hand wait`, `Then: govkit`, `hand it again`.

## Supersedes
none

---

entry: 33
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 8bde219f4
summary: Which repository surfaces relate to the move helper's reading of a spec's scenario lines and to its test of whether a change branch holds unfinished work, and what do they do now?
concerns: move-helper-fixes
status: open

## Question
Which repository surfaces relate to this work, and what does each do now? The work is two fixes to the move helper (`.agents/skills/move-from-old-kit/move.mjs`, tests `tests/govkit/move-from-old-kit.test.mjs`).

(a) Dividers. The survey calls a spec unreadable when a `---` line sits inside a scenario ("text in a scenario that is not a bold WHEN, THEN, AND or GIVEN line"). Find the function that reads a spec, with lines: which lines it accepts inside a scenario, inside a requirement and between them; where the problem is raised; what the rewrite does with each accepted line (is a blank line kept or dropped, so what would become of a skipped `---`); every test that pins this; every text (SKILL.md, `capabilities/distribution.md` requirement R5 and its scenarios, `govkit/docs/`) that says what the move refuses in a spec.

(b) Branches. A change branch (`change/…`) with commits not on the default branch counts as in flight (`ahead`, about line 208), and one with none is deleted at the finish (about line 610). List every read of `ahead` with what it decides (in-flight list, the survey's line, rename to the old prefix, deletion, parked follow-ups, any refusal), the exact refusal text or texts that a branch counted as unfinished leads to and what each tells the owner to do, every test that pins these, and every text that describes them. Read the follow-up `bin/govkit follow-up show the-move-helper-treats-a-branch-holding-20261207` and `govkit/audit/log-review-20261207-moves.md` for what happened in adr-production.

The decisions served: what the item says the helper does with a divider (and whether anything but the reader must change), and which reads of "unfinished" must change together so that a branch is never both counted as finished and holding work.

## Where to look
The repository at the present commit: the helper, its tests, the skill's SKILL.md, `capabilities/distribution.md`, `govkit/docs/`, `govkit/audit/`, the follow-ups, and `git log` of the helper for why the branch test and the scenario reader are as they are. Nothing outside the repository.

## Budget and stop
About 20 minutes. Stop when each of (a) and (b) is answered with function names and line numbers and the tests and texts are listed. Do not propose a design.

## Handed to
A worker: it is fact-finding across one long file, its tests and several texts, more than a glance.

---

entry: 34
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 8bde219f4
summary: In dagster-etl and adr-production, what exactly would change if the helper skipped divider lines and tested a branch by its content: which specs clear, what stays refused, and what the stopped branch holds?
concerns: move-helper-fixes
status: open

## Question
What do the two real projects show? Read-only: write nothing in `/home/ubuntu/Dev/dagster-etl` or `/home/ubuntu/Dev/adr-production` (an agent is at work in dagster-etl); the helper's `survey` writes nothing and may be run.

(a) dagster-etl. The saved survey is `/tmp/rev7/survey-dagster.txt`, section "THE MOVE CANNOT REWRITE". For each spec listed there: how many problem lines are a `---` divider and how many are something else, and so which specs would be readable if dividers were skipped and which lines would remain (expected: dagster-cli-operations, dax-concurrent-extraction, dax-query-component and sync-parallelization clear; file-resolver-sharepoint keeps a few). For the dividers, open the spec files and say where each kind sits: after a scenario's last line and before the next `###` or `####` heading, between requirements, or in the middle of a scenario's steps or of a requirement's text. Note any other form of divider line (`***`, `___`, more than three dashes, trailing spaces) and any `---` that is not a divider (front matter at the top of a file, a table row).

(b) adr-production. Which `change/…` branch stopped the move, what commits it has that the default branch lacks (`git log --oneline <default>..<branch>`), whether its content differs from the default branch (`git diff --stat <default>...<branch>` and `git diff --stat <default> <branch>`), and whether a merge of it into the default branch would change anything (`git merge-tree`). Say the same for every other `change/…` branch in both projects that the survey counts as unmerged, so we know how many real cases each candidate test would treat differently.

The decisions served: whether skipping dividers is enough for the five specs, where a divider may be skipped safely, and which branches a content test would release.

## Where to look
The two projects' checkouts and `/tmp/rev7/survey-dagster.txt`; `govkit/audit/log-review-20261207-moves.md` in this repository. Nothing outside.

## Budget and stop
About 20 minutes. Stop when each spec and each unmerged branch has its line in a table.

## Handed to
A worker: it is counting and running read-only git commands in two other projects.

---

entry: 35
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 8bde219f4
summary: What are the established ways in git to tell that a branch holds no work the default branch lacks, and where does each give a wrong answer?
concerns: move-helper-fixes
status: open

## Question
What are the established ways in git to decide that a branch holds nothing the default branch lacks, when counting commits (`git rev-list --count default..branch`) says it does? Candidates to compare: counting only non-merge commits (`--no-merges`); `git cherry` / `git log --cherry-pick --right-only` (patch equivalence); an empty three-dot diff (`git diff default...branch`); a trial merge that changes nothing (`git merge-tree --write-tree` giving the default branch's own tree); comparing trees directly. For each: what it says for (1) a branch holding only a merge commit of the default branch, (2) a branch that was squash-merged, (3) a branch that was rebased and merged, (4) a branch whose only commit was later reverted on the default branch, (5) a branch with real unmerged work, (6) a merge commit that carries hand-made changes (an "evil merge"); and the git version each needs.

The decision served: the helper deletes a branch it counts as merged, in another project, so the test chosen must never say "nothing" for a branch with real work (cases 5 and 6). The answer picks the test and tells us which cases must stay with the owner.

## Where to look
Git's own documentation (git-cherry, git-merge-tree, git-diff, git-rev-list, git-branch `--merged`), and how one or two established tools decide a branch is safe to delete after a squash merge (for example `git branch -d`'s own rule, and a known branch-cleanup tool). A short look: name the practice with its source and date. The git version on this host (`git --version`).

## Budget and stop
About 20 minutes. Stop when the table of tests against the six cases is filled, each cell from the documentation or tried in a throwaway repository under `/tmp`.

## Handed to
A worker: it is outside reading and small trials, and needs no judgment of the plan.

---

entry: 36
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a253b0-1fe7-72a8-ae47-a0ae198a2f32
authority: none needed
base: 8bde219f4
summary: A divider is raised only by the spec reader's scenario branch (move.mjs line 83) and the reader alone needs to change; "unfinished" is read in seven places off one number (`ahead`, line 208), a merge-only branch is the single real case, and merge-tree against the default branch's tree is the one test that never says "nothing" for real work.
concerns: move-helper-fixes
answers: 1, 2, 3
outcome: answered

## Answer

All line numbers are in `.agents/skills/move-from-old-kit/move.mjs` at 8bde219f4 (667 lines). The follow-up and the log review quote line 170 and line 314; those are the same code, now at 208 and 405.

### Question 1 (a): dividers

**Observed**
- `readSpec(name, text)` (lines 39-89) is the reader. It splits on `\n` after turning `\r\n` into `\n`, and runs a mode machine: `purpose`, `req`, `scen`.
- Line order of the tests inside the loop (lines 59-84):
  - `## Purpose` and any other `##` heading close the scenario and set the mode. A `# ` title is ignored (58-60).
  - `### Requirement:` opens a requirement and sets mode `req` (61-67). A duplicate title is a problem (65).
  - `#### Scenario:` opens a scenario and sets mode `scen` (69-73). A scenario outside a requirement is a problem (71).
  - Any other heading `#`..`######` is a problem: "the heading … is not one the move reads" (74).
  - Mode `purpose`: every line is kept in `purpose` (75). A `---` here would be kept as text in the purpose.
  - Mode `req`: every line, blank or not, goes to `req.prose` (76). It becomes the requirement's sentence, with leading and trailing blank lines trimmed (86). A `---` here would be kept inside the sentence.
  - Mode `scen` (77-83):
    - A blank line only sets `part = null` (78).
    - A bold `- **WHEN|THEN|AND|GIVEN**` line starts a part (79-80).
    - Any other bullet line is a problem: "a scenario line that is not a bold WHEN, THEN, AND or GIVEN" (81).
    - A non-bullet line while `part` is set is appended to that part's text (82).
    - A non-bullet line while `part` is null is the divider problem (83): "text in a scenario that is not a bold WHEN, THEN, AND or GIVEN line".
- `closeScenario` (42-56) raises three more problems: an AND before any WHEN, THEN or GIVEN (50), no WHEN (53), no THEN (54).
- Why a `---` is refused: in a spec the scenario's last bold line is followed by a blank line, which sets `part = null` (78), and then the `---`. The mode stays `scen` until the next `###` heading. The `---` therefore reaches line 83.
- The problems come back from `readSpec` into `S.specs[].problems` (line 206), then `S.unreadable` (237). The survey prints them under "THE MOVE CANNOT REWRITE …" (257). `refuseUnreadable` (350) throws the stop `unreadable-spec`: "the move cannot rewrite <file> (<first problem>). Deal with it (the survey lists every problem), then run this again." The tests (213-217) show `check`, `apply` and `finish` each refuse with it.
- What the rewrite does with a line: `readSpec` keeps only `when`/`then` (`closeScenario` 44-52). `capabilityText` (509) writes only `- WHEN …` and `- THEN …` per scenario, and the requirement's `sentence`.
  - A blank line in a scenario is dropped (78 sets `part = null`, nothing is stored).
  - A skipped `---` would add nothing to the output, as long as it is skipped in mode `scen` after a blank line.
  - Consequence: skipping in mode `scen` alone changes no output. Skipping in mode `req` or `purpose` would not be a skip unless the reader said so, because those modes store every line.
- Where a `---` would NOT be refused today, and so is silently kept (observed from the code, not a case in the two projects):
  - after a bold line with no blank line between (82 appends "---" to that part's text; in Markdown that pair is also a setext heading);
  - in a requirement's prose or the purpose (76, 75).
- Only `readSpec` has to change for the reader fix. The survey (206, 237, 257), `refuseUnreadable` (350) and `capabilityText` (509) are fed by it and need no change.

**Tests that pin the reader** (`tests/govkit/move-from-old-kit.test.mjs`, 473 lines):
- Line 211-212: `readSpec('odd', …)` with `- **MAYBE** b` and a scenario without THEN. Two problems; the first matches `/not a bold WHEN, THEN, AND or GIVEN/`.
- Lines 213-217: a project with an odd spec (AND before any WHEN). The survey lists it under "THE MOVE CANNOT REWRITE …"; `check`, `apply` and `finish` all refuse with `unreadable-spec`.
- No test has a `---`, a `***`, or a blank-then-prose line inside a scenario. The test fixtures (lines 24-80) hold no divider.
- The main fixture specs are read in the survey tests (about 190-200), the proposal tests and the apply tests, but none pins the scenario-line rule beyond 211-217.

**Texts that say what the move refuses in a spec**
- `.agents/skills/move-from-old-kit/SKILL.md` line 209, the error table row `unreadable-spec`: "a spec has a scenario line other than bold WHEN, THEN, AND or GIVEN, or a scenario without a WHEN or a THEN (the survey names each) | deal with that spec (the owner's decision), then start again". This is the only text that says it in words. It does not say that headings other than Requirement and Scenario, a repeated requirement title or a scenario outside a requirement are also refused (lines 59-74, 65, 71); the row is already incomplete.
- SKILL.md lines 183-184 say GIVEN and AND lines are carried into WHEN or THEN, every scenario kept.
- `capabilities/distribution.md`, requirement R5 "A project on the old kit can be moved to govkit (R5)" (line 109). Its eight scenarios (Changes in flight, Specs become capabilities, Specs that are better regrouped, A spec that looks out of date, History is kept, Unfinished wants, The old kit is replaced, Places that call the old kit, plus The report) say nothing about what a spec must look like to be read. No requirement text needs to change for the divider fix.
- `govkit/docs/` (all files), `govkit/design.md`, `govkit/trace.md`, `README.md`: nothing about the spec format or the unreadable refusal. `govkit/trace.md` line 37 only lists the skill as serving R5.
- Source comment, line 37-38 of the helper: "whose lines are bold WHEN, THEN, AND or GIVEN" and the GIVEN/AND carrying rule.

### Question 1 (b): branches

**Observed: every read of `ahead`** (set once, line 208: `Number(rev-list --count <default>..<branch>)`, 0 on a git failure, so a failed git call counts as merged):

| Line | What it decides |
|---|---|
| 208 | sets `ahead` for each `change/*` branch. It also sets `worktree`. |
| 211 | `S.inFlight`: a branch with `ahead > 0` is a change in flight (name = the part after `change/`). A change folder under `openspec/changes/` (not archive) is in flight on its own (210); the branch only adds `branch`. |
| 260 | survey line per branch: `<n> commit(s) not on <default>` or `merged into <default>` (+ worktree). |
| 414 | check: for a branch with `ahead > 0`, refuse if `old-kit/<name>` already exists: "the branch old-kit/<name> already exists, so change/<name> cannot be renamed to it". |
| 467-468 | the ask text. `gone` (ahead 0) is printed "Branches to be deleted (N), already merged into <default>, so they hold nothing it does not (the report gives each last commit, so it can be made again)"; `branches` (ahead > 0) "Branches to be renamed (N), not merged into <default>, kept unchanged so that govkit does not mistake them for its own changes". |
| 607 | parked follow-ups (`finish`): `kept = branches.some(ahead > 0 && name === change/<c.name>)`. Kept: summary gets " (branch old-kit/<name>)" and the body says "Its work is unchanged on the branch old-kit/<name> (formerly change/<name>)". Not kept: "It has no unmerged branch". |
| 609-611 | `finish` loop: `ahead === 0` runs `git branch -D <branch>` and logs the last commit (line 572 `lastCommit`); otherwise `git branch -m change/<n> old-kit/<n>`. This is the deletion. |

The report's line (620) says "Branches deleted, already merged into <default>"; the undo text (621) says to make each deleted branch again at its last commit. Line 621 is what lets a deletion be undone.

**Refusal texts a branch counted as unfinished leads to** (all `check-refused`, built in `problemsOf`, lines 402-415; they are lines the owner reads in the stop):
1. Line 403: "the change in flight <name> is neither finished nor parked in the proposal" (no line for it in "## Changes in flight"). The only exit is a parked line (below), because "finished" is refused.
2. Line 405: "the change <name> is still in flight (<branch or folder>); it is not finished: park it with the owner's words, or finish it under the old kit first". This is the text that tells the owner what to do, and it names no way for a branch that only holds a merge commit.
3. Line 406: "the change <name> is parked with no owner words (\"owner: \\"…\\"\")".
4. Line 407: "the parked change <name> names no capability of the proposal (or new) after \"for:\"".
5. Line 411 (the reverse): "the proposal names a change \"<name>\" that the survey does not show in flight". A proposal that parks a merge-only branch would pass today and would be refused here if the reader of `ahead` changed alone.
6. Line 414: the old-kit rename collision (above).
7. Line 415 (not about `ahead`): a `change/` branch held by a worktree: "remove that worktree first (git worktree remove <path>)". This holds regardless of `ahead`.
The follow-up's word "a refusal that names no way out" matches 2 above: it says park or finish, and a parked merge-only branch files a follow-up "Finish the parked change" for work that is not there (607).

**One reading must not split.** A branch with `ahead === 0` is both deleted (610) and, if its change folder is still under `openspec/changes/`, still in flight by folder (210), so it would be asked as "neither finished nor parked" while `finish` would delete its branch. A branch with `ahead > 0` is renamed (610), counted in flight (211), blocks the proposal until parked (403/405), and a parked one gets "(branch old-kit/…)" (607). Moving the test of "holds work" must therefore move lines 211, 260, 414, 467-468, 607 and 610 together; as written all seven read `ahead` or its inverse independently, so a new field (say `holdsWork`) set at 208 and read at those seven is the single change.

**Tests that pin these** (`tests/govkit/move-from-old-kit.test.mjs`):
- Fixture (lines 98-103): `change/merged-one` made with `git branch` (a plain pointer at main, ahead 0) and `change/open-one` with one real commit adding `src/more.py` (ahead 1). No merge-commit-only branch exists in any fixture.
- 196-197: `S.inFlight` is `[live-one (folder), open-one (branch)]`, and `S.branches` is `[[merged-one, 0, null], [open-one, 1, null]]`.
- 202 and 257-258: a branch held by a worktree is refused.
- 228: the ask text has "Branches to be deleted (1) … change/merged-one (last commit <40 hex> " and "Branches to be renamed (1) … change/open-one → old-kit/open-one".
- 243-245: the refusals "change in flight open-one is neither finished nor parked", "change open-one is still in flight", "open-one is parked with no owner words".
- 330, 354, 382: `git branch -f change/merged-one main` to keep the fixture's merged branch merged.
- 415-436: `finish` deletes the merged branch, renames the open one, the open one keeps its commit and `main..old-kit/open-one` count stays 1.
- 445: the parked follow-up "Finish the parked change open-one (branch old-kit/open-one)".
- 454-455: the report lines "Branches deleted, already merged into main (1)", "Branches renamed (1)", and the undo text (`git branch -m old-kit/open-one change/open-one`; making each deleted branch again at its last commit).
- 463: after a refused finish "nothing was done" (the branches are intact).
- Nothing pins the refusal wording for a merge-only branch, because none exists in the tests.

**Texts that describe them**
- `.agents/skills/move-from-old-kit/SKILL.md`:
  - line 33-34: survey lists "every `change/` branch (merged or not, and any worktree that holds one)";
  - lines 70-72: `finish` "deletes each `change/` branch already merged into the default branch (the report gives its last commit), renames every other one to `old-kit/<name>`";
  - lines 103-105 and 108-109: a change in flight is parked or finished under the old kit; "A change cannot be 'finished' while the survey still shows it";
  - lines 196-199: `finish` "deletes each `change/<name>` branch whose tip is already in the default branch's history" and renames every other. This differs from line 70 and from the code: a merge commit of the default branch is not "in the default branch's history", so this wording is true of the code and the follow-up's case is exactly its edge;
  - line 211: the `check-refused` row names the branch held by a worktree and an existing `old-kit/<name>`; it does not name the "neither finished nor parked" refusals;
  - lines 226-227: the undo recipe (rename back; make each deleted branch again).
- `capabilities/distribution.md` R5 scenario "Changes in flight" (line 112-114): "WHEN a project has a change in flight under the old kit; THEN the move lists it and does not start until it is finished, or the owner says to park it". The scenario does not define "in flight". The R2/R3 scenarios "A leftover branch" (line 82) concern update, not the move.
- The helper's own ask text (468-469), quoted above, and its report text (620, 621).
- The follow-up (`bin/govkit follow-up show the-move-helper-treats-a-branch-holding-20261207`; status open, owner's words "1"): "the helper counts commits ... line 170 (ahead > 0)"; approach "Compare content against the default branch instead of counting commits; say in the refusal what the owner can decide".
- `govkit/audit/log-review-20261207-moves.md`, lines 30, 122, 189-191 and 249: adr-production, 13:42:24, `check-refused`: "the change in flight glossary-file-name-matching is neither finished nor parked". The branch is "one commit ahead" and the commit is only a merge of main with no file difference; the planner found the reason by reading the helper (13:40:33) and needed the owner's yes to a deletion; the log says the message does not tell the owner a no-difference branch can never be "finished", and the other message (now 405) says "park it or finish it under the old kit", which fits neither. Fix noted: "compare content (tree difference against main)". The log's Not-filed list (line 185) says the refusal itself has no follow-up of its own.
- Git history: `git log` on the helper shows four commits (`9186ffdac`, `22e2ec6d6`, `f4793de28`, `73d50266f`); `git log -S` on both the `rev-list --count` read and the "not a bold WHEN, THEN, AND or GIVEN line" message points to `73d50266f` only. So both behaviours are original, not a later decision with a recorded reason. I found no text that says why commits were counted rather than content.

### Question 2: the two real projects

**Observed (dagster-etl).** I ran the helper's `survey` on `/home/ubuntu/Dev/dagster-etl` now and compared it with `/tmp/rev7/survey-dagster.txt`: the "THE MOVE CANNOT REWRITE" section is identical. dagster-etl has 72 specs; 5 contain a divider-form line and every one of those is in the list. No other spec holds one. (A `git status` there showed nothing to report in the specs; I wrote nothing.)

| Spec | Problem lines | `---` dividers | Other problems | Readable with dividers skipped? | What remains |
|---|---|---|---|---|---|
| `dagster-cli-operations` | 2 | 2 (59, 84) | 0 | yes | |
| `dax-concurrent-extraction` | 6 | 6 (32, 50, 64, 75, 110, 135) | 0 | yes | |
| `dax-query-component` | 6 | 6 (24, 38, 52, 70, 85, 104) | 0 | yes | |
| `sync-parallelization` | 2 | 2 (29, 46) | 0 | yes | |
| `file-resolver-sharepoint` | 8 | 7 (23, 40, 173, 309, 326, 339, 360) | 1 | no | line 434 (427 once the dividers are removed): `- **OR** the runtime uses the log's UTC heartbeat …` in scenario "Correlated run-log freshness is observed", a bullet that is not WHEN/THEN/AND/GIVEN |
| `canonical-publication-admission` | 10 | 0 | 10 (lines 90-99) | no | one paragraph of requirement text ("The selected-work/output/materialization model SHALL define …") that follows the last scenario's bullets after a blank line, so the reader still sits in the scenario |
| `optimize-etl-protocol` | 8 | 0 | 8 | no | `### H-0` … `### H-7` headings |
| `perf-optimization-log` | 1 | 0 | 1 | no | `### Entry schema` heading |

The totals: 23 divider lines in 5 specs, 1 other problem line in one of those 5, and 19 problem lines in 3 specs the divider fix does not touch.

I tested this by running `readSpec` (read only) on each spec with its `---` lines filtered out of the text: the four specs give 0 problems; `file-resolver-sharepoint` gives 1 (the OR line); the other three give the same 10, 8 and 1. The requirements, sentences and scenarios of the specs that were already readable are identical with and without the filter, so a skip does not change anything for them (script `/tmp/q2work/strip.mjs`).

**Where the dividers sit** (script `/tmp/q2work/dividers.mjs`): all 23 are the plain three-dash line `---` with a blank line before and after, placed after the last bullet (or the last continuation line of a bullet; two in `dax-concurrent-extraction` follow tab-indented continuation lines, 110 and 135) of the last scenario of one requirement and before the next `### Requirement:` heading. None is in the middle of a scenario's steps, none is in a requirement's text, none sits before a `####` heading, none follows a bullet without a blank line. No `***`, `___`, longer dash line, indented or trailing-space divider exists in any dagster-etl spec (searched all 72), no front matter at line 1 and no table row `|---|` in the five specs (the grep for lines starting with `|` is 0 in each).

**Observed (adr-production).** Its survey now lists nothing under "THE MOVE CANNOT REWRITE": no spec is unreadable. The move stopped on a branch, not a spec.

**Branches** (`<default>` is `master` in dagster-etl, `main` in adr-production; `merge-tree` is `git merge-tree --write-tree <default> <branch>`, "same" means its tree is the default branch's tree; git 2.43.0):

| Project · branch | ahead | non-merge commits | Content vs default (3-dot / 2-dot) | Merge would change anything? | Real work? |
|---|---|---|---|---|---|
| adr · `change/glossary-file-name-matching` (survey: 1 commit not on main; the stopper) | 1 | 0 (one merge commit `4230fb0`, parents `d8efbee` and `4635986` = main's tip: "merge main: OSGK v2.5.8 upgrade") | 3-dot empty; 2-dot empty; branch tree = main tree | no (same tree) | none |
| adr · the other 5 `change/*` (cover-letter-dates-and-postscripts, glossary-names-and-validation-search-detail, package-assembly-qa-filing, recipient-list-template-fidelity, single-batch-utility) | 0 | 0 | 3-dot empty; 2-dot differs only because main moved on (93-202 files) | no (same tree) | none; survey already says merged |
| dagster · `change/report-only-ci` (1 commit not on master) | 1 | 1 (`c398161e4` "complete: record first master run for report-only-ci (task 6.4)") | 3-dot: 1 file, +23 lines (`…/2026-11-18-report-only-ci/evidence/ci-run.md`); 2-dot: 10777 files (the branch is 3248 commits behind) | yes (tree differs from master's) | yes: one evidence file; `git cherry` says `+` |
| dagster · `change/naming-valuation-dashboard-release` (44 commits not on master, held by the worktree `/home/ubuntu/.paseo/worktrees/2hj0i1kf/naming-valuation-dashboard-release`) | 44 | 44 | 3-dot: 359 files, +21835/-266 | yes | yes; `git cherry` gives 43 `+` and 1 `-` |
| dagster · the other 13 `change/*` | 0 | 0 | not examined branch by branch; the survey counts them as merged and `ahead` is 0 | n/a | n/a |

I did not run merge-tree etc. for the 13 dagster branches counted as merged: they are already merged under both tests (ahead 0 means every commit is in master, so each content test also says nothing).

Three branches in the two projects are counted as unmerged: adr 1 (the merge-only branch) and dagster 2 (report-only-ci, naming-valuation-dashboard-release). A content test (3-dot diff, tree compare against the default's tree, or merge-tree) releases exactly 1, the adr merge-only branch; the two dagster branches keep their rename or park under every candidate test.


### Question 3: how to tell a branch holds nothing the default branch lacks

**Trial.** One throwaway repository, `/tmp/q3repo`, built by `/tmp/q3work/trial.sh` on git 2.43.0 (the host's version). Each cell below is from that run, plus the two extra checks marked (x). "Says nothing" = the test reports that the branch holds nothing the default branch lacks. The cases: (1) merge-only branch (the default branch moved on after the merge); (2) two commits squash-merged; (3) one commit cherry-picked (rebased) onto the default branch, which then moved on; (4a) one commit squash-merged then reverted on the default branch; (4b) one commit merged with a merge commit, then reverted on the default branch; (5) one real unmerged commit; (6) a merge of the default branch that carries a hand-made file (`evil.txt`).

| Test | 1 merge-only | 2 squash | 3 rebased | 4a squash, reverted | 4b merged, reverted | 5 real work | 6 evil merge |
|---|---|---|---|---|---|---|---|
| `rev-list --count D..B` (the helper now) | 1: work (wrong) | 2: work (wrong) | 1: work (wrong) | 1: work | 0: nothing | 1: work | 1: work |
| `rev-list --count --no-merges D..B` | 0: nothing (right) | 2: work (wrong) | 1: work (wrong) | 1: work | 0: nothing | 1: work | **0: nothing (WRONG, hides the hand-made file)** |
| `git cherry D B` / `log --cherry-pick --right-only` (per-commit patch equivalence; counts `+`) | 0: nothing (right) | 2 `+`: work (wrong; squash is not matched commit by commit) | 0: nothing (right) | **0: nothing (WRONG, the patch is in D's history although reverted)** | 0: nothing | 1 `+`: work | **0: nothing (WRONG: merge commits are skipped)** |
| `git diff --quiet D...B` (3-dot, branch against the merge base) | empty: nothing (right) | CHANGES: work (wrong) | CHANGES: work (wrong) | CHANGES: work (right to be careful) | empty: nothing | CHANGES: work | CHANGES: work (right) |
| `git merge-tree --write-tree D B` first line equals `D^{tree}` | same: nothing (right) | same: nothing (right) | same: nothing (right) | DIFFERS: work (right: a merge would bring it back) | same: nothing | DIFFERS: work | DIFFERS: work (right; x: still DIFFERS after the default branch moved on) |
| `B^{tree}` equals `D^{tree}` (tree compare) | differ: work | differ: work | differ: work | differ: work | differ: work | differ: work | differ: work |
| synthetic squash plus `git cherry` (git-trim / git-delete-squashed: `git cherry D $(git commit-tree B^{tree} -p $(git merge-base D B) -m _)`) | `+` (empty patch counts as `+`, so it keeps a merge-only branch) | `-`: nothing (right) | `-`: nothing (right) | **`-`: nothing (WRONG, same reason as cherry)** | `+` | `+`: work | `+`: work (right) |

Notes on the cells:
- The tree compare is true only when the branch tip's tree equals the default's tip tree: it says "nothing" only when the default branch has not moved, so it releases the adr case only because main had not moved after the merge (adr: the branch tree equals main's tree, observed). In every case here where the default branch had moved on after the branch (cases 1, 3), it says "work".
- `merge-tree`: exit status 0 is a clean merge, 1 is conflicts; with conflicts the first line is still a tree oid, followed by the conflicted file entries (x: squash of a line, then the default branch edited the same line later: exit 1, output lists `f.txt` at stages 1 and 2). A test must therefore require exit 0 AND tree equality, and an exit 1 is "work or owner decides", never "nothing". It does not touch the index or working tree and writes only objects.
- 4a and 4b are the only cases where a patch-equivalence test and a merge test disagree. In 4a a revert on the default branch is a deliberate choice that the owner may have wanted, but a merge would bring the work back, and the helper deletes the only copy; that is why it must stay with the owner.
- `git branch -d` (git's own rule, observed in the trial): refused for 1, 2 and 3 ("the branch 'c1' is not fully merged"); it accepts only a branch whose tip is reachable from upstream or HEAD, so it frees 4b only. `git branch --merged D` lists the same set (ahead 0).

**Git versions**: `git merge-tree --write-tree` needs 2.38 (commit `1f0c3a29`, "merge-tree: implement real merges"); `git cherry`, `git diff A...B`, `git rev-list --no-merges`, `git commit-tree` and `git cherry --cherry-pick` are old (long before 2.30). The host's git is 2.43.0.

**Observed practice:** the two branch-cleanup tools found use "in `git branch --merged`" first and, for a squash merge, the synthetic-commit-plus-`git cherry` test. See External sources.

**Inferred, not tried:** nothing found says a test of "tree difference" has a case where the 6 cases hide real work other than the ones in the table. The only way I can see merge-tree reporting "same tree" for real work is work whose every change the default branch already has in identical form (cases 2 and 3), which is not work the branch lacks.

**What must stay with the owner (from the trial):** any exit 1 from merge-tree; any DIFFERS; and any case where the answer rests on `git cherry` alone (4a, 6), because patch equivalence calls reverted work and a hand-made merge change "nothing". Cases 2 and 3 are the only ones merge-tree releases that the commit count does not, besides 1, and each of them also needs the owner to see the last commit (the report already gives it).

**Confidence and limits:** the table is from one repository with one instance of each case (a small repo, not a corpus); git 2.43.0 only; the two projects add one real instance of case 1 (adr) and two of case 5 (dagster).

## Repository surfaces
- `.agents/skills/move-from-old-kit/move.mjs` (667 lines): exists. `readSpec` 39-89 (scenario branch 77-83, closeScenario 42-56); `ahead` set 208; read at 211, 260, 414, 467-468, 607, 610; refusals 402-415; `refuseUnreadable` 350; survey text 257, 260; ask text 468-469; report text 620-621; `capabilityText` 509; `lastCommit` 572.
- `tests/govkit/move-from-old-kit.test.mjs` (473 lines): exists. Reader tests 211-217; branch tests listed above (196-197, 228, 243-245, 415-463).
- `.agents/skills/move-from-old-kit/SKILL.md`: exists. Lines 33-34, 70-72, 103-109, 183-184, 196-199, 209 (`unreadable-spec` row), 211 (`check-refused` row), 226-227.
- `capabilities/distribution.md`: exists. R5 at line 109; scenario "Changes in flight" 112-114; "A leftover branch" 82-84 (update, not the move).
- `govkit/docs/`, `govkit/design.md`, `govkit/PLAN.md`, `govkit/needs.md`, `README.md`: exists; no text on the spec format or the in-flight test. `govkit/trace.md` line 37: lists the skill as serving R5.
- `govkit/audit/log-review-20261207-moves.md`: exists; the adr-production story (lines 30, 122, 185, 189-191, 249).
- Follow-up `the-move-helper-treats-a-branch-holding-20261207` (open, for distribution): exists.
- `/tmp/rev7/survey-dagster.txt`: exists; the dagster survey the question names (unchanged against a fresh survey run).
- `/home/ubuntu/Dev/dagster-etl/openspec/specs/{dagster-cli-operations,dax-concurrent-extraction,dax-query-component,sync-parallelization,file-resolver-sharepoint,canonical-publication-admission,optimize-etl-protocol,perf-optimization-log}/spec.md`: exists (read only).
- `/home/ubuntu/Dev/adr-production` branches (`change/*`, six) and `/home/ubuntu/Dev/dagster-etl` branches (fifteen): exists (read only).
- Scratch files, not part of the repository: `/tmp/q2work/dividers.mjs`, `/tmp/q2work/strip.mjs`, `/tmp/q2-survey-dagster.txt`, `/tmp/q3work/trial.sh`, `/tmp/q3repo`.

## External sources
- git-merge-tree documentation, https://git-scm.com/docs/git-merge-tree (as fetched 2026-12-08, current docs): `--write-tree` performs a merge without touching index or working tree and prints the resulting tree; exit 0 clean, 1 conflicts. Commit `1f0c3a29da3515d88537902cd267cc726020eea5` "merge-tree: implement real merges" (git 2.38): "exit status of 0 (clean), 1 (conflicts present), anything else (merge could not …)".
- git-delete-squashed, https://github.com/not-an-aardvark/git-delete-squashed/ (page as read 2026-12-08; its date is not shown in what I read): deletes squash-merged branches with a synthetic commit of the branch's tree on its merge base and `git cherry`. The same method answers the Stack Overflow question https://stackoverflow.com/questions/43489303/ ("How can I delete all git branches which have been 'Squash and Merge' via GitHub?", the answer by Clay scored 149 in what I saw). Its open issue #12 (2020-06-16) says the `git cherry` test fails when commits were applied in more than one merge (stacked branches).
- git-trim (cpetersen/git-trim, https://github.com/cpetersen/git-trim, README as read): trims a branch when it is in `git branch --merged` (deleted with `git branch -d`), or by the same synthetic-commit-plus-`git cherry` test, or by a merged GitHub PR. Its date is not shown.
- Stack Overflow https://stackoverflow.com/questions/41946475/ "git: why can't I delete my branch after a squash merge?": `git branch -d` refuses a squash-merged branch; I confirmed that in the trial (`error: the branch 'c2' is not fully merged`).
- The git manual's own rule for `git branch -d` is not quoted from the documentation by me; I observed the behaviour in the trial only.

## What this changes
- **The decision on dividers.** For dagster-etl, skipping a `---` line is enough for four of the five specs (dagster-cli-operations, dax-concurrent-extraction, dax-query-component, sync-parallelization) and not for file-resolver-sharepoint (one `- **OR**` bullet) nor for the other three unreadable specs (a prose paragraph, eight `###` headings, one `###` heading). Every divider in the project sits between a requirement's last scenario and the next `###` heading with a blank line either side, so skipping only a bare `---` line (after blank-trimming) in scenario mode loses nothing and changes no output. Only `readSpec` has to change (a skip at about line 83, or before 78); the survey, the refusal and the rewrite need no change. Two edges the item may want to state: a `---` with no blank line before it is today absorbed into the bullet above it (82), and a `---` in a requirement's text or the purpose is today kept as text (75-76); the item says what it does with those.
- **Text to change with it:** only the `unreadable-spec` row of SKILL.md (line 209), which should say a divider line is not refused; and tests: one new `readSpec` case with a divider. R5 needs no new wording unless the owner wants the reading rule written down.
- **The decision on branches.** `ahead` is the one value behind seven reads (211, 260, 414, 467-468, 607, 610). A branch cannot be both counted finished and holding work unless these change together; a field such as "holds work" set at 208 and read at those places does that. SKILL.md lines 70-72 and 196-199 already describe two different rules ("already merged" and "whose tip is already in the default branch's history") and should be made one. The refusal at 405 should say what the owner can decide for a branch counted as unfinished (the log review and the follow-up ask for this); a branch that holds nothing needs none.
- **Which test.** Of the five tests tried, only the merge-tree test (exit 0 and the resulting tree equal to the default branch's tree) never said "nothing" for real work (cases 5 and 6) in the trial and also releases the squash and rebase cases (2, 3); `--no-merges` and `git cherry` both wrongly say "nothing" for the evil merge (6), and `git cherry` also for a reverted squash (4a). The cost: it needs git 2.38 or later and an exit-1 or differing tree must go to the owner.
- **Effect in the two real projects.** One branch (adr-production `change/glossary-file-name-matching`) would be released by any content test (3-dot, tree compare, merge-tree, or `--no-merges`); the two real dagster branches stay in flight or renamed; the other 18 `change/*` branches (5 in adr-production, 13 in dagster-etl) are already merged under the commit count.

## Not checked
- I did not read every call site of `refuseUnreadable` (350); I took the flow from the tests (213-217).
- I did not run the helper's test suite and did not change any file in this repository other than this result file.
- The 13 dagster `change/*` branches counted as merged: only the survey's status was used; the five merged adr branches were examined.
- I did not read the full text of the other 64 dagster specs for forms other than the divider-form line (my search covered `---`, `***`, `___`, longer dash runs and front matter only); the survey is the evidence that nothing else beyond the 8 listed specs is unreadable.
- Case 4 was tried with a single commit and a revert on the default branch only; a partial revert was not tried. The evil merge was tried with one added file only (not a change to an existing file's lines).
- I did not read git's `git-branch` or `git-cherry` manual pages for the cells; the behaviour was observed in the trial. Dates of the third-party tools were not shown in what I read.
- The `<default>` for the survey in dagster-etl is `master`; I took it as the helper does (`S.default`) and did not check how the helper chooses it.

## Supersedes
none

---

entry: 37
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8bde219f4
summary: Can Paseo's own heartbeat carry the repeat of a notice and the wake-up after a dead watcher or a restart, does a watcher process outlive the command and the turn that started it, and what does a send made with the recipient's own session variables do?
concerns: session-orchestration
status: open

## Question
The plan review of `plans/session-orchestration/plan.md` (ledger entry with route findings, findings 1, 2 and the notes; read them first in `plans/session-orchestration/ledger.md`) found that research entry 30 did not look at three things Paseo 0.20.1 offers. Tried live on this host, with throwaway sessions only, answer:

1. Heartbeat (`paseo heartbeat create <prompt> --cron … --max-runs <n> --expires-in <d>`, `update`, `delete`; "Manage this agent's heartbeats"). Whose heartbeat is it: can a plain process or a command run inside session A create one for session A (by the session variables in its environment), and can it create one for another session B? What is the shortest cadence? When it fires: to an idle session (does it start a turn), to a session in the middle of a turn (does it wait, steer or interrupt; do firings pile up), to an archived session (does it revive it), and to a session that is waiting on a question it asked its user? Does `--max-runs` stop it, does `delete` stop it at once, can a process that is not the session delete it (by id), and how is it listed? What does each firing cost when the session only answers "ok" (tokens read from `paseo inspect`)? From the installed server source (the schedule and heartbeat code): is a heartbeat stored durably and restored after a daemon restart? Do not restart the daemon.
2. A watcher process. From inside a throwaway session, have the agent run one shell command that starts a detached background process (as Node's `spawn` with `detached: true`, output to a file, `unref`, the way `startWorker`'s command-line form in `govkit/bin/lib/launch.mjs` does) which writes a line to a file every 5 s for 3 minutes. Does the command return at once; does the process outlive that tool call, the end of the turn, and `paseo archive` of the session; with the pi provider and, if the host offers another provider cheaply, one other. Report the process group and session id it ends up in (`ps -o pid,pgid,sid`).
3. A send made "as" the recipient. From a process that has `PASEO_AGENT_ID` and `PASEO_WORKSPACE_ID` of session A in its environment (as a watcher started by A's command would), run `paseo send <A> --behavior queue --no-wait "…"` while A is idle and while A is in a turn: is it delivered as in entry 30 (starts a turn when idle, read after the turn when busy), refused, or treated differently? The same with those variables removed from the environment.
4. `paseo wait <id> --timeout <s> --json` as the watcher's way to wait, in place of an `inspect` every few seconds: its exit code and output at the timeout and at the end of a turn, and what one `inspect` and one `wait` cost in time.
5. `paseo terminal create` (read its help and try once): could a long-running command be hosted there, is it visible to the owner in a workspace, does it survive the end of the session that made it, and how is it removed?

Decision it serves: the plan's decisions "How the handing session is told, and how the kit knows it picked up" and "When no watcher is alive": whether the repeat of the notice and the wake-up after a dead watcher or a restart are done by the host's heartbeat (made at the hand-over, deleted at pick-up) with the watcher keeping only the take-in, the close and the first notice; or by the watcher alone with a renewed liveness stamp and re-arming by the next kit command. Give the facts; do not choose.

## Where to look
The live Paseo on this host, and its installed server source for what cannot be tried. Use only throwaway sessions on the cheapest model the host offers, with one-line prompts, each labelled `govkit-research=session-orchestration`, in ONE workspace created with `paseo workspace create --background` for one throwaway folder under /tmp, always passing `--workspace` (entry 30: without it a run lands in the caller's workspace). Touch no existing agent, workspace, project, heartbeat or schedule. Do not restart the daemon. Before you finish: delete every heartbeat and terminal you made, archive every agent, delete the project and workspace, remove the folder and any background process, and list in the report what you made and that it is gone.

## Budget and stop
About 40 minutes and at most 10 throwaway sessions. Stop when each of the five points has an observed answer or a stated reason it could not be tried.

## Handed to
A worker: the trials are mechanical and their output would crowd the planning session.

---

entry: 38
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: b32e5d2cf
summary: Which of three ways runs a fixed rule with no model when a Paseo worker session ends or overruns, and then wakes the session that handed the work on: Paseo's own finish notice, a waiter kept alive by the operating system, or a cheap throwaway session started by Paseo's schedule?
concerns: session-orchestration
status: open

## Question
The owner wants a worker's return to be "mechanical … impossible to miss or break and requiring no reasoning", with the worker still a normal Paseo session he can see, and said: "I don't want to settle for awkward work around". An independent review (`/tmp/rev7/cmp/report.md`, read sections 4 and 6 first) and research entries 30 and 34 (the report draft beside this question, and `research.md` on the `records` branch) leave one gap: Paseo's command line can only start a turn with a prompt; nothing runs a program when a session ends. Try three ways to fill it, live on this host (Paseo 0.20.1), each with a worker W and a handing session P, both throwaway. The "rule" in each trial is a stand-in shell script that appends one line with the time to a file under the throwaway folder and then runs `paseo send <P> --behavior queue --no-wait --prompt "worker <W> ended"`.

1. Paseo's own finish notice (`notifyOnFinish`, entry 30: offered only by the agent tool that creates a session).
   a. Find in the installed server source how the tool reaches the daemon (the MCP endpoint, its transport, address and authentication) and what `notifyOnFinish` does: who is notified, with what text, by which delivery (queued behind a turn or not), on which ends (finished, errored, interrupted, archived), whether it is stored and survives a daemon restart (read only; do not restart), and whether it fires when the notified session is busy, archived or gone.
   b. Can a plain program with no agent, as the kit's command is, call that same endpoint to create a session with the notice (try it: a short script, node or curl)? Does the session so created land in a named workspace with a title, labels, provider, model and thinking as `paseo run` gives?
   c. Can the notice be attached to a session already started with `paseo run`, or only at creation?
   d. Observe it: W finishes a one-line task; W errors at its start; W is interrupted with `paseo stop`; each with P idle, and once with P in a long turn. What did P receive and when (seconds after W ended)?
2. A waiter kept alive by the operating system. `systemd-run --user` with a transient unit (name it `govkit-trial-<n>`), `Restart=on-failure`, that runs a script: `paseo wait <W> --json` in a loop read by reported state (entry 34), then the rule. Observe: seconds from W's end to the rule's line; kill the waiter's process while W runs (does systemd restart it, and does the rule still run once, not twice); what `systemctl --user status` and `list-units 'govkit-trial-*'` show while it waits and after; whether the unit is gone by itself after the rule ran; is lingering on for this user (`loginctl show-user`), and from the documentation: would a transient unit survive a reboot, and what would make it (a unit file under `~/.config/systemd/user`, enabled)? Do not reboot. Also the same waiter with a deadline: when W is still running after 2 minutes, it sends P "worker <W> is still running after 2 minutes" instead, once, and goes on waiting.
3. A cheap throwaway session started by Paseo's schedule (`paseo schedule create --help`; the review's section 6). A schedule that starts a new agent on the cheapest model with the prompt "run this one command: <the rule script>", at the next minute. Observe: does it fire, how many seconds late, does the new session run the command and nothing else, what one firing costs (`paseo inspect`), where the new session lands (workspace) and whether it is archived by itself, what is left in `paseo ls -a` and `paseo schedule ls`, does it fire when P is busy (it should not depend on P), and from the source: is it restored after a daemon restart and is a missed firing made up?

For each of the three, give one table row: fires with no model (yes/no), seconds from W's end to P being told, what it needs from the worker, what dies with a daemon restart and with a reboot (observed or read from source, say which), what it leaves behind, what it costs per hand-over, whether it works when called by a kit command run inside a session and outside one, and what could not be tried. Give the facts; do not choose.

Decision it serves: the plan's decisions "How a result comes back" and "What wakes the handing session for a check": which mechanism runs the kit's check when a worker ends or overruns.

## Where to look
The live Paseo on this host and its installed server source; `systemd-run`, `systemctl --user`, `loginctl` on this host. The owner approved, for this trial only: throwaway Paseo sessions, schedules and a temporary transient user service, all removed at the end. Use the cheapest model the host offers, one-line prompts, every session labelled `govkit-research=session-orchestration`, in ONE workspace created with `paseo workspace create --background` for one throwaway folder under /tmp, always passing `--workspace`. Touch no existing agent, workspace, project, heartbeat, schedule or service. Do not restart the daemon, do not reboot, install nothing, enable no unit and write no unit file. Before you finish: stop and reset every `govkit-trial-*` unit, delete every schedule and heartbeat you made, archive every agent, delete the project and workspace, remove the folder and any background process, and list in the report what you made and that it is gone (`systemctl --user list-units 'govkit-trial-*' --all`, `paseo schedule ls`, `paseo ls -a --label govkit-research=session-orchestration`).

## Budget and stop
About 25 minutes and at most 14 throwaway sessions. Stop when each of the three ways has its row, or a stated reason it could not be tried.

## Handed to
A worker: the trials are mechanical and their output would crowd the planning session.

---

entry: 39
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: b32e5d2cf
summary: A heartbeat made by any process that carries a session's PASEO_AGENT_ID wakes that session when idle (one-minute floor) but is dropped, and still counted against --max-runs, when the session is mid-turn, and it ends itself when the session is archived; a detached watcher outlives the command, the turn and the archive of the session that started it; a send from a process holding the recipient's own session variables is delivered (idle: starts a turn; busy: read after the turn), not refused; `paseo wait` exits 0 with status idle or timeout; a terminal hosts a long command and outlives the sessions.
concerns: session-orchestration
answers: 1
outcome: answered

## Answer

Tried live on Paseo 0.20.1, provider pi, model claude-bridge/claude-haiku-5-5, thinking low, 4 throwaway sessions (A, B, C, D, label govkit-research=session-orchestration) in one background workspace made for /tmp/gk-so-r1, always with `--workspace`. Everything below is observed unless marked "inferred" (read from the installed server source, `schedule/service.js`, `schedule/store.js`, and the CLI chunk `heartbeat-*.js`). The daemon was not restarted.

### Point 1: heartbeat

- **Whose it is; can a process create one.** The CLI takes the target from the environment: `paseo heartbeat create` reads `PASEO_AGENT_ID` and sends `target = that agent`. Without it: "Heartbeat commands must run inside a Paseo agent". So a plain process (a watcher, a command run by the session) creates a heartbeat for the session whose id is in its environment. Nothing authenticates the variable: from my own shell I created heartbeats for sessions D and for the archived session B by setting `PASEO_AGENT_ID` to theirs. So "for another session" works by setting the variable; there is no flag to name a target.
- **Update and delete by another.** `heartbeat update` and `delete` check on the client that the heartbeat's target equals `PASEO_AGENT_ID` (A's variable deleting D's heartbeat: "does not belong to agent A"; no variable: refused). That check is not in the daemon: `paseo schedule delete <id>` from a plain shell with no heartbeat check deleted a heartbeat ("deleted"), and its file left `~/.paseo/schedules/` at once. A process that is not the session can therefore delete by id with `paseo schedule delete`, or with the session's variable and `heartbeat delete`.
- **Listing.** The `heartbeat` command has no list. `paseo schedule ls --all` lists them (id, name, cadence, target, status, next run); plain `schedule ls` hides them ("Schedules targeting existing agents: 2 hidden"). `paseo schedule inspect <id>` answered "Schedule not found" for them. The id is the 8-character short id printed by create (`-q` prints it alone). A finished one stays listed as `completed` until deleted.
- **Shortest cadence.** Five-field cron only; a six-field expression is refused ("Cron expressions must have 5 fields"). The floor is one minute (`* * * * *`). The daemon ticks every second; firings began about 0.5 s after the minute (00:52:00.563).
- **Idle session.** Starts a turn. The log shows `[Heartbeat] Schedule "name" fired (id=…, run=…)` then the prompt; the session answered "ok" and the run was recorded as succeeded in 1.5 s. A session that had asked a question in plain text and was idle (C) was woken the same way.
- **Session in the middle of a turn.** Not waited for, not steered, not queued: the firing is dropped. The run is recorded as failed within 3 ms with "Agent … already has an active run" (source: `executeSchedule` checks `hasInFlightRun`). Nothing piles up, and the prompt is never delivered later. The dropped firing still counts toward `--max-runs`: my heartbeat with `--max-runs 3` ran 00:52 (succeeded), 00:53 (failed, busy), 00:54 (failed, busy) and became `completed` with one delivered ping (source: `countCompletedRuns` counts every run that is not running).
- **Archived session.** Not revived. Creating one for an already archived session is accepted; its first firing failed with "Agent … is archived" and the heartbeat became `completed`. Archiving a session that has an active heartbeat completes the heartbeat within 2 s (observed with C; source `completeForAgent`).
- **Session waiting on a question it asked its user.** Could not be produced: pi sessions on this host have no ask-user tool (C said "I don't have an ask_user tool"), and `PendingPermissions` stayed empty. Observed only the plain-text question case (idle, woken). Inferred from the source: a session that is blocked on a permission or question is mid-turn (`lifecycle running`), so a firing would fail like the busy case; if the prompt is delivered and the session then stops for a permission, the run is recorded as failed with "waiting for permission". Not tried.
- **Stopping.** `--max-runs n` stops it after n runs, failed ones included (observed). `--expires-in` is stored as `expiresAt` and ends it at a tick (stored; not waited out). `delete` removes the file at once; I deleted D's heartbeat in the middle of a minute and it was gone from the list and the folder; I did not wait to see a firing that should not come.
- **Cost of one firing that only answers "ok".** Read from `inspect` `LastUsage`: A went from Input 2 / Output 4 / Cached 0 (first turn) to Input 4 / Output 8 / Cached 11906 after one heartbeat; D went from Input 2 / Output 4 / Cached 11481 to Input 4 / Output 8 / Cached 23380. Inferred: `LastUsage` is cumulative for the session, so one firing is about 2 input and 4 output tokens plus about 11.9k cached tokens read (the session's context, which grows with the session), shown as CostUsd $0.00 through the bridge. A firing on a busy session costs nothing (no turn).
- **Durable and restored after a restart (from source, not tried).** Each heartbeat is one JSON file in `~/.paseo/schedules/<id>.json` (observed). At start the service reads them all, marks a run that was `running` as failed ("Daemon restarted before the scheduled run completed"), moves an overdue `nextRunAt` to the next slot without a catch-up firing, completes heartbeats whose agent is archived or gone (`sweepOrphanedSchedules`), and registers the rest as the agent's background work (`syncHeartbeat`). So a restart keeps a heartbeat for a live session and the next cron slot after the restart can fire it (`ensureAgentLoaded` loads the session); a firing missed while the daemon was down is not made up.

### Point 2: a watcher process

Started from session B with one bash command: Node `spawn(node, [watcher.mjs, out], {detached:true, stdio:["ignore",fd,fd]}).unref()`, the watcher writing a line every 5 s for 180 s.
- The command returned at once: B's whole turn (prompt, tool call, answer "started") was over within 3 s of its start (00:52:44 to 00:52:47).
- Process: `pid 2547402, pgid 2547402, sid 2547402` (its own group and session), parent 1 afterwards.
- It outlived the tool call, the end of B's turn (00:52:47) and `paseo archive` of B (00:54:18, status closed): all 36 lines were written, the last "end" at 00:55:46 (t=180 s), then it exited.
- It inherited `PASEO_AGENT_ID` and `PASEO_WORKSPACE_ID` of B (written in its first line).
- Provider: pi only. The other providers on this host are unavailable or disabled (claude, codex, copilot, opencode, omp, muse), antigravity is in error, and `pi-reviewer` is the same pi, read-only. No second provider could be tried.
- Not tried: `paseo stop` or `paseo delete` of the session, a daemon restart, a host that kills the process group.

### Point 3: a send made as the recipient

From a process with the recipient's `PASEO_AGENT_ID` and `PASEO_WORKSPACE_ID` (and `PASEO_AGENT_CWD`), `paseo send <A> --behavior queue --no-wait`:
- **Idle:** delivered; "Queued. The agent is idle, so your message starts a turn in about 2 seconds." The turn started and answered; in the log the sender is the session itself (`[Message received] gk-r1-A`). The real watcher did the same: B's watcher at t=40 s sent to B (idle), rc 0, B ran a turn and answered "pong".
- **Busy:** "Queued, not delivered yet … reads your message when its current turn ends." Re-run alone (no steer sent with it): read after the turn as a second turn ("q-env-only"). Not refused.
- **Variables removed** (`env -u PASEO_AGENT_ID -u PASEO_WORKSPACE_ID -u PASEO_AGENT_CWD`): idle: "starts a turn now", shown as `[User]`; busy: queued and read after the turn as a second turn. Same delivery, no 2-second delay, and it appears as the user.
- **Default behaviour with the variables:** `steer` ("Steering the running turn"); a steer sent while an earlier queued message was waiting carried the queued one into the running turn ("The follow-up carries this message ahead of it"), so one queue plus one steer are read together in the running turn (my first busy run, before the clean re-run).
- Still no read receipt for a queued send; the only proof is the session's log.

### Point 4: `paseo wait <id> --timeout <s> --json`

- At the timeout: exit code 0, JSON `{"status":"timeout","message":"Agent did not finish within 5 seconds. Run `paseo wait <id>` again…"}` plus the last five activity items. The exit code does not tell timeout from idle; the JSON `status` does.
- At the end of a turn: exit code 0, `status: "idle"`, `message` "Agent is idle." and the last five activity items. On an already idle session it returns in 0.14 s.
- A wait started after a queued message had been accepted, while the session was busy, returned after the queued second turn (25 s; status idle with both turns in the last items), not after the first. Entry 30 saw the opposite when the wait started before the queue send; so the order of the two decides.
- Cost: one `inspect` 0.14 s, one `wait` on an idle session 0.14 s (both a short Node start); a `wait` that waits holds one process, with no polling.

### Point 5: `paseo terminal`

- `paseo terminal create --workspace <id> --cwd <dir> --name <n>`; `ls --workspace <id>` or `--all`; `send-keys <id> "<text>" Enter`; `capture <id>`; `kill <id>`.
- A command typed with `send-keys` (a background loop writing a line every 5 s) ran in a shell on a tty (`pts/0`). The terminal stayed listed and the loop kept writing after I archived all four sessions, so it does not depend on a session.
- `paseo terminal kill` removed it from the list and the loop stopped (no process left, no later line). It is the only removal in the CLI.
- Visible to the owner: it is listed under its workspace by the daemon (also `--all` showed the terminals of other workspaces, so it is host-wide). Whether the desktop app shows it in the workspace's terminal panel is inferred, not seen: the workspace was a hidden (`--background`) one. Entry 30 (from source) says terminals survive a daemon restart unless `--kill-terminals`; not tried again.
- Limits: a command is typed as keys (quoting by the typer), there is no exit code, only what the command writes to a file; a workspace is needed.

### Confidence and limits
High for what is observed. The restart behaviour, the pending-question case and the app's display of a terminal are inferred or not tried, as marked. One slip: I first ran a heartbeat create without clearing my own `PASEO_AGENT_ID`, which made a heartbeat (prompt "x", id 30121007) on this worker's own session; I deleted it about 20 s later, before its first slot (00:52:00), and it never fired.

### What I made, and that it is gone
Made: 4 sessions (A, B, C, D), 6 heartbeats (a0dd151c, 7a17619e, a0873920, ecd90999, 36641fb8, c1d3d8a9) plus the stray 30121007, 1 terminal (9672c95e), 1 background watcher process (ended by itself at 180 s), the project `gk-so-r1` (prj_b47c9edc88079844) with workspace wks_879c7d61e6b2bea8, and folders and scripts under /tmp.
Gone, checked: all four sessions archived (none unarchived with the label); all heartbeats deleted (`schedule ls --all` empty, `~/.paseo/schedules/` empty); the terminal killed (`terminal ls --all` shows none of mine); project deleted (`removedWorkspaceIds` listed the workspace; project list equals the list before); `/tmp/gk-so-r1` and the scripts removed; no `watcher.mjs` process left. Nothing existing was touched. No commit made.

## Repository surfaces

- `plans/session-orchestration/ledger.md` (plan-review entry, findings 1, 2, 6 and the notes on the environment and `paseo wait`): the questions asked here; exists.
- `plans/session-orchestration/plan.md`: the decisions "How the handing session is told…" and "When no watcher is alive"; named by the packet, not re-read; exists.
- Research entry 30 (branch `records`, `research.md`): trials on queue sends, wait, archive, hidden workspaces, notify; exists. This report adds the points it did not cover.
- `govkit/bin/lib/launch.mjs` (`startWorker`'s command-line form): named as the pattern for the watcher spawn; not read here, the detached-spawn form was reproduced from the packet's description; exists.

## External sources

- Paseo 0.20.1 on this host, live trials of 2026-12-08, and its installed source under `~/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/`: `node_modules/@getpaseo/server/dist/server/server/schedule/service.js` (`executeSchedule`, `claimDueRun`, `completeForAgent`, `sweepOrphanedSchedules`, `recoverInterruptedSchedule`, `syncHeartbeat`, tick 1000 ms), `schedule/store.js`, `schedule/cron.js`, `agent/agent-manager.js` (`hasInFlightRun`), `dist/chunks/heartbeat-QZWANUUO.js` (the CLI: variable use, client-side ownership check). `paseo heartbeat|schedule|terminal|wait|send --help`.

## What this changes

Facts for the two decisions (not a choice):
- **Heartbeat as the repeat of the notice.** It wakes an idle session at the next minute slot and starts a turn, but each firing during a turn is lost and counts against `--max-runs`; the cadence cannot be below one minute; it cannot tell that the first notice was read, so it needs deleting at pick-up (by id with `paseo schedule delete`, or with the session's variable). A heartbeat made at the hand-over would be made by a process that holds the planner's `PASEO_AGENT_ID` (the hand-over command run in the planner session has it).
- **Heartbeat as the wake-up after a dead watcher or a restart.** From source it is stored in a file, survives a restart for a live session, makes no catch-up firing, and ends itself if the session is archived or gone. Whether it fires into a session blocked on its own question is not known and is inferred to fail.
- **The watcher alone.** A detached process survives the command, the turn and the archive; it is lost with a reboot or a daemon-independent kill, which nothing here tested. A send from it with the planner's own variables is delivered like any other (idle: a turn; busy: after the turn), so finding "the watcher sends as the recipient" (a note) is not a refusal case. `paseo wait` can replace polling with one waiting process, but it exits 0 for timeout and idle alike and must be read by its JSON status.
- **A terminal** can host a long command independent of any session and is the one removable, listed host-level place; it adds no wake-up of its own.

## Not checked

- A daemon restart (forbidden here): heartbeat and terminal survival, a queued message across it. Taken from source only.
- A session that is truly waiting on a question or permission: no pi tool on this host raises one. Inferred only.
- A second provider for the watcher (none available cheaply), the watcher under `paseo stop` or `paseo delete` of its session, and a harness that kills the process group.
- Whether a firing was ever made after `delete` (I removed the heartbeat in mid-minute and did not wait out the next slot to see it absent).
- The desktop app's display of the terminal and of heartbeats (no UI from the command line).
- Whether `paseo wait` covers a queued turn when started before the queue send (entry 30 says it can miss it; here it began after).

## Supersedes

none. It adds to entry 30 (heartbeat, a watcher process, the send with the recipient's own variables, `paseo wait`, `paseo terminal` were not covered there); where entry 30 found that a wait started before a queued send can return at the first turn's end, this report found a wait started after it covers both turns.

---

entry: 40
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: b32e5d2cf
summary: Live on Paseo 0.20.1 (13 throwaway sessions): the finish notice can be requested by a plain program through the unauthenticated loopback endpoint (caller id is a URL parameter) and reached the handing session 1-2 s after the worker ended (also on error and on interrupt), but it only delivers a message and cannot run the rule, and it is not attachable to an existing session without a second prompt; a transient systemd waiter ran the rule 0.003-0.005 s after the worker ended, restarted once after its process was killed, sent the 2-minute notice once, and removed itself, but is lost on reboot; a schedule fired 0.5 s after its minute, ran the rule 6.2 s after the slot with a cheap model, did not depend on a busy handing session, archived itself, but starts only on the minute, has no label or workspace choice, and is not made up after a daemon restart.
concerns: session-orchestration
answers: 2
outcome: answered

## Answer

Timings are from the host clock (epoch seconds, sub-second). "Observed" = seen live; "source" = read in the installed server (`@getpaseo/server` 0.20.1 under `~/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/node_modules/`, `dist/server/server/…`). Sessions: provider `pi`, model `claude-bridge/claude-haiku-5-5`, thinking low, one workspace (`--background`) for `/tmp/gk-r2/dir`; 13 sessions made (P, P2, W1-W10, one schedule session), under the 14 cap. The stand-in rule was a shell script that appended a time line and ran `paseo send <P> --behavior queue --no-wait --prompt "worker <W> ended"`.

### The table (one row per way)

| | 1. Paseo's finish notice (`notifyOnFinish`) | 2. Waiter kept alive by systemd (transient user unit) | 3. Throwaway cheap session from a Paseo schedule |
|---|---|---|---|
| Runs the rule with no model | **No.** The daemon delivers a message with no model, but the message is text for P: P's own model has to run a turn to read it, and nothing runs a program (observed: the notice was only a log item in P; source: it is `messages().enqueue`). The stand-in script cannot run by this way | **Yes** (a bash loop; no model anywhere) | **No, one cheap model turn.** The new session's model runs the command; it ran the command and nothing else (observed) |
| Seconds from W's end to P being told | Idle P: 1.2 s (error), about 1.5 s (finish, W1), 2.2 s (interrupt) - measured as P's log showing the notice, polled every 0.2-1 s, so the true figure is 0.5-2 s. P in a 50 s turn: notice in P's log 2.2 s after W4 ended, in the middle of P's tool call (steer); the model read it at its next step, when its turn ended about 40 s later | Rule line 0.003 s after W8 ended and 0.005 s after W9 ended (waiter returned on the same event as an independent `paseo wait`); W10: 0.006 s. P's log then showed it within the next second or so. One failed reading (state `error`, `idle` after stop) would be treated the same by the script | Schedule slot 03:20:00; run started 0.5 s later; the rule line 6.2 s after the slot; run ended 7.3 s after the slot. It is not "W's end": it can start only on a minute boundary, so from W's end the wait is 0-60 s plus 6 s. The cron form takes minutes, no seconds |
| What it needs from the worker | Nothing from W, but W must be created through the agent tool (MCP `create_agent`) with the caller id of P, not by `paseo run`; the session gets Paseo's `ParentAgentId` = P (observed, `inspect`) | Nothing: W is a normal `paseo run` session. The waiter needs only W's id | Nothing from W. The rule script gets W's id in the prompt |
| What dies with a daemon restart | Source: the subscription is stored in `~/.paseo/finish-subscriptions.json` (observed: record written at creation, `[]` after the notice) and is restored by `start()`; a notice is named after the outcome so a restart does not send it twice. Queued notices across a restart: not tried. | Nothing of the unit (separate process). While the daemon is down `paseo wait` fails and the script retries every 2 s (read from the script, not tried, daemon not restarted) | Source (`schedule/service.js`): the schedule is kept in `~/.paseo/schedules/<id>.json` and resumed (observed: file present). A firing missed while the daemon is down is **not made up**: `nextRunAt` is moved to the next future slot (lines 549-556). A run that was in progress is marked failed and its workspace archived. Not restarted |
| What dies with a reboot | Source: the stored record survives, daemon restores it when it starts; the worker session is restored only if it was set to resume (not tried) | **The transient unit and its script are lost**: `Loaded: /run/user/1001/systemd/transient/…` is on tmpfs (observed). Linger is on for this user (`Linger=yes`), so a unit file would start at boot. To survive: a unit file under `~/.config/systemd/user/` (for example a template `govkit-wait@.service` taking W and P as the instance) enabled with `systemctl --user enable` (documentation: systemd.unit, systemd-run; not tried, nothing may be enabled). The unit would also have to re-read the state after boot | Same as a daemon restart (the file survives; the missed slot is lost) |
| What it leaves behind | Subscription record (removed by itself after the notice, observed). The session W stays (not archived). Nothing for the archive case | Nothing: units that exit 0 are unloaded at once (`list-units 'govkit-trial-*' --all` showed 0 for units 1 and 2 after their rule, `status` said "could not be found"); the script's state files in its own folder. A unit that failed would stay as `failed` until `reset-failed` (man page) | One schedule record (status `completed` after the one run, stays in `paseo schedule ls` until deleted), one archived session (`closed`, in `paseo ls -a` only), one new **workspace per firing** (own workspace id, not the one named; archived by itself at the end), plus the project of that folder if new |
| Cost per hand-over | No extra session. P pays one turn to read the notice (P's own model) | None on the Paseo side (one short Node process per 15 s of waiting; the `wait` holds one process with no polling). P pays one turn to read the rule's message, as in all three | One turn of the cheapest model per firing, about 11,500 cached input tokens and about 80 output (read from the comparable W1 session; the schedule session's own `inspect` shows `LastUsage: null` after archive); the bridge reported `$0.00`. Plus P's turn |
| Inside a session / outside one | Inside P: `PASEO_AGENT_ID` is the caller id and the call works. **Outside any session** a plain program has no caller id: with none given, the session was created but **no subscription** was written and the guidance said "Creation acknowledged" (observed, W7). A plain program can pass any session id as the caller (it is a URL parameter, `?callerAgentId=`); with no daemon password set, as here, there is no check; with a password it needs that password as bearer token (source, `auth.js`; not tried) | Both: `systemd-run --user` does not depend on Paseo. The unit starts with its own environment (`systemctl --user show-environment` has no `PASEO_*`), so the `paseo` calls in it are plain-process calls. Run from this worker session, which is a session. Not run from a process with no session at all, but nothing in it needs one | Both. `paseo schedule create` was run from this session (with Paseo variables set, `--cwd` given); the created session has no parent (`ParentAgentId` null). Not run from outside any session |
| What could not be tried | Restart of the daemon, a queued notice across a restart, a daemon password, a session with no resume, a permission stop (pi shows none), a notice to a P that was archived after being busy | Reboot, daemon restart, a kit command's own process as the starter of the unit, a waiter on a W that is archived (its `wait` returns idle at once, entry 30), two waiters for one W | Daemon restart, a schedule with a label or a named workspace (the command offers neither), a schedule that fires when the model cannot be reached, a second firing |

### 1. Paseo's own finish notice

(a) How the tool reaches the daemon (source + observed). The tool is the daemon's MCP endpoint **`POST http://127.0.0.1:6767/mcp/agents?callerAgentId=<id>`** (loopback, same port as the daemon's listener: `listen 127.0.0.1:6767` in `~/.paseo/config.json`), streamable HTTP in stateless mode (a fresh server per request; `bootstrap.js` ~1290-1380), JSON-RPC `tools/call`, headers `content-type: application/json` and `accept: application/json, text/event-stream`. Authentication (`auth.js`): the route is exempt from the daemon-password middleware and checks a per-run capability token or the daemon password **only when a password is set**; this host has none (`config.json` has no password entry), so the endpoint was open to any local process. The caller identity is taken from the URL parameter, not proved.

What `notifyOnFinish` does (source: `paseo-tools.js` 1010-1080, 1338-1391; `create-agent/create.js` 40-60; `agent/finish-subscriptions/`):
- **Who:** the caller (`callerAgentId`), i.e. P. It is registered only when the tool call has a caller id, the flag is true and an initial prompt exists. Default true for agent-scoped callers, false for top-level callers.
- **Text:** `Agent <id> (<title>) finished.` (or `errored.`, `was canceled.`, `was closed.`, `needs permission.`) + `Server: <id>` + the worker's last reply in `<agent-response>` (truncated at 4000 chars). In P's log it shows as `[Agent finished] <title>` (a tool-like item `agent_finished`) or `[Agent errored] <title>`. Observed for finished, errored (title shown as errored, text "errored", the system error as the response) and interrupted (header "Agent errored", text "was canceled").
- **Delivery:** `activeTurnBehavior: "steer"`; steers a running turn where the provider supports it, queues until turn end otherwise. Observed with pi: P in a `sleep 50` tool call got the notice in its log 2.2 s after W4 ended, in the middle of the turn, and the answer to it came at the end of that turn (P idle 52 s after the turn started; the reply mentioned W4). Nothing was lost in this single case.
- **Ends covered:** finished (turn ended), errored, needs permission (a checkpoint; the watch goes on), closed/archived (`was closed`), canceled (`paseo stop`, observed as "was canceled"), host unreachable/removed (remote hosts). A child with queued work gets an interim notice naming it and a final one when it settles (source `following.js`; follow limit 24 h).
- **Stored and across a restart:** `~/.paseo/finish-subscriptions.json` (observed while a subscription was pending: one record `{childAgentId, callerAgentId, messageId, id}`); restored on daemon start; a notice that is still queued is awaited again. Not restarted here.
- **P busy / archived / gone:** busy: delivered (steered), observed. **Archived: suppressed** (`callerIsActive` = record exists and not archived or live); observed: P2 archived before W6 ended, nothing arrived in P2's log, the record was removed (`[]`). Gone (no record and not live): suppressed by the same test (source). Notices are also dropped if the child itself already messaged the caller first (source `ensureMessageSubscription`).

(b) A plain program can call it: yes. `curl`/node `fetch` to the URL above with `?callerAgentId=<P>` and `create_agent` arguments created the session and the subscription (W1, W2, W3, W4, W6 observed). The session lands in the named workspace with title, labels, provider/model and thinking: `workspaceId` was honoured (cwd `/tmp/gk-r2/dir`), `title`, `labels` (shown in `paseo ls --label govkit-research=session-orchestration`), `provider: "pi/claude-bridge/claude-haiku-5-5"` and `settings.thinkingOptionId: "low"` (shown as `low` in `ls`). Differences from `paseo run`: the tool is `title` (<=60 chars, required), `provider` as `provider/model`, `initialPrompt`; the session gets `ParentAgentId = P` (and a parent label) so it is nested under P in Paseo's lists; `background` is an option; `--cwd`/`--env`/`--output-schema`/`--wait-timeout` of `paseo run` have no counterpart (cwd comes from the workspace). A caller must be a real session id; with none, no notice (observed, W7). The caller's mode ceiling is checked (`assertWithinCeiling`).

(c) Attach to a session already started with `paseo run`: **only with a second prompt.** `send_agent_prompt` (same endpoint, `callerAgentId=P`, `activeTurnBehavior: queue`, `notifyOnFinish: true`) registered the subscription on W5 (record in the JSON file), but it also delivered a new prompt to W5, shown in its log as `[Message received] gk-r2 P` / `Reply with the word second.`; the notice arrived after that second turn ended, not after the first (observed, W5). There is no call that only subscribes. A worker already finished cannot be subscribed to without sending it another prompt.

(d) Observed timings, all with `notifyOnFinish` on creation: finish (idle P) about 1.5 s after the worker's `wait` returned (W1: poll at 1.0 s granularity showed it by 1.28 s); error at start (model name does not exist, accepted at creation, the session errored) 1.17 s (W2); interrupt with `paseo stop` 2.17 s after the stop returned (W3; P was in a short reply turn to W2's notice); finish with P in a 50 s turn: notice in the log 2.2 s after W4 ended, read at the end of that turn (W4). The notice for the interrupted worker arrived once.

### 2. A waiter kept alive by the operating system

Setup: `systemd-run --user --unit=govkit-trial-N -p Restart=on-failure -p RestartSec=2 --setenv=PATH=… /tmp/gk-r2/waiter.sh <W> <P> 120`; the script loops `paseo wait <W> --timeout 15 --json`, reads `.status` with jq (`idle`, `error` and `permission` end the wait; `timeout` continues; anything else sleeps 2 s), then runs the rule and exits 0. Start time of the wait is kept in a file so a restart does not reset the 2-minute count.
- W8 (20 s of work): rule line 0.003 s after W8's end (independent `paseo wait` return 809.7117; rule line 809.7143; unit gone by itself).
- W9 (50 s; the waiter's main process killed with `kill -9` at 10 s): systemd restarted the unit after the 2 s `RestartSec` (`NRestarts=1`, new main pid, status active); the rule ran **once** at 843.185, 0.005 s after W9's end (843.180); `waiter.log` shows two starts and one done. A kill after the rule line but before exit was not tried (it would run the rule twice; the script has no marker for it).
- W10 (150 s, deadline 120 s): the notice "worker <W> is still running after 2 minutes" was sent once at 121.3 s after the start (`late-<W>` marker file), the loop went on, and the rule ran 0.006 s after W10's end (946.839 end, 946.845 rule); P's log received exactly: one "still running" and one "ended" for W10, one "ended" for each of W8 and W9.
- `systemctl --user status` while waiting: `active (running)`, `Transient: yes`, `Loaded: /run/user/1001/systemd/transient/govkit-trial-N.service`, cgroup listing the script, its subshell and `node paseo wait …`; `list-units 'govkit-trial-*'` listed the running units. After exit 0 the unit disappeared (transient units that finish successfully are unloaded at once; `--all` shows 0; `status` says "could not be found").
- Lingering: `loginctl show-user ubuntu` -> `Linger=yes` (observed). Transient units live in `/run/user/<uid>/systemd/transient/` (tmpfs, observed in the `Loaded:` line), so they are lost at reboot. To survive a reboot a unit file under `~/.config/systemd/user/` that is enabled is needed; with linger it would start at boot (documentation; not done). The host already has such units (`ls ~/.config/systemd/user`: `filebrowser.service`, `osgk-framework.service`, …; not touched).

### 3. Paseo's schedule

`paseo schedule create "run this one command: /tmp/gk-r2/rule.sh <W> <P> sched" --cron "20 3 * * *" --timezone UTC --name govkit-trial-sched-1 --provider pi/claude-bridge/claude-haiku-5-5 --thinking low --cwd /tmp/gk-r2/dir --max-runs 1`:
- **Fires:** yes, at the slot (03:20:00): run started 03:20:00.547, session created 03:20:04, rule line 03:20:06.24, run ended 03:20:07.88 (`schedule logs`: `succeeded`). The daemon's tick is 1 s (`SCHEDULE_TICK_INTERVAL_MS = 1000`, source), so the lateness before the run was under 1 s. Cadence is cron (minutes) or `--every`; no seconds.
- **The new session ran the command and nothing else** (its log: `[User]` prompt, `[Shell] /tmp/gk-r2/rule.sh …`, one sentence of summary). The prompt must name the script by path; the model may add words after it but ran only that command.
- **Cost:** `inspect` of the schedule's session shows `LastUsage: null` once archived; the comparable plain haiku session (W1) showed 2 input, 80 output, 11,481 cached tokens and `CostUsd $0.00` (the bridge's figure). One firing = one such turn.
- **Where it lands:** a new workspace of its own (`wks_bbe5e3b01bb8616e`, the schedule's `createDirectoryWorkspace({cwd})`), not the named workspace; the schedule command has no `--workspace` and no `--label`; Paseo labels the session `paseo.schedule-id` and `paseo.schedule-run` only (so `ls --label govkit-research=…` does not show it). It was **archived by itself** (`ArchivedAt` 03:20:07.743, status `closed`, workspace archived) because `--archive-on-finish` is the default. In `paseo ls -a` it stays as `closed`; `paseo schedule ls` shows the schedule as `completed` with an empty next run until deleted.
- **P busy:** P was in a 100 s turn when it fired. The rule's queued message waited behind P's turn and was in P's log after the turn (observed). The firing itself did not depend on P.
- **Restart (source only):** the schedule is a file in `~/.paseo/schedules/`; start-up recovers it, marks an interrupted run failed and archives its workspace, and moves a missed `nextRunAt` forward to the next future slot, so a missed firing is **not made up**.
- Heartbeats (`paseo heartbeat`) were not used or made.

## Repository surfaces
- `/tmp/rev7/cmp/report.md` (sections 4, 6): the review's holes 1, 6, 8 and its alternatives 1 and 2, the two ways tried here; exists.
- Research entries 30 and 34 (`records` branch `research.md` for 30; the draft `.govkit/drafts/plan-session-orchestration/research.report.md` for 34): the notice, queue send and wait behaviours this builds on; exists. Entry 34's draft statement that a firing against a running turn is dropped was not re-tried (here the schedule starts a new session, so it does not apply).
- `govkit/bin/lib/launch.mjs`, `govkit/bin/hand.mjs`: no `send`, `wait` or `notifyOnFinish` call in the kit (entry 30); unchanged by this work; exists.
- Installed server source `@getpaseo/server` 0.20.1, files: `agent/finish-subscriptions/index.js` and `internal/{notification,following,observation,json-store}.js`, `agent/tools/paseo-tools.js` (1010-1080, 1338-1391), `agent/create-agent/create.js`, `agent/host-operations/index.js` (sendPrompt), `bootstrap.js` (~415, ~1155, ~1290-1380), `auth.js`, `loopback-agent-endpoint.js`, `agent/runtime-mcp-config.js`, `schedule/service.js`; exists, read.
- `~/.paseo/finish-subscriptions.json`, `~/.paseo/schedules/<id>.json`, `~/.paseo/config.json`: the stored state; exists.

## External sources
- `systemd-run(1)` and `systemd.unit` documentation, systemd 255 on this host: transient units, `CollectMode` (units that ran successfully are unloaded at once); read in the man page. The statement about reboots and a unit file under `~/.config/systemd/user` enabled is from the same documentation and the observed `/run/user/1001/systemd/transient` path; not tried.
- `paseo schedule create --help`, `paseo wait --help` (0.20.1).

## What this changes
- **Notice (way 1):** it cannot run the rule, only add a message in P's log, so it fills "wakes P" but not "runs the check with no model". Using it from the kit means a plain program creating W through the unauthenticated loopback endpoint with P's id as a URL parameter: it works on this host only because no daemon password is set; the same call would need a bearer token if one were. It cannot subscribe to a session started by `paseo run` without a second prompt, and it is silent for an archived P (no fallback).
- **Waiter (way 2):** the only one of the three that ran the rule itself with no model and with a delay under 0.01 s of the worker's end, for a worker that is an ordinary `paseo run` session. The facts: restarts once after a kill with the rule run once; sends the 2-minute notice once; removes itself; lost on a reboot (to survive it needs an enabled unit file).
- **Schedule (way 3):** needs one cheap model turn per firing and a minute boundary (0-60 s late plus 6 s); it lands in a new workspace and cannot be labelled; it did not depend on P being idle. Not made up after a daemon restart.
- The plan's two decisions ("How a result comes back", "What wakes the handing session for a check") can be set against this table; this report does not choose.

## Not checked
- Daemon restart and reboot (the owner ruled them out): all restart and reboot cells are from source or from the stored files, marked in the table.
- A daemon password: the notice's endpoint check and the bearer token are from source (`auth.js`).
- A notice or a message queued across a daemon restart (entry 30 left it open; still open).
- A human typing to P while the notice is pending; a permission stop on W; `needs permission` notice (pi sessions show none).
- A rule that runs twice if the waiter is killed between the rule line and its exit (the script has no done-marker).
- Schedule firing on a heavily loaded daemon; a schedule with `--every`; whether the harness's archive of the schedule session removes its usage figures for good (the figure shown was `null`).
- No heartbeats made; no schedule firing a second time.

Cleanup (all done and checked): 13 sessions archived (`paseo ls -a --label govkit-research=session-orchestration` -> 0 of mine; the schedule's own session `f60ad00` was archived by itself; all 13 `closed`); the one schedule `0b9c3530` deleted (`paseo schedule ls` empty); no heartbeat made; `systemctl --user list-units 'govkit-trial-*' --all` -> 0 loaded (units 1 and 2 left on their own after the rule; unit 3 too; `stop` and `reset-failed` run); workspace `wks_61d4a581bb97395b` archived and project `prj_c11174193c1dfaf9` deleted (project list identical to the list before); `/tmp/gk-r2` removed; no background process left; `~/.paseo/finish-subscriptions.json` is `[]`. The schedule's own workspace `wks_bbe5e3b01bb8616e` archived itself. No existing session, project, workspace, schedule or unit was touched; nothing was committed; the daemon was not restarted.

## Supersedes
none. (It adds to entry 30, point 7: `notifyOnFinish` is not only offered inside an agent's tools; a plain program can request it through the loopback endpoint when no daemon password is set.)

---

entry: 41
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8bde219f4
summary: How does a worker started with Paseo's finish notice show and behave as a child of its planner, can it be detached and still give the notice, and what does one wake-up turn cost a real planner?
concerns: session-orchestration
status: open

## Question
The plan review of `plans/session-orchestration/plan.md` (ledger, the entry with route findings of 2026-12-08, findings 2 and 5; read them first) asks two things to be answered before the plan is corrected.

The need, for point 1: the owner must be able to see and open every worker's session in Paseo, a failed one included, and a worker must not be harmed by what happens to its planner; and the planner must be told by Paseo when the worker ends (research entry 40). Today the kit detaches every worker it starts (`govkit/bin/lib/launch.mjs` near line 150, `govkit/docs/hand-over.md` lines 50 to 52) because a subagent is "hidden in the GUI".

1. A worker as a child of its planner. Live on this host, with throwaway sessions: create W through the local service with the caller P and the finish notice (entry 40, section 1).
   a. How does W show: in `paseo ls`, `paseo ls -a`, `paseo inspect` (parent, labels, background), and in whatever the app reads (look in the server source for what the app's list filters on: is a child hidden, nested, or shown; say what the code does, since the app cannot be opened from here).
   b. `paseo agent detach` (read its help): does W, detached right after its start while it still runs, still give P the notice when it ends? Can W be created already detached with the notice (the source read in entry 30 says a child "created detached" can be subscribed)? What does detach change in `inspect` and the lists?
   c. What happens to a running child W when P is stopped (`paseo stop P`), archived, or deleted: does W go on, is it stopped, archived or deleted with it? And to an archived child when P is archived?
   d. List every other way the service or the command line offers to have one session told when another ends, including ways the kit does not use today (options of `create_agent`, `send_agent_prompt`, `wait`, any "follow", "watch" or "subscribe" call), each with one line on what it does. Do not judge them.
   e. Which Paseo version is installed and which is the newest published (`paseo --version`, `npm view @getpaseo/cli version`); do not update.
2. What one wake-up turn costs a real planner. From this project's own session logs (how the kit reads them: `govkit/bin/lib/measure.mjs`, `govkit/bin/lib/usage.mjs`): for planner sessions of the strong profiles (Fable, Opus) of the last changes, take turns that began after the session had been idle for 5 minutes or more and for 60 minutes or more: tokens read from cache, tokens written to cache, fresh input, output, and the cost at list prices, each as median and largest, with the size of the conversation at that point. Say whether the provider's cache had lapsed in those turns (cache-write large, cache-read small) and after how many idle minutes that begins. Ten to twenty turns are enough; say how they were picked.

Decision it serves: whether the kit keeps a worker as its planner's child or detaches it (finding 2), and when the first timed check should fire and how far apart checks should be (finding 5). Give the facts; do not choose.

## Where to look
The live Paseo on this host and its installed server source; the session logs the kit already reads. For point 1 use throwaway sessions on the cheapest model, one-line prompts, each labelled `govkit-research=session-orchestration`, in ONE workspace created with `paseo workspace create --background` for one throwaway folder under /tmp, always passing the workspace. Touch no existing agent, workspace, project, heartbeat or schedule; do not restart the daemon; install and update nothing. Before you finish: archive every agent, delete the project and workspace, remove the folder, and list in the report what you made and that it is gone.

## Budget and stop
About 20 minutes and at most 8 throwaway sessions. Stop when each lettered point has an observed answer or a stated reason it could not be tried.

## Handed to
A worker: the trials and the log reading are mechanical and their output would crowd the planning session.

---

entry: 42
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 8670f5417
summary: Live on Paseo 0.20.1 (8 throwaway sessions, newest published is 0.20.2): a child made with the finish notice is nested under its planner (label and ParentAgentId), and in the app's code a child in the same workspace as its planner is not a workspace root (no tab opens for it, it does not count in the workspace's activity, it appears in the planner's subagent list); `paseo agent detach` after the start keeps the stored subscription but the notice is suppressed (none arrived), while a worker created through the unadvertised legacy `relationship: detached` shape is unparented and still gives the notice; stopping or deleting a planner leaves its running child going, archiving it archives the child (unless the child is in another workspace or has an app tab open); one wake-up turn of a strong-profile planner costs a median $0.26 (largest $4.22) after 5 to 60 idle minutes with the cache intact, and a median $2.77 (largest $4.66) after 60 minutes or more, when the cache had always lapsed (22 of 22), the first lapse seen between 53 and 65 idle minutes.
concerns: session-orchestration
answers: 1
outcome: answered

## Answer

Observed = seen live or in the logs; source = read in the installed server (`@getpaseo/server` 0.20.1, `dist/server/server/…`) or in its installed web app bundle (minified); inferred = my reading. Sessions: provider `pi`, `claude-bridge/claude-haiku-5-5`, thinking low, label `govkit-research=session-orchestration`, one workspace made with `--background` for one folder under /tmp. Eight were made (P, W1 to W5, P2, P3) in that workspace. W1 to W5 were created by `POST http://127.0.0.1:6767/mcp/agents?callerAgentId=<P>` `create_agent` with the notice on (the way entry 40 section 1 found; the notice is on by default for a caller). Note: `paseo run --no-wait` made inside this worker session also gave P, P2 and P3 a parent label naming this worker's own session (observed): a `paseo run` from inside a session makes a child, which is why the kit detaches today.

### 1a. How a child shows

Observed:
- `paseo ls --json`: the child W1 has labels `paseo.parent-agent-id=<P>` and `paseo.parent-server-id=<server>` (plus the one I set). `paseo inspect <W1>` shows `ParentAgentId <P>`. No other field differs; `background` was false because I passed it so (the tool says it is inherited from the caller when omitted).
- Plain `paseo ls` did not list P or W1: not because they are children but because their workspace is a background one (`paseo ls --background`, `ls -a` list both; `ls -g` lists neither). The table has no parent column and shows no nesting; `ls -a` lists P and W1 as equals. So the command line shows a child only by the label in `--json` and `ParentAgentId` in `inspect`.
- The finish record is stored while it runs: `~/.paseo/finish-subscriptions.json` held `{childAgentId, callerAgentId, requireParentOwnership: true, id}`; it was `[]` after the notice.
- W1 ended after `sleep 45`; P's log showed `[Agent finished] r3 W1` with the worker's last reply ("done") within about 3 s.

Source, what the app does (minified bundle `dist/server/web-ui/_expo/static/js/web/index-6387….js`; the app itself could not be opened from here, so this is code, not a screen):
- The app takes a session's parent from the same label (`getParentAddressFromLabels`), as `parentAgentId`.
- `isWorkspaceRootAgent(agent, parent)`: true if the agent has no parent, or if its workspace differs from its parent's workspace; false for a child in the same workspace as its parent.
- A workspace tab opens by itself only for agents that are not archived, not background and a workspace root (`deriveWorkspaceAgentVisibility`). A same-workspace child is in the workspace's active set but gets no tab of its own.
- The workspace activity index that feeds the sidebar's per-workspace state (running, needs attention, done) skips agents that are not roots (`buildWorkspaceAgentActivityIndex`): a same-workspace child's running or error state does not count there.
- A child is listed in its parent's subagent track (rows of the agents whose parent label names the parent, not archived, not background, not hidden from the track), with per-row archive and detach actions; the bundle also has "archive finished subagents" and "detach subagent" hooks (`useArchiveSubagent`, `useDetachSubagent`, `useArchiveFinishedSubagents`; names read, behaviour not read).
- Not hidden by deletion or filter: nothing in what I read removes a child from the app; it is nested or opened from the parent rather than listed as a workspace entry. Inferred: a failed child in the same workspace is reached through its parent's track, not through the workspace's own list; a child whose workspace differs from its parent's is a root and is listed like any session. I did not try two workspaces live (the packet asked for one). In the kit, after `govkit open` the planner stays in its old workspace and workers start in the plan's workspace, so then they differ; before `open` a hand-over starts in the planner's own workspace, so they are the same (hand-over.md lines 50 to 52, 56 to 59).

### 1b. `paseo agent detach`, and a worker created detached

`paseo agent detach <id>`: "Make a subagent independent without stopping or moving it"; one argument, `--json`; prints `{agentId, status: "detached"}`.

Observed, W2 (child, started with the notice, detached about 1 s after its start while running `sleep 40`):
- After detach: `ParentAgentId null`; labels lost `paseo.parent-agent-id` and kept `paseo.parent-server-id`; status unchanged (running); same workspace, same cwd. `ls -a` shows it as a plain session.
- The subscription record stayed (`requireParentOwnership: true`).
- At W2's end (idle) the record was removed and **no notice reached P**: P's log had no mention of W2 after more than 13 s of polling (W1's notice came in about 3 s). So detaching after the start loses the notice.
- Source: `finish-subscriptions/index.js` `suppressed()`: with `requireParentOwnership` set, the notice is dropped unless the child's final labels still name the caller as parent.

Observed, W3 (created detached): `create_agent` has no `detached` option in its advertised input (`tools/list` showed only `background, initialPrompt, labels, notifyOnFinish, provider, serverId, settings, title, workspaceId`). Source: a legacy shape is still accepted when a caller id is given: `relationship: {"kind":"detached"}` with `workspace: {"kind":"existing","workspaceId":"…"}` (`paseo-tools.js` ~1420 to 1445; comments `COMPAT(nestedCreateAgentPlacement)`, `COMPAT(detachedCreate)` say "remove after 2027-01-17"). Sent so, W3 was created with the title, labels, provider/model and thinking honoured; it had no parent label and `ParentAgentId null`; the record was written with `requireParentOwnership: false` (source `create.js` line 52); at W3's end the notice arrived in P's log (seen on the third 1-second poll) and the record was removed. So a worker can be created already detached and still give the notice, by the legacy shape; its life is then independent of P (see 1c: it was untouched when P was archived).

`paseo run` has no detach or notice option (its flags are above; no `notify`).

### 1c. What happens to a child when its planner is stopped, archived, deleted

Observed:
- **`paseo stop P2`** (P2 in a running turn, W4 running `sleep 150`): output `INTERRUPTED`; P2 went idle; W4 stayed `running`, not archived; the subscription record stayed.
- **`paseo archive P2`** (idle, after the stop): W4 was archived at the same moment (same `ArchivedAt`, status `closed`), not completed; the record was removed and no notice was delivered (an archived caller is suppressed, as entry 40 found).
- **`paseo delete P2`** (already archived): W4 stayed as it was (archived, `closed`), its `ParentAgentId` still naming the deleted session.
- **`paseo delete P3`** (P3 in a running turn, W5 running `sleep 150`): output `DELETED`; W5 was not stopped, archived or deleted: it ran to its end (`idle`, last reply "done"); its record was removed at the end and nothing was delivered anywhere; its `ParentAgentId` still names the deleted session.
- **Archived child, parent archived**: W1 was archived first, then P archived 8 s later: W1 unchanged (own `ArchivedAt`), still listed in `ls -a` as `closed`. W2 and W3 (detached) were also unchanged when P was archived.

Source (`agent-manager.js` `cascadeArchiveChildren`, ~2350 to 2395): archiving a session archives every non-archived child that carries its parent label ("so subagent fleets don't outlive their orchestrator"); a child is instead detached (its parent label removed, not archived) when it is in a different workspace than the parent, or has an open-tab label (`paseo.open-agent-tab.<client>`, set when a client has the session open) (`shouldDetachFromArchivedParent`). Both exceptions need the app or two workspaces and were not tried. Stop and delete do not touch children (observed).

### 1d. Every way offered to have one session told when another ends

From the MCP tool list (`tools/list`, 46 tools), the CLI help, and the source:
- `create_agent` with `notifyOnFinish` (default true for a caller that is an agent, false otherwise): the finish notice, stored in `~/.paseo/finish-subscriptions.json`; ends covered: finished, errored, needs permission, closed, canceled; a message steered into P's running turn or queued; dropped if P is archived or gone, and (unless created detached) if the child no longer has P as its parent; a child with queued work gets an interim notice and the watch follows it up to a 24 h limit (`following.js`).
- `send_agent_prompt` with `notifyOnFinish` and `activeTurnBehavior` (`steer` or `queue`): the same notice for an existing session, but it also delivers a new prompt to it (entry 40, section 1 (c)); in the source the local registration for a sent prompt is made through `host-operations`; not read again here.
- `paseo wait <id> [--timeout s]`: blocks the calling process until the session is idle; `--json` gives the status.
- `paseo run` without `--no-wait` (with `--wait-timeout`) and `paseo send` without `--no-wait`: block until the session's turn ends.
- `paseo logs <id> -f` and `paseo attach <id>`: stream the session's output until the command is stopped.
- MCP `get_agent_status`, `get_agent_activity`, `list_agents` (`statuses`, `sinceHours`, `includeArchived`): read the state or recent activity; the caller polls.
- `paseo heartbeat create` / MCP `create_heartbeat`, `delete_heartbeat`: a recurring prompt (cron, `--max-runs`, `--expires-in`) sent to the calling session.
- `paseo schedule create` / MCP `create_schedule`, `run_schedule_once`, `pause/resume/update/delete/inspect_schedule`, `schedule_logs`: a prompt run in a new session on a cron or interval, one-off or limited (entry 40, section 3).
- MCP `subscribe_change_request(url)` / `unsubscribe_change_request`: watches a pull or merge request for checks, comments, reviews and closure and sends updates to the caller; not a session's end.
- `paseo hooks <agent> <event>`: "record agent hook activity" for a provider's hooks; not a way to be told (description only).
- MCP `list_pending_permissions`, `respond_to_permission`, `cancel_agent`, `kill_agent`, `archive_agent`, `update_agent` (labels, name, settings): act on or read another session; none tells the caller of an end.
- Outside Paseo's own: a program that waits and acts (entry 40, section 2: the `systemd` waiter).

### 1e. Versions

Observed: `paseo --version` gives 0.20.1; `npm view @getpaseo/cli version` gives 0.20.2 (newer; not updated).

### 2. What one wake-up turn costs a real planner

How picked (observed from the logs, read as `measure.mjs` reads them: pi session files under `~/.pi/agent/sessions`, `message.usage` of each assistant message, no deduplication was needed for pi): every session in a folder of this project (the primary checkout and the 17 change worktrees) whose model is `claude-fable-5-2` or `claude-opus-5-5`, with at least 8 owner messages, and whose first message is not a hand packet: 14 sessions, 2026-12-03 to 2026-12-08, 438 turns. A turn is a user message and the assistant calls that follow it up to the next user message; its idle time is the time from the previous message's timestamp to the user message. Not the 10 to 20 turns the packet said was enough: all of them were used so the idle bands could be compared (143 turns of 5 minutes or more, in 13 sessions; 22 of 60 minutes or more, in 6 sessions). Turns whose first call had a conversation under 20,000 tokens (one) were left out. Cost at the list prices of `govkit/config/prices.yaml` (dated 2026-11-30; it assumes 5-minute cache writes, so a one-hour write, if the bridge makes them, would cost more than shown). The bridge's own cost fields are 0 and were not used.

Per turn, the first call is the one that meets the cache; the whole turn adds the tool loop that follows (median 3 calls, largest 43).

| | idle 5 to 60 min (121 turns, 13 sessions) | idle 60 min or more (22 turns, 6 sessions) |
|---|---|---|
| conversation at the first call, tokens | median 181,137; largest 391,874 | median 208,879; largest 437,359 |
| first call: cache read | median 178,085; largest 391,220 | median 0; largest 17,144 |
| first call: cache write | median 1,522; largest 253,219 | median 208,875; largest 437,355 |
| first call: fresh input | 4 | 4 |
| first call: output | median 609; largest 9,017 | median 635; largest 5,309 |
| first call: cost | median $0.08; largest $2.55 | median $2.11; largest $4.53 |
| whole turn: cache read | median 478,358; largest 5,938,938 | median 454,037; largest 2,740,997 |
| whole turn: cache write | median 5,935; largest 253,750 | median 217,827; largest 441,804 |
| whole turn: fresh input | median 8; largest 88 | median 8; largest 30 |
| whole turn: output | median 2,939; largest 48,240 | median 3,764; largest 31,472 |
| whole turn: cost | median $0.26; largest $4.22 | median $2.77; largest $4.66 |
| idle time | median 10 min; largest 53 min | median 119 min; largest 420 min |

All 143 turns of 5 minutes or more together: whole turn median $0.35, largest $4.66. By model (first-call conversation, whole turn cost): Fable 5 to 60 min, 92 turns, 230,638 tokens, median $0.29, largest $4.22; Fable 60 min or more, 19 turns, 251,983 tokens, median $3.43, largest $4.66; Opus 5 to 60 min, 29 turns, 105,538 tokens, median $0.17, largest $1.13; Opus 60 min or more, only 3 turns, 133,182 tokens, median $1.05, largest $1.16 (too few to rely on).

Did the cache lapse? Observed. First calls with a cache read under half the conversation, by idle time: under 1 min, 0 of 86; 1 to 2 min, 2 of 69; 2 to 3, 2 of 55; 3 to 4, 1 of 46; 4 to 5, 1 of 22; 5 to 10 min, 0 of 58; 10 to 15, 1 of 21; 15 to 20, 0 of 14; 20 to 30, 1 of 12; 30 to 45, 0 of 9; 45 to 60, 1 of 7; 60 to 120 min, 12 of 12; 120 min or more, 10 of 10. So up to the longest idle seen below an hour (53 minutes; kept calls at 45, 46, 48.7, 50, 52 and 53 min) the cache held in all but 9 of 399 turns, and those 9 occurred at every idle length from 1 to 51 minutes (an occasional miss, cause not looked into: possibly a model switch or a compaction). From 60 minutes (the shortest seen is 65) every one of the 22 turns had lapsed: cache read 0 to 17,144, the whole conversation written again. The cache lifetime on this host is therefore between 53 and 65 idle minutes, not 5 minutes. No turn was seen between 53 and 65 minutes, so where in that range it ends is unknown. A lapse costs about the conversation size times the cache-write price (about $2 at 209,000 tokens for Fable, $0.02 to $0.20 read when it holds).

Confidence and limits: the idle time is from the previous message to the user message, so a message the owner took time to type counts as idle; the sessions are the planners of this project's own recent changes, mostly Fable. The turns are not a model of a timer prompt's turn: the tool loop a wake-up causes (it would run `govkit next`, then probably a few more commands) is within the "whole turn" range but was not tried live. One wake-up at a 200,000-token planner is about $0.1 to $0.4 with the cache held and about $2.1 to $4.5 when it lapsed.

## Repository surfaces
- `govkit/bin/lib/launch.mjs` (`startWorker`, ~line 150): runs `paseo run --background`, then `paseo agent detach` for a worker started from inside a session; exists.
- `govkit/docs/hand-over.md` lines 50 to 52: the policy that every session the kit starts is detached so the GUI lists it in its workspace; exists.
- `govkit/bin/lib/measure.mjs`, `govkit/bin/lib/usage.mjs`, `govkit/config/prices.yaml`: how session logs are read and priced (pi: `~/.pi/agent/sessions`; cache writes at the cache-write price; prices assume 5-minute writes); exists.
- `plans/session-orchestration/ledger.md` (entry 4, open findings 2 and 5); `plans/session-orchestration/plan.md`; research entries 30, 34, 39 and 40 (this change's and the `records` branch's earlier reports, drafts under `.govkit/hand/research-2026120800*/result.md` and `.govkit/hand/research-20261208031100/result.md`): the earlier findings this adds to; exists.
- `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal-*/*.jsonl`: the planner logs read for point 2; exists.
- `~/.paseo/finish-subscriptions.json`: the stored subscription record, seen with and without `requireParentOwnership`; exists.
- Installed server source: `agent/finish-subscriptions/index.js` (`suppressed`), `agent/create-agent/create.js` (52), `agent/create-agent/intent.js`, `agent/tools/paseo-tools.js` (~480, 925 to 1040, 1338 to 1480, 1535 to 1545, 2292), `agent/agent-manager.js` (`cascadeArchiveChildren`, `shouldDetachFromArchivedParent`, `detachedAgentLabelPatch`), `@getpaseo/protocol/dist/agent-labels.js`; exists, read.
- Installed web app bundle `dist/server/web-ui/_expo/static/js/web/index-63870089007725aef9b6d9fe8cc88c1f.js` (18 MB, minified): `isWorkspaceRootAgent`, `deriveWorkspaceAgentVisibility`, `buildWorkspaceAgentActivityIndex`, subagent track rows; exists, read in snippets only.
- A test that pins the detach: not looked for in this unit (not asked).

## External sources
none needed: the installed Paseo (live and source) and the project's own logs answer the questions. `npm view @getpaseo/cli version` (read 2026-12-08) gave 0.20.2.

## What this changes
- Finding 2: the owner's wish that a worker is visible, openable and unharmed by its planner, plus the planner told at the end, is met by neither option as the kit stands. Facts for the choice: (a) a child in the planner's workspace gets no tab and does not count in the workspace's activity in the app, and archiving the planner archives it (stopping or deleting the planner does not touch it); (b) detaching after the start loses the notice; (c) a worker created through the legacy `relationship: detached` shape is independent, shows as a normal session, and still gives the notice, but that shape is marked for removal after 2027-01-17 and needs the endpoint with a caller id (entry 40). A child whose workspace differs from its planner's is a root in the app code (not tried).
- Finding 5: a planner's turn after 5 to 60 idle minutes costs a median $0.26 (largest $4.22) and after 60 minutes or more a median $2.77 (largest $4.66), at the strong profiles' list prices; the cache lasted at least 53 minutes here, not 5, so timed checks every 5 to 10 minutes hold the cache and a gap of an hour or more costs about $2 to $4.5 more per turn than a check that finds the cache warm.

## Not checked
- The app on screen (no GUI here): the list behaviour of a child is from minified code; the per-row actions' effects were not read.
- Two workspaces (a child in a workspace other than its planner's), and a child with an app tab open when its planner is archived: both need the app or a second workspace.
- A child detached with its parent label put back (`update_agent` labels), and `send_agent_prompt` with the notice on an already detached child.
- A kill of the daemon or a restart (not allowed); a daemon password.
- The turn cost of a real timer prompt, and idle times between 53 and 65 minutes (no turns there), and the one-hour cache price (not in `prices.yaml`).
- Why 9 of 399 first calls inside the cache lifetime still read little from the cache.

Cleanup (done and checked):
Made: the folder `/tmp/gk-r3/dir` (a git repository), one workspace `wks_4e039eff96100c27` (title govkit-r3) and its project `prj_bcdc0fa7484fbeb5`, and 8 sessions (P, W1 to W5, P2, P3). Gone: P2 and P3 deleted by the trials; P, W1 to W5 archived; the project deleted (`REMOVED WORKSPACES 1`) and with it the workspace and its sessions (none left in `paseo ls -a --label govkit-research=session-orchestration` with cwd `/tmp/gk-r3/dir`); the project list is identical to the list before (10, compared); `~/.paseo/finish-subscriptions.json` is `[]`; `/tmp/gk-r3` and my scratch folder removed. No existing agent, workspace, project, heartbeat or schedule was touched (a session `so trial N1 newcwd` in the same label belongs to another run and was left alone); the daemon was not restarted; nothing installed or updated; nothing committed.

## Supersedes
none. It adds to entry 30 (point 7) and entry 40 (section 1): the notice is suppressed for a worker detached after the start, and it survives creation with the legacy detached shape.

---

entry: 43
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 6f2bd9a32
summary: How can the kit keep one timed wake-up per worker with a readable name in place of seven, and can Paseo's app hide a session's timers?
concerns: one-readable-timer
status: open

## Question
The need: while a worker is out, the owner sees in Paseo's app, under "Background work" of the planning session, seven lines named like `govkit-research-20261208140022-3 · Heartbeat`. He wants one line per worker that is out, with a name a person can read (such as `check · research · <change>`), or none at all, with the timed check behaving as now: first at twice the expected time, then every ten minutes, ending an hour after the first, and still coming again after a firing that met a running turn (a dropped firing is used up, research entry 39).

1. In the repository at main, with functions and line numbers: how `setWakeup` and `removeWakeup` in `govkit/bin/lib/launch.mjs` make and remove the wake-ups (the cron lines, names, `--max-runs`, expiry, time zone), how `govkit/bin/lib/hand.mjs` uses them (`handRun`, `rewake`, `hand again`, the check, the stop, the end of a change), what `hand.json` records of them, and which tests and documents pin the count of seven or the names.
2. Tried live with one throwaway session and heartbeats made for it (clear `PASEO_AGENT_ID` to that session's id, as entry 39 did): which single cron line gives "every ten minutes from minute M" (for example a list of minutes), whether one heartbeat with `--max-runs 7` and an expiry then shows as ONE line in `paseo schedule ls` and stops by itself, what happens to firings that fall before the wanted first time (can a heartbeat be made to start later, by a field of the cron line or by any option of the command or of the service tool `create_heartbeat`), and whether `paseo heartbeat update` can change the cron of an existing one (so that "move the next check" keeps one line). List every way found to get one line with the behaviour above, each with what it cannot do.
3. From the installed app's code (the web bundle entry 42 read): what decides which heartbeats or schedules are listed under a session's "Background work", by which fields, and whether any field, name form, label or setting makes one not listed. Say what the code does; the app cannot be opened from here.

Decision it serves: how the one timer is made and named, and whether it can be hidden. Give the facts; do not choose. Where something cannot be done, say whether that was tried, read from source, or assumed.

## Where to look
`govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/`, `govkit/docs/hand-over.md`; research entries 39 and 42 (`research.md` on the `records` branch); the live Paseo on this host and its installed server and app source. One throwaway session on the cheapest model with a one-line prompt, labelled `govkit-research=one-readable-timer`, in one workspace created with `paseo workspace create --background` for a throwaway folder under /tmp, always passing the workspace. Touch no existing agent, workspace, project, heartbeat or schedule (seven wake-ups named `govkit-research-20261208140022-*` belong to a worker that is out: leave them); do not restart the daemon. Before you finish: delete every heartbeat you made, archive the agent and the workspace, delete the project, remove the folder, and list what you made and that it is gone.

## Budget and stop
About 15 minutes and at most 2 throwaway sessions. Stop when each point has its answer or a stated reason it could not be answered.

## Handed to
A worker: the code reading and the trials are mechanical.

---

entry: 44
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 6f2bd9a32
summary: One heartbeat can carry the whole series as ONE line in the app (observed): a single cron line with a list of minutes, optional hour/day fields and `--max-runs`/`--expires-in`, ends itself (status completed, and it leaves "Background work" because only active heartbeats are listed); it has no start-time field, so firings before the first wanted time are avoided only by the hour/day/month fields (no way to say "from 14:44 every ten minutes for an hour" in one line across an hour boundary except by a wider line with extra firings); `paseo heartbeat update --cron` moves the next firing of an existing line (same id, same name, runs and expiry kept); the name given is the exact title the app shows, and the app has no field, label or setting that hides a heartbeat, but a heartbeat that is not active is not listed; a running worker child shows in the planner's subagent track only if it has the planner's parent label, is not archived and has background false (the kit passes background true, which is why it does not show), and it is never in "Background work".
concerns: one-readable-timer
answers: 1
outcome: answered

## Answer

Marks: **observed** = seen live (Paseo 0.20.1, one throwaway session P plus two throwaway children, provider `pi`, `claude-bridge/claude-haiku-5-5`, label `govkit-research=one-readable-timer`, one workspace made with `--background` for /tmp/govkit-rt-timer, `PASEO_AGENT_ID` set to P's id for every heartbeat command); **source** = read in the installed server (`@getpaseo/cli/node_modules/@getpaseo/server/dist/server/…`) or in the installed web bundle (`web-ui/_expo/static/js/web/index-6387….js`, minified; the app was not opened); **inferred** = my reading. One more session than the packet's two was made (three: P and two children) because the later message (point 4) asked for two children.

### 1. The repository today (main at 6f2bd9a32)

How the seven wake-ups are made and removed (`govkit/bin/lib/launch.mjs`):
- `cronAt(date, timeZone)`, line 359: `"<minute> <hour> <day> <month> *"` of one moment in the zone: a one-shot line.
- `wakeTimes({first, every=10, within=60, now})`, line 361: the first time (rounded up to a whole minute, never before the next minute), then every `every` minutes while no later than `within` minutes after the first: for `within: 60` that is 7 moments.
- `setWakeup(l, {session, first, every, within, prompt, name, timeZone=zoneOf(), now, env})`, line 370: for each moment runs `paseo heartbeat create <prompt> --cron <cronAt> --timezone <zone> --name <name>-<k+1> --max-runs 1 --expires-in <ttl>m --json` with `PASEO_AGENT_ID=<session>` in the child environment (line 378). `ttl` = minutes from now to that moment + 10. The names are `<name>-1` to `<name>-7`. Time zone = the host's (`Intl…resolvedOptions().timeZone`, else UTC). It reads the id from the JSON (`id`, `scheduleId`, `Id`); on any failure it calls `removeWakeup` for the ones made and returns `{ok:false, why}`. Result `{ok, ids, times, timeZone}`.
- `removeWakeup(l, ids)`, line 387: `paseo schedule delete <id> --json` per id, from any session's environment; "not found/unknown/no such/does not exist" counts as removed; returns `{ok, removed, failed:[{id,why}]}`.
- `has(l,'wakeup')`/`operationsOf`: the operation `wakeup` exists only for the Paseo launcher (line 291 to 295 list the operations and the "cannot" texts).

How `govkit/bin/lib/hand.mjs` uses them:
- `handRun`, lines 428 to 434: unless waiting, when the handing session is known and the host can wake, `firstAt = now + 2 × expected.minutes`; `setWakeup(... first: firstAt, every: 10, within: 60, name: 'govkit-<hand id>', prompt: wakePrompt(id, plan))`; on success `record.wakeups = {ids, first, times[], timeZone}` and the stated first time is the rounded one; on failure `record.wakeupWhy`. The words to the planner at line 452 list "wake-ups: <ids>".
- `wakePrompt`, line 133: "The worker <id> for <plan> has not come back by twice its expected time. Run govkit next <plan> --timed and do what it says." `wakeTimesOf(h)` line 136 reads `wakeups.times` (older records: first + k × 10 min); `firstCheckOf(h)` line 137 = `h.firstCheck ?? h.wakeups.first ?? started + 2 × expected`.
- `dropWakeups(ctx, file)`, line 558: removes the ids in `hand.json`, writes `wakeups` back as undefined (or only the ids that failed); used when a result is taken in (line 596) and by `handStop` (line 750).
- End of a change, lines 690 to 710: for every hand-over of the plan (not planning), `removeWakeup` of its ids; failures are reported, `wakeups` cleared.
- `handAgain` (`govkit hand again <id> --minutes <n>`), lines 758 to 770, calls `rewake` with `at = now + n min`, `within: 60`.
- `rewake`, lines 774 to 781: removes the recorded ids, then `setWakeup` with `name: govkit-<id>-<base36 time>` (so the names differ from the first set), `every: 10`, and the given `within`; writes `wakeups` (ids, first, times, timeZone) and keeps `firstCheck` (the first check stays the first); on failure writes `wakeupWhy`.
- `handCheck`, lines 851 to 863: when a worker is still running and the session may act and no wake-up lies ahead (`wakeTimesOf(h).some(x > now)` false, or on a take-over), `rewake(... at: now + 10 min, within: 0)`: ONE new one-shot wake-up ten minutes on (this is the "a dropped firing is used up, so set another" rule, hand-over.md 306 to 309). After an hour past the first check (line 845) it sets none and gives the two choices.

What `hand.json` records of them: `wakeups: {ids: [...], first: <ISO>, times: [<ISO>...], timeZone}`, `firstCheck` (set by `rewake`), `wakeupWhy` (set when none could be set). Nothing records the names; the names are only in Paseo.

What pins the count of seven or the names (tests and documents):
- `tests/govkit/hand-return.test.mjs`: line 36 (`hb.length == 7` heartbeats created), 43 (`wakeups.ids.length == 7`, `timeZone`, first `>= before + 19 min`), 115 (7 created), 166 (7 `schedule delete` at stop), 183 (`ids.length == 7`), 192 to 199 (a move: 7 old deleted, "seven new ones set", `ids.length == 7`, `times.length == 7`, first `>= before + 24 min`), 226 (7 deleted at a taken-in result), 244 (7 deleted, 1 archive), 295 (7 deleted at a failed result); lines 251, 264, 311 to 318 use 1 to 2 ids (the check's single re-set; `wakeups.ids.length == 1`, "ten minutes on"). No test checks the names `govkit-<id>-N` except through `launch.test.mjs`.
- `tests/govkit/launch.test.mjs` 283 to 300: `setWakeup` makes one heartbeat per time, exact argument list including `--cron '50 23 8 12 *' --timezone UTC --name govkit-p-1 --max-runs 1 --expires-in 40m --json`, and `ids`/`times.length == 3`; failure part-way removes those made.
- `tests/govkit/hand-end.test.mjs` 29 to 32: records with ids `['hb1','hb2']`, `['hb3']`, `['hb9']`, `['hb8']`; the end of a change removes by id (count of ids, not seven).
- `tests/govkit/launch-contract.test.mjs` 76: `wakeup` operation proof: `setWakeup` with `within: 0` then `removeWakeup` by the ids.
- `tests/govkit/hand-shared.mjs` 36: the fake Paseo (`heartbeat create`, `schedule delete`).
- `govkit/docs/hand-over.md` 52 (the operation table row), 251, 267, 279, 297 to 312 ("The timer": "Each wake-up is a single firing at a clock time with its time zone named, and expires ten minutes after its time"; a dropped firing is used up, so a check with no wake-up ahead sets one ten minutes on), 346 to 351, 366, 373, 381. `govkit/trace.md` 134 names `setWakeup`, `handCheck`, `handAgain` as the means for "A worker's result comes back without the owner acting". No document says "seven".

### 2. Live trials: how to get ONE line

All trials: heartbeats made with `paseo heartbeat create` (or the service tool `create_heartbeat` for the same-name test) as P; seen with `paseo schedule ls --all` (plain `paseo schedule ls` hides schedules that target an existing session: "15 hidden. Use --all").

Observed:
- **A list of minutes works, and a range with a step works; a numeric step does not.** `4,14,24,34,44,54 * * * *` accepted (next run 14:14 when created 14:10). `7-59/10 * * * *` accepted (next run 14:17). `*/10 14-15 8 12 *` accepted (next 14:20: the grid is from minute 0, not from the minute of creation). `7/10 * * * *` refused: "Invalid cron minute step" (source `cron-expression.js` line 97: "use * or a range before /"). So "every ten minutes from minute M" is `M,M+10,…` as a list, or `(M mod 10)-59/10`; there is no way to say "from M" for a step.
- **One heartbeat with `--max-runs` and `--expires-in` is ONE line and stops by itself.** `*/2 * * * *`, `--max-runs 3 --expires-in 12m`, name `check · research · rt-a`: one line in `schedule ls --all`; it fired at 14:08, 14:10 and 14:12 (each `succeeded`, in the stored file `~/.paseo/schedules/<id>.json`), then showed STATUS `completed`, no next run. `--expires-in 12m` was stored as `expiresAt = creation + 12 min` (14:19:09), not related to the first firing. Completed lines stay in `schedule ls --all` until deleted. Source: `shouldCompleteSchedule` (service.js 128 to 137) completes a schedule when `expiresAt <= now` (checked each tick) or when the number of runs not `running` reaches `maxRuns`.
- **The name given is stored and listed as is**, with spaces and the middle dot: `check · research · rt-a` (also in the table). The CLI `heartbeat create` does NOT merge same names: three creates with name `check · research · rt-d` made three separate lines (ids 42d9ac4f, c6b3e3c5, 9614012d); the service tool `create_heartbeat` DOES: two calls with name `check · research · rt-c` returned the same id 8d7a6818, the second replacing cron, prompt, expiry and max-runs in place (nextRunAt moved from 2027-01-01 to 14:14). Source: `createOrReplace` (service.js 270 to 300) is used by the tool, `scheduleCreate` by the CLI. In the tool path the `expiresAt` and `maxRuns` are taken from the new call, but `runs` (the history, which counts toward `maxRuns`) is kept (`...current`).
- **Firings before the wanted first time: there is no start field.** `paseo heartbeat create` takes only `--cron --timezone --name --max-runs --expires-in --json` (and `--host/--home`); `create_heartbeat` takes `prompt, cron, timezone, name, maxRuns, expiresIn` (source `paseo-tools.js` 2330 to 2350); the stored record has `createdAt`, `nextRunAt`, `expiresAt`, `maxRuns` and no start. The first firing is the first cron match after creation (source `computeNextRunAt`, cron.js, from the next minute, scanning up to 366 days). So a line like `7-59/10 * * * *` fires at the next :07/:17/… at once. Observed: `40,50 14 8 12 *` made at 14:10 had its next run at 14:40 (day, month and hour fields hold it back); `*/10 14-15 8 12 *` next at 14:20.
- **`paseo heartbeat update <id> --cron <expr> [--timezone]` changes an existing line's cron and keeps one line.** Observed: a line made with `0 3 1 1 *` (next 2027-01-01) updated to `9,11,13 * * * *` kept id 3d6a5b3e, name, max-runs 5 and expiry (14:37:12 stored, unchanged) and its nextRunAt became 14:09; it then fired at 14:09, 14:11, 14:13 (all `succeeded`) and its next run became 15:09. Source (service.js 355 to 385, CLI chunk `heartbeat-QZWANUUO.js`): update recomputes `nextRunAt` from now when the line is active; it cannot change name, prompt, `--max-runs` or `--expires-in` from the CLI (the service's own update takes them; not exposed by the CLI); it works only on a heartbeat of the calling session (`PASEO_AGENT_ID` must be that session; checked by `f()` in the chunk). A completed line is not revived by update (source: `nextRunAt` is set only when status is active; not tried live).
- `schedule inspect <heartbeat id>` fails ("Schedule not found") for a heartbeat: inspect covers new-agent schedules only (observed); the stored JSON file under `~/.paseo/schedules/` holds the runs.
- **A firing that meets a running turn**: entry 39 observed it dropped and counted. Source: `executeSchedule` (service.js ~780 to 800) throws "already has an active run" when the target has a turn in flight; `finishRun` records the run as `failed` and `shouldCompleteSchedule` counts every run that is not `running` against `maxRuns`; a failed run does not stop the line (only a gone or archived target does). Not tried again live here (I did not make P busy at a firing). Inferred: on one line with a list of times, a dropped firing costs one of the `maxRuns` and the later times of the list still come; so `--max-runs` should be left off or be larger than the number of times, and the end is then the expiry.

Every way found to get one line, each with what it cannot do:
1. **One heartbeat, cron list of minutes (and hour/day/month fields), `--expires-in` and no `--max-runs` (or a larger one)**; the first check is reached by the hour/day/month fields. Cannot: express "start at HH:MM then every ten minutes for an hour" across an hour boundary exactly: the fields are a cross product (e.g. start 14:44: `44,54 14` then `4,14,24,34,44 15` is two lines; one line `4,14,24,34,44,54 14-15 8 12 *` also fires 14:04 to 14:34 that fall after creation and 14:54; in the kit those would be before-first-time firings) and a line crossing midnight needs a day list; the expiry is counted from creation, so "an hour after the first" is `--expires-in = minutes to first + 60`. Firings before the wanted first time happen unless the line is restricted so that none falls in the wait.
2. **One heartbeat with a far or single cron (kept as the "next check"), then `paseo heartbeat update --cron` at each check** to the next time. Cannot: do anything without a running session to run `update` (a dropped or missed firing leaves the old time, and a one-shot cron with a single date fires again next year unless `--max-runs 1` or an expiry ends it; with `--max-runs 1` a used firing completes the line and update does not revive it, source only); cannot change expiry or max-runs by CLI.
3. **`create_heartbeat` through the service (HTTP `…/mcp/agents?callerAgentId=<session>`, the way `createWithNotice` calls `create_agent`), same name each time**: replaces the one line in place, resetting the next time, expiry and max-runs from the call, keeping the id (observed), and the history of runs (source). Cannot: stop an old firing's counted runs from adding to `maxRuns`; needs the service call, which is the kit's second route, not the CLI; the service call is not in `launch.mjs` today for heartbeats (missing).
4. **`paseo schedule create`-type (a new-agent schedule)**: not tried; entry 40 (section 3) found it starts a new session, not a wake-up of the handing one (and `schedule ls` without `--all` shows it).
5. **One line per time as today**: the 7 lines.
Only 1 to 3 give one line; all three show as one active line in the app while active; each is removed by `paseo schedule delete <id>` as `removeWakeup` does today (observed: all seven of mine deleted that way).

### 3. What the app does with a heartbeat in "Background work" (source)

- **Server** (`agent/background-work/index.js`, `schedule/service.js syncHeartbeat` 393 to 430): on every change of a schedule whose target is an existing session (`target.type == 'agent'`): if the change is a delete or the status is not `active`, the item is removed; otherwise it is published to that session's background work with `kind: 'heartbeat'`, `description: <the schedule's name>`, `startedAt: <createdAt>`, `canStop: true`, `countsAsRunning: false`. So **every active heartbeat of a session is listed, one item per schedule**; nothing hides one by name, label, prompt or cron. A paused or completed one is not listed (a paused heartbeat does not fire either; `pause` is offered for new-agent schedules by the tools, not tried for heartbeats). A `new-agent` schedule is never listed there.
- **App** (`BackgroundWorkTrack`, `createBackgroundWorkModel`, `backgroundWorkText`): lists all items received for the session (`agent.background_work.list` and updates), no filter, no setting. Each row: title = the item's `description` (the heartbeat's name) else its command else the word of its kind ("Heartbeat"); under it the line "`Heartbeat · <elapsed since createdAt>`" while live (else "No longer running"); a Stop button when the host can stop it (stop deletes the heartbeat). The pill reads "N background tasks" (N from the item list, else the session's `backgroundWork.count`) under the title "Background work". The `kind` is matched against shell, monitor, heartbeat, else "other". This is why a heartbeat named `govkit-research-20261208140022-3` appears as that title with "Heartbeat ·" beneath it: the name IS the title. With no name the title is "Heartbeat".
- Observed on P: `backgroundWork: {count: 2, runningCount: 0}` in `paseo ls --json` with two active heartbeats (a heartbeat counts but is not "running"); the count dropped when they were deleted. Child sessions did not add to P's `backgroundWork` count (count stayed 2 with two running children).
- **Not listed / hidden**: only by the item not existing (status not active, or deleted, or the session archived: archiving the target completes and removes them, entry 39). I found no field, name form, label or setting that keeps an active heartbeat out. A "not shown" option does not exist in the code read. Not read: the daemon's feature switch `agentBackgroundWork` (the app shows nothing if the host lacks it; that is the host's version, not a per-item setting).

### 4. The running worker is not in "Background work"; what shows it (source, with a live check)

- "Background work" lists only the items of the server's background-work store: provider items (shell, monitor commands of the session's own provider) and daemon items (heartbeats). A child session is not one of these items (observed: P's `backgroundWork.count` stayed 2 while two children ran, and the store has no code that adds agents).
- A child shows in the planner's **subagent track** (the row of `AgentTracks`, in the same bar, `useSubagentsForParent` → `selectSubagentsForParent`): rows are the agents of the host's session list for which ALL hold: `archivedAt` is empty; `background` is not true (`e.archivedAt||e.background||pendingArchive||parent mismatch||…` skips them); the label `paseo.parent-agent-id` equals this planner's id and `paseo.parent-server-id` (default: the same host) matches; and the agent is not in the set of sessions being archived right now. Nothing else (workspace, other labels, status) filters; status only sets the bucket (running, needs input, failed, attention, done). A finished child is a row until it is archived (there is "archive finished").
- It leaves the track when `archivedAt` is set (archive), or when its parent label is removed (`paseo agent detach`, or a workspace-differing child at the parent's archive, entry 42 section 1c), or `background` becomes true (not changeable by command).
- **Live (observed), both children created through `POST /mcp/agents?callerAgentId=<P>` `create_agent`, same workspace, same provider/model, same prompt, differing only in `background`:** `paseo ls -a --json`: C1 (`background: false`) and C2 (`background: true`) have identical `labels` (`govkit-research`, `paseo.parent-server-id`, `paseo.parent-agent-id=<P>`), identical `workspaceId`, `status` and times within 3 s; the only difference in `ls --json` is the key `"background": false` vs `true`. `paseo inspect` shows no difference (both `ParentAgentId <P>`; it prints no background field). Both ended `idle` and archived the same way. Therefore the only creation-time input that decides the track is `background`; the parent label is added by the service for a caller. P itself reported `background: true` because it was made in a background workspace by `paseo run` (a session created without `background` inherits its caller's, source `inheritAgentBackground`, intent.js 4: "Omitted, an agent inherits its caller agent's own background; without a caller it is visible"). So for the kit: omitting `background` gives the planner's own value (false for a normal planner), so passing nothing or false makes the child show in the planner's subagent track; passing `background: true` (launch.mjs line 419 in `createAgentRequest`) hides it from the track. The CLI route (`paseo run --background`, line 155) sets background for the workspace, not tied to the track. Not seen: the app's screen itself.
- Archive: archiving the child (the kit's `closeSession`) sets `archivedAt`, which removes it from the track at once; a planner archive archives its children (entry 42 section 1c). Not tried live: the track row appearing and disappearing on screen.

## Repository surfaces
- `govkit/bin/lib/launch.mjs` (lines 291 to 295, 349 to 397, 417 to 421): `cronAt`, `wakeTimes`, `setWakeup`, `removeWakeup`, the operation table, and `createAgentRequest` (`background: true` at line 419). exists
- `govkit/bin/lib/hand.mjs` (lines 133 to 137, 428 to 434, 558 to 566, 690 to 710, 745 to 782, 845 to 866): `wakePrompt`, `wakeTimesOf`, `firstCheckOf`, `handRun` timer, `dropWakeups`, the end of a change, `handStop`, `handAgain`, `rewake`, `handCheck`. exists
- `tests/govkit/hand-return.test.mjs` (lines 36, 43, 115, 166, 183, 192 to 199, 226, 244, 295 pin seven; 251 to 318 the one-wake-up check): exists
- `tests/govkit/launch.test.mjs` (283 to 300): exact `heartbeat create` arguments and `schedule delete`; exists
- `tests/govkit/hand-end.test.mjs` (29 to 32), `tests/govkit/launch-contract.test.mjs` (76), `tests/govkit/hand-shared.mjs` (36): ids and the fake Paseo; exists
- `govkit/docs/hand-over.md` (52, 251 to 312, 346 to 381), `govkit/trace.md` (134): the timer's description (single firings, ten-minute expiry, a dropped firing used up); exists
- A service-tool call for heartbeats in the kit (`create_heartbeat`, `heartbeat update`): missing (only `heartbeat create` and `schedule delete` are used).
- `capabilities/` requirement on the timer: not read (outside this unit's questions).

## External sources
- Installed Paseo 0.20.1 server source: `dist/server/server/schedule/service.js` (`syncHeartbeat` 393 to 430, `createOrReplace` 270 to 300, update 355 to 385, `shouldCompleteSchedule` 128 to 137, `claimDueRun` 658 to 690, `finishRun` 705 to 770, `executeSchedule` ~775 to 800), `schedule/cron.js`, `@getpaseo/protocol/dist/schedule/cron-expression.js` (list, range, `*/n` and `a-b/n` accepted, `a/n` refused), `agent/background-work/index.js`, `agent/tools/paseo-tools.js` 2330 to 2400 (`create_heartbeat`, `delete_heartbeat`), `agent/create-agent/intent.js`.
- Installed CLI chunk `@getpaseo/cli/dist/chunks/heartbeat-QZWANUUO.js`: the three heartbeat commands, options and the session check.
- Installed web bundle `dist/server/web-ui/_expo/static/js/web/index-63870089007725aef9b6d9fe8cc88c1f.js`: `BackgroundWorkTrack`, `backgroundWorkText`, `createBackgroundWorkModel`, `selectSubagentsForParent`, `getParentAddressFromLabels`, `AgentTracks`.
- Research entries 39, 40 and 42 (`research.md` on the `records` branch), read for what they already settled; not repeated.
- Version: `paseo --version` 0.20.1.

## What this changes
- One line per worker is possible on this host. The cleanest forms are (1) one heartbeat with a cron list restricted by hour/day to the wanted window and an expiry (no start field exists: this is the limit), or (3) the service-tool create with one name per worker, which also gives "move the next check" in place. `heartbeat update --cron` moves one existing line without a new line, but only from a session of the same id and not its expiry or run limit.
- The name is chosen by the kit and is the exact title the owner sees (`check · research · <change>` is accepted, observed). "None at all" is not possible for an active heartbeat: no hide option exists in the code read; the only ways it is not listed are being completed, deleted or its session archived.
- The behaviour "a dropped firing is used up, so another comes" differs on one line: a dropped firing costs one of its `maxRuns` but the later cron times remain, so the "still coming again" rule is met by the line itself as long as one time lies ahead, and by `update --cron` (ten minutes on) or a replace by name when none does.
- Point 4: the worker is absent from "Background work" by design, and absent from the subagent track because the kit passes `background: true`; omitting it or passing false makes it a row (source, plus the live proof that the only stored difference is the flag). Whether the owner wants it there is for the planning session.

## Not checked
- The app's screen (not openable): every statement on rows and the track is code reading plus the stored fields.
- A firing meeting a running turn on a single line (relied on entry 39 and the source); whether the run counted as `failed` still lets later list times fire (inferred from `finishRun`, not seen).
- Expiry ending a line by itself without `--max-runs` (source only; the max-runs path was seen).
- Whether an expired or completed heartbeat that is later updated revives (source says no; not tried).
- `paseo schedule pause` on a heartbeat, and daylight-saving or midnight crossings of a list line.
- The service `update_schedule`-type call that could change expiry or max-runs (not exposed for heartbeats by the CLI; not read).
- Cleanup note: at the end, the seven wake-ups named `govkit-research-20261208140022-*` were already gone from `paseo schedule ls --all` (the first and only count I ran for them was after I had deleted only my own seven ids by id; I never deleted by name or pattern). The seven named `govkit-research-20261208140531-*` belong to this unit's own hand-over and were left alone. Made and deleted: 7 heartbeats (423aa4d6, 3d6a5b3e, 8d7a6818, 42d9ac4f, c6b3e3c5, 9614012d, 2636326e); archived: sessions 2d7fed09, ec5b3dad, df6ca641 (not deleted: `paseo archive` only); archived workspace wks_9f265cbb00536367; deleted project prj_bda9926a26e091b7; removed /tmp/govkit-rt-timer and the temporary files in /tmp. Checked after: no `rt-` schedule, no workspace or project with that name, no `rt-throwaway`/`rt-child` session listed by `paseo ls -a`, no /tmp/govkit-rt* path.

## Supersedes
none

---

entry: 45
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 6f2bd9a32
summary: What do this repository and Paseo offer today for giving each piece of work one place and one owning session: where sessions are started, named and placed, how planning passes from the session that takes a request to a planner, and what limits or records what a planner reads?
concerns: one-place-and-owner
status: open

## Question
The need (read the wanted item first: `bin/govkit item show work-has-one-place-and-owner`): the owner wants to know where to go for each piece of work. A main session takes in a request, has a research worker gather facts and shows the item; at the owner's yes one planner is started by the kit in a workspace named for the change, on the profile the ratings call for, and owns the change to its end; every session carries a name of its role and what it works on; a session that plans reads at most a small set amount of the repository itself. The change session-orchestration was merged today (6f2bd9a32): workers are now started with Paseo's finish notice as children of the session that hands the work on, and results come back by themselves. Answer from the code as it is now.

1. What the repository does today, with files, functions and line numbers, and the tests that pin each: (a) every place a session is started, named or renamed, and where it is placed (workspace, folder), from the first `start planning` to completion; (b) `govkit hand --unit planning --brief` and `handPlanningOn`: what it starts, where, on which profile, what it records, what the old session may still do, and how the new session finds the records; (c) `govkit open`: what it makes, when, and what would have to hold for a change's branch, worktree and workspace to exist from the owner's yes to what is wanted, before any plan is approved, with a no removing them (the withdrawn route today); (d) the routes `intent approved` and `intent approved and planning`, the "one small item approved in one stop" path, and what the cards and rules (`govkit/cards/planning.md`, `govkit/rules/always.md` rule 6, `govkit/rules/ratings.md` "Who runs on what") say about who writes the intent and who writes the plan; (e) how the first look and the profile comparison work (`govkit level`, `govkit models`), and where the intake profile is set; (f) anything that today counts, limits or records what a planning session reads.
2. What Paseo offers for this need, including ways the kit does not use today, each tried live where it can be tried with throwaway sessions and otherwise read from its help or installed source, and said which: moving an existing session to another workspace or folder (the item says the host cannot: test that claim; look at `paseo agent` and the service's tools such as `update_agent`); renaming a session from outside it and from inside it; starting a session in a named workspace on a worktree that was just made; whether a child session (started with the finish notice, entry 42) can sit in a different workspace than its parent and how the app's code then lists it; how a session that is the planner in a change's workspace sees notices from its own children in that same workspace; and what the app's lists show for a workspace that holds a planner and its children (entry 42, section 1a, already has part of this: build on it, do not repeat it). Installed version and newest published version.
3. From this project's own records, as evidence for the limits the item sets: for the last ten changes, how many files the planning session read itself before its first research hand-over or before the first ask (from the session logs, as `govkit/bin/lib/measure.mjs` reads them), and what that reading cost against what the research workers of the same change cost. Say how the sessions were picked.
4. How two or three established agent orchestration tools separate an intake or lead session from the session that plans and owns one piece of work, how ownership is handed over (what the new owner is given), and how they name sessions so a person can find them. Only what is documented; name the source for each claim. Keep it to half a page.

Decision it serves: the plan's Meaning for the item work-has-one-place-and-owner: how the planner is started and given the change, when the change's folder and workspace are made, how names are set, and how the limit on a planner's own reading is said and checked. Give the facts; do not choose. Where something "cannot" be done, say whether that was tried, read from source, or assumed.

## Where to look
The repository at main (`govkit/bin/lib/`, `govkit/cards/`, `govkit/rules/`, `govkit/docs/hand-over.md`, `tests/govkit/`), research entries 30, 40 and 42 on the `records` branch (`research.md`), the live Paseo on this host and its installed server and app source, the pi session logs of this project's planners, and the public documentation of the outside tools. For point 2 use only throwaway sessions on the cheapest model, one-line prompts, each labelled `govkit-research=one-place-and-owner`, in ONE workspace created with `paseo workspace create --background` for one throwaway folder under /tmp (a second such workspace only for the two-workspace trials), always passing the workspace. Touch no existing agent, workspace, project, heartbeat or schedule; do not restart the daemon; install and update nothing. Before you finish: archive every agent, archive the workspaces, delete the project, remove the folder, and list in the report what you made and that it is gone.

## Budget and stop
About 30 minutes and at most 8 throwaway sessions. Stop when each numbered point has its answer or a stated reason it could not be answered. If time runs short, points 1 and 2 come first.

## Handed to
A worker: fact-finding in the code, the logs and the live host is mechanical, and this session reads little of the repository itself.

---

entry: 46
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 6f2bd9a32
summary: When a change's planner sits in the change's own workspace on the change's folder, what happens to it when the kit archives that workspace and removes that folder at acceptance or withdraw, and what would keep it readable, renamed done?
concerns: one-place-and-owner
status: open

## Question
The need: in this change the planner of a change will sit in the change's own Paseo workspace, on the change's worktree (`.govkit/worktrees/<name>`), and it is the session that runs the acceptance (`govkit route completion …`) and the withdraw route. Today those routes remove the worktree and archive every workspace titled with the change (`removeChange`, `govkit/bin/lib/complete.mjs:369-382`; `archiveWorkspaces`, `govkit/bin/lib/launch.mjs`), which was safe because the planner sat in the main workspace. The approved requirement (sessions R4, "A change ends") says the workers are closed and the workspace archived, while "the planner's session is kept for the owner to read and close"; the new item says the planner is then named `done · <change>`.

Answer, tried live where it can be tried, and say for each whether tried, read from source or assumed:
1. What `paseo workspace archive <id>` (and the service's equivalent the kit uses) does to sessions in that workspace: an idle one, one in a turn (the planner itself runs the command that archives its own workspace), and one already archived. Is the archived workspace and its sessions still listed, readable (`paseo agent logs`, `inspect`) and revivable by `send`?
2. What a Paseo session does whose working folder is removed while it is idle, and while it is in a turn: does its next turn start, do tool calls fail, can it still be renamed and read?
3. What Paseo offers for leaving a session readable while its workspace's folder is gone (for example archiving the workspace after the session, or a workspace on another folder), and the order of steps that would leave the planner readable as `done · <change>` while its workers are closed, the folder removed and the branch merged or deleted. List the ways; do not choose.
4. In the kit's code: which commands the planner would run after the folder is removed (the end of `route completion`, its report), and whether any of them needs the folder.

Decision it serves: how this plan handles the end of a change whose planner sits in the change's workspace: the order of rename, close, folder removal and workspace archive, and whether sessions R4's "planner's session is kept" holds as written or needs a wording change put to the owner.

## Where to look
The kit's code at main (`govkit/bin/lib/complete.mjs`, `launch.mjs`, `action.mjs` withdraw path), research entries 30, 40 and 42 and the research report drafted for this change (`.govkit/drafts/plan-one-place-and-owner/research.report.md`, section 2) so as not to repeat them, Paseo's help and installed source (`@getpaseo/server`), and live throwaway trials. For the trials use only throwaway sessions on the cheapest model, one-line prompts, each labelled `govkit-research=one-place-and-owner-end`, in throwaway workspaces created with `paseo workspace create --background` on throwaway folders under /tmp (one git repository and one worktree of it), always passing the workspace. Touch no existing agent, workspace, project, heartbeat or schedule; do not restart the daemon; install and update nothing. Before you finish: archive every agent, archive the workspaces, delete the project, remove the folders, and list in the report what you made and that it is gone.

## Budget and stop
About 20 minutes and at most 5 throwaway sessions. Stop when each point has its answer or a stated reason it could not be answered; points 1 and 2 come first.

## Handed to
A worker: these are host facts best found by trying, which this session does not read or run itself.

---

entry: 47
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 6f2bd9a32
summary: For each part the approved plan one-place-and-owner changes, the exact functions and lines, what each does now, and the tests and texts that pin today's behaviour
concerns: one-place-and-owner
status: open

## Question
The plan's Meaning is approved: read `plans/one-place-and-owner/plan.md` in this worktree (Executive summary, Parts affected, What changes where, Decisions) and the item `.govkit/drafts/plan-one-place-and-owner/item.work-has-one-place-and-owner.md`. The reports already drafted (`research.report.md` in the same folder, two entries) hold the first map of the code; build on them, do not repeat them. The planner will write the tasks from your answer, so give facts at the current commit with file and line, for each of:

1. Starting the planner at the yes: `handPlanningOn` and its dispatch (`hand.mjs`), `carryOn` and the routes `intent approved` / `intent approved and planning` (`action.mjs`), `openRun`: what a function would take to make branch, worktree and workspace before a plan exists (what of `openRun` can be split out), where the start record and drafts would need to live, and how the kit's first message to the planner could be composed from the records (what text `handPlanningOn` writes today).
2. Stage: `stageOf` and `draftDir` (`target.mjs`) and every caller that decides "intent" vs "open" by the branch existing (list them: `not-at-intent`, `readyToPlan`, `next`, `status`, `start`); what each would do with a branch that exists with no own commits and no plan approval.
3. The old session: where a route, `record submit`, `open` and `hand` learn the calling session (`ownSession`, `PASEO_AGENT_ID`, pi's environment), and the single place a refusal "this change was handed on to <planner>" would sit; where `hand.json` of a `handed-on` hand-over is found from the primary checkout and from the worktree.
4. The one-stop path for one small item: every text and code path that implements it (card step 12 Ask, `plan written` recording both approvals, `check-route` behaviour, tests such as `action-corrections.test.mjs:414`, `check-route.test.mjs:334`).
5. The end of a change: `finish`, `removeChange`, `archiveWorkspaces`, `endHands`, the `withdrawn` path: what to change so that workers are closed, the folder removed, the planner's workspace left unarchived and the planner renamed `done · <change>` on acceptance; how the kit can know which session is the planner (`hand.json` `ref`, the calling session).
6. Names: `renameSession`, `renameLine`, `startWorker` titles; where `start planning` decides it runs in the main checkout; what a `govkit name <keyword>` command needs (the command table in `govkit/bin/govkit.mjs`, `help` text, the commands list in AGENTS.md and `govkit/docs`).
7. The reading limit setting: how `config.mjs` reads and refuses keys, how `intake` was added (as the pattern), and where the planning card prints the Profile block so a line with the number can go beside it.
8. Texts: every line in `govkit/cards/planning.md`, `govkit/cards/completion.md`, `govkit/rules/*.md`, `govkit/docs/hand-over.md`, `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md` and the AGENTS.md static block (and how it is rendered: `render.mjs --static`) that says the same session writes intent and plan, the one-stop path, the planner sits in the main workspace, the workspace is archived at the end, or nothing about a reading limit where the research step is described.
9. Tests: for each of 1-7, the test files and test names that pin today's behaviour and would change, and the nearest existing test to copy for new behaviour; and the project's check from `govkit.yaml` (which test files it runs, how long).

Decision it serves: the plan's Tasks: which files each task changes, in what order, and which test proves it. Give the facts; do not choose.

## Where to look
The repository in this worktree (the change branch, at main's code): `govkit/bin/`, `govkit/cards/`, `govkit/rules/`, `govkit/docs/`, `govkit/*.md`, `AGENTS.md`, `govkit.yaml`, `tests/govkit/`. Repository only; no live Paseo trials, no outside sources.

## Budget and stop
About 25 minutes. Stop when each point has its facts with lines; points 1, 2, 3 and 5 first.

## Handed to
A worker: mechanical reading of code and tests; the planning session reads little of the repository itself.

---

entry: 48
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
authority: none needed
base: 6f2bd9a32
summary: Today a session is named and placed by the kit in only three ways: `start planning` and `open` rename the calling session "planning", then the change's name (never `main`, never `done`), `hand` starts workers in the change's workspace once `open` has made it (before that, in the caller's own workspace), and `hand --unit planning --brief` starts one detached planner on the profile the ratings call for, with the brief as its first message, in the primary checkout's workspace before `open` and the change's after it; nothing counts what a planner reads. Live on Paseo 0.20.1 (newest 0.20.2; 4 throwaway sessions): no command or tool moves a session to another workspace (`update_agent` takes only name and labels; an extra `workspaceId` is accepted and ignored), a session is renamed from outside and from inside, a child can be started in another workspace than its parent (own cwd, parent label kept, finish notice delivered to an idle parent), and archiving the parent archives its same-workspace child but only unparents a child in another workspace. In the last ten changes the planning session read a median of 18 repository files (range 1 to 37; 7 of 9 above three) before its first reply or research hand-over, at $0.7 to $5.0 a session; only 5 of the 10 used research workers ($0.6 to $6.0).
concerns: one-place-and-owner
answers: 1
outcome: answered

## Answer

Marks: **observed** = seen live or run here; **source** = read in the repository or in the installed Paseo code; **inferred** = my reading. Line numbers are at main, 6f2bd9a32.

### 1. What the repository does today

**(a) Where a session is started, named, renamed and placed**

1. `govkit start planning <name>` (`govkit/bin/lib/action.mjs:515`, `renameLine` at 296): if the caller runs under Paseo (`ownSession`, `launch.mjs:310`, reads `PASEO_AGENT_ID`), it is renamed `planning · <name>` once with `paseo agent update <id> --name …` (`renameSession`, `launch.mjs:115`; it first runs `paseo inspect` and leaves a session already so named, or one titled with a worker role, alone). It also renames at the first `start` of any action of an open plan (`stage === 'open'`, same line). It starts no session and makes no workspace or folder: `start` makes none (`hand-over.md` 92-99). The drafts live in `.govkit/drafts/<name>` of the primary checkout until `open` (`target.mjs:56`). Pinned by `hand-rereview.test.mjs:306`, `launch.test.mjs:122`.
2. `govkit hand <name> --unit research|tasks|plan-review|delivery-review` (`hand.mjs:400-410`): title `<unit words> · <name>` (e.g. `research · <name>`, `execution · tasks 1,2 · <name>`; 60 characters at most, `launch.mjs:419`). Before `open` (`stageOf` = no change branch) no workspace is made and the worker starts in the caller's own workspace; after `open` `ensureWorkspace` (`launch.mjs:86`) finds or makes the workspace titled with the change's name on the worktree (found by folder and title, made with `paseo workspace create --isolation local --path <worktree> --project <id> --title <name>`) and the worker starts there. With a launcher that has `startNotify` and no `--wait`, the worker is created through the local service as a child of the handing session with the finish notice (`createWithNotice`, `launch.mjs:424`; request shape `createAgentRequest`, `launch.mjs:417`, workspace optional: `launch-contract.test.mjs:108-110`) and is **not** detached; otherwise `paseo run --background --workspace <id>|none --cwd … --label govkit-plan/unit/hand=…` and `paseo agent detach` when started from inside a session (`launch.mjs:137-170`; `launch.test.mjs:111`, `launch-contract.test.mjs:122`). Labels: `govkit-plan`, `govkit-unit`, `govkit-hand`. Pinned by `hand-packets.test.mjs:29, 295, 318`, `hand-rereview.test.mjs:306, 334`, `hand-return.test.mjs:24`.
3. `govkit open <name> --items … --approved "<words>"` (`openRun`, `action.mjs:1347-1396`): creates the branch `change/<name>` and its worktree (`.govkit/worktrees/<name>`, `paths.mjs:27`) from the default branch, moves the plan draft and drafts there, then `workspaceLine` (`action.mjs:287`) makes the change's workspace and `renameLine` renames the caller. The output says the caller "cannot be moved into it and stays where it is" (1393-1396). Pinned by `hand-packets.test.mjs:295, 318`, `open.test.mjs:152` (a failure after the worktree is made removes branch and worktree).
4. `govkit hand <name> --unit planning --brief <file>`: see (b).
5. End of the change: `completion › accepted` removes the worktree and archives every workspace titled with the change on the primary checkout and the worktree (`removeChange`, `complete.mjs:369-382`; `archiveWorkspaces`, `launch.mjs:~268`); the route `withdrawn` does the same (`action.mjs:1146-1152`). Pinned by `hand-packets.test.mjs:306`, `launch.test.mjs:75`, `hand-end.test.mjs:59, 76, 88`. The change's planner is not renamed at the end: no `done · <name>` exists in the code (searched `govkit/bin`, cards, rules). No `main · <topic>` name exists either (same search): a session that has not started planning is never named by the kit.
6. Nothing in the kit sets a session's name from outside except as above; `startWorker` passes `title` at creation.

**(b) `hand --unit planning --brief` (`handPlanningOn`, `hand.mjs:463-497`; dispatch at 323-331 and 344)**
- Refuses without a launcher (`no-launcher`), without a readable non-empty brief (`no-brief`), or while a worker of the change is out (`worker-out`, because the notice and wake-ups go to the handing session). Allowed from inside any action or none ("Planning is handed on at any point", 323).
- Profile: `resolveRole(kitRoot, WORKFLOW.planning = 'planner', {ratings, plan, choice})` (`models.mjs:26`): the ratings pick it (openness and reach only: normal planner when both low, or one middle and one low; strong architect when both high; strong planner otherwise: `rules/ratings.md` "Who runs on what", 146-170); a model the owner named wins; no ratings: strong planner. `hasModel` refuses a model the host does not offer.
- Starts one session titled `planning · <name>`, labels `govkit-plan`, `govkit-unit=planning`, `govkit-hand=<id>`, first message = the brief text, cwd = the caller's checkout (`ctx.repo`: the worktree once open). Workspace: `open ? ensureWorkspace(primary, repo, name) : none` (480), so **before `open` it starts in the caller's own workspace** (the output says "the planning session's own"), and after `open` in the change's. It is started without the notice (`notify` not passed) from inside a session, so `startWorker` detaches it (`launch.mjs:167`): it is an independent session, not a child.
- Records `.govkit/hand/<id>/hand.json` in the checkout: `{unit: 'planning', action, target, plan, head, role, profile, profileWhy, provider, model, thinking, launcher, ref, workspace, state: 'handed-on', started, logFile}`; it does not record the handing session. Nothing is waited for; no wake-up, no notice.
- The new session finds the records from its brief and from the repository: the first look stays in the start record (`.govkit/drafts/<name>/.start.json`), the drafts stay, and the brief tells it to run `govkit next <name>` (output text, 495-497). Pinned by `hand-packets.test.mjs:571` (title, workspace, profile, brief as first message, recorded, not waited for) and `:592` (from inside another action, and with no action started; the start record is left as it is).
- What the old session may still do: **nothing in the code stops it.** Rule 6 (`rules/always.md`) and `hand-over.md` 575-583 say "the first session writes nothing more for it"; no command refuses a route taken by the old session. I did not find a check, and no test pins one (inferred from reading `routeRun`; not tried).

**(c) `govkit open` and what would have to hold for the branch, worktree and workspace to exist at the owner's yes to what is wanted**
- `open` makes the branch and worktree only after: the owner's words (`--approved`), a plan draft that parses and is for the named items, a `plan written --check` whose fingerprint still matches the draft (`changed-since-check`, 1357-1368), and drafts that parse. It is called at the stop for the **Meaning**, not at the intent stop; at the intent stop (`intent approved`) nothing but records is committed on the records branch, and the route refuses once the branch exists (`not-at-intent`, `action.mjs:766-767`).
- Today the branch, worktree and workspace do not exist before that yes; the card says "No branch or worktree exists until the owner says yes", and a no "removes everything: the route removes the branch, worktree, drafts and workspaces" (`planning.md` Notes). In code this is `withdrawn` with `bare = ownCommits(repo) === 0` (`action.mjs:953`) → `removeChange(…, {force: true})` (1136-1141) and the governance-ledger `withdrawn` entry (`withdrawnEntry`, 671-681); if the branch holds commits it is kept and the route prints how to remove it. Pinned by `batch3b.test.mjs:14, 26`, `open.test.mjs:237, 405`, `hand-end.test.mjs:59, 76`.
- So for "folder and workspace from the owner's yes to what is wanted": the pieces exist (`worktree add` at `action.mjs:1379`, `ensureWorkspace`, `removeChange` with `force`), but `openRun` requires a checked plan draft and takes `--items`; there is no entry point that makes the branch/worktree/workspace at the intent stop, and the `withdrawn` removal is written for "nothing committed on the branch". At the intent stop commits go to the records branch, not the change branch, so a bare-removal path would still hold (inferred from reading; not run). `readyToPlan` (called at 1351) is the gate that an item must be approved and ready; not read in full.

**(d) The two intent routes, the one-stop path and who writes what**
- `planning.md` routes: `intent approved` → end ("intent recorded"; also prints "What can be planned now"); `intent approved and planning` → `planning` (`carryOn`, `action.mjs:1132`: the drafts committed are removed but the start record is kept, so `open` and `plan written` follow **in the same session**; card steps 12-13). Both share one check (`CHECKED_ROUTES`, 37-38, `checkGroup` 74). Both are refused while the first look is missing (`no-first-look`, 776) and when the session is on a weaker profile than the ratings call for and no recorded choice covers it (`planner-weaker`, 781-785; options listed: change the session's model, hand planning on, carry on).
- One small item in one stop: step 12's Ask text and step 16; the plan is drafted and its Meaning written before the stop, `plan written --check` is the single check, one answer goes to `govkit open … --approved`, and `plan written` records both approvals. Pinned by `action-corrections.test.mjs:414`, `check-route.test.mjs:334` (simple work asked once).
- Who writes what: the planning card is one context from first look to tasks ("Context: same"; profile `planner`). The same session writes the intent (purposes, items), the plan's Meaning and tasks (steps 11, 13-17); research goes to a worker (step 6); rule 6: "The session that starts `planning` for a change owns it to the end", may hand it on with `govkit hand <name> --unit planning`, and workers "commit nothing". The card's last note: "When more than half of an approved meaning is replaced, hand planning to a fresh context". The item's "main session shows the item, a planner writes the plan" split does not exist today: one session does both unless the owner takes the `planner-weaker` option 2 or the kit offers a cheaper planner at the last ask (`ratings.md` 178-190).

**(e) First look, profile comparison, intake**
- First look: `start planning` with no look prints a "## First look" block asking for the three ratings before anything is drafted (`action.mjs:392-393`); `govkit level <name> risk … openness … reach … --why …` stores it (`setFirstLook`, `level.mjs:123`, in the start record); it gives the profile called for and says how far research goes (`firstLookLine`, `researchLine`, `plan.mjs`). It is "an educated guess from the owner's intent and from what the repository, its history and its follow-ups show": the card step 1 does not forbid reading code, and nothing limits it. Pinned by `action-intent.test.mjs:800, 811`.
- Profile comparison: `govkit models <plan>` (`modelsList`, `models.mjs:261`) and `standing`/`standingAt` (222-231) compare the session's model and effort with the profile called for; the model comes from Paseo's `inspect` (`sessionNow`, `launch.mjs:216`) or pi's environment, else "cannot be read: not stopped". `placeSession` (212) maps a session to a profile. Pinned by `check-route.test.mjs:385-401`, `models.test.mjs`.
- Intake profile: `intake: normal-architect` in `govkit.yaml:7` (this repository), read by `intakeProfile` (`models.mjs:153`; default strong planner), validated in `config.mjs:60-63`; `start planning` prints under "## Profile" the intake profile and where the session stands (`intakeText`, `models.mjs:244`; `action.mjs:391`). It stops nothing. Pinned by `models.test.mjs:167, 177`, `action-intent.test.mjs:811`.

**(f) What counts, limits or records a planning session's reading today**
- Nothing counts or limits it. `govkit measure <plan>` (`measure.mjs`, tested at `convenience.test.mjs:57`) reads the hosts' session logs after the fact and reports sessions, tokens, cost by role, elapsed time, owner messages and review entries, **not files read**. `rules/research.md` says "How deeply each is read is proportional to the decision" and the card (step 6) says the planner may answer a repository fact itself "when you have already read the code"; no number appears. `grep` of `govkit/` for a limit on files read found none.
- `usage.mjs`/`usageTrailers` (`action.mjs:647`) put the session's token use on route commits; this is per session, not per file.

[note] `measure` counts a whole planning session under each change it served, so two pairs of changes share one cost: `levels` and `move-from-old-kit` (session 01a242a3, $122.57, 921 turns, started 2026-12-04) and `profiles` and `intake-setting` (session 01a251ed, $23.47). Their per-change totals overlap. · evidence: `bin/govkit measure <plan> --json` for those four.

### 2. What Paseo offers (installed 0.20.1; `npm view @getpaseo/cli version` gives **0.20.2**; nothing updated)

Live trial, 4 throwaway sessions (cheapest model `claude-bridge/claude-haiku-5-5`, thinking low, provider `pi`, label `govkit-research=one-place-and-owner`), in two background workspaces of one throwaway project: WA on `/tmp/gk-r4/dirA` (a git repository), WB on `/tmp/gk-r4/wtB` (a worktree made with `git worktree add -b wtb`, which Paseo reported as `isolation: worktree` when I made the workspace with `--isolation local --path`).

- **Move a session to another workspace or folder.** *Observed:* no command does it. `paseo agent` has `ls, run, import, attach, logs, open, stop, delete, send, inspect, wait, mode, archive, reload, detach, update`; `agent update` takes `--name`, `--thinking`, `--label` only; `paseo workspace` has `setup, create, ls, rename, archive`. The service's `tools/list` (39 tools without a caller id; entry 42 saw 46 with one) has `update_agent` with `agentId, name, labels, settings`. I called `update_agent` with an extra `workspaceId` for the main session: it returned `{"success": true}` and the session stayed in WA, cwd unchanged (checked with `inspect` and `ls --json`); a label `paseo.workspace=<WB>` was stored as a plain label and moved nothing. *Source:* the server's handler `handleUpdateAgentRequest(agentId, name, labels, requestId)` (`@getpaseo/server dist/server/server/session.js:2388, 3016`) takes only name and labels; no `move`/`reassign` function exists in the installed server source (searched). So "the host cannot move a running session" is **tried** (CLI help, live service call) and **read from source**. Not tried: `paseo agent import`, `reload`; the desktop app on screen.
- **Rename from outside.** *Observed:* `paseo agent update <id> --name "main · renamed-outside"` and MCP `update_agent` `name` both changed the name at once (also while idle). **From inside.** *Observed:* a session told to run `paseo agent update $PASEO_AGENT_ID --name '…'` renamed itself (this is what `renameLine` does). `paseo workspace rename <id> <title>` and MCP `rename_workspace` / `update_workspace` (title and metadata) also exist; `paseo workspace rename` changed WB's title (observed). A rename does not change the notice, the parent label or the workspace.
- **Start a session in a named workspace on a worktree just made.** *Observed:* create_agent with `workspaceId` = WB (through `POST http://127.0.0.1:6767/mcp/agents?callerAgentId=<parent>`, the kit's way) returned `cwd: /tmp/gk-r4/wtB`, `workspaceId: WB`; `paseo workspace create` accepted the plain `git worktree add` folder. Top-level `create_agent` without `workspaceId` makes a new local workspace (tool description, *source*, not tried). `paseo workspace create --isolation worktree` (a Paseo-managed worktree: `--mode branch-off|checkout-branch|checkout-pr`, `--new-branch`, `--base`, `--worktree-slug`) is in the help; not tried (it would make a branch and folder under Paseo's home).
- **A child in a different workspace than its parent.** *Observed:* yes. Parent P (main session, in WA, detached, idle) created C1 in WB and C2 in WA with the notice. `inspect` and `ls --json` show C1: workspace WB, cwd `/tmp/gk-r4/wtB`, `ParentAgentId = P`, labels `paseo.parent-agent-id` and `paseo.parent-server-id`; C2 the same with WA. Both finish notices (`[Agent finished] <title> … <agent-response>done</agent-response>`) reached P's log within about 30 s; the idle P started a model turn for each and replied (two turns for two notices). The CLI shows no nesting (`paseo ls` has no parent column; only the labels and `inspect` do).
- **A planner that is in a change's workspace and sees notices from its own children in that same workspace.** *Observed:* C2 (child of P in P's workspace WA) and D (a child of C1 in WB, C1's own workspace) both delivered their notice to their parent as a message in its log. *Source (entry 42, not repeated):* a same-workspace child is not a workspace root, gets no tab and does not count in the workspace's activity; a child whose workspace differs from its parent's is a root, so in the app code it is listed like any session. I did not open the app: the screen is not tested.
- **What happens when the parent ends.** *Observed:* `paseo archive P` (the main session in WA): C2 (same workspace) was archived at the same instant (`closed`, same `ArchivedAt`); C1 (WB) was **not** archived: it stayed `idle`, its `paseo.parent-agent-id` label was removed and only `paseo.parent-server-id` stayed (it is now unparented). Archiving C1 then archived its same-workspace child D (which was still running a 60-second command; `paseo archive D` directly was refused `AGENT_RUNNING` without `--force`). This confirms, live, entry 42's source reading of `shouldDetachFromArchivedParent`. After it, C1 would no longer have P as parent and a notice to P would be dropped (entry 42 source: the notice is suppressed once the parent label no longer names the caller; a parent archived anyway drops it).
- **Cost of a notice to a planner (observed here, cheap model, not representative):** each notice starts a turn in the idle parent. Entry 42, section 2, gives the figures for a strong planner (median $0.26 after 5 to 60 idle minutes; median $2.77 after 60 or more).
- **Not in Paseo today (from help and tool list):** a command to list a workspace's sessions grouped, a move, or a "pin a session to a workspace" option; `create_agent` fields are `title, provider, labels, settings, initialPrompt, background, workspaceId, notifyOnFinish, serverId`.

Cleanup (done): see the end of this report.

### 3. This project's own records: reading before the first hand-over or ask, last ten changes

**How picked.** The last ten changes accepted on main (`git log main --grep "completion: accepted"`): session-orchestration, move-helper-fixes, card-faults, intake-setting, profiles, risky-effects-and-hold, levels, projects-stay-current, model-selection, move-from-old-kit (2026-12-05 to 12-08). For each, the planning session(s) listed by `bin/govkit measure <plan> --json` (session ids in the plan's ledger), read from pi's logs in `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal*--/`. I took the **first** planning session of each change; where two worked on it the second is noted. For each session, in order: **cut** = the first bash call that is a research hand-over (`--unit research`) or the first assistant message with text and no tool call (a reply or ask to the owner). **Files read** = distinct paths named in `read` tool calls and in the operands of `cat`, `sed`, `head`, `tail`, `nl`, `less`, `awk`, `jq` in bash calls before the cut; grep/rg calls are counted apart as searches (they show lines but name no file). Repository = a relative path or one under `/home/ubuntu/Dev/osgk-minimal`; the rest ("outside") are `/tmp` hand-off files, session tool-result files. This is a regex reading of the logs, not `measure.mjs` (which reads no files read); the count has small noise (a few sed expressions counted as paths; reads through other commands or by `govkit` itself are not counted). Cost before the cut = the assistant turns before it, priced with `govkit/config/prices.yaml` and not de-duplicated (about 25% above `measure` for one session: 5.47 vs 4.35 for 01a253b0).

| change | planning session | cut | repo files read | outside files | grep/rg calls | assistant turns | cost before cut | research workers of the change (`measure`) |
|---|---|---|---|---|---|---|---|---|
| session-orchestration | 01a252ac | first reply | 3 | 4 | 3 | 19 | $1.44 | 5 workers, $6.00 |
| move-helper-fixes | 01a253b0 | research hand-over | 1 | 4 | 2 | 12 | $0.75 | 1 worker, $0.62 |
| card-faults | 01a252d7 | first reply | 16 | 6 | 51 | 41 | $3.04 | none |
| intake-setting | 01a251ed (a continuation of the `profiles` planner, started at a hand-over) | first reply | 0 | 0 | 0 | 1 | $0.10 | none |
| profiles | 01a251a3 (then 01a251ed) | first reply | 20 | 1 | 13 | 20 | $3.18 | 1 worker, $0.79 |
| risky-effects-and-hold | 01a251d8 | first reply | 37 (3 by the read tool) | 33 | 87 | 100 | $4.96 | 1 worker, $1.06 |
| levels | 01a242a3 (a session of 921 turns from 12-04; also the first planner of move-from-old-kit) | first reply of the session | 26 | 14 | 21 | 26 | $3.70 | 1 worker, $1.14 |
| projects-stay-current | 01a24b90-4433 | first reply | 12 | 0 | 7 | 17 | $0.68 | none |
| model-selection | 01a24b90-2d6f | first reply | 18 | 0 | 19 | 23 | $1.15 | none |
| move-from-old-kit | 01a242a3 (shared) and 01a249f4 | first reply (01a249f4) | 20 (01a249f4) | 2 | 15 | 44 | $2.14 | none |

- Excluding intake-setting (a continuation, nothing to count): repository files read before the cut: 1, 3, 12, 16, 18, 20, 20, 26, 37; **median 18**; 7 of 9 above three. Cost before the cut: $0.68 to $4.96 (median $2.14).
- Whole-session planning cost (`measure`): $4.35 (move-helper-fixes) to $31.91 (session-orchestration), with the two shared sessions at $122.57 and $23.47.
- Research workers were used by 5 of the 10 changes (session-orchestration, move-helper-fixes, profiles, risky-effects-and-hold, levels), costing $0.62 to $6.00 each change (sonnet-5-5, executor profile); for the other 5, the planner read the repository by itself and handed nothing to research. Where research workers were used, the planner had still read 1 to 37 repository files first (median of those five: 20).
- Limits: the cut at "first reply" is the first assistant text without a tool call, which can be a status line, not an ask; for `levels` and `move-from-old-kit` the first session started days before the change, so "before the first reply" is the session's, not the change's; one session (the `profiles` second half) began mid-change. The count does not say whether the reading was needed. Cost per file read is not separable from the turn's cost.

### 4. How other orchestration tools separate intake from planning and ownership (documented only)

- **Claude Code agent teams** (`https://docs.claude.com/en/docs/claude-code/agent-teams`, read 2026-12-08, experimental): "One session acts as the team lead, coordinating work, assigning tasks, and synthesizing results. Teammates work independently, each in its own context window". A teammate "receives the spawn prompt from the lead. The lead's conversation history does not carry over"; it loads the project's CLAUDE.md, MCP servers and skills. Hand-over of ownership = the spawn prompt (text the lead writes) plus a shared task list; a finished teammate "automatically notifies the lead and includes its final answer". Names: the lead names teammates in its spawn prompt; with the feature on Claude "can give a subagent a name by passing a `name` parameter", which makes it addressable and resumable by name (subagents page, "Subagent names"); the app shows teammates as rows in an agent panel.
- **OpenAI Agents SDK handoffs** (`https://openai.github.io/openai-agents-python/handoffs/`): a triage agent hands to a specialist as a tool call (`transfer_to_<agent_name>`); "it's as though the new agent takes over the conversation, and gets to see the entire previous conversation history" unless an `input_filter` or nested-history setting changes it; structured data can pass as `input_type`. Naming: the `Agent(name=…)` is the identity; the tool name is derived from it. Ownership passes inside one run; there is no separate workspace.
- **LangGraph supervisor** (`https://github.com/langchain-ai/langgraph-supervisor-py` README, read 2026-12-08; the README now recommends the supervisor pattern directly via tools): a supervisor "controls all communication flow and task delegation"; the default handoff tool "passes **full** message history … as well as a tool message", customisable with a task description argument; agents are named at creation (`name="math_expert"`, `supervisor_name=…`), which also names the handoff tools. Hierarchies of supervisors are allowed.
- What none of these documents: a separate folder or workspace made for each unit of work, or a limit on how much the lead reads before handing on. (Not found in the three pages; other tools not checked.)

## Repository surfaces
- `govkit/bin/lib/launch.mjs` (`ensureWorkspace` 86, `renameSession` 115, `startWorker` 137, `ownSession` 310, `archiveWorkspaces` ~268, `createAgentRequest` 417, `createWithNotice` 424): where a session is started, named and placed; exists. Tests `tests/govkit/launch.test.mjs`, `launch-contract.test.mjs`.
- `govkit/bin/lib/hand.mjs` (dispatch 323-344, research and other units 360-455, `handPlanningOn` 463-497): exists. Tests `tests/govkit/hand-packets.test.mjs:571, 592`, `hand-rereview.test.mjs`, `hand-return.test.mjs`.
- `govkit/bin/lib/action.mjs` (`workspaceLine` 287, `renameLine` 296, start rename 515, `plannerStanding` 575, `withdrawnEntry` 671, `routeRun` 742 with `planner-weaker` 781, `carryOn` 1132, `openRun` 1347): exists. Tests `action-intent.test.mjs`, `action-corrections.test.mjs`, `check-route.test.mjs`, `open.test.mjs`, `batch3b.test.mjs`.
- `govkit/bin/lib/complete.mjs` (`removeChange` 369) and `govkit/bin/lib/target.mjs` (`stageOf` 31, `draftDir` 56): end of change, stage and drafts; exists.
- `govkit/bin/lib/models.mjs`, `config.mjs`, `govkit.yaml`: profiles, standing, intake; exists. Tests `models.test.mjs`.
- `govkit/bin/lib/level.mjs` (`setFirstLook` 123), `plan.mjs` (`firstLookLine`, `researchLine`): first look; exists.
- `govkit/bin/lib/measure.mjs`: reads costs from session logs; **does not read files read**; exists but not used for reading counts (the count in point 3 was made apart). Test `convenience.test.mjs:57`.
- `govkit/cards/planning.md`, `govkit/rules/always.md` rule 6, `govkit/rules/ratings.md` "Who runs on what", `govkit/rules/research.md`, `govkit/docs/hand-over.md` (Workspaces 92-130, Handing planning on 570-583): the text; exists. A limit on a planner's reading: **missing**. A name `main · <topic>` and `done · <change>`: **missing**. A change's folder and workspace before the plan's Meaning is approved: **missing** (`open` is the only maker).
- `records` branch `research.md`, entries 30, 40, 42 (the finish notice, children, archive cascade, cost of a wake-up): exists; this entry builds on 42 and does not repeat it.
- `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal*--/*.jsonl`: the planner logs read for point 3; exists.
- Installed Paseo: `@getpaseo/cli` 0.20.1 and its `@getpaseo/server` `dist/server/server/session.js` (update handler 2388, 3016); exists.

## External sources
- Paseo 0.20.1 installed (`paseo --version`); newest published `@getpaseo/cli` 0.20.2 (`npm view`, 2026-12-08); `paseo agent update --help`, `paseo workspace --help`, `paseo workspace create --help`, `paseo run --help`; service `tools/list` at `http://127.0.0.1:6767/mcp/agents` (39 tools).
- Claude Code agent teams: `https://docs.claude.com/en/docs/claude-code/agent-teams` (45,087 characters read in part: the opening, "Context and communication", "Give teammates enough context") and the subagents page, section "Subagent names", fetched 2026-12-08.
- OpenAI Agents SDK, Handoffs: `https://openai.github.io/openai-agents-python/handoffs/`, fetched 2026-12-08.
- LangGraph supervisor README: `https://raw.githubusercontent.com/langchain-ai/langgraph-supervisor-py/main/README.md`, fetched 2026-12-08.

## What this changes
- **Starting the planner.** `hand --unit planning --brief` already starts one detached session on the ratings' profile with the brief as first message, records it `handed-on`, and refuses while a worker is out; what it does not do is make the change's workspace before `open`, give the old session any restriction, or name the old session. A planner started "at the owner's yes to what is wanted" would today start in the **caller's own workspace** (before `open`), and the item's "workspace named for the change" would need that workspace (and the change's worktree) to be made earlier than `open` does.
- **Folder and workspace at the yes to what is wanted.** `ensureWorkspace` needs a folder; `worktree add` is in `openRun` only. Making them earlier is a new call order, not a new capability; the no-removal path (`withdrawn` with `bare`) exists and is tested for "nothing committed on the branch".
- **Moving a session.** The item's claim holds (tried and read from source): no move; so the planner has to be created where it belongs, as the item says. A child can be placed in another workspace than its parent (observed) and keeps its parent label; archiving the parent archives only same-workspace children (observed), so a planner in its own workspace survives the main session being archived, but is then unparented and no longer gives notices to it.
- **Naming.** Rename works from outside and inside (observed), at creation by `title`; today only `planning ·` is set by the kit and `main ·` and `done ·` are not set by it anywhere. A name for a main session, and one set at the end, would be new.
- **The limit on reading.** Nothing counts files read. The logs can be read for it after the fact (point 3 did, by regex), `measure.mjs` does not; the item's "Counting what a session read before it handed research on" is listed under Not included. In the last ten changes the planner read 1 to 37 repository files (median 18) before its first reply or research hand-over, against the item's three; 7 of 9 counted exceeded it; the reading cost $0.7 to $5.0 and half the changes used no research worker.

## Not checked
- The Paseo app on screen: lists, tabs and the "subagent" rows were read from code in entry 42; here only the CLI and the service were used (no GUI on this host).
- A planner in its own workspace with a running worker when the main session is archived; a child with an app tab open when the parent is archived; `paseo workspace create --isolation worktree`; `paseo agent import` and `reload`; starting with `--cwd` that disagrees with `--workspace` (the kit's `checkWhere` guards it; not tried here).
- Whether anything stops the old session from taking a route after `hand --unit planning` (read, not run).
- `readyToPlan` (the gate at the top of `openRun`) in full.
- Reads by commands other than `cat/sed/head/tail/nl/less/awk/jq` and the `read` tool (for example `git show`, `wc`, `ls`) were not counted in point 3; the three sessions of 12-04 and 12-05 were not examined; the claude-bridge logs of the same sessions in `~/.claude/projects` were not read.
- Other orchestration tools (Cursor, Devin, OpenHands, CrewAI, AutoGen) and any documentation of workspace-per-task: not searched, to keep to half a page.

Cleanup (done and checked): Made: the folder `/tmp/gk-r4/dirA` (a git repository) with one worktree `/tmp/gk-r4/wtB` (branch `wtb`), one project `prj_30aec0ea0a6200e7`, two background workspaces (`gk-r4 main` `wks_2bb1b88c98febad6`, `gk-r4 change` `wks_f526cb733d7a7cbf`, renamed `change · renamed`), and 4 sessions (main session P `f3e19627…`, C1 `62ec116b…`, C2 `e8609116…`, D `f1a79211…`), plus scratch files in `/tmp/gk-r4*` and a script folder `/tmp/gk-r4-scripts`. Gone: P archived by the trial; C2 archived with it; C1 archived by me, which archived D; both workspaces archived (`paseo workspace archive`); the project deleted (`paseo project delete`, 0 further workspaces removed); the worktree removed and `/tmp/gk-r4` deleted; the project list is identical to the list taken before (diff empty); `paseo ls -a --label govkit-research=one-place-and-owner` lists none. No existing agent, workspace, project, heartbeat or schedule was touched; `~/.paseo/finish-subscriptions.json` holds one record that is not mine (the planning session's own worker); the daemon was not restarted; nothing installed or updated; nothing committed.

## Supersedes
none.

---

entry: 49
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 6f2bd9a32
summary: Archiving a workspace (CLI and the kit's call are the same) closes every session in it at once, idle or in a turn, and a turn is cut off without a reply, but the sessions stay listed (`ls -a`), readable (`logs`, `inspect`), renameable and revivable by `send`; a session whose folder is removed stays open, readable and renameable but its next turn fails (it starts again when the folder is back); so a planner in the change's workspace is kept readable as "done", then the change only if the workspace holding it is not archived, or it is archived and the planner is then revived, and nothing needs the folder after acceptance except that the planner's shell must leave it before `govkit` is run.
concerns: one-place-and-owner
answers: 2
outcome: answered

## Answer

Marks: **tried** = seen live on Paseo 0.20.1 (5 throwaway sessions, cheapest model `claude-bridge/claude-haiku-5-5`, thinking low, label `govkit-research=one-place-and-owner-end`; five background workspaces on five plain `git worktree add` folders of one throwaway repository under `/tmp/gk-r5`); **source** = read in the repository or the installed `@getpaseo/server` (`dist/server/server/session.js`, `workspace-archive-service.js`); **inferred** = my reading, not run.

### 1. What archiving a workspace does to its sessions

- **An idle session (tried).** `paseo workspace archive <id>` on a workspace holding one idle session A1: the command answered `status: archived, removedDirectory: false`; the session went to `Status: closed, Archived: true` at the same instant (same `ArchivedAt`). The workspace left `paseo workspace ls`. The folder, a plain git worktree, stayed. The session left the default `paseo ls` (it was a background session, so the default list does not show it at all; `ls -a` and `--json` show it).
- **Still listed and readable (tried).** `paseo ls -a` still lists it as `closed`; `paseo inspect` answers (Name, Status, Cwd, ArchivedAt); `paseo logs --tail` returns its whole log.
- **Already archived (tried).** Archiving the same workspace again returned the same answer with the same `archivedAt`: no error, nothing changed. Archiving a session already closed is handled by the kit (`closeSession`, `launch.mjs:330-339`: reads the state first, treats closed as done).
- **Renamed after archiving (tried).** `paseo agent update <id> --name "done · t1"` on the closed session changed the name; the status stayed `closed`.
- **Revived by `send` (tried).** `paseo send <id> "…"` on the closed session started a turn and it answered; afterwards `Status: idle, Archived: false, ArchivedAt: null`, same cwd. But its **workspace stayed archived**: it is absent from `workspace ls`, so the revived session sits in an archived workspace (a session with no listed workspace). Whether the app shows it was not looked at (no screen on this host). (The server has an undo for an archive, `workspace.archive.undo.request`, `session.js:2659`, and a recovery service that unarchives a workspace record; neither was tried.)
- **A session in a turn, archived from outside (tried).** A2 was running `sleep 100`; `paseo workspace archive` without `--force` was accepted at once. A2 went to `closed` at the archive time, and the `sleep` process was gone (`ps` showed none); no reply was written. So the archive interrupts a turn; it does not wait and does not refuse.
- **The planner archives its own workspace (tried).** A3 was told to run `paseo workspace archive <its workspace> --json`, then `sleep 5; pwd`, then reply. Its log shows the archive command, then the second command started, then `[System Error] Pi RPC process exited with code 0`; no `pwd` output and no reply. A3 ended `closed, Archived: true`. So a planner that runs the archive of its own workspace is closed in the middle of its turn: whatever it meant to do after the command did not complete. (Whether the archive command's own answer reached it was not shown in the log.)
- **Source.** `archiveWorkspaceContents` (`workspace-archive-service.js:427-457`) archives every live agent and every stored, un-archived agent whose `workspaceId` is the workspace, and kills the workspace's terminals; it does not look at parent or child. A directory is removed only when Paseo can prove it owns the worktree (`maybeRemoveDirectory`, `:294-310`: "Never delete an unproven directory"); my plain `git worktree add` folders were left in place, which matches `removedDirectory: false`. A workspace made with `paseo workspace create --isolation worktree` (a Paseo-managed worktree) would have its folder removed by the archive, and `workspace archive --force` removes it even with uncommitted changes (help text); **not tried**. The kit makes its change workspaces with `--isolation local` on the kit's own worktree (`ensureWorkspace`, `launch.mjs:98`), so that does not apply; Paseo called these workspaces `isolation: worktree` in its answer anyway, but removed nothing.

### 2. A session whose folder is removed

- **Idle (tried).** A4 idle in a workspace on `/tmp/gk-r5/wt4`; the folder was removed with `git worktree remove --force`. The session stayed `idle, Archived: false`, cwd unchanged in the record, and the workspace was still listed. It could be **renamed** (`agent update --name "done · t4"`) and **read** (`logs`) with no error.
- **Its next turn (tried).** `paseo send` a prompt: the turn failed at once, `Status: error`, with a misleading message (the Claude Code native binary "exists but failed to launch … libc"). The log shows the message received and then `[System Error]`; no tool ran. I read this as the bridge's spawn failing because the session's working folder does not exist (**inferred**: the same session worked with the same binary before and after). With the folder made again (`mkdir`, empty), the next `send` was answered normally and the session went back to `idle`: the error does not stick.
- **In a turn (tried).** A5 was running `sleep 45; pwd; ls -a; echo end-marker`; 15 s in, its folder was removed and it was renamed (`done · t5 (mid-turn)`, accepted at once while `running`). The command finished, printed the old path and an empty listing, and the session replied `done`; the status went to `idle`. So a turn already in progress is not cut by removing its folder; a running shell keeps working in the deleted directory (a bash with a deleted cwd still runs; `pwd` printed the old path). The next turn would then start like A4's (inferred, not sent).
- **Archived workspace whose folder is already gone (tried).** `paseo workspace archive` on A4's workspace worked the same way: `removedDirectory: false`, the session closed, still listed in `ls -a`, `inspect` and `logs` readable.
- **Tools that need the folder (read, observed for node).** A process whose own directory was deleted: `node -e 'process.cwd()'` throws `ENOENT` (observed), and `govkit.mjs:116` calls `process.cwd()` first, without a guard, so `bin/govkit …` run from a shell standing in the removed folder fails until the shell is moved to the primary checkout. `removeChange` already does `process.chdir(primary)` for its own process (`complete.mjs:373`), but a planner's shell is another process.

### 3. Ways to leave the planner readable as `done · <change>` (listed, not chosen)

Facts used: archiving a workspace closes every session in it, planner included, mid-turn; a closed session is still listed (`ls -a`), readable, renameable and revivable; a revived session in an archived workspace is not listed with its workspace; a session whose folder is gone stays open and readable and renameable but cannot run a turn until the folder exists again; the kit's `endHands` skips a planning hand-over (`hand.mjs:693`, `h.unit === 'planning'`), so today the kit never closes a handed-on planner.

- **A. Do not archive the planner's workspace.** The kit archives the workers' sessions one by one (`endHands`, already done), renames the planner `done · <change>`, removes the folder and the branch, and leaves the workspace unarchived. The planner stays open (idle) and readable; the workspace stays listed with a folder that no longer exists. The owner closes the planner (and with it the workspace stays until they archive it). Costs: a workspace on a folder that is gone stays in the app's list; `archiveWorkspaces` would need to leave the planner's workspace out.
- **B. Archive the workspace last and from a session that is not in it.** Workers are closed, the folder removed, the workspace archived by a command outside it, then the planner (now `closed`) is renamed `done · <change>` and stays readable with `ls -a`, `logs`, `inspect`. The requirement's "kept for the owner to read and close" then holds as "closed, readable, revivable by a message" rather than "open". Needs another session or a process outside the planner to run the archive; the planner cannot be the one that does it (its turn is cut: A3).
- **C. The planner renames itself, then the archive is the last thing it does.** Order: rename to `done · <change>`, close workers, remove the folder, archive the workspace, all in one command or script that does not depend on the planner replying afterwards; the planner ends `closed`, readable as in B. Anything the planner wants to say to the owner (the report of the route) has to be printed and shown before the archive step, or written to a file, because its turn ends at the archive.
- **D. Archive, then revive.** After B or C, a `send` to the planner starts it again with the same name; it is `idle` in an archived workspace (not listed with the workspace). It can then be read, but is in a workspace the app does not list, and its next turn works only if its folder exists. (Tried up to the revival; the app's view not seen.)
- **E. Put the planner's workspace on a folder that stays.** A workspace titled for the change on the primary checkout (as `ensureWorkspace` does today with `path: primary`, found by folder and title, `launch.mjs:98-104`), and only the change's worktree removed: the planner's folder never goes. The item wants "the change's own folder" for the planner; this keeps the workspace name but not the folder. Not tried with a planner; `ensureWorkspace` and `archiveWorkspaces` already handle two workspaces of one title on two folders.
- **F. Make the folder removal the last step and keep the folder until the owner closes the planner.** The worktree is kept (as `withdrawn` already does when the branch holds commits: "kept: … they hold commits", `action.mjs:1142`), removed by the owner or a later sweep. The planner stays able to run turns. Costs the clean-up at acceptance.
- Orders that fail: archiving the workspace from inside the planner and then doing anything (A3, cut off); removing the folder and then asking the planner to run a turn that needs a shell (A4, failed turn); expecting a revived session to reappear with its workspace (A1, it did not).

### 4. In the kit's code: what the planner runs after the folder is removed

- `route completion accepted` ends in `finish` (`complete.mjs:~395`): publication, then the cost line, then `removeChange` (`:369-382`: chdir to the primary checkout if the process stands in the worktree; `endHands` closes the workers and removes their wake-ups; `cleanup` removes the worktree and branch; `archiveWorkspaces` archives every workspace titled with the change on the primary checkout and the worktree; drafts removed), then it prints `removed: …` and `This folder was removed; go to <primary>` (`:386-387`), the Report for simple work, "Now ready" (`itemLines(projectItems(primary, defTip))`: reads the primary checkout) and the cost, and ends `next: integrated for <label>`. All of these read the primary checkout, not the worktree. The `withdrawn` route does the same removal (`action.mjs:1136-1152`).
- After it, `completion › accepted` has route `integrated` (an end): the card (`completion.md`) names no later command. The commands a planner would still run: show the owner the report (text already printed), rename itself (`paseo agent update`, needs no folder: A4), read follow-ups/`govkit next` or `govkit status` (need a shell standing in a folder that exists: `govkit.mjs:116`).
- Nothing in these needs the removed folder, provided the planner's own shell leaves it first (`cd <primary>`); the route says so in its last lines, but a shell left in the deleted folder fails any `bin/govkit` call (observed for `process.cwd()`, read for `govkit.mjs:116`).
- The kit never closes or renames the planner session: `endHands` skips `unit === 'planning'` (`hand.mjs:693`); `renameLine` (`action.mjs:296`) is called by `start` and `open` only; no code sets `done · <change>`. Archiving the change's workspace today would close the planner if it sat in it (`archiveWorkspaces`, `launch.mjs:268-282`, matches by title and folder; the planner's session is not named in it); a `handed-on` planner is detached from its parent and sits in the change's workspace once `open` has made it (`handPlanningOn`, `hand.mjs:481`), so on today's code a handed-on planner **is** closed with its workspace at acceptance, mid-turn, and the report the route prints would reach a closed session (inferred from reading and from A3; the route was not run).

## Repository surfaces
- `govkit/bin/lib/complete.mjs` (`finish` ~385-415, `removeChange` 369-382): the end of a change; exists.
- `govkit/bin/lib/launch.mjs` (`archiveWorkspaces` 268-282, `closeSession` 330-339, `ensureWorkspace` 86-109, `renameSession` 115-124): exists. Tests `tests/govkit/launch.test.mjs:75`, `hand-end.test.mjs:59, 76, 88`.
- `govkit/bin/lib/hand.mjs` (`endHands` 688-723 skips `planning`; `handPlanningOn` 463-497): exists.
- `govkit/bin/lib/action.mjs` (`withdrawn` path 1136-1152, `renameLine` 296): exists. No `done · <change>` anywhere: **missing**.
- `govkit/bin/govkit.mjs:116` (`process.cwd()` unguarded): exists.
- `govkit/cards/completion.md`: names no command after the merge; exists.
- Installed `@getpaseo/server` `dist/server/server/session.js:2659, 6681-6745`, `workspace-archive-service.js:294-310, 427-457`: exists.

## External sources
- Paseo 0.20.1 installed: `paseo workspace archive --help` ("Archive a workspace and keep any worktree with uncommitted changes"; `--force` removes the worktree), `paseo ls --help` (default excludes archived and background agents; `-a` includes them), `paseo run --help`; the live trials above. No web sources needed.

## What this changes
- The requirement "the planner's session is kept for the owner to read and close" **does not hold as written** for a planner that sits in the change's workspace and is closed with it: it holds as "kept, closed, readable and revivable by a message" (ways B, C), or as written only if the workspace is not archived (A) or the folder is kept (E, F). The wording either says "kept for the owner to read" (not "close") or the kit leaves the planner's workspace unarchived.
- The planner cannot be the one that archives its own workspace and then finish its work: the turn is cut at the archive. Whatever the route prints or the owner is told has to come first.
- The order that leaves a planner readable as `done · <change>` is: tell the owner, rename, close the workers, remove the folder (its shell moved to the primary checkout first), archive the workspace last or not at all (the rename also works after the archive, tried).
- Removing the folder does not by itself close or break the planner: it stays open and readable; only its next turn fails until the folder exists again.
- Today's `archiveWorkspaces` matches by change title and folder and has no exception for a session; with the planner in the change's workspace it would close the planner, and `endHands` would not rename it.

## Not checked
- The app on screen (how an archived workspace's closed session, or a revived session in an archived workspace, is shown), no GUI on this host.
- A Paseo-managed worktree workspace (`--isolation worktree`): its archive removes the folder (source); not tried.
- The undo of an archive and the recovery service's unarchive; `paseo agent import` and `reload`.
- A real `route completion accepted` run from a handed-on planner in a change workspace (read, not run: it needs a real change); in-turn folder removal followed by another turn (A5's next turn was not sent; A4 showed the idle case).
- Whether the archive command's own output reached the self-archiving session before it was cut (the log shows the call, not its output).
- Parent and child effects of the archive (entry 42 and the report for Question 1 hold them): no child sessions were made here.

Cleanup (done and checked): Made: the folder `/tmp/gk-r5` (a git repository with five plain worktrees `wt1`-`wt5`, branches `w1`-`w5`), one project `prj_d855f03ed7a6d419`, five background workspaces (`t1`-`t5`), five sessions (A1 to A5; each started from this session, so each carried this session as its parent label), and scratch files in `/tmp/gk-r5`, plus one empty folder `/tmp/gk-r5x` (a node cwd test, removed in the trial). Gone: all five sessions archived and `closed`; the five workspaces archived (W1 to W4 by the trials, W5 at the end); the project deleted (`paseo project delete`, 0 further workspaces removed); `/tmp/gk-r5` and `/tmp/gk-r5-projects-before.json` removed; `paseo project ls` lists no `gk-r5` project, `paseo workspace ls` none, and `paseo ls -a --label govkit-research=one-place-and-owner-end` lists no session. No existing agent, workspace, project, heartbeat or schedule was touched; the daemon was not restarted; nothing was installed or updated; nothing was committed.

## Supersedes
none.

---

entry: 50
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 6f2bd9a32
summary: Where the approved plan one-place-and-owner changes today's code, with file and line, what each part does now, and the tests and texts that pin it; the later items were read less closely than the first
concerns: one-place-and-owner
answers: 3
outcome: answered

## Answer
Observed at commit 6f2bd9a32 (not repeating research.report.md).

Item 1, starting the planner at the yes:
- `openRun` (`govkit/bin/lib/action.mjs:1347-1396`) is the one place that makes branch `change/<name>`, worktree `.govkit/worktrees/<name>` (`paths.mjs:27`) and the workspace. It moves the plan draft and drafts there, calls `workspaceLine` (`action.mjs:287`, which uses `ensureWorkspace`, `launch.mjs:86`) and `renameLine` (`action.mjs:296`, `renameSession`, `launch.mjs:115`), then prints that the caller "cannot be moved and stays where it is" (1393-1396). It needs a plan and the approved meaning, because `readyToPlan` (about 1299-1340) refuses with `plan-exists` if the branch exists and `not-started` unless the start record has `action === 'planning'`.
- Split point: lines 1347-1385 (branch, worktree, move of drafts) and the workspace call do not depend on the plan text. The plan check, the approval entry (1339) and the `plan written` commit do. So a function "make branch, worktree, workspace" can be cut out of `openRun` and run at the intent yes. The intent stage today has no branch, so `stageOf`/`hasBranch`/`draftDir` (`target.mjs`) put the start record and drafts under the primary checkout at `.govkit/drafts/plan-<name>` (`paths.mjs draftsDir`); `govkit.mjs:120-121` picks the checkout by `planCheckout`. After the split the stage would be `open` from the yes, so the drafts would live in the worktree, and `checkout(repo, t, ..., 'intent')` calls at `action.mjs:1299`, `level.mjs:141-142`, `items.mjs:27`, `finding.mjs:64`, `record-cmd.mjs:49` and `action.mjs:357,749` assume the stage.
- The routes: `intent approved` and `intent approved and planning` are in `CHECKED_ROUTES` (`action.mjs:38`), share one check group (`checkGroup`, 74), and `intentRoute` (859) commits items and the approval on `records`. `carryStart` (1263-1272) keeps the start record, sets `carriedOn`, clears `hands`, `check`, `usage0`, so the same session goes on to the meaning. Today nothing starts a new session here.
- `handPlanningOn` (`hand.mjs:463-497`, dispatch 323-331 and 344): refuses `no-launcher`, `no-brief`, `worker-out`; allowed from any action or none; profile from `resolveRole(kitRoot,'planner')` (`models.mjs:26`); folder `planning-<stamp>` under `HAND`; it calls `ensureWorkspace` only when the stage is open (481), titles the session `planning · <name>` (476), first message is the brief file. This is the existing machinery for "start one planner"; the plan's change would call it from the route instead of the owner/agent choosing.
- First message from records: today a brief file the caller writes (`--brief`). The kit already composes inputs for a card (`inputs.mjs` ~385-436, `intakeText` for the intent stage "Profile" and "First look") and a worker packet (`hand.mjs:386-398`: card plus inputs plus result template). A first message could reuse that, from the item, the first-look block and the start record.

Naming and ending: no `main · <topic>` or `done · <name>` exists anywhere in `govkit/bin`, cards or rules. `renameLine` always gives `planning · <name>`. `WORKER_ROLES` (`launch.mjs:114`) names the worker titles. `removeChange` (`complete.mjs:369-382`) calls `endHands`, `cleanup`, `archiveWorkspaces` (`launch.mjs:268`) and `archiveNotes`, then removes drafts; `withdrawn` does the same (`action.mjs:1140-1152`, `withdrawnEntry` 671). The planner's own session is not closed or renamed at the end.

Approvals: the item and plan asks are combined or separate by the route: `putToOwner0` (`action.mjs:978-990`) composes simple (`simpleShown`, `plan.mjs:880`), combined intent+plan (`askShown`, `plan.mjs:872`) or separate blocks. `plan.mjs:835-836` has the closing choices "Approve and begin" / "Approve and hold". "Approve and stop" does not exist.

Other plan parts (read lightly): the settings are `config.mjs` (`parseConfig`, tested `models.test.mjs:168-171`, `integrate.test.mjs:69-71`); command help and verbs are `govkit.mjs` (`USAGE` 50, `VERBS` 77, `EXAMPLE` 60, `NOTE` 66), tested by `convenience.test.mjs:29-44` and `hand-packets.test.mjs:350`.

Inferred: the split is feasible because the branch work is independent of the plan text; the risk is the stage assumptions listed above.

## Repository surfaces
- `govkit/bin/lib/action.mjs` (`openRun` 1347-1396, `readyToPlan` ~1299, `carryStart` 1263, `CHECKED_ROUTES` 38, `startRun` ~355-520, `renameLine` 296, `workspaceLine` 287): exists.
- `govkit/bin/lib/hand.mjs` (`handPlanningOn` 463-497): exists.
- `govkit/bin/lib/launch.mjs` (`ensureWorkspace` 86, `renameSession` 115, `startWorker` 137, `archiveWorkspaces` 268, `closeSession` 330, `WORKER_ROLES` 114): exists.
- `govkit/bin/lib/complete.mjs` (`removeChange` 369-382), `target.mjs`, `paths.mjs`, `govkit.mjs`, `models.mjs`, `inputs.mjs`, `plan.mjs`: exist.
- Tests: `tests/govkit/hand-packets.test.mjs` (295, 306, 318, 350, 571, 592), `open.test.mjs` (152, 211, 405), `action-intent.test.mjs` (35, 61, 184, 220, 250, 284, 303, 800, 811), `check-route.test.mjs` (239-262, 334, 345, 387), `hand-return.test.mjs` (394-399), `hand-end.test.mjs` (59, 76, 88), `launch.test.mjs` (75), `batch3b.test.mjs` (14, 26), `models.test.mjs` (167, 177), `render.test.mjs` (132): exist and pin today's behaviour (caller renamed `planning · p1`, caller "stays where it is", no workspace before open, `carriedOn` set, planning refused while a worker is out).
- Texts: `govkit/cards/planning.md`, `cards/completion.md`, `rules/always.md:102-109` (rule 6), `rules/ratings.md:41-44, 66-80, 132, 169-180`, `docs/hand-over.md`, `design.md`, `trace.md:45`, `needs.md:80` (L33), `AGENTS.md` static block: exist.
- Anything named `main · ` or `done · `: missing.

## External sources
none needed

## What this changes
- Item 1 can be built by cutting the branch/worktree/workspace part out of `openRun` and calling it, with `handPlanningOn`, at the intent yes. The stage logic (`stageOf`, where drafts live) is the main thing to change.
- Rule 6 text, `AGENTS.md`'s static block (rendered from `rules/always.md`, so `render.test.mjs:132` and the check that the block is current must be updated together) and `needs.md` L33 / `trace.md:45` all say the planner is handed on by choice and the caller keeps the change; they must change with the code.
- The tests listed above that assert the caller is renamed and stays where it is will need to change.

## Not checked
- The later plan items (settings, completion, cards, docs) were read only as file and line locations, not in full; the packet's truncated text for them was not seen.
- Nothing was run; no test was executed.
- Exact line numbers for `readyToPlan` and `startRun` are approximate ("~").

## Supersedes
none

---

entry: 51
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 6f2bd9a32
summary: For every place in the kit that reads where a change stands (stageOf, hasBranch, draftDir, checkout, stage checks), what it does today and what it must do for a change whose branch and folder exist and whose plan is not yet approved
concerns: one-place-and-owner
status: open

## Question
The plan `plans/one-place-and-owner/plan.md` (this worktree) makes the change's branch, folder and workspace at the owner's yes to what is wanted, before any plan exists, with nothing committed on the branch until the plan's yes; a withdraw before then removes them. The plan review (its entry in `plans/one-place-and-owner/ledger.md`, finding 3) found that the stage of a change is read in about eighty places in ten files (`action.mjs`, `hand.mjs`, `record-cmd.mjs`, `level.mjs`, `items.mjs`, `finding.mjs`, `deliver.mjs`, `inputs.mjs`, `models.mjs`, `render.mjs`, plus `govkit.mjs` `planCheckout` and `target.mjs`), and that `readyToPlan` and `draft plan` refuse once the branch or folder exists.

1. List every place that reads `stageOf`, `hasBranch`, `draftDir`, `checkout(` or compares `stage ===`/`stage !==` (file, line, function), grouped by kind of caller (for example: picks the checkout/drafts folder; refuses at intent; refuses when open; prints status/next; chooses the card's steps). For each group: what it does today for "no branch" and for "branch exists", and what it would do, unchanged, for a branch with no own commits and no plan approval. Mark each place that would then do the wrong thing.
2. Where the kit could read "the plan is approved" from at that point: today the approval sits in the uncommitted start record between `open` and `plan written`. What record or commit exists that a reader could use (the plan ledger's approval entry, a trailer, the start record), and which is read by what today.
3. A change opened by today's kit that is between `open` and `plan written` when the new code merges: what would the new reading make of it.
4. For each group, the nearest existing test (file and test name) that pins it, so a test per kind of caller can be added.

Decision it serves: how task 1 (the new stage reading) is bounded: which places it changes, which record says the plan is approved, and its tests. Give facts with lines; do not choose.

## Where to look
The repository in this worktree: `govkit/bin/`, `tests/govkit/`. Repository only.

## Budget and stop
About 25 minutes. Stop when point 1 is complete and 2 to 4 have their facts. Point 1 matters most: be complete there, read each place.

## Handed to
A worker: a mechanical inventory of the code; the planning session reads little of the repository itself.

---

entry: 52
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
authority: none needed
base: 5e472d2f5
summary: Every reader of stageOf/hasBranch/draftDir/checkout/stage (about 130 lines in 12 files) grouped into 9 kinds; today "branch" means "open" everywhere, so a branch with no plan approval reads as open and is wrong in 7 of the 9 groups; the plan's approval is an approval entry in the committed plan ledger (hasApproval, approvalCommit), not the start record
concerns: one-place-and-owner
answers: 1
outcome: answered

## Answer

Vocabulary used below. "No branch" = `stageOf` returns `'intent'`. "Branch" = `stageOf` returns `'open'` (target.mjs:30-31: `hasBranch` is only whether `refs/heads/change/<name>` exists). "New state" = the branch, folder and workspace exist, nothing committed on the branch, no plan approval; the old code reads it as `'open'` (observed from target.mjs:31). Everything marked WRONG is inferred by reading the code with `stageOf === 'open'` for the new state; no code was run.

The grep `stageOf|hasBranch|draftDir|checkout\(|stage ?[!=]==` over `govkit/bin` finds 132 lines (target.mjs 5, action.mjs 74, record-cmd.mjs 14, level.mjs 22, hand.mjs 9, items.mjs 3, finding.mjs 4, deliver.mjs 4, inputs.mjs 5, models.mjs 4, render.mjs 3 uses of an `options.stage` of the card, govkit.mjs 1 import of `planCheckout`). Besides those, four more readers decide on "a branch exists" without those words: `openPlans` (inputs.mjs:148-162), `openChanges` (install.mjs:213-226), `ratingsOf` (models.mjs:190-203, reads `refs/heads/change/<p>` and the intent drafts folder) and `nextOf` (action.mjs:209-216, `hasBranch`). They are included below.

### 1. The places, by kind of caller

**G1. The primitives that pick the checkout and the drafts folder** (target.mjs)
- `hasBranch` :30, `stageOf` :31, `planCheckout` :34-39, `checkout` :45-55, `draftDir` :56.
- No branch: `planCheckout` returns the primary checkout, or the primary top when the call is typed inside another change's worktree (:38). `checkout` refuses when the checkout is on any `change/*` branch (:51-52, `wrong-checkout`). `draftDir` = `<primaryTop>/.govkit/drafts/plan-<n>/` (:56).
- Branch: `planCheckout` returns the change's worktree (:36). `checkout` requires the current branch to be exactly `change/<n>` (:47-50). `draftDir` = the worktree's own `.govkit/drafts/plan-<n>/`.
- New state, unchanged: calls run in the worktree (what the plan wants); drafts are read from the worktree folder. Not wrong in itself, but it moves where every draft is: the start record, first look, item and purpose drafts, `plan.md` and the approval draft, all of which today sit in the primary folder until `open` moves them (action.mjs:1370-1381 `open` copies them, writes the start record with `stage: 'open'`, then `rmSync(dir)` of the primary folder). Something has to put the start record in the worktree at the yes.

**G2. Callers that hard-code `'intent'` or `'open'` as the draft/checkout place (not the stage read)**
- `'intent'`: action.mjs:336 `planDraftOf`; :1299 and :1303 (`readyToPlan`); level.mjs:70 (`setRatings`, draft), :124 (`setFirstLook`), :140-142 (`level`); models.mjs:199 (`ratingsOf`), :276 (`planningStarted`), :283 (`modelsSet`, reads `draftDir(...,'intent')/plan.md`).
- `'open'`: level.mjs:145, :149, :182; deliver.mjs:290, :292.
- No branch: the draft is read in the primary folder. Branch: these callers still read the primary folder (level.mjs:124, models.mjs:199/276/283, action.mjs:336) because they do not use `stageOf`.
- New state, unchanged: WRONG for every `'intent'` caller if the drafts now live in the worktree: `setFirstLook` (level.mjs:124) finds no start record there (`not-started`), `ratingsOf` (models.mjs:199) misses the first look and the plan draft so the planner profile and `standing` come out `null` ("cannot tell"), `planningStarted` and `modelsSet` (models.mjs:276, 283) say `no-such-plan` only if the branch check at :283 fails (it does not: `hasBranch` is true, so :283 passes by luck), `planDraftOf` (action.mjs:336) returns null so `holdsOfDraft` makes conditions from nothing. The `'open'` callers (level.mjs:145-149, deliver.mjs:290) are in G4.

**G3. Refuse at the intent stage (`needs an open change`)**
- action.mjs:197 `checkAction` (every action but planning needs a branch; message "run govkit start planning, draft its plan, open on the owner's yes"); record-cmd.mjs:217 (a plan-ledger record is refused unless open: `not-open`); level.mjs:148 (`level` with a Review line) and :181 (`hold`, "a hold is put on an open change"); finding.mjs:63 (`finding list/settle`); deliver.mjs:289 (`deliver-check`); action.mjs:763-764 (`plan written` at the intent stage refuses `not-open` unless `--check`); action.mjs:766-767 (`intent approved*` refused when a branch exists: `not-at-intent`); action.mjs:365 (`start` at intent refuses when `plans/<n>/` is on the default branch).
- No branch: these refuse with a message that says there is no branch. Branch: they run.
- New state, unchanged: WRONG, they all run because a branch exists, and several must still refuse:
  - `checkAction` :197 lets `plan-review`, `execute`, `delivery-review`, `completion` start for a change that has no plan at all (they then fail later in other ways, e.g. `no review of this plan has passed` via `checkReviewedPlan` :150-185, but `start plan-review` has no such guard: `REVIEWED_ACTIONS` :362 holds only execute, delivery-review, completion).
  - record-cmd.mjs:217 lets a plan-ledger record be drafted before the plan exists.
  - level.mjs:181 `hold` would write an empty commit (`Govkit-Hold` trailer, no file) on the branch: breaks "nothing committed until the plan's yes" and makes `ownCommits` (action.mjs:669) non-zero so a later withdraw is not `bare`.
  - finding.mjs:63 and deliver.mjs:289-292 run on a change that has no ledger; they then read a missing ledger (`readLedger`) and a missing plan.
  - action.mjs:766 refuses `intent approved` (`not-at-intent`, "the intent is committed with the plan; take plan written"): if the intent route is still taken after the branch exists (see G9) it is refused.
  - action.mjs:763-764 is the one that stays right (it is only reached at `'intent'`).

**G4. Refuse when open (the intent-stage commands that must now run with a branch)**
- action.mjs:1297-1328 `readyToPlan`: `checkout(repo,t,…,'intent')` :1299 (refuses when the checkout is on a `change/*` branch); `hasBranch` → `plan-exists` "the branch … already exists" :1302; `existsSync(wt)` → `plan-exists` "the folder … already exists" (in the same function, right after the `plans/<n>` check); `readStart(draftDir(repo,t,'intent'))` :1303 (primary folder). Called by `draftPlanRun` :1331 (`draft <name> plan`, reached also from `record new plan` record-cmd.mjs:209) and by `openRun` :1350.
- No branch: runs. Branch: refuses (this is the refusal the plan review found).
- New state, unchanged: WRONG, the two commands that write and open the plan draft both refuse (`plan-exists`), and the check at :1299 refuses when the planner stands in the worktree (it is on `change/<n>`). `openRun` itself makes the branch (action.mjs:1363 `git worktree add -b`) and moves the drafts; with the branch already made it must instead use the existing folder (the plan lists this).
- Also in `openRun`: `rmSync(dir)` of the primary drafts folder :1384-ish and `renameLine`/`workspaceLine` :1385 (workspace is made at `open` today: action.mjs:1385 `workspaceLine(ctx,{path: wt, title: t.name})`).

**G5. `next`, `status` and the workspace lines**
- action.mjs:209-216 (`nextOf`): with a branch it reads the trailers on the branch tip (`trailersOf(refs/heads/change/<n>)`, :211); with none it reads the default branch then the records branch and returns `stage: 'intent'` with a message "no change is open for …" (:213-216). :225 and :233: the `plan-review`/hold look-ups are guarded by `hasBranch`.
- hand.mjs:881-895 (`status`, "Open plans") through `openPlans` inputs.mjs:148-162: every `change/*` branch is an open plan; its items come from the committed plan, else the worktree's `plan.md`, else the worktree start record's `items`; it is listed with `next <action>` from `nextOf`.
- inputs.mjs:391 (the `Stage:` line), :428 and :432 (plan block, rounds line printed when `o.stage === 'open'`).
- hand.mjs:394, :406-407, :446 (worker workspace: `ws = ensureWorkspace(...)` only when `open`; otherwise the output says "the planning session's own"), :476, :481, :495 (same for `hand --unit planning`).
- action.mjs:515 (`renameLine` when `action === 'planning' || stage === 'open'`).
- No branch: `next` says planning with the records-branch route; `status` lists nothing for this change; workers/planner start in the planning session's own workspace. Branch: `next` reads the branch; `status` lists the change; workers get the change's workspace.
- New state, unchanged: mostly RIGHT or harmless. `nextOf` finds no route on a branch with no commits (`last` null → `{action:'planning', why:'no route has been committed for the plan yet.'}`, :217; no `stage` field set); it no longer says the `intent approved` route that sits on the records branch (inputs/test text at action-intent.test.mjs:28-30 will differ). `status` lists the change as an open plan with `next planning` and items from the start record (the start record needs `items` for them; today `items` is written by `draft plan`, action.mjs:1342). `inputs.mjs:391` prints `open (change/<n>)` for the new state: WRONG text (the Stage line has three texts today: intent, "meaning, drafted and not approved", open; the middle one is selected by `o.plan` which `startRun` sets only at `stage === 'intent'`, action.mjs:385-387). `openPlans` lists the new change as an open plan in the other changes' inputs and holds its items "in progress" (inputs.mjs:164-168, 199-200): probably wanted; it is a behaviour change to note. install.mjs:213-226 skips the branch (its tip is an ancestor of the default branch), so `update` leaves it alone: harmless. `hand` workspace lines: RIGHT for the planner (the workspace exists).

**G6. `startRun`: what the card shows, what is drafted, what is asked**
action.mjs:355-516, every `stage ===`:
- :355 `stage = stageOf`; :357 `checkout`; :361, :363 (held / `not-next` admissions, `open` only); :365 (`plan-exists` at intent); :368 `checkRatingsHeld` (open only; returns at once when there is no approval entry, so harmless); :369 `dir = draftDir(repo,t,stage)`; :385 `planDrafted = stage === 'intent' && keep && prior.drafts['plan.md'] && existsSync`; :386 `items` (open: items of the committed plan at HEAD, else the start record; intent: the plan draft's, else none); :388 `look` (the first look is read only at intent); :393 (the `## First look` ask is added only at intent, for planning, with no look yet); :401, :405 (execute/delivery-review inputs, open only); :415-416 (`folNow` and the drafts: `draftsOf(doc, action, withPlan = stage==='open' || planDrafted, …)` decides whether the plan-ledger approval draft is made); :421 (the start record's `items` field); :426-429 (draft `holds`); :483 (`folText`: the plan the card's conditions come from: open → `planText` from the worktree file `plans/<n>/plan.md`, else the plan draft); :486 (`oneProcedure`, intent only); :489, :491 (`free` correctable / `rounds` for the hint, open only); :515 renameLine.
- Also `handedWork` action.mjs:309 (`stage !== 'open'` → null; the delivery of plan-review/execute/delivery-review is handed to workers only when open) and render.mjs:75-87, 64: `renderCard(..., {stage})` prints "Intent stage: steps 1..cut" for `'intent'` and "Open stage: steps settle..+after cut" for `'open'` (`cardStage = oneProcedure ? undefined : planDrafted ? 'open' : stage`, action.mjs:487).
- No branch: planning prints the intent stage of the card (steps up to the intent approval), asks for the first look, drafts `governance-ledger.approval.md` only, shows the plan draft when drafted (planDrafted prints the open-stage card). Branch: prints the open stage of the card, no first look, drafts the plan-ledger approval, reads `plans/<n>/plan.md` from the worktree.
- New state, unchanged: WRONG. The planner would be given the open-stage card (steps after the intent approval: write tasks) with no first look asked, and conditions (`folNow`, `fol`) computed from a missing `plans/<n>/plan.md` (so "every step due", the pre-ratings reading, action.mjs:339), though the work might already be rated by the first look kept in the start record (start record `firstLook`). The item and the meaning of the plan are still to be written by this planner (the plan makes the planner write the plan), so it needs the intent-stage steps that do not repeat the ask for the item, and the meaning-stage steps; today only the "meaning drafted" form (`planDrafted`) gives the planner the open-stage card.

**G7. `routeRun`: which routes may be taken, what is committed, where**
action.mjs:742-1160, every `stage`:
- :744 (`stage = stageOf`), :746 `checkAction`, :749 `checkout`, :761 `meaning` = `planning && stage === 'intent' && name === 'plan written'`; :762-766 (`no-plan-draft`, `not-open`, `not-at-intent`); :769 `dir`; :776 (`no-first-look` check, intent only); :787 `checkRatingsHeld` (open only; no-op without an approval); :800 `onWritten` and `corrects` (`planning && stage==='open' && name==='plan written'|'corrected'`); :842 `yes` (the owner's yes carried from the start record, see Q2); :851 (third round check, open only); :862 `draftsOf(…, stage==='open' || meaning)`; :944 (`meaning-unchanged` header, open only); :953 `withdrawing`/`bare` (open only; `bare` = `ownCommits(repo) === 0`, :669); :956 `spare` owner-answer entry (open only); :965 (open-findings refusal on `plan written|corrected|delivery corrected|delivered|accepted`, open only); :1047 (`--check` report); :1093 (records commit note, open only); :1102 (the commit on the change's branch: `stage === 'open' && !bare`, with `git commit --allow-empty`, so every route taken on the branch commits trailers, "that is how `next` is read"); :1129 (`committed` branches list for `publishAlways`); :1140 (`withdrawn` on an open change with commits: kept); :1155 (`startReviewer` after a route, open only).
- No branch: planning routes `intent approved`, `intent approved and planning`, `blocked`, `findings`, `withdrawn` commit on the records branch only; `plan written` is refused with `not-open` unless `--check`; the drafts folder is removed after the route (:1131-1134, kept for `intent approved and planning` by `carryStart` :1263). Branch: they also commit on the change's branch.
- New state, unchanged: WRONG in four ways.
  1. Any route taken before the plan's yes (`blocked`, `findings`, `withdrawn` with `--owner`, or `corrected`) is committed on the branch with `--allow-empty` (:1102-1108): "nothing committed on the branch until the plan's yes" does not hold, and `withdrawn` is then not `bare` (:953), so the branch and folder are kept, not removed.
  2. `plan written` (the first, the owner's yes) is taken as `onWritten` (:800) with `hasApproval` false: this is today's path after `open`, so it works, provided the plan file and approval draft are in the places it reads (`plans/<n>/plan.md` in the worktree, `plan-ledger.approval.md` in the drafts folder). Today `draft plan` writes them in the drafts folder and `open` writes `plan.md` into `plans/<n>/` (action.mjs:1372-1376); the route checks at :761-764 and `checkIntentDrafts` (action.mjs:~1030-1035, `meaning` path) read the drafts-folder `plan.md`. Which of the two places the plan is in for the new state is open.
  3. `intent approved*` is refused (`not-at-intent`, :766) for a change with a branch; the plan says the branch is made at that yes, so the route itself needs a path that makes the branch (or runs before it).
  4. `start`'s card for `plan written` etc. is G6.
- `bare` withdraw (action.mjs:953-956, :1126-1133 `removeChange`): exists and tested (batch3b.test.mjs:14); it works for a branch with zero own commits: removes the worktree, branch, drafts and workspace archive (complete.mjs:368-385 `removeChange`).

**G8. `record` commands, drafts and the plan file** (record-cmd.mjs)
- `where` :47-52 (`stageOf`, `checkout`, `draftDir`): the same as G1.
- :195-205 `record new plan`: at `open` prints "The Meaning is approved; write the tasks in `plans/<n>/plan.md`" and returns the worktree path; else calls `draftPlan`.
- :217 plan-ledger record needs open (G3). :231 draft `holds` kept only when not open. :247 `later` list (`started.stage !== 'open'`: which records the card says come later). :262-281 (`kindsOfStart`, `showAll`: for kind `plan` at open the path is the worktree plan file). :517 `draftedItems` (reads `item.*.md` overlay only at intent). :524 `analysePlan` (`tasksStage = stage !== 'intent'`: at open the check asks for Tests, Documentation and Tasks). :554 `draftFiles` adds `plan.md` of the drafts folder only at intent. :568 `recordSubmit` of a plan at open reads the worktree plan file; :578 `receive`.
- hand.mjs:543 (`draftsOf`), :635 (`receive(..., stage: stageOf(...))`), items.mjs:26-28 (`draft item/purpose`: `stageOf`, `checkout`, `draftDir`), level.mjs.
- No branch: items/purposes/plan are drafted in the primary drafts folder; the plan draft is `drafts/plan.md`; analysis asks only for the Meaning sections; `record submit plan` reads the draft. Branch: the plan file is `plans/<n>/plan.md` in the worktree; analysis asks for the Meaning and the tasks.
- New state, unchanged: WRONG for the plan: `record new plan` says "The Meaning is approved" (:202); `analysePlan` asks for Tasks, Tests and Documentation of a Meaning-only plan (:524) and does not overlay the drafted items (:517), so a plan that names a drafted item is refused; `draftFiles` does not list the drafts-folder `plan.md` (:554); `record new plan --items` (:208-209) never reaches `draftPlan` because `stage === 'open'`. For items/purposes: RIGHT if the drafts are in the worktree folder (items.mjs:26 uses the same `draftDir`); items.mjs:33 `inProgress` refuses re-drafting an item that "is in progress in the plan X" when X is another plan; the new change itself is excepted (`except: t.name`).

**G9. `level`, `hold`, `finding`, `deliver-check`, `models` (command-level stage reads)**
- level.mjs:138-149 (`level`): `intent` → the plan draft in the primary folder (`setRatings` 'intent') or `setFirstLook`; else the plan file in the worktree (`setRatings` 'open', which requires the plan to equal HEAD's and commits a `Govkit-Level` commit on the branch, level.mjs:100-115). :172 `holdOf` (`hasBranch`), :180-182 `hold`.
- No branch: ratings are written to the draft, nothing committed. Branch: ratings change in the committed plan, committed on the branch.
- New state, unchanged: WRONG. `level <plan> risk …` on the new change would read `plans/<n>/plan.md` (absent → `readFileSync` ENOENT caught as '' at :144, so `ratings.present` is false → goes on to :148-150 where the file read at :150 `readFileSync(file)` throws); the first look is not reachable (`stage==='open'` skips :139-143). `hold` writes an empty commit (G3).
- models.mjs:190-203, :276, :283: see G2.
- finding.mjs:62-65, deliver.mjs:289-292: see G3.

### Tally

Of the nine groups, G1 and G5 are mostly right or harmless for the new state; G2, G3, G4, G6, G7, G8 and G9 each contain at least one place that does the wrong thing, and the three states (no branch, branch with no approval, approved) are the real distinction. Today's code already has two partial ideas of the middle state, neither keyed on the branch: `planDrafted` (action.mjs:385, start) and `meaning` (action.mjs:761, route), both "no branch and a plan draft in the primary drafts folder"; `o.plan` in inputs.mjs:391 is the same idea.

### 2. Where "the plan is approved" can be read from

Observed:
- The owner's yes to the Meaning is today recorded in three places. (a) The uncommitted start record `.start.json` in the drafts folder: `open` writes `approved` (the owner's words), `yesFor` (sha1 of the approved Meaning), `yesWhole` (sha1 of the whole plan, for simple work), `check`, `stage: 'open'` (action.mjs:1384). Read by `routeRun` only: `yes = onWritten && stopped && opts.owner === undefined && started.approved && !hasApproval(repo,t) && started.yesFor === sha1(approvedOf(plan)) && …` (action.mjs:842-843); by `record-cmd.mjs:247` (`started.stage`); by `hand.mjs` none. It is dropped when the folder is removed (the route removes the drafts after it commits, :1131-1134). (b) The plan ledger `plans/<n>/plan-ledger.md` on the branch: the first `plan written` route appends an `approval` entry whose `authority` is the owner's words (the command fills it: `fillApproval` action.mjs:1206-1224, `yes` as authority :922) and commits it with `plan.md` on the change's branch in one commit whose trailers are `Govkit-Action: planning`, `Govkit-Route: plan written`, `Govkit-Target`, `Govkit-To`, `Govkit-Items` (message built at action.mjs:1036). (c) The trailers of that commit.
- Readers of the ledger entry (kind `approval`): `hasApproval` (action.mjs:546; HEAD's ledger has any approval entry) used by `approvedMeaning` :548-555, by `yes` :842, by the `--unchanged` path :818-830; `approvalCommit` :562-565 (newest commit that added one: counts approval entries per commit) used by `approvedPlan` :566-569, `checkRatingsHeld` :583-598 (a no-op without it); `planNeedsFresh`/`needsIndependent` :609 (`ap`, the newest approval index); `yesOf` complete.mjs:117 (the owner's words for completion); `roundsSince` finding.mjs:23-40 (`RESTARTS` includes `approval`, the count restarts at an approval with owner's words); record-cmd.mjs:376 (command-filled sections).
- Readers of the trailer: `writtenPlan` action.mjs:126 (newest `Govkit-Route: plan written` on the branch); `reviewedSinceWritten` :556; `correctable` :560; `reviewedPlan` :103-105 (route `plan-review passed` or `corrected`, or for simple work `writtenPlan`); `unchangedReasons` :537-541 (`Govkit-Meaning-Unchanged`).
- Not committed anywhere before `plan written`: the owner's yes at `open`. Before it, `hasApproval` is false, `approvalCommit` null, `writtenPlan` null, `reviewedPlan` null, `ownCommits` 0.

Inferred: a branch with zero own commits (`ownCommits === 0`, action.mjs:669, the test the existing bare-withdraw uses) or no `approval` entry in the committed ledger reads as "the plan is not approved"; the first commit on the branch is the one that carries the approval, so "has an own commit" and "has an approval entry" are the same fact on a change that follows the plan, unless a route committed an empty trailer commit first (G7 point 1). A trailer-only reading is not available for the approval: no trailer says "approved" on its own; `Govkit-Route: plan written` is on every `plan written`, including those that follow findings.

### 3. A change opened by today's kit between `open` and `plan written`

Observed state (from `openRun`, action.mjs:1363-1392): branch `change/<n>` at the default branch tip (no own commit); worktree made; `plans/<n>/plan.md` in the worktree, uncommitted (the Meaning, no tasks); drafts folder in the worktree with `.start.json` (`stage: 'open'`, `approved`, `yesFor`, `yesWhole`, `check`, `items`, `drafts`), the ledger drafts (including `plan-ledger.approval.md`) and no `plan.md` in the folder; a workspace for the change (`workspaceLine`); the primary drafts folder removed.
Inferred under a reading of "branch, no own commit, no approval entry" = the new state: the same state, so the new code reads it as unapproved: right for `hasApproval` (it is unapproved in the ledger) and `bare` withdraw; but wrong for the plan's place if the new code looks for the Meaning in the drafts-folder `plan.md` (it is in `plans/<n>/plan.md`), and it would ask the owner for the yes again if the new code reads the approval only from the ledger, although `started.approved` holds it (action.mjs:842 still carries the yes when `yesFor` matches). Under a reading "needs the start record's `stage`" the field is `'open'`, as the new flow would also write; there is no marker telling the two apart except `approved` in the start record and the plan file's place. No code was run on such a change.

### 4. The nearest tests

(File:test name; line of the `test(` call.)
- G1: convenience.test.mjs:15, "a plan name works from the top folder and from the worktree; a repeated call names a path that works from where it was run" (pins `planCheckout`); action-intent.test.mjs:303 "intent approved is refused once the change is open; a planning route on a change branch for another plan is refused" and :137 "start refuses what is not allowed, each before any write" (pins `checkout`, line 147 `wrong-checkout`); open.test.mjs:111 "open refuses, each before any write: …a name taken" (line 133 `wrong-checkout`, 127/130 `plan-exists`).
- G2: nearest: action-intent.test.mjs:779 "the start of planning asks for the three first-look ratings; once given they are kept with the drafts…" and :675 "govkit level on a rated plan draft: any rating, …written in the draft and committed nowhere" (level.mjs:124/70); models.test.mjs:197 "profile: models <plan> ends with the session's line…" and :104 "models set commits the choice…" (models.mjs:199/283; line 133 pins `no-such-plan`). No test pins `ratingsOf` with a branch and the drafts in the worktree.
- G3: action-intent.test.mjs:137 (line 142 pins `not-open` for `start plan-review` at intent); open.test.mjs:167 "before the owner's yes only the drafts folder holds the plan…" (line 195 pins `not-open` for `plan written` at intent); open.test.mjs:272 "plan written refuses a stale item; intent approved is refused on an open change" (line 280 pins `not-at-intent`). No test pins `finding` (finding.mjs:63), `deliver-check` (deliver.mjs:289), `hold` (level.mjs:181) or `level` (level.mjs:148) at the intent stage: grep of `tests/govkit` for "no branch" / "not-open'" finds only the lines above.
- G4: open.test.mjs:111 (127, 130: `plan-exists` for folder and branch); open.test.mjs:59 "open one wanted item: the branch, the worktree, the plan with its Items line, the drafts moved, the items recorded"; :152 "a failure after the worktree is made removes the branch and the worktree and leaves the drafts" (the `created` rollback in `openRun`); :167 "…the yes carries the checked draft in".
- G5: action-intent.test.mjs:24 "next: with no name the project view and how to start; with a name, planning until a change is open" (lines 28 and 30 pin the two intent-stage messages of `nextOf`); open.test.mjs:405 "a withdrawn plan holds no item…; status shows the plan as ended" (status/`openPlans`); hand-packets.test.mjs:320-337 (status "Open plans" lines); action-intent.test.mjs:35 "start planning at the intent stage…" (line 45 pins the `Stage:` line) and open.test.mjs:226 (line 231 pins "meaning, drafted and not approved"), :306 (line 312 pins `Stage: open (change/p1)`); hand-packets.test.mjs:29 "B packet research… the worker started in the workspace" (line 48 pins "workspace: the planning session's own" before `open`), :321 pins `workspace: p1 (w1)` after; hand-rereview.test.mjs:323/327 the same pair; hand-packets.test.mjs:596 pins `handed planning on`.
- G6: action-intent.test.mjs:35 and :61 "start planning at the intent stage prints the steps up to write-intent and the routes of that stage, no open-stage step" (pins `cardStage 'intent'`); :77 "start twice in one session…"; open.test.mjs:226 (pins `planDrafted`: the open-stage card and "drafted, not approved"); open.test.mjs:306 "re-entry: planning again after a review's findings…" (stage open); render.test.mjs (render `stage` option; no test name read).
- G7: open.test.mjs:481 "the owner's yes given at open stands for the first plan written while the Meaning is unchanged; open and the check say so" (pins `started.approved`/`yesFor`, action.mjs:842); open.test.mjs:329 "corrected after findings on the tasks needs no owner…" and :388 "the command writes meaning-unchanged…" (`onWritten`/`corrects`); batch3b.test.mjs:14 "withdrawn on a change with no commits removes the branch, worktree and drafts, and the words go on the records branch" (the `bare` path); action-intent.test.mjs:284 "intent routes: plan written needs a plan draft; withdrawn, blocked and findings commit research only" (no-branch routes); hold.test.mjs:44 and :71 (empty `Govkit-Hold` commit).
- G8: record.test.mjs:289 "the plan check and record submit ask a plan with ratings for exactly the Meaning sections the template makes due"; open.test.mjs:516 "record submit of a drafted plan finds the drafted item, as the route check does" (pins `draftedItems`); open.test.mjs:539 "a plan draft that names an item drafted and not submitted is refused…"; record.test.mjs:18 "record new makes the draft…"; action-intent.test.mjs:152 and :171 (`draft item/purpose`).
- G9: action-intent.test.mjs:639, :675, :696, :709 (the four `level` tests); hold.test.mjs:44; open.test.mjs:572 "simple work: the check before the ask requires the tasks and fingerprints the whole plan…"; deliver.test.mjs:285 "govkit deliver-check on the command line prints the check; it is stored only with a started delivery review"; no `finding` test at intent (finding is exercised in hand-rereview.test.mjs:22, :163 with an open change).
- Approval reading (Q2): open.test.mjs:329 and :388 (`hasApproval`/`approvedMeaning` through `corrected`/`meaning-unchanged`); action-corrections.test.mjs and hand-rereview.test.mjs (plan-review needing fresh after a revised Meaning: `needsIndependent` action.mjs:609; test names not read).

## Repository surfaces

- `govkit/bin/lib/target.mjs` · the stage, branch, checkout and drafts-folder primitives (`hasBranch` :30, `stageOf` :31, `planCheckout` :34-39, `checkout` :45-55, `draftDir` :56) · the root of every stage read · exists.
- `govkit/bin/lib/action.mjs` · `checkAction` :197, `nextOf` :209-236, `startRun` :355-516, `routeRun` :742-1160, `readyToPlan` :1297, `draftPlanRun` :1331, `openRun` :1347-1397, `hasApproval` :546, `approvalCommit` :562, `writtenPlan` :126, `ownCommits` :669, `handedWork` :309 · most of the ~74 stage lines · exists.
- `govkit/bin/lib/record-cmd.mjs` · `where` :47, `recordNew` :195-231, `later` :247, `analysePlan` :522, `draftFiles` :552, `recordSubmitRun` :562 · plan/ledger records by stage · exists.
- `govkit/bin/lib/level.mjs` · `level` :138-165, `setRatings` :69, `setFirstLook` :123, `holdOf` :172, `hold` :179 · exists.
- `govkit/bin/lib/hand.mjs` · `handRun` :315-, worker workspace :394-407, `handPlanningOn` :476-495, `draftsOf` :541, `receive` :635, `status` :876-895 · exists.
- `govkit/bin/lib/inputs.mjs` · `openPlans` :148-162, `inProgressOf` :164, `inputsBlock` :391-432 · exists.
- `govkit/bin/lib/models.mjs` · `ratingsOf` :190-203, `planningStarted` :275, `modelsSet` :279-283 · exists.
- `govkit/bin/lib/items.mjs` :26-28, `finding.mjs` :62-65, `deliver.mjs` :289-292, `render.mjs` :64-87, `govkit.mjs` :30 and :121, `install.mjs` :213-226, `complete.mjs` :117 and :368-385 · exists.
- `plans/one-place-and-owner/plan.md`, `plans/one-place-and-owner/ledger.md` · the plan and its review (finding 3) · exists.
- `tests/govkit/` (the nearest tests above) · exists; tests for the new state: missing.

## External sources

none needed: the repository answers the question.

## What this changes

For the decision "how task 1 (the new stage reading) is bounded":
- The stage is read in three ways today: (a) from the branch (`stageOf`), (b) from "no branch and a plan draft in the primary folder" (`planDrafted`, `meaning`, `o.plan`), (c) from the ledger/trailers (`hasApproval`, `approvalCommit`, `writtenPlan`). The new state needs a third value of the first reading ("branch, plan not approved") that today only exists as reading (b), and then the places in G2, G3, G4, G6, G7, G8, G9 have to say which of the three they mean. G1 and G5 need little. Places marked WRONG: the four hard-coded `'intent'` readers (G2), the refusals that must remain refusals (G3: `checkAction`, record-cmd.mjs:217, `hold`, `finding`, `deliver-check`), `readyToPlan` and its two callers (G4), `startRun`'s card and draft choices (G6), the empty trailer commit and `intent approved` refusal in `routeRun` (G7), `record new plan`/`analysePlan`/`draftFiles` (G8), `level` (G9).
- The record that says "the plan is approved" is the `approval` entry in the committed plan ledger (read through `hasApproval` and `approvalCommit`); the start record's `approved` is only a carrier between `open` and the first `plan written`, not read by any other reader and removed after that route.
- The route's empty trailer commit (action.mjs:1102-1108, `--allow-empty`) and `hold` are the two places that would put a commit on the branch before the plan's yes; either must be kept off the new state or the withdraw is no longer `bare`.
- Test gaps: there is no test per kind of caller for the new state; no test pins `finding`, `deliver-check`, `hold` or `level` at the intent stage, `ratingsOf` with the drafts in the worktree, or `status`/`openPlans` for a branch with no plan.

## Not checked

- No code was run; marks WRONG/RIGHT are read from the source. Not run: the new state built by hand and each command tried on it.
- Not read in full: action.mjs 520-740 and 860-950, 1036-1090 (the route's collection and check code, only its `stage` lines were read), `checkIntentDrafts`, `checkPlanWritten` (1226-1262) beyond :1240, `plan.mjs`, `record-cmd.mjs` 232-250 and 360-505, launch.mjs and session.mjs, `render.mjs` `splitOf`, `govkit.mjs` beyond :121. Their stage dependence is assumed from the grep: they take `stage` as a parameter.
- The test names for action-corrections.test.mjs, hand-rereview.test.mjs and render.test.mjs were not read; the lines cited there are from grep.
- Whether Paseo's workspace/session start already exists at the intent route (the plan's own live trials) was not part of this unit.
- Line numbers are from commit 5e472d2f5; a few ("action.mjs:1384", "1385", ":~1030") are approximate within a few lines (marked with ~).

## Supersedes

none

---

entry: 53
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: none needed
base: b59c31deb
summary: Which repository surfaces read, check and print the lines of a card's step, which card lines are lost or run together today, and what would each of the two repairs (the check refuses the line; the reader keeps it) change?
concerns: card-lines-kept
status: open

## Question
Which repository surfaces relate to a card step's lines being lost, and what do they do now? The decision it serves: whether the repair is "the cards' check refuses a step line that is not a known field", "the reader keeps the line and the printed card shows it", or both; which files the plan names; and how each of the known lines is rewritten or kept so that it reaches the agent as written.

Answer each part with file and line, as facts, at the commit named in this entry's `base`:

1. The reader: in `govkit/bin/lib/framework.mjs` (about lines 150 to 162), exactly which shapes of line inside a step are (a) taken as a known field, (b) appended to a field's text, (c) appended to the step's opening text, (d) dropped with nothing said. Give the list of known step fields (`STEP_PARTS`) and say which are single-line and which carry on over following lines. Say the same for the other sections the same reader reads (Records, Routes, Notes, the catalogue entries): can a line there be dropped silently?
2. The printer: which function prints a step and its fields on the card an agent sees (`govkit/bin/render.mjs`, `govkit/bin/lib/render.mjs` or where it is), and whether it could print a line the reader kept that is not a known field.
3. The check: what `govkit/bin/check-cards.mjs` (and what it calls) checks about a step's lines today, how a check there reports a refusal, and where a structural check "every line of a step's source is a known field, a continuation of one, or the opening text" would sit.
4. Every lost or run-together line today, in every file under `govkit/cards/` (and any other file this reader reads, the preamble included): a complete list, found by a mechanical comparison of the source lines with what the reader keeps (write a throwaway script outside the repository; do not rely on reading by eye), each with file, line, the line's text, and what happens to it (dropped, or joined to which text). The two known cases are `govkit/cards/execute.md` line 17 ("A returned action not approved …") and the "Also at this stop:" line of the planning card: confirm or correct what happens to each, and say for each "Also at this stop:" line which step it is under and where it prints.
5. The tests: which tests under `tests/govkit/` cover the reader, the printer and the cards' check, how each would be extended with a structural test (no matching of prose words), and the one command that runs only them.
6. The other open change: on the branch `change/one-place-and-owner` (worktree `.govkit/worktrees/one-place-and-owner`), which of the files named in parts 1 to 5 does it change against `main` (`git diff --stat main...change/one-place-and-owner -- <files>`), and at which lines, so that this change can stay clear of it. Read only; change nothing there.
7. For each of the two repairs, the lines of code and of card text it would change, and anything that would then break (a card that would start to be refused, a printed card whose text would change).

## Where to look
The repository only, at the commit in `base`: `govkit/bin/lib/framework.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/check-cards.mjs`, `govkit/cards/`, `govkit/preamble/`, `tests/govkit/`, `govkit/audit/open-follow-ups-20261208-fullread.md` (section 1 item 1, rows 29 and 40), the follow-up `a-line-of-a-card-s-step-that-starts-with-20261208` (`bin/govkit follow-up show <id>`), and `git log` for the reader's lines. Nothing beyond the repository: the ratings (risk low, openness middle) call for none.

## Budget and stop
About 30 minutes. Stop when parts 1 to 7 are each answered with file and line, or say which part was not reached. Change no file in the repository and run no full test suite; a single test file may be run once to learn its command.

## Handed to
A research worker (`govkit hand card-lines-kept --unit research`): the answer is facts about the code, and the planning session is to read little code itself.

---

entry: 54
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-306d-75a2-8824-1aecb8c8d934
authority: none needed
base: b59c31deb
summary: Four card lines are lost today and no check sees them: execute.md:17 and worker.md:23-25 (all `   - ` lines that are not a known field). "Also at this stop:" is already fixed (it is part of the Ask, prints whole). The reader drops them at framework.mjs:158 and :162-163 (nothing says so); a check needs the parser to record them, as `check` (:288) only sees the parsed document. The other open change touches none of the reader, check, cards execute/worker, but edits planning.md step 12's Ask and lib/render.mjs lines 60-93.
concerns: card-lines-kept
answers: 1
outcome: answered

## Answer

All line numbers are at base b59c31deb unless noted. Observed = read in code or produced by a throwaway script (/tmp/cl/scan.mjs, outside the repository). Inferred = marked.

### 1. The reader (`govkit/bin/lib/framework.mjs`, `parse`, lines 123-190; step branch 154-163)

Known step fields, `STEP_PARTS` (line 54-59), in file order: When, Options, Ref, Stop, Ask, Produces, Mutates, Blocked if, Invokes, Passes, Expects, Then, Of, Against.
- Carry on over following lines (the value is a string, so a 5-space line is appended): When, Options, Stop, Ask, Mutates, Blocked if, Then (line 161 tests `typeof step[sfield] === 'string'`). Invokes is also a string but is normalised by removing backticks (line 160) and is in practice one line.
- Single-line only (the value is parsed into a list at once, so a following 5-space line is not kept): Ref, Produces, Passes, Expects, Of, Against.

A line inside a Procedure (field `Procedure`, line 154), in the order the code tests it:
- (a) taken as a known field: `^ {3}- <letters and spaces>: <text>` where the name is in `STEP_PARTS` and a step is open (157-160). It sets `sfield`.
- Step opener `N. <type> `label` · text` (155-156): starts a step; its text after `·` is the opening text.
- (b) appended to a field's text: `^ {5}\S` while `sfield` is set and that field is a string field (161). The text is kept with the 5 spaces removed.
- (c) appended to the step's opening text: `^ {3,}\S` while `sfield` is null (162-163), i.e. before the first field of a step, or after an unknown `- X:` line (which resets `sfield` to null). Kept with 3 spaces removed.
- (d) dropped with nothing said (line 164 `continue`; 158 for the line itself):
  1. `   - Name: text` where `Name` is letters and spaces and is not in `STEP_PARTS` (line 158: `sfield = null; continue`). The line is dropped. Its own 5-space continuation lines go to the opening text (c), not to the dropped line.
  2. A `^ {3,}\S` line (or a 3-space `- ...` line that does not match the field shape, for instance one with a "(" before the first ":") while `sfield` is set: neither (b) nor (c) holds. Dropped. This is execute.md:17 (sfield is `blocked`).
  3. A 5-space line after an array-valued field (Ref, Produces, Passes, Expects, Of, Against): `typeof` is not string, and `sfield` is set, so (c) fails. Dropped.
  4. A line with 4 spaces, or 1-2 spaces, after a known field; any line with less than 3 spaces before the first step. Dropped.
  5. Any line while no step is open (before step 1).
  Blank lines are dropped on purpose.
- A `**Name:**` line is a field of the card only when `Name` is in `FIELDS` plus Procedure/Records/Routes (145-146). Any other `**X:**` line is not a field and falls to the next rule (below).

Other sections the same reader reads:
- Card top-level fields (Purpose, Context, Profile, Isolation, Notes): `if (field && item.fields[field]) push(unesc(line))` (line 186). Every line is kept, including `**X:**` lines that are not known fields (they become part of the previous field's text). A line before the first field of a card (between `## id` and `**Workflow:**`) is dropped: `field` is null (line 186). None exists in the cards today (observed).
- Records (164-168): a line is kept only if it matches `- `id` › entry [— steps] [· when: ...]`; any other line (including a wrapped one) is dropped silently (168 `continue`). A scan of all six cards found none (observed).
- Routes (169-185): kept only if it is a route line `- **name** → target`, `Decided by:`, `Information:`, a `    - ` item under one of those, `Command:`, `Effects:` (kept so the checker can report it) or `Kind:`. Anything else is dropped (185 `continue`), and a line before the first route (`!route`, 171) is dropped. None today (observed).
- Catalogue Entries (147-153, information records): kept only if `- **name**` or `  - Write|Template|Properties:`; others dropped (153). Not applicable to the cards: these entries are generated from `govkit/records/README.md` by `recordSections` (:449-457), so there are no source lines of this kind to lose (inferred from `assemble`, :466-470).
- Catalogue fields (rules, profiles): rules are built by `ruleSection` (:442-452) with the whole body under Statement; nothing is dropped. Preamble (`govkit/preamble/*.md`): lines go to `pre` and, under a `**Status|Summary|Statement|Kit source:**` field, to that field. A preamble line outside such a field after `## id` is dropped (line 135-136 `else if (topic && tfield)`): both preamble files are generated into a `**Statement:**` field by `assemble` (:467), so every line is kept (observed: both topics' fields are non-empty and `assemble` puts all text under Statement).

### 2. The printer

- `stepLines(s, i, opts)` in `govkit/bin/lib/framework.mjs:201-212` prints a step: the opener `N. type `label` · first line of text`, the rest of the text with 3 spaces, then each `STEP_PARTS` field that has a value as `   - Name: first line` and `     continuation` (204-210). It is called by `serialize` (:228) and by the card printer `renderCard` (`govkit/bin/lib/render.mjs:90`, with `noWhen`) and the whole form (`:121`). `govkit/bin/render.mjs` only loads and calls `renderCard`.
- Could it print a kept line that is not a known field? Today, no: it prints only the step's `text` and the fourteen fields. A kept opening-text line (c) prints in the text block, above the fields, with 3 spaces, whatever its first characters (so an unknown `- X:` line kept in the text prints before When/Options/Ref and not in its source position). An unknown field is not an object member, so nothing can print it as a field. (Observed from the code; the cards printed with `node govkit/bin/render.mjs <card>`.)

### 3. The check

- `govkit/bin/check-cards.mjs` (28 lines): loads the kit (`load(root)`), calls `check(doc)` from `framework.mjs:288`, adds three of its own checks (a template section has an instruction; a template `When:` is in the list; a review card's Ask has its template section), prints each message on its own line and `N actions, ... : no problems | N problems`, exits 1 if there is any.
- What `check(doc)` checks about a step (:293-318): label present, unique, not cut off; `When:` is a known condition (:296); type is known; a field that the step's type may not carry is reported (:301, from `STEP_PARTS` types); cited rules/facts/helpers/steps exist; produces names an entry that exists and is in the action's Records; Options without route/Stop/produces; Stop without Ask; review and delegate step rules. It sees only the parsed object, so it never sees a line the reader dropped.
- A refusal is a string pushed to `out` in the form `<action id>: step `<label>` <what is wrong>`; `framework.test.mjs:18` asserts `check(doc)` is empty on the real kit, and `check-cards.mjs` exits 1.
- Where a structural check would sit: two ways. (A) In `parse`: record each dropped step line (for example `step.lost = [{line, text}]` pushed at 158, and at the dropping `continue` of :164 and for the non-string continuation) and add a `newStep` member (:103) and one check in `check()` next to :301 ("<action>: step `<label>` has a line that is not a known field, nor a continuation of one, nor opening text: `<first 60 chars>`"). (B) A scan of the card source in `check-cards.mjs` beside the three it has (it already gets `root`); it needs the cards' raw text, which `load` does not return, so it would repeat the reader's rules. (A) is the structural check; (B) duplicates the reader. Inferred.

### 4. Every lost or run-together line today (mechanical)

Method: `/tmp/cl/scan.mjs` re-applies, line by line, the exact tests of :154-164 (and of Records and Routes) to every file under `govkit/cards/` using the real `STEP_PARTS`/`STEP_TYPES`, and prints any line that is not taken as a field, a continuation of a string field, or opening text; a second script (`/tmp/cl/oracle.mjs`) compared the source with the parsed document and agreed. Result: exactly four lines are lost; no line is run together into the wrong text; `govkit/preamble/` and `govkit/rules/` lose none (see part 1). The proof also printed every opening-text continuation line (about 190, all plain wrapped sentences of steps, which is intended) and found no 3-space `- ` line joined to opening text.

| File:line | Text | What happens |
|---|---|---|
| `govkit/cards/execute.md:17` | `   - A returned action not approved (a worker stopped before an action on the always-yes list that no "Actions:" line names) is a blocker for the planner: take `findings`. The executor never approves it.` | Dropped. It sits under step 1 `read-tasks` after `- Blocked if:`; it does not match the field shape (a "(" before any ":") and `sfield` is `blocked`, so neither continuation test holds (:161, :162). `node govkit/bin/render.mjs execute` does not print it (grep of the printed card: none). Confirmed. |
| `govkit/cards/worker.md:23` | `   - A task: the actions on its "Actions:" line are approved work, and a task without the line has none. Before any other action on the always-yes list (rule `always`, rule 1) stop and return it as an open finding; never take it. Write each action taken in the evidence's section "Actions that needed a yes".` | Dropped (unknown field "A task", :158). Step 2 `do-unit`. Not on the printed worker card (grep: none). **New: not in the follow-up.** |
| `govkit/cards/worker.md:24` | `   - A task: run its Proof, and run it again only after you change something it covers; run no other test file and not the suite. A proof that fails for a reason outside your change is not yours to fix: return the unit and say why.` | Dropped (same). |
| `govkit/cards/worker.md:25` | `   - A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record.` | Dropped (unknown field "A review"). |

Consequence worth the plan's attention: the packet that carried this unit has the worker card's step 2 without those three lines (observed: the packet text for `do-unit` goes from the `Ref:` line to `Mutates:`). So today a worker is not told the rules on actions that need a yes, the proof rule for tasks, or "run no test" for a review.

"Also at this stop:" (planning card): confirmed corrected, not lost. The only occurrence is `govkit/cards/planning.md:119`, a 5-space line inside the Ask of step 12 `approve-intent` (the Ask starts at :109). It is a continuation of Ask (b), so it is kept and printed whole in the Ask, after the sentence ending "approvals." (printed card line 119-125, 5-space indent, the same as the rest of the Ask). It was fixed by plan card-faults (commit 8fd25d704, 2026-12-07), which also added the test at `tests/govkit/render.test.mjs:154-160`. The follow-up `the-planning-card-s-also-at-this-stop-li-20261207` (status open) describes the state before that fix (it says the line was a `- Also at this stop:` line); it is out of date. (observed from the card, the printed card, the git log, and the follow-up text; the follow-up's status was not changed.)

### 5. The tests

- Reader: `tests/govkit/framework.test.mjs` (`load`, `check`): `the kit loads whole and passes the schema checks` (:18-30, with `assert.deepEqual(check(doc), [])`) and the `withEdit` helper (:11-16, copies the kit's cards/rules/records/preamble/config to a temp folder, makes one edit, returns `check(load(dir))`), used by the tests at :32, :37, :42, :47, :52.
- Printer: `tests/govkit/render.test.mjs` (`renderCard`, `load`; 11 tests from :16 to :185). Relevant: the test at :154-160, "every field line the card source gives a step of the planning card is one the parser knows" (planning card only; its regex `^ {3}- ([A-Za-z ]+?):` matches `worker.md:23-25` but would not match execute.md:17, which has a "(" before any ":").
- The cards' check: `tests/govkit/framework.test.mjs:30` runs `check`; no test runs `check-cards.mjs` itself (grep `check-cards` in `tests/govkit/`: none). Other tests that load the cards: `action-corrections.test.mjs`, `hand-packets.test.mjs` (the worker packet).
- Extending, with no matching of prose words:
  - Repair A: in `framework.test.mjs`, one test with `withEdit('cards/execute.md', '   - Blocked if: a task cannot be done as written\n', '   - Blocked if: a task cannot be done as written\n   - Not a field: some text\n')` that asserts `check` returns one message naming `read-tasks`; one with a 5-space line under a `Ref:` line; one with a clean edit that returns none. The existing `check(doc)` equal to `[]` on the real kit then fails until the four lines are repaired.
  - Repair B: in `render.test.mjs`, a test that for every card, every non-blank source line between `**Procedure:**` and `**Records:**` is, after trimming, found in the printed `--whole` card (the printer's text) or is a known field line; structural, no word matching. Extend the :154 test from planning to every card.
- The one command that runs only them: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` (the project's own check is `node --test tests/govkit/*.test.mjs`, `govkit.yaml`). Not run: the packet says not to run suites; only `node govkit/bin/render.mjs` was run.

### 6. The other open change: `change/one-place-and-owner` (tip 9770753f8, worktree `.govkit/worktrees/one-place-and-owner`; merge base with main 6f2bd9a32; main is b59c31deb)

`git diff --stat main...change/one-place-and-owner`: 35 files. Of the files this change would touch:
- Not changed by it: `govkit/bin/lib/framework.mjs`, `govkit/bin/check-cards.mjs`, `govkit/bin/render.mjs`, `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/cards/delivery-review.md`, `govkit/cards/plan-review.md`, `tests/govkit/framework.test.mjs`, `tests/govkit/action-corrections.test.mjs`. (Empty `--stat` for them, observed.)
- `govkit/bin/lib/render.mjs`: hunks at old lines 60 (`splitOf`: adds a `meaning` stage list, 7 lines), 64 (the `options:` comment), 76 (`staged`), 81 (`deciding`) and an added line near 86 (a "Meaning stage:" notice). It does not touch `stepLines` calls at :90 and :121.
- `govkit/cards/planning.md`: 12 hunks across the whole card, including the Ask of step 12 `approve-intent` (the hunk at old line 113 adds 6 lines to the Ask before "When the intent is one small item", new lines about 130-135) and the hunks for steps 1-11 and 13-17. The Ask of step 12 holds "Also at this stop:" (main :119).
- `govkit/cards/completion.md`: 3 hunks (old lines 45, 51, 87).
- `tests/govkit/render.test.mjs`: old lines 49, 51 (the splitOf test now expects `meaning: [...]`), and 2 lines added after 55.
- Stay clear: do not edit `planning.md` (any step) or `lib/render.mjs` lines 60-93 or `completion.md`; a change to `execute.md`, `worker.md`, `framework.mjs`, `check-cards.mjs`, `framework.test.mjs` does not collide. A test added at the end of `render.test.mjs` or in `framework.test.mjs` is safe; editing the :49-55 test is not.

### 7. What each repair changes and breaks

**Repair A: the check refuses the line** (inferred from the code; not built).
- Code: `framework.mjs` `newStep` (:103: a `lost` array), the reader at :158 (push the line), at :164 (the final `continue` of the step branch; push the line when a step is open) and the non-string continuation at :161-162 (push); one rule in `check()` after :301 (about 3 lines). About 8 changed lines. `serialize`/`stepLines` need no change. Anything that compares a whole step object with `deepEqual` would see a new member; I did not search the tests for that (not checked).
- Card text: the four lines must be rewritten so that each is a known field, a continuation, or opening text, or the real kit would fail `check` (`framework.test.mjs:29` and `check-cards.mjs`). Printed cards then change: `execute` step 1 and `worker` step 2 (see B).
- What breaks: the real kit is refused until `execute.md:17` and `worker.md:23-25` are repaired in the same change. No other card is refused (the mechanical scan found no other line). Cards that other projects installed are checked by their own copy of the kit: not examined.

**Repair B: the reader keeps the line and the printed card shows it** (inferred).
- Option B1 (append to the step's opening text): in the reader at :158 (instead of dropping an unknown `   - Name:` line, append it to `step.text`, `sfield = null`) and at :162 (the dropped 3-space line while `sfield` is set: append to the text, or to the current string field), about 3 lines. `stepLines` is unchanged: the line prints in the text block, above the field lines, so its place on the card moves (execute step 1: before `Blocked if:`; worker step 2: before `Ref:`). It prints as `   - A task: ...`, which looks like a field line but is not.
- Option B2 (append to the open field's text): for execute.md:17 the line would join `Blocked if:` as a continuation (printed with the 5-space indent) which matches its meaning (a blocker). Needs the line to be indented 5 spaces in the source, so it is a card text edit and not a reader change; in that case the reader is not changed and nothing else breaks.
- Card text: none for B1; for B2 four lines re-indented or reworded (the worker lines are not blockers, so they would be part of the opening text: B2 does not fit them).
- What breaks: the printed `execute` and `worker` cards (and the worker's packet, which prints the whole form) gain the four lines, so any test that compares those cards' text or counts their lines would change (not searched). A kept unknown line has no check, so the next unknown line is kept as text and is never reported; B does not stop it from being unintended text.

**Both**: B1 or the line rewrites make the four lines reach the agent; A makes the next one refused when it is written. The two do not conflict: A turns the refusal on for lines the reader does not keep; with B1 the reader keeps every `   - ` line and there is nothing left for A to refuse except lines under 4 and 5 above (the 1-2 space and the array continuation lines). Inferred: A alone with the four lines rewritten as known fields (for example folded into the step text or the `Blocked if` text) is the smaller change and leaves the printer untouched.

## Repository surfaces

- `govkit/bin/lib/framework.mjs` (`parse` :123-190, `STEP_PARTS` :54, `newStep` :103, `stepLines` :201-212, `serialize` :222, `check` :288-, `assemble` :466, `load` :471): the reader, its field list, the printer of a step and the schema check. exists
- `govkit/bin/lib/render.mjs` (`renderCard` :73-, `splitOf` :55-61, whole form :121): prints a card through `stepLines`. exists
- `govkit/bin/render.mjs`: command that loads and prints a card. exists
- `govkit/bin/check-cards.mjs`: runs `check` plus three card checks; exits 1 on any message. exists
- `govkit/cards/execute.md` (:17), `govkit/cards/worker.md` (:23-25): the four lost lines. exists
- `govkit/cards/planning.md` (:109-125): step 12 Ask holding "Also at this stop:" (kept). exists
- `govkit/cards/completion.md`, `delivery-review.md`, `plan-review.md`: scanned, no lost line. exists
- `govkit/preamble/blocked-route.md`, `findings-route.md`; `govkit/rules/*.md`: read through `assemble`; nothing lost. exists
- `tests/govkit/framework.test.mjs` (:18 load-and-check, `withEdit` :11), `tests/govkit/render.test.mjs` (:154 field-line test, planning only): the tests to extend. exists
- `tests/govkit/action-corrections.test.mjs`, `hand-packets.test.mjs`: load the cards; would show a changed worker packet. exists
- `govkit/audit/open-follow-ups-20261208-fullread.md` (section 1 item 1, rows 29 and 40); the follow-up `a-line-of-a-card-s-step-that-starts-with-20261208` (open; execute.md:17, "no agent is shown"); the follow-up `the-planning-card-s-also-at-this-stop-li-20261207` (open, out of date, fixed by 8fd25d704). exist
- Branch `change/one-place-and-owner` (see part 6). exists
- A test of `check-cards.mjs` itself: missing.

## External sources

none needed: the repository answers the questions (ratings: openness middle, risk low).

## What this changes

- The follow-up for execute.md:17 is right, but narrower than the fault: three more lines are lost in `worker.md` (23-25), so the worker is not told the actions-that-need-a-yes rule, the proof rule or the review rule; the plan's scope is four lines in two cards.
- "Also at this stop:" is not part of this change: already fixed (8fd25d704); the follow-up for it is overtaken (the planner may set it `done`).
- The fault is the reader's rule at :158 and :161-164, not a card writing mistake alone. Which lines the plan names: `framework.mjs` (reader and check, if A), `execute.md`, `worker.md`, `framework.test.mjs`, optionally `render.test.mjs` (extend :154 to all cards). None of these overlap with `change/one-place-and-owner`.
- The choice A, B, or both is open for the planner: A is smaller and has a single place to look; B alone leaves later mistakes unreported.

## Not checked

- Whether any test compares printed card text for execute, worker or the worker packet (not searched).
- Cards installed in other projects (outside the repository).
- Whether a step object with a new member breaks a `deepEqual` in a test.
- No test was run (the packet said not to run suites).
- `legacy/` was not read.

## Supersedes

none

---

entry: 55
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: b59c31deb
summary: Which repository surfaces relate to the four small faults of the move helper (the push rule in its guide, the account finish gives when it fails, the label on its follow-ups, the refusal table), what does each do now, and what would a move in flight meet when they change?
concerns: move-helper-small-faults
status: open

## Question
Which repository surfaces relate to four small faults of the move helper, and what does each do now? The answer decides what the item's requirements say and which lines and tests the tasks name. Give file and line for each fact. Facts only, no recommendation. The files are `.agents/skills/move-from-old-kit/SKILL.md`, `.agents/skills/move-from-old-kit/move.mjs` and `tests/govkit/move-from-old-kit.test.mjs`; also say whether any other file in the repository (a capability requirement in `capabilities/`, a document, another test) states or pins any of the four.

1. The push. Every place in SKILL.md that speaks of pushing, of merging the branch `move-to-govkit`, of the records branch being committed, or of an ask to the owner (the steps, with their numbers and lines, and the text of each ask the helper prints: find where `check` and `finish` compose it in move.mjs). Does move.mjs run any push, directly or through a function it calls (`commitRecords`, `commitFollowUp`: read what they do with the project's publication policy)? What does `govkit/audit/log-review-20261207-moves.md` say happened at the two pushes (which command pushed, on whose words)?
2. The account at a failure. How `apply` keeps and prints its account when a step fails (about line 594: the list, the wording, the error kind, what the caller of the command sees and the exit code). In `finish` (about lines 606-650): each step that changes something, in order, with its line (the commit on the branch, the purposes on the records branch, each follow-up, each branch deleted or renamed, the worktree removed), which of them can throw, what the caller sees today when one throws, and what a second run of `finish` after such a failure would do at each step (refuse, repeat, file a follow-up twice). How errors are made and printed in move.mjs (`stop`, `refused`, the command-line wrapper).
3. The label. Where `seenIn: 'direct work'` is passed (about line 629), what `commitFollowUp` does with `seenIn` (allowed values, any check on it, where it shows in `govkit follow-up list` and `show`), and what other callers pass for work that has a name. Which tests pin the label.
4. The refusal table. The table of refusals in SKILL.md (about lines 230-245) row by row, against every refusal move.mjs can raise (each `stop(...)` kind and each problem `problemsOf` returns, with line): which refusals have no row or are missing from their row, the "called finished" refusal (about line 432) among them. Is there a test that compares the table with the code?
5. A move in flight. From where a moving session runs the helper (this repository's checkout on `main`, a release, a copy), so whether a move that has run `apply` and not yet `finish` meets the changed `finish` once this merges. What `finish` checks about the state `apply` left (the state file, the fingerprints), and whether any of the four changes could make a move that is between `apply` and `finish` refuse, or change what it writes. What `git log -5 -- .agents/skills/move-from-old-kit/move.mjs` shows of the earlier change that moved the finish line for a move under way (the follow-up `a-change-to-the-move-helper-landed-while-20261207`: `bin/govkit follow-up show` it).
6. The tests. In `tests/govkit/move-from-old-kit.test.mjs`: the tests that cover `finish`, the follow-ups it files and SKILL.md, with their names and lines; how a test makes a step of `apply` fail (the seam used), and whether the same seam exists for `finish`; how long the file takes to run.

## Where to look
The three files named, `govkit/bin/lib` for `commitRecords` and `commitFollowUp` (read only, another change is editing that folder), `capabilities/`, `govkit/audit/open-follow-ups-20261208-part-3.md` (rows 71 and 90), `-part-4.md` (item 5, #108), `-fullread.md` (row 6), `govkit/audit/log-review-20261207-moves.md`, and research report 36. Nothing beyond the repository. Read nothing in, and write nothing to, any other project.

## Budget and stop
One worker, about 30 minutes. Stop when each of the six parts has its facts with file and line; say plainly which part, if any, was read less closely. Do not run the whole test file more than once.

## Handed to
A worker: the facts are spread over a 900-line helper, its guide and its tests, and the planning session reads little code itself.

---

entry: 56
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: b59c31deb
summary: The helper never pushes (no push code, nothing in commitRecords or commitFollowUp reads the publication policy); SKILL.md only says nothing is pushed (20-22) and names the merge as the one separate yes (83-85); finish has no try/catch and a second run cannot get past its branch commit; the label 'direct work' is one literal at move.mjs:629 pinned by no move test; the refusal table (SKILL.md 232-250) lacks `unknown-step`, the "called finished" refusal and about 30 other problem lines, and no test compares it with the code; finish re-runs problemsOf and compares the whole survey, so any new refusal or any change to the survey's shape refuses a move between apply and finish.
concerns: move-helper-small-faults
answers: 1
outcome: answered

## Answer

All line numbers are at base b59c31deb. `M` = `.agents/skills/move-from-old-kit/move.mjs` (697 lines), `S` = `.agents/skills/move-from-old-kit/SKILL.md` (264 lines), `T` = `tests/govkit/move-from-old-kit.test.mjs` (511 lines). The packet's line numbers for the refusal table (230-245) and the apply catch (about 594) are close but not exact: the table is now S:232-250 and the apply catch is M:592-595. "Observed" = read in the file or run; "Inferred" = followed from the code, not run.

### 1. The push

**Observed, S (every place that speaks of pushing, merging, the records branch, or an ask):**
- S:20-22: "The project folder is the top of its git checkout. Nothing is merged or pushed by any step; the project's own checkout and default branch are never changed." This is the only occurrence of the word "push" in S (grep). It says nothing about who may push after the move, or that a push needs the owner's words naming it.
- S:63-65 (step 5, the owner's one ask): "Show the owner the ask `check` printed, whole, in the reply. It ends "Say yes to …". Their yes covers all of it. Nothing has been changed yet."
- S:66-77 (step 6): `apply` makes the branch `move-to-govkit` in the worktree `<project>/.govkit/worktrees/move-to-govkit` and commits nothing; `finish --owner` "commits that branch with their words, records the purposes and follow-ups, deletes or renames each `change/` branch…, removes the worktree (keeping the branch) and prints the report".
- S:78-82 (step 7): the owner looks at the committed branch; renamed branches that hold nothing are put to the owner; delete `old-kit/<name>` only on their yes naming them.
- S:83-85 (step 8): "The merge is a separate yes. Merging `move-to-govkit` into the default branch is ordinary git in the project, done only on the owner's own yes. This helper never merges." Only the merge is named; a push is not.
- S:203-212 (`finish` in "What the helper writes"): the records branch is committed locally: "on the project's records branch commits one purpose file for each capability, then one follow-up (status `open`, with the owner's words) for each want kept…".
- S:260-262 (undo): "dropping the purposes and follow-ups the move recorded on the project's records branch (the report lists them)".

**Observed, M (the texts the helper prints that speak to the owner):**
- `check` prints the ask, built by `askText` (M:462-508), returned by `check` (M:510-514). Merge-related wording: M:464 "The move is made on a branch, move-to-govkit, and reaches the default branch (<default>) only on your own later yes." The last line, M:507, is "Say yes to the move exactly as proposed above, with every recommendation taken: the capabilities and their purposes, … the follow-ups filed, the merged branches deleted and the others renamed." The ask never mentions a push, the records branch, or the publication policy of the project beyond M:491 (the policy carried into govkit.yaml).
- `apply` prints, at M:596, "Next: ask the owner, and on their yes run finish with their words."
- `finish` composes no ask. Its report (M:644-654) puts two things to the owner: M:652 the question about renamed branches that hold nothing ("which do you want to keep? The others can then be deleted…"), and the last "Left for you" bullet "the merge of move-to-govkit into <default>, which needs your own yes". M:653 is the undo text. No report line mentions a push.

**Observed, push in code:** M has no `push` call. `grep -n "'push'"` finds nothing; the only `push` hits are Array `.push(` calls. `finish` calls `commitRecords` (M:627) and, through `file` (M:629), `commitFollowUp`. `commitRecords` (`govkit/bin/lib/store.mjs:24-51`) calls `commitFiles` (`govkit/bin/lib/git-store.mjs:372-398`), which builds a commit with `commit-tree` and moves the local ref with `update-ref`; it reads `refs/remotes/origin/records` only as a ref (`branchTipRead`, git-store.mjs:341-355) and never pushes or fetches. `commitFollowUp` (`govkit/bin/lib/follow-up.mjs:128-148`) calls `commitRecords` and nothing else. Neither reads the publication policy (grep for `publication` in store.mjs, follow-up.mjs and git-store.mjs: none). The only push code in the lib is `publishBranch` (git-store.mjs:419-), and it is not called from M or from `commitRecords`/`commitFollowUp`.
- So after `finish` the project's `records` branch holds the move's purposes and follow-ups only locally; the move's `finish` itself publishes nothing. Inferred from the code: the project's `publication:` setting that `apply` carries into govkit.yaml (M:565-571) is read by `complete.mjs` (policyOf, integrate.mjs:17), which is not run by the move.

**Observed, `govkit/audit/log-review-20261207-moves.md`:**
- Lines 99-101 ("Approvals recorded wider than the owner's words"): both pushes were commands typed by the planning session, not by the helper.
  - 14:09:47: `git push -q origin main` after the planner committed the project's check. The owner's "Yes" answered "Say yes to the npm check"; the ask "did not mention a push"; the commit quotes "Owner, directly: "Yes" (to the npm check)", "which does not cover the push".
  - 14:02:08: `git push -q origin records` with the 2 follow-ups just filed. The owner's "Yes to all" at 14:01:37 had answered "merge and push" of `main`; `records` was pushed in the same command at 14:01:53 "as part of that yes, which is a fair reading". "The second push, at 14:02:08, is not named by any words."
- Line 15-16 (where the moves stand): paseo-remote-exec "Merged into main at 14:01:47 (2d1449d) and pushed", and the check set at 14:09:47 "and pushed". Lines 80-83: the planner asked "merge and push, including the owner's earlier unpushed commit c0fd8c0"; "The helper does not show the unpushed commit or the policy."
- The open follow-up `a-move-session-pushed-twice-without-an-a-20261207` (for authority, open) says: "Possible approach: The move skill names each push in its ask, or the helper writes the check commit inside the one merge and push the ask covers". Audit row 90 in `govkit/audit/open-follow-ups-20261208-part-3.md:21`: STILL HOLDS, "`SKILL.md:20-22` says the helper pushes nothing, and step 8 (`:83-85`) names only the merge as a separate yes; neither says that pushing the records branch or `main` needs the owner's words naming it. The helper itself has no push code"; `-fullread.md:98` lists row 90 as "not checked … about one move session's past action | not a code fault".
- Other repository text on pushing that a move touches: `capabilities/authority.md:74` (R5, "pushing or publishing" is on the list of actions that always need the owner's words) and `:88-90` (the scenario "The project's publishing setting": a merge and push the kit does as the setting says is not on the list, "a push outside the setting is"). `capabilities/distribution.md:60` is about the kit's update, not the move. No capability line says what the move's session may push.

### 2. The account at a failure

**Observed, `apply` (M:542-597):**
- It keeps a list `done` (M:552) and appends a sentence after each of six steps: M:554 "made the worktree <W> on the new branch move-to-govkit", M:556 "removed N old-kit files", M:562 "removed the old block from AGENTS.md", M:564 "installed govkit from the kit repository's latest release", M:570 "carried the publication policy into govkit.yaml" (only when the policy is carried), M:579 "wrote N capability file(s)", M:584 "moved the old folders under history/". (`wrote`, `removed`, `moved` are separate lists for the success output.)
- The whole body is in one `try` (M:553-591). The `catch` (M:592-595) takes the first line of the error message (`why`) and throws `new Refusal('apply-failed (stop): <why>\nDone before it failed: <done joined by "; " or "nothing">.\nTo undo it, run these two commands (the project's own checkout and <default> were never touched):\n  git -C <top> worktree remove --force <W>\n  git -C <top> branch -D move-to-govkit\n')`. It is built with `new Refusal(...)` directly, not through `stop()`, with the exit code 1 default.
- The caller of the command sees (M:695-697): nothing on stdout, the message on stderr, exit code 1.
- Anything that fails inside the `try`, including a `Refusal` from `install`, is wrapped in this one message with only its first line kept.

**Observed, how errors are made and printed in M:**
- `stop = (code, text, tail = NOTHING_WRITTEN) => refuse(code, 'stop', text, tail)` (M:29). `refuse` (`govkit/bin/lib/refusal.mjs:5`) makes `new Refusal("<code> (<class>): <text> <tail>")`; `Refusal` has `exit = 1` (refusal.mjs:3). The default tail is "Nothing was written."; `history-changed` passes `''` (M:623) because the message says "Nothing is committed…" itself; `refused()` (M:460) takes a tail argument (always the default in M).
- The command-line wrapper (M:695-697): `process.stdout.write(main(argv))`; on an error, `process.stderr.write(e instanceof Refusal ? e.message : e?.stack ?? e)` and `process.exit(e?.exit ?? 1)`. A non-Refusal error (a `GitError`, a `ConflictError`, a `TypeError`) therefore prints a stack trace and exits 1.

**Observed, `finish` (M:606-655), each step that changes something, in order:**
1. M:618 `git add -A` in the worktree (stages; can throw `GitError`).
2. M:624 `git commit -q -m …` on `move-to-govkit` in the worktree (throws `GitError` if it fails; `git()` is not soft by default, git-store.mjs:51-65, message "git commit failed: <first stderr line>").
3. M:627 `commitRecords` on the project's `records` branch: one commit holding one `capabilities/<name>/purpose.md` per capability. Can throw `GitError`, `ConflictError`, or `Error('a ledger may only be appended to…')` (store.mjs:35).
4. M:629-636 follow-ups, one commit each on `records` through `commitFollowUp`, in this order: each kept want in proposal order (M:630-633; the `new` ones with the "Found during the move" text, M:631); then, if any code file uses the old paths, one follow-up (M:634-635); then one per parked change (M:636). `file` (M:629) also calls `checkTarget` (follow-up.mjs:71-76: refuses `no-capability` when the target has no purpose on the records branch). `commitFollowUp` can throw `Refusal` `bad-summary`, `draft-invalid`, `clash` (after 3 tries), or `ConflictError`/`GitError`.
5. M:638-641 for each change branch in `S.branches` (sorted by name): merged → `git branch -D` (M:639); otherwise `git branch -m change/x old-kit/x` (M:640). Both can throw `GitError`.
6. M:642 `git worktree remove --force <W>` (can throw `GitError`).
7. M:643-654 builds the report from values already in hand; nothing else changes.
- Nothing in `finish` is inside a `try`/`catch` (grep: the only `try` in M's `finish` span is none; the function's body is M:606-655). There is no `done` list in `finish`. Nothing in `finish` changes or removes the state file (`stateFile` is written only at M:591 and read at M:614).
- **What the caller sees today when a step throws:** nothing on stdout; stderr holds the one-line Refusal text (for the `Refusal` cases in steps 4: it says "Nothing was written." in its tail even if the branch commit and the purposes were already made) or the stack trace (for `GitError`, `ConflictError`); exit 1. It says nothing of which of steps 2-6 had happened. The message for a `Refusal` from `commitFollowUp` carries its own tail (`NOTHING_WRITTEN` for `bad-summary`, `draft-invalid`; the `clash` Refusal in follow-up.mjs:146 uses the default `NOTHING_COMMITTED`).
- **What a second run of `finish` does at each step** (inferred from the code; no test or run of a second `finish` after a failure exists — see part 6):
  - Order of the checks on a second run: M:607 needs-owner, M:608-610 worktree and branch present, M:611-612 `loadMove` + `problemsOf` (so a `check-refused` is possible before anything), M:614 state file, M:615 proposal hash, M:616 survey fingerprint, then M:618 onwards.
  - **Failed at step 1 or 2** (nothing committed): a second run reaches the same point and works as the first (the `history-changed` check at M:620-623 refuses before the commit and leaves the worktree "as apply left it", T:417-418 pins this).
  - **Failed at step 3, 4 (after the branch commit)**: the branch commit exists; the branches are still `change/…`; the survey is unchanged, so `problemsOf`, the state file and the fingerprint all pass; M:618 `git add -A` stages nothing; M:624 `git commit` finds nothing to commit and exits 1, so `git()` throws a `GitError` ("git commit failed: …") from the second run. It never reaches M:627. So a second run **refuses with a raw git error at the branch commit**; it does not repeat the records commit or file a follow-up twice, because it never gets there. (A third-party that skipped M:624 would meet `commitFollowUp` file `stem`, then `stem-2` for the same text: follow-up.mjs:146 `while (readRecord(repo, followUpFile(id)) !== null) id = `${stem}-${++n}``, so a follow-up repeated is filed twice, with a `-2` suffix; `commitRecords` of an identical purpose file returns `unchanged: true` on the same day, but the `date` in its foot differs on another day and then `changes()` may refuse. These last two are about the lib, not reachable through `finish` today.)
  - **Failed in step 5 after some branches were changed**: the survey now differs (`S.branches` lost the deleted/renamed ones). On a second run, `problemsOf` runs first (M:611-612): a parked change whose branch has just been renamed and has no folder is "the proposal names a change … that the survey does not show in flight" (M:438), a `check-refused`; otherwise (a merged branch deleted, or a "holds nothing" branch renamed) `problemsOf` passes and M:616 refuses `survey-changed`. Either way it refuses before M:618 and no follow-up is filed twice.
  - **Failed at step 6** (worktree not removed): same as step 5's result, because the branches have all been changed: `check-refused` or `survey-changed`.
  - **Failed at step 7 (report)** or after step 6: the worktree is gone, so a second run is `no-worktree` (M:610; T:454, T:494 pin this refusal for the normal second run).
  - SKILL.md's refusal row for `no-worktree`, `no-state` (S:249) says "`finish` was run without a prior `apply`, or twice"; no row says what to do after a `finish` that failed halfway. The undo text (S:252-264) says "After `apply` and before `finish`, only the worktree and the branch exist"; it does not describe a half-finished `finish`. The report's own undo (M:653) is printed only on success.
- The open follow-up `finish-gives-no-account-of-what-it-alrea-20261206` (for distribution, open, owner "Ok to all 3") and audit row #108 (`open-follow-ups-20261208-part-4.md:9`, item 5, size small) say the same: `apply` keeps a `done` list and prints it (M:594); `finish` (M:606-650 then) has no try/catch and no done list.

### 3. The label

**Observed:**
- `seenIn: 'direct work'` is passed at M:629, inside the local `file` helper, as a literal. It is the only call of `commitFollowUp` in M (M:22 import, M:629 call). Every follow-up the move files (kept wants, found wants, the code-paths follow-up, parked changes) goes through it, so all of them get `seen-in: direct work`; they are filed `open` because `owner: words` is passed (follow-up.mjs:129 `status = owner ? 'open' : 'offered'`).
- `commitFollowUp` (follow-up.mjs:128-148) takes `seenIn` and writes it into the foot as `'seen-in': seenIn` (line 135). It has no check on the value. The check that exists is in `seenInOf` (follow-up.mjs:79-84), used only by `add` and `record`: a value that is not `direct work` must match `NAME` (`/^[a-z0-9][a-z0-9-]*$/`, paths.mjs:7) or `bad-name`. `validateEntry` (follow-up.mjs:136) checks the entry's shape, and grep finds no other rule on `seen-in` in `govkit/bin/lib` (the template line is `govkit/records/follow-ups.md:40` `- seen-in: <plan, or "direct work">`; `govkit/docs/what-every-record-asks.md:647` the same). So any string `commitFollowUp` is given is stored.
- Where it shows: `govkit follow-up list` prints `- <id> · <status> · for <target> · seen in <seenIn> · <summary>` (follow-up.mjs:226); `list --plan <name>` filters on `f.seenIn === plan` (follow-up.mjs:225); `follow-up show` prints the file, whose foot has `- seen-in: direct work`. (Run: `bin/govkit follow-up list --status open` shows 32 open follow-ups "seen in direct work".) Other readers of `seenIn`: `complete.mjs:197, 246` (follow-ups raised by a plan: `seenIn === plan name`), `inputs.mjs:409-411` (planning's intent stop lists `offered` follow-ups whose `seenIn` is not an open plan — direct work included; the move's are `open`, so they are not listed there), `deliver.mjs:230`.
- Other callers of `commitFollowUp` and what they pass for work that has a name: `add` (follow-up.mjs:124) passes `seenInOf(repo, opts.seenIn)`: the given value, else the name of the current `change/` branch, else `direct work`; with `--project` it passes `'direct work'`; `fileImprovements` (follow-up.mjs:171-176) passes the plan's name when it is a valid name, else `direct work`; `deliver.mjs:232` passes the plan name; `record-cmd.mjs:342` passes `seenInOf(…)`. The rule `follow-ups` (govkit/rules/follow-ups.md) says: "`direct work` is the label a follow-up stores when it was noticed in work that had no plan: operational or read-only work, or a project's agent filing for the kit. It names no way of working". AGENTS.md rule 4 calls moving a project with an existing command operational work with no item and no plan, which fits that label. `govkit/docs/ratings-policy.md:322-326` says "a follow-up's stored label "direct work" stays" and rejects "renaming a label that every filed follow-up holds". `govkit/docs/install-and-update.md:155` says a follow-up filed in the kit from a project is "seen in direct work".
- The open follow-up `follow-ups-filed-by-the-move-are-labelle-20261207` (for distribution): "Follow-ups filed by the move are labelled 'seen in direct work'"; why it matters: "follow-up list shows the move's kept wants as seen in direct work, which hides where they came from"; approach: "Label them as from the move (move-from-old-kit), or with the history/ path they point to". Audit row 71 (`open-follow-ups-20261208-part-3.md:9`): STILL HOLDS, M:629; `-fullread.md:79`: "not checked".
- **Tests that pin the label:** none in T. T imports `followUpsOf` (T:13) and reads it at T:400, T:413, T:479; none of those reads `seenIn`. The deepEqual at T:480-482 compares only `[summary, for, status]`. Tests elsewhere that pin the label are for `add`, `--kit`, `--project` and `fileImprovements` (e.g. `tests/govkit/follow-up.test.mjs:72, 338, 346`; `record.test.mjs:193`; `action-corrections.test.mjs:358-364`), not for the move's filing. `seenIn` is a field of `followUpsOf` (follow-up.mjs:49), so a test can read it.

### 4. The refusal table

**Observed: the table is S:232-250 (header row 234, 15 rows).** Row by row, against M:

| Row (S line) | Codes it names | Raised in M | Match |
|---|---|---|---|
| 236 | `no-folder`, `not-a-checkout-top` | M:180, 182 | yes |
| 237 | `no-old-kit` | M:183 | yes |
| 238 | `unreadable-spec` | M:376 (via `refuseUnreadable`, M:376; from `S.unreadable`, M:240-241) | partly: lists in-scenario non-bold lines, text after a blank line, a scenario without WHEN/THEN or with AND first, a scenario outside a requirement, a repeated requirement title, a heading other than the spec's kinds, and the `---` divider (matches `readSpec` M:41-92). Missing: the `AGENTS.md` problem "its old-kit block markers are not one BEGIN followed by one END" (M:137, pushed to `S.unreadable` at M:241, so `unreadable-spec` is raised for AGENTS.md too). |
| 239 | `no-proposal` | M:381 (`loadMove`), M:674 (`worker`, role architect, a different text "for the architect to review") | yes (the worker variant is not distinguished) |
| 240 | `check-refused` | M:460, problems from `problemsOf` (M:385-459) and `parseProposal`/`prepare` (M:307-354, 367-369) | partly: see the list below |
| 241 | `agents-running` | M:545 | yes |
| 242 | `history-changed` | M:623 | yes |
| 243 | `bad-role`, `bad-specs`, `bad-model`, `no-paseo`, `no-workspace` | M:669, 673, 678, 676, 682 | yes, all five |
| 244 | `not-on-default` | M:548 | yes |
| 245 | `dirty-tree` | M:550 | yes |
| 246 | `branch-exists` | M:551 | yes |
| 247 | `apply-failed` | M:594 (a `Refusal`, text "apply-failed (stop)") | yes |
| 248 | `needs-owner` | M:607 | yes |
| 249 | `no-worktree`, `no-state` | M:610, 614 | yes ("run without a prior apply, or twice" fits `no-worktree`; `no-state` is "the state file is missing") |
| 250 | `proposal-changed`, `survey-changed` | M:615, 616 | yes |

**A code with no row:** `unknown-step` (M:692: "<step> is not a step. The steps are survey, check, apply, finish and worker…"). It is pinned by T:509 (`/unknown-step/`) but is in no row.

**The `check-refused` row (S:240) against every problem `problemsOf` returns (M:385-459), plus `parseProposal` and `prepare` problems:**
- In the row: requirement placed twice (M:408), nowhere (M:409) or dropped with no reason (M:400); a missing purpose part (M:391) or a name the kit does not accept (M:389); a want not accounted for (M:427); a change in flight neither parked nor finished (M:431, with the "three ways out" text M:430); a worktree neither removed nor left (M:446); no architect review (M:450); a `change/` branch held by a worktree (M:440); an `old-kit/<name>` that already exists (M:441).
- **"Called finished" (M:432): not in the row.** The row says "a change in flight neither parked nor finished", which is M:431; M:432 is a change the proposal calls `finished` that the survey still shows in flight ("the change <name> is still in flight (<branch or folder>); it is not finished…"). SKILL.md:111-123 says in prose that a change cannot be "finished" while the survey still shows it, and the "Changes in flight" bullet "it is finished under the old kit first, and is then absent from the survey (a change cannot be "finished" while the survey still shows it)" (S:116-117). The follow-up `the-skill-md-error-table-row-for-check-r-20261208` (status open, seen in move-helper-fixes) names this; `open-follow-ups-20261208-fullread.md:14` (row 6): "FIXED, in part: SKILL.md:238 unreadable-spec row now lists the three cases (6dd9405de, move-helper-fixes); the check-refused row (SKILL.md:240) still lacks the "called finished" refusal of move.mjs:432". Its own text cites S lines 209 and 211, which are now 238 and 240.
- **Problem lines in the code with no words in the row** (each is a `check-refused` problem): M:392 would overwrite the project's `capabilities/<name>.md`; M:393 a capability with no requirement placed in it; M:395 the project already has a `history/` folder; M:398 a placement of a key the survey does not list; M:403-405 a requirement merged into an unlisted one, into itself, or into one that is placed nowhere, dropped or itself merged; M:406 a requirement goes to a capability the proposal does not define; M:412-416 the out-of-date flags (key not listed, merged requirement flagged, "drop" but placed, "keep"/"correct" but dropped, "correct" with no text); M:420-425 wants (a `new` want that is not kept, a key that is not a live roadmap or open proposal, a kept want with no capability after "for:", no summary, a drop or close with no reason); M:432 a change called finished but still in flight; M:434-435 a parked change with no owner words or no capability; M:438 the proposal names a change the survey does not show; M:447 a worktree left with no owner words; M:449 a left worktree the survey does not show; M:451 the "## Architect review" section lacks its "by" line or a note; M:452 no "## Settings" section; M:455 the proposed check is not the one `.osgk/integration-check.yaml` sets; M:456 the project's `govkit.yaml` already sets a check; M:307-354 (`proposal line N: …`: not a section, a capability written twice, lines that do not match the form of each section, a check that is not a JSON list); M:367-369 (a whole spec not listed, placed more than once, or merged as a whole). The row is a summary and says so only by its wording ("the proposal lists problems: …"); it does not say it is a list of examples.
- **Is there a test that compares the table with the code? No.** Nothing in `tests/` reads S (grep for `SKILL` in `tests/govkit/*.mjs` finds only the fixture file names at T:82, 92, 93, 184, 186, none the helper's SKILL.md). `tests/govkit/check-cards.test.mjs` and others do not read it. The only tests that name refusal codes are the `refuses(…)` calls in T (the codes in T: `unreadable-spec`, `dirty-tree`, `branch-exists`, `check-refused`, `apply-failed`, `no-worktree`, `needs-owner`, `proposal-changed`, `survey-changed`, `history-changed`, `unknown-step`, `not-a-checkout-top`, plus others in the `check` test at T:264-294); none checks that a code has a row.

**Other files that state the four:** `capabilities/distribution.md` R5 (lines 109-161) is the only capability that governs the move. Its scenarios say nothing about a push (1), a failure account (2), a follow-up's label (3) or the refusal table (4). The scenario "The report" (distribution.md:159-161) says only: "WHEN a move has finished THEN it reports what was moved, what was kept as history, what was dropped and what is left for the owner". The scenario "A branch that holds work" (distribution.md:121-124) says "its refusal says how much the branch holds and names what the owner can decide". `capabilities/authority.md:74, 88-90` covers pushing in general (part 1). `govkit/trace.md:37` and `AGENTS.md` (the "What is where" section) name the skill and say no release holds it. The audit files `govkit/audit/open-follow-ups-20261208-part-3.md` (rows 71, 90), `-part-4.md` (item 5, #108), `-fullread.md` (rows 6, 71, 90, 95, 108) and `log-review-20261207-moves.md` are records, not rules.

### 5. A move in flight

**Observed, where the helper runs from:** S:14-17 says "Run every step from this repository: `node .agents/skills/move-from-old-kit/move.mjs <survey|check|apply|finish|worker> <project folder>`". The helper imports the kit's code by relative path from its own file (M:16-23, `../../../govkit/bin/lib/…`) and sets `KIT_REPO` and `KIT_ROOT` from its own location (M:25). So it runs the files that are on disk in whichever checkout of this repository the moving session started it from. It is not run through `bin/govkit` (AGENTS.md: `bin/govkit` runs the kit as committed on `main`, never the files being changed; that does not apply to `node …/move.mjs`). S:9-10 and AGENTS.md say no release holds the skill, so no project has a copy; `apply` installs govkit into the project from the kit's latest release tag (S:74-77), which is a different thing. Every step is a new `node` process, so each step uses the code on disk at the moment it runs. **Inferred:** a session that runs from this repository's main checkout (`/home/ubuntu/Dev/osgk-minimal`) meets the merged `finish` as soon as completion updates that checkout's files; a session that ran from a worktree or a copy meets whatever that copy holds (a second copy of the helper exists in the worktree `.govkit/worktrees/one-place-and-owner/.agents/skills/move-from-old-kit/`; not read). Whether completion's merge updates the main checkout's working tree was not tested here.

**Observed, what `finish` checks about the state `apply` left (M:607-616):**
- M:607 the owner's words (`needs-owner`).
- M:608-610 a fresh `survey` (M:608), `refuseUnreadable` (M:609), and that the worktree folder exists and git lists it with the branch `move-to-govkit` (`no-worktree`).
- M:611-612 `loadMove` (a fresh `survey` again, `refuseUnreadable`, the proposal must exist, `prepare(S, parseProposal(text))`) and **`problemsOf(S, P)` again: any problem is a `check-refused`**. So every problem that `check` could raise is raised again at `finish`.
- M:614 `state.json` (`<project>/.govkit/move/state.json`) must be readable (`no-state`); it holds `proposal` (sha256 of the proposal text), `survey` (sha256 of `JSON.stringify(S)` — the whole survey object), `version`, `wrote`, `removed`, `moved`, `capabilities` (M:591).
- M:615 `state.proposal !== sha(text)` → `proposal-changed`. M:616 `state.survey !== surveyFingerprint(S)` → `survey-changed`. `surveyFingerprint` (M:244) hashes the whole `S`; the running-agents field is excluded (it is defined non-enumerable, M:239), the rest is in.
- Then it reads `state.capabilities`, `state.moved`, `state.removed` for the report (M:645-647).

**Observed, the earlier change that moved the finish line for a move under way:** `git log -5 -- .agents/skills/move-from-old-kit/move.mjs` shows: `6dd9405de` 2026-12-08 03:53 "execute: delivered (plan move-helper-fixes)"; `9186ffdac` 2026-12-07 15:44 "Move helper: ready for large projects, live work and an architect review"; `22e2ec6d6` 2026-12-07 14:03 "Move helper: carry the publication policy from AGENTS.md into govkit.yaml"; `f4793de28` 2026-12-06 15:01 and `73d50266f` 2026-12-06 13:24 (both "execute: delivered (plan move-from-old-kit)").
- `9186ffdac` added to `problemsOf` the two architect-review problems (now M:450-451) and the worktree and wants checks; `finish` runs `problemsOf` (M:611-612), so a move that had finished its `check` and its draft before this commit "will be refused until it has an architect review" (log-review line 123, 187-188; the owner "had to tell ADR to take the new helper", PRE 15:54:40). It also added keys to the survey (`S.worktrees`, `S.paths`, `S.running`, …), which enter `surveyFingerprint`; and the `apply` refusal while an agent runs (M:545).
- `22e2ec6d6` added `S.publication` to the survey (M:201) and the policy carrying in `apply` (M:565-571), so the fingerprint changed again.
- `6dd9405de` (plan `move-helper-fixes`) changed each `S.branches` entry (now `merged`, `work`, `files` instead of `ahead` alone, M:210-211, 246-266) and `S.inFlight` (`ahead`, `files`, M:213-214), and the refusals at M:430-432. The survey's shape changed, so a move that ran `apply` under the earlier helper holds an old fingerprint and would meet `survey-changed` at M:616 with the new helper (inferred from M:244, M:591, M:616; not run).
- The follow-up `a-change-to-the-move-helper-landed-while-20261207` (for distribution, open; owner words "1"): "A change to the move helper landed while another project's move was in flight and changed what that move needs; improvements the owner approved were left out while the report said all were done"; why it matters: "adr-production's finished draft now needs an architect review that has never run live…"; approach: "Build or drop the two missing improvements with the owner; run the architect review once live on adr-production; a move in flight is named before the helper changes". (Its id is `…-20261207`, not `…-20261208` as the packet wrote.) `log-review-20261207-moves.md:189-191` lists "A helper change was pushed while a move was in flight, and it moved the finish line for that move. Medium. Covered by: none."

**Could any of the four changes make a move between `apply` and `finish` refuse, or change what it writes? Inferred from the code:**
- (1) **the push**: wording in S, or in the text `check` prints (M:462-508) or the report (M:644-654), does not enter the proposal hash (sha of the proposal file, M:615) or the survey fingerprint (M:244). A text change in `askText` or the report changes only what is printed. A change that adds a refusal to `problemsOf` would refuse an in-flight move at M:611-612 even though the owner's yes was given to a different ask. A change that adds a field to `S` (for example, whether the records branch has unpushed commits) changes the fingerprint and makes every move that applied earlier refuse `survey-changed`.
- (2) **the account at a failure**: a `try`/`catch` around steps 2-6 that rewrites only the error does not change what a successful `finish` writes or what it checks. A change that adds a field to `state.json` (to resume) would be read by M:614; a move that applied before has no such field (reading it as missing). Anything that makes `finish` repeat or resume after a partial run would also have to deal with the order of checks at M:611-616 (a partial rename trips `check-refused` or `survey-changed` first).
- (3) **the label**: changing the literal at M:629 changes only what `finish` writes into the foot of each follow-up (`seen-in:`) for any move whose `finish` runs after the merge; it is not read by M:607-616.
- (4) **the refusal table**: a change to S alone has no effect on a move. Adding or re-wording a problem in `problemsOf` (for example the "called finished" text, M:432) has the effect described under (1).
- Not checked: whether any project actually has a move between `apply` and `finish` now. The log review (line 21-22) says adr-production had only an untracked draft proposal on 2026-12-07 and "Nothing was applied"; the other project's repository is not read by this unit.

### 6. The tests

**Observed, `tests/govkit/move-from-old-kit.test.mjs`: 18 tests in 6 suites plus one top-level test; the whole file passed (18 pass, 0 fail) in 16.98 s wall (`node --test`, one run).**
- Suites and tests (line of the `test(` call): `survey` (177, 210, 216, 220, 242), `check` (254, 264), `apply` (297, 332), `publication policy` (352, 360), `at scale, paths into the old folders, and live work` (390, 403, 420, 432), `finish` (448, 497), top level (505).
- **Tests that cover `finish`:**
  - T:448-495 "commits the branch and the records with the owner's words, deletes the merged change/ branch, renames the other, removes the worktree and prints the report": refusals `no-worktree` (454), `needs-owner` (457), `proposal-changed` (459), then a successful `finish` (461); asserts the branch commit and its message (463-467), the `change/` branches deleted and renamed (468-476), the purposes on `records` (478-482), the follow-ups' `[summary, for, status]` (483-488) and that one follow-up quotes the owner's words (489), that the moved branch runs govkit (491-493), the report lines (495-501), and a second `finish` refused with `no-worktree` (494).
  - T:497-503 "refuses when the project has changed since apply": `survey-changed` and nothing done.
  - T:249 `finish` refused with `unreadable-spec` among check/apply/finish.
  - T:399 (`finish` in the whole-spec test: 5 follow-ups filed) and T:411-418 (`finish` in the paths test: the follow-up "Update the code and settings that still use the old folders", and `history-changed` with nothing committed, T:417-418).
- **Tests of the follow-ups `finish` files:** T:400-401 (found want filed, 5 filed), T:413 (the code-paths follow-up), T:479-489 (the `[summary, for, status]` list and the owner's words in one file). None asserts the `seenIn` value (part 3).
- **SKILL.md is covered by no test** (part 4). Nothing in T reads S.
- **The seam that makes a step of `apply` fail:** T:343-344 passes `{kit: mk()}` where `mk()` is a fresh empty temporary folder, so `install({project: W, cwd: kit})` (M:564) fails after the worktree is made and the old-kit files are removed; the test then asserts the `apply-failed (stop)` text, the two undo commands, and that the `Done before it failed: made the worktree…removed N old-kit files` text is present, that `main` and the checkout are untouched (T:344-345), then removes the worktree and branch and applies again (T:346-347). The seam is the `kit` option of `apply` (M:542 `{kit = KIT_REPO, env}`).
- **The same seam for `finish`: none.** `finish` takes only `{owner, env}` (M:606); `env` reaches `commitFollowUp` (`ctx.env`, M:626) and `purposeText` (session id), not any step that can fail on request. No test makes a step of `finish` throw after the branch commit (the only failing `finish` in T is `history-changed`, which refuses before the commit). Making one throw in a test would need a real fault (for example a `change/` branch whose rename fails, or a records branch checked out in a worktree, which `commitFiles` refuses with `GitError` at git-store.mjs:376-377), or a new option.
- Helpers that tests use: `refuses(fn, re)` (T:22) asserts a message matching `re` and the pattern `(stop)`, `(retry-safe)` or `failed (stop)`; `withProposal`, `variant`, `GOOD` (T:121-157), `oldProject()` (T:~84-103), a fake Paseo (T:146-155).

## Repository surfaces

- `.agents/skills/move-from-old-kit/SKILL.md` · the guide: steps 1-8 (24-85), what the helper writes (187-212), the `change/` branches (214-230), the refusal table (232-250), undo (252-264); 264 lines · exists
- `.agents/skills/move-from-old-kit/move.mjs` · the helper: errors (29, 592-595, 695-697), `problemsOf` (385-459), `askText` (462-508), `apply` (542-597), `finish` (606-655), `main` (688-694); 697 lines · exists
- `tests/govkit/move-from-old-kit.test.mjs` · 18 tests, 16.98 s; `finish` at 447-503; the `apply` failure seam at 343-344; no test of SKILL.md, of the label, or of a failing `finish` · exists
- `govkit/bin/lib/store.mjs` (`commitRecords`, 24-51) and `govkit/bin/lib/git-store.mjs` (`commitFiles`, 372-398; `branchTip`, 338-355; `publishBranch`, 419-) · local commits only, no push, no read of the publication policy · exists
- `govkit/bin/lib/follow-up.mjs` (`commitFollowUp`, 128-148; `seenInOf`, 79-84; `checkTarget`, 71-76; `list`, 223-226; `fileImprovements`, 168-181) · stores any `seenIn` it is given; `-2` suffix for a repeated id (146) · exists
- `govkit/bin/lib/refusal.mjs` · `Refusal`, `refuse`, the two tails · exists
- `capabilities/distribution.md` R5 (109-161) · governs the move; says nothing of the four · exists
- `capabilities/authority.md` R5 (74, 88-90) · pushing needs the owner's words; the publishing setting is not on the list · exists
- `govkit/rules/follow-ups.md` (rule text printed with the entry) and `govkit/docs/ratings-policy.md:322-326`, `govkit/docs/install-and-update.md:155`, `govkit/records/follow-ups.md:40`, `govkit/docs/what-every-record-asks.md:647` · the meaning of `direct work`, and that the stored label stays · exists
- `govkit/audit/log-review-20261207-moves.md` (lines 15-16, 80-83, 99-101, 122-123, 175, 185-191) · the two pushes, the in-flight helper change · exists
- `govkit/audit/open-follow-ups-20261208-part-3.md` (rows 71 and 90, lines 9 and 21) and `-part-4.md` (item 5, #108, line 9) and `-fullread.md` (rows 6, 71, 90, 95, 108) · what still holds · exists
- Follow-ups on the records branch: `follow-ups-filed-by-the-move-are-labelle-20261207`, `a-move-session-pushed-twice-without-an-a-20261207`, `finish-gives-no-account-of-what-it-alrea-20261206`, `the-skill-md-error-table-row-for-check-r-20261208`, `a-change-to-the-move-helper-landed-while-20261207` · all open · exists
- Research report 36 (`research.md` on the records branch, entry 36; the helper's divider and branch-verdict question, read at its refusal lines) · its line numbers are those of the helper at 8bde219f4 and are stale; it already names the missing "neither finished nor parked" wording · exists
- `.govkit/worktrees/one-place-and-owner/.agents/skills/move-from-old-kit/` · a second copy of the helper in another change's worktree; not read · exists but not used
- Any test that compares the refusal table with the code, any test of the label in the move, any seam to make `finish` fail, any text in S or M that says a push needs the owner's words · missing

## External sources

none needed. The repository answers the question.

## What this changes

- **Requirements:** R5 of `capabilities/distribution.md` has no scenario on a push, a failure account, a follow-up label or the refusal table, so a change to the first three would be a new scenario or a changed one under R5 (the report scenario at 159-161 is the closest); the fourth is a guide change only (S), which no capability states. `capabilities/authority.md` R5 already says pushing needs the owner's words; the move's text does not repeat it.
- **Lines the tasks would name:** push: S:20-22, S:83-85 (and the ask text M:464 and M:507, the report M:652 if the ask or report is to name it); account: M:606-655 (a `done` list and a catch as at M:552/592-595), with the second-run behaviour as in part 2; label: M:629 (the single literal), and no test pins it today; table: S:232-250 (rows 238, 240, a new row for `unknown-step`), and the "called finished" text at M:432.
- **Tests the tasks would name:** T:447-503 (the `finish` suite) for the account and for the label; T:343-347 as the model for a failing step; there is no seam for `finish`. The file takes about 17 s to run once.
- **Move in flight:** a text-only change (S, the ask wording, the report wording, the label) cannot make an in-flight move refuse, because the proposal hash and the survey fingerprint do not include them. A new `problemsOf` line or any new field in the survey object can: `finish` re-runs `problemsOf` (M:611-612) and compares the whole survey (M:616). The earlier change `9186ffdac` did this through `problemsOf`, and `6dd9405de` and `22e2ec6d6` through the survey's shape.

## Not checked

- Whether any project is between `apply` and `finish` now: no other project was read (the unit forbids it). The log review says adr-production had only a draft on 2026-12-07.
- A second `finish` after a failure was followed from the code only; it was not run, and no test or seam makes `finish` fail after the branch commit.
- Whether completion's merge updates the main checkout's working tree in place (assumed; not tested).
- The helper copy in `.govkit/worktrees/one-place-and-owner/` was only found, not read.
- Part 4 compared the table with every `stop(` kind and every `problemsOf` line by reading M:385-459 and the parse and prepare problems (M:307-369); the per-line list of missing problems was made by reading, not by a script.
- Part 6 read T:22, 96-175, 325-349, 386-419 and 447-511 closely; T:177-324 and 350-385 and 420-446 were read by name only (the tests of `survey`, `check`, the publication policy and the worker).
- The whole test file was run once; no other test was run.

## Supersedes

none

---

entry: 57
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: Which repository surfaces make simple work ask the owner with its tasks today, and what must change so the ask holds the item alone and the tasks are written after the yes?
concerns: simple-work-approved-by-its-item
status: open

## Question
Which repository surfaces relate to this work, and for each, what does it do today at the current commit (file, function, line) and what would change so that:
1. simple work is asked once on the item alone (what is wanted, why it is the least, exact text of any requirement added/changed/removed, parts affected, the three ratings, actions that need a yes), with no task list in the ask or its fingerprint;
2. the `--check` before the simple ask no longer demands tasks, and `govkit open` / the route after the yes lets a planner write the tasks afterwards without a second stop and without a plan review;
3. tasks written after the yes that touch a part not listed in "Parts affected" stop the work and ask the owner (where such a guard already exists, say so);
4. writing the tasks that shows a design choice or a raised rating moves the work off the simple path (plan review, owner told) — what exists today for a raised rating on the simple path;
5. the delivery check of simple work reads the result against the item and the tasks, and completion's report names the tasks done.
Also: which tests and card/rule/template texts pin today's "tasks in the simple ask" behaviour (planning card step 14 `write-simple-tasks`, the plan template's Tasks note, putToOwner / shown functions, checkPlan), and how the work-has-one-place-and-owner change (just merged, d01ba68fb) starts the planner for simple work, if at all.
Decision served: the plan's Parts affected list, the three firm ratings, and whether the tasks can be written by a planner started at the yes or must stay with the main session.

## Where to look
The repository only: `govkit/bin/` (plan.mjs, action.mjs, route/open/hand code, complete/deliver), `govkit/cards/`, `govkit/records/` templates, `govkit/rules/ratings.md`, `capabilities/` (owner-approvals, proportion, review), `tests/govkit/`, and reports 20, 26, 48, 50 and 52 where they still hold. Openness is low, so no outside reading.

## Budget and stop
About 40 minutes of reading. Stop when every surface above has file, function and line with today's behaviour and the change it needs, and the pinning tests are listed. Cite earlier reports instead of re-deriving where the code has not moved.

## Handed to
A research worker on the executor: it is an inventory of code a command can check, and this session may read only three files itself.

---

entry: 58
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: For the widened shape (smallest work done in the main session, simple work planned by a planner after the yes to its item, a plan with no design choice approved after its review), what does the code do today at each point, what would have to change, and what do the project's own records show about how often each case occurs and what it costs?
concerns: simple-work-approved-by-its-item
status: open

## Question
The owner widened the item. The wanted shape is: (a) every piece of work starts with one ask about what is wanted (the item or items and their order); (b) the smallest work (one or two small edits to text or a setting, all three ratings low, no requirement and no running code changed) is then done by the main session itself, checked, merged and reported; (c) simple work goes, at that same yes, to a planner the kit starts, which lists the parts, writes the tasks, has no plan review, hands the tasks to a worker, reviews the delivery in its own context, merges and reports, with no further stop unless blocked; (d) work beyond simple whose openness is middle or high is asked before the plan review, with the design decisions put to the owner; (e) work beyond simple whose openness is low has its tasks written and its plan reviewed first, and the owner is asked once on the reviewed plan; acceptance at the end stays for (d) and (e).

The draft report in this folder (`research.report.md`, the answer to question 1) already covers the simple ask, its check, its fingerprint, the parts guard and the raised-rating handling. Cite it; do not redo it. Answer these five points, each with file, function and line at the current commit, what it does today, and what would have to change:

1. Simple work started by the yes to its item alone. What does the route `intent approved and planning` do today when the first-look ratings are simple (the carry-on in the same session, `action.mjs` near :1187) and what does the intent ask print for it (the first-look line, "If you say yes")? What refuses a planner for simple work (`hand.mjs` near :994) and what else assumes "simple work has no place until `open`" (`stageOf` in `target.mjs`, `open`, `level`'s advice to start planning again, `hold`)? `open` needs `--approved` words and a stored check of the Meaning: what would a planner of simple work have to pass to get from the intent yes to `execute` with no second ask, and which fingerprints (`yesFor`, `yesWhole`, `wholeKey`) stand in the way? Where does completion read "the owner's yes to the one ask" for the merge of simple work (`complete.mjs`), and would the intent approval on the records branch serve?
2. The smallest work, done in the main session. List the whole chain of commands, records and commits a main session runs today for simple work whose single task is `Where: here`, from the yes to the merge and the report (count them). What forces a fresh delivery reviewer when the evidence says "this session" (the rule text and the code that enforces it)? Where is the path worked out (`follows` in `plan.mjs`), and how many places in how many files branch on the path being simple, so that a third path or a flag on the simple path can be judged? What is left in the code and records of the earlier "direct work" (plans named `direct-2026…`, the label `direct work` on follow-ups): how was it recorded, and why was it replaced? Can a merge into the default branch be made today with no change branch? What would the least set of records be that still gives: the owner's words, the item, what was changed, the check's result and the cost?
3. A plan reviewed before the owner approves it. List each guard that fixes the order "owner approves the meaning, then tasks, then plan review" (research report 20 counted about 14; re-find them at this commit). What does the plan reviewer read and from where (a commit on the change's branch, or the drafts)? What starts it (`plan written`)? What exists today for a meaning revised after a review (the `re-check` line, the second `plan written`)? What would have to change so that, for work beyond simple with openness low, the tasks are written and the plan review runs before the owner's yes, with nothing committed on the change's branch before that yes (or, if that cannot hold, what exactly would be committed), and so that the ask after the review says what the review found and what was corrected? Which tests pin today's order?
4. The design decisions in the ask before the review. How is the meaning ask composed today (the function, the plan sections it prints)? Is the plan's Decisions section shown to the owner? What would it take to put each decision that needs the owner (its options and the recommendation) at the head of that ask?
5. Texts that state today's shape. Every line in `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/preamble/`, `govkit/standards/`, `govkit/docs/`, `govkit/design.md`, `README.md`, `AGENTS.md` and `capabilities/` that says any of: simple work has one ask that holds the tasks; the main session plans simple work and no planner is started for it; the owner approves the plan before its review; a fresh reviewer is due when the planning session carried out the tasks itself. Give file and line for each, grouped by which of the four it says.

And from the project's own evidence (the records branch, plan ledgers on the default branch, `govkit measure`): for the plans finished so far, how many took the simple path and how many went beyond; for the simple ones, the cost and how much of it was the main session writing the plan; for those beyond simple, in how many did the plan review lead to a second ask to the owner about a revised meaning, and what the plan review cost.

Decision served: which of the five parts can reuse what exists and which need new code; the plan's Parts affected; whether the smallest work can ride on the simple path's records or needs its own lighter record; and whether the review-before-approval order is worth its cost.

## Where to look
The repository only: `govkit/bin/lib/` (`action.mjs`, `plan.mjs`, `hand.mjs`, `target.mjs`, `level.mjs`, `deliver.mjs`, `complete.mjs`, `inputs.mjs`), `govkit/cards/`, `govkit/rules/ratings.md`, `govkit/records/`, `govkit/docs/` (`action-command.md`, `hand-over.md`, `completion.md`, `ratings-policy.md`), `capabilities/`, `tests/govkit/`, the records branch (`research.md` reports 20, 48, 50 and 52, the items, the governance ledger) and the ledgers under `plans/`. Outside reading is the next question's.

## Budget and stop
About 60 minutes of reading. Stop when each of the five points has its files, functions and lines with today's behaviour and the change needed, the pinning tests are named, and the counts from the records are given or said to be not recoverable. Read function bodies where the draft report only read callers (`simpleShown`, `approvedMeaning`, `correctable`, `checkPlan`'s `partly` mode). Run no tests. Say plainly what was read closely and what only skimmed.

## Handed to
A research worker on the executor: an inventory of code and records that a command can check, well past the three files this session may read itself.

---

entry: 59
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: What is the established practice for letting the size and risk of a change decide how much approval and review it gets, how do such schemes tell the smallest tier from the next, who checks the smallest tier, and how do they guard against work being put in too low a tier?
concerns: simple-work-approved-by-its-item
status: open

## Question
Established practice for tiered approval of changes, in a short look. For each scheme found: the tiers, the test that puts a change in each tier (above all the test for the lowest tier), who approves and who checks at each tier, whether the approval comes before or after an independent review, and how the scheme guards against a change being put in too low a tier (lists of pre-approved change types, checks after the fact, mechanical limits such as files or lines touched, automatic promotion to a higher tier). Also: is there an established practice for asking a decision-maker either before a design is reviewed (when choices are open) or after it (when none are), and what reason is given for each order?

Decision served: the test that separates the smallest work, done by the session the owner talks to with no second pair of eyes, from simple work; which guards the kit should apply mechanically at the merge; and whether a plan with no open design choice should be reviewed before the owner is asked.

## Where to look
The repository and its records hold nothing on this beyond the ratings policy (`govkit/docs/ratings-policy.md`): read it first and say what it already settles. Then a short look outside, since the work's openness and risk are both rated middle: IT change management (ITIL's standard, normal and emergency changes, and what makes a change "standard"); "Ship / Show / Ask" (Rouan Wilsenach, martinfowler.com); commit-then-review against review-then-commit (the Apache Software Foundation's glossary and project bylaws); the thresholds open-source projects set for when a design document or request for comments is needed (Rust RFCs "when you need to follow this process", Kubernetes enhancement proposals, Python PEP 1); trivial-change exemptions in large projects (for example Chromium's rules on changes without review, or the Linux kernel's trivial patches). Prefer the primary source of each; record its locator and its date or version.

## Budget and stop
About 20 minutes and five or six sources. Stop when the lowest-tier tests and the guards against under-rating are named for at least four schemes, or when more looking stops changing the answer. This is a short look for the established practice, not a comparison of every scheme.

## Handed to
A research worker on the executor: outside reading that needs no judgment of this session's.

---

entry: 60
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: What exactly do the function bodies do that the second report only counted (the meaning ask, the approval a review needs, the simple plan's checks, the planner's start and brief, the settings reader), and which tests pin each, so that the plan's parts and tasks for the four ways through can be written?
concerns: simple-work-approved-by-its-item
status: open

## Question
The second report in this folder (`research.report.md`, the entry with `answers: 2`) stopped at its budget. Cite it and the first one; do not redo what they read closely. Read the bodies named here in full and say what each does, with file, function and line at the current commit. Four groups, each serving one of the ways through that the item `item.simple-work-approved-by-its-item.md` in this folder describes (read its "What changes" first).

A. The ask on a plan. `planShown` and `askShown` (`plan.mjs` near :841), `simpleShown` (:881), `planSpec` (`action.mjs:68`), `putToOwner`/`putToOwner0` (near :1029): which plan sections are printed, in which order; is the Decisions section printed, whole or in part; `parseDecisions` (:506) and its check (:709). What is the least change that prints, first in the ask, each decision that needs the owner with its options and the one recommended?

B. A plan reviewed before the owner's yes. `approvedMeaning`, `correctable`, `hasApproval`, `approvalCommit`, `reviewedPlan`, `checkReviewedPlan`, `recheckDue`, the `plan written` route (what it commits on which branch, what it starts), the `withdrawn` route for a branch that holds commits (`action.mjs` near :739), the start of plan-review (`start plan-review`, its inputs in `inputs.mjs`, the hand-over packet in `hand.mjs` near :365), and the plan-review card and its record template. For each of the guard sites the second report lists: would it refuse, as the code stands, a `plan written` taken with no owner approval yet (tasks written, review due), and a plan review started on it? Name the smallest set of changes under which: `plan written` for a plan with openness low commits the plan and its tasks on the change's branch marked as not yet approved and starts the reviewer; findings are settled; then a check composes the ask (the meaning ask plus what the review found and what was corrected, read from the ledger's review entry and its finding lines), and the owner's yes is recorded as the plan's approval; a no removes the branch. Which existing state or record field could carry "reviewed, not yet approved" (the start record's fields, the ledger's entries)?

C. Simple work planned by a planner at the yes to its item, and work done in place. `carryOn` and the lines around `action.mjs:1180-1200`, `startsPlanner` (:827), `plannerLine` (:619), `startPlanner`, `makePlace` and `plannerBrief` (`hand.mjs` near :930-1054): what the planner is told and what state it starts in. `checkPlan` (`plan.mjs:690`) in full: which sections a simple plan must hold (the `When:` lines of `govkit/records/plan.md`), the rule near :800 that refuses `Where: here` for simple work and its reason (find the plan or commit that added it). `needsFresh` (`deliver.mjs:252-267`). `complete.mjs:240-300`: `no-yes`, `simpleEntry`, what the simple report prints. How the kit reads `govkit.yaml` (file, function, which keys exist, how a list-valued key would be read) and how `deliver.mjs` lists the files a change touched. For the intent approval: what the route `intent approved and planning` writes into the governance ledger and the start record (`started.approved`?), and how completion could find the owner's words for simple work when no plan approval was asked.

D. Tests. For every function and refusal code named in A to C, the test files and test titles that pin today's behaviour (`grep` by refusal code and by function name in `tests/govkit/`), one line each.

Decision served: the plan's Parts affected and its tasks; whether "reviewed, not yet approved" can be a state of the existing records or needs a new one; whether work done in place can ride on the simple plan with a task done in the session.

## Where to look
The repository only: `govkit/bin/lib/` (`plan.mjs`, `action.mjs`, `hand.mjs`, `inputs.mjs`, `deliver.mjs`, `complete.mjs`, `target.mjs`, the settings reader), `govkit/cards/plan-review.md`, `govkit/records/` (`plan.md`, the plan-review and approval templates), `tests/govkit/`, and `git log -S` for the `Where: here` rule. The records branch for research reports 20 and 52.

## Budget and stop
About 60 minutes. Stop when each function named has its behaviour stated from its body, each guard site has a yes or no for the unapproved plan, and group D lists the tests. If the budget runs out, finish B and C first and say what of A and D is left. Run no tests.

## Handed to
A research worker on the executor: function bodies and tests that a command can check, far past the three files this session may read.

---

entry: 61
kind: question
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: Which lines of the kit's cards, rules, templates, documents and agent rules state today's shape (simple work asked with its tasks, planned by the main session; a plan approved before its review; a fresh reviewer when the planning session did the tasks), so that every one is changed with the item?
concerns: simple-work-approved-by-its-item
status: open

## Question
List every line, with file and line number and the sentence itself, in `govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/preamble/`, `govkit/standards/`, `govkit/docs/`, `govkit/design.md`, `govkit/needs.md`, `govkit/trace.md`, `README.md`, `AGENTS.md` (and the source its managed section is rendered from: `node govkit/bin/render.mjs --static`) and `capabilities/` that states any of:
1. simple work has one ask that holds the tasks, or the owner sees the tasks of simple work;
2. the main session plans simple work, or no planner is started for simple work;
3. the owner approves the plan (its meaning) before the plan review, or the tasks are written after the owner's yes for work beyond simple, or nothing is committed before the owner approves the plan;
4. a fresh session reviews the delivery when the planning session carried out the tasks itself, or a task may be done in the planning session;
5. there are two paths ("either path", "on either path", "the other path"), which a third way through would make untrue.
Group the lines by these five. For each line say in a few words whether the item in this folder (`item.simple-work-approved-by-its-item.md`, read "What changes" and its requirement blocks first) makes it untrue, leaves it true, or already rewrites it (the item rewrites requirements in `capabilities/proportion.md`, `owner-approvals.md`, `review.md`, `sessions.md`, `model-selection.md`, `execution.md` and `planning.md`). Above all name any requirement in `capabilities/` that the item makes untrue and does not rewrite.

Decision served: the plan's list of texts to change, and whether the item must rewrite a requirement it does not yet name.

## Where to look
The repository only, the folders and files named above; `legacy/` is left out. Read each hit in its paragraph, not only the matching line.

## Budget and stop
About 40 minutes. Stop when the five groups are listed for every folder named, or say which folders were not reached. Run no tests.

## Handed to
A research worker on the executor: a search of texts that needs no judgment of this session's beyond the three marks.

---

entry: 62
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25741-ddf8-715c-a642-ad1ae48ae104
authority: none needed
base: d01ba68fb
summary: Today the simple ask, its check and its fingerprint all hold the tasks; the planner is never started for simple work. Seven code surfaces, four texts and about nine tests pin it; guards for parts and raised ratings exist, a guard on tasks written after the yes does not.
concerns: simple-work-approved-by-its-item
answers: 1
outcome: answered

## Answer
Observed (read at d01ba68fb, line numbers approximate to a few lines):

1. Ask on the item alone. Today `planSpec` (action.mjs:68) and `simpleShown` (plan.mjs:881) compose the ask from the item, its parts, the tasks (`taskLines`, plan.mjs:889), the ratings and `SIMPLE_YES` (plan.mjs:812). `putToOwner0` (action.mjs:1029-1035) calls it with the parsed plan. Change: drop the Tasks block from `simpleShown`/`taskLines`; keep item, why-least, requirement ops, Parts affected, ratings, actions needing a yes. Change `SIMPLE_YES` to say the tasks are written after the yes and the owner is asked again only if they go outside the parts shown or raise the rating. The fingerprint of the ask is `wholeOf(plan text)` (action.mjs:356) stored under `wholeKey` (:358) at :1061, compared at :583 (`whole = path !== 'simple' || wholeOf(text) === wholeOf(written plan)`) and :1431, and recorded as `yesFor`/`yesWhole` at :890 and :1452. Change: on the simple path fingerprint only the part of the plan that is shown (Meaning-side lines: ratings, Parts affected, items) instead of the whole text, so tasks added later do not differ. The comment at :575-585 ("the tasks are part of what the owner approved") becomes untrue and is rewritten.
2. Check and open. `checkPlanWritten` (action.mjs:1291-1314) calls `checkPlan` (plan.mjs:690), which fails with "the plan has no task" (~:774) and requires Realizes/Proof/Where per task; `partly` (:1027, `path !== 'simple'`) is the only mode that tolerates unwritten tasks, and it is not used for simple. Change: for simple work at the ask stage, run `checkPlan` with the tasks part treated as not due (as `partly` does, filtered at :1296), keeping the ratings-firm and Parts-affected checks (plan.mjs:923-927). `openRun` (:1416) and the carry-on at :1462 already print "write the tasks (the step write-tasks), then route plan written": so the yes already opens the branch and lets the caller write tasks afterwards. The simple route target is already `execute` with no plan review (:864). Missing: the second `plan written` must be accepted with the tasks new, with no new owner stop; today it is refused as "needs-owner" when the whole-plan fingerprint differs (tested at action-corrections.test.mjs:469). That refusal is what a whole-fingerprint change fixes. The planner for simple work: `lookFollows(started.firstLook)?.path !== 'simple'` (action.mjs:1187) and `hand.mjs:994-995` (`simple-work` refusal) mean simple work never gets a planner; the main session writes the tasks (the card's step `write-simple-tasks`). The just-merged one-place change did not alter that: hand-packets.test.mjs:641 pins "simple work: no planner". The wanted item says the tasks are written by "the change's planner", but no planner exists for simple work; the decision is open (see What this changes).
3. Tasks outside Parts affected. Guard exists: `checkPlanRefs` plan.mjs:923-927 pushes "task N: step n.m names <file>, which lies outside every part listed in Parts affected" using `inParts` (plan.mjs:559), for rated plans. It runs at plan check time and blocks `plan written`. Today it only stops the agent; it does not ask the owner. Also deliver.mjs:177-179 flags `unplanned file` for changed files no task names (a different test: files vs tasks, not vs parts). Change: on the simple path, a task step outside the parts must refuse with an owner-action stop that asks the owner (new Parts affected = new ask), reusing the `needs-owner` refusal that already exists for changed simple plans. Today's message tells the agent to fix the list, not to ask.
4. Raised rating / design choice. Exists for a raised rating: `level.mjs` (:95-125) lets an agent raise only; on the open stage it prints "This takes the work off the simple path: the plan review is next, by a fresh reviewer, before more is built. Tell the owner now; they accept at the end."; `reviewedPlan`/`simpleOnBranch` (action.mjs:114-117) stop treating the `plan written` commit as reviewed once off simple; `plan.mjs` `follows` (:607) decides the path from ratings; checkPlan's `raised` option (:690) drops simple-only checks. Tests: action-corrections.test.mjs:436 and action-intent.test.mjs:738. Missing: nothing in the tasks-writing step detects "a design choice" — it is a judgment the card must state; there is no command that records it except `govkit level` raising openness. Change: card text at `write-simple-tasks` says "a choice between ways found while writing the tasks raises openness (govkit level … openness middle)"; no code beyond that is needed, since the raise already moves the work to plan review.
5. Delivery check and report. `deliver.mjs` (header, :172-185) reads the result against `reviewedPlan(...).commit`, runs each task's Proof, compares changed files with those the tasks name; on simple the base is the `plan written` commit, which will now be the one written after the yes with the tasks in it, so it reads tasks as today. The item itself is read by the delivery-review card (delivery-review.md:16, 73) and `itemsHoldText` (inputs.mjs:28). `complete.mjs:112-160` writes the simple report from the evidence entries and names task numbers (complete-merge.test.mjs:333, 347). No change needed for 5 beyond confirming that the base commit is the post-yes one.

Inferred: the minimal change is in `simpleShown`, `checkPlanWritten`'s mode for simple, the fingerprint (`wholeOf` for simple), the planning card and plan template texts, and the docs. Confidence: medium-high for lines; medium that no other place re-checks the tasks against the ask (`approvedMeaning`, :575-585, and `correctable` are the ones to test).

## Repository surfaces
- `govkit/bin/lib/plan.mjs`: `simpleShown` (:881), `taskLines` (:889), `SIMPLE_YES` (:812), `checkPlan` (:690, tasks required ~:774, simple Where check), `checkPlanRefs` (:913-927, parts guard), `inParts` (:559), `follows` (:607). exists, must change (shown text, check mode).
- `govkit/bin/lib/action.mjs`: `planSpec` (:68), `simpleOnBranch`/`reviewedPlan` (:114-117), `wholeOf`/`wholeKey` (:356-358), `approvedMeaning` and `whole` (:575-585), route to execute with no plan review (:864), `yesFor`/`yesWhole` (:890, :1452), `putToOwner0` (:1029-1035), fingerprint store (:1061), `carryOn`/planner start (:1187), `checkPlanWritten` (:1291), `openRun` (:1416), next-step line (:1462). exists, must change (fingerprint, check mode, texts).
- `govkit/bin/lib/level.mjs`: raise handling and the off-simple message (:95-125). exists, no change.
- `govkit/bin/lib/deliver.mjs`: base commit, proofs, unplanned files (:172-185). exists, no change expected.
- `govkit/bin/lib/complete.mjs` (:112-160): simple report and merge on the yes. exists, no change expected.
- `govkit/bin/lib/hand.mjs` (:994-995 refusal `simple-work`; :930-1054 planner start). exists; changes only if the owner chooses a planner for simple work.
- `govkit/bin/lib/inputs.mjs` (:28, :346-355): item text and plan parts given to actions. exists, no change.
- `govkit/cards/planning.md`: step `write-simple-tasks` (placed before the ask; also step 14 in the numbered view), purpose text on simple work. exists, must change.
- `govkit/records/plan.md`: `When:` lines (simple: ratings, Parts affected, tasks) and the Tasks note. exists, must change so tasks are due after the yes.
- `govkit/rules/ratings.md` "Who reviews": "The owner sees its tasks in the one ask". exists, must change.
- `capabilities/owner-approvals.md` (:24-26 "Simple work to approve" lists the tasks), `capabilities/proportion.md` (:78-80, :98-100, :107-110, :119), `capabilities/review.md` (:14, :16-17 "Tasks on the simple path"). exist; owner-approvals and proportion R3 text say "holds what is wanted and the tasks" and need the owner's edit through the item.
- `govkit/docs/action-command.md` (:243, :342, :421, :444, :467), `govkit/docs/hand-over.md` (:682-686, :748), `govkit/docs/completion.md` (:103), `README.md` (:44-56), `govkit/design.md` (:62-66). exist; text of the ask and "no planner" to update.
- `govkit/needs.md`, `govkit/trace.md`: mention `write-simple-tasks`. exist, update.
- Item `records:items/simple-work-approved-by-its-item.md`: states the wanted change (depends on the one-place item, merged). exists.
- Tests that pin today's behaviour (change with it): `tests/govkit/plan.test.mjs:949` (simpleShown includes Tasks and the "no further ask" end), :856 (simple Where check), :811-821 ratings; `tests/govkit/check-route.test.mjs:351` (ask shows "### Tasks"), :362, :368-381 (check refuses a bad task Where); `tests/govkit/open.test.mjs:577-596` (check requires tasks, `(whole)` fingerprint, changed task refused `changed-since-check`); `tests/govkit/action-corrections.test.mjs:400, 414, 436, 469` (simple path through the routes; changed tasks need the owner); `tests/govkit/action-intent.test.mjs:738-744, 803, 870, 878`; `tests/govkit/complete-merge.test.mjs:294-397` (simple merge and report); `tests/govkit/deliver.test.mjs:367-412`; `tests/govkit/hold.test.mjs:15, 71`; `tests/govkit/hand-packets.test.mjs:641` (no planner for simple); `tests/govkit/render.test.mjs:57, 58, 74, 87` (card step list incl. `write-simple-tasks`). exist.
- Earlier reports: 20 (plan level read in ~30 places; order approve, tasks, review fixed by about 14 guards), 3, 4, 6, 7, 8 (asks and approvals) in `records:research.md`. Cited, not re-derived; I did not re-read 26, 48, 50, 52 in this pass.

## External sources
none needed: the repository answers the question.

## What this changes
- The ask can shrink to the item alone with a small change in `simpleShown`, but the real work is the fingerprint: today's whole-plan fingerprint is what makes tasks part of the approval. Changing it to the shown part is the key edit, and `wholeOf` is shared with work beyond simple, so it must be conditioned on the simple path.
- No planner is started for simple work today (action.mjs:1187, hand.mjs:994). Decision for the owner/plan: keep the main session writing the tasks after the yes (the cheapest; the item's wording "the change's planner" then means this session), or start a planner (needs the refusal at hand.mjs:994 and the test at hand-packets:641 reversed). Recommendation from the evidence: keep the main session.
- Parts guard (3) exists but only tells the agent to fix; to "stop and ask the owner" it needs the needs-owner refusal on the simple path.
- A design choice found while writing tasks has no detector; it is a card instruction that ends in the existing `govkit level` raise (4).
- Delivery check and report (5) need no code change.
- Three capability requirements and the rule text name the tasks in the ask and need owner-approved edits; about nine test files change.

## Not checked
- Exact bodies of `simpleShown` (plan.mjs:881-911) and `approvedMeaning`/`correctable`: only their callers and tests were read, so whether the fingerprint change alone lets `plan written` pass the second time is inferred, not run.
- Whether `plan.mjs` `parsePlan` tolerates an absent Tasks part for a simple plan in every consumer (inputs, deliver, complete). Not run.
- Reports 26, 48, 50, 52 not re-read; no test was executed.

## Supersedes
none

---

entry: 63
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: d01ba68fb
summary: Simple work is kept out of the planner at three places (the carry-on in action.mjs:1186, startsPlanner at :827, and the hand.mjs:994 refusal); the order "approve, tasks, review" is held by the reviewed-plan guards and the not-open guards, which need a branch; of 18 finished plans only 3 carry the new ratings (2 simple, 1 beyond) and 15 went through a plan review, 13 of those with a findings round and 7 of them with a second approval; the evidence for points 1-5 below is partly read and partly only counted, as stated under Not checked.
concerns: simple-work-approved-by-its-item
answers: 2
outcome: stopped at the budget

## Answer

Question 1's draft report (`research.report.md`, answers: 1) is cited, not redone. Read closely: the lines named below. Only skimmed or counted: the test lists, the docs, and points 3 to 5 in part (full function bodies of `approvedMeaning`, `correctable`, `checkPlan` `partly` mode were not re-read here; research entry 20 on the records branch read them at fd81684ec and is cited for the order guards).

### Point 1: simple work started by the yes to its item alone

Observed
- The carry-on: `govkit/bin/lib/action.mjs:1180` `carryOn` is true for `intent approved and planning`; `carryStart` (:1181) keeps the start record in the same session. The branch, folder and planner are made only `if (carryOn && stage === 'intent' && lookFollows(started.firstLook)?.path !== 'simple')` (:1187). So for simple work nothing is made at the yes: no branch, no folder, no planner; the main session carries on, drafts the plan, checks it (`plan written --check`) and `open` makes the branch at the second yes.
- The planner start for beyond-simple work is `startPlanner` (called :1195, defined in `hand.mjs` near :960-1054); its guard `hand.mjs:994-995` refuses simple work with `no('simple-work', "...simple work, which this session plans itself, with no planner...")`. Also `startsPlanner` (`action.mjs:827`) is true only for beyond-simple work, and `plannerLine` (:619, per earlier reading) is empty for simple work.
- What assumes "simple work has no place until `open`": `target.mjs` `hasBranch` (:32) and `stageOf` (stage `open` iff the branch exists; before that `intent` or `meaning`); `checkAction` refuses every action but planning with `not-open` (`action.mjs:198,200`); `level.mjs:152` (`govkit level` needs an open change) and `:185` (a hold needs an open change); `finding.mjs:63` and `record-cmd.mjs:217` (the plan ledger exists once open); `deliver.mjs:289` (the delivery check needs stage open). Message texts at those lines tell the agent to "start planning again".
- `open` (`action.mjs:1420-1435`) needs `--approved` words (:1420), a stored check of group `plan written` (:1428) and the fingerprints equal (:1435, `changed-since-check`). `yesFor` and `yesWhole`/`wholeKey` (stored by `open` in the start record, compared at :583-ish and `putToOwner`; see report 1) are what carries the owner's words from `open` to the first `plan written`.
- Completion reads the yes of simple work from the approval entry in the plan ledger: `complete.mjs:257` (`no-yes`: "the ledger holds no approval entry with the owner's words"), `simpleEntry` (~:290) writes the entry using it; `complete.mjs:249` skips the `follow-ups-offered` refusal for simple work; `:244` needs the last route `delivery-review: passed`.

Inferred (not run)
- A planner for simple work at the item's yes would have to: be started at :1187 (drop the `!== 'simple'` condition, or branch on it), get its branch and folder then (`makePlace`), and be told in `plannerBrief` that the yes already covers the shown parts. Then it would write the tasks (`write-simple-tasks`), run `plan written` and go to `execute`. It needs no `open --approved` call if `open` is replaced by the `makePlace` already done at the yes; but the plan ledger's approval entry (which completion's `no-yes` and `simpleEntry` read) is written today by `plan written` with the words from `open`. The planner would need the words of the intent yes recorded in that entry: the intent approval is in the governance ledger, a different file, so `complete.mjs:257` would read the wrong ledger unless changed or the entry is written at the first `plan written` from `started.approved`.
- Fingerprints: the intent check (`CHECKED_ROUTES`, :38) fingerprints what the intent ask showed; if the ask no longer shows tasks (report 1, the item), `wholeKey` at plan-written must be the parts and ratings, not the tasks, or `changed-since-check` fires when the planner writes tasks. Report 1 lists the surfaces (`wholeOf` :356, compare at :583 and :1431).

### Point 2: the smallest work, in the main session

Observed
- Chain today for simple work with one task `Where: here`... The plan rule at plan.mjs ~:800 refuses `Where: here` for simple work ("write 'Where: a worker'"), so today there is no such path: simple tasks must name a worker. The commands from the yes to the merge: `start planning` -> `draft` (item, plan, plan ledger approval) -> `route planning "intent approved and planning" --check` -> owner's yes -> `route ... "intent approved and planning"` (commits the item and the intent approval) -> `draft plan` -> `route planning "plan written" --check` -> `open --approved` (branch, folder) -> write the tasks -> `route planning "plan written"` (commits plan + approval entry) -> `start execute` -> `hand --unit tasks` (worker) -> `route execute` -> `start delivery-review` -> `deliver-check` -> evidence entries -> delivery-review entry -> `route delivery-review passed` -> `start completion` -> `route completion accepted` (merge, report). That is about 14 commands and, on the branch, about 6 commits (item, plan, tasks, evidence, delivery review, completion); counted from reading, not from a run.
- Fresh reviewer forced by "this session" evidence: `deliver.mjs:252-267` `needsFresh` reads the newest evidence of each task and, if it starts with `this session`, adds "the planning session carried out the task(s) itself" to the reasons for a fresh review; rule text at `govkit/rules/ratings.md` (the planning session reviews in its own context unless risk is high, it did the tasks itself, the check has a flag, or the change is large). Enforced at `action.mjs:680` (`needs-independent`) with `reviewBase` (`deliver.mjs:24`).
- Where the path is worked out: `plan.mjs:607` `follows()`. Branching on simple: `grep -c simple` gives action.mjs 50, plan.mjs 32, level.mjs 19, complete.mjs 16, hand.mjs 2, deliver.mjs 1, framework.mjs 1: 7 files, 121 lines (a count of the word, which includes comments and messages, not only branches). A third path or a flag is judged against those lines; `follows()` is the one decision point, the rest read its result.
- Direct work remnants: `capabilities/*.md` cite `plan direct-20261205` 29 times and `direct-20261206` twice (source lines, history); no `plans/direct-*` exists on main, so those were never recorded as plans (direct work had no record, per `govkit/docs/ratings-policy.md`, "Direct work becomes the simple path, inside the kit": the mistakes came from its briefs). The label `direct work` stays on follow-ups (`govkit/rules/follow-ups.md:42,45`, `govkit/records/follow-ups.md:40`, `govkit/records/capability.md:42`); `govkit/design.md` defines "small, bounded, low-risk edit ... may be done in the planner's own context".
- A merge with no change branch: not found. `complete.mjs` merges `change/<name>` (`:244` reads the branch's last route); `accepted` needs a branch and a passed delivery review.

Inferred
- The least records for the smallest work, all committed: the item (the owner's words and what was wanted, on the records branch), one line of ratings, the diff itself, the check result, and the report. This could ride on the simple path's records by letting `Where: here` be allowed when the plan has one or two tasks and a flag; the cost is a fourth place where `follows()`'s result is branched on. A lighter record would need a way to merge without a branch (`complete.mjs` has none), so riding on the simple path with a branch is the smaller change.

### Point 3: a plan reviewed before the owner approves it

Observed (research entry 20, part 2, re-found at this commit by grep of the refusal codes)
- Guards fixing the order, now: `checkAction` `not-open` (`action.mjs:198,200`); `plan written` before the branch refuses `not-open` unless `--check` (:810); `open` needs the check and fingerprints (:1420-1435); `checkReviewedPlan` (:166-187, `plan-moved`) called at start (:397), at route (:833), from `deliver.mjs:291` and `hand.mjs:365`; `reviewBase` = `reviewedPlan(...).commit` (`deliver.mjs:24`, used at `action.mjs:345,441,666,772`); `needs-independent` (:680,684); `use-corrected` (:851), `meaning-changed` (:856), `unchanged-refused` (:869-882), `needs-owner` (:894), the round stop at :901; `not-next` (:394; `complete.mjs:244`); `recheckDue` (:147, :173, :236); `no-check`/`changed-since-check` (:1068-1071). That is 15 sites by this count (entry 20 counted about 14 at fd81684ec).
- The reviewer reads a commit on the change's branch: `reviewedPlan` is the newest `plan-review: passed` commit; the review starts from the route `plan written`, which commits the plan and the approval entry on the branch. For a Meaning revised after a review: the second approval entry `approved: revised meaning`, optionally `re-check: in context`; the second `plan written`. In the records, 7 of 18 plans have such a second approval (counts below).
- Tests pinning the order: `open.test.mjs` (:58-:210 before the yes only the drafts hold the plan, :225 a no deletes the drafts), `check-route.test.mjs`, `action-corrections.test.mjs` (:66,101,185,278-331), `complete-clones-and-checks.test.mjs:98,119`, `action-intent.test.mjs:24,284,303` (titles only, from entry 20).

Inferred (not run)
- To review before the yes with nothing committed on the branch, the review has to run on the drafts folder: no branch, no ledger, no trailers, no `reviewedPlan`. The least that would have to be committed before the yes is the branch with the plan and tasks (`plan written`) and the review entry; that breaks "nothing exists before the yes" (`open.test.mjs:166,225`, `withdrawn` at `action.mjs:739-741`), unless a withdrawn change is allowed to delete its branch. After the review, the ask would show the review's findings: no function does that today; `planShown`/`askShown` (`plan.mjs:841`) compose from the plan only.

### Point 4: the design decisions in the ask

Observed
- The Meaning ask is composed by `plan.mjs` `planShown` (:841) for the plan and `simpleShown` (:881) for simple work, via `planSpec` (`action.mjs:68`) and `putToOwner`. The plan's Decisions section is parsed by `parseDecisions` (`plan.mjs:506`: title, Choice, Why, Rejected) and checked (:709-710); `MEANING_LABELS` (:10) includes Decisions; `REALIZABLE` (:12) lists it. Whether `planShown` prints Decisions whole was not confirmed in this pass; the earlier summary says only that the meaning labels are shown through `MEANING_LABELS`.
- No field carries "needs the owner" nor options and a recommendation: Choice/Why/Rejected is all.

Inferred
- Putting each owner decision at the head of the ask needs a new field on a decision (for example `Owner: yes`, with `Options:` and `Recommended:`), `parseDecisions` and `checkPlan` to read it, and `planShown` to print those first. About one function in `plan.mjs`, one template line in `govkit/records/plan.md` and its test.

### Point 5: texts that state today's shape (found by grep; each line should be re-read before editing)

- Simple work has one ask that holds the tasks: `govkit/cards/planning.md:11`, `:165`; `govkit/cards/delivery-review.md:36`; `govkit/cards/completion.md:44`; `govkit/rules/ratings.md:75`; `govkit/docs/ratings-policy.md:62,189,292`; `capabilities/completion.md:6,18`; `capabilities/review.md:18`; `capabilities/authority.md:98`; `capabilities/proportion.md:80`.
- The main session plans simple work and no planner is started: `govkit/cards/planning.md:11` ("Simple work stays with the main session"); `govkit/docs/ratings-policy.md:99`; `capabilities/sessions.md:202,210`; `hand.mjs:995` message; `AGENTS.md` (project, "Simple work ... is asked once, then it is built by a worker").
- The owner approves the plan before its review: `govkit/cards/planning.md:101-114,138` (approve-meaning, "Stop: always"), `govkit/docs/action-command.md:140-190,290-302` (from entry 20), `capabilities/owner-approvals.md` R4/R8 (entry 20). Not re-grepped line by line here.
- A fresh reviewer is due when the planning session carried out the tasks itself: `govkit/rules/ratings.md` (delivery review paragraph), `govkit/cards/delivery-review.md` (ref), `deliver.mjs:252-267`, `deliver.test.mjs:134-172`.
- Not searched this pass: `README.md`, `govkit/design.md`, `govkit/preamble/`, `govkit/standards/` for these four (entry 20 found `design.md:51-54,109` and `README.md:22-37` on the review and the stops).

### The project's records (counted from `main:plans/*/ledger.md` and `bin/govkit measure`)

- 18 finished plans. Only 3 hold the new ratings: card-faults (low/low/middle, simple), intake-setting (low/low/low, simple), move-helper-fixes (high/middle/low, beyond). The other 15 carry the old `Review:` line or none. So the old record cannot say "simple or beyond" for 15; as a proxy, plans with no plan review are card-faults, intake-setting and one-readable-timer (which has no plan-review entry either, but a revised meaning after a delivery review).
- Simple (2 by ratings): card-faults $5.07 total (main planning session $4.00 of it, 79%; task worker $0.63; delivery review $0.44); intake-setting $23.48 total, all but ~$0.00 main planning ($23.47), 3h34m and 16 owner messages (far above card-faults' 24m and 3).
- Beyond: 15 plans went through plan review (every plan except card-faults, intake-setting, one-readable-timer). In 13 the first plan review returned findings; in 7 the owner approved the meaning a second time (revised meaning): levels, move-helper-fixes, observed-proofs, one-place-and-owner, profiles, projects-stay-current, risky-effects-and-hold, session-orchestration and stale-item-in-lists show a `revised meaning` approval (9 by the ledger sequences; one-readable-timer's second approval came after a delivery review, not a plan review; move-from-old-kit has 3). Counted as: plans whose ledger has an approval after a plan review with findings = 10 of the 15 (levels, move-from-old-kit, move-helper-fixes, observed-proofs, one-place-and-owner, owner-facing-approvals, profiles, projects-stay-current, risky-effects-and-hold, session-orchestration; stale-item-in-lists had a pass first). Findings touching the Meaning, in plan-review entries: levels 8, move-from-old-kit 4, move-helper-fixes 1, observed-proofs 1, one-place-and-owner 6, profiles 11, projects-stay-current 3, risky-effects-and-hold 4, session-orchestration 14; none for correction-rounds-stop, install-and-upgrade, model-selection, owner-facing-approvals (tasks only).
- Cost of the plan review (the `plan-review/reviews` sessions): correction-rounds-stop $2.14, install-and-upgrade $1.83, levels $9.00, model-selection $1.73, move-from-old-kit $4.07, move-helper-fixes $0.82, observed-proofs $8.85, one-place-and-owner $3.96, owner-facing-approvals $13.58, profiles $5.38, projects-stay-current $2.45, risky-effects-and-hold $2.00, session-orchestration $6.92, intent-ask-from-items none separate. Range $0.82-$13.58; the whole sum is about $62, against planning sessions that run from $2.79 to $131.84.
- "Openness low" is not in 15 of the plans, so how many beyond-simple plans were openness low (point (e)) is not recoverable from the records; move-helper-fixes (the only one rated beyond with the new ratings) is openness middle.

## Repository surfaces
- `govkit/bin/lib/action.mjs` (:38, 68, 147, 166-187, 198-200, 394-397, 619, 680-684, 810, 827, 833-901, 1068-1071, 1180-1195, 1420-1435): the route, guards, carry-on, `open`; exists.
- `govkit/bin/lib/hand.mjs` (:365, 960-1054, 994-995): planner start and its simple-work refusal; exists.
- `govkit/bin/lib/plan.mjs` (:10-12, 506, 607, 655, 709, 841, 881, 950): ratings path, Decisions parse, shown texts; exists.
- `govkit/bin/lib/complete.mjs` (:244-290): no-yes, simpleEntry, follow-ups skipped for simple; exists.
- `govkit/bin/lib/deliver.mjs` (:24, 252-267, 289-291): fresh-review decision, review base; exists.
- `govkit/bin/lib/target.mjs` (:32), `level.mjs` (:152, 185), `finding.mjs:63`, `record-cmd.mjs:217`: not-open guards; exist.
- `govkit/cards/planning.md`, `delivery-review.md`, `completion.md`, `govkit/rules/ratings.md`, `govkit/docs/ratings-policy.md`, `capabilities/{completion,review,authority,proportion,sessions}.md`: texts in point 5; exist.
- `records:research.md` entry 20 (read at its summary and full text here), entries 48, 50, 52 (summaries only); exist.
- `main:plans/*/ledger.md` (18 plans) and `bin/govkit measure`; exist.
- A plan or code for a main-session smallest-work path, a no-branch merge, a decision "needs the owner" field, a review shown in the ask: missing.

## External sources
none needed; the packet limits this to the repository.

## What this changes
- Reuse: the carry-on, the planner start, `makePlace` and the planner brief exist and are reused for simple work by removing the `!== 'simple'` condition (action.mjs:1187) and the refusal at hand.mjs:994-995; new code is needed for where the intent yes is recorded for completion's `no-yes` and for the parts-only fingerprint.
- Smallest work: riding on the simple path needs `Where: here` allowed for it and a check that the "this session" rule (deliver.mjs:265) is not forced; a no-branch merge does not exist and would be new code, so the smaller change is the branch kept.
- Review before approval is the largest change: 15 guard sites assume a branch and an approval before the review. The records show 10 of 15 reviewed plans came back to the owner after findings, and the review cost $0.82-$13.58 per plan; the order change pays only if most of those second asks would disappear, which the records cannot show because they were all approved before the review.

## Not checked
- No test or command was run for this answer (measure, git and grep only).
- Not read closely: `approvedMeaning`, `correctable` and `checkPlan`'s `partly` mode bodies; `planShown`'s output for Decisions; `inputs.mjs`; the test files (titles from entry 20 only); `README.md`, `design.md`, `preamble/` and `standards/` for point 5.
- The numbers in the chain count of point 2 are from reading, not from a run.
- Records: old plans lack ratings, so simple vs beyond and openness are not recoverable for 15 of 18; the second-approval counts come from ledger entry order and may count approvals made for other reasons. One count above (7 versus 9 versus 10 plans with a second approval) is stated three ways because it was counted by three queries; the 10-of-15 figure (approval after a plan review with findings) is the one to use.

## Supersedes
none

---

entry: 64
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: d01ba68fb
summary: Six schemes read (ITIL 4, Ship/Show/Ask, Apache CTR/RTC, Rust RFCs with Kubernetes KEPs and PEP 1, Chromium review rules, Linux kernel trivial patches). The lowest tier is set by a named list of change types or a mechanical proof of harmlessness, not by a judgment of size. The guards are a list owned by someone else, an after-the-fact review of failures, and a bot that can prove the change benign. None found sets a line count. Nothing found settles the order of owner ask and design review.
concerns: simple-work-approved-by-its-item
answers: 3
outcome: answered

## Answer

**What the repository already settles (observed).** `govkit/docs/ratings-policy.md` sets simple work as risk low, openness low, reach low or middle, or the owner's word for a named scope. It already rejects size in lines as a measure of risk and counts reach in parts listed in the plan. It says an agent may only raise a rating after the yes, and that a fresh session reviews the delivery when risk is high, when the planning session did the tasks, when the mechanical check has a flag, or when the change is too large. It says plan review for simple work is none and the planner checks the result itself. It records the planner's own low-effort check as "the weakest place". It holds nothing on the case with no second pair of eyes at all, and nothing on the order of the owner's ask and a plan review. It cites an earlier outside look (entry 18) that read ITIL 4, Ship/Show/Ask and DORA; I did not re-read entry 18, only the policy's account of it.

**Schemes, each with tiers, the lowest-tier test, who approves and checks, and guards (observed from the primary text unless marked).**

1. *ITIL 4 change enablement* (AXELOS practice guide, 22 Nov 2019).
   - Tiers: standard, normal (assessed and authorised by a change authority whose level follows risk), emergency (expedited, same testing "as far as possible").
   - Lowest-tier test: "a low-risk, pre-authorized change that is well understood and fully documented, and which can be implemented without needing additional authorization". Examples: service-request fulfilment, routine software updates, maintenance.
   - Who approves: the procedure is authorised once, with a full risk assessment, and that assessment "does not need to be repeated for every change", only when the procedure changes. Individual changes are not authorised.
   - Who checks the lowest tier: nobody per change. Review "is not performed for individual changes unless they are unsuccessful"; changes close automatically after pre-agreed tests confirm success.
   - Guards: (a) a catalogue of pre-approved procedures, each risk-assessed and owned; (b) review triggered by failure; (c) a periodic review of failed changes for improvements to models and standard procedures, which can also standardise new change types; (d) the tests that close the change. A change with no matching procedure falls to normal.
   - Order: approval of the procedure comes before any change; independent review of the single change is after, and only on failure.

2. *Ship / Show / Ask* (Rouan Wilsenach, martinfowler.com, 8 Sep 2021).
   - Tiers: Ship (merge to mainline, no review), Show (open a pull request, merge at once, reviewers comment afterwards), Ask (open a pull request and wait).
   - Lowest-tier test: the author's choice, by examples: "added a feature using an established pattern", "fixed an unremarkable bug", "updated documentation", "improved my code based on your feedback". It is said to depend on trust and shared standards, and on whether the pattern is new.
   - Approver: none required; "Code review, or 'Approval', should not be a requirement for a Pull Request to be merged"; authors merge their own.
   - Guards: automated checks (tests, coverage, preview environments, feature toggles) before merging; short-lived branches; the author wording of Show keeps a feedback channel open. The article names the failure of the lowest tier: in a mostly-ship team "problematic changes are only noticed weeks after they're made", when details have gone fuzzy. It offers Show as the remedy. No mechanical limit, no promotion.
   - Order: Show is merge then review; Ask is review then merge.

3. *Apache Software Foundation* (glossary, current page, fetched 2026-12-08; the project bylaws were not read).
   - Two policies: Commit-Then-Review (changes "at will, with the possibility of a change being retroactively vetoed", an application of lazy consensus) and Review-Then-Commit (all changes need consensus approval before commit).
   - The glossary says CTR suits "rapid-prototyping environments" but "may let more bugs through in daily practice" than RTC because review is not mandatory.
   - Guard for CTR: the retroactive veto, and the fact that only committers (people with commit access) may use it. No tier test inside the glossary; the choice is made per project.

4. *Chromium* (`docs/code_reviews.md` and `docs/code_review_owners.md`, main branch, fetched 2026-12-08).
   - The top rule: "All change lists (CLs) must be reviewed", and an owner of each touched directory must approve (the OWNERS files).
   - The only reviewless tier is a bot: "Rubber Stamper" votes on CLs that meet "strict criteria": translation files, clean reverts, clean cherry-picks, directories with no code. The page gives the principle: "if we can programmatically prove that the CL is benign, then we should allow a bot to rubber-stamp it". The list of file types is Google-internal.
   - Guard: the bot "never provides OWNERS approval, by design", because if it did, "anyone who can create a revert or cherry-pick" could land it with no other person involved, "e.g. the silent revert of security patches". The change must be finalised before the bot is added, because its vote does not carry to a new patchset. Documentation updates still need review.

5. *Rust RFCs* (`rust-lang/rfcs` README, master, fetched 2026-12-08), with *Kubernetes KEPs* (`kubernetes/enhancements` `keps/README.md`, fetched 2026-12-08) and *PEP 1* (Python, status Active, fetched 2026-12-08). These decide whether a written design is needed, not whether the change is reviewed.
   - Rust: a process is needed for "substantial" changes, which "is evolving based on community norms and varies depending on what part of the ecosystem you are proposing to change". Exempt: changes that "change shape" but not meaning (rephrasing, refactoring), additions that "strictly improve objective, numerical quality criteria", additions "only likely to be noticed by other developers-of-rust, invisible to users-of-rust", and minor `std` additions (which go through a lighter proposal). Each sub-team decides what counts as minor. Guard: a pull request that implements a feature without an RFC "may be closed with a polite request to submit an RFC first". That is a check after the fact, with a tier-up.
   - Kubernetes: a KEP is required for "anything that may be controversial", "most new features (except the very smallest)", "major changes to existing features", and changes "wide ranging or impact most of the project". Each sub-group decides beyond that; the stated aim is that KEPs are "the default position".
   - PEP 1: "Most enhancements and bug fixes don't need a PEP and can be submitted directly to the Python issue tracker." One must first test whether the idea is PEP-able, by posting it publicly.

6. *Linux kernel* (`docs/kernel.org` process/submitting-patches, version 5.10 page fetched; the current page was fetched too but the section was not located in it). A closed list of eight "trivial patch" kinds, sent to a maintainer who collects them: spelling fixes in documentation, spelling fixes that could break `grep`, warning fixes, compilation fixes "only if they are actually correct", runtime fixes "only if they actually fix things", removing deprecated uses, contact details and documentation fixes, non-portable code made portable, and "any fix by the author/maintainer of the file". Trivial patches still go to a maintainer; nobody merges their own. So the list is the test, and a person who is not the author is the check.

**The test for the lowest tier, across the schemes (inferred from the above).** Five of six use a closed list of named change kinds or a mechanical proof that the change is harmless; none uses size. Where a person decides (Ship/Show/Ask), the guard is trust plus automated checks plus review after the fact. In ITIL the list is itself risk-assessed and owned by someone other than the person making the change. Chromium's reviewless tier is applied by a bot that can see the diff, not by the author. The author's own judgment alone, with no list, no check and no later review, is found only in Ship/Show/Ask, where the article itself warns it lets problems sit for weeks.

**Guards against under-rating, by kind (observed).**
- A list of pre-approved types, owned and risk-assessed separately: ITIL, Linux (closed list), Chromium (bot criteria), Rust (named exemptions).
- A mechanical proof of harmlessness, run by something other than the author: Chromium's bot; ITIL's pre-agreed tests that close the change.
- A check after the fact: ITIL's review of failed changes; ASF's retroactive veto; Rust closing a pull request with "submit an RFC first"; Ship/Show/Ask's Show, which lets reviewers comment after merge.
- Mechanical limits on files or lines: none found in any of the six. Chromium's limit is on type (no code in the directory) and Linux's is on kind. Rust and Kubernetes say the opposite of a limit: the line is left to each sub-team.
- Automatic promotion to a higher tier: found only in the form of a refusal when work is noticed to be in the wrong tier (Rust closing a pull request; ITIL falling to normal when no standard procedure matches). No scheme found promotes by count of files or lines.
- Separation of powers: Chromium's bot cannot also give owner approval, to stop one actor from both proposing and approving.

**The order of asking a decision-maker and reviewing a design (partly observed, partly inferred).**
- Where choices are open, the sources put discussion before or alongside the design: PEP 1 has the author post the idea publicly to test whether it is worth a PEP before writing one, "to save the potential author time"; Rust and Kubernetes put the design review before implementation; Ship/Show/Ask says that when people "decide on an approach without discussing it" reviewers are "influenced by the selected solution and find it harder to suggest alternative approaches", so "talk to your team before you start". The reasons given are saved rework and the anchoring of reviewers on a chosen solution. The kernel guide (`5.Posting`, from the search snippet only, not read in full) says that for complex work "there is a lot to be gained by getting feedback ... before the work is complete" while for simple patches it is not a problem to wait.
- Where no choice is open, the nearest practice is commit-then-review and Show: act, then let review follow, because review adds delay and little to a change that is routine. This is the reason ASF and Wilsenach give, not a statement about asking a decision-maker.
- I found no source that states, for a decision-maker (as distinct from reviewers), "ask after the review when there is no open choice". It is an inference, not established practice, that a plan with no open choice may be reviewed first so that the decision-maker sees a plan that has already been checked. The nearest support is ITIL, where authorisation of the procedure comes first and review is by exception, which points the other way (decide first, review later only when something fails). So the sources, read honestly, do not settle the order for the third decision.

**Confidence and limits.** High for what each text says. Medium for the generalisation: six schemes, all about human teams and software or IT, none about an agent working for one owner. No scheme found gives evidence on how often each guard catches under-rating; the sources describe the rule, not its record. ITIL was read from an AXELOS practice guide copy hosted by a third party (see Not checked).

## Repository surfaces

- `govkit/docs/ratings-policy.md`: sets the three ratings, the simple-path test, the delivery-check triggers, the "weakest place" and the rejection of lines as a measure; relates to the question as the existing settlement; exists.
- `capabilities/proportion.md`, `capabilities/review.md`, `capabilities/owner-approvals.md`: named by the policy as the requirements that hold the ratings and the reviews; not read in full (see Not checked); exist.
- `.govkit/drafts/plan-simple-work-approved-by-its-item/research.question.md`: the question draft this report answers; exists.
- A research record with entries 18 and 20, cited by the policy: not found as a file in this worktree by `grep -rl "Ship / Show"` (matches were the policy, the question draft and this packet only); the entries the policy cites are not read here; missing in this worktree (it may be on another branch).
- Searched: `govkit/`, `capabilities/`, `.govkit/` for "Ship / Show"; outside `legacy/`.

## External sources

- ITIL 4, *Change Enablement* practice guide, AXELOS, 22 Nov 2019, copy at https://www.mafranci.com/itil4/cds/new/1%2020191122_Practice_Change%20enablement.pdf (fetched 2026-12-08; third-party copy marked "View Only - Not for Redistribution"). Definition of standard change; procedure authorised once with a full risk assessment; change review not performed for individual changes unless unsuccessful; closure by pre-agreed tests; change optimisation reviews failed changes.
- Rouan Wilsenach, "Ship / Show / Ask", martinfowler.com, 8 Sep 2021, https://martinfowler.com/articles/ship-show-ask.html (fetched 2026-12-08). The three tiers, examples, rules, and the "mostly ship" failure.
- Apache Software Foundation glossary, https://www.apache.org/foundation/glossary.html (fetched 2026-12-08, no version date): Commit-Then-Review, Review-Then-Commit, Lazy consensus.
- Chromium, `docs/code_reviews.md` and `docs/code_review_owners.md`, https://chromium.googlesource.com/chromium/src/+/main/docs/ (main branch, fetched 2026-12-08; the code-review-owners change launched 24 Mar 2021). Mandatory review, OWNERS, Rubber Stamper criteria and its limit.
- Rust RFCs README, https://github.com/rust-lang/rfcs (master, fetched 2026-12-08), "When you need to follow this process".
- Kubernetes enhancements `keps/README.md`, https://github.com/kubernetes/enhancements/blob/master/keps/README.md (master, fetched 2026-12-08), "Do I have to use the KEP process?".
- PEP 1, https://peps.python.org/pep-0001/ (status Active; created 13 Jun 2000; fetched 2026-12-08), "Start with an idea for Python".
- Linux kernel, "Submitting patches", https://docs.kernel.org/5.10/process/submitting-patches.html (version 5.10 page; fetched 2026-12-08), trivial patch list; and https://docs.kernel.org/6.14/process/5.Posting.html (search snippet only), "When to post".

Options found for the lowest tier (for the decision): (a) a closed list of change kinds, owned apart from the author (ITIL, Linux, Rust, Chromium); (b) a mechanical proof of harmlessness run by a bot (Chromium); (c) the author's choice by examples with checks and after-the-fact review (Ship/Show/Ask, ASF CTR).

## What this changes

- **The test that separates the smallest work from simple work.** The outside practice points to a closed, owner-held list of change kinds or a mechanical proof of harmlessness, not to the rater's judgment of size. It rules out size in lines as the line (matches the policy). A test of the form "a listed kind, or a diff a command can show is only of that kind" has support from four schemes; a test that is only the planner's own judgment has support only from Ship/Show/Ask and its own article names the failure.
- **Mechanical guards at the merge.** Supported: compare the diff with the plan's list of parts (already the policy's guard); a check that the diff matches the kind the item named (Chromium's bot criteria, Linux's list); a refusal and move up when it does not match (Rust closing a pull request); review of failures after the fact (ITIL). Not supported by anything found: a line or file count as the tier line. Also supported: the one who proposes must not be the one who approves (Chromium's bot cannot give owner approval).
- **Order of owner ask and plan review for a plan with no open choice.** Not settled by what was found; see the last paragraph of the answer. The sources do support asking before design review when choices are open (anchoring, rework).

## Not checked

- The ASF project bylaws (only the glossary was read); the Chromium page on "no TBR"; the kernel's current process pages in full; ITIL's own (non-third-party) source and ITIL 4's exact wording on how a standard-change list is kept; Kubernetes KEP-0000 (only the README); DORA's finding on external approval (already cited in the policy, not re-read).
- `capabilities/*.md` and the research record entries 18 and 20, because the question asks what is outside; the policy's account of them is what is cited above.
- Nothing was tested; no scheme's record of how often under-rating happens was sought.

## Supersedes

none

---

entry: 65
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: d01ba68fb
summary: The ask never prints Decisions; an unapproved plan is refused at plan written (needs-owner) but passes every review guard; "reviewed, not yet approved" is already derivable from the ledger; completion and the planner brief assume a plan approval and a plan-time start.
concerns: simple-work-approved-by-its-item
answers: 4
outcome: answered

## Answer
All line numbers are at `d01ba68fb`. "Observed" = read in the body; "inferred" = reasoned from it. The first and second reports are cited, not redone: the simple ask's composition and its fingerprint (report 1, `answers: 1`: `planSpec` action.mjs:68, `simpleShown` plan.mjs:881, `SIMPLE_YES` plan.mjs:812, `wholeOf` action.mjs:356, `wholeKey` :358, checked at :583, :1061, :1431, recorded at :890 and :1452), and the seven code surfaces / four texts / nine tests it counted.

### A. The ask on a plan
Observed:
- `planHow` (plan.mjs:820) is what every plan ask prints about the plan: `### How it will be built` = Executive summary, then What changes where, Simpler alternatives considered, Risks and assumptions (each only if present, via `planPartOf` plan.mjs:807), then the ratings block (`ratingsShown`, :815-819, with `follows(plan).afterYes`) or, with no ratings, `How it is reviewed: …`. **Decisions is not printed anywhere.** `planShown` (:841) = `planHow`, then `asksEnd` (:838: Actions that need your yes, If you say yes, Your choice). `askShown` (:873) = first-look line, the item blocks (`intentParts`, :850), `planHow`, `asksEnd`. Order in `askShown`: first look, items, planner line, How it will be built, actions, If you say yes, Your choice.
- `simpleShown` (:881) does not use `planHow`: per item Wanted/Why/What changes/Why this is the least/exact requirement text/Not included; `### Parts affected` (whole bullets, last bullet dropped); `### Tasks` (`taskLines`); ratings; `asksEnd`. It prints no Decisions either.
- `planSpec` (action.mjs:68) builds the item spec from the drafts of this intent (`intentSpec` :62) or from the items recorded on the records branch (`specItem` :60). `putToOwner0` (:1028) picks the text: a plan-ledger approval on the simple path -> `simpleShown(planSpec(...), plan)` (+ re-check line); a governance approval together with a plan approval and `wants` -> `askShown(intentSpec(...), plan)`; otherwise the `## Shown to the owner` block of each approval entry. `putToOwner` (:1040) appends the cheaper-planner offer. The text is written to `owner-text.md` by `askFile` (:1038).
- `parseDecisions` (plan.mjs:506) splits the Decisions section by `###` and reads three bullets per decision: `Choice`, `Why`, `Rejected` (`byLabel`). The check at plan.mjs:709 only refuses a decision with an empty Choice, Why or Rejected, and only when the section is due. There is no options field and no marker for "needs the owner" or "recommended".
- Which sections are due: `checkPlan` (:690) with `due` from `dueOf(kitRoot, plan)`; for a rated plan with no `due` list it requires `MEANING_LABELS` minus Review plus Parts affected (:703-704).
- What the owner's yes fingerprints: the Meaning (`approvedOf`, plan.mjs:42, covers Decisions) and, per check, `printOf(file, text, () => planShown(plan))` for plan-ledger drafts (action.mjs:1056).

Inferred, the least change that shows each decision first with its options and the recommendation: add one block, "Decisions for you", at the top of `planHow` (plan.mjs:820) built from `plan.decisions` (`parsePlan` already returns it): title, Choice as the recommended option, Rejected as the other options, Why as the reason. `planShown` and `askShown` both go through `planHow`, so both gain it, and `simpleShown` needs the same block added. Nothing new is parsed. The text is in the Meaning, so the approval fingerprint already covers it; the printed-text fingerprint (`printOf` at :1056) changes by itself because it hashes `planShown`. A rule that a Decisions bullet must mean "needs the owner" would need a marker (a new bullet label in `parseDecisions` and the check at :709); without one the block would list every decision. Confidence: high on what is printed, medium on the marker.

### B. A plan reviewed before the owner's yes
Observed, what `plan written` does at the open stage (a branch with commits of its own, `stageOf` target.mjs:38): `routeRun` (action.mjs:~750) checks, collects the plan-ledger approval draft (the command writes it, :915-918, filled by `fillApproval` :1271 and :982), commits the plan and ledger on `change/<name>` (:1081-1180), and, for a route whose target is `plan-review`, `startReviewer` (:751) starts the fresh reviewer through `hand` when a launcher and a session exist and `handedWork` says it is due. For simple work `r.to` is forced to `execute` at :846.

Guard sites, each asked about a `plan written` taken with **no owner approval yet** (tasks written, review due), then a plan review started on it:

| Site | Today, for the unapproved plan | Refusal / note |
|---|---|---|
| `plan written` itself, openness low | **Refuses.** `stopped` (:886, from `ownerRoutes` :207, the plan-written route is decided by the stop step `approve-meaning`) is true; `yes` (:889) needs `started.approved`, which `makePlace` deletes (:1486) and only `open` sets (:1452); so :893 `needs-owner`. Under `--check` it passes and stores fingerprints. | `needs-owner`; at meaning stage `not-open` (:810) |
| `approvedMeaning` (:578) | Null without an approval entry (`hasApproval` :577) | so `free` (:849), `correctable` (:592) are null |
| `corrected` route | Refused: `meaning-changed` (:856) | |
| `plan written --unchanged` | Refused: `unchanged-refused` (:879), wording needs `hasApproval` (:877) | |
| `reviewedPlan` (:115), `standingPlan` (:120), `checkReviewedPlan` (:166) | **Do not refuse**: they read passed plan-review trailers only; none asks for an approval | `plan-moved`, `recheck-due`, `plan-raised` come from commits, not from approval |
| `recheckDue` (:147) | No refusal for lack of approval (reads `Govkit-Level` trailers) | |
| `checkRatingsHeld` (:627) | Returns at once when there is no approval commit (`approvalCommit` :594) -> **no guard** on lowered ratings before the approval | would need the first review's commit as the anchor |
| `planNeedsFresh` (:652) / `checkIndependent` (:660) | No refusal; `ap` = -1 so `fresh` false; first review is fresh because the plan is rated | |
| `start plan-review` (`checkAction` :192-200) | **Allowed**: it refuses only `meaning` and `intent` stages; a branch with commits is `open` | |
| `reviewInputs` (hand.mjs:216) | No approval needed; "Against the Meaning the owner last approved" diff (hand.mjs:282) is added only in the re-review case; behaviour with no approval was not traced | see Not checked |
| `execute` / `delivery-review` / `completion` (`REVIEWED_ACTIONS` :107, used :822) | The guard is `checkReviewedPlan`: passes after a passed review, approval or not. Whether `nextOf` (:210) offers `execute` before an approval was not read. Simple work is stopped at the merge by `no-yes` (complete.mjs, `acceptedRun`). | |
| `withdrawn` (:715, `bare` :1001) | `bare` only when stage is meaning or no own commits; a branch with commits is **kept** and "To remove them later: git worktree remove … && git branch -D …" is printed (:1196-1198) | batch3b.test.mjs:26 pins keeping |

Smallest set of changes (inferred), for "openness low: plan written commits plan and tasks on the branch as not yet approved and starts the reviewer; findings settled; a check composes the ask; the yes is the approval; a no removes the branch":
1. `ownerRoutes` / `stopped` (:207, :886): do not stop `plan written` when openness is low (the `stop` step's `When:` in `govkit/cards/planning.md` step 16, or a rule in `ownerRoutes`), so no `needs-owner`. Without it nothing else here lets it pass.
2. A new route or command that appends the plan-ledger approval entry with the owner's words after the review (the entry is written only at `plan written`, :915-918, and `open` records `started.approved` :1452, which does not apply when the branch already holds commits). `hasApproval`, `approvedMeaning`, `checkRatingsHeld` and the guards then work from that entry as they do today.
3. The ask composed after the review: a new `putToOwner0` branch (:1028) that prints the meaning ask plus the review entry's summary and its finding lines (read from the ledger as `findingsBlock` does, inputs.mjs:326) and what was corrected (`correctedAt` :114 trailers).
4. A no: `bare` (:1001) true when the ledger holds no approval entry, so `removeChange(..., {force: true})` (complete.mjs:370, deletes the unmerged branch) runs; the reword of the two requirements about "nothing is committed before the owner approves a plan" is in the item.
5. Guards that must still hold before the approval: `execute` must not start (a check in `nextOf` or `checkReviewedPlan` for `!hasApproval`), and `checkRatingsHeld` anchored on the first plan-review when there is no approval.

Carrier for "reviewed, not yet approved": no new field is needed. It is derivable from state that exists: the plan ledger holds a `plan-review` entry with route `passed` (and trailer `Govkit-Action: plan-review`/`Govkit-Route: passed` on the branch, read by `reviewedPlan`) and holds no `approval` entry (`hasApproval(repo, t)` false), and the start record has no `approved` field. A start-record flag would be a second source of truth beside the ledger.

### C. Simple work with its own planner, and work done in place
Observed:
- The yes to the item: the route `intent approved and planning` (`carryOn` :1180) writes the governance-ledger approval entry (authority = the owner's words, :969; shown text :989), commits purposes and items to the records branch, and `carryStart` (:1328) keeps the start record. For work beyond simple only (`lookFollows(started.firstLook)?.path !== 'simple'`, :1187) it calls `makePlace` (:1475: the branch from the default branch with no commits, the folder with drafts moved in, start record `stage: 'meaning'`, `approved` deleted) and `startPlanner` (hand.mjs:950). `startsPlanner` (:827) is the same test (stage intent, intent routes, not simple, `plannerCanStart` :615). `plannerLine` (:620) prints the planner's profile only for non-simple. `handPlannerFor` (hand.mjs:985) refuses simple work with `simple-work` (its first-look test) and an open change with `plan-exists`.
- What the planner is told: `plannerBrief` (hand.mjs:940): it is the planner of the change, the owner's words at the yes, the first-look ratings, "work only in its folder; **nothing is committed on change/<name> until the owner's yes to the plan**", start with `govkit start planning <name>`. State it starts in: the meaning stage (branch with no commits, drafts in its folder, no `approved`). `startPlanner` resolves the role from the ratings (`resolveRole`), starts a detached session titled `planning · <name>`, records `hand.json` and `planner` in the start record. For simple work both the brief text and the "no commit before the plan's yes" statement would be untrue (the plan is committed at the yes to the item).
- `checkPlan` (plan.mjs:690) is in full: name/items, placeholders, Meaning labels due, Decisions fields (:709), How each scenario is shown rows (:711-731), Risks, tasks (steps numbered `n.m`, a file or `(no file)`, "does not say what becomes true", :795-798), then the Where rule at :800: for the simple path (`simplePath && !raised`) `Where: here` is refused with "simple work is built by a worker the owner can see, so write Where: a worker". Reason, from the commit that added it (`git log -S`, f7c62d3fe "execute: findings (plan levels)", with f3ce59993 "planning: corrected (plan levels)"): the worker is the one the owner can see; the code comment says the same. Which sections are due on the simple path: those without `> When: beyond` in `govkit/records/plan.md` (that marker is on lines 38, 66, 77, 84, 94, 102, 115, 121, 143, 157; I did not map each to its section name). At least one task is required (the "the plan has no task" check, ~:774); the simple plan therefore holds the tasks.
- `needsFresh` (deliver.mjs:252-267): the delivery review needs a fresh session when the plan rates risk high, evidence says the worker was "this session", the mechanical check flagged something, or changed lines exceed `review.fresh_delivery_over_lines` (default 400; read by `readConfig(repo,'HEAD').review.fresh_delivery_over_lines`); after a fresh review the planner reviews only changes since. So a task done in the session (work in place) asks for a fresh reviewer unless the owner says the planner may review it (deliver.test.mjs:135). With `Where: here` also refused on simple plans, work in place cannot ride on the simple plan as the code stands: both would change, and `planNotes` (plan.mjs:~898) says a here-task needs a fresh reviewer or the owner's word.
- complete.mjs: `yesOf` (:117) = the `authority` of the last `approval` entry **in the plan's ledger**; `acceptedRun` (:~290) refuses `no-yes` when none; `simpleEntry` (:~120) writes the completion entry with `authority: yes` and summary "accepted on the owner's yes at the plan"; `simpleReport` (:~140) prints done tasks (evidence entries), actions that needed a yes, the delivery review result and notes, the project check, ratings and any raise, offered follow-ups, and the yes. Also `ratingLines` (:102).
- The settings reader: `govkit/bin/lib/config.mjs`, `parseConfig(text, where)` (:20ff) reached through `readConfig(repo, ref)` (git at a ref, never a working tree). The keys are the `TOP` list: `publication, check, review, actions, models, profiles, intake, planning`; an unknown key is refused (`"k" is not a setting`). Lists exist only as `check.command` (list of strings), `actions.<action>.rules` and `.read` (checked by the `lines` helper, :22: non-empty one-line strings). A list-valued key for the kinds of file work in place may touch would need: a new name in `TOP`, a branch in `parseConfig` using `lines`, a default in `out`, and a header comment line; a malformed file refuses the call (`ConfigError`, `configOf` action.mjs:76). Block form is required for maps (`inlineMapAt`); a plain list under a key is read by `parseReadableYaml` (yaml.mjs). The checked-in `govkit.yaml` has `publication`, `check`, `intake`.
- Files a change touched: `ownFiles` / `git diff --name-only` of `codeTree(base)` against `codeTree(head)` in deliver.mjs:129 (and :175 and `filesSince` :270-274), with `plans/<name>/` excluded; `changedFilesLines` (inputs.mjs:358) gives the same list with the tasks that name each file.
- The words for completion when no plan approval was asked: `started.approved` is set only by `open` (action.mjs:1452). The governance-ledger approval entry written at `intent approved and planning` holds the owner's words as `authority`, but `yesOf` (complete.mjs:117) reads only the plan ledger. So a simple change whose only ask was the item reaches `no-yes`. Inferred fix: write the same words into the plan ledger's approval entry when the change is made (or let `yesOf` fall back to the governance entry that names the same items).

### D. Tests that pin today's behaviour (tests/govkit/)
No test names `planSpec`, `askShown`, `parseDecisions`, `checkReviewedPlan`, `recheckDue`, `startPlanner`, `plannerBrief`, `wholeOf`, `SIMPLE_YES`, `simpleEntry` or `simpleReport` directly; they are pinned through the route and the output.
- plan.test.mjs:788 planShown and meaningOf (what the owner is put); :941 planShown with ratings and "After your yes"; :949 simpleShown (item, least, requirement text, parts, tasks, ratings, yes, no file names); :1022 the actions block before "If you say yes"; :779 intentShown; :856 checkPlan refuses `Where: here` on the simple path (not beyond, not raised, not a Review line); :931 checkPlan sections due by ratings; :960 task blocks due by the template's conditions; :999 actions section refused for the ask; :674 planNotes (a task done here); :890 follows.
- check-route.test.mjs:351 the ask shows ratings and "After your yes"; simple work asked once; :362 approval of a simple plan takes its summary from the item title; :368 check before the simple ask refuses a first-guess rating and a `Where: here`, parts shown as whole lines; :316/:341 first-look refusal and stored ratings; :273 approve and plan now beyond simple starts the planner; :396, :420, :438 `planner-weaker` and the planner line; `no-check` and `changed-since-check` also here.
- open.test.mjs:577 simple work: check requires the tasks and fingerprints the whole plan; open and plan written take the one yes; :486 the yes at open stands for the first plan written; :172 before the yes only the drafts folder holds the plan; :231 a no before the yes deletes the drafts; :603 the place at the yes beyond simple; :617 meaning stage; :661 old-kit open; :531 draft for simple work has `Where: a worker`; :507, :473 plan checks; :410 withdrawn plan holds no item; `changed-since-check`, `plan-moved`, `use-corrected`, `not-open` appear here too.
- action-corrections.test.mjs:25 `--unchanged` records reason; :71 and :106 `corrected`; :190 re-check in context; :400 simple path: plan written goes to execute with no review; :414 an item and plan drafted together; :436 a raise off simple (`plan-raised`); :450 `recheck-due`; :469 on the simple path changed tasks are a new ask (`unchanged-refused`, `meaning-changed`).
- action-intent.test.mjs:187 and :223 intent approved; :306 refused on an open change (`not-at-intent`); :547 delivery corrected; :582 re-review in context; :603 and :620 `needs-independent` by level; :642-:750 govkit level (the approval stands, `rating-lowered`); :803, :829, :857-:878 first look and `planner-weaker` at the yes.
- hand-packets.test.mjs:73 plan-review packet; :507 first plan review by a fresh reviewer, packet names the ratings; :564 profile picked by ratings; :572 planning handed on; :619 planner at the yes beyond simple; :641 simple work and no-launcher carry on; :658 failed start; :674 `hand --unit planning --items`; :693 and :712 `planner-holds`. hand-rereview.test.mjs:59, :121, :132, :143 re-review packets (Meaning diff, `--unchanged` reason).
- batch3b.test.mjs:14 withdrawn on a change with no commits removes branch, worktree, drafts; :26 withdrawn with commits keeps the branch; :64 withdrawn at the meaning stage removes the place. hand-end.test.mjs:36-:143 workers and workspaces on withdrawal and acceptance.
- complete-merge.test.mjs:310 simple work merges on the yes at the plan; :333 report line holds the task number once; :347, :351 actions in the report; :356 cost; :365 item with no requirement; :372 a raise that keeps it simple is named; :378 open finding blocks the merge; :390 failing check; :397 work beyond simple still asks. (`no-yes` has no test of its own.)
- deliver.test.mjs:135, :161, :173, :379 who reviews (`needsFresh`, `fresh_delivery_over_lines`, "this session" evidence, risk high); :197 re-check of a delivery; deliver.test.mjs:70 own files.
- models.test.mjs:168 govkit.yaml `intake` and `profiles`; :178 intake; :223 `planning.read_limit`. integrate.test.mjs:36 `policyOf`; :46 `projectCheck`; :65 `check.none`. No test pins an unknown top-level key or a list-valued setting beyond `check.command` by name.

## Repository surfaces
- `govkit/bin/lib/plan.mjs` - exists: `parseDecisions` :506, `checkPlan` :690, `follows` :607, `planHow` :820, `planShown` :841, `askShown` :873, `simpleShown` :881, `SIMPLE_YES` :812, `planNotes`, `checkPlanRefs` :913.
- `govkit/bin/lib/action.mjs` - exists: `planSpec` :68, `reviewedPlan` :115, `recheckDue` :147, `checkReviewedPlan` :166, `ownerRoutes` :207, `approvedMeaning` :578, `correctable` :592, `approvalCommit` :594, `checkRatingsHeld` :627, `planNeedsFresh` :652, `checkIndependent` :660, `withdrawnEntry` :715, `startReviewer` :751, `routeRun` :~750-1230, `putToOwner0` :1028, `checkPlanWritten` :1291, `carryStart` :1328, `openRun` :1416, `makePlace` :1475.
- `govkit/bin/lib/hand.mjs` - exists: `reviewInputs` :216, `handRun` :316, `plannerBrief` :940, `startPlanner` :950, `handPlannerFor` :985, `plannerNotStarted` :1027.
- `govkit/bin/lib/inputs.mjs` - exists: `planBlock` :347, `changedFilesLines` :358, `inputsBlock` :394, `findingsBlock` :326.
- `govkit/bin/lib/complete.mjs` - exists: `yesOf` :117, `simpleEntry`, `simpleReport`, `acceptedRun`, `removeChange` :370.
- `govkit/bin/lib/deliver.mjs` - exists: `needsFresh` :252, `filesSince` :270, `ownFiles` :129.
- `govkit/bin/lib/config.mjs` - exists: `parseConfig`, `TOP`, the settings.
- `govkit/bin/lib/target.mjs` - exists: `stageOf` :38 (meaning stage = branch with no own commits and no `approved`).
- `govkit/records/plan.md`, `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/records/plan-ledger.md` - exist; read in part.
- Decisions "options" and "needs the owner" marker, an approval route after a review, `yesOf` from the governance ledger, a list setting for work done in place - missing.

## External sources
None needed: the repository answers the question.

## What this changes
- Parts affected for the ask: `plan.mjs` (`planHow`, `simpleShown`, perhaps `parseDecisions` and its check) and the tests at plan.test.mjs:788, :941, :949, :1022 and check-route.test.mjs:351.
- Plan reviewed before the yes: no new record or field is needed, only a derived state; but four code places must change together: the stop of `plan written` (`ownerRoutes`/the card's `When:`), an approval route that appends the entry after the review, a post-review ask in `putToOwner0`, and `bare` withdrawal for a branch with no approval; plus guards that stop `execute` and the lowering of ratings before the approval, which no existing guard covers.
- Simple work planned at the item's yes: the brief (`plannerBrief`) and the `startsPlanner`/`carryOn` tests (:827, :1187) name "not simple" and would change; the words of the yes must reach the plan ledger (or `yesOf` must read the governance ledger) or completion refuses `no-yes`.
- Work in place cannot ride on the simple plan today: `Where: here` is refused for simple plans (plan.mjs:800) and a task done in the session asks for a fresh delivery review (`needsFresh`); the plan must decide whether in-place work has its own route or these two rules are relaxed for it. A list of file kinds fits `config.mjs` with one new `TOP` key.

## Not checked
- `nextOf` (action.mjs:210): whether `execute` is offered after `plan written` on an unapproved reviewed plan.
- `hand.mjs:282` and `unchangedReasons`/`approvedOf` (hand.mjs:~198): how the re-review packet behaves when no approval entry exists.
- Which sections of `govkit/records/plan.md` carry each `> When: beyond` line; the plan-review card and record template were read only in part.
- `fillApproval` (:1271) body, `recheckSaid`, and the exact lines of `simpleEntry`, `simpleReport` and the `no-yes` refusal (cited by name with approximate lines).
- Tests: found by function name, refusal code and test titles only; no test bodies were read and no test was run. The records branch reports 20 and 52 were not read.

## Supersedes
none

---

entry: 66
kind: report
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: d01ba68fb
summary: Every text that states today's shape, grouped by the five marks, with file, line and a verdict against the item. Seven requirements the item makes untrue or doubtful without rewriting them (owner-approvals R8; completion R1 and R2; review R2 and R4; model-selection R2 "check of the delivery" as an unchanged scenario; research R3), and about 60 texts in cards, rules, records, docs, design.md, needs.md, trace.md, README and AGENTS.md to change with the item.
concerns: simple-work-approved-by-its-item
answers: 5
outcome: answered

## Answer

Verdict marks: **U** = the item makes it untrue; **T** = stays true; **R** = the item already rewrites it (the item's changed-requirement block names it). Line numbers are of the worktree at base d01ba68fb. "Idx" = the item's `item.simple-work-approved-by-its-item.md` (in `.govkit/drafts/plan-simple-work-approved-by-its-item/`).

### A. Requirements in `capabilities/` that the item makes untrue and does NOT rewrite (the main answer)

1. **`capabilities/owner-approvals.md` R8, heading and body (lines 124-125, 131-133).** "A change stops for the owner to approve what is wanted, to approve the plan and to accept the change, simple work stops once…" and scenario "A change with nothing unusual: WHEN work beyond the simple path runs from request to merge… THEN the owner is asked at those three points only, or at two when one small item is approved together with its plan". Under the item, beyond-simple work with no design choice has the plan reviewed *before* the owner is asked, so what is wanted and the plan are asked in a different order and the owner sees a reviewed plan once; work done in place is asked once and has no plan. The count "three points" and "approve the plan" before review are no longer the rule. **U, not rewritten** (the item rewrites R1 and R10 of owner-approvals only). Scenario "Simple work" (127-129: "asked once, before anything is built, and given a report") stays **T**.
2. **`capabilities/completion.md` R1 "Simple work is finished" (16-18) and "Simple work with a finding left" (20-22), and R2 body (27) "for simple work the check of the delivery judges them".** They say simple work is merged when "the check of the delivery has no open finding". The item's work done in place has "no planner, no tasks, no worker, no reviewer" and is checked by the session that did it, then merged. No check of the delivery runs, so the scenario is untrue for in-place work. **U, not rewritten** (the item does not name completion). Lines 6 and 45-47 stay **T**.
3. **`capabilities/review.md` R4 "Who reviews the delivery" (93-95) and "The mechanical check" (65-67).** "WHEN a delivery is to be reviewed THEN the planning session reviews it in its own context; a fresh session… when the planning session carried out the tasks itself…" and "a command runs each task's proof once…". In-place work has no tasks and no delivery review; the item sets its check in R1 "Work done in place" instead. Doubtful: true for every delivery that has tasks, silent on in-place work. Not rewritten (the item rewrites R1 only). Mark **T for work with tasks; gap for in-place work**.
4. **`capabilities/review.md` R2 "A revised meaning" (49-51) and "The ask for a revised meaning" (53-55), and "What every plan review reads" (39: "the approved meaning and the tasks").** They assume the owner already approved the meaning when the review revises it. For beyond-simple work with no design choice the plan is reviewed first and the owner approves the reviewed plan once, so there is no earlier approved meaning to revise. **U for that path, not rewritten.** Related: `capabilities/review.md` R7 "A correction within the meaning" (148-150) uses "protected meaning", which is the approved meaning; before the single ask nothing is approved. Same mark.
5. **`capabilities/model-selection.md` R2 "The check of the delivery" (88-90): "the check runs on the planner's profile, whether in the planner's own context or in a fresh session".** The item rewrites this requirement, but this scenario is not in its text and is not stated to be kept; for in-place work the checker is the main session on the intake profile, not a planner. Also "The planner" (55-57: "an executor profile never plans"; picked by openness and reach) is carried into the item's rewrite, but the item's text only shows the change to "One planner"/"The planner at the item ask"; check that the planner's profile for simple work is the normal planner by that rule. **Doubtful, inside a requirement the item already rewrites; the rewrite must carry the scenario.**
6. **`capabilities/research.md` R3 "The parts affected" (39-40: "every part… listed before the tasks are written") and "Simple work" (46-48: "the list of affected parts… is all the research it records").** In-place work has no tasks and no parts list (its record holds "the files changed"). Not rewritten. **Doubtful (gap for in-place).**
7. **`capabilities/sessions.md` R3 "A plan that needs a fresh reviewer" (82-84) and "Held work" (94-96).** "WHEN a plan is recorded as written and its review is due by a fresh reviewer THEN the reviewer is started by that step." For beyond-simple work with a design choice the item moves the review after the owner's yes; the step that starts it changes (the plan is "written" before the yes, the review starts after it). **Doubtful; stays true in words, but the step it names moves.**

Requirements checked and left **T** (not needing a rewrite): `authority.md` R2 (23-27), R4 (55-61), R5 (76-98; "named in the one ask" at 96-98 still holds because the ask lists the known actions); `execution.md` R1 (5-14: a task may be done in the planning session; the item's simple-work planner still hands tasks to a worker and in-place work has no task); `execution.md` R6; `planning.md` R2, R10, R11, R12 (all about tasks or plans, which in-place work has none of, but none says in-place work has them); `research.md` R3 "Beyond the repository"; `owner-approvals.md` R3, R4 (75-77), R6, R7; `proportion.md` R1 (6).

### B. Group 1: simple work has one ask that holds the tasks, or the owner sees the tasks

Capabilities
- `capabilities/proportion.md:80`, "one ask that holds what is wanted and the tasks, no review of the plan…". **R** (Idx R3 "Simple work").
- `capabilities/proportion.md:109`, "its plan lists the parts affected and the tasks". **R** (Idx R4 "The record of simple work" keeps it; true).
- `capabilities/review.md:18`, "the owner sees them in the one ask, and the check of the delivery reads the result against them". **R** (Idx review R1 "Tasks on the simple path").
- `capabilities/owner-approvals.md:26`, "the ask gives the item…, the parts affected, the tasks, the three ratings…". **R** (Idx "Simple work to approve").
- `capabilities/sessions.md:210`, "asks the owner once for the item and its plan together". **R** (Idx sessions R9 "Simple work").
- `capabilities/execution.md` has no such line in its base; the item adds "The plan of simple work".

Cards
- `govkit/cards/planning.md:164-170` (`write-simple-tasks`): "Write the tasks now, in the plan draft… the one ask covers them… The work is asked once, at `approve-meaning`: after the owner's yes and `govkit open`, take `plan written` with their words". **U**.
- `govkit/cards/planning.md:178-179`: "For simple work it checks the whole plan, tasks included; for other work it runs before the tasks are written". **U**.
- `govkit/cards/planning.md:199-204`: "Simple work has no stop before this one: put each follow-up… in this same ask". **U** (the ask is now at what is wanted, `approve-intent`).
- `govkit/cards/planning.md:271-273`: "`plan written` is for a changed Meaning and the first tasks; for simple work it goes to `execute`, since no plan review is due". **T** for the route; wording tied to the plan-ask must follow.
- `govkit/cards/delivery-review.md:36`, "Check that the work stayed within what the owner approved in the one ask". **T** (ask is still one; the tasks are no longer in it, so "its listed parts" at line 38 is now the planner's list).
- `govkit/cards/completion.md:43-45`, "merged on the owner's yes to its one ask". **T**.
- `govkit/cards/completion.md:75-77`, "Simple work has no ask here: its one yes was given at the plan". **U** ("at the plan" becomes "at what is wanted").

Rules
- `govkit/rules/ratings.md:4` (summary), "firm when the owner is asked". **U** for simple work (ratings are firm after the yes).
- `govkit/rules/ratings.md:48-51`, "At the ask the ratings are firm… The owner sees the three ratings, a line of reason for each". **U** for simple work (Idx R2 "Simple work after the yes").
- `govkit/rules/ratings.md:74-80`, "simple work… one ask, no review of the plan, a review of the delivery, and a report… The owner sees its tasks in the one ask". **U**.
- `govkit/rules/follow-ups.md:60-62`, "Simple work is asked once and does not stop again". **T**.
- `govkit/rules/research.md:26-28`, "For simple work that list is all the research it records". **T**.
- `govkit/rules/always.md:69-72` (and AGENTS.md 185-188), "The owner may name the simple path… for the scope the owner names". **T** (but see group 5).
- `govkit/rules/always.md:13-14` is in AGENTS.md prose, not the managed block: see below.

Records
- `govkit/records/plan.md:7-10`, "For simple work… its tasks are written before the ask, so that the one yes covers the whole plan". **U**.
- `govkit/records/plan.md:132-133`, "For simple work the tasks are written before the ask, with no Tests or Documentation block". **U** (they are written after the yes).
- `govkit/records/plan-ledger.md:31-37` (Shown to the owner), "For simple work it is the one ask: the item, why it is the least, the exact text…, the parts affected, the tasks, the ratings and what a yes does". **U**.
- `govkit/records/plan-ledger.md:255` ("Does the result stay within…" `When: simple`) **T**. `govkit/records/governance-ledger.md:9-10, 37` (`When: simple` sections) **T**.

Docs
- `govkit/docs/ratings-policy.md:60` (table row "The asks": "one: the item…, the parts affected, the tasks, the ratings, and what a yes does"); `:62` ("Review of the plan: none: the owner sees the tasks in the one ask"). **U**.
- `govkit/docs/ratings-policy.md:182-190` (the choice "Direct work becomes the simple path": "the one ask now shows the owner the tasks"); `:290-299` ("Simple work is merged on its one yes… the one ask says that a yes has the work built"); `:668` ("The owner sees the tasks in the one ask", in "The weakest place", about line 662-666). Decision records of past choices. **U in words (they state the old shape); a decision record, not a rule**: add a dated note rather than rewrite.
- `govkit/docs/action-command.md:29, 243, 341-355, 444`: "for simple work the Meaning drafted in the drafts folder"; "refused on the simple path, where the tasks are part of what the owner approved: more than was approved is a new ask"; "The simple path… the tasks are written in the plan draft before the ask, and the check runs on the whole plan… The one ask shows the item…, the parts affected, the tasks…"; "for simple work the tasks are already in the draft that `open` moves in". **U**.
- `govkit/docs/action-command.md:467`, "for simple work the ratings, Parts affected and the tasks". **T**.
- `govkit/docs/completion.md:11-12, 103`, "For simple work the yes is the one given at the plan"; "Simple work… is asked once, at the plan". **U** (at what is wanted).
- `govkit/docs/what-every-record-asks.md:375, 423` (generated from `records/plan.md` and `plan-ledger.md`): the two sentences above. **U**; regenerate, do not edit by hand.
- `govkit/docs/hand-over.md:106-109`, "for simple work, and where no planner could be started, `govkit open` makes it at the yes to the plan". **U**.
- `govkit/docs/hand-over.md:747-749`, "tasks of simple work are handed to a worker with `govkit hand --unit tasks`". **T**.

Design, needs, trace, README, AGENTS
- `govkit/design.md:61-67` (Simple path: "The owner is asked once, with what is wanted and the tasks."). **U**.
- `govkit/design.md:132` (table Planning: "simple work is asked once, with what is wanted and its tasks"). **U**. `:136` ("none for simple work, which is merged on its one yes and reported"). **T**.
- `govkit/needs.md:70` (L28): "For simple work the whole plan, tasks included, is checked and fingerprinted before the one ask, which shows the item, the parts affected, the tasks, the ratings and what a yes does". **U**. `:139` (C12): "merge on the yes recorded at the plan". **U** in "at the plan".
- `govkit/trace.md:22` ("the merge on the yes recorded at the plan"), `:63` ("`write-simple-tasks` puts the tasks into the one ask"). **U**.
- `README.md:47-51`: "The owner is asked once, with what is wanted, the parts affected and the tasks." **U**. `README.md:7` ("at three points, or at one for simple work") **T**.
- `AGENTS.md:13-16` (not in the managed block): "the owner is asked once, then it is built by a worker, checked, merged and reported". **T** (no tasks mentioned; "built by a worker" is untrue for in-place work, see group 5).

### C. Group 2: the main session plans simple work, or no planner for simple work

Capabilities
- `capabilities/sessions.md:208-210` ("no planner is started: the session that took in the request plans it… as today"). **R**.
- `capabilities/model-selection.md:61` ("simple work has no separate planner and is planned by the session that took it in"). **R**. `:64` ("work beyond simple, on a host that can start a planner"). **R**.
- `capabilities/owner-approvals.md:75-77` ("by the change's planner, which the kit starts at that yes, or in the same session where the host cannot start one"). **T**.

Cards
- `govkit/cards/planning.md:7-12`: "For work beyond simple the kit starts the change's planner at that yes… Simple work stays with the main session and its one ask". **U**.
- `govkit/cards/planning.md:36-38`: "A main session whose work is beyond simple, on a host that can start a session, will not write the plan". **U** (now also simple work).
- `govkit/cards/planning.md:64-69`: "A main session told to work on a wanted item that is beyond simple starts its planner as at a yes… Simple work, the planner itself, and a session on a host that cannot start one go on at `develop-meaning`". **U**.
- `govkit/cards/planning.md:122-134` (`approve-intent`): "On 'approve and plan now' for work beyond simple, the route starts the change's planner… On 'approve and stop' nothing is started". **U**.
- `govkit/cards/planning.md:135-140`: "When the intent is one small item, the plan is drafted and its Meaning written before this stop, and one check… The intent and the meaning are then put as one decision in one ask". **U** (in-place and simple work are asked at what is wanted without a plan). Possibly **T** for beyond-simple small items; the item's R1 "One small item with its plan" keeps it.
- `govkit/cards/planning.md:150-153`: "For simple work no branch or worktree exists until the owner says yes; a planner writes in the change's folder, where nothing is committed until that yes". **U** (the planner starts at the yes to what is wanted and the plan is committed on that yes, Idx execution).
- `govkit/cards/planning.md:316-318`: "the main session when the work is simple or the host cannot start a session". **U**.
- `govkit/cards/planning.md:264-266` ("Before the owner's yes to the plan nothing is committed on the change's branch"). see group 3.
- `govkit/cards/completion.md:75-77` see group 1.

Rules
- `govkit/rules/always.md:109-113` (rendered at `AGENTS.md:225-229`): "From that yes, one planner owns a change beyond simple to its end… Simple work has no separate planner: the main session plans it and owns it to its end, as it does any work where the host cannot start a session." **U**. This is the source of the managed block in AGENTS.md, which `node govkit/bin/render.mjs --static` regenerates; AGENTS.md lines 93-247 match its output byte for byte (checked with diff). `govkit/rules/always.md:4` (summary "a main session owns a request and one planner owns a change") **T**. `govkit/rules/always.md:104-108` ("A session… owns a request until the owner's yes to what is wanted") **T**.
- `govkit/rules/ratings.md:154-160`: "For work beyond simple the kit starts it on this profile at the owner's yes to what is wanted… the main session that took the request writes what is wanted, and plans only simple work." **U**.
- `govkit/rules/ratings.md:176-180`: "a main session from the first look on when the work is simple or the host cannot start a session. A main session whose change goes to a planner is not compared with the planner's profile". **U** (for simple work).
- `govkit/rules/ratings.md:157-160, 172-174` ("research before the first look runs on fixed profiles") **T**.

Docs
- `govkit/docs/hand-over.md:25-31` ("Simple work stays with the main session"); `:104-109` ("for simple work… `govkit open` makes it at the yes to the plan"); `:609-613` ("a main session when the work is simple or no planner can be started"); `:643` ("For work beyond simple, the owner's yes… moves the work from the main session to one planner"); `:675-677` (refusal `simple-work`: "the main session plans that"); `:682-685` ("Simple work has no planner. A separate planner would ask simple work twice… Moving it to its own planner is the wanted item `simple-work-approved-by-its-item`." **already names this item; becomes true history once delivered**). **U** (except 682-685).
- `govkit/docs/ratings-policy.md:98-102, 596-626` ("A main session is not compared with the planner's profile": "a main session when the work is simple"; "leaving the planner's model out of the ask until simple work has its own planner"), `:659-672` ("The weakest place: Simple work is planned at low effort (the normal planner)… checked by its own planner, in its own context"; "a second session for each piece is the cost the simple path exists to remove"). **U**; `:659-672` is partly **T** (the planner on the normal planner still checks its own delivery) but its "second session… the cost" argument is the one the item overturns.
- `govkit/docs/action-command.md:319-330` ("A main session whose change goes to a planner… for work beyond simple"), `:379-385` ("For work beyond simple, at the owner's yes to what is wanted… Otherwise… for simple work, on a host that cannot start a session"), `:418-423` ("The carry-on in the same session is kept for two cases only… for simple work and on a host that cannot start a session"). **U**.
- `govkit/docs/completion.md:87-88` ("A main session that completes simple work keeps its name"). **U** (the planner of simple work is renamed `done · <change>`, the main session only for work done in place).
- `govkit/docs/hand-over.md:425-426` same sentence. **U**.

Design, needs, trace, README, AGENTS
- `govkit/design.md:151-159` ("For work beyond the simple path the kit starts the planner at that yes"), `:167-168` ("Simple work has no separate planner: the main session plans it and owns it to its end. A second session would mean a second ask."), `:153-156`. **U**.
- `govkit/needs.md:63` (L8), `:81` (L35: "For simple work, and on a host that cannot start a session, the calling session carries on"), `:82` (L36), `:78` (L31), `:85` (L39). **U**.
- `govkit/trace.md:142` ("the carry-on for simple work and a host that cannot start a session"), `:93` ("a worker of simple work is started through the kit") **T**. `:142` **U**.
- `AGENTS.md:225-229` (rendered from `rules/always.md:109-113`). **U**. `AGENTS.md:13-15` ("it is built by a worker") **U for in-place work**.
- `README.md` has no planner sentence for simple work. **T**.

### D. Group 3: the owner approves the plan before its review; tasks written after the yes; nothing committed before the owner approves the plan

Capabilities (all inside rewritten requirements unless stated)
- `capabilities/proportion.md:84` (Other work: "the owner approves what is wanted and its plan, a fresh reviewer reviews the plan before any task is carried out"), `:92` ("nothing is built before the owner's yes to what is wanted and to how it will be built"). **R** (Idx R3 "Other work", "Nothing is built before a yes").
- `capabilities/review.md:9` ("WHEN the plan of work beyond the simple path is approved and its tasks are written THEN the plan is reviewed"). **R**.
- `capabilities/owner-approvals.md:16-18` ("A meaning to approve"), `:171` (R10 "tasks are written and the plan is reviewed"). **R** (R1 and R10 rewritten). R8 body (125, 131-133): **U, not rewritten** (see A.1).
- `capabilities/execution.md:36-42` ("The owner approves the plan… nothing is committed there before the owner approves the plan"). **R**.
- `capabilities/planning.md:133-141` (R8 "nothing is committed and no branch exists… only drafts are deleted"). **R**.
- `capabilities/review.md:49-55` ("A revised meaning… owner approves the revision"), `:39`, `:148-150`: **U, not rewritten** (see A.4).
- `capabilities/authority.md:23-27` ("the planner revises the meaning as a whole, the owner approves it once, and the tasks are then brought in line"). **T**.

Cards
- `govkit/cards/planning.md:3-6` (Purpose: "have the owner approve the plan's meaning and write its tasks"). **U**.
- `govkit/cards/planning.md:148-153` (`develop-meaning`: "For simple work no branch or worktree exists until the owner says yes"). **U**.
- `govkit/cards/planning.md:174-181` (`write-meaning`: "for other work it runs before the tasks are written, and says so"). **U** for the no-design-choice path (tasks come first).
- `govkit/cards/planning.md:182-204` (`approve-meaning`: "Stop: always… The plan is still written and reviewed… nothing is built until the owner says go ahead"). **U** (stop is before review only for design-choice work; for no-design-choice it follows the review).
- `govkit/cards/planning.md:205-211` (`write-tasks`, `When: beyond`: "In the worktree, write the plan's Tests and Documentation sections, then the tasks"). **U** (order differs by path).
- `govkit/cards/planning.md:225-230` (route `plan written` → plan-review, decided by `approve-meaning`, `write-simple-tasks`, `write-tasks`). **U**.
- `govkit/cards/planning.md:261-266` ("Before the owner's yes to the plan nothing is committed on the change's branch, and a no removes everything"). **U** (Idx execution: the plan of simple work and a plan reviewed first are committed before their yes).
- `govkit/cards/planning.md:270-276` (`corrected`/`plan written` route notes: "`plan written` is for a changed Meaning and the first tasks"; "hand planning to a fresh context… first review"). **T/U**: the route set changes.
- `govkit/cards/plan-review.md:18, 21` ("The command says whether the Meaning is unchanged since its approval… Blocked if… the Meaning has changed since its approval"). **U** for a plan reviewed before approval.
- `govkit/cards/plan-review.md:3-6` ("Check the whole plan before anything is built"). **T**.
- `govkit/cards/execute.md` has no approval sentence. **T**.

Rules
- `govkit/rules/findings.md:26-37` ("purpose, wanted items or meaning: protected meaning… a meaning change stops for the owner"). **T**; `:56-62` (counting "since the last approval, completion or owner-answer entry") **T** but the count anchors on an approval entry the reviewed-first path writes after the review.
- `govkit/rules/ratings.md:55` ("Before the owner's yes the planner sets each rating"), `:86-91` ("After a revised meaning the owner approved, the planner checks the revision in its own context"). **U** for reviewed-first plans (see A.4).
- `govkit/rules/ratings.md:81-83`, `:92-98` ("work that no longer fits the simple path has its plan reviewed by a fresh reviewer"). **T**.
- `govkit/rules/always.md:31-33` ("The plan names each such action the work needs, and the owner's yes covers those"). **T**.
- `govkit/rules/follow-ups.md:71-74` ("At the completion of work beyond the simple path the order is…"). **T**.

Records
- `govkit/records/plan.md:131` ("Written after the approval: the tests, the documentation, then the tasks."). **U** (reviewed-first plans write the tasks before the approval).
- `govkit/records/plan-ledger.md:18` (`re-check:` line for a revised meaning), `:32` (Shown to the owner). **U** for the same reason.
- `govkit/records/plan-ledger.md:50-60` (plan-review entry `meaning-unchanged`). **U**.
- `govkit/records/governance-ledger.md:28-33` (Shown to the owner: "'If you say yes' last"). **T**; the item's R1 adds the path to it.

Docs
- `govkit/docs/action-command.md:29-31` ("before the plan is approved (the meaning stage)"), `:243`, `:442-445` ("The tasks are written in the worktree after it, and `plan written --owner` is taken there"), `:486-497` ("From `plan-review: passed` on… After a revised Meaning, a plan review may be made in context only when the newest approval entry's `re-check:` line says…"). **U**.
- `govkit/docs/ratings-policy.md:62` (table row "Review of the plan… by a fresh reviewer, before any task is carried out"); `:305-313` ("work raised off the simple path has its plan reviewed… before more is built and ends with the owner's acceptance"). **T**.
- `govkit/docs/completion.md:132-133` ("acceptance ask of work beyond the simple path"). **T**.
- `govkit/docs/hand-over.md:747-770` ("Who reviews follows the work's ratings"; "A rating raised after the owner's yes brings its review with it"). **T**.

Design, needs, trace, README, AGENTS
- `govkit/design.md:52-58` (A plan beyond the simple path is reviewed by a fresh reviewer), `:65-67` ("the owner approves what is wanted and the plan, a fresh reviewer reviews the plan, and the owner accepts the change"). **U**: order and the owner's asks change by path.
- `govkit/design.md:132, 141` ("approves what is wanted, then the plan's meaning"; "Simple work has no plan review: planning's route goes to execute"). **U** / **T**.
- `govkit/needs.md:63` (L8: "nothing committed on the branch until the yes to the plan, when the branch is first brought up to the default branch; otherwise at the yes to the plan"). **U**. `:70` (L28), `:71` (L29). see group 1.
- `govkit/trace.md:63`, `:117-118`. **U/T**: the stops listed change.
- `README.md:36-45` ("1. planning… 2. plan review: a fresh reviewer checks the plan before it is built… The owner is asked at three stops: what is wanted, the plan's meaning, and the final acceptance."). **U**.
- `AGENTS.md:17-18` (outside the managed block): "**All other work** is approved, planned, reviewed by a fresh reviewer, built, reviewed and accepted by the owner." **U** (order differs by path).

### E. Group 4: a fresh session reviews the delivery when the planning session carried out the tasks, or a task may be done in the planning session

Capabilities
- `capabilities/execution.md:6, 12-14` ("unless it is a small, bounded, low-risk edit that is cheaper to do in the planning session… the planning session may do it in its own context"). **T**.
- `capabilities/review.md:93-95` ("a fresh session reviews it instead when… the planning session carried out the tasks itself"). **T for work with tasks; gap for in-place work** (see A.3). Not rewritten by the item.
- `capabilities/model-selection.md:88-90` (check of the delivery on the planner's profile). see A.5.

Cards
- `govkit/cards/execute.md:30-33` ("A task whose Where line says why it is small enough to do here is done here"), `:34-37` (planner makes a fix itself when small), `:66-67` ("The planner may run this action here or hand it whole to an executor"). **T**.
- `govkit/cards/delivery-review.md:73` ("Who reviews: the start output says which case holds… When a fresh session is due, the route that recorded the delivery starts it"). **T**.
- `govkit/cards/delivery-review.md:9-13` (Profile planner; Isolation: by independent-review). **T**.

Rules
- `govkit/rules/ratings.md:100-112` ("The delivery review is made by the planning session in its own context. A fresh session makes it when… the planning session carried out the tasks itself (the evidence says 'this session')…"). **T for work with tasks**; says nothing of in-place work.
- `govkit/rules/ratings.md:117-124` ("A task is done by a fresh worker by default. It is done in the planning session only when it is such an edit and cheaper to do in place."; the term "in place" is already used here for a task, not for a whole piece of work: **name clash with the item's "done in place"**). **T**, but rename or distinguish.
- `govkit/rules/always.md:119-121` ("Research, the tasks and the reviews may go to workers in fresh contexts"). **T**.

Records
- `govkit/records/plan.md:179-184` ("Where: `a worker` is the default, and simple work is always done by a worker. Say `here` only for other work… A task done here means a fresh…"). **T**: in-place work has no tasks, so "simple work is always done by a worker" holds for planned simple work.
- `govkit/records/plan-ledger.md`: the evidence and delivery-review sections ("this session") **T**.

Docs
- `govkit/docs/ratings-policy.md:68-71` ("On either path a fresh session reviews the delivery in place of the planning session when risk is rated high, when the planning session carried out the tasks itself…"), `:65` (row "Who checks the result: the planning session"), `:208-215` (the choice "high risk is a fourth reason for a fresh review…"). **T** for planned work; group 5 for "either path"; `:65` and `:659-672` carry the weakest-place argument. 
- `govkit/docs/hand-over.md:772-782` ("A fresh reviewer is needed when… the planning session carried out a task itself… This holds on the simple path too"). **T**.
- `govkit/docs/action-command.md:299-304`, `:350-352` ("The delivery review holds the simple path's own question"). **T**.

Design, needs, trace, README, AGENTS
- `govkit/design.md:55-58` ("by a fresh reviewer when… the planning session carried out the tasks itself"). **T**.
- `govkit/trace.md:122` ("`needsFresh` and `whoReviews` in `bin/lib/deliver.mjs`"). **T**.
- `README.md`: no sentence. `AGENTS.md`: no sentence. `govkit/needs.md`: no row states it (the review rows are in the C series; not read in full, see "Not checked").

### F. Group 5: "either path", "the other path", or a count of two paths that a third way (in place) would make untrue

Capabilities
- `capabilities/proportion.md:86-87` ("An item on either path… on either path"), `:91` ("work is on either path"), `:105` ("On either path the records hold…"), `:121` ("as on the other path"). Item rewrites them to "any path" and "Every path"; **R**. But the item's own R4 text still reads "as on the other path" in the scenario "A worker on the simple path" (line `#### Scenario: A worker on the simple path` in the item). **That one line stays untrue after the rewrite; change it to "as for any other work".**
- `capabilities/proportion.md:104` (R4 heading: "Every path leaves the same trace"). **R/T**.
- `capabilities/research.md:39` ("on any path"). **T**.
- `capabilities/owner-approvals.md:125, 132` ("approve what is wanted, to approve the plan and to accept the change, simple work stops once"; "at those three points only, or at two"). Counts of the ways through (simple one stop, other work three). **U, not rewritten** (A.1).
- `capabilities/authority.md:55-57` ("The owner names the path… the simple path"). **T**.

Cards, rules, records
- `govkit/cards/planning.md:28-29` ("The ratings decide which path the work takes: do not ask the owner which path to take. When they make it simple work…"). **T**; add the four-way choice.
- `govkit/rules/ratings.md:74-77` ("All other work is beyond the simple path."), `:92-98`. **U/T**: "beyond" now splits into two.
- `govkit/rules/always.md:56-72` (rule 4: "Simple work… the owner may name the simple path"), `AGENTS.md` copy at 172-190. **T**.
- `govkit/records/governance-ledger.md:9-10` ("`> When: simple`… `> When: beyond`… only for work beyond it"), `govkit/records/plan.md:7-8`. **T** for the two `When:` flags, but they have only two values; the item's four ways and the "in place" path need a flag or a decision that in-place work uses no plan at all (it has no plan).
- `govkit/records/items.md`, `govkit/records/README.md`: no sentence on paths. **T**.

Docs
- `govkit/docs/ratings-policy.md:54-57` ("is simple work and takes the simple path… All other work is beyond the simple path"), `:59-66` (a two-column table, "Simple work | Work beyond the simple path"), `:68` ("On either path a fresh session reviews the delivery…"), `:282` ("work on either path has a wanted item"), `:305-313`. **U** (two columns, "either path").
- `govkit/docs/ratings-policy.md:271-278` ("Rejected: a second, shorter card and record for simple work"). **T** as history.
- `govkit/docs/action-command.md:341-357`, `:467`. **T/U**.
- `govkit/docs/what-every-record-asks.md:217-253, 302-387, 555-567` (every "Due only when the work is on the simple path" / "beyond the simple path"). Generated from the `When:` lines; **U** only if a `When:` flag is added or changed.
- `govkit/docs/hand-over.md:747-770`. **T**.

Design, needs, trace, README, AGENTS
- `govkit/design.md:61-67` ("All other work is beyond the simple path"), `:132-141` (action table). **U**.
- `govkit/trace.md:92` ("the simple path's routes and the raise off it"), `:93` ("Every path leaves the same trace"). **T/U**.
- `README.md:47-51` ("**Simple work**… takes the simple path"); `README.md:7` ("three points, or at one for simple work"). **U**: README names two ways.
- `AGENTS.md:13-18` ("**Simple work**… **All other work**…" and "There is one way to work here"). **U**: lists two ways; in-place work and the two beyond-simple ways are not named. Also `AGENTS.md:19-21` (operational and read-only work) **T**.

## Repository surfaces
- `.govkit/drafts/plan-simple-work-approved-by-its-item/item.simple-work-approved-by-its-item.md`: the item, read first (What changes and all seven requirement blocks). exists.
- `capabilities/proportion.md`, `owner-approvals.md`, `review.md`, `sessions.md`, `model-selection.md`, `execution.md`, `planning.md`: the seven the item rewrites. exists.
- `capabilities/authority.md`, `completion.md`, `research.md`, `records.md`, `distribution.md`: not rewritten; `authority.md` and `research.md` mostly T; `completion.md` has two untrue scenarios. exists.
- `govkit/cards/planning.md` (350 lines, read whole), `execute.md`, `delivery-review.md`, `completion.md`, `plan-review.md`, `worker.md` (all read). exists.
- `govkit/rules/ratings.md` (196 lines, whole), `always.md`, `findings.md`, `follow-ups.md`, `research.md` (the hit passages). exists.
- `govkit/records/plan.md`, `plan-ledger.md`, `governance-ledger.md` (the passages around each hit); `items.md`, `capability.md`, `README.md`, `header.md`, `follow-ups.md`, `research.md` (grep, no hit). exists.
- `govkit/preamble/*.md`, `govkit/standards/*.md`: grepped, no hit. exists.
- `govkit/docs/*.md`: read at each hit; `placement.md`, `install-and-update.md`, `front-half-proposal.md` have no hit (`front-half-proposal.md` is a dated proposal, not a statement of the shape); `example-agent-run.md` hits are all "Simpler alternatives" or "plan review" in a recorded example run. exists.
- `govkit/design.md`, `needs.md`, `trace.md`, `README.md`, `AGENTS.md`. exists.
- `AGENTS.md:93-247` equals `node govkit/bin/render.mjs --static` (diff empty); the source is `govkit/rules/always.md` plus the preambles. exists.

## External sources
none needed: the repository answers the question.

## What this changes
- **The item must rewrite requirements it does not yet name:** owner-approvals R8 (heading, body and "A change with nothing unusual"); completion R1 ("Simple work is finished", "Simple work with a finding left") and R2 (the body's "for simple work the check of the delivery judges them"); review R2 ("A revised meaning", "The ask for a revised meaning"), review R7 ("A correction within the meaning") and review R4 ("Who reviews the delivery" and "The mechanical check", for in-place work). Doubtful and worth a sentence each: research R3 ("The parts affected", "Simple work"), sessions R3 ("A plan that needs a fresh reviewer"), model-selection R2 "The check of the delivery" (carry it in the rewrite). Without these, authority R1's "simple work would make untrue a requirement its item did not name" would stop the work.
- One line of the item's own text stays untrue after its rewrite: proportion R4, scenario "A worker on the simple path" says "as on the other path".
- The plan's list of texts to change: `govkit/cards/planning.md` (lines 3-12, 36-38, 64-69, 122-153, 164-211, 225-230, 261-276, 316-318), `govkit/cards/plan-review.md:18, 21`, `govkit/cards/completion.md:75-77`, `govkit/rules/always.md:109-113` (then re-render AGENTS.md), `govkit/rules/ratings.md` (4, 48-51, 74-83, 154-160, 176-180), `govkit/records/plan.md` (7-10, 131-133), `govkit/records/plan-ledger.md` (18, 31-37, 50-60), `govkit/docs/{ratings-policy,action-command,completion,hand-over}.md` at the lines above, `govkit/docs/what-every-record-asks.md` (regenerate), `govkit/design.md` (61-67, 132, 151-168), `govkit/needs.md` (L8, L28, L31, L35, L36, L39, C12), `govkit/trace.md` (22, 63, 142), `README.md` (7, 36-51), the unmanaged prose of `AGENTS.md` (13-18).
- The rule "A task done in the planning session" (`govkit/rules/ratings.md:117-124`) uses "in place" for a task; the item's "done in place" is a whole piece of work. One of them needs another name.

## Not checked
- The code under `govkit/bin/` and `tests/govkit/` (outside the folders named) and `legacy/` (left out as instructed); the kit's behaviour (refusals `simple-work`, `plan-raised`, `no-yes`; `simpleOnBranch`, `plan written` for simple work) will have to change with the texts, but only the texts were listed.
- `govkit/needs.md` rows other than those quoted (the lines are keyed C and L; I read L8, L26, L28, L29, L31, L35, L36, L39, C5, C12, not every row).
- `govkit/docs/example-agent-run.md` (1696 lines): only grepped; its hits are a recorded example run and state no rule. `govkit/docs/hand-over.md` and `ratings-policy.md` were read at their hits, not whole. Line numbers in docs are of the worktree at the base and will drift as the item edits them.
- `capabilities/distribution.md` and `records.md`: grepped for approval and review words; no hit.
- No tests were run.

## Supersedes
none

---

entry: 67
kind: note
record: research
action: planning
route: plan written
date: 2026-12-08
session: 01a25756-7c01-70fb-9e9e-8d0016f3cda1
authority: none needed
base: cfa6b6118
summary: With risk and openness set high by the owner, the further evidence the plan needs is how a real agent behaves on each of the four ways; it can only be gathered once the new cards exist, so it is a task of the change (trial runs), and no further outside reading would change the design
concerns: simple-work-approved-by-its-item

## Question
The owner set risk and openness to high after the research was done. What more research does that call for (alternatives compared from outside, or new evidence), before the plan is put to them? Only this session can judge it, since it turns on what the design still leaves uncertain.

## What was read
The five research reports drafted for this change (in `.govkit/drafts/plan-simple-work-approved-by-its-item/research.report.md`) and the kit's live-check standard (`govkit/standards/live-check.md`).

## Answer
The alternatives are already compared from outside sources for the one choice outside practice bears on (the lowest tier: six schemes, the third report). What stays uncertain is not a design choice but behaviour: whether agents that read the new cards keep to the four ways. No reading settles that; runs do, and they need the cards to exist. So the evidence is gathered as one task of the change, by the live-check standard, before acceptance. Fairly sure; the standard itself is untried here.

---

entry: 68
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: Which govkit surfaces start, watch, take in and cost a worker, and what would a hand-over for a project's own tool, outside any plan, need from each?
concerns: general-hand-over
status: open

## Question
Which repository surfaces relate to this work? For each part of govkit that starts a worker, names its model and effort, gives the finish notice, sets the timed check, takes the result in, writes the cost line and closes the session (govkit/bin/lib/hand.mjs, launch.mjs and whatever they call; `govkit hand`, `hand wait`, `hand stop`, `hand again`, `next`, `status`, `models`), say with file and line: what it does now, what ties it to an open govkit plan and its five fixed units, and what it would need so that a caller outside any plan can name a card file, a folder, a model and effort, a time, a title and a result file, and have the result written to that file (and not into a govkit ledger) with the calling session told when the worker ends. Also: (a) is there any command that makes a worktree on a branch the caller names (such as `project/<name>`), and what the kit's own worktree making (`govkit open`) does that such a command would reuse or avoid; (b) what the kit does today on a host without Paseo (the plain-command form of the launcher, `waiting:` line, `hand wait`); (c) the tests that pin the behaviour of each surface named.
Decision served: whether the general hand-over is a new form of `govkit hand` or a separate command, what it reuses as is, whether the kit also makes a worktree on a caller-named branch, and how it behaves without Paseo.

## Where to look
The repository at the current main (govkit/bin/, govkit/bin/lib/, tests/govkit/, govkit/cards/worker.md, govkit/design.md, capabilities/sessions.md, capabilities/execution.md, capabilities/model-selection.md), and research entries 30, 39, 40, 42, 44 and 48 (cite them; do not redo what they found unless the code has moved). No outside reading needed for this question.

## Budget and stop
Up to about 60 minutes. Stop when every surface named has its file, line, current behaviour and the change it would need, and the four sub-points (a) to (c) and the Paseo-less host are answered.

## Handed to
A research worker (govkit hand --unit research): the answer needs more files read than this session's limit of three.

---

entry: 69
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: What exactly does dagster-etl's etl-change need from a general hand-over: every call site of the old helpers, what each passed and got back, and what replaces the planner mark, the launch-approval setting and return --work-id?
concerns: general-hand-over
status: open

## Question
What does dagster-etl's etl-change need from a general hand-over? Read only, write nothing in dagster-etl. Start from dagster-etl research entry 4 on its `records` branch (`git -C /home/ubuntu/Dev/dagster-etl show records:research.md`), Questions 1 and 3, and check it against the code now: src/dagster_etl/change/launch.py, card.py, git.py, workers.py, sessions.py, and capabilities/etl-change-batches.md (R11, R20, R25 and the work-card requirement). For each call site of the old kit's helpers (session-handoff.mjs, paseo-workspace.mjs, mark-planner, the launch-approval setting, return --work-id, project worktree start): what it passed, what it got back, what etl-change does with it, and which of these are still needed. Say for each whether it is a need for the hand-over itself (card, folder, model, time, result file, notice), for a worktree on a branch it names (`project/<name>`), or something the caller should keep doing itself (its own records, its own approvals).
Decision served: which options the govkit command must offer, which stay in dagster-etl, and what replaces the planner mark, the launch-approval setting and return --work-id.

## Where to look
dagster-etl at its default branch and its `records` branch, read only (git show, cat, grep). The old kit's helpers as they were, from this repository's legacy/bin/ (session-handoff.mjs, paseo-workspace.mjs and the planner mark). No outside reading.

## Budget and stop
Up to about 40 minutes. Stop when every call site has a row and each of the three old mechanisms (planner mark, launch-approval setting, return --work-id) has a stated replacement need or "no longer needed" with the reason.

## Handed to
A research worker (govkit hand --unit research): the answer needs more files read than this session's limit of three.

---

entry: 70
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: How do established agent orchestrators let a caller's own tool start a worker on its own instructions and get told when it ends, and which of the open govkit work overlaps this?
concerns: general-hand-over
status: open

## Question
Two parts. (1) A short look at established practice: how do agent orchestrators or job runners expose a general 'start a worker on these instructions, in this folder, on this model, tell me when it ends, put the result here' call to a caller's own tool (for example Paseo's own commands, Claude Code sub-agents or the Agent SDK, CI job runners), and what they leave to the caller (its records, its approvals). Name two or three patterns with their locators and dates. (2) Overlaps in this repository: does the open plan simple-work-approved-by-its-item (read its plan on branch change/simple-work-approved-by-its-item, or its worktree read-only; touch nothing) change any surface this work would change (hand.mjs, launch.mjs, sessions, execution, model-selection)? Does it already cover the open follow-up for-simple-work-main-session-executor-me-20261208 (the main session starts the executor directly as a sub-agent, with no new workspace) fully, partly or not at all? Do the open follow-ups worker-launch-fails-with-paseo-0-20-it-p-20261209, hand-over-and-cost-recording-work-only-u-20261204 and scratch-runs-leave-nothing touch the same code?
Decision served: the shape of the command (what it leaves to the caller), and whether this work is kept apart from, waits on, or takes in the in-progress change and those follow-ups.

## Where to look
Outside: current primary documentation, each with locator and date (openness high but risk middle, so a short look at established practice). Inside: the in-progress change's plan, read only, and `bin/govkit follow-up show <id>` for each follow-up named.

## Budget and stop
Up to about 30 minutes. Stop when two or three outside patterns are named and each overlap has a verdict (none, shares files, covers, conflicts) with the file and the reason.

## Handed to
A research worker (govkit hand --unit research): the answer needs more files read than this session's limit of three.

---

entry: 71
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: A plan-free hand-over can reuse the launcher, finish notice, timed check and cost line but needs its own command beside hand.mjs; etl-change needs card, folder, model, result file, notice and close, keeps its own records, and already makes its project/ branch worktree itself; the open change only shares hand.mjs.
concerns: general-hand-over
answers: 1, 2, 3
outcome: answered

## Answer

Observed = read in the code at base aab88376a (osgk-minimal), dagster-etl master 40ccdcbae and the plan branch. Inferred = marked "(inferred)".

### Question 1: govkit surfaces, what ties each to a plan, what a plan-free caller needs

| Step | Where | Does now | Tie to a plan and its five units | Needed for a caller outside any plan |
|---|---|---|---|---|
| Role, model, effort | `govkit/bin/lib/launch.mjs:18` `resolveRole`; `govkit/bin/lib/models.mjs` `resolveModels` | Maps a workflow to a role and then to model and effort. A role named at the hand-over, change, project or host wins field by field; otherwise the profile applies. | Keyed by a workflow name and the plan's ratings (`plan`, `ratings`, `taskProfile`). `UNITS` at `hand.mjs:28` fixes five units: planning, research, tasks, plan-review, delivery-review. | Accept a model and effort straight from the caller. `hand --model/--thinking` already exist (govkit.mjs usage lines 10-11), so only the plan lookup must be skipped. |
| Start | `launch.mjs:139` `startWorker`; `launch.mjs:86` `ensureWorkspace`; `hand.mjs:318` `handRun` | `startWorker` takes workspace, cwd, title, provider, model, thinking, labels, prompt, logFile, child, notify. It is already caller-shaped. `handRun` builds the packet and refuses `no-launcher` (`hand.mjs:331`, `:349`), `not-started` (`:342`) and `wrong-unit` (`:347`). | `not-started` needs an action started on a plan target (`t.label`). `wrong-unit` checks `UNITS[unit].includes(action)`. `worker-out` (`:335`-`:362`) blocks while a worker of the same plan is out. Labels are `govkit-plan`, `govkit-unit`, `govkit-hand`. | A second entry point that calls `startWorker` directly with the caller's card text as the prompt, the caller's folder as cwd and the caller's title. No plan target, no unit, no packet splitting (`splitPacket` `hand.mjs:55`). |
| Name model and effort | `launch.mjs:139` args, `hand.mjs:318` `model, thinking` | Passed through to the launcher (Paseo or `pi -p`). | None of its own. | Nothing new. |
| Finish notice | `launch.mjs:448` `serviceAddress`, `:461` `createAgentRequest`, `:468` `createWithNotice`; `startWorker` `notify` | The create request carries `notify = true`. Paseo then sends a message to the calling session when the worker ends (research entries 40, 42 on the records branch: 1-2 s, nested under its planner). | The caller session is found with `ownSession` (`launch.mjs:313`) from the host environment. Nothing there depends on a plan. | Reusable as is. The caller is the session that ran the command. A plain program with no session would need the `waiting:` path below. |
| Timed check | `launch.mjs:374` `wakeTimes`, `:398` `setWakeup`, `:413` `moveWakeup`, `:431` `removeWakeup`; `hand.mjs:303` `expectedMinutes`, `:780` `rewake`, `:808` `handCheck`, `:820` `checkOne` | First check at twice the expected time, then every 10 minutes (govkit.mjs NOTE line 71). `hand again` moves it (`hand.mjs:762`). | The wake-up prompt tells the woken session to run `govkit next <plan>` (`hand.mjs:631`, `:358`-`:362`). `checkOne` reads the plan's hand file. | Reusable machinery. The prompt and `checkOne` need a plan-free form that names the hand id and the result file, not a plan. |
| Take in the result | `hand.mjs:574` `handWait`, `:601` `afterTakeIn`, `:614` `takeIn` (to about `:662`) | Checks the result (`resultProblem` `:509`, `normalResult` `:39`), appends it to a draft ledger file (`draftsOf` `:547`), sets a `reviewer:` or `worker:` header, writes `hand.json`, files Govkit-Worker-Usage trailers (`action.mjs:700`). | Wholly plan-bound: it needs `started`, `h.action`, `h.target`, a draft path under the plan, and a record template. `takeIn` refuses `not-started` when the action is no longer started (`:631`). | The caller names a result file. The command checks only that the file exists and is non-empty, and optionally `resultProblem`-style shape rules. It copies or leaves it in place. It must not write a govkit ledger. This is new code. |
| Cost line | `govkit/bin/lib/usage.mjs` (`usageLine`, `parseUsage`, `costOf`, `usageOfTarget`, `costLine`, `resultLine`/`parseResult`, `workerResultsIn`); `govkit/bin/lib/complete.mjs:40` `planCostLine`, `:46` `costBlock`; `launch.mjs:247` `usageOf`, `:260` `workerTimes` | Usage and minutes come from the host session. They are written as trailers per Govkit-Target and summed into the plan's `## Cost` section at completion. | The sum is per plan target. | `usageOf`/`workerTimes` work on any session id. A plan-free call can print a cost line (minutes, tokens, cost) and write it to its own hand file. It cannot use the trailer sum, which belongs to a plan commit. |
| Close | `launch.mjs:343` `closeSession`, `:354` `stopSession`; `hand.mjs:741` `handStop`, `:694` `endHands` | `hand stop` stops a running worker. Closing a finished worker's session follows when its result is filed (sessions R4). | `endHands` closes the plan's hands at the end of an action. | Close the worker's session when its result file is taken in. It needs its own stop by hand id, and a close that does not wait for a plan action to end. |
| Commands | `govkit/bin/govkit.mjs:10-11` usage and `:71` NOTE; `hand wait <id>`, `hand stop <id> [--why]`, `hand again <id> --minutes`; `next` (`action.mjs` `nextOf` about `:205`); `status` (`hand.mjs:889`); `models` | `wait`, `stop` and `again` take a hand id. `next <name>` and `status` list hands by plan. | `next` and `status` find hands through the plan. | Wait, stop and again already work by hand id (`locateHand` `hand.mjs:107`), so a plan-free hand could use them if its hand file is found the same way. `next` and `status` would need to list or ignore plan-free hands (inferred). |

**(a) A worktree on a caller-named branch.** No command in osgk-minimal makes one. `govkit open` (`action.mjs`, `readyToPlan` and `folderTaken` about `:1352`) is plan-bound: it makes the branch `CHANGE_PREFIX + name` (`change/<name>`) and a worktree at `worktreeDir(name)` under `primaryTop`. It then moves the plan and drafts into it. A caller-named command could reuse the folder-taken check, the refusal when the folder or branch exists, the move of ignored files (the just-accepted plan move-keeps-ignored-files) and the ensure-workspace step (`launch.mjs:86`). It should avoid the `change/` prefix, the plan and draft move, the plan start record, and the planner start at `action.mjs:616` (`canStartPlanner`). The old kit had `paseo-workspace.mjs`; it is not in `legacy/bin`.

**(b) A host without Paseo.** Observed in `govkit/docs/hand-over.md:433-447` and `hand.mjs:464`. The plain-command launcher (`launcherFor`, `pi -p` detached with output to a file, `launch.mjs:36`) has the same operations. A host that cannot wake a session at a set time prints `waiting: <why>` followed by `Then: govkit hand wait <id>`. `hand wait` blocks (default 540 s, `hand.mjs:574`) and takes the result in. Outside any session (a plain terminal) the same holds. If only the notice is missing, the timed check brings the result back, and the reverse. With no close or stop, a filed worker's session stays and `hand stop` is refused. A plan-free command can use exactly this: print `waiting:` and let the caller run `hand wait <id>`. The caller's own tool needs no session at all in that case. (inferred: the plan-free form needs the same refusal when no launcher exists.)

Tests that pin these surfaces and would need a plan-free case: `tests/govkit/launch.test.mjs`, `launch-contract.test.mjs`, `hand-end.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-return.test.mjs`, `hand-shared.mjs`, `models.test.mjs`, `open.test.mjs`, `usage.test.mjs`. I did not read them in detail.

**Overall for question 1 (inferred):** launch.mjs is already one seam with caller-shaped arguments, so a plan-free hand-over is a new, smaller command in a new file that calls `launch.mjs` and `usage.mjs` directly. It is not a mode of `handRun`. The plan-bound parts are the preconditions in `handRun`, the packet, and `takeIn`/`endHands`/`status`.

### Question 2: what etl-change needs

Observed. `src/dagster_etl/change/launch.py:40` sets `HELPER = ".openspec-kit/bin/session-handoff.mjs"`. That folder is gone (the old files are in git at 9dbffa9a3; `session-handoff.mjs` is 193 lines there). dagster-etl's own research entry 4 (withdrawn, base 81cb00269) already records that three toolkit files call removed helpers, and that `test_launch` passes only because it pins the old strings.

| Call site | Passes | Gets back | etl-change does with it | Still needed? | Kind |
|---|---|---|---|---|---|
| `launch.py:77` `approval_setting`: `profile --entry osgk-change-execute` | an entry name | the launch-approval setting | passes it on as `--approval` and stores it as `launch_approval` in the launch record (`:203`-`:215`). A failure is soft. | No. The old kit's approval for starting work; with govkit the owner's yes is in the plan and the work-card requirement R11 does not need it. | Caller's own approvals |
| `launch.py:100`-`:127` `build`/`_start`: `start --work --task-file F --model/--thinking --workspace W --approval A --work-id ID` (`:113`-`:127`) | task file (a short prompt pointing at the card), provider/model, thinking, workspace, work id | a session id (`_outcome` `:154`) | writes `launches/<time>.json` with `{session_id, work_id, role, workspace, started_at, title}` (`:203`-`:225`). It fails hard (`ok: False`, no record) when the call fails. The only call that starts a session; R11 (`capabilities/etl-change-batches.md:143`). | Yes. | Hand-over itself: card, folder (workspace), model and effort, session id back, title. |
| `launch.py:203` `mark-planner --work-id` | work id | exit code | R25 (`etl-change-batches.md:450`): the planner marks itself before launching; a refusal is only a warning. Needed because the old kit would not start work for an unmarked planner. | No. Govkit has no such mark; the finish notice goes to the caller session (`launch.mjs:468`). | Hand-over itself, replaced by the notice. |
| Return: `return --work-id ID --packet-file F` in the work-card return block (`card.py` `return_block`) | work id, a note file | the old kit sent the note to the planner session | R20 (`etl-change-batches.md:365`): the worker ends with a return note, and the planner reads the records rather than the note. | The notice, yes. The note, no: what the worker ends with is the result file. | Hand-over itself: result file plus notice. |
| `paseo-workspace.mjs --apply --branch project/<name> ...` through `git.py` `PaseoProvider`; `GitProvider.create` (`git worktree add -b branch path base`, path `canonical.parent/WORKTREES_DIR/branch.replace('/','-')`) | change, repository, branch prefix, branch, checkpoint, title, worktree slug | a worktree path and workspace | `_link` symlinks canonical folders into the worktree. 19 local `project/*` branches exist. | Yes, for `project/<name>`. etl-change already has `GitProvider`. Only the Paseo workspace step is lost. | Worktree on a caller-named branch. |
| `sessions.py` and `workers.py` (`stop_and_archive`) close from the `launches/` allow-list | session ids | | | Yes, a close of a session by id. | Hand-over itself (close); the allow-list stays the caller's. |
| `launches.py` `launches/<time>.json`; card text (`card.py`, R15/R16); batch notes; owner words (`launch.py:137` `owner_words`) | | | | Yes, all of it. | Caller's own records and approvals. |

So etl-change needs from the hand-over exactly: a card file, a folder, model and effort, a title, a time, a result file, the finish notice, a session id back, and a close. It needs the worktree separately. Everything else stays in etl-change. I did not read `capabilities/etl-change-batches.md` outside R11, R15, R20 and R25.

Limit: the old helper's exact output (what `_outcome` parses) is known only from the old file in git, not run.

### Question 3

**(1) Outside patterns** (no source shows a date; versions are given where shown):
1. Paseo's own CLI (https://paseo.sh/docs/cli, `#running-agents`, `#waiting-for-agents`; local `paseo` 0.20.1). `paseo run "<prompt>" --cwd --model --thinking --title --label --no-wait`, then `paseo wait <id>`, `--output-schema`, `paseo logs`. It leaves parsing of the result, permissions (`paseo permit`) and stopping to the caller. The caller is told by waiting, not by a notice. This matches the caller-side seam at `launch.mjs:139`. Checked locally with `paseo run --help`: `--no-wait`, `--cwd`, `--env`, `--label`, `--new-workspace worktree`, `--new-branch`, `--base`, `--worktree-slug` exist. So Paseo can itself make a worktree on a named branch.
2. Claude Code sub-agents and the Agent SDK (https://code.claude.com/docs/en/sub-agents, https://code.claude.com/docs/en/agent-sdk/subagents). The caller supplies instructions (`prompt`), tools, model (per-invocation parameter wins) and, for isolation, `isolation: worktree`; a sub-agent starts in the caller's working folder. By default it runs in the background and the result "reach[es] Claude as a completion notification in a later turn"; only the final message returns. The caller keeps the transcripts, permissions (caller's rules apply; a message from another agent does not count as approval) and spend limits.
3. A reusable workflow in GitHub Actions (https://docs.github.com/en/actions/using-workflows/reusing-workflows). Named `inputs`/`secrets` in, named `outputs` out, the caller reads them through `needs`; the called workflow sets its own runner. Completion is implicit, with no separate notice. The caller keeps passing the inputs and reading the outputs.
Common shape: named inputs, one result returned or one place to read it, and the caller keeps its records and approvals. This agrees with leaving the caller's ledger, approvals and cards to the caller.

**(2) Overlaps** (plan read from `change/simple-work-approved-by-its-item`, plan.md, 512 lines; its diff against main is 32 files under `govkit/`, 53 in all):
- `hand.mjs`: **shares files**. The change edits `plannerBrief` and `startPlanner` (a `simple` flag so a planner is started for simple work), the plan-review packet (`planUnapproved`) and the `simple-work` refusal in `handPlannerFor`. It does not touch `handRun`, `takeIn`, `handWait`, `handStop`, `launch.mjs`, `models.mjs` or `usage.mjs`. The conflict risk is textual at the top import line and the planner functions. The general hand-over would sit in a new file and need only a one-line import in `govkit.mjs`, and `govkit.mjs` is also changed (5 lines).
- `launch.mjs`, sessions, model selection: **none**. The plan lists `action.mjs`, `plan.mjs`, `hand.mjs`, `complete.mjs`, `deliver.mjs`, `level.mjs`, `config.mjs`, `inputs.mjs`, `target.mjs`, `render.mjs` and `govkit.mjs`. `action.mjs` (463 changed lines) holds the `open`/`nextOf` code a branch command would reuse.
- `for-simple-work-main-session-executor-me-20261208` (main session starts the executor as a sub-agent, no new workspace): **covers in part**. The change starts a cheaper planner at the owner's yes for simple work (plan.md "What the yes to simple work covers"), and has an "in place" way where the session edits itself. Neither starts an executor as a sub-agent without a workspace; the open change keeps the branch, the worktree and the worker. "A host that cannot start a session" also stays as today. The follow-up's central ask is untouched.
- `worker-launch-fails-with-paseo-0-20-it-p-20261209` (`--background` deprecated; stderr notes treated as failure): **shares files**. It sits in `launch.mjs:139` `startWorker`/`run` (`launch.mjs:71`), which the general hand-over would reuse. The fix should go first or at the same time, or the new command inherits the fault. The open change does not touch `launch.mjs`.
- `hand-over-and-cost-recording-work-only-u-20261204` (Paseo or pi only; usage recorded under `PASEO_AGENT_ID`): **shares files**: `launcherFor` (`launch.mjs:36`), `usageOf` (`:247`), `ownSession` (`:313`). A plan-free hand-over would work under the same two launchers; it is not a reason to wait.
- `scratch-runs-leave-nothing`: **no such follow-up**. `bin/govkit follow-up show scratch-runs-leave-nothing` says there is none. The nearest are `scratch-sessions-live-checks-scratch-tri-20261207` (status taken, so not open) and `the-scratch-trial-becomes-a-tool-one-com-20261207` (open). Both are about trial set-up and Paseo workspace clean-up, not the code this work changes, so **none**.
- `a-general-hand-over-a-project-s-own-tool-20261208` is this work's own follow-up. Its "Not checked" items are answered above: the change is larger than a flag (new command, new result taking), `next` cannot file a plan-free result without new code, and a non-Paseo host works through `waiting:` and `hand wait`.
- `the-kit-omits-the-background-mark-so-a-w-20261208`: open, about the `background` mark of a worker under a hidden workspace; touches `startWorker` as well. A sibling `a-worker-s-background-mark-follows-its-h-20261208` is dropped.

**Confidence:** high on the line references and on what `handRun` and `takeIn` require; medium on the size estimate and on how `next` and `status` should treat plan-free hands.

## Repository surfaces
- `govkit/bin/lib/launch.mjs` (486 lines): the launcher; arguments already caller-shaped; `exists`.
- `govkit/bin/lib/hand.mjs` (1054 lines): the plan-bound hand-over, its result taking and close; `exists`. A plan-free form is `missing`.
- `govkit/bin/lib/models.mjs`: `resolveModels`, role and profile choice; `exists`.
- `govkit/bin/lib/usage.mjs`, `govkit/bin/lib/complete.mjs:40`/`:46`: the cost line and block, per plan target; `exists`.
- `govkit/bin/govkit.mjs:10-11`, `:71`: the command usage and the check notes; `exists`.
- `govkit/bin/lib/action.mjs`: `open`, `nextOf`, `readyToPlan`, `folderTaken`, `canStartPlanner` (`:616`); `exists`. A worktree on a caller-named branch is `missing`.
- `govkit/docs/hand-over.md:40`, `:76`, `:99`, `:160`, `:252`, `:286`, `:325`, `:367`, `:398`, `:433-447`: how each step is meant to work, including a host without Paseo; `exists`.
- `capabilities/sessions.md` R1-R9 and `capabilities/model-selection.md` R1-R2: what the kit promises; the general hand-over serves R2, R4 and R5; `exists`.
- `govkit/cards/worker.md`: the card a worker follows; plan-bound; `exists but not used` by a plan-free caller.
- `tests/govkit/launch.test.mjs`, `launch-contract.test.mjs`, `hand-end.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-return.test.mjs`, `hand-shared.mjs`, `models.test.mjs`, `open.test.mjs`, `usage.test.mjs`: tests that pin the surfaces; `exists`.
- Branch `change/simple-work-approved-by-its-item`, `plans/simple-work-approved-by-its-item/plan.md` (512 lines), worktree `.govkit/worktrees/simple-work-approved-by-its-item`: the open change; `exists`.
- Follow-ups listed above, via `bin/govkit follow-up show`: `exists`; `scratch-runs-leave-nothing` is `missing`.
- Records branch, research entries 30, 39, 40, 42, 44, 48: the live Paseo 0.20.1 findings (one launcher seam; no command-line notify; a plain program can ask for the notice through the loopback endpoint, arriving 1-2 s after the end; a child made with the notice is nested under its planner); `exists`.
- dagster-etl (read only): `src/dagster_etl/change/launch.py` (`:40`, `:77`, `:100`-`:127`, `:184`-`:228`), `git.py` (`GitProvider`, `PaseoProvider`), `launches.py`, `sessions.py`, `workers.py`, `card.py`, `capabilities/etl-change-batches.md` (R11 `:143`, R15 `:245`, R20 `:365`, R25 `:450`), records `research.md` entry 4: `exists`; the helpers they call (`.openspec-kit/bin/session-handoff.mjs`, `paseo-workspace.mjs`) are `missing`.

## External sources
- Paseo CLI reference, https://paseo.sh/docs/cli (no date shown), plus local `paseo --version` 0.20.1 and `paseo run --help`, `paseo wait --help`: run, wait, labels, worktree options.
- Claude Code sub-agents, https://code.claude.com/docs/en/sub-agents (no date; version notes per feature): definition, model order, worktree isolation, notice, transcripts, permissions.
- Claude Agent SDK subagents, https://code.claude.com/docs/en/agent-sdk/subagents (no date; version notes inline): `agents` option, `AgentDefinition`, final message only, async launch.
- GitHub Actions reusing workflows, https://docs.github.com/en/actions/using-workflows/reusing-workflows (no date): inputs, outputs, `needs`.
These came back through a summarising fetch, so the quotes are the tool's and not read from the page text by me. None shows a date, so no source here has one.

## What this changes
- The shape of the command (inferred): the caller supplies card file, folder, model and effort, time, title and result file. Govkit starts the worker, asks for the finish notice, sets the timed check, checks the result file exists and is sound, writes the cost line (to its own hand file, not a plan ledger) and closes the session. The caller keeps its own records, approvals, cards, launch list and the `project/<name>` worktree logic.
- Keep it apart from plan-bound `hand`: a new file calling `launch.mjs` and `usage.mjs`. Do not add a mode to `handRun` (preconditions at `hand.mjs:331`-`:362`). This keeps the overlap with the open change to one line in `govkit.mjs`.
- Whether a worktree command is in the same item is a choice for the owner: Paseo itself can make a worktree on a named branch, and etl-change already has `GitProvider`; only the workspace step is lost.
- Order: do not wait on `simple-work-approved-by-its-item`; do take in the Paseo 0.20 launch fault first, or in the same change, since the new command depends on `startWorker`.
- `mark-planner` and the launch-approval setting have no counterpart and are not needed.

## Not checked
- The tests listed were not read in detail.
- The old helper `session-handoff.mjs` was read from git history and not run.
- `capabilities/etl-change-batches.md` was read only at R11, R15, R20, R25 and the scenarios near them.
- Whether `next` and `status` should list plan-free hands, and how a hand file outside a plan would be found by `locateHand`: not designed.
- No live Paseo run was made for this report; the notice behaviour relies on earlier research entries 30, 39, 40, 42.
- The outside pages were read through a summarising fetch, not in full.

## Supersedes
none

---

entry: 72
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: Which govkit surfaces would an SDK for projects' own agent tools expose, how tied is each to govkit's own plan lifecycle, and what do the project-processes item, the old domain-packs idea and the open follow-ups already say?
concerns: sdk-sequence
status: open

## Question
Which repository surfaces relate to this work? Map govkit into the parts a project building its own agent tool would use: (1) the action framework: cards in the action schema, records and templates, routes, findings, the rendering and checking of cards (govkit/bin/framework.mjs, render.mjs, check-cards.mjs, lib/action.mjs, lib/record-cmd.mjs, govkit/cards/, govkit/records/, govkit/preamble/); (2) session orchestration: start, finish notice, timed check, take-in, close, cost (lib/launch.mjs, lib/hand.mjs, lib/usage.mjs, lib/models.mjs), noting that the approved item general-hand-over (records branch items/general-hand-over.md) adds a plan-free hand-over; (3) settings and extension points a project has today (govkit.yaml, lib/config.mjs: per-action rules and reads); (4) distribution: release, install, update, what is the kit's and what the project's (govkit/docs/install-and-update.md, capabilities/distribution.md). For each: what it does, file and line, and how far it is tied to govkit's own plan/change lifecycle (could a project's own process call it without a govkit plan?). Then summarise what the wanted item project-defined-processes (records branch items/project-defined-processes.md), the capability project-processes (in govkit/design.md; it has no file in capabilities/), the old kit's domain-packs idea (legacy/docs/domain-packs.md; ~/Dev/openspec-governance-kit ideas/domain-packs/idea.md and improvements/archive/2026-11-30-domain-packs/, read only) and the follow-ups named in an-sdk-projects-use-to-build-their-own-a-20261209 (`bin/govkit follow-up show <id>`) already propose, and where they agree or conflict.
Decision served: which capability or capabilities the SDK needs (a new one, or project-processes given requirements), which items it divides into, and in what order they can be built.

## Where to look
The repository at main and its records branch; research entries 13 (the domain pack idea), 30, 48 and 71 (cite them; do not redo what they found unless the code has moved). Read only in ~/Dev/openspec-governance-kit.

## Budget and stop
Up to about 60 minutes. Stop when each of the four parts has its surfaces with file and line and a verdict on how tied it is to the plan lifecycle, and the earlier proposals are summarised with their agreements and conflicts.

## Handed to
A research worker (govkit hand --unit research): the answer needs far more files read than this session's limit of three.

---

entry: 73
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: Which hosted projects would build agent tools on the kit, and what would each need from an SDK beyond the general hand-over?
concerns: sdk-sequence
status: open

## Question
Which projects on this host would build their own agent tools or governed processes on govkit, and what would each need? Read only, write nothing in any project. Start with dagster-etl: its etl-change toolkit (src/dagster_etl/change/, capabilities/etl-change-batches.md and its other capabilities, its records branch research entry 4): what it does beyond starting workers (batches, work cards, its own records and approvals, owner stops, checks), and which of those it would rather take from the kit than keep itself. Then the other projects that have govkit installed or used the old kit (list them from ~/Dev and Paseo's projects; research entry 13 named five): does any have an agent tool or process of its own, or a stated wish for one? For each need: whether it belongs to the action framework, to session orchestration, to distribution (versions, updates) or to something else.
Decision served: which items the SDK sequence holds, which come first because a project is waiting on them, and which are speculative.

## Where to look
The hosted projects' repositories and records branches, read only; research entry 13 and this repository's legacy/docs/domain-packs.md for the old overlay that dagster-etl used. No outside reading.

## Budget and stop
Up to about 40 minutes. Stop when each project has a line (needs, or none found) and dagster-etl's needs are each placed in one part with a note on whether it waits on them now.

## Handed to
A research worker (govkit hand --unit research): the answer needs far more files read than this session's limit of three.

---

entry: 74
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: How do established agent SDKs and workflow frameworks divide a public interface for orchestration and for declared workflows, how do they keep it stable across releases, and in what order did they build it?
concerns: sdk-sequence
status: open

## Question
A short look at established practice: how do agent SDKs and workflow frameworks (for example the Claude Agent SDK, the OpenAI Agents SDK, LangGraph, Temporal, GitHub Actions' reusable workflows and composite actions) divide what is public: running and orchestrating workers, declaring a workflow or process of steps with checkpoints and human approval, and storing state or records? How do they keep the public part stable across releases (semantic versions, a stability policy, deprecation notices, a contract test), and is there evidence of the order they grew in (orchestration first, or declared workflows first)? Name three or four patterns with locators and dates, and one or two warnings (what such SDKs regretted making public).
Decision served: how the SDK's capability states its stability promise, how the items are cut, and their order.

## Where to look
Outside: current primary documentation and changelogs, each with its locator and date (openness high, risk middle: a short look at established practice). Inside: research entry 71's outside patterns (cite, do not redo).

## Budget and stop
Up to about 30 minutes. Stop when three or four patterns and their stability policies are named and the order question has an answer or is marked unknown.

## Handed to
A research worker (govkit hand --unit research): the answer needs far more files read than this session's limit of three.

---

entry: 75
kind: report
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
authority: none needed
base: aab88376a
summary: The SDK has two halves with opposite ties to the plan lifecycle: the card format, checker and renderer take a folder and are loose, but running an action, its ledgers and its action list are plan-bound; the launcher and cost functions are caller-shaped while hand.mjs is plan-bound; project settings only add text to five fixed cards; install and update are almost plan-free but ship no docs, tests or release notes. Only dagster-etl is waiting (its etl-change launch waits on the general hand-over); other projects show no agent tool of their own. Outside SDKs keep one stable public layer, mark beta and internal parts, and grew lower layers first.
concerns: sdk-sequence
answers: 1, 2, 3
outcome: answered

## Answer

Observed = read at main (aab88376a; `git log` shows no commit since the base of research entry 71, so its line numbers hold; I re-checked the ones cited below). Inferred = marked "(inferred)". The change `general-hand-over` has a worktree (`.govkit/worktrees/general-hand-over`) at the same commit and no plan file yet, so nothing of it is built.

### Question 1: the four parts, with file and line and how far each is tied to a plan

Tie words: **loose** = a caller outside any plan could call it as it is; **partly** = reusable with a new entry point; **tied** = needs a plan, its branch, its ledger or its five actions.

**Part 1. The action framework (cards, records, routes, findings, checking, rendering).**

| Surface | Where | What it does | Tie |
|---|---|---|---|
| Card format and parser | `govkit/bin/lib/framework.mjs:123` `parse`, `:223` `serialize`; fields `:50`, step types `:52`, route kinds `:83`, `newAction` `:106` | One document model: actions with steps (observe, judge, act, delegate, review), records, routes. | loose: it names no plan; it reads text. |
| Assemble and load | `framework.mjs:467` `assemble(root)`, `:473` `load(root)` | Builds one document from `<root>/preamble`, `cards`, `rules`, `records/README.md` and `config/model-roles.yaml`. | loose in the root (any folder with that shape loads); fixed in the folder names. |
| Schema checks | `framework.mjs:289` `check(doc)`; `govkit/bin/check-cards.mjs:6` takes a root as its first argument | Step labels, route targets, record references, template instructions (`check-cards.mjs:12-27`). | loose. One kit rule is built in: every action's blocked and findings route goes to an action called `planning` (`framework.mjs:99-100` `BLOCKED_TARGET`, `FINDINGS_TARGET`; the default routes are the preamble files `govkit/preamble/blocked-route.md`, `findings-route.md`). A project process would need its own target or the kit's `planning`. |
| Rendering a card | `govkit/bin/render.mjs:10-19` (`--static`, `--whole`, `--stage`, `--standards`); `govkit/bin/lib/render.mjs:74` `renderCard(doc, actionId, kitRoot, options)`, `:116` `wholeCard`, `:15` `templateOf`, `:35` `renderStatic` | Prints a card as an agent sees it. | loose: the kit root is an argument. `renderStatic` writes the always-on rules into the `AGENTS.md` block. |
| Records and templates | `govkit/records/*.md` (9 templates, `README.md` table of record, kind, branch); `govkit/bin/lib/records.mjs:47` `parseLedger`, `:65` `entryDef(kitRoot, record, kind)`, `:157` `newEntry`, `:177` `validateEntry(kitRoot, entry)`; `govkit/bin/record.mjs:10-30` (`check <file>`) | Reads and checks one entry against its template. | partly: the functions take a kit root, but the header keys come from the kit's own `records/header.md` at load (`records.mjs:94-95` `OWN_KIT`, `HEADER_KEYS`) and `record.mjs` always checks against the kit's own folder. |
| Record commands | `govkit/bin/lib/record-cmd.mjs:29-34` (`LEDGER`: kinds map to `plan-ledger`, `governance-ledger`, `research`), `:190` `recordNewRun`, `:559` `recordSubmitRun`, `:601` `gate` | Creates drafts, shows what is missing, refuses an incomplete record (`:615` `gateRefusal`). | tied: the kinds are fixed, and every draft lives under a plan or the intent of one (`record-cmd.mjs:47` `where`). |
| Running an action | `govkit/bin/lib/action.mjs:383` `startRun`, `:786` `routeRun`, `:210` `nextOf`; `:192` `checkAction`; `govkit/bin/lib/paths.mjs:9` `ACTIONS` (five names) | Starts a card on a plan, validates and commits its records, takes the route, opens the next card. | tied: `start` refuses any action not in `ACTIONS` (`action.mjs:196`, "cannot be started by this command"); the target is a plan name; the commit carries `Govkit-Target` trailers; ledgers live at `plans/<name>/ledger.md` on `change/<name>` (`paths.mjs:25-27`); owner approvals are checked against the plan's ratings. |
| Findings, follow-ups, the third-round stop | `govkit/bin/lib/finding.mjs`, `follow-up.mjs`; rules in `govkit/rules/` | One line per finding, settled once. | tied to a plan's ledger (follow-ups are not: they sit on the records branch). |
| Tests that pin it | `tests/govkit/framework.test.mjs`, `render.test.mjs`, `records.test.mjs`, `record.test.mjs` | | `exists`, not shipped (see part 4). |

Verdict part 1 (inferred from the code): the **format, checker and renderer are separable now**, because they take a root folder; the **runtime** (start, record, route, commit, ledger) is wholly plan-bound and has five fixed action names. A project's own process cannot call it without a govkit plan. Making it run a project's own cards needs: an action list that is read from the loaded document and not from `paths.mjs:9`; a target that is not a plan (its own ledger place, not `plans/<name>`); record kinds from templates the project supplies; and a choice about the `planning` target of blocked and findings.

**Part 2. Session orchestration.**

| Step | Where | Tie |
|---|---|---|
| Role, model, effort | `govkit/bin/lib/launch.mjs:18` `resolveRole`; `govkit/bin/lib/models.mjs:164` `resolveModels`, `:26` `LEVELS` (kit, host, project, change, hand-over), `:28` `UNIT_WORKFLOW` | partly: keyed by a workflow name and the plan's ratings; a model and effort given straight by the caller already win (`hand --model/--thinking`). |
| Start | `launch.mjs:139` `startWorker` (workspace, cwd, title, provider, model, thinking, labels, prompt, logFile, child, notify); `:86` `ensureWorkspace`; `:36` `launcherFor` (Paseo or `pi -p`) | loose: caller-shaped arguments, no plan. |
| The host contract | `launch.mjs:294` `OPERATIONS` (start, startNotify, state, lastWords, usage, name, workspace, close, stop, wakeup, ownSession), `:301` `operationsOf`; `tests/govkit/launch-contract.test.mjs` pins it | loose; this is the nearest thing to a documented host interface, and it is documented in `govkit/docs/hand-over.md`, which a release does not hold. |
| Finish notice | `launch.mjs:448` `serviceAddress`, `:461` `createAgentRequest`, `:468` `createWithNotice`; caller found by `:313` `ownSession` | loose. Rests on Paseo's local service (research entries 40, 42; follow-up `ask-paseo-s-makers-for-a-finish-notice-o-20261208` asks Paseo for a command-line form). |
| Timed check | `launch.mjs:374` `wakeTimes`, `:398` `setWakeup`, `:413` `moveWakeup`, `:431` `removeWakeup`; `hand.mjs:780` `rewake`, `:808` `handCheck`, `:820` `checkOne` | machinery loose; the wake prompt and `checkOne` are tied (they tell the session to run `govkit next <plan>`). |
| Take in the result | `hand.mjs:574` `handWait`, `:601` `afterTakeIn`, `:614` `takeIn`, `:509` `resultProblem`, `:39` `normalResult` | tied: it needs the plan's started action, a draft path and a record template. |
| Hand-over proper | `hand.mjs:28` `UNITS` (five fixed units), `:317-318` `hand`/`handRun`, preconditions `:331-362` (`no-launcher`, `not-started`, `worker-out`, `wrong-unit`); `hand.mjs:107` `locateHand`; `:741` `handStop`, `:762` `handAgain` | tied; `stop` and `again` already work by hand id. |
| Close | `launch.mjs:343` `closeSession`, `:354` `stopSession`; `hand.mjs:694` `endHands` | `closeSession` loose; `endHands` ends a plan's hands. |
| Cost | `govkit/bin/lib/usage.mjs:20` `usageLine`, `:21` `parseUsage`, `:27` `costOf`, `:61` `costLine`, `:76` `resultLine`; `launch.mjs:247` `usageOf`, `:260` `workerTimes`; `govkit/config/prices.yaml`; trailers `action.mjs:691` `usageTrailers`; block `complete.mjs:40`, `:46` | functions loose (they work on any session id); the recording (trailers per `Govkit-Target`) and the sum in a plan's `## Cost` are tied. |
| Session memory | `govkit/bin/lib/session.mjs:11-30` (`.govkit/sessions/<session>.json`) | loose; remembers what a session was shown. |
| The command line | `govkit/bin/govkit.mjs:14-47` usage; `--json` exists only for `measure` (`govkit.mjs:18`, `:100`) | The commands are the only entry. No library entry, and no machine-readable output for `hand` today (inferred: a Python caller such as dagster-etl needs one). |

The approved item `general-hand-over` (records branch `items/general-hand-over.md`, entry 1, status wanted) adds a plan-free command for exactly the loose rows above (start, notice, timed check, result file, cost line, close) and states "The hand-over is a documented interface ... a project's code can rely on it from one release to the next, and a change to it is announced in the release." Nothing in the repository today carries either half of that sentence: see part 4. Verdict part 2 (inferred, agrees with entry 71): the launcher, usage and wake-up functions are one reusable seam; `hand.mjs` is not; a plan-free command goes in a new file beside it.

**Part 3. Settings and extension points a project has today.**

- `govkit.yaml`, read at a git ref and never from the working tree: `govkit/bin/lib/config.mjs:12` `TOP` = publication, check, review, actions, models, profiles, intake, planning (entry 13 listed only four of these; the code has moved since); `parseConfig` `:20`, `readConfig` `:112`. Unknown keys are refused (`:27`).
- Extension of a card: `actions.<action>.rules` (one-line strings) and `actions.<action>.read` (paths) only (`config.mjs:12` `ACTION_KEYS`; `:101-108`). They are printed as "## Project rules for this action" by `govkit/bin/lib/inputs.mjs:296` `rulesBlock`, called at `inputs.mjs:428` and `:462`. They add text to a card; they cannot add a step, a route, a record or an action. The action name is not checked against the kit's actions (inferred from `config.mjs:101-108`: any mapping key is accepted).
- Model choice: `models` per role and `profiles` per kit profile (`config.mjs:45-67`), but a project "changes a profile, it does not add one" (`config.mjs:61`); it cannot add a role or a workflow.
- `check` (the command run before a merge), `review`, `intake`, `planning.read_limit`: `config.mjs:70-100`.
- Not extension points: the standards (`govkit/standards/`, read from the kit's folder), record templates, rules, and preamble: all kit files, which `update` refuses to overwrite once edited (`install.mjs`, see part 4).
- Tie: loose (settings are read by ref, no plan needed), but they extend only the five plan-bound cards.

**Part 4. Distribution.**

- Release: `govkit/bin/lib/release.mjs:24` `release` (runs the project's check, tags `govkit-vX.Y.Z`, pushes the tag to `origin`; refuses a commit that already holds a tag), `:17` `nextTag`. The file list is `govkit/install-manifest.txt`: `bin cards records rules standards preamble config design.md install-manifest.txt` (no `docs`, no tests, no audit).
- Install: `govkit/bin/lib/install.mjs:159` `install`, `:86` `readRelease`, `:109` `fetchRelease`, record `govkit/install.json` (`:24` `RECORD`) with the version, source, commit and a sha256 per file and for the launcher; `AGENTS.md` block between markers (`:26-27`, `:72` `withBlock`); launcher `bin/govkit` (`:30` `LAUNCHER_TEXT`).
- Update: `install.mjs:253` `update` (unpacks the release into a temporary folder and runs that release's own `update --apply`), `:267` `applyUpdate`, `:214` `openChanges`, `:228` `bringAlong` (merges the default branch into each open change's branch); `:346` `versionOf`; the sweep `govkit/bin/lib/sweep.mjs:27`.
- Kit's and project's: `govkit/docs/install-and-update.md` ("Which files are the kit's and which are the project's"); `capabilities/distribution.md` R1-R6.
- Tie: **mostly loose**. A project's own process would not touch release or install. The only plan notion is `bringAlong`, which looks at `change/` branches. What does not exist for an SDK: (a) **no documentation ships** (`govkit/docs/` is outside the manifest), so the documented interface that `general-hand-over` promises has no place in a release; (b) **no tests ship**, so a project cannot run the contract test; (c) **no release notes or compatibility record**: `release.mjs` writes a tag and prints; neither `release.mjs` nor `install.mjs` mentions notes, a changelog or a compatibility check (grep found none); (d) **no seam for a project's own files inside the kit's folders**: an edited kit file makes `update` refuse (`capabilities/distribution.md` R3, "A kit file was edited in the project"), so a project's process cards, templates and rules must live outside `govkit/`, and the manifest and the update have no named project-owned folder for them; (e) the item `project-defined-processes` wants "an update says whether a project's process still fits": nothing here does that.

### The earlier proposals and how they agree and conflict

**1. Wanted item `project-defined-processes`** (records branch `items/project-defined-processes.md`, entry 1, 2026-12-06, status wanted; capability `project-processes`, which has a purpose on the records branch, `capabilities/project-processes/purpose.md`, and no file in `capabilities/`; named in `govkit/design.md:107`). Observed content: a project declares a process (steps, what each must record, where it stops for the owner); the kit runs it "with the same guarantees as its own actions"; a project adds and never changes the kit's own parts; an update says whether the process still fits. Four scenarios: process is run (the kit gives each step, creates the records and refuses to go on while one is incomplete), the owner's stops, the kit's own parts untouched, the kit is updated. Not included: moving dagster-etl, and the design ("decided when this item is planned"). Depends on `release-install-update`. Scope: the action-framework half only; it says nothing of session orchestration, cost, hand-overs or an interface promise.

**2. The old kit's domain packs** (`legacy/docs/domain-packs.md`, recorded 2026-10-27 as "not accepted design"; `~/Dev/openspec-governance-kit/ideas/domain-packs/idea.md`, intent approved 2026-11-30, route "left for now"; `improvements/archive/2026-11-30-domain-packs/disposition.md` (Adopted, destination the cutover change) and `improvement.md`). Observed content: a **core** (action schema, pathway, ledgers, generic rules) and **packs**; a pack "adds and binds, never edits"; a pack contract written first, as one governed change; a checker that a pack redeclares no core id; authority by surface (several stakeholders each owning part of a record); the pack pins a core version; a pilot pack for dagster-etl "applying that to an ETL domain" and "its own cards, tooling, and session and routing rules"; open questions on standards as specs, authority granularity, one repository or two. Interim overlay (entry 13): a `.osgk/pack.yaml` bindings table, five rules including "only stable surfaces" and "pinned kit version", never built.

**3. The follow-up `an-sdk-projects-use-to-build-their-own-a-20261209`** (follow-up, status open, for: new capability; owner's words quoted in it: "keep this item small but build it as the SDK's first piece, and record the SDK as a follow-up of its own"). It proposes one capability, scoped after `general-hand-over` sets the first interface, covering: which parts are public, how they are versioned across releases, how a project declares a process (`project-defined-processes`), and which host adapters it offers. Its named neighbours:
- `several-research-workers-can-be-out-for-20261208` (open, for sessions): several workers out for one plan; today refused at `hand.mjs:335-362` (`worker-out`). A plan-free hand-over would sit beside this limit.
- `for-simple-work-main-session-executor-me-20261208` (open, for new capability): the main session starts the executor as a sub-agent without opening a workspace. Session shape, not the framework.
- `ask-paseo-s-makers-for-a-finish-notice-o-20261208` (open, for sessions): the notice depends on Paseo's local service, "open only while no daemon password is set"; a risk to the public hand-over.
- `hand-over-and-cost-recording-work-only-u-20261204` (open, for new capability): launch and cost only under Paseo or pi; the host adapter question.
- `an-escalation-ladder-and-an-inbox-where-20261207` (open, for execution): where a blocked worker turns and one place the owner sees what waits; an owner-stop feature that a project process would also want.
- `the-scratch-trial-becomes-a-tool-one-com-20261207` (open, for new capability): "the method ships with the kit so a hosted project can try its own rules"; a testing aid for a project's process.
- `a-code-design-standard-ownership-of-stat-20261207` (open, for new capability): "replaceable interfaces" in a code standard, so a public-interface standard has a possible home there.

**Where they agree.** (a) The action framework is the part a project wants to reuse and it must "add and bind, never edit" (the item's scenario "The kit's own parts" and the pack rule). (b) A project process needs its own records and owner stops under the same completeness guarantee (item scenarios; pack "ledgers and header transfer unchanged"). (c) Versioning matters: the pack "pins a core version", the item has "an update says whether a project's process still fits", the SDK follow-up has "versioned across releases", `general-hand-over` has "a change is announced in the release". (d) dagster-etl is the first user in every one of them. (e) What does not transfer is the verification part and the worker profiles; govkit's profiles are fixed to six names (`config.mjs:61`), consistent with the pack idea that profiles are a pack's own.

**Where they conflict or differ.**
1. **Scope:** the item and the packs cover the framework half only; the SDK follow-up adds session orchestration and a stability promise, and `general-hand-over` already builds the orchestration half first. The item `project-defined-processes` does not mention hand-overs at all, so the capability `project-processes` (purpose: "a project adds its own repeatable, governed process") does not cover orchestration; either the SDK is a new capability or `project-processes` is widened (the owner decides; see "What this changes").
2. **Order:** the packs idea built the contract first ("design the pack contract in the core ... before the first pack is started") and left the pilot for later; `general-hand-over` builds the orchestration interface first and the process declaration after. These do not collide, but the pack idea assumed a contract is written before use, whereas the first public interface is now written by building one use.
3. **Authority by surface** (several owners of parts of a record) is in the pack idea only; neither the item nor the follow-up has it; govkit's rules assume one owner (rule 1 of the always-on rules). Unresolved and not needed by dagster-etl (inferred).
4. **Where the process lives:** the pack idea put a pack as a hosted project outside the kit; the item says "the kit runs that process" and "the design is decided when this item is planned"; the SDK follow-up speaks of "how a project declares a process". They do not agree on whether a process is a folder of cards in the project (part 4(d) above shows `update` refuses edits inside `govkit/`, so it cannot be inside the kit's folders) or something the kit's commands load by name.
5. **Domain scope:** the packs idea targeted non-software domains (a donor report) with authority by surface; the item's example is a data change with fixed steps, and nothing in the hosted projects asks for a non-software domain today (question 2).
6. **Authority of the old idea:** it was "left for now" at its intent and never adopted in govkit (research entry 13: nothing about packs on this repository's records branch). The item is the only approved want here.

Confidence: high on the code lines (re-read at the same commit as entry 71; the line numbers I cite from `config.mjs`, `framework.mjs`, `paths.mjs`, `action.mjs`, `install.mjs`, `release.mjs` were read in this session). Medium on the plan-bound verdict for the command `start` (read at `action.mjs:192-202` and the `ACTIONS` uses, not traced through all 1510 lines).

### Question 2: which projects would build agent tools on the kit, and what each needs

Projects with govkit installed (all `govkit-v0.1.8`, from `govkit/install.json`): `dagster-etl`, `adr-delivery`, `adr-production`, `arbor-docs-library`, `paseo-remote-exec`, `test-offload` (six; entry 13 named five on the old kit, and `arbor-docs-library` is new). Others under `~/Dev`: `openspec-governance-kit` (old kit source), `osgk-minimal` (this repository), `alpha-notes`, `discretionary-funds`, `lanyard`, `vps-infra`, `reporting-standards` (Paseo lists it; no git) have no govkit. I read each project's records branch (items and follow-ups, searched for govkit, hand-over, worker, launch, workflow, SDK, escalation) and top folder; nothing was written in any project.

| Project | Own agent tool or process? | Stated wish for one | Needs from an SDK |
|---|---|---|---|
| `dagster-etl` | Yes: `etl-change`, 14 commands, `src/dagster_etl/change/` (about 14,750 lines, 50 modules) | Yes: kit follow-up `a-general-hand-over-a-project-s-own-tool-20261208`; its plan `repair-checks-after-move` (plans/repair-checks-after-move/plan.md:70) says "Moving `etl-change` off the old kit: it waits for a general hand-over in govkit"; its own follow-up `first-govkit-change-after-the-move-move-20261208` (owner: "yes") names the launch and worktree start | see below |
| `adr-delivery` | No tool found; staff-facing release app and flow. One records item set: follow-ups about report wording and test recipients (not about agents) | none found | none found |
| `adr-production` | No; recipient-list and package QA code | none found | none found |
| `paseo-remote-exec` | It is itself an agent tool (MCP server, Windows plugin, Pi approval extension), but not a governed process on the kit | Follow-up `make-change-approval-recognise-a-govkit-20261207` (owner: "Yes to all"): its Pi extension grants "allow for this change" only for `openspec/changes/<name>/`; govkit keeps plans at `plans/<name>/` | A stable, documented place and name for "an active change" (the plan layout, `paths.mjs:25-27`) that a host extension can read. Belongs to the framework's public layout and to distribution (a promise about paths), not to orchestration. Not blocking anything it does today. |
| `test-offload` | It is a tool (`remote-test`), used by agents, not built on the kit | none found (follow-ups are about the old kit wording and speed) | none found |
| `arbor-docs-library` | Wanted pipelines run by agents and models: items `ocr-ladder-escalation` (cheap OCR escalating to stronger rungs on thresholds set from checked pages), `classify-documents-and-key-facts`, `library-search-and-agent-access` (read-only agent access to captured text) | No wish to build on the kit; the escalation is a processing ladder inside the project's own code | none found; speculative: if the owner later wants its capture runs governed with owner stops, a project process would apply (inferred) |
| `test`-only or no kit (`alpha-notes`, `discretionary-funds`, `lanyard`, `vps-infra`, `reporting-standards`) | none governed; `vps-infra` is the sign-in gateway for services | none | none found |

**dagster-etl's `etl-change`, beyond starting workers** (read at master 40ccdcbae; its records research entries 3 and 4, both withdrawn on 2026-12-08, and entry 71 here):
- Code: `src/dagster_etl/change/` (`batch.py`, `card.py`, `job.py`, `launch.py`, `launches.py`, `ledger.py`, `plan.py`, `prepare.py`, `verify.py`, `report.py`, `sessions.py`, `workers.py`, `git.py` and others); skill `.agents/skills/change-etl/SKILL.md` (14 commands: start, prepare, verify, graph, next, status, log, launch, sessions, report, capture, reads, compare, prune).
- Its requirements (capabilities `etl-change-batches` R1-R27, `etl-change-inputs` R1-R17, `etl-change-proof` R1-R19, `etl-change-rules` R1-R25; 1,503 lines). What each part does and where it would sit:

| etl-change need | Where in etl-change | Part of the SDK | Does dagster-etl wait on it now? |
|---|---|---|---|
| Start a worker or reviewer on a card in a folder, model and effort, with a session id back | `launch.py:100-127`, R11 (`etl-change-batches.md:143`) | session orchestration (the general hand-over) | **Yes.** The old helper is gone; `launch` fails hard (entry 4 of its research). |
| Be told when it ends, and a timed check | R20 (return to the planner), the card's return step (`card.py` `return_block`) | session orchestration (notice, timed check) | **Yes**, with the start. |
| Result file and a cost line | the batch note and `report.md` | session orchestration (result file, `usage.mjs`) | **Yes**; cost line is new for it. |
| Close the worker's session by id | R12, R13, `sessions.py`, `workers.py` | session orchestration (close) | **Yes** (today `workers.py` calls `paseo` itself, which works). |
| A worktree on `project/<name>` | `git.py` `PaseoProvider` (calls the removed `paseo-workspace.mjs`), `GitProvider` | not in the first hand-over (item `general-hand-over` "Not included"); host adapter or its own code | Only the Paseo workspace step is lost; `GitProvider` still works (entry 71). Does not block. |
| Planner mark and the launch-approval setting | R25, `launch.py:77` | none; the kit has no counterpart and says none is needed | No. |
| Batches, jobs, checklist, `next`, `status`, dependency graph | R1-R7, R14 | the framework only if the owner wants it re-expressed as a project process (inferred); today it is the project's own code | No. Not asked for. |
| Work cards, project lessons into every card | R15, R16, `card.py` | the framework (a card is a step list; govkit cards are the same idea) | No; it keeps its own cards. |
| Its own records: `launches/<time>.json`, ledger lines, `report.md`, `project.yaml` | R9, R10, R18, R22 | the framework (records and completeness), if a project process is built | No. |
| Owner approvals and stops: plan approved once; "contact the owner only where needed"; owner words quoted at launch | R9 (`etl-change-rules.md:121`), R11 scenarios (`:149-160`) | the framework (owner stops with the owner's words recorded) | No. |
| Proof, frozen inputs, comparator, checks | `etl-change-proof`, `etl-change-inputs` | none: domain code | No. |

So dagster-etl would take from the kit, in order: the hand-over (the whole of its present block), then, only if the owner chooses, the process framework for its batch cards, records and owner stops. It keeps its batches and proofs. Entry 13 had listed what a framework would have to offer for it to express etl-change as a process (job and batch below a task, machine proofs frozen before work, project-specific actions with their own refusals, project record layouts, a project check that varies per task); I did not re-derive it. I found no statement from dagster-etl or the owner that it wants to move the batch process itself onto the kit: its plan says only that "moving etl-change off the old kit" waits for the hand-over, and the item `project-defined-processes` says "Moving dagster-etl's ETL change onto it: that is dagster-etl's own work."

Limits: dagster-etl's records branch last changed at 02:09 UTC today (a follow-up); I did not read its 68 follow-ups beyond a keyword filter. The projects' working trees were not searched beyond top folders and AGENTS.md headers; no tool of `adr-*` could be hidden in `src/` or `scripts/` that I did not open.

### Question 3: how established agent SDKs divide and stabilise their public interface, and in what order they grew

Every source below was fetched or searched on 2026-12-09; most pages show no calendar date, which I state each time. Entry 71's outside patterns (Paseo CLI, Claude Code sub-agents, GitHub reusable workflows' named inputs and outputs) are cited, not redone.

**Four patterns**

1. **One stable layer, with named tiers for the rest** (LangChain/LangGraph, versioning page https://docs.langchain.com/oss/python/versioning, no date shown). "Our OSS version numbers follow the format: MAJOR.MINOR.PATCH, as defined by Semantic Versioning." "We maintain backward compatibility for stable features and only introduce breaking changes in major releases." Tiers: stable (no prefix), `beta` ("safe for production use but may require small adjustments"), `alpha` ("experimental and subject to significant changes"), internal (leading `_`, "may change"); deprecated APIs "will be removed in future major releases" with the removal version given "when possible"; previous major version gets security and critical fixes "for 12 months after the next major release". Release announcement: "LangChain and LangGraph Agent Frameworks Reach v1.0 Milestones", https://www.langchain.com/blog/langchain-langgraph-1dot0 (alpha announced 2025-09-02, release posts of 2025-10-22 via search results; the page itself shows no date): "no breaking changes until 2.0".
2. **A pre-1.0 version rule with a beta carve-out** (OpenAI Agents SDK, changelog https://openai.github.io/openai-agents-python/release/, no date shown, latest listed version 0.22.0). "The project follows a slightly modified version of semantic versioning using the form 0.Y.Z." Minor versions are for "breaking changes to any public interfaces that are not marked as beta"; patch versions cover bug fixes, features, "Changes to private interfaces" and "Updates to beta features". "If you don't want breaking changes, we recommend pinning to 0.0.x versions." No deprecation period is stated.
3. **A stability level per feature, not per package** (Temporal, https://docs.temporal.io/evaluate/product-release-stages, last-updated 2026-10-15). Pre-release: "Experimental; API is subject to change"; Public Preview: "API breaking changes are kept to a minimum"; General Availability: "API is stable"; "There may be exceptions for different features ... Any variation will be documented." Temporal also keeps a second contract that is not an API: workflow code must be deterministic on replay, and a change that breaks replay needs a versioning method (https://docs.temporal.io/develop/typescript/workflows/versioning, no date): "If you make a change to your Workflow code that would cause non-deterministic behavior on Replay, you'll need to use one of our Versioning methods". Server releases follow Semantic Versioning, and "All SDK versions support all server versions" (https://docs.temporal.io/temporal-service/temporal-server, no date). Relevance (inferred): a declared process of steps with stored records is a compatibility surface by itself, apart from the code.
4. **Declared composition with a pin and a ceiling** (GitHub Actions reusable workflows, https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows, no date). Named `inputs`, `secrets` and `outputs`; "Using the commit SHA is the safest option for stability and security"; a reference may be a SHA, a release tag or a branch; "a maximum of ten levels of workflows"; "permissions can only be maintained or reduced—not elevated—throughout the chain". Matches the item's "adds to the kit and never changes the kit's own parts". Reusable workflows reached general availability on 2021-11-24 (GitHub changelog https://github.blog/changelog/month/11-2021/; GitHub blog post dated 2021-11-29).

(The Claude Agent SDK overview, https://code.claude.com/docs/en/agent-sdk/overview, no date, divides what it offers into built-in tools, subagents, hooks, MCP, permissions and sessions, links plugins ("Package skills, agents, hooks, and MCP servers"), and states no stability policy; its migration guide, https://code.claude.com/docs/en/agent-sdk/migration-guide, no date, says "v0.1.0 introduces breaking changes", and the settings default was "briefly changed in v0.1.0 to load no filesystem settings and then reverted".)

**Order of growth.** Evidence found, all about lower layers before declared ones:
- LangGraph: announced 2024-01-17 as "module built on top of LangChain to better enable creation of cyclical graphs, often needed for agent runtimes" (https://www.langchain.com/blog/langgraph, via search result), i.e. the run loop; the declared high-level agent (`create_agent` on the LangGraph runtime) came with LangChain 1.0, 2025-10-22, with the earlier `create_react_agent` prebuilt deprecated.
- OpenAI: Assistants API (hosted state) first; on 2025-03-11 the Responses API and the Agents SDK ("the Agents SDK is having multiple of those atomic units work together"); the Assistants API "was officially sunset on August 26, 2026" (https://openai.com/index/new-tools-for-building-agents/, 2025-03-11; https://platform.openai.com/docs/assistants/migration, no date).
- Claude: Claude Code SDK renamed to Claude Agent SDK, article dated 2025-09-29 (https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk), with subagents and hooks added to the SDK later.
- GitHub Actions: actions and steps (and YAML composite actions) came before reusable workflows (beta in 2021, general availability 2021-11-24).
- Temporal: **unknown**; I did not find a source on whether activities or workflows came first. I make no claim.
So the pattern in what I found (inferred): the run loop or single unit is built and exposed first, declared composition of units later, and the stability promise (version 1.0) came after the lower layer had been used. Nothing found shows a declared-workflow-first SDK.

**Two warnings**
1. **A broad surface regretted.** LangChain 1.0: "LangChain's abstractions were sometimes too heavy, the package surface area had grown unwieldy"; it "reduces package scope to essential abstractions. Legacy functionality moves to langchain-classic" (https://www.langchain.com/blog/langchain-langgraph-1dot0, no date shown on the page). The cost of a wide public surface is a legacy package to keep alive.
2. **A public mechanism regretted and hard to remove.** GitHub deprecated the `save-state` and `set-output` workflow commands for an injection risk ("To avoid untrusted logged data to use save-state and set-output ... we have introduced a new set of environment files"); the removal planned for 2023-05-31 was postponed twice: "Given the number of impacted customers we are postponing the removal" and, on 2023-07-24, "Our telemetry shows significant usage of these commands so we have decided to postpone the removal" (https://github.blog/changelog/2022-10-11-github-actions-deprecating-save-state-and-set-output-commands/). Also a hosted-state API replaced by a different one: the OpenAI Assistants API (threads and runs) sunset 2026-08-26, mapping threads to conversations and runs to responses, and a Ruby binding removed in SDK 1.0. Lesson (inferred): what is public is used, and a public command or file whose meaning outlives its design is expensive to retire.

Not answered by the pages: how long a deprecated item stays (OpenAI and Claude pages state no period; LangChain says "12 months" of support for the prior major version; Temporal states none), and whether any of them runs a contract test on its public interface (none of the fetched pages says so). I did not find evidence of a contract test in these sources; govkit already has one for the host operations (`tests/govkit/launch-contract.test.mjs`).

Confidence: pattern and quote facts high for the cited pages as returned by the fetch tool; medium on the order of growth because it rests on announcements, not on commit histories; the fetch tool summarised the pages, so quotes are the tool's extraction, not a reading by me of the whole page text.

## Repository surfaces
- `govkit/bin/lib/framework.mjs` (474 lines; `parse` :123, `check` :289, `BLOCKED_TARGET` :99, `assemble` :467, `load` :473): card model and checker; loose, takes a root; `exists`.
- `govkit/bin/check-cards.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/render.mjs` (:15, :35, :74, :116): checking and rendering a card; loose; `exists`.
- `govkit/cards/` (6 cards), `govkit/records/` (9 templates and `README.md`), `govkit/preamble/` (2), `govkit/rules/`, `govkit/standards/`: the format a project would imitate; `exists`.
- `govkit/bin/lib/records.mjs` (:47, :65, :94-95, :157, :177), `govkit/bin/record.mjs`: record reading and validating; partly loose (own kit's header keys); `exists`.
- `govkit/bin/lib/record-cmd.mjs` (:29-34, :190, :559, :601), `govkit/bin/lib/action.mjs` (:192-202, :210, :383, :786), `govkit/bin/lib/paths.mjs` (:9, :25-27): running an action; plan-bound; `exists`. A runner for a project's own process is `missing`.
- `govkit/bin/lib/launch.mjs` (:18, :36, :86, :139, :247, :260, :294, :301, :313, :343, :354, :374-431, :448-468): the launcher seam; loose; `exists`.
- `govkit/bin/lib/hand.mjs` (:28, :107, :317-362, :509, :574-662, :694, :741, :762, :780-889): plan-bound hand-over; `exists`. A plan-free hand-over: `missing` (item `general-hand-over`).
- `govkit/bin/lib/usage.mjs` (:20-82), `govkit/bin/lib/models.mjs` (:26-28, :164), `govkit/config/prices.yaml`: cost and model choice; functions loose, recording plan-bound; `exists`.
- `govkit/bin/lib/session.mjs`: session memory; `exists`.
- `govkit/bin/govkit.mjs` (:14-47, :51, :100): command line; only `measure` has `--json`; `exists`. A library entry or a stable machine-readable output: `missing`.
- `govkit/bin/lib/config.mjs` (:12, :20-112), `govkit/bin/lib/inputs.mjs` (:296, :428, :462), `govkit.yaml`: settings and the per-action rules and reads; `exists`. A way to add an action, step, route or record: `missing`.
- `govkit/bin/lib/install.mjs`, `release.mjs`, `sweep.mjs`, `govkit/install-manifest.txt`, `govkit/docs/install-and-update.md`, `capabilities/distribution.md` (R1-R6): distribution; `exists`. Shipped documentation, shipped tests, release notes, a compatibility check for a project's own process: `missing`.
- `govkit/docs/hand-over.md`: the only description of the launcher's operations and the host without Paseo; not in the release; `exists but not used` by a project.
- `tests/govkit/launch-contract.test.mjs`, `launch.test.mjs`, `framework.test.mjs`, `render.test.mjs`, `records.test.mjs`, `install.test.mjs`, `release.test.mjs`, `sweep.test.mjs`: pins; `exists`, not shipped.
- `govkit/design.md:107` (project-processes row), records branch `capabilities/project-processes/purpose.md`, `items/project-defined-processes.md`, `items/general-hand-over.md`: the wanted and approved items; `exists`. `capabilities/project-processes.md`: `missing`.
- `legacy/docs/domain-packs.md`; `~/Dev/openspec-governance-kit/ideas/domain-packs/idea.md`, `improvements/archive/2026-11-30-domain-packs/disposition.md`, `improvement.md` (read only): `exists`, not taken up by govkit.
- Follow-ups read: the seven named in `an-sdk-projects-use-to-build-their-own-a-20261209` (all `open`); `exists`.
- Research entries 13 (install and update, old kit, packs, dagster-etl), 30 (launcher seam), 48 (sessions and placement), 71 (plan-free hand-over): cited; entry 13's statements that govkit "has no install or update command yet" and that `config.mjs` reads four settings are out of date; `exists`.
- `.govkit/worktrees/general-hand-over` and branch `change/general-hand-over`: at the base commit, no plan file; `exists`.
- Hosted projects, read only: `~/Dev/dagster-etl` (`src/dagster_etl/change/`, `capabilities/etl-change-*.md`, `.agents/skills/change-etl/SKILL.md`, `plans/repair-checks-after-move/plan.md:70`, records branch `research.md` entries 3 and 4 (withdrawn) and follow-ups `first-govkit-change-after-the-move-move-20261208`, `p2-after-a-launch-is-killed-closed-or-di-20261208`, `s3-cut-only-the-launch-and-network-check-20261208`); `~/Dev/arbor-docs-library` (records items `ocr-ladder-escalation`, `classify-documents-and-key-facts`, `library-search-and-agent-access`, `capture-priority-documents`); `~/Dev/paseo-remote-exec` (follow-up `make-change-approval-recognise-a-govkit-20261207`); `~/Dev/adr-delivery`, `adr-production`, `test-offload` (records items and follow-ups, filtered by keyword); `exists`.

## External sources
- OpenAI Agents SDK changelog, https://openai.github.io/openai-agents-python/release/ (no date; latest 0.22.0): 0.Y.Z rule, beta carve-out, private-interface rule.
- LangChain versioning, https://docs.langchain.com/oss/python/versioning (no date): semver, tiers, deprecation, 12-month support, pre-1.0 package note.
- What's new in LangGraph v1, https://docs.langchain.com/oss/python/releases/langgraph-v1 (no date): "stability-focused release for the agent runtime", `create_react_agent` deprecated.
- LangChain and LangGraph reach v1.0, https://www.langchain.com/blog/langchain-langgraph-1dot0 (the page shows no date; search results give 2025-10-22); "no breaking changes until 2.0"; surface reduced, `langchain-classic`.
- LangGraph introduction, https://www.langchain.com/blog/langgraph (2024-01-17, from a search result excerpt only).
- Temporal product release stages, https://docs.temporal.io/evaluate/product-release-stages (last-updated 2026-10-15); Temporal versioning, https://docs.temporal.io/develop/typescript/workflows/versioning; Temporal Server versions, https://docs.temporal.io/temporal-service/temporal-server (both no date; from search excerpts).
- GitHub Actions reuse workflows, https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows (no date); GitHub changelog Nov 2021, https://github.blog/changelog/month/11-2021/ (2021-11-24 general availability); set-output deprecation, https://github.blog/changelog/2022-10-11-github-actions-deprecating-save-state-and-set-output-commands/ (2022-10-11, update 2023-07-24).
- Claude Agent SDK overview and migration guide, https://code.claude.com/docs/en/agent-sdk/overview and .../migration-guide (no date); announcement article https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk (2025-09-29, from a search result).
- OpenAI, New tools for building agents, https://openai.com/index/new-tools-for-building-agents/ (2025-03-11, search result); Assistants migration, https://platform.openai.com/docs/assistants/migration (no date; sunset 2026-08-26).
- Entry 71's patterns cited, not redone: Paseo CLI https://paseo.sh/docs/cli, Claude Code sub-agents https://code.claude.com/docs/en/sub-agents, GitHub reusable workflows https://docs.github.com/en/actions/using-workflows/reusing-workflows.
- Options found for the SDK's shape (no source decides this): see "What this changes".

## What this changes
These are what the answers rule in or out; the owner and the planner decide.

- **One capability or two (inferred).** `project-processes` as worded covers the framework half only. The orchestration half (hand-over, notice, timed check, cost, close) and the stability promise do not fit its purpose ("how a project adds its own repeatable, governed process"). The records support: either a new capability for the SDK (the interface, its versioning and host adapters, with `project-processes` kept for the framework half and its requirements), or `project-processes` widened. The follow-up asks for a capability of its own; nothing found contradicts it. A promise of stability applies to both halves and to the plan layout (the paseo-remote-exec follow-up: the plans folder layout), so it fits a capability that spans them.
- **Items, in the order that the code and the waiting project allow (inferred):**
  1. `general-hand-over` (approved): the orchestration seam; dagster-etl is waiting on it. Its promise of "a documented interface ... announced in the release" has no home today: docs, tests and release notes are not in a release (part 4). The first piece of the SDK therefore also needs a small distribution piece: which documents and which contract test a release holds, and where a change is announced. That is either part of this item or the first SDK item (the owner's choice).
  2. A stability statement for the SDK's public surface: which commands, files and layouts are public (the launcher operations at `launch.mjs:294`, the new hand-over command, `govkit/install.json`, `plans/<name>/` and `govkit.yaml` keys), tiers (stable, beta, internal as LangChain and OpenAI name them), a notice in the release, and a contract test that ships. Patterns 1 to 3 above give the shape.
  3. Machine-readable output for the commands a project's code calls (only `measure` has `--json` today); needed by dagster-etl in Python (inferred).
  4. `project-defined-processes` (approved): the runtime is plan-bound and has five fixed action names, so this is the largest change; dagster-etl does not wait on it, and its own item says moving etl-change is its own work. It should come after the interface is stated (2), because a declared process is a second compatibility surface (Temporal's replay contract; the pack idea's "pin a core version").
  5. Update says whether a project's process still fits (item scenario; part 4(e)); depends on 4.
  6. Speculative: authority by surface and non-software domains (packs idea); several workers out at once (follow-up `several-research-workers-can-be-out-for-20261208`); a host adapter beyond Paseo and `pi` (`hand-over-and-cost-recording-work-only-u-20261204`); a shipped scratch-trial tool; an escalation ladder and inbox. No hosted project asks for these now.
- **Order argument (inferred):** every outside SDK found grew the run loop or the single unit first and the declared composition later, and promised stability after use; this agrees with building the hand-over first. It also warns against a wide first public surface (the LangChain 1.0 reduction) and against a promise on a thing already in use that cannot be retired (the GitHub `set-output` postponements).
- **Conflicts for the owner to settle at planning:** where a project's own process lives (outside `govkit/`, since `update` refuses edits inside it, `capabilities/distribution.md` R3); the `planning` target of every blocked and findings route (`framework.mjs:99-100`); whether the SDK's public surface is the command line only (what dagster-etl, in Python, can use) or also the Node modules.
- **Two kit defects noticed, not fixed here:** (a) entry 13's gap that `.govkit/` is ignored only by `.git/info/exclude` is closed for projects by the install (`install.mjs:24` `IGNORE`); I did not check this repository itself. (b) `config.mjs` accepts an `actions.<name>` for an action that does not exist (inferred from the loop at `:101-108`; not run). Offer as follow-ups if the owner wants them: `- an actions key naming no kit action is accepted silently by govkit.yaml · why: a typo in a project rule is never printed · seen: config.mjs:101-108, read not run · for: distribution`.

## Not checked
- The kit's own code beyond the lines named; `action.mjs` (1,510 lines) was not read through, only its entry points and the `ACTIONS` uses; no test was run; no live Paseo run.
- The `change/simple-work-approved-by-its-item` plan and its overlap (done in entry 71).
- Whether the cards and rules hard-code kit names in text that a project's process would reuse (for example `govkit rule ...` calls in `ruleCalls` at `framework.mjs:68`); only the code was read.
- Hosted projects: `adr-delivery`, `adr-production`, `test-offload` and `paseo-remote-exec` source trees were not searched beyond folder names and the records branch keyword filter; the records of dagster-etl (68 follow-ups) were filtered by keyword only; `capabilities/etl-change-*.md` were read by requirement headings and R9, R11, R12, R13 (not R15-R27 in full); the contents of etl-change's modules were not read beyond what entries 4 and 71 report.
- Outside: pages came through a summarising fetch (so quotes are the tool's extraction); no source for Temporal's order of growth or for a contract test on any SDK's public interface; Claude Agent SDK changelogs (TypeScript and Python CHANGELOG.md on GitHub) were not read; GitHub composite actions' own documentation was not fetched (dates come from the changelog); LangChain's separate release-policy page was not fetched.
- The owner's wishes: nothing said in this session or by the projects beyond what the records quote.

## Supersedes
none. Entry 13's statements that govkit "has no install or update command yet" and that `govkit.yaml` has four settings are out of date (install, update, release and sweep exist at v0.1.8; the settings are eight); that is a change in the code, not an overturned finding.

---

entry: 76
kind: question
record: research
action: planning
route: plan written
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: aab88376a
summary: Why does the kit's worker start fail on this host's Paseo, by which call path, and what change makes it start in the folder it is given?
concerns: general-hand-over
status: open

## Question
The follow-up worker-launch-fails-with-paseo-0-20-it-p-20261209 says `startWorker` (govkit/bin/lib/launch.mjs:139) threw Paseo's stderr notes ("Warning: --background (-d) is deprecated. Use --no-wait instead.", "Using workspace wks_…") and started no agent, and that `paseo run --no-wait` by hand ignored `--cwd`. Research entries 40 and 42 started workers with the finish notice through the loopback endpoint on 0.20.1 without this fault. Say, with file and line: which call path the kit takes to start a worker today (the plain `paseo run` command, the loopback create request with the notice, or both, and when each is chosen); which flags it passes; how `run` (launch.mjs:71) treats stderr and exit codes; which Paseo version is installed now (`paseo --version`) and what its `run --help` and create request accept for the folder, the workspace and the background mark. Then try it live with throwaway sessions in a scratch folder under /tmp (at most 4 sessions, archived after): start one worker by the kit's own call as it stands, and one with the smallest change that you think fixes it, and say for each whether it started, in which folder it ran (`pwd` in its first reply), whether the finish notice reached the calling session, and what Paseo printed on stderr. Name the tests that pin the launcher's arguments and stderr handling (tests/govkit/launch.test.mjs, launch-contract.test.mjs).
Decision served: the exact repair to the launcher that the plan's tasks make (flags, stderr handling, folder), and whether the repair also settles the open follow-up the-kit-omits-the-background-mark-so-a-w-20261208 or stays apart from it.

## Where to look
The repository at the current main (govkit/bin/lib/launch.mjs, hand.mjs where it calls startWorker, tests/govkit/launch*.test.mjs), research entries 30, 40, 42 and 44 (cite, do not redo), the local `paseo` command's help and version, and live trials on this host's Paseo with throwaway sessions only. No outside reading beyond Paseo's own help and https://paseo.sh/docs/cli if the help is unclear. Touch no session, workspace or project that you did not start.

## Budget and stop
Up to about 40 minutes and 4 throwaway sessions. Stop when the failing call path and a repair that starts a worker in the given folder with the notice are both observed, or when the budget is spent; say which.

## Handed to
A research worker (govkit hand --unit research): it needs live trials and more files than this session's limit of three.

---

entry: 77
kind: question
record: research
action: planning
route: plan written
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: aab88376a
summary: Where would a hand-over outside any plan keep its state so that wait, stop and again find it by id, what would next and status do with it, and how does a release tell projects that a command's interface changed?
concerns: general-hand-over
status: open

## Question
Research entry 71 found that `hand wait`, `hand stop` and `hand again` work by hand id through `locateHand` (govkit/bin/lib/hand.mjs:107), but did not say where a hand file outside any plan would live or how it would be found. Say, with file and line: (1) where the kit writes a hand's state today (the hand file, `hand.json`, the drafts folder, the timed-check prompt at hand.mjs:631 and :358-:362) and how `locateHand`, `handWait`, `handStop`, `rewake`, `handCheck`/`checkOne`, `next` (action.mjs `nextOf`) and `status` (hand.mjs:889) find hands; what each would do if it met a hand that belongs to no plan, and the smallest place for such a hand's state (for example a folder under the git common directory, or beside the result file the caller names) that all of them could find from the caller's folder, which may be another repository than the kit's. (2) Whether the kit is run from another project's folder at all today (how `bin/govkit` and an installed project's launcher find the kit and the repository), so that dagster-etl's tool can call the command from its own worktree. (3) How a release says what changed today: `govkit release`, any release notes or changelog file, `govkit/docs/install-and-update.md`; is there a place where a change to a command's interface would be announced, and does any test pin a command's options or output lines as a contract (launch-contract.test.mjs and others). (4) What the worker's prompt holds today for a kit worker (the worker card, the packet), and what a plan-free worker given only the caller's card would lack, such as the instruction to write its result to a named file.
Decision served: where the plan-free hand-over keeps its state and which existing commands it reuses for wait, stop and again; whether next and status must change; and what the plan adds so that the interface holds from one release to the next.

## Where to look
The repository at the current main (govkit/bin/govkit.mjs, govkit/bin/lib/hand.mjs, action.mjs, launch.mjs, govkit/bin/lib/ for release and install, govkit/docs/install-and-update.md, govkit/docs/hand-over.md, govkit/cards/worker.md, tests/govkit/), research entry 71 (cite, do not redo). An installed project's launcher can be read in /home/ubuntu/Dev/test-offload or dagster-etl, read only. No outside reading needed.

## Budget and stop
Up to about 40 minutes. Stop when each of the four parts has its files, lines and an answer, with the place for a plan-free hand's state named and its finders listed.

## Handed to
A research worker (govkit hand --unit research): the answer needs more files read than this session's limit of three.

---

entry: 78
kind: report
record: research
action: planning
route: plan written
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: aab88376a
summary: The worker start fails because run() reports the first stderr line, and Paseo 0.20.1 prints a deprecation warning (and a workspace note) before its real error; a plan-free hand-over needs its state under the git common directory, found by id, and a release has no place today to announce a changed command interface.
concerns: general-hand-over
answers: 1, 2
outcome: answered

## Answer

### Question 1: why the worker start fails, and the repair

**Observed (code, at aab88376a):**
- Two call paths, both in `startWorker` (`govkit/bin/lib/launch.mjs:139`). (a) The loopback create request with the finish notice: chosen only when `notify` is set (launch.mjs:151-156), and `notify` is set only by `handRun` (`govkit/bin/lib/hand.mjs:409`, used at :414) when the hand-over is made without `--wait`, from inside a session, on a host with `startNotify`. The other two callers, `handPlanningOn` (hand.mjs:488) and `startPlanner` (hand.mjs:972), never pass `notify`. (b) The plain `paseo run` command (launch.mjs:157-171): taken when there is no `notify`, and also as the fallback when the service call returns `{why}` (launch.mjs:155; unreachable, refused, or no address). An uncertain service call throws and never falls back (launch.mjs:153).
- Flags of the plain path (launch.mjs:157-162): `run --background --json`, then `--workspace <id>` only when a workspace id is given, then `--cwd <cwd> --title --provider --model --thinking`, each label as `--label k=v`, then the prompt. After a good start it checks the folder (`checkWhere`, :144, :168) and, when `child` or `notify`, runs `agent detach` (:170).
- The notice request (launch.mjs:461-465) takes `title` (cut to 60), `provider` as `provider/model`, `initialPrompt`, `labels`, `settings.thinkingOptionId`, `notifyOnFinish`, and `workspaceId` when given. It takes no folder at all: the folder is the workspace's. The reply's `cwd` is checked (:154).
- `run` (launch.mjs:71-77): `spawnSync` with a 60 s limit, stdin ignored, stdout and stderr piped. A spawn error or timeout gives `{ok:false, why}`; **any non-zero exit gives `why = firstLine(stderr) || firstLine(stdout) || "<cli> <verb> exited N"`** (:75). Exit 0 is success whatever stderr holds. `startWorker` turns `{ok:false}` into `new Error(why)`, or an `uncertain` error for a timeout or an exit-0 reply with no id (:165-167). `hand.mjs:427-428` then prints it as `launch-failed ... the worker could not be started: <why>`.
- Installed Paseo: `paseo --version` is **0.20.1**. `paseo run --help` lists `--no-wait`, `--workspace <id>` ("defaults to the caller workspace when agent-scoped"), `--cwd <path>`, `--new-workspace`, `--json`, `--label`; it does **not** list `--background` or `-d` (they still work as a hidden, deprecated alias). `paseo workspace create --help` lists `--background` and `--no-background` ("Create a visible workspace instead of inheriting background"); that is a different flag for a different command.

**Observed (live, 4 throwaway sessions, scratch folder /tmp/gk-scratch/a, all archived afterwards):**
1. The kit's own call with notice (`startWorker(..., notify: <this session>, workspace: <made by ensureWorkspace>)`): **started**, ran in `/tmp/gk-scratch/a` (its `pwd` reply), the finish notice **reached this session** (a message "Agent … finished" with its reply arrived), result `{ref, kind:'paseo', notice:true}`, nothing on stderr (the call is the service request, not the command).
2. The kit's own call without notice (`startWorker`, same workspace): **started**, ran in `/tmp/gk-scratch/a`, result `{ref, kind:'paseo'}` (no notice, as designed). Paseo's stderr was not shown to the kit because the exit was 0.
3. By hand, the same flags as the kit (`paseo run --background --json --cwd /tmp/gk-scratch/a ...`) with **no `--workspace`**, from inside this session: exit 0, stderr `Warning: --background (-d) is deprecated. Use --no-wait instead.`, and the session was created with `cwd` = this session's own folder (the worktree), **not** `/tmp/gk-scratch/a`. So `--cwd` is ignored without `--workspace` when run from inside a session. (This session was started by mistake as an extra probe; it was archived at once.) The kit's `checkWhere` would have archived it and thrown "started the session in …, not in …".
4. By hand with `--workspace wks_… --cwd /tmp/gk-scratch/a --thinking bogus`: started and ran in `/tmp/gk-scratch/a`; stderr `Warning: --background … deprecated` and `Using workspace wks_…`. A bad thinking id is accepted. With `--workspace` the folder is honoured because it is the workspace's.
- **Failure reproduced without starting a session** (bad model `nosuch/model`, `--workspace` given): exit 1; stderr holds, in order, `Warning: --background (-d) is deprecated. Use --no-wait instead.`, `Using workspace wks_…`, then a JSON object `{"error":{"code":"AGENT_CREATE_FAILED","message":"Failed to create agent: ... Error: Model \"nosuch/model\" not found ..."}}`; stdout holds the same JSON. `run()` takes `firstLine(stderr)`, so the kit reports only `Warning: --background (-d) is deprecated. Use --no-wait instead.` (or `Using workspace wks_…` once the warning is gone) and hides the real reason. That is exactly the symptom of the follow-up (worker-launch-fails-with-paseo-0-20-it-p-20261209).
- With `--no-wait` in place of `--background`, the same failing call: the deprecation warning is gone, stderr starts with `Using workspace wks_…` (when a workspace is given) and then the JSON error. So replacing the flag alone does not cure the symptom: the first stderr line is still a note.

**Inferred:**
- The follow-up's fault is a *masked error*, not a change in how Paseo starts agents: on 0.20.1 a start with a workspace works (trials 2 and 4) and the notice path works (trial 1), as entries 40 and 42 found. What failed on the reporter's run was some real create error (the likely candidates: a model the host does not offer, or a workspace/folder fault) that the kit printed as the warning line. I could not see the reporter's original error, so which one it was is **not observed**.
- "`--no-wait` by hand ignored `--cwd`" matches trial 3: the folder is the workspace's, and with no `--workspace` it is the caller's workspace (`PASEO_WORKSPACE_ID`). The kit's comment at launch.mjs:158-160 says the same. In `handRun`, `ws` is made only when the change is `open` (hand.mjs:411); before `open` the worker starts in the planning session's own workspace and the folder is the caller's, which is the repository's folder, so `checkWhere` passes. For a hand-over whose folder differs from the caller's, a workspace for that folder must be made first (`ensureWorkspace`, launch.mjs:86), or the start is refused by `checkWhere`.
- **Smallest repair (inferred; the failure path and the flag change observed, the successful start with `--no-wait` not observed because the 4 sessions were used):** (1) pass `--no-wait` instead of `--background` (launch.mjs:157); (2) in `run()` (launch.mjs:75), for a non-zero exit read the JSON `error.message` from stdout (else stderr), else the last non-empty stderr line, and skip lines starting `Warning:` or `Using workspace `, rather than the first line; (3) keep passing `--workspace` and `--cwd` as now. The notice path needs no change. The decision is the planner's; `paseo run --no-wait` is the only flag the 0.20.1 help documents, and the old flag may go in a later Paseo, so (1) is also forward-safe.
- **Relation to the follow-up the-kit-omits-the-background-mark-so-a-w-20261208:** separate. That follow-up (read from the records branch) is about the visible/hidden mark of a *workspace*; the kit's `workspace create` call (launch.mjs:104) passes neither `--background` nor `--no-background`, so a workspace inherits the mark. The repair above touches `paseo run` only. A fix for the mark would add `--no-background` at launch.mjs:104; it can be made in the same change but is not needed for this repair.

**Tests that pin the launcher's arguments and stderr handling:**
- `tests/govkit/launch.test.mjs:110-119` "startWorker passes each option to paseo run" pins the exact argument array, including `'--background'` at position 1 (line 114); it must change with the flag.
- `launch.test.mjs:163-169` ("stops a session Paseo started in another folder"), `:171-174` "startWorker throws the first line of a failure" (a fake `run` with stderr `no such provider\ndetail`, code 3, expects exactly `no such provider`; this pins the first-line rule, so any new rule must keep that case or change it on purpose), `:176-181` (exit 0 with no id is uncertain; exit 1 with `refused` is a plain error), `:121-131` (detach).
- `tests/govkit/launch-contract.test.mjs:96` pins the notice request (path, caller, headers, fields), `:123-160` the notice fall-back, uncertainty and wrong-folder cases; `:61` the operation set. Its fake `paseo` writes `err` to stderr and sets the exit code, the same shape the repair needs for a new "warning lines then JSON error" case. No test carries Paseo's real warning lines today.

### Question 2: where a plan-free hand-over keeps its state

**(1) Where state is kept and who finds it (all `govkit/bin/lib/hand.mjs` unless named).**
- State today: one folder per hand at `<checkout>/.govkit/hand/<id>/` (`HAND = '.govkit/hand'`, `govkit/bin/lib/paths.mjs:6`; folder made at hand.mjs:379-380 and :403), holding `packet.md`, `packet.N.md` parts, `result.md`, `worker.log`, `hand.lock` and `hand.json` (written at hand.mjs:441-447 and :500). `hand.json` holds `id, unit, action, target, plan, numbers, head, role/model, launcher, ref, workspace, state, started, logFile, session, expected, notice, wakeups`. The folder is git-excluded by `ensureExcluded` (called at hand.mjs:402; defined in `govkit/bin/lib/target.mjs`). Drafts (the returned entry, with `hands` noted) are under the *plan's* drafts folder (`draftsOf`, hand.mjs:547-554), not in the hand folder. The id must match `ID` (hand.mjs:34): `<planning|research|tasks|plan-review|delivery-review>-<14 digits>[-n]`.
- The timed-check prompt is `wakePrompt` (hand.mjs:137): "... Run govkit next <plan> --timed and do what it says." It names a *plan*; it is set at hand.mjs:437-438 and moved by `rewake` (:781, :795). Its timer name is `check · <unit> · <plan>` (`timerName`, :135-136 region, used at :437, :458, :795).
- Finders, each by *checkout*, not by plan: `handDirs(top)` (:102) reads `<top>/.govkit/hand/*/hand.json`; `checkouts(repo)` (:104-105) = this checkout, the primary checkout and every worktree of the *same* repository. `locateHand` (:107-113) uses `checkouts(ctx.repo)`, so a hand is found by id from any checkout of the repository it was made in, and from nowhere else.
  - `handWait` (:574): `locateHand` by id, reads the worker's state, then `takeIn` (:614) which calls `draftsOf` → `targetOf(h.plan)` (:548, :621) and needs a started action of that plan (`live`, else refuses `not-started`). A hand with no plan would be refused or crash there.
  - `handStop` (:741) and `handAgain` (:762): `locateHand` by id; `notOwner` (:733) compares `h.session`; `handAgain` refuses when `h.session` is empty ("made outside any session"); `rewake` (:781) builds the prompt from `h.plan`. `handStop` → `markFailed` (:556) → `draftsOf` inside a try/catch (:560), so stop tolerates a missing plan; `endHands` (:694) skips a hand whose `h.plan !== name`.
  - `handCheck` (:808) / `checkOne` (:820): reads every hand of `checkouts(ctx.repo)`, filters by `h.plan === name` when a name is given (:811); with no name (the `status` call, govkit.mjs:126) it checks all. It files results through `takeIn` (plan-bound) and sets wake-ups with `wakePrompt(h.plan)`.
  - `next` (`nextOf`, `govkit/bin/lib/action.mjs:210`) is about a *plan's* next action; hands appear only through `outFor` (hand.mjs:674, used at action.mjs:801) and `handedAtHead` (:683), both filtered by `h.target` (a plan label). `govkit next <plan>` runs `handCheck` before it runs (govkit.mjs:126, :130), again filtered by plan. A plan-free hand is invisible to `next`.
  - `status` (hand.mjs:889-938), section "Workers" (:915-936): lists every hand in `worktrees(repo)` (or the repo), whatever its plan; it prints `<id>: <unit> for <target> · <state> · session · model`. A plan-free hand with `target` and `unit` fields would be listed without change; its "run: govkit next <plan>" hints (:922, :929) would name an undefined plan.
- **Smallest place for plan-free state (recommendation, inferred):** `<git common directory>/govkit/hand/<id>/` of the caller's repository, e.g. `git rev-parse --path-format=absolute --git-common-dir` (the same call `bin/govkit` makes at line 9). It is shared by every worktree of the caller's repository, never committed or checked out, needs no `.gitignore` entry, and is found from the caller's folder whichever repository that is (the kit's own, dagster-etl, test-offload). The alternative "beside the result file" cannot be found by id and would leave `wait`/`stop`/`again` with nothing to search. Existing finders to reuse by id: `locateHand` (add the common-dir folder as one more place, after `checkouts`), `handWait`, `handStop`, `handAgain`; to change: `takeIn`/`draftsOf` (skip the plan's drafts when `h.plan` is absent, and leave the result at the file the caller named), `wakePrompt`/`timerName`/`rewake` (use `govkit hand wait <id>` when there is no plan), the `ID` pattern (a unit prefix for a plan-free hand, e.g. `handover-<14 digits>`), `status` (list the common-dir hands and drop the plan hints), and `handCheck` with no name (include them). `next` does not need to change: it is plan-bound and a plan-free hand has no plan; the timed prompt must therefore not say `govkit next <plan>`.
- **Not observed:** I did not run a plan-free hand to see these refusals; the above is read from the code.

**(2) Is the kit run from another project's folder today?** Yes, by the project's own copy. `bin/govkit` in an installed project (`/home/ubuntu/Dev/dagster-etl/bin/govkit`, 5 lines) is `exec node "$dir/govkit/bin/govkit.mjs" "$@"` with `dir` the project's top folder (in a worktree, that worktree's copy). The kit's own `bin/govkit` (`/…/general-hand-over/bin/govkit`) instead unpacks the committed `govkit/` of the default branch from the git common directory into `~/.cache/govkit/self/<tree>/` (lines 9-23) and runs that. In both, `govkit.mjs:118` takes the repository from `process.cwd()` by `git rev-parse --show-toplevel` (`ctx.repo`, line 123), the kit folder from its own location (`kitRoot`, line 50). So dagster-etl's tool can run `bin/govkit …` from its own worktree and the kit acts on that repository, using the version dagster-etl installed (`govkit/install.json` there: `govkit-v0.1.8`, source `https://github.com/Domestic0641/govkit.git`). It cannot call the kit's *current* main version unless it runs the kit's own `bin/govkit` with the caller's folder as the working directory (`bin/govkit` takes the repository from `cwd`'s git common dir for the *kit's* tree, but `govkit.mjs` then uses `cwd` for the repository; not run).

**(3) How a release says what changed.** `govkit release patch|minor|major` (`govkit/bin/lib/release.mjs:53-63`) runs the project's check, then makes an annotated tag `govkit-v<x.y.z>` whose message is only `govkit <x.y.z>` (line 54) and pushes it. There is no release-notes or changelog file anywhere (searched `govkit/`, `capabilities/`, `README.md` for "changelog" and "release notes": none). `govkit/docs/install-and-update.md` explains the commands and "What an update does" and is not shipped in a release. An update announces nothing about interface changes; a project learns the version with `govkit version` and the file differences only. There is therefore **no place** today where a change to a command's options or output would be announced. Contracts pinned by tests: `tests/govkit/launch-contract.test.mjs` (the launcher's operation set and the notice request to Paseo, pinned against Paseo, not against callers of the kit); `tests/govkit/convenience.test.mjs:29-36` (`help hand` text and a mistyped option prints that verb's usage); `tests/govkit/launch.test.mjs:110` (exact `paseo run` arguments). No test pins `hand`'s own options or output lines as a contract for an outside caller, and none checks that a release's command interface is unchanged from the last.

**(4) What a kit worker's prompt holds.** The first message is built at hand.mjs:415-416: "Read the file <packet> in full and do exactly what it says. Commit nothing. <sizeOf: how many parts> When you are done, write the result file it names and reply with one line." The packet (`packet.md`, hand.mjs:386-404) is the worker card (`govkit/cards/worker.md`, rendered whole by `renderCard`) with a `# Inputs` section (`Target`, `Unit`, `Work in`, `Commit nothing`, **`Write your result to: <resultPath>`**, the entry to fill is the last section), then `## The unit` (the questions or tasks, with their records), and `## Result to fill` (the template skeleton, in a fence). The research rule text is carried whole; standards, only for tasks and reviews. A plan-free worker given only the caller's card would lack: (a) the instruction to write its result to a named file and to answer with one line; (b) "Commit nothing"; (c) the card's rules (findings, follow-ups, research) when it is not a research unit; (d) the result skeleton and its check (`govkit record submit …` for reviews). These come from the packet, not the card; a plan-free hand-over must either build the same packet around the caller's card or carry (a) and (b) in its first message.

**Confidence and limits:** the code reading is certain for what it shows; the live trials are single runs each, on one host and one Paseo version (0.20.1). The cause of the *reported* failure (which real error was masked) is inferred, not seen. The successful start with `--no-wait` was not run.

## Repository surfaces
- `govkit/bin/lib/launch.mjs` (:71-77 `run`, :86-111 `ensureWorkspace`, :139-184 `startWorker`, :442-486 the loopback create request) · where the start is made and the first stderr line is kept · exists
- `govkit/bin/lib/hand.mjs` (:34 ID, :102-113 finders, :137 wakePrompt, :318-466 handRun, :469-507 planning on, :547-560, :574 handWait, :614 takeIn, :674-700, :733-780 stop and again, :781 rewake, :808-887 check, :889-938 status, :950-982 planner) · all state and finders of a hand · exists
- `govkit/bin/lib/action.mjs` (:210 `nextOf`, :801 `outFor`, :508/:763 `handedAtHead`, :1211 `endHands`) · how `next` and the routes see hands · exists
- `govkit/bin/govkit.mjs` (:50 kitRoot, :118-130 repo, ctx, check, :133-160 dispatch) · how a command finds the repository · exists
- `govkit/bin/lib/paths.mjs:6` · `HAND = '.govkit/hand'` · exists
- `bin/govkit`; `/home/ubuntu/Dev/dagster-etl/bin/govkit`; `/home/ubuntu/Dev/dagster-etl/govkit/install.json` · the two launchers and an installed version · exists
- `govkit/bin/lib/release.mjs:53-63`; `govkit/docs/install-and-update.md` · how a release is cut and described · exists; release notes / changelog · missing
- `govkit/cards/worker.md`, `govkit/docs/hand-over.md` ("The launcher" :40, "How the finish notice is asked for" :76, "`govkit hand`" :160) · the worker's text and the launcher's design · exists
- `tests/govkit/launch.test.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/convenience.test.mjs` · what pins the arguments, the notice request and the help · exists
- Follow-up the-kit-omits-the-background-mark-so-a-w-20261208 (records branch) and the open follow-up worker-launch-fails-with-paseo-0-20-it-p-20261209 · the two follow-ups · exists
- Plan-free hand state, a changelog, and an interface-contract test for callers · missing

## External sources
- `paseo --version` → 0.20.1; `paseo run --help`, `paseo workspace create --help`, `paseo project --help` (local, 2026-12-09): the flags and defaults quoted above. No web page was needed.

## What this changes
- The launcher repair is two small edits (`--no-wait`; report Paseo's real error instead of its first stderr line) plus test changes in `launch.test.mjs:114` and `:171-174`; it does not need the loopback path changed, and does not settle the background-mark follow-up (it stays apart, one flag at launch.mjs:104).
- A plan-free hand-over cannot reuse `hand wait`/`stop`/`again` unchanged: their finders only look in the checkouts of one repository and `takeIn`/`rewake`/`wakePrompt` assume a plan. The state belongs under the git common directory; `next` does not change, `status` and the timed prompt do.
- An interface that outside tools call has no release note, no contract test and no version rule today; the plan would need to add one of each if it wants the interface to hold from release to release.
- A worker for a plan-free hand-over needs the instruction to write its result to a named file and to commit nothing carried in the prompt or the packet.

## Not checked
- The reporter's original failing command and its real error (not in the follow-up text I was given); the successful start with `--no-wait` (the 4-session budget was spent on the kit's own two calls, one probe started by mistake, and one failure-mode probe that started a session); whether `-d` is still accepted in a later Paseo; a plan-free hand run end to end; the kit's own `bin/govkit` run from another repository's folder; `docs/hand-over.md` read in full (only section headings and the finish-notice section were located).
- Scratch cleanup: all four sessions and both workspaces archived; the scratch project (`/tmp/gk-scratch/a`) deleted with `paseo project delete`; `/tmp/gk-scratch` files remain.

## Supersedes
none

---

entry: 79
kind: question
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
authority: none needed
base: f6d63824d
summary: Which surfaces hold the rule of one worker at a time for a change, and what breaks if several research workers are out for one change at once?
concerns: parallel-research-workers
status: open

## Question
Which repository surfaces relate to letting several research workers be out for one change at the same time, and what would break? The decision it serves: the item's boundary (research only, or other units too), and what the plan must change so that results are never lost or mixed. Answer every numbered point with file and line, or "not found" and where you looked.

1. Every place that refuses or assumes a second worker for the same target: `worker-out` refusals in `govkit/bin/lib/hand.mjs` (around 339-366) and `govkit/bin/lib/action.mjs` (around 888); `isOut`, `outNow`; any other check of one worker per target. For each, what it protects.
2. How a returned research result is taken in (`govkit next`, the take-in into `.govkit/drafts/plan-<name>/research.report.md`): what happens when two results are waiting, or two arrive while one is being taken in. Is the drafts file appended to, overwritten, or numbered? Is there a lock?
3. How the questions are chosen for a hand-over (`--questions`, `researchInputs`): can two workers be given the same question, and is a question marked as handed?
4. The notice and the timed check ("the one timer" per session, `govkit hand again`, the wake-up): what happens with two workers out for one session; does a second hand-over replace the first's timer?
5. `govkit status`, `govkit next <name>` and the planning card's "A worker that is out": what they say with two workers out.
6. The other units (tasks, plan-review, delivery-review): would the same change let them run at once, and what would that break (one worktree, the shared code); give the reasons the old kit allowed parallel units and how it guarded them (`legacy/framework.md`, "No second session for the same work", and the delegate-tasks step).
7. Why govkit left it out: `govkit/docs/hand-over.md` "Not carried" and "One worker at a time for a target", `govkit/PLAN.md` step 7f, and any record or commit message that gives the reason.
8. The requirements that state or assume one worker at a time (`capabilities/sessions.md`, `capabilities/execution.md`, `capabilities/research.md`), and which a change would make untrue.
9. Tests that pin the refusal or the single-worker shape (`tests/govkit/hand-*.test.mjs` and others), and how long those files take to run.

## Where to look
The repository at the present commit of main and its history. Nothing outside it.

## Budget and stop
About 30 minutes. Stop when all nine points are answered. Points 2 and 4 matter most.

## Handed to
A research worker: fact-finding across the hand-over code, beyond what the planning session reads itself.

---

entry: 80
kind: report
record: research
action: planning
route: intent approved
date: 2026-12-09
session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
authority: none needed
base: f6d63824d
summary: One refusal (hand.mjs 357-366) is the only gate for a second worker; the take-in appends under a lock per hand-over, not per draft, and nothing marks a question as handed.
concerns: parallel-research-workers
answers: 1
outcome: answered

## Answer
All line numbers are in `govkit/bin/lib/hand.mjs` unless named. "Observed" is read in code or run; "inferred" is my reading.

**1. Where a second worker is refused or assumed.**
- Observed, the one gate: `handRun` lines 357-366 (`stale` loop). For every hand-over of the same target in the CURRENT checkout (`handDirs(repo)`, not all checkouts) whose state is `running` or `unknown`, it refuses with `worker-out`: `unknown` (362), worker still running (364), state unreadable (365), ended with `result.md` waiting (366). It does not look at the unit or at the questions: any worker for the target blocks any new hand-over, research, tasks or review. It protects: (a) paid work thrown away, (b) the one `drafts` file per unit, (c) an unsettled `unknown` start, (d) a notice and timer addressed to one session. A hand-over whose worker has ended without a result is marked `failed` (line ~372, `stale`), so a new one is allowed.
- Observed: planning handed on (339) refuses while any worker is out for the target, over ALL checkouts (`checkouts(repo)`). Reason in the comment: the notice and wake-ups go to the session that handed the work.
- Observed: `action.mjs` 886-888: a route (not `blocked`, `findings`, `withdrawn`) is refused while `outFor(ctx,{target, action})` is non-empty. `outFor` (hand.mjs 678) returns a LIST over all checkouts. The message names only `outNow[0]`. Line 1283: the three giving-up routes stop EVERY worker in the list (`for (const w of outNow) handStop`). So the route layer already handles several.
- Observed, helpers: `isOut` (116) is true for `running`/`unknown` and not for planning; `outFor` (678); `handCheck` (812) loops over all hand-overs; `endHands` (698) loops over all; `status` (893) lists all. None of them assumes one.
- Not found: any other one-per-target check. `handedAtHead` (685) is about a review not being handed twice at one commit (reviews only). No per-target lock exists (it was left out on purpose: see point 7).
- Gap: the 357 loop reads only `handDirs(repo)` (this checkout), while 339 and `outFor` read all checkouts. Research handed at the intent stage lives in the primary checkout; after `open` a hand-over from the worktree would not see it at 357.
- Also observed: no lock on the `hand` command itself. The loop at 357 is check-then-act, and `hand.json` is written only after `startWorker` and the timer (lines ~418-445). Two `hand` commands run at the same moment (parallel tool calls in one turn) would both pass the check. The id is `unit-stamp` with a `-k` suffix chosen by `existsSync` at 383, so two commands in the same second could also pick the same id.

**2. How a result is taken in (most important).**
- Observed: `handCheck` (812) loops over every out hand-over of the change and calls `checkOne` (824), which runs `takeIn` (618) inside `withHandLock(folder)` (118). The lock is a file `hand.lock` in EACH hand-over's own folder. It makes a second take-in of the SAME hand-over a no-op. It does not serialise two different hand-overs.
- Observed, the research draft is APPENDED, not overwritten and not numbered, in `takeIn` 652-662: `draftFile = research.report.md`; if the file is absent or still equal to the draft's recorded `sha1` ("untouched") it is written with the new entry; otherwise the new entry is appended after a `---` separator (`cur + SEP + added`). An entry already present (same text) is not appended again (661). So two results taken one after the other give one file with two entries, each header `entry: ?`, with different `answers:` lines (written from `--questions`, line 388).
- Observed: numbering happens only at commit. `appendEntry` (`records.mjs` 214) gives each entry "one more than the highest present"; the route loop at `action.mjs` 1292 takes every entry of a draft, and 1106 accepts a draft of several entries. So several reports in one draft are valid input to the route. `receive` (`record-cmd.mjs` 584) rewrites the whole file and stores one receipt per FILE, not per entry.
- Observed, no lock on the drafts file. The read of `research.report.md`, the `writeFileSync` (662) and the `receive` rewrite are three steps with no lock over the file. `updateStart` (`target.mjs` 77) IS locked and atomic (`.start.lock`, temp file and rename), and `noteHand` uses it, so the list of hands in `.start.json` stays whole.
- Inferred: inside one process (one `govkit next`, which takes A then B in sequence) there is no collision. A collision needs two PROCESSES filing different hand-overs at once. Who can do that: `handWait` (578) has no owner check, so `govkit hand wait A` and `govkit hand wait B` (or `--wait` with parallel hand-overs) can run together, and a take-over session (checkOne 824) could overlap. A normal handing session cannot: its commands run one at a time, and `checkOne` files only for the owning session (a terminal only shows). The result would be a lost entry (read, then another write, then this write).
- Observed: the follow-up for this item ("Not checked": whether two take-ins can collide today) is on the records branch (`follow-ups/several-research-workers-can-be-out-for-20261208.md`). Answer: yes, in the two-process case above; no for the normal path.
- Observed: `writeJson(file, {...h, taking: true})` (653) is only written, never read (grep "taking": lines 653 and 669 only). It is no guard.
- Observed, what the output says for A filed while B is out: `takeIn` ends with "Read the draft; then go on with planning." The route would still be refused until B is filed (`action.mjs` 888), so the text is early but harmless. Inferred.
- Observed, cost/usage: `noteHand` appends each hand id to `.start.json` `hands`; `usageTrailers` (`action.mjs` 771-785) loops over all of them, so several workers' usage and `Govkit-Worker-Result` trailers already work.
- Observed: a result is refused (`not-started`, 633) when the action is no longer started; it stays in the hand folder and is filed once the action is started again.

**3. How questions are chosen and whether they are marked.**
- Observed: `researchInputs` (145-160) reads `research.question.md` from the drafts folder (parsed as a ledger), `--questions n,m` picks positions (1-based positions in that FILE, not entry numbers); with no flag it takes all. It checks only that the numbers exist.
- Observed: nothing marks a question as handed. The draft file is not changed. The only record is the hand-over's own `hand.json` `numbers` and the report's `answers:` line. Nothing reads either to refuse a question handed twice.
- Inferred: today a second worker cannot get the same question only because a second worker is refused at all (point 1). After a worker returns, or is marked failed, the same question can be handed again (that is the intended retry, `retryLine`, 548). If the 357 refusal were relaxed without a question check, two workers could get all the questions (the default with no `--questions`) or overlapping ones.
- Observed: failed-session closing (line ~446 loop) already matches by `unit` and equal `numbers` ("the same work handed again"), the one place the code compares question sets.

**4. The notice and the timer.**
- Observed: "the one timer" is one per HAND-OVER, not one per session. `timerName` (133) is `check · <unit> · <plan>`, and `setWakeup` (`launch.mjs` 421) creates a new Paseo heartbeat for `session: me.id` each time, with a name that is NOT unique. A second hand-over makes a second heartbeat; nothing finds or replaces the first. Each `hand.json` holds its own `wakeups.ids`. Two research workers for one change would show two timers with the same name in the app, and two sessions with the same title (`research · <plan>`, 405) in the change's workspace. Requirement R6 of `sessions.md` says "at most one timed check for it (the worker)", which is still true per worker.
- Observed: the notice (`startWorker` with `notify: tell`, 418) is one per worker to the same session; two workers end as two notices. Each wake-up message (`wakePrompt`, 137) names its worker but gives a PLAN-wide command: `govkit next <plan> --timed`.
- Observed, a cross-effect: `handCheck` checks every out hand-over of the change, and `checkOne` (874-875) moves the timer of each one still running when `timed` is true (`rewake`, to now + 10 minutes) even if its own timer lies ahead. So A's timed firing pulls or pushes B's next check. `govkit hand again <id>` moves only that hand-over's timer (`handAgain` 766). A non-timed `govkit next` moves a timer only when none lies ahead.
- Observed: one check run for A also files B when B has finished, and removes B's timer (`afterTakeIn`, 605); `handStop` and `endHands` remove their own hand-over's timers. So several timers are cleaned up correctly; no path leaves a timer for a filed hand-over.
- Inferred: timers that fire together make two wake messages in one minute; the second finds nothing to do. Harmless but noisy. Not tested live.

**5. `status`, `next <name>` and the card text with two workers.**
- Observed: every kit command that names a change runs `handCheck` first (`govkit.mjs` 127-132), printing one line per out hand-over (running minutes against expected, last lines, next check) or the take-in output. `status` (893) prints a "Workers" line per hand-over of every state (out, filed, failed). `next <name>` adds no worker text of its own (no `isOut` use in `action.mjs` apart from the route). So with two workers they show two lines, with no count and no summary.
- Observed, the planning card "A worker that is out" (`cards/planning.md` 455-490, the same 15 lines in the delivery-review, execute and plan-review cards): the wording is singular ("the worker's name and the expected time", "a worker still running", "stop it"). `govkit hand again <id>` and `hand stop <id>` take an id, so the commands fit several. `cards/planning.md` 105-115 (`conduct-research`) and `cards/execute.md` 22-35 ("Hand the next group when the last one is back") say one at a time in prose. The execute card also says "Split them further only for tasks that can run at the same time", which assumes a way not in the code.
- Observed: the output of the first refusal names only the first worker (`outNow[0]`, `action.mjs` 888).

**6. Other units.**
- Observed: the 357 gate is unit-blind, so relaxing it for research alone needs a unit test in the gate; relaxing it generally lets all four units run together.
- tasks: workers run in the one worktree (`cwd: repo`, 418). Observed: `tasksInputs` (170-195) gives each hand its tasks but marks none; there is no task-level `Independent:`/`Isolated:` marker in the plan format or parser (not found: `govkit/bin/lib/*.mjs`, only item `Depends on` in `record-cmd.mjs` 450-476). Inferred breaks: two workers editing the same tree and running proofs in it; a result and its files mixed; the evidence draft (`plan-ledger.evidence.md`) is appended to the same way as research; a later hand for a different profile group would run against a half-changed tree. The follow-up itself says parallel tasks need "a copy of the folder each, and a merge".
- Reviews: observed `reviewInputs` (215-218) refuses `dirty-worktree`; a review result is refused if `h.head` differs from the branch head (642-646); `.start.json` holds ONE `independent` slot (650), which a second review would overwrite; `handedAtHead` guards a duplicate review at one commit. So two reviews at once are unsafe by construction. A plan review and a delivery review belong to different actions and can never be handed together.
- Old kit, why parallel was allowed (`legacy/framework.md`): research: "several in parallel for independent questions. Record the choice per question in the plan" (364); execute `next-tasks` (803): "independent tasks in parallel, dependent tasks in order", by the plan's `Independent:`/`Isolated:` notes (a task marked `Isolated:` runs in a fresh worker), and `delegate-tasks` (822): "several units run in parallel when `next-tasks` chose so". Its guard, "No second session for the same work" (2037): refused a start that overlaps an open session, except "units that a plan or an agreed orchestration runs at once ... name the unit in the call"; a per-target lock (`lib/target-lock.mjs`, `audit/session-guards.md` line 16) so one planner is claimed at a time; and `tasks done` refusing with `unit-taken-by-caller` when another session drafts a unit's entries (817). Its parallelism was therefore per NAMED UNIT, with the units declared in the plan and the entries owned by the unit's worker.

**7. Why it was left out.**
- Observed: `govkit/docs/hand-over.md` 248 ("One worker at a time for a target"), 250-253 (an `unknown` start or an unfiled result also blocks another hand "so that paid work is not thrown away") and "Not carried" (860-863): "Several workers out for one change at the same time, and tasks started by a route", and "the per-target lock". `govkit/PLAN.md` step 7f (line 92): "Not carried, by the owner's decision: the owner-turn check, the per-target lock, session labels as rules, messages between sessions." PLAN.md 266-271 (owner, 2026-12-04): the research on how a planner "parallelises the work it hands over" is a follow-up, "until then ... one worker at a time for a change".
- Observed in history: the line "One worker at a time for a target" came with commit 934e7b4a2 (7f, 2026-12-04). "Several workers out for one change" was added to Not carried by `a9b86cf6e` (plan session-orchestration, 2026-12-08, listed under Not included). No commit message gives a reason beyond scope; the stated reasons are in the docs: simplicity, and the per-target lock was judged unnecessary because a started action already holds its target.
- Observed: owner's words on 2026-12-08, in the follow-up file: "and can a planning or main session dispatch multipel conurrent workers?", then "A" (research first). The audit line (`audit/open-follow-ups-20261208-part-1.md` 28) says: "large, and needs a decision on locking of the shared research draft".

**8. Requirements.**
- Observed: no requirement says "one worker at a time" in so many words. `capabilities/sessions.md`:
  - 9-10 ("WHEN a session hands work to a worker THEN it tells the owner the worker's name and how long it should take, and its turn ends"): singular wording, still true for each of two hand-overs if they are made in one command or one turn; with two commands in one turn, one line each.
  - 16-18 (a step is refused while a worker it handed for the step is out) and 20-22 (a step given up stops the worker): true for any number, because the code loops (see 1). The refusal text names one worker.
  - 134-147 R6 (`A worker that is out can be seen`): "the host shows the worker and at most one timed check for it, each under a name a person can read." Per worker. Two timers with the same name `check · research · <plan>` are two timers, each one for its worker; the names stay unique to a person only if the name carries the worker or the questions. Inferred: this requirement, as the plan `one-readable-timer` meant it, would be strained by two identical names.
  - 173-185 (a worker of a change in the change's workspace): fine.
  - 30-75 R2 (the result comes back; "the one command"): "the one command that session then runs files the result" still holds (one `next` files all).
- `capabilities/research.md` 57-77 (R4): "hands the questions to a research worker and works from the report", singular worker and singular report; not made untrue by more workers, but the scenario "Facts are needed" would gain "workers".
- `capabilities/execution.md` 5-13 (R1) and 58-66 (R6): a worker per task or group, no limit stated; not made untrue.
- Inferred: no requirement is made untrue by research-only parallelism. The two to read for rewording are sessions R6 (timer names) and research R4 (singular). The docs `hand-over.md` 248 and "Not carried" would be made untrue and need an edit; so would the card sentences listed in point 5.

**9. Tests.**
- Observed, pinned by tests: `hand-packets.test.mjs` 169-179 (a running worker blocks a second hand; a stale one is marked failed and a new one is allowed), 409 (running, `govkit next p1`), 422 (`unknown (daemon down)`), 435 ("result is waiting"); `hand-return.test.mjs` 410-415 (planning is not handed on while a worker is out); `hand-return.test.mjs` 188-194 and 440-448 (a moved timer, and a failed removal sets no second timer; they check one timer for one hand-over); `hand-rereview.test.mjs` 492 (the route `delivered` is refused while tasks are out) and 431 (no second reviewer at one commit). `hand-packets.test.mjs` 222 pins "appended to a touched draft; a second wait changes nothing" (two take-ins of the SAME hand-over).
- Not found: any test with two research workers out, two take-ins into one draft, or two timers for one change.
- Run once, this session, serially, passing: `hand-end.test.mjs` 8 tests 19.3 s; `hand-packets.test.mjs` 46 tests 94.9 s; `hand-rereview.test.mjs` 27 tests 78.5 s; `hand-return.test.mjs` 26 tests 39.5 s. About 232 s for the four (the project's check is `node --test tests/govkit/*.test.mjs`, timeout 300, exclusive: host, per `govkit.yaml`).
- Confidence: high on the code paths read; medium on the two-process collision (inferred from the code, not run); low on live app behaviour for two timers (not run).

## Repository surfaces
- `govkit/bin/lib/hand.mjs` 357-366 · the one gate on a second worker (unit-blind, current checkout only) · exists
- `govkit/bin/lib/hand.mjs` 339 · planning not handed on while any worker is out (all checkouts) · exists
- `govkit/bin/lib/hand.mjs` 618-675 (`takeIn`), 118-131 (`withHandLock`) · take-in under a lock of each hand-over's folder; research draft appended; no lock on the draft file; `taking` flag unused · exists
- `govkit/bin/lib/hand.mjs` 145-160 (`researchInputs`) · questions chosen by position; none marked as handed · exists
- `govkit/bin/lib/hand.mjs` 133-137, 437-444, 766-805, 812-891 · one timer per hand-over, non-unique name, plan-wide wake-up command, a timed check moves every running worker's timer · exists
- `govkit/bin/lib/hand.mjs` 678-710 (`outFor`, `endHands`), 893-930 (`status`) · already loop over every hand-over · exists
- `govkit/bin/lib/launch.mjs` 421-450 · `setWakeup`, `moveWakeup`, `removeWakeup`: one heartbeat each, no name dedup · exists
- `govkit/bin/lib/action.mjs` 886-888, 1283 · route refusal (names only the first worker) and the stop of all workers on giving up · exists
- `govkit/bin/lib/action.mjs` 771-785 · usage and result trailers for every hand listed in `.start.json` · exists
- `govkit/bin/lib/action.mjs` 1106, 1292; `govkit/bin/lib/records.mjs` 214 · a draft of several entries is committed and numbered at the route · exists
- `govkit/bin/lib/record-cmd.mjs` 584 · `receive`: one receipt per draft file · exists
- `govkit/bin/lib/target.mjs` 77 · `updateStart`: locked and atomic start record · exists
- `govkit/docs/hand-over.md` 248-253, 296-360, 860-863 · "One worker at a time for a target", the check, the timer, "Not carried" · exists
- `govkit/PLAN.md` 92 (step 7f), 266-271 · the owner's decision to leave out the per-target lock and parallelism; the open research follow-up · exists
- `govkit/cards/planning.md` 105-115, 455-490; `cards/execute.md` 22-35; same note in `delivery-review.md` and `plan-review.md` · singular card wording · exists
- `capabilities/sessions.md` 9-22, 134-147; `capabilities/research.md` 57-77; `capabilities/execution.md` 5-13, 58-66 · requirements read; none says one at a time · exists
- records branch `follow-ups/several-research-workers-can-be-out-for-20261208.md` · the owner's wanted item, with "Not checked" on take-in collision · exists
- `govkit/audit/open-follow-ups-20261208-part-1.md` line 28 · "large, and needs a decision on locking of the shared research draft" · exists
- `legacy/framework.md` 364, 803-822, 2037; `govkit/audit/session-guards.md` 16, 49, 106 · the old kit's parallel units and their guards · exists but not used
- Per-draft lock, handed-question mark, task independence markers (`Independent:`/`Isolated:`) in govkit's plan format · searched `govkit/bin/lib/*.mjs`, `govkit/records/*` and `govkit/cards/*` · missing
- Tests: `tests/govkit/hand-packets.test.mjs`, `hand-return.test.mjs`, `hand-rereview.test.mjs`, `hand-end.test.mjs` (see 9) · exists

## External sources
none needed: the repository answers the question.

## What this changes
- Research only is a clean boundary: research workers read and each writes only its own result file in its own hand folder, the route layer, `endHands`, `status`, `handCheck`, the usage trailers and the committed draft (several entries, numbered at commit) already take several. Tasks and reviews cannot be added by the same change: tasks share one worktree and have no independence marker, and reviews have one `independent` slot and a head and clean-tree check.
- What the plan must change for research (what I found, not a design): (1) the 357-366 gate: per unit, so only research may overlap research, and not tasks or reviews; keep `unknown` and `result waiting` for the same questions; read all checkouts as 339 does; (2) a handed-question check from `hand.json` `numbers` of running or unfiled research hand-overs, since no question is marked, and the default "all questions" must not hand questions already out; (3) a lock over the drafts file (or over take-in per target) for the two-process case, as the follow-up says; the same lock must cover `handWait`, which has no owner check; (4) a way to tell two hand-overs apart where a person reads it (timer name, session title, the refusal naming only `outNow[0]`); (5) decide whether a timed check should move the other workers' timers; (6) the hand command itself has no lock: parallel `hand` calls in one turn race at 357 and at the id; one command taking several question groups avoids that; (7) wording: card "A worker that is out" (4 cards), `conduct-research` step, `hand-over.md` 248/860, and requirement R6 and R4 as noted above.
- The protected meaning stays whole if the item says "research workers only": a second hand-over of a different unit stays refused.

## Not checked
- Live Paseo behaviour with two heartbeats of one name and two sessions with one title (the app, notices to a busy session); tests use a fake launcher.
- A real two-process race on the research draft (inferred from the code only).
- `launch.mjs` `startWorker` and the notice path beyond what is named; `usage.mjs`; `models.mjs` role choice per hand.
- Whether Paseo limits concurrent child sessions or the cost of several notices waking one planner (the follow-up's own "Not checked").
- Legacy `target-lock.mjs` code itself (read only through `session-guards.md`).

## Supersedes
none

---

entry: 81
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: Which repository surfaces relate to the kit's own test suite, its run time and the checks that run it?
concerns: test-budget
status: open

## Question
Which repository surfaces relate to the time and size of the kit's own tests: the test files under `tests/govkit/` (count, cases, size, and run time of each file), the check in `govkit.yaml` and its time limit, the everyday run and its 180 s target, `.github/workflows/check.yml`, the delivery check's proofs and the project's check at completion and in done-in-place, the testing standard, any requirement that governs test lanes or time limits, and the follow-ups that report long runs or tests that pin wording?

Decision it serves: what the item covers (which lanes, which limits, which places run which tests), and which requirements it adds or changes.

## Where to look
The repository: `tests/govkit/`, `govkit.yaml`, `.github/workflows/check.yml`, `govkit/bin/` (deliver-check, completion, done in place, release), `govkit/standards/testing.md`, `capabilities/`, `govkit/PLAN.md`. The project's evidence: the timings recorded in commit trailers and records ("ran long" follow-ups, 357–512 s checks), and `bin/govkit follow-up list` for test-related follow-ups. Time each test file once with `node --test <file>` (no reruns), and report the slowest twenty with their times.

## Budget and stop
Stop when every surface is listed with what it shows, and every test file has a measured time. One full timed pass of the suite at most; no single command over 10 minutes.

## Handed to
A research worker: fact-finding across the suite, which this session should not read itself.

---

entry: 82
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: Which tests pin wording or duplicate other tests, and what share of the time and cases do they take?
concerns: test-budget
status: open

## Question
Which tests in `tests/govkit/` assert the exact wording of cards, rules, templates, standards or printed messages (rather than behaviour), which cases repeat what another case already proves, and which start real processes, git repositories or worktrees where a smaller setup would prove the same? For each group: the files and case counts, and their share of the suite's time.

Decision it serves: how much time the item can win by removing or shrinking tests rather than only splitting lanes, and the rule for which tests a change may add.

## Where to look
The repository only: `tests/govkit/*.test.mjs` and their helpers; the follow-ups that name pinned prose (for example "Case tests pin prose headings of rules"). Sample enough files to give shares; list the ten largest offenders by time.

## Budget and stop
Stop when each group has an estimated share of cases and time, with named examples. Do not remove or edit any test.

## Handed to
A research worker: fact-finding across the suite, which this session should not read itself.

---

entry: 83
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: What is the established practice for keeping a test suite's run time within a budget, with a fast everyday lane and a fuller lane before merging?
concerns: test-budget
status: open

## Question
What do established projects and current guidance do to keep a suite within a time budget: lanes (fast everyday, full before merge, slow or live on demand), per-file or per-test time budgets that fail or warn, choosing which tests run from what changed, limits on new tests, and rules against tests that pin wording? Which of these fit Node's built-in test runner (`node --test`) without new dependencies?

Decision it serves: the options the owner is shown for how the lanes and budgets work.

## Where to look
Outside sources, a short look (the ratings are middle): Node.js test runner documentation (current), and two or three primary sources on test lanes and time budgets (for example Google's test size guidance, large-project CI practice). Record each with its locator and date.

## Budget and stop
A short look: stop when three to five options are named with their sources and how each fits `node --test`. About 30 minutes.

## Handed to
A research worker: fact-finding across the suite, which this session should not read itself.

---

entry: 84
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: How much of the kit's test time follows from how its code is built, and which seams would let most tests run in memory?
concerns: test-budget
status: open

## Question
How far does the test suite's size and slowness follow from how the kit's code is built? For the largest code files (`govkit/bin/lib/action.mjs`, `hand.mjs`, `plan.mjs`, `record-cmd.mjs`, `complete.mjs`) and their test files: how are decisions mixed with file and git work, which functions could be plain (input in, answer out) with file and git work at the edges, and for the six slowest test files, what share of their cases test a decision that a plain function could answer in memory versus behaviour that truly needs a real git repository (merges, branches, worktrees, clones)? Also: would building each costly setup once and copying it per test (a snapshot) be faithful and how much would it save, measured on one file?

Decision it serves: what the first item (suite back in its limits) and the third (code reworked for in-memory tests) cover, what each can win, and in which order.

## Where to look
The repository: the files named, `tests/govkit/fixtures.mjs` and the other helpers, the earlier report on test-budget (cite it, do not redo its timings). Measure one snapshot trial on one slow file in a scratch copy, once; change nothing in the repository.

## Budget and stop
Stop when each large file has its mix described with line references, the six slow files have an estimated in-memory share, and one snapshot measurement is made. About 40 minutes.

## Handed to
A research worker: reading code and outside sources that this session should not read itself.

---

entry: 85
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: What are the established practices for code structure that keeps tests small, and how do they compare with the kit's testing standard and guide?
concerns: test-budget
status: open

## Question
What does established practice say about code structure that keeps tests small and fast (for example: functional core and imperative shell, ports and adapters, dependency injection of the file system and processes, test sizes, the test pyramid or trophy, fakes over mocks), and what evidence supports it (studies, large-project experience)? Then compare, point by point, with what `govkit/standards/testing.md` and `tests/TESTING.md` already say: what is already there, what is there but not enforced, and what is missing (in particular any rule on code structure).

Decision it serves: whether the guardrail item adds new rules or only enforces existing ones, and the smallest set of rules it needs.

## Where to look
Outside sources, a fuller look (the owner asked for the evidence behind it): primary sources with locators and dates (e.g. Gary Bernhardt "Boundaries", Cockburn on hexagonal architecture, Software Engineering at Google ch. 11–14 on test sizes and test doubles, Fowler on test pyramid and test doubles, any empirical studies on test speed, flakiness and maintainability). The repository: the two testing texts and `legacy/` for any code-structure rule the old kit had.

## Budget and stop
Stop when four to six practices are each named with their evidence and sources, and every paragraph of the standard is placed as present, unenforced or missing. About 40 minutes.

## Handed to
A research worker: reading code and outside sources that this session should not read itself.

---

entry: 86
kind: question
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: How do agent toolkits and coding-agent projects get agents to keep to code-structure and testing rules, with the fewest rules?
concerns: test-budget
status: open

## Question
How do current agent toolkits and coding-agent setups (for example Anthropic's and OpenAI's guidance on agent instructions, Claude Code memory files and hooks, AGENTS.md conventions, Aider and Cursor rules, published experience from teams running coding agents) get agents to actually follow code-structure and testing rules? What works and what does not: short rules files versus long ones, rules checked by a command or hook versus prose, examples and templates agents copy, linters and architecture checks (for example dependency rules, file-size or function-size limits, test-time checks), review by a second agent? What evidence is there for each?

Decision it serves: the form of the guardrails (what is a command or check, what is a short rule, what is a helper or example), keeping the rule set the smallest that works.

## Where to look
Outside sources, a fuller look: vendor documentation and engineering posts (Anthropic, OpenAI, GitHub, Cursor, Aider), and any study or benchmark on instruction-following with long versus short rule files, with locators and dates. The repository: how this kit already turns rules into checks (the kit-text proof rule in `govkit.yaml`, `govkit/docs/placement.md`), as one short note.

## Budget and stop
Stop when the main approaches are named with the evidence for each and a recommendation on which fit the kit. About 40 minutes.

## Handed to
A research worker: reading code and outside sources that this session should not read itself.

---

entry: 87
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: The suite is 32 test files and 750 cases; run one file at a time they sum to 805 s, with nine files over 39 s. Most of the time is many small git setups, not a few big tests. About half the time sits in cases that mostly assert printed text, and few of those read kit text files. Standard practice is size lanes, a per-file budget and name or file selection, and most of it fits `node --test` on Node 22.
concerns: test-budget
answers: 1, 2, 3
outcome: answered

## Answer

**Question 1: the surfaces and the measured times.**

Observed:
- `tests/govkit/` holds 32 `*.test.mjs` files (12,125 lines with 5 helper files), 750 cases by the runner's own count (my parse found 637 named top-level cases; `describe` blocks hold the rest). I timed each file once, alone, with `node --test <file>`. All passed. Sum of the 32 file times: 804.8 s; sum of case durations: 794.6 s.
- The slowest twenty files, seconds, cases passing:
  1. `complete-merge` 110.5 (35)
  2. `hand-packets` 87.3 (46)
  3. `deliver` 80.8 (31)
  4. `hand-rereview` 71.7 (27)
  5. `action-corrections` 71.4 (36)
  6. `complete-clones-and-checks` 61.4 (17)
  7. `action-intent` 55.7 (58)
  8. `open` 44.8 (33)
  9. `hand-return` 39.1 (26)
  10. `check-route` 31.1 (24)
  11. `install` 26.5 (20)
  12. `follow-up` 25.6 (24)
  13. `move-from-old-kit` 19.3 (21)
  14. `hand-end` 18.0 (8)
  15. `record` 10.2 (22)
  16. `integrate` 7.8 (18)
  17. `sweep` 7.0 (3)
  18. `launch` 5.6 (35)
  19. `batch3b` 4.8 (6)
  20. `release` 4.6 (7)
  The other twelve take 3.8 s or less each (`plan` 169 cases in 0.5 s, `render` 18 in 0.4 s, `foot`, `framework`, `records`, `migrate`, `models`, `git-store`, `launch-contract`, `convenience`, `usage`, `hold`).
- Nine files are over 39 s alone; `complete-merge` (110 s), `hand-packets` (87 s), `deliver` (81 s), `hand-rereview` (72 s), `action-corrections` (71 s) and `complete-clones-and-checks` (61 s) are over the guide's 60 s per-file budget. `tests/TESTING.md` says "no file is over 60 s alone" and lists the five longest on 2026-12-07 as 46, 45, 43, 42 and 32 s, so each of those is now 1.7 to 2.4 times as long, or my run was slower (see limits). The five files with the same names, in that list, are `deliver`, `complete-merge`, `hand-packets`, `complete-clones-and-checks`, `hand-rereview`.
- The 8 files over 40 s sum to 562 s of the 805 s (70%). The 32 files' time is concentrated: 285 cases over 1 s take 704 s (89%); 320 cases under 200 ms take 9 s together.
- The slowest single cases (s): `install` "update and version" 16.1 (a `describe` of several cases); `complete-merge` "merge-conflict, check-failed and change-failed refuse and change nothing" 11.6; `deliver` "a proof or the check that runs past the expected time passes… a run at the ceiling is a hang" 8.8 (real `sleep 1.5` and `sleep 5` with timeouts of 1 and 2 s); `complete-clones-and-checks` "local and remote default diverged" 7.0; `move-from-old-kit` "at scale…" 6.9; `hand-rereview` "route starts the delivery review…" 6.7.
- Configuration: `govkit.yaml` check is `node --test "tests/govkit/*.test.mjs"`, `timeout: 300` (expected seconds), `exclusive: host`; `ceiling` is not set, so the code default holds: 4 × timeout = 1200 s (`govkit/bin/lib/config.mjs:98`). A run over `timeout` passes and is only reported (`govkit/bin/lib/deliver.mjs:195`, `capabilities/review.md` scenario "a proof or the project's check runs past its expected time"). `tests/TESTING.md` states a different number: the everyday run's budget and target are 180 s, stopped at four times (720 s); the check's 300 s in `govkit.yaml` does not match it.
- The project's check is run once for each state of the code by `govkit deliver-check` at the start of the delivery review, and reused while the code is unchanged (`govkit/standards/testing.md`; `capabilities/review.md` "The project's check runs once"). Completion reruns it on the merge when main has moved; done in place also runs it, and a follow-up reports that it is thrown away when main moves.  `govkit/bin/lib/complete.mjs:519` runs a command at a 600 s kill limit.
- CI: `.github/workflows/check.yml` runs on push to `main` only, `ubuntu-latest`, Node 20.11 (the guide's target is Node 22; this host runs 22.23.3), `timeout-minutes: 15`, and runs the command from `govkit.yaml` by reading it with a regular expression. It sets no lane and no time budget besides the 15 minutes.
- The project's own evidence: follow-ups report check runs of 512.3 s (plan move-helper-small-faults), 427.2 s (card-lines-kept), 357.7 s (simple-work-approved-by-its-item) and 302.2 s (general-hand-over), all against "expected 300 s"; a task proof of 125.4 s against 120 s; a proof that ran `tests/govkit/*.test.mjs` for 264.5 s against 120 s; and an earlier everyday run of 223.1 s and 232.2 s against 180 s (both `done`). An open follow-up says the proof of a task is not run on its own when the check already runs the same files, and that 300 s is within ten seconds of what the suite takes. An open follow-up says the delivery-review start runs everything in one command for up to half an hour.
- Neither I nor the repository holds a single timed run of the whole glob. The run is not the file sum: Node runs several files at once (4 cores here), so the whole-suite time is below 805 s; the logged 357–512 s runs show it. I did not repeat a full glob run (one timed pass was the limit and I used it on the files).

Inferred:
- The cost is many tests that each build a scratch git repository and run the kit's commands through it, not a few giant ones. Building one approved-intent setup (`approveIntent`) takes 0.5 s; an empty scratch repo 0.03 s; with seed 0.07 s; `openChange` 0.12 s. A case of 3–16 s therefore does about 6–30 such steps, many commits, and in some files real timers.
- Gains are in a small number of files: the six files over the 60 s budget sum to 483 s (60% of 805 s).

Confidence: the file and case times are measured once. The host's load average was 2–2.7 over the preceding 15 minutes (other sessions share the machine), so the absolute times are noisy; the ranking is stable against the 2026-12-07 list in `tests/TESTING.md`.

**Question 2: wording pins, duplicates and heavy setups.** This is an estimate from a script that parsed each case for the kind of assertion it makes and the setup it uses, plus reading about thirty cases and the follow-ups. The script matched 637 of the cases to their times (720 s of the 795 s). Read the shares as bands, not exact figures.

- **Text assertions (tests asserting printed or recorded text).** 477 of 637 cases (75%, 632 s, 88% of matched time) contain at least one match, includes or exact-string assertion. 267 cases (42%, 376 s, 52%) have more than 60% of their assertions of that kind. The majority of these assert the text a command prints, or a section heading of a record or of the card the command prints, for example `action-intent.test.mjs:50–56` (headings of the planning start: "## The owner's request", "## Capabilities", "## Wanted items", "## Open follow-ups", "## Research entries", "## Open plans", "## Drafting"), `action-corrections.test.mjs:476–503, 595–603` ("### How it will be built", "### Actions that need your yes", "### Your choice", "### What the review found") and `action-intent.test.mjs:163–206` (the whole record foot). `hand-rereview.test.mjs` and `check-route.test.mjs` are mostly of this kind (14 and 10 prose matches). These are pins on output wording, which the testing standard allows "only for stable machine-consumed contracts".
- **Tests that read the kit's own text files.** Few: `plan.test.mjs:9` reads a record template and `render.test.mjs` reads cards (3 reads); the two together take under 1 s (169 and 18 cases in 0.5 s and 0.4 s). So the pins that read cards are cheap. The cost is in the pins inside slow cases. The open follow-up "Case tests pin prose headings of rules" (levels, 20261207) and the done one about two `hand-rereview` cases asserting "Not included here" are the same family: the pinned text is a heading in a rule or card the case prints.
- **Duplicate proof.** The same setup, a plan taken through intent approval, open, review and delivery, is rebuilt in many files: `openChange|approveIntent|draftChecked|reviewed|toMeaning` appear 27 times in `action-corrections`, 28 in `action-intent`, 37 in `open`, 22 in `complete-merge`, 17 in `check-route`, 16 in `complete-clones-and-checks`. Whether the case on top of a setup proves something no other case proves I could judge only for a few. Named candidates for overlap, from names alone and not verified by reading: the 17 cases of `complete-clones-and-checks` repeat the clone, remote and diverged-default setup that `complete-merge` also builds; `hand-rereview` ("re-review: a changed Meaning…", "a second delivery review gets the earlier findings…") and `hand-packets` both build full packets; `action-corrections` "rounds since the owner" (5.1 s) and `check-route` both exercise the two-round rule. The open follow-up "Each task's proof covers only its own files… pins in files no task names (`complete-merge`, `complete-clones-and-checks`)" says these pins are shared by changes to behaviour. I found no repeated case that I can call exact duplicate. Estimated share: not measured; I'd expect 10–20% of the time to be removable overlap, from the sample, with low confidence.
- **Real processes.** 27 cases (35 s, 5%) start a real process (`spawnSync`, `execFileSync` of other than `git`, or `KIT` through `node`): `convenience` (11 spawns in 5 cases), `move-from-old-kit` (8), `action-intent` (5), `deliver` (5), `install`, `follow-up`, `sweep`, `release`, `git-store`. These are cheap against the whole.
- **Git repositories and worktrees.** 420 cases (66% of cases, 700 s, 97% of matched time) create a temp repository, worktree or a bare origin. By file, git-related counts are highest in `move-from-old-kit` (87), `open` (80), `action-intent` (46), `complete-clones-and-checks` (45), `install` (43), `deliver` (39), `complete-merge` (38). This is the main cost. A cheaper setup is possible only where the case does not test repository shape: `tests/TESTING.md` and the testing standard already say a temporary repository is kept "only when the behaviour depends on repository shape or lifecycle". Cases of `complete-merge`, `deliver`, `hand-packets` that test only a refusal or a printed message and still build a worktree are the candidates. Cases that clone and merge are the intended large setups.
- **Real sleeps.** `deliver.test.mjs` uses `sleep 1.5`, `sleep 5` and holds a lock with real timers at lines 43–47, 89, 325–354: about 12 s of waiting. Google's book names sleeps as the main avoidable slowness.
- **Ten largest by time (the case, its share of 795 s):** `install` "update and version" 16.1 s (2.0%); `complete-merge` "merge-conflict, check-failed and change-failed refuse…" 11.6 s (1.5%); `deliver` "ran past the expected time… ceiling is a hang" 8.8 s (1.1%); `complete-clones-and-checks` "diverged default" 7.0 s; `move-from-old-kit` "at scale, paths into the old folders" 6.9 s; `hand-rereview` "route starts the delivery review…" 6.7 s; `complete-clones-and-checks` "a change that edits the publication policy" 6.5 s; `install` "the visible notice, the commit hooks line…" 5.8 s; `deliver` "a delivery check that ran long offers one follow-up…" 5.5 s; `hand-rereview` "re-review: a changed Meaning…" 5.3 s. Together 80 s (10%). By file, the offenders are the six over 60 s above. I have not read every one of these to say whether the pinned text or the setup dominates.
- Time that could be won by removing or shrinking cases alone, as an estimate: the cases mostly of text assertions are 52% of the time, but a case is not removable because its assertions are text; most also prove a behaviour (a refusal, a record written). What can be won by removing the text pins in them is, I think, small in seconds (the assertions are cheap) and large only if a case is deleted with its setup. Splitting lanes and cutting setups win more per change than deleting assertions.

**Question 3: established practice (see External sources).** Options: (a) size lanes with a per-size time limit, (b) a fast everyday lane and a fuller lane before merging, with the slow lane run apart, (c) a per-file time budget that warns first and fails at a ceiling, (d) selection of tests by what changed, (e) a rule against change-detector tests and a limit on adding tests, (f) sharding. Fit with `node --test` on Node 22 is given with each source.

## Repository surfaces

- `tests/govkit/*.test.mjs` (32 files) and helpers `fixtures.mjs`, `action-shared.mjs`, `complete-shared.mjs`, `hand-shared.mjs`, `flow.mjs`: exists. The suite; times above.
- `tests/TESTING.md`: exists. The project's testing guide: level Growing (owner, 2026-12-06), sizes, lanes (everyday = `tests/govkit/`; slow = scratch trial), per-file 60 s, everyday run 180 s, run once per change, quarantine, "when two runs in a row are over 180 s a follow-up is offered", cost review of any new test file over 20 s alone, "Tests by changed path: not yet proven". Its numbers differ from `govkit.yaml` and from the measured times.
- `govkit/standards/testing.md`: exists. The standard: who runs what, tests earn their cost, large and long tests in the slow lane, "Text assertions: exact-text assertions are tests only for stable machine-consumed contracts", fixtures and cleanup rules, Start/Growing/Large levels, and "only the owner decides … to allow a test over its time budget, to raise a limit, to move tests between lanes".
- `govkit.yaml`: exists. The check command, `timeout: 300`, `exclusive: host`; no `ceiling`; no lane.
- `govkit/bin/lib/config.mjs` (check parsing, default ceiling 4 × timeout), `govkit/bin/lib/deliver.mjs` (runs proofs and the check, records time, long runs, ceiling hang), `govkit/bin/lib/check-lock.mjs` (one check at a time), `govkit/bin/lib/complete.mjs` (check at the merge, 600 s kill at line 519), `govkit/bin/lib/integrate.mjs`: exist. The mechanisms that run and time the check.
- `.github/workflows/check.yml`: exists. CI on push to main, Node 20.11, 15 min.
- `capabilities/review.md` (scenarios: mechanical check, past expected time, one check at a time, project's check runs once), `capabilities/completion.md` (merge only if the project's check has passed on the merged code), `capabilities/proportion.md` (done in place and the check): exist. No requirement names test lanes, a time limit or a count of tests; a grep of `capabilities/` for lane, time limit, budget and everyday found none. The time limit and lanes are in the guide and the standard only.
- `tests/scratch-trial/`: exists. The slow lane (README, seed, task example), not in the everyday run. `govkit/audit/four-ways-trial.md` is the other slow-lane trial.
- `govkit/PLAN.md`, `govkit/docs/completion.md:256` ("project's everyday tests only, and short"): exist, background only.
- Follow-ups (`bin/govkit follow-up list`): exist. Long runs: `the-project-s-check-ran-long-in-plan-*` (357.7, 302.2, 427.2, 512.3 s), `proof-node-test-tests-govkit-action-corr-…` (125.4 s), `proof-node-test-tests-govkit-test-mjs-of-…` (264.5 s), `the-everyday-test-run-*` (done). Slow lanes: `the-testing-standard-says-agents-never-r-…` (standard, guide and live-check standard disagree on who runs a slow-lane trial), `a-project-s-slow-lane-runs-apart-from-th-…` (slow lane on the home laptop through remote-test). Done in place and the check: `when-main-moves-while-the-project-s-chec-…` and `at-a-delivery-a-task-s-proof-is-not-run-on-…` (proofs repeat what the check runs; 300 s is ten seconds from the suite's time), `the-start-of-a-delivery-review-runs-ever-…`. Pinned prose: `case-tests-pin-prose-headings-of-rules-t-…` (open), `the-two-hand-rereview-test-mjs-cases-abo-…` (done), `the-planning-only-test-every-field-line-…` (a test whose half proves nothing), `the-planner-is-shown-for-each-file-a-tas-…` (the test files that pin a file), `each-task-s-proof-covers-only-its-own-fi-…`.
- Open plans for this: none found under `plans/` with a test-budget name besides this change.

## External sources

Read on 2026-12-09.
1. Node.js test runner documentation, `https://nodejs.org/api/test.html` (page shows v26.14.0; this host runs 22.23.3, CI 20.11). Shows: `--test-name-pattern` and `--test-skip-pattern` (regular expressions, repeatable; they do not change which files run); `run()` option `shard {index, total}` splitting test files; `timeout` option (default Infinity, inherited by subtests); `--test-concurrency` (child processes at a time, one per file); `skip`, `todo`; `--watch` (stable in v26.14); test tags and `--experimental-test-tag-filter` (added v26.2.0, "early development", so not on Node 22); `--test-randomize`, `forbidOnly`. I did not read `cli.html` and did not verify the `--test-timeout` or `--test-shard` flag spellings on Node 22; check with `node --help` before planning on them.
2. Google Testing Blog, "Test Sizes" (13 Dec 2010), `https://testing.googleblog.com/2010/12/test-sizes.html`. Sizes small, medium, large by what a test may do, with a time limit per size; a comment in the page names the 60 s limit for small tests. The post itself I read only by search; the comments confirm the limit.
3. Software Engineering at Google, ch. 11 "Testing Overview", `https://abseil.io/resources/swe-book/html/ch11.html` (book 2020, page read 2026-12-09). Size is defined by resources (processes, memory, time), not lines; small tests run in one process, may not sleep or do I/O; "teams at Google will frequently isolate their large tests … running them only during the build and release process"; sizes are enforced by tooling; suites "slow … swamped by a large number of individually slow test cases"; sleeps add minutes; "set appropriate performance goals and refactor slow or marginal tests"; brittle tests over-specify outcomes; the suggested 80/15/5 mix.
4. Bazel default timeouts per size class (small 60 s, medium 300 s, large 900 s, enormous 3600 s): second-hand, from the summary of `arlabs.tech` "Test budgets for AI coding agents" (search result, not fetched in full). Treat as unverified until Bazel's own `test-encyclopedia` is read.
5. Google Testing Blog, "Testing on the Toilet: Change-Detector Tests Considered Harmful" (27 Jan 2015), `https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html`, and "Prefer Narrow Assertions in Unit Tests" (4 Apr 2024). Tests that restate the code's exact output fail on refactoring and prove little. Seen as search results only, not read in full; a 2018 reply by the author says testing an error message is right when the message is a contract for its audience.
6. Martin Fowler's site, Paul Hammant, "The Rise of Test Impact Analysis" (22 Aug 2017), `https://www.martinfowler.com/articles/rise-test-impact-analysis.html`; Yang et al., "Revisiting Test Impact Analysis in Continuous Testing" (TSE 2021), `https://jinqiuyang.github.io/papers/testImpactAnalysisTSE2021.pdf`. Selecting tests from a map of which files each test uses; the study found that around 50% or more of the tests are still selected for small daily changes. Search snippets only.

Options and how each fits `node --test` on Node 22 with no new dependency:
- **A. Lanes by directory or file name** (everyday, full-before-merge, slow on demand; sources 2, 3). Fits: a glob per lane (`node --test "tests/fast/*.test.mjs"`), one command per lane in `govkit.yaml` or a script. Tags would do it by label but need Node 26.2; not available here.
- **B. A per-file budget that warns, and fails at a ceiling** (3; this repo's guide already has 60 s and 4×). Fits only by hand: `node --test` has no budget and passes slow files; a small script can read each file's duration from the runner's output (`duration_ms` in TAP, which I used) and warn over a limit and fail at a ceiling. Per-test `timeout` option catches a hang, not slowness.
- **C. Selection by what changed** (6). Fits partly: a script maps changed paths to test files and passes them to `node --test`; `--test-name-pattern` only selects within the files that run. The guide already says this is not relied on until real changes show it runs a test for every changed path; study 6 suggests selection saves little (half of tests still run) without a dependency map.
- **D. A rule against change-detector and prose-pinning tests, and a limit on new tests or on a file's added time** (3, 5; testing standard "Text assertions", guide "cost review: a new file over 20 s alone is named"). Fits: it is a review rule with a script check at most (count of `match(/…/)` against kit text, new file time from the same duration parse).
- **E. Sharding or more concurrency** (1). `run({shard})` and `--test-concurrency` fit, but the host has 4 cores and shares them between sessions, so it gains little here; it suits CI.

## What this changes

- The item's reach is the six files over the guide's own 60 s limit and their shared setups; the guide's numbers (180 s target, 60 s per file) disagree with `govkit.yaml` (300 s) and with the measured times, so the item must first decide which numbers are true, and who may change them (the standard says only the owner may raise a limit or move tests between lanes).
- No requirement in `capabilities/` governs lanes or time limits; they live in `tests/TESTING.md` and the standard. If the item adds a lane, a budget or a limit on new tests as a requirement, it adds a requirement (for example under `capabilities/review.md` next to "past its expected time"); if it only edits the guide and `govkit.yaml`, it adds none.
- Lanes alone do not cut the time unless some of the 805 s moves out of the everyday run. A split by size would move cases that do real clones or timers, and the standard already puts "long tests" in the slow lane, where agents never run them.
- Removing wording pins in themselves saves little time (their assertions are cheap); the saving comes from cases whose only purpose is a text check but that build a full setup, and from shared setups. A rule for new tests should be about setup cost and about what is pinned, not about case count.
- CI uses Node 20.11 while the guide targets Node 22; features in option A to E must be checked on both.

## Not checked

- Time of one full glob run and its split across 4 cores; the 357–512 s logged runs are from follow-ups, not reproduced. Reason: one timed pass allowed, spent on per-file times.
- Whether the slower numbers against the 2026-12-07 guide come from load (the load average was 2–2.7 during the run) or from growth; not rerun, by rule.
- Which cases are exact duplicates: I read about thirty cases and the names of the rest, not all 750. The shares for text assertions, git setups and processes come from a script's pattern counts, not from reading each case.
- Commit trailers: I did not scan the history for per-change check times beyond the follow-ups, which carry them.
- `cli.html` of Node, Node 22's flag spellings, Bazel's own documentation, the full text of sources 2, 5 and 6, and the scratch trial's cost.
- No test was changed or removed; nothing was committed.

## Supersedes

none

---

entry: 88
kind: report
record: research
action: planning
route: intent approved and planning
date: 2026-12-09
session: 01a258ea-2891-7389-a047-b58d16c08701
authority: none needed
base: f6d63824d
summary: About half of the six slowest files' cases (roughly 105 of 188) test a decision that a plain function could answer, and about 37% need a real repository. A one-helper snapshot cut one file from 89.7 s to 66.3 s (26%). The testing standard has no rule on code structure, and the established practice for one is functional core, imperative shell, with fakes at the edges and size lanes. For agents, the evidence favours a short rule file plus checks that a command runs.
concerns: test-budget
answers: 4, 5, 6
outcome: answered

## Answer

### Question 1: how far the suite follows from how the code is built

Observed (repository, this run):
- `plan.mjs` (1032 lines) imports nothing but `paths.mjs` and `profiles.mjs`: no file or git call (`govkit/bin/lib/plan.mjs:3-4`). Its parser and checks are plain: `parsePlan` 643, `checkPlan` 706, `follows` 618, `checkItem` 314, `planShown` 876. Its test file `plan.test.mjs` runs 169 cases in 0.5 s (earlier report), about 340 cases a second. The git-built files run about 1 case a second (`hand-packets` 46 cases in 87 s). Where a decision is a plain function, the suite is already cheap.
- The other four large files mix decision and file or git work in the same function. Counts are lines that match a file or git call, out of the range's lines:
  - `action.mjs` (1812 lines, 79 I/O lines): `routeRun` 870-1420 is one 551-line function with 31 I/O lines. `startRun` 432-611 has 23 of 180. `draftPlanRun` 1637-1812 has 27 of 176. Smaller decisions take `repo` and read git themselves: `reviewedPlan` 122, `itemsMoved` 135, `recheckDue` 155, `approvalsAt` 175 (reads a ledger at a ref, then parses and filters it; only the read needs git), `checkReviewedPlan` 205, `checkRatingsHeld` 702. `nextOf` 251-296 has 3 I/O lines in 46 and is nearly plain already.
  - `hand.mjs` (1060 lines, 32 I/O lines): `reviewInputs` 216-306 reads git (12 I/O lines) and builds the packet text. `handRun` 322-472 is 151 lines with 9. Already plain and exported: `splitPacket` 55, `sizeOf` 72, `normalResult` 39, and the helpers `resultProblem` 513 and `costText` 540. The launcher is already a port: `ctx.launcher`, and the tests put a fake `paseo` script behind it (`tests/govkit/hand-shared.mjs:22-45`).
  - `complete.mjs` (572 lines, 32 I/O lines): `simpleReport` 139-162 has 0 I/O lines and builds the whole report from a ledger. `completionBlocks` 163-214 has 5 of 52. The merge `acceptedRun` 244-343 has 13 of 100, and it must be real.
  - `record-cmd.mjs` (615 lines, 36 I/O lines): the checking functions are nearly plain over text: `analyseLedger` 361-404 and `analysePlan` 522-536 have 0 I/O lines. They take `ctx` for `repo` and `kitRoot`, and `analyseLedger` calls `planText(repo, …)` and `holdsOfDraft(repo, …)`. The file work is at the edges: `recordNewRun` 190-237 and `prefill` 414-440.
  - No seam exists for git or the file system. Every function imports `git`, `readAt`, `readFileSync` and so on directly from `git-store.mjs` or `node:fs`, so a test can only run them against a real repository. Only the launcher is injected.
- Test helpers build a real repository for nearly every case. 30 of 37 test files use `inRepo` or `mkdtempSync`. `fixtures.mjs:inRepo` runs about 5 git commands. `approveIntent` and `openChange` add many commits. `begin` and `planned` in `hand-shared.mjs:78-95` build the same state again for 37 and 19 cases.

Estimate (my reading of case names, a keyword script and about 20 case bodies read; bands, not exact). "Plain" means the claim is a decision or a text built from data that a plain function could answer in memory. "Real" means the claim is a merge, branch, worktree, clone, remote or default-moved behaviour. "Mixed" means a real setup is needed but the claim is plain:

| File (alone) | Cases | Plain | Real git | Mixed | Basis |
|---|---|---|---|---|---|
| `complete-merge` 110 s | 35 | ~12 | ~19 | ~4 | Real: merge, push, default-moved, done-in-place branch and folder (26, 65, 103, 225-279, 311-354, 456, 517-542). Plain: the report text (368, 372, 393, 399), the observed-field check (188), requirement-file and list refusals for done in place (484, 502), stale items (168), start text (256). |
| `hand-packets` 87 s | 46 | ~30 | ~14 | ~2 | Plain: packet text (30, 55, 73), the refusal list (116), profile and model choice (146, 546-572), result parsing and wait states (183, 206), status text (319, 337). Real: workspaces on a worktree (296, 307, 468, 619-719), a branch moved since the hand-over (359). |
| `deliver` 81 s | 27 | ~12 | ~13 | ~2 | Plain: who reviews (135-173, 379, 415, 424), the long-run follow-up (339), `commandsOf` (36). Real: the proofs and the project check as real processes (42-93), a merge brought in (70, 275). The real sleeps of 1.5 s and 5 s (324) belong to a clock seam. |
| `hand-rereview` 72 s | 27 | ~17 | ~6 | ~4 | Plain: packet text for re-reviews (60-207), split packets (217), cost lines (252, 261). Real: sessions and workspaces (308-352), and route starts that need commits (377-487). |
| `action-corrections` 71 s | 36 | ~26 | ~6 | ~4 | Plain: routing from the ledger and plan (25, 71, 106, 400-534, 559-645), findings (125-179), rounds (283, already plain). Real: withdrawn removes the branch (654), a start that opens a worktree (268). |
| `complete-clones-and-checks` 61 s | 17 | ~8 | ~9 | 0 | Real: clone, bare origin and diverged default (23-187). Plain: reuse or rerun of the project check (229-257), record fills (207, 215), item blobs (98, 119). |
| Total | 188 | ~105 (56%) | ~67 (36%) | ~16 (8%) | |

Weighted by each file's time, the plain cases are about 255 s of these files' 482 s (about 53%), or about 32% of the 805 s sum. Inferred: if the matching functions were extracted and tested in memory, most of that time goes, but not all of it. The one real case per path stays, and the extraction work is large. I put the saving at 150-200 s of the file sum, with low to middle confidence. The suite's whole-run time is lower than the sum, because Node runs 4 files at once.

One snapshot trial (measured once each way, in a scratch copy of the repository at `f6d63824d`, with `legacy/` left out, on this host at load average about 4; the repository was not changed and the copy is deleted). The file is `hand-packets.test.mjs`, 46 cases. The helper change is in `hand-shared.mjs` only, about 25 lines:
- Baseline: 46 pass, `duration_ms` 89,662 (real 1 m 29.7 s; user 35.6 s, sys 51.5 s).
- Snapshot of `begin` only (seed and `approveIntent` built once, then `rm -rf .git` in the fresh scratch repo and `cp -a` of the snapshot over it): 46 pass, 84,495 ms. 6% saved.
- Snapshot of `planned` too (the opened and planned change built once per distinct plan text, copied per case, then `git worktree repair <wt>` because worktrees keep absolute paths): 46 pass, 66,290 ms. 26% saved, 23 s on this file.
- Fidelity: all 46 cases passed with the copied state, so nothing that those cases check depends on a fresh commit hash or date. It reuses identical hashes and timestamps for every case, which would hide a bug that depends on them being different. The first attempt failed because git object files are read-only, so the copy must replace `.git`. Cases that change the repository's location, or that depend on a worktree path being created by the case, still need the live build.
- What remains: 66 s for 46 cases is still about 1.4 s a case. The rest is each case's own steps (several commits, a fake `paseo` that is a Node script started on every launcher call) and `sys` time. I did not profile this.
- Inference: the same pattern fits `hand-rereview` (`planned`, 19 uses), `hand-return` and the `flow.mjs` builders (`openAndPlan`, `toCompletion`) in `action-corrections`, `complete-merge`, `deliver` and `open`. I would expect 20-30% off each, so perhaps 100-150 s of the 805 s sum, but I measured only one file.

What each item can win, and the order (my recommendation for the decision):
- First item (suite back in its limits): snapshots of the repeated setups plus the fake clock for the real sleeps in `deliver` (about 12 s) fit it. They change test helpers, not the code. Together I'd expect about 150 s off the sum, which is enough to pull `hand-packets` and `hand-rereview` under 60 s but not `complete-merge` (110 s, mostly real merges) or `complete-clones-and-checks` (61 s, real clones). Those two stay near or over the budget until their cases are split or trimmed, or the guide's budget is changed by the owner.
- Third item (code reworked for in-memory tests): the largest possible win, about 150-200 s, but it is large work in files that every change touches. It pays most at four seams: the packet builder (`reviewInputs`, `hand.mjs:216`), the report and completion blocks (`complete.mjs:139-214`), the routing decision (`nextOf`/`routeRun`, `action.mjs:251, 870`) and the review-routing decisions in `deliver.mjs`. Do them one by one, each when a change already touches that code, and start with the first and second.
- Order: first item before the third, because it is cheap, needs no code change, and does not depend on the third. The third needs a rule (Question 2) so that new code lands in the shape it wants.

Confidence and limits: the code mix (line counts and ranges) is observed. The shares per file are my judgment from names and a sample, and are bands of about ±10 points. The snapshot saving is one run on a loaded host. I did not time cases one by one, so "plain" cases are not weighted by their own time.

### Question 2: established practice for code that keeps tests small, against the standard

Practices, with evidence:
1. **Functional core, imperative shell.** Decisions are plain functions over values; the shell does I/O and calls them. Source: Bernhardt, "Boundaries" (SCNA 2012, and the screencast "Functional Core, Imperative Shell"). The talk's own description: simple values as boundaries between components, and isolated unit testing with and without test doubles. Evidence is experience, not a controlled study. Fit: this is the move Question 1 describes; `plan.mjs` and `roundsSince` already are such a core and are the cheap tests in this suite (169 cases in 0.5 s).
2. **Ports and adapters.** The application runs with no UI or database, behind ports with adapters at the edges, so that automated tests drive it in isolation. Source: Cockburn, "Hexagonal Architecture", HaT Technical Report 2005.02 (2005-09-04). Its stated intent includes development and testing "in isolation from its eventual run-time devices and databases". Evidence is experience. Fit: the launcher port in this kit is built this way; git and the file system are not.
3. **Test size by resources, with a lane for the big ones.** Small tests run in one process and may not sleep or do I/O; medium on one machine; large anywhere; "teams … frequently isolate their large tests … running them only during the build and release process". Sources: Software Engineering at Google (Winters, Manshreck, Wright, 2020), ch. 11 "Testing Overview"; the Google Testing Blog "Test Sizes" (2010-12-13). Empirical support: Listfield, Google Testing Blog "Where do our flaky tests come from?" (2017-04-17) found that larger tests (binary size, RAM, libraries) are more likely to be flaky (the figures 0.5%, 1.6% and 14% by size reach me only second hand, from a third-party summary; the post says larger is flakier). Micco, "The State of Continuous Integration Testing @Google" (ICST 2017 keynote): almost 16% of 4.2M tests have some flakiness, and 2-16% of compute goes to rerunning them. Fit: `tests/TESTING.md` already has sizes and lanes.
4. **Test doubles: prefer real, then fakes, then mocks; seams by dependency injection.** The book (ch. 13): "prefer realism over isolation", a fake is "a lightweight implementation of an API that behaves similar to the real implementation", dependency injection is "a common technique for introducing seams", and improper doubles make tests "brittle, complex, and less effective". Fowler, "Mocks Aren't Stubs" (2007) and "TestDouble" (2006) give the same vocabulary. Empirical: Spadini et al., "To Mock or Not to Mock? An Empirical Study on Mocking Practices", MSR 2017 (pp. 402-412; I first wrote 2019 from memory and the search result corrected it): in 4,419 test units, 25% hold a mock, and only 6.7% of dependencies are mocked; developers mock what is slow, hard to set up or external. Fit: tension. The book prefers real implementations; the speed here comes from in-memory fakes of git, which the book would accept only for a fast, faithful fake. The case for a core is that it needs no double.
5. **Test pyramid (or trophy): many small tests, few big ones.** Fowler, "The Practical Test Pyramid" (Vocke, 2018) and "TestPyramid" (2012); the book's suggested 80/15/5 mix (ch. 11). Evidence is experience; the book says the mix is a guide and varies. Fit: this suite is inverted: 66% of cases build a repository, and the earlier report counted 285 cases over 1 s that take 89% of the time.
6. **Test only through the outside interface, and avoid tests that restate the output.** Book ch. 12 "Unit Testing" (test behaviour through public APIs); Google Testing Blog, "Change-Detector Tests Considered Harmful" (2015-01-27; from the earlier report, not re-read) and "Prefer Narrow Assertions in Unit Tests" (2024). Fit: the standard has this (`Text assertions`) but 477 of 637 cases (earlier report) contain a text assertion.
7. **Sleeps and flakiness.** Luo, Hariri, Eloussi, Marinov, "An Empirical Analysis of Flaky Tests", FSE 2014: of 161 classified fixes, async wait 45%, concurrency 20%, order dependency 12%. The book: small tests may not sleep. Fit: the suite's real sleeps (`deliver.test.mjs:43-47, 89, 325-354`) are the main avoidable wait, per the earlier report.

Where the evidence is thin: for 1 and 2 there is no controlled study that I found; the evidence is the authors' experience plus later large-project practice (Google's book). I did not find a study that shows a structure rule makes a suite faster. Confidence: high that the practices are standard, middle that they fit this kit's size.

The standard against the practices (`govkit/standards/testing.md`, paragraph by paragraph; "enforced" means a command or check refuses or reports it):
- Who runs what: present, enforced (`deliver-check` runs once per state). "Keep the project's check short": present, reported only.
- Tests earn their cost: present, not enforced (judgment at review).
- What the owner decides: present, in `always.md` rule 1 for approvals; not enforced for lane moves.
- One behaviour, small by default (small means in-process): present, not enforced, and contradicted in practice: the guide calls Medium (temporary repositories) "most of the kit's tests" and 66% of cases build a repository.
- Large tests: present, partly enforced by lane convention; none is in `tests/govkit/`.
- The plan's tests and the executor's: present, not enforced.
- Hangs and flaky tests: hang enforced (4 × timeout stops a run, `config.mjs:98`); flaky is a rule with no check.
- Text assertions: present, not enforced; the earlier report counts 477 of 637 cases with a text assertion.
- Cheap checks stay light: present.
- The testing guide: present; numbers in the guide, `govkit.yaml` (300 s) and the measured times disagree (earlier report).
- Broad runs: present, partly enforced (reuse of the check).
- Fixtures and harnesses ("a temporary repository only when the behaviour depends on repository shape"): present, not enforced; 420 of 637 cases build one.
- Cleanup ("prove it mechanically, for example with a runner guard"): present; I found no such guard in `tests/govkit/` (grep for left-behind folders found only a hand-over folder check at `hand-rereview.test.mjs:426`); 29 `kit-test` or `govkit-hand` folders are in `/tmp` now, which I did not check or touch.
- Start, Growing, Large levels: present, reported only ("a run over its budget passes and is reported").
- Left out: present.
- Missing: any rule on code structure (separating decisions from file and git work, injecting those as seams, a plain function for each decision, a fake for a slow dependency); any rule on the cost of a case's setup (a per-case time or a count of commits or processes); any mention of test doubles, fakes or mocks (grep of the standard and the guide for double, mock, fake and stub finds nothing); a per-case limit (only a per-file one); a check that reads what a file builds.
- `legacy/` had one sentence: the rule `build.coding` (`legacy/framework.md:2913`) says "Make deterministic logic understandable and testable on its own, without reshaping production design for tests, and extract shared logic only for demonstrated reuse or a stable production boundary". The minimal kit did not carry it over (it appears only in `govkit/audit/rules-evidence.md:296-298`, `rules-left.md:746`). It is weaker than what is wanted here and partly opposed: it forbids reshaping production design for tests.

Decision it serves: the guardrail item adds a small number of new rules and enforces some existing ones. The standard's existing paragraphs on small tests, text assertions and fixtures are the ones that the suite breaks, so enforcing them (a count or time report per file) comes first. The smallest new set that the evidence supports is: (a) a decision that can be a plain function is one, with file, git and clock work at the edge (a rule, with `plan.mjs` as the example); (b) a case's setup cost is stated when a file adds more than a set cost; (c) a sleep is a clock seam, not a real wait. Three rules, one of which replaces the legacy sentence.

### Question 3: how agent setups get rules followed

What the sources say (each with its evidence):
1. **Short, concrete rule files.** Claude Code docs, "How Claude remembers your project" (code.claude.com/docs/en/memory, read 2026-12-09): "Claude treats CLAUDE.md files as context, not enforced configuration"; write instructions "concrete enough to verify"; "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence"; move part-of-the-codebase instructions into path-scoped rules. OpenAI's Codex customization page (learn.chatgpt.com/docs/customization/overview): "Keep it small", for rules that apply every time. Cursor's rule guide: "Keep rules under 500 lines", split into composable rules, give concrete examples or referenced files (the Cursor text reached me through a third-party quote of cursor.com/docs/context/rules). Evidence beyond vendor advice: Gloaguen et al., "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?" (arXiv 2602.11988 v3, 2026): context files "does not generally improve task success rates, while increasing inference cost by over 20% on average"; the instructions in them "are well followed", repository overviews are not helpful; useful for "non-standard coding practices"; the authors advise that human-written files describe only minimal requirements. That is one study, Python-biased per a reviewer's note, and it measures task success, not adherence to a structure rule.
2. **Many instructions at once.** Jaroslawicz et al., "How Many Instructions Can LLMs Follow at Once?" (IFScale, arXiv 2507.11538, 2025): even the best frontier models reach only 68% at 500 instructions at once (a keyword task, from the abstract). It is a stress test on an old model set, and a replication note says the headline has moved (the Arize replication; I did not read it). It supports "fewer rules", not an exact count.
3. **A command or hook, not prose.** Claude Code best practices (code.claude.com/docs/en/best-practices): instructions are "non-deterministic" (prompt, CLAUDE.md, skill) or deterministic (settings, hooks): "there's no guarantee that it'll follow your instructions". Hooks guide (code.claude.com/docs/en/hooks-guide): hooks "give you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them". Aider runs a lint command and a test command after every edit and feeds the failures back (aider.chat/docs/usage/lint-test.html, `--lint-cmd`, `--auto-lint`). These are vendor documentation; I found no study that compares adherence with and without a hook. The argument is by construction: a check that fails the run cannot be forgotten.
4. **Examples and templates the agent copies.** Cursor's guide and Aider's conventions page both say to give examples or referenced files (aider.chat/docs/usage/conventions.html: a small markdown file of conventions). OpenAI's code-review rules post advises outcomes, "not function names that may change". No measured comparison found.
5. **Architecture and size checks (dependency rules, file or function size, test-time limits).** I searched for evidence on ArchUnit and dependency-cruiser style checks, and the search was rate-limited; I read nothing on them, so this is from general knowledge only and not evidence here. Test-time checks are what `tests/TESTING.md` already plans (per-file 60 s, the cost review of a file over 20 s).
6. **Review by a second agent.** The kit already does this (plan review, delivery review). Evidence of its effect on rule adherence: none found in this pass.

How the kit already turns rules into checks (one note): the placement guide (`govkit/docs/placement.md`, principle 1 and the test at row 1) says prose only for judgment: what a program can measure, derive, refuse or write goes in a command, and a sentence stays only on evidence. `govkit.yaml` adds project rules for planning, plan review and delivery review: a plan that adds kit text proves that no command or record can hold it and gives file sizes before and after; both reviewers check each row against the placement guide. So the kit's way already is "command first, short prose for judgment". `AGENTS.md` is 18,753 bytes; the standard is 7,889 bytes.

Recommendation, in order of fit to the kit:
- A check that runs in the existing check command and fails or reports: a per-file time report that already exists in the check's output, plus a per-case setup count and a text-assertion count per file; these are cheap to write and cannot be forgotten. This is the main form.
- One short rule (a few lines) in `govkit/standards/testing.md`, for the part that is judgment: where a decision lives (a plain function with I/O at the edge). Point to `plan.mjs` and one test as the example the agent copies.
- A helper agents copy: the snapshot helper of Question 1 in `fixtures.mjs`, so the cheap way is the easy way.
- Keep the rule set small: add the three rules of Question 2 and cut the legacy sentence's duplicate; none beyond that until a measurement shows a need.
- Do not rely on a longer rules file: the study (1) and the vendor guidance agree that adherence falls and cost rises with size.

## Repository surfaces

- `govkit/bin/lib/action.mjs`: exists. 1812 lines; `routeRun` 870-1420 (551 lines, 31 I/O lines); git and file reads inline in decisions (122, 135, 155, 175, 205, 702); `nextOf` 251 nearly plain. Question 1.
- `govkit/bin/lib/hand.mjs`: exists. `reviewInputs` 216-306 (reads git, builds text); `handRun` 322-472; plain exports `splitPacket` 55, `sizeOf` 72, `normalResult` 39. Question 1.
- `govkit/bin/lib/plan.mjs`: exists. 1032 lines, no file or git call; the model of a plain core. Question 1.
- `govkit/bin/lib/record-cmd.mjs`: exists. Checking functions 361-404 and 522-536 plain over text; file work at 190-237 and 414-440. Question 1.
- `govkit/bin/lib/complete.mjs`: exists. `simpleReport` 139-162 plain; `completionBlocks` 163-214; `acceptedRun` 244-343 real merge. Question 1.
- `govkit/bin/lib/git-store.mjs`: exists. `git`, `readAt`, `listAt` imported directly everywhere; no seam. Question 1.
- `govkit/bin/lib/finding.mjs` (`roundsSince`): exists. A plain function tested by `action-corrections.test.mjs:283-304`. Question 1.
- `tests/govkit/fixtures.mjs` (`inRepo`, `seed`, `approveIntent`, `openChange`), `flow.mjs` (`openAndPlan`, `toCompletion`), `hand-shared.mjs` (`begin`, `planned`, `FAKE` paseo), `action-shared.mjs`, `complete-shared.mjs`: exist. The repeated setups and the launcher fake. Question 1.
- The six slow test files `complete-merge`, `hand-packets`, `deliver`, `hand-rereview`, `action-corrections`, `complete-clones-and-checks` (`tests/govkit/*.test.mjs`): exist. Case lists classified above.
- `tests/govkit/plan.test.mjs`: exists. 169 cases in 0.5 s. Question 1.
- `govkit/standards/testing.md` and `tests/TESTING.md`: exist. Placed paragraph by paragraph above. Question 2.
- `govkit/standards/testing-guide.md`: exists. The template for a project's guide (sizes, processor-time budgets); no code-structure line. Question 2.
- `legacy/framework.md:2913` (rule `build.coding`): exists but not used in the minimal kit. The one earlier sentence about testable logic. Question 2.
- `govkit/audit/rules-evidence.md:296-298`, `rules-left.md:746`: exist. Where that sentence was dropped. Question 2.
- `govkit.yaml` and `govkit/docs/placement.md`: exist. The kit-text proof rule and the placement test. Question 3.
- `.govkit/drafts/plan-test-budget/research.report.md`: exists. The earlier report on test-budget (times, text-assertion and git counts, options A-E); cited, not redone. Questions 1 to 3.
- `.govkit/drafts/plan-test-budget/item.*.md` (`check-time-budget`, `fast-and-full-lanes`, `kit-suite-within-budget`): exist. The wanted items this report informs; I did not read them.
- A runner guard for left-behind temporary folders: missing.
- A rule on code structure in the standard or the guide: missing.

## External sources

Read 2026-12-09 unless noted.
- Software Engineering at Google, ch. 11 "Testing Overview" and ch. 13 "Test Doubles" (https://abseil.io/resources/swe-book/html/ch11.html, `.../ch13.html`; book 2020). Read: test sizes by resource, small tests may not sleep or do I/O, large tests isolated to build and release, flaky tests a drain; "Prefer Realism Over Isolation", fakes, dependency injection as seams, doubles can be brittle.
- Cockburn, "The Hexagonal (Ports & Adapters) Architecture", HaT Technical Report 2005.02, 2005-09-04 (https://alistair.cockburn.us/hexagonal-architecture/). Read: the intent and the one-line summary quoted above.
- Bernhardt, "Boundaries", SCNA 2012 (https://www.destroyallsoftware.com/talks/boundaries). Read the page description only, not the talk; it names values as boundaries, isolated unit tests with and without doubles, and the "Functional Core, Imperative Shell" screencast (season 4).
- Fowler and Vocke, "The Practical Test Pyramid" (https://martinfowler.com/articles/practical-test-pyramid.html, 2018). Fetched; read only the opening and the sociable and solitary passage. "TestPyramid" (2012), "Mocks Aren't Stubs" (2007) and "TestDouble" (2006): cited from memory, not fetched.
- Luo et al., "An Empirical Analysis of Flaky Tests", FSE 2014 (https://mir.cs.illinois.edu/marinov/publications/LuoETAL14FlakyTestsAnalysis.pdf). Percentages from search results quoting the paper; the PDF was not opened.
- Spadini, Aniche, Storey, Bruntink, Bacchelli, "To Mock or Not To Mock? An Empirical Study on Mocking Practices", MSR 2017, pp. 402-412 (https://doi.org/10.1109/MSR.2017.61). Figures from a search result quoting the paper; not opened.
- Listfield, "Where do our flaky tests come from?" Google Testing Blog, 2017-04-17 (https://testing.googleblog.com/2017/04/where-do-our-flaky-tests-come-from.html). Fetched; the finding (larger tests, more flaky) is in the comments' replies and the post; the per-size percentages are from a third-party summary and not verified.
- Micco, "The State of Continuous Integration Testing @Google", ICST 2017 (https://research.google/pubs/the-state-of-continuous-integration-testing-google/; slides https://www.aster.or.jp/conference/icst2017/program/jmicco-keynote.pdf). Read in a search snippet: almost 16% of 4.2M tests flaky; 2-16% of compute re-running them.
- Claude Code docs: "How Claude remembers your project" (https://code.claude.com/docs/en/memory), "Best practices for Claude Code" (https://code.claude.com/docs/en/best-practices), "Automate actions with hooks" (https://code.claude.com/docs/en/hooks-guide). Fetched (memory and best practices) or read in snippets (hooks guide).
- OpenAI, Codex "Customization" and "Custom instructions with AGENTS.md" (https://learn.chatgpt.com/docs/customization/overview, `.../agent-configuration/agents-md`). Search snippets only.
- Gloaguen et al., "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?" (https://arxiv.org/abs/2602.11988, v3, 2026). Abstract read.
- Jaroslawicz et al., "How Many Instructions Can LLMs Follow at Once?" (IFScale; https://arxiv.org/abs/2507.11538, 2025). Abstract in a search snippet. Author names from memory; check before citing in a record.
- Cursor rules best practice (https://cursor.com/docs/context/rules, via third-party quotes) and Aider docs: "Specifying coding conventions" (https://aider.chat/docs/usage/conventions.html), "Linting and testing" (https://aider.chat/docs/usage/lint-test.html). Search snippets only.
- Options found for Question 3 (not Question 1): short rule file; deterministic hook or check; copied example or helper; second-agent review; architecture or size check. Fit is in the answer.

## What this changes

- The first item (suite back in its limits) can win about 150 s of the 805 s file sum with helper changes alone (snapshots, a fake clock for the sleeps), and bring `hand-packets` and `hand-rereview` under their 60 s budget. It will not bring `complete-merge` and `complete-clones-and-checks` under, because real merges and clones are the claim there; those need case trimming or an owner decision on their budget.
- The third item (code reworked for in-memory tests) has the larger ceiling (about 150-200 s) and no dependency on the first, but it is a rework of the kit's largest functions. It is best done seam by seam, each time a change already touches that code, and it needs a rule so new code does not return to the old shape. Plan it after the first item and after the guardrail rules exist.
- The guardrail item mostly enforces existing standard paragraphs (small tests, text assertions, fixtures, cleanup) by a check, and adds about three short rules on structure: a decision that can be plain is plain, a case's setup cost is stated, a sleep is a clock seam. It should not add a long rules file.
- The numbers in `tests/TESTING.md`, `govkit.yaml` and the measured times still disagree (earlier report); the item that sets limits has to settle which are true first.

## Not checked

- Per-case times: I did not time cases one by one; the plain shares are by count and by file time, not by each case's time.
- The shares are from case names, a keyword script and about 20 bodies read, not a read of all 188 cases.
- One snapshot trial, once each way, on a loaded host (load average about 4); I did not repeat it, so the 26% is one measurement with unknown noise. I did not try the snapshot on any other file, and I did not profile what remains after it.
- Whether the plain functions I name can be extracted without large knock-on changes: I read the ranges' I/O counts, not every caller.
- Primary texts not opened: Bernhardt's talk, Fowler's "Mocks Aren't Stubs", Luo et al. and Spadini et al. (figures from snippets), Listfield's percentages, Micco's slides, "Change-Detector Tests Considered Harmful", the OpenAI and Cursor pages (snippets or third-party quotes).
- Evidence on architecture checks (ArchUnit, dependency-cruiser) and file or function size limits for agents: the search failed on a rate limit, so nothing is reported on them.
- Evidence on a second agent's review for rule adherence: not searched beyond the one pass.
- A full-glob timed run: not made, by the earlier report's rule.
- The three `item.*.md` drafts under `.govkit/drafts/plan-test-budget/`: not read, so the mapping to the first and third items is from the question text.
- The 29 temporary folders in `/tmp`: not checked or touched.

## Supersedes

none
