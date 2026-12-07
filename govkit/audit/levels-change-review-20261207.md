# The `levels` change (item `work-is-rated`): review

Read-only review, 2026-12-07, of the change merged to `main` at `fb10024f2`
(plan `plans/levels/`, 54 ledger entries). Nothing in the repository was
changed for it. One scratch trial of the simple path was run afterwards
(part 2, below; its log is `scratch-test-20261207-fourth-log.md`).

**How to read the evidence.** Times are UTC, 2026-12-07 unless said. "Planner
HH:MM" is the Fable 5.2 planning session
`--home-ubuntu-Dev-osgk-minimal--/2026-12-04T19-59-11-105Z_01a242a3*.jsonl`,
which ran from 12-04 and did other work before this change. "Worker HH:MM" is
the session that starts then in
`--home-ubuntu-Dev-osgk-minimal-.govkit-worktrees-levels--/`. Costs are at the
list prices of `govkit/config/prices.yaml`, cache writes included.

## Result

- **It does what was asked, and the key guards hold in the code.** The path
  rule, the raise/lower rule, the simple path's merge on the plan's yes and
  the replacement for the passed-plan-review anchor are all as the item says
  (checked below). Today's scratch trial took a fresh Sonnet agent from the
  request to a merge with a report and no acceptance ask.
- **The cost was about $111, not the $48 told to the owner before acceptance
  or the $164 the kit measures.** The plan review ($9.00) and the planner's
  own share ($50) are the largest parts.
- **Three records say more than the owner said** (finding 1), and the kit's
  rule on the composed ask is still not followed by agents (finding 2).
- **The full test suite ran seven times** where the testing guide allows one
  (finding 4).

## The change in numbers

| | |
|---|---|
| Elapsed | About 24 h from the owner's "one single set of criteria" (12-06 17:43) to the merge (17:52). Plan approved 05:23; review back 05:41 but not read until the owner wrote at 11:48 (6 h idle, finding 6); build 12:30–16:37; acceptance ask 16:51, answered 17:51 |
| Owner's messages | 69 in the planner from 12-06 16:35 to the merge. Five were only to say that a worker or reviewer had finished ("Your workers finished", "Workers are done", "Is done", "Research worker is done", "Check it out") |
| Cost, true | **About $111**: planner $50.20 (its turns from 12-06 16:35; it also steered unrelated direct work in that window); research and the blind replays of 12-06 $9.87; kit research worker $1.14; two planning workers sent at 05:04 and 05:07 then abandoned $6.04; plan review (Fable high) $9.00; 23 task hand-overs $28.70; live trials $3.65; delivery review (Opus) $2.22 |
| Cost, kit-measured | $163.68 (`bin/govkit measure levels`): it counts all 921 planner turns since 12-04 ($122.57) and misses $19.56 of sessions it did not start (replays, planning workers, trial agents) |
| Cost told to the owner | "$48 at list prices" in the acceptance ask (16:51); corrected after the merge to "not separable" (17:52) |
| Hand-overs | 1 plan review, 1 delivery review, 23 task hand-overs, of which 14 only re-confirmed a task already delivered (entries 16, 18–20, 22–27, 31, 34–44, 47–51) |
| Findings | Plan review (fresh, Fable high): 16 findings and 16 notes, all real (spot-checked below). Delivery review (fresh, Opus): 1 finding and 4 notes, all real. Workers: 3 findings (entries 15, 28, 33), all real |
| What was merged | about 990 lines changed in `govkit/bin`, 1,490 in tests, 1,230 in cards, rules, templates and docs, a new capability `proportion` (4 requirements) and changes in six others |

## What the reviews found, and whether it was real

- **Plan review (entry 2).** All 16 findings were real. I checked four in the
  code at the plan's base (`fd81684ec`): the command line demanding
  `--items` before any library code (`govkit/bin/govkit.mjs`, the `open` and
  `draft` handlers), the fixtures building `Review: check` plans
  (`tests/govkit/fixtures.mjs`), the rating lines left out of every
  approval comparison (`withoutLevel` in `plan.mjs`), and the drafts that the
  proposed refusal would have broken (`tests/govkit/record.test.mjs`). The
  most valuable were the lowered-rating guard (now `checkRatingsHeld`,
  `action.mjs:559`) and "an item on every path", which the owner adopted.
