# Plan: correction-rounds-stop

Items: third-round-stopped-by-command
Review: review
Why: A gate in the route command that is rarely triggered, so a mistake would go unnoticed for a long time; it also decides how the owner's answer is recorded.

## Executive summary
- After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you answer.
- The count is read from the change's own ledger: reviews that sent the work back, after the last entry that holds your words; nothing else is kept.
- Plan reviews and delivery reviews count together; a worker's finding or a blocker is not a round.
- Your answer at the stop is passed to the refused route, and the kit writes it into the ledger as its own short entry, so the count starts again from it.
- When planning starts again on the change, it prints the count, so the agent comes to you before it makes corrections that would be refused.
- Left out: no limit after you have answered, and no change to how findings are raised, settled or reviewed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| The stop | the route command (`govkit/bin/lib/action.mjs`) | `plan written` without a new approval (unchanged Meaning or `--unchanged`) and `delivery corrected` are refused at three findings reviews since the owner's last words, unless the owner's words are passed |
| The owner's answer | the plan ledger template (`govkit/records/plan-ledger.md`) | a new short entry kind holding the owner's words at the stop |
| The count shown | planning's inputs | on re-entry, a line with the rounds since the owner's last answer |
| The rule | `govkit/rules/findings.md`, "Two rounds, then the owner" | says the command holds the limit and how the owner's answer is passed |
| The trace | `govkit/trace.md` | names the command for the requirement |

## Simpler alternatives considered
- Keep it as a written rule only: that is today, and nothing stops an agent that forgets it.
- Only print a warning with the count: an unattended agent can read past a warning, so it would not hold.
- Refuse the third review's own findings route: the review's findings would then not be recorded, and the owner could not see what keeps failing.

## Decisions

### Where the stop bites
- **Choice:** at the routes that send the work back for correction without a new approval: `plan written` with the Meaning unchanged or with `--unchanged`, and `delivery corrected`. `plan written` with a changed Meaning already needs the owner's words.
- **Why:** the third review is still recorded with its findings, and nothing goes back for correction until the owner has answered.
- **Rejected:** refusing at the review's findings route (loses the record) or at the start of planning (the planner must still read and settle the findings to show the owner what keeps failing).

