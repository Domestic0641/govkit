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