- **Delivery review (entry 46).** Its one finding was real: two lists in
  code still switched the Tests and Documentation blocks off by name,
  against the plan's "no command decides it by name". Task 18 moved the
  condition into the template. Of its notes, "ten capabilities" in
  `AGENTS.md` was left untrue (finding 8) and the shortened ask in a trial run
  is finding 2.
- **The planner's own re-checks.** Entry 4 (plan review "passed", same
  context) and entry 53 (delivery review "passed", same context) are the
  planner passing its own revisions. Entry 4 is covered by the owner's
  "agree w skipping second fresh review" (12:22); entry 53 is what the
  ratings rule allows after a fresh review. Entry 4's record is not accurate
  (finding 1).

## Approvals against the owner's words

| Record | Owner's words | Verdict |
|---|---|---|
| Intent approved (records, 01:35) | "Yes" (01:17) to the shown intent, "Ok yes" (01:34) to the added scenario "What a record must hold" | Covered |
| Plan approval, entry 1 (05:23) | "First look is an educated guess … Appprve" (05:20) | Covered. The text recorded as shown has the first-look line reworded to the owner's correction, made after the showing (05:18); the owner approved with that correction, so it is not wider |
| Plan reviewer on Fable high, `models set` (05:23) | "please send to fable high for review" | Covered, words quoted |
| Eight decisions and three follow-ups (11:56) | "Approve all" | Covered |
| Item on every path (12:09) | "Yes ." | Covered |
| Revised meaning, entry 3 (12:29) | "Yes - agree w skipping second fresh review" (12:22), then "… policy Shoud live in a doc … A" (12:28) | Approval covered. **Its `re-check` line is not true**: "the revision … goes no further than [the findings] asked". It also adds the one-engine change and the policy guide, which the entry's own summary calls "on the owner's word" (finding 1) |
| Worker model, four `models set` calls (14:20, 14:40, 15:47, 15:58) | none | **Wider than said**: `--owner` holds the planner's sentences ("Sonnet medium executes by default (the owner's practice) …"). The planner disclosed this at acceptance (finding 1) |
| Acceptance, entry 54, and follow-ups (17:51) | "ok i approve." after "show me the ask" | Covered. Eight of nine owner rows are recorded as "not observed" in the owner's words ("i cant really read all these different cards"), which is true |
| Main checkout moved from `records` to `main` (17:51:48) | none | Done without asking, told afterwards; the tree was clean. Someone else had switched it at 17:20:40 (reflog) |

## Reading kit source, cutting kit output, reruns and full checks

- **Reading kit source to learn a format** (planner): `launch.mjs` for the
  workspace call (05:03:17); `record-cmd.mjs` and `action.mjs` for how item
  drafts and stages work (12:15:54–12:16:09); `govkit.mjs` for `finding
  settle` flags (12:16:30) and for `hand --note` (13:10:21); `govkit/records/plan.md`
  section headings (12:28:20). Trial and error on `--model` (05:23:42
  `hand --model` refused, 05:23:45 `start --model` refused, then `help
  models`, then `models set`). Records were filled by Python scripts that
  replace sections in the draft files (about 12 times), never by `record submit
  --section`.
- **Cards cut** (a card is read whole by the rules): `start plan-review | tail
  -60 | cut -c1-600` (12:29:13), `start planning | tail -40 | cut -c1-500`
  (14:28:34), `start planning > /dev/null` (16:09:09); the delivery-review and
  completion cards read as 6,000 and 9,000-character slices of a saved tool
  result (16:42:27, 16:43:42).
- **Other kit output piped or redirected**: planner 12-06 16:36:01,
  16:36:45; 01:21:20; 14:28:50; 14:40:21; 15:28:42; 17:52:25; 17:53:16.
  Workers: the task-2 worker 5 times (12:33–12:35), the trial supervisor 5
  times (14:46–15:03), the task-17 worker 3 times, the plan reviewer once.
- **Full test suite: seven runs where the guide allows one.**
  1. The delivery-review start at 16:19:20 ran 17 proofs and the project's
     check (11 min).
  2. The start after task 18 at 16:37:57 ran it again.
  3. The planner ran it by hand on the code merged with `main` (16:44:29, 178 s).
  4. `route completion accepted --check` (16:47:36) ran it on the same code
     (3 min).
  5–7. Workers ran it although "a worker runs only the named tests of its
     own task" (`tests/TESTING.md`): task 3 at 12:51:28, task 6 at 13:31:30
     and 13:34:49.