### What counts as a round and as the owner's answer
- **Choice:** a round is a plan-review or delivery-review entry whose route is `findings`. The owner's answer is any ledger entry whose authority holds the owner's words (a plan approval, or the new answer entry). The count is the rounds after the last such entry; at three, the stop applies.
- **Why:** these are already in the ledger (research #9), so no separate counter is needed, as you asked.
- **Rejected:** counting the execute action's findings route and blockers (they are not reviews sending work back); counting owner words on a reviewer line (they answer who reviews, not the findings).

### Plan and delivery count together
- **Choice:** plan reviews and delivery reviews with findings add up to one count.
- **Why:** your request speaks of "two rounds of findings since my last answer", of any kind.
- **Rejected:** a separate count for each, which would let up to four rounds pass without you.

### How your answer is recorded
- **Choice:** the planner passes your words with `--owner "<your words>"` on the refused route; the command writes a short entry in the plan ledger with them as its authority, and the count restarts from it.
- **Why:** the count stays readable from the ledger alone, and your words are kept with the change.
- **Rejected:** a commit trailer only (the count would no longer come from the ledger) or a counter file (you ruled it out).

## Risks and assumptions
- Assumes: every plan review and delivery review, a re-check in the planner's context included, writes a ledger entry with its route (checked: research #9, the route code and a past ledger).
- Assumes: only owner-decided entries carry an authority other than "none needed" (checked: the route code writes "none needed" for every other entry).
- Risk: an agent passes words the owner did not say to lift the stop → the same as any `--owner` route today: the words are recorded where the owner sees them, and the authority rule forbids it.
- Risk: the stop refuses a route in a case not foreseen, and a change is held up → the refusal says what to do, and the owner's words always let it go on.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| third-round-stopped-by-command | After two rounds of findings the owner is asked | A third round | The message the kit gives the agent when a third round is refused, telling it to show you what keeps failing and ask you | owner |
| third-round-stopped-by-command | After two rounds of findings the owner is asked | Plan and delivery count together | A run with two plan rounds and one delivery round is stopped at the third | proof |
| third-round-stopped-by-command | After two rounds of findings the owner is asked | Only reviews count | A worker's finding or a blocker does not bring the stop closer | proof |
| third-round-stopped-by-command | After two rounds of findings the owner is asked | The owner answers | After your words are passed, they appear in the change's record and the next correction goes through | proof |
| third-round-stopped-by-command | After two rounds of findings the owner is asked | No separate counter | The count changes only with the change's record; no other file holds it | proof |

## Not included
- No limit on rounds after the owner has answered; the count simply starts again.
- No change to how findings are raised, settled or reviewed, or to the review levels.
- Plans opened before this change are not looked at again.

## Research relied on
- `#9`: the plan ledger alone gives the count, and the correction routes are where a stop can bite; none of them writes a ledger entry today.

## Tasks

### Tests
- The project has no testing guide or time target yet; this follows the testing standard alone.
- New test in `tests/govkit/action.test.mjs`, "rounds since the owner: counted from the ledger text alone" · protects: plan-review and delivery-review entries with route findings count together; an execute entry with route findings, a blocked entry and owner words on a reviewer line do not; an entry whose authority holds the owner's words (an approval, an owner-answer) restarts the count · risk: a later change to the ledger's header or the entry kinds silently stops the count · cheapest: the count is a function of the ledger text, so inline ledger texts prove it with no repository · task 1.
- New test in `tests/govkit/action.test.mjs`, "rounds since the owner: a third round's correction needs the owner, whose answer is recorded" · protects: after two plan-review findings rounds corrected freely and a third (delivery-review) findings round, `delivery corrected`, `plan written` with the Meaning unchanged and `plan written --unchanged` are each refused (owner-action) and nothing is committed; `start planning` prints the count and its hint names the owner's answer, not the ownerless route; with `--owner "<words>"` the route is taken and the ledger gains an owner-answer entry whose authority is those words, after which the count is 0 · risk: the stop never bites, or bites with no way on · cheapest: it reuses the existing flow fixtures (`findingsOnPlan`, `passPlanReview`, `execute`, `findingsOnDelivery`); no smaller test reaches the route · task 1.
- No existing test changes: today no route refuses at a count, and the existing flows stay under three rounds.

### Documentation
- `govkit/rules/findings.md`, "Two rounds, then the owner" · the agents running the kit · policy · the command holds the limit: at the third review with findings since the owner's last recorded answer, the correction routes are refused; the planner shows the owner what keeps failing and passes their words with `--owner`, which the command records in the plan's ledger, and the count restarts · task 2.
- `govkit/trace.md`, the row "After two rounds of findings the owner is asked" · whoever maintains the kit · context · the requirement is now served by the route command's count and the owner-answer entry, beside the rule · task 2.
- `govkit/records/README.md`, the plan-ledger row, and `govkit/records/header.md`, the `kind` line · whoever reads the records · documentation for users · the plan ledger holds the owner-answer entry kind · task 1.
- `govkit/docs/action-command.md`, the exception for `plan written` with the Meaning unchanged and the second exception for `--unchanged` (around lines 166-177), and the "Not carried" sentence on rounds (around line 357) · whoever maintains the kit · context · both exceptions hold only below three rounds since the owner's last answer; at three the route needs `--owner` and writes an owner-answer entry, and `start planning` says so; the sentence that counting rounds by command is not built goes · task 2.

### 1. The route command counts the rounds and stops the third correction
Realizes: After two rounds of findings the owner is asked
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/records.mjs`, `govkit/records/plan-ledger.md`, `govkit/records/README.md`, `govkit/records/header.md`, `tests/govkit/action.test.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/fixtures.mjs`
- 1.1 `govkit/bin/lib/finding.mjs`: an exported function gives, from a plan ledger's text alone, the number of plan-review and delivery-review entries with route `findings` after the last entry whose `authority` is not "none needed", and the entry numbers it counted; a ledger that cannot be parsed is refused, not counted as zero.
- 1.2 `govkit/records/plan-ledger.md`: a new entry kind `owner-answer`, written whole by the command (as the governance ledger's `withdrawn` is): its authority is the owner's words, its summary says how many rounds it answers, and one section lists the review entries it answers.
- 1.3 `govkit/bin/lib/action.mjs`: in `route`, on an open change, when the count is three or more, `plan written` taken without a new approval (the Meaning unchanged, or `--unchanged`) and `delivery corrected` are refused with `owner-action` unless `--owner` is given, and nothing is written; the refusal names the rounds, says to show the owner what keeps failing and why, and to take the route again with `--owner "<their words>"`. `--unchanged` stays refused together with `--owner`: the refusal says a wording change then goes as a revised Meaning with the owner. Under `--check` the same refusal applies.
- 1.4 `govkit/bin/lib/action.mjs`: with `--owner` at the stop, the route appends an owner-answer entry to the plan ledger in the same commit as the route (built like `withdrawnEntry`, validated), so the count restarts from it. Below three the routes are as today, and `--owner` there writes nothing new.
- 1.5 `govkit/bin/lib/inputs.mjs`: planning's inputs on an open change print, beside the open findings, one line with the rounds since the owner's last answer and, at three or more, that the corrections need the owner's answer first.
- 1.6 `govkit/bin/lib/action.mjs`: the hint `start planning` prints for a plan whose Meaning is unchanged ("no owner is needed") is, at three or more rounds, replaced by one that says the owner's answer is needed first and how to pass it with `--owner`.
- 1.7 `govkit/records/README.md`: the plan-ledger row lists `owner-answer` among its entry kinds.
- 1.8 `govkit/records/header.md`: the `kind` line lists `owner-answer`.
- 1.9 `tests/govkit/action.test.mjs`: the two tests named in Tests.
Proof: `node --test --test-name-pattern "rounds since the owner" tests/govkit/action.test.mjs` passes both tests; then `node --test tests/govkit/framework.test.mjs tests/govkit/records.test.mjs tests/govkit/render.test.mjs` passes.
Where: a worker

### 2. The findings rule, the trace and the command's design say the command holds the limit
Realizes: After two rounds of findings the owner is asked
Read: `govkit/rules/findings.md`, `govkit/trace.md`, `govkit/docs/action-command.md`, `govkit/docs/placement.md`
- 2.1 `govkit/rules/findings.md`: "Two rounds, then the owner" says the route command refuses the correction after the third review with findings since the owner's last recorded answer, what the planner then shows the owner, and that their words are passed with `--owner` and recorded, restarting the count.
- 2.2 `govkit/trace.md`: the row for "After two rounds of findings the owner is asked" names the route command's count and the owner-answer entry beside the rule.
- 2.3 `govkit/docs/action-command.md`: the two `plan written` exceptions say they hold below three rounds since the owner's last answer, and what the route and `start planning` do at three; the "Not carried" sentence no longer says counting rounds by command is not built.
Proof: `node govkit/bin/render.mjs planning --whole` prints the new rule text, and `node govkit/bin/check-cards.mjs` exits 0.
Where: here: three short passages in three named files, written after task 1 so they match what was built; a mistake is easy to see and undo, and a worker would cost more than the edit.
