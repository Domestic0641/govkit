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