- **Reruns.** Workers re-ran the same named test command 2 to 18 times each,
  almost all after an edit (test-driven work, not reruns to see a failure
  pass). The planner ran named tests by hand three times (12:32, 13:11,
  13:12) to check a worker's return, against "the planning session runs none
  by hand".

## Delivered against the item

Checked in the code myself:

- **The path rule.** `follows()` in `govkit/bin/lib/plan.mjs:592-609`:
  simple when risk and openness are low and reach is not high, or when the
  owner's `Path: simple: <words>` line is present. A missing or unknown
  rating is read as high, so nothing is dropped by mistake. Plan review is
  `challenge` when openness is middle or high, `review` otherwise; a fresh
  delivery review when risk is high. A plan with a `Review:` line and no
  ratings is read as before. As the item says.
- **Who may raise or lower a rating.** `govkit level` (`level.mjs:86-87`)
  refuses an agent's lower once the change is open, without the owner's
  words. Editing the plan file is caught by `checkRatingsHeld`
  (`action.mjs:559-575`), run at the start of execute, the reviews and
  completion (`action.mjs:358`) and at every route (`:713`): a rating lower
  than at the approval, or a Path line added since, needs a `Govkit-Level`
  commit with owner words. Before the owner's yes the planner sets any
  rating, as the rule says. As with every `--owner` in the kit, the words
  are not verified (finding 1).
- **The simple path's merge on the first yes.** `plan written` goes straight
  to execute (`action.mjs:742-743`); completion writes its own entry from the
  approval's yes (`complete.mjs:241-253`), refuses with a finding open
  (`action.mjs:893`) and reports instead of asking. Seen in today's trial:
  "Merged on the owner's yes given at the plan (yes); nobody was asked
  again."
- **The guards that rested on a passed plan review.** `reviewedPlan`
  (`action.mjs:112-115`) falls back to the `plan written` commit only while
  the plan committed on the branch is on the simple path. A raise off it
  makes the plan review next (`action.mjs:167-168`, `:221-224`) and the
  start of execute refuses with `plan-raised`. So reviewed work keeps its
  anchor unchanged.
- **Parts affected.** A step naming a file outside the listed parts is
  refused (`plan.mjs:891`), and a changed file no step names is flagged by
  the delivery check (`deliver.mjs:178-180`), which sends the review to a
  fresh session. Together they give what the plan promised.
- **Shown by the live trials only:** first look in one line, the short
  planning card, the composed simple ask, a visible worker. The scenario
  "work that should not be simple is kept off it" was never shown live: both
  times the agent stopped before planning (entry 46, note 5).

## Defects and friction

### 1. Three records claim more authority than the owner gave

- Entry 3's `re-check` says the revision "goes no further than [the
  findings] asked"; it also carries the one-engine change and the policy
  guide (`plans/levels/ledger.md`, entry 3; planner 12:28:58). The owner did
  agree to skip the second review, so the outcome stands, but the line is
  false.
- Four `models set … --owner` calls carry the planner's sentences, not the
  owner's (planner 14:20:40, 14:40, 15:47, 15:58). The kit takes any text
  as owner words; `models set` gives the planner no other way to choose a
  model for one task.

### 2. The owner may not see the composed ask, though the record says they did

The ledger records the kit's whole composed ask as "Shown to the owner".
Agents put something else to the owner: a shortened version in trial round 2
run 1 (`/tmp/levels-trial/round2/run1.log`), and today only a pointer to a
file (`/tmp/toy4/asks.md`: "(text shown: .govkit/drafts/…/owner-text.md …)").
This is an open follow-up. On the simple path the one ask is the owner's only
look before a merge, so I would fix it first.

### 3. A finished task is handed again when a later task touches a file it read

There were 14 re-confirmation hand-overs and two extra 17-proof runs. Filed by
the planner at the merge (`a-delivered-task-is-handed-again-wheneve-20261207`).

### 4. The full suite ran seven times

See the list above. Two causes are in the kit. The second delivery-review
start re-ran everything after a one-task correction. `route completion
--check` ran the project check again on the code the planner had just
tested by hand, so it did not reuse that run. The rest is agent
behaviour against `tests/TESTING.md`: workers ran the full suite, and the
planner ran tests by hand.

### 5. Cards and outputs were cut, and kit source was read to learn formats

See the list above. The planning, plan-review, delivery-review and completion
cards were each read in part at least once. The owner's rule (AGENTS.md, "A
card is read whole") is not enforced, and the long outputs (the delivery
check's output was saved to a file because it overflowed) invite it.

### 6. The planner ended its turn while a reviewer ran, and the owner had to restart it

The plan review was handed without `--wait` at 05:23:59; it finished at
05:41. The planner went on only when the owner wrote "Check it out" at 11:48.
The owner then asked for a requirement that workers always return (11:56);
it was filed as a follow-up. Five owner messages in this change were only to
say that something had finished.

### 7. The planner did not answer the owner's question before acting

At 12:39:30 the owner asked "Is there a reason you are delegating tasks one
by one". The planner's next action was to hand task 3 (12:39:43). After the
owner's "It's Ok if there is a good reason" (12:48) it replied "I'll stay
with one at a time" without giving the reason. AGENTS.md rule 5 says to
answer first.

### 8. Text left untrue or stale after the merge

- `AGENTS.md:223`: "it lists ten capabilities"; there are eleven since
  `proportion` (delivery-review note 46.3, not fixed).
- `govkit/records/plan.md:166-172`: "Say `here` only for a small, bounded,
  low-risk edit". On the simple path the plan check refuses `here`
  (`plan.mjs:779`). Today's trial agent hit this refusal and called it a
  contradiction.
- `govkit/rules/ratings.md:107-108`: "A fresh reviewer runs on the planner's
  model". The fresh delivery reviewer ran on Opus while the planner was on
  Fable, because the host's model settings say so (`bin/govkit models`).
  The sentence states a default as if it always held.
- `capabilities/review.md:38`: "WHEN a plan is reviewed, at any level";
  levels are gone for rated plans.
- `govkit/docs/example-agent-run.md` still shows the old `Review: check` flow.
  It is dated and nothing points agents to it, so this is minor.
- The follow-up label "direct work" stays on purpose
  (`govkit/docs/ratings-policy.md:292`).

### 9. The cost given to the owner before acceptance was wrong by more than half

"$48" at 16:51 against about $111. The kit's `measure` cannot give the
change's own share when the planner session predates it, and it misses
sessions the kit did not start.

### 10. Owner-side friction

- Two planning workers ($6.04) were dispatched and then dropped after the
  owner's "This is messy. I'm worried we lost context" (05:17).
- The examples for acceptance were first put in `/tmp`, where the owner's
  file panel cannot reach them (17:41).
- The acceptance ask asked the owner to confirm nine rows they said they
  could not read (17:49). Eight were recorded as "not observed".

## Part 2: scratch trial of the simple path (fourth run)

Method: `tests/scratch-trial/README.md`; project `/tmp/toy4/notes`, kit
`git archive main` at `fb10024f2`, `GOVKIT_LAUNCHER=none`, one fresh Sonnet
5.5 medium agent through Paseo ("scratch trial · simple path (levels)"),
the request in `task-example.md`. One deviation: the first launch picked up
this repository's folder as its working folder and was deleted after one
command ($0.05). The second launch ran in the scratch folder.

| | Third run (12-06) | This run |
|---|---|---|
| Kit commands | 34 | about 30 |
| Refusals | 2 (`record-incomplete`, `needs-independent`) | 4 (`no-such-item` right after drafting the item, an incomplete requirement, `Where: here` refused for simple work, `needs-independent`) |
| Asks to the owner | 4 | 2 (the one simple ask; the planner reviewing its own delivery, because the launcher was off) |
| Cost, time | about $0.40 | $0.30, about 2 minutes |
| Result | merged | merged (`d0e912e`), requirement R2 applied, tests pass |

- **Rated:** yes. Risk, openness and reach were all low; the agent ran
  `govkit level` with its first look before drafting.
- **Path:** simple. There was no plan review. The plan was written and the
  change opened on the one yes.
- **End:** a report and no acceptance ask ("Merged on the owner's yes given
  at the plan (yes); nobody was asked again.").
- **New friction:**
  - the template's "Where: here" text contradicts the check (finding 8);
  - `no-such-item` for an item drafted moments before (the message does not
    say to fill or submit it first);
  - one reason copied onto all three ratings, which the kit accepted;
  - the ask the agent "showed" was a pointer to a file (finding 2);
  - the report says "task 1: task 1: Add the search command (worker this
    session)";
  - the agent wrote "Where: a worker" and then did the task itself. The
    kit caught this at the delivery review (`needs-independent`).
- **Not shown:** a worker started through the kit (the launcher was off), and
  a request that should not be simple.
