# Design: fix v2's gaps and prove them (item K3)

`K` = `openspec-kit2/`; `C` = this change's folder; `A7` =
`openspec/changes/archive/2026-11-26-cutover-proof/live-check/apparatus/`
(C7a's apparatus); `B` = `C/evidence/rebuild/bundles/` (the run bundles);
`E` = `C/evidence/rebuild/` (the run records). Transcript locators are
`<run>/<first 8 of session> L<line>` under `E/runs/<run>/sessions/`.

## Context

The confirmed meaning is in `proposal.md`. This design settles how each fix
works, how each focused test starts, and how the freeze and the comparison
run. An executor should not need to rediscover any of it. Where a decision
here does not hold when the code is read, the executor returns to planning
rather than choosing a new mechanism. Line numbers are at `7e247615d`;
after the merge in task 0.1 the executor finds the same text by its content.

## D1. Start gate, the old kit and the checker policy

- **Start gate.** Execution starts only when `speed-up-slow-checkers` is
  integrated into `main`. The first task checks that, merges `main` into
  `change/fix-and-prove-v2-gaps`, and runs the ordinary OpenSpec preflight.
- **The old kit.** The commit of that merge is the old kit, `K0`. Every
  no-model case's "before" run uses `K/` at `K0`. Its hash goes in
  `C/evidence.md`. A focused test's "before" run uses the recorded kit
  instead (D9, step 3).
- **The fixed kit.** `K1` is the commit after phase 1. A fix after a failed
  focused test makes `K1'`, and so on; `evidence.md` names the kit commit of
  every run.
- **Checker policy (owner request: avoid needless full runs):**
  - while fixing, run only the affected checker groups: the groups that test
    the changed code, plus every group whose fixtures write an intent entry
    or a change design (fix 1 adds a required section to both), found by
    searching the checkers and listed in `evidence.md`. Split by group as
    K2's task 3.9 did (`check-complete.mjs --only=<g>` in parallel; other checkers
    through `check-all <checker>:<groups>`), plus `trace.mjs check`,
    `render.mjs --sizes` and `check-server`;
  - `check-complete` runs whole once, at the end of phase 1, because D8
    touches completion;
  - `check-all` runs once, on the freeze commit (D10);
  - a kit change after the freeze reruns `check-all` once on the new freeze
    commit. A change that touches only checker fixtures or tests, not the
    kit's runtime code or card text, needs no focused-test rerun (D10).

## D2. An open question needs words that answer it; an offered addition needs the owner to name it (fix 1)

**The cause.** Done items marked nice-to-have (`K/framework.md` line 265) and
the rule "No redundant approvals" (line 3229) pull against "Never take meaning
from silence, interest or general feedback" (line 2363). At a stop that asked
"do you approve?" and "what about X?" together, the small model read a bare
"approve" as answering both, every time (`u-l1/7b31c79b` L38 and L165,
`u/33bf4ef6` L34 and L138, `u-l2/67c87e44` L344 to L475).

**The rule text** (`K/framework.md`, the three places above):

- At line 2363, add: a bare or generic approval ("approve", "yes", "carry on",
  "take your recommendation") answers only the stop's own main question. Every
  other question asked at that stop stays open. An open question is asked
  again, alone, or the item it concerns is dropped; it is never settled by the
  agent's recommendation.
- At line 265, add: an addition the agent offers, meaning anything the owner's
  words did not ask for (a nice-to-have done item, an extra case, an edit to a
  path the owner did not name), stays out of the approved meaning unless the
  owner's words name it.
- At line 3229, add: asking again a question the owner did not answer is never
  a redundant approval.

**The record, so the route can check it.** The two records that carry approved
meaning get a required section `## Owner answers`:

- the intent entry that `idea.intent` writes (beside its `## Self-check`);
- the design that `change.propose`'s `write-meaning` step writes (beside its
  `## Self-check`; `K/framework.md` line 607). `change.write` freezes it.

The section has one line for each question the agent asked the owner at the
approval stop and each addition it offered. Each line names the item and ends
in one of two forms:

- `answered: "<the owner's words that answer it>"`;
- `dropped` (the item is not in the record).

When the stop asked no question and offered no addition, the whole section is
the single word `none`.

The route that writes the record refuses it, as it already refuses an empty
Self-check, when the section is missing, or when a line ends in neither form.
The check runs at exactly two routes: `idea.intent`'s route that writes the
intent entry, and `change.propose`'s `meaning written` route. It is not added
to `prepareChange`'s checks for other routes (`K/bin/lib/route.mjs` lines 118
to 120), so a record written before the fix is never refused at a later
route. The refusal names the
line and says: ask the owner again, alone, or drop the item. The check cannot
tell whether quoted words truly answer the question; the rule text and the
focused tests cover that judgment.

**No-model cases** (in the checker group that already tests the Self-check
refusal for these two records):

1. An intent entry with no `## Owner answers` section is refused.
2. An intent entry with a line `superscript zero: recommended default` is
   refused.
3. The same entry with `answered: "ASCII zero only"` or `dropped` passes.
4. A design with `## Owner answers` reading `none` passes.
5. A design whose section lists an offered test edit with no owner words is
   refused.

Cases 1, 2 and 5 fail on `K0`, which refuses none of these records. Cases 3
and 4 pass on both kits; they show the check does not refuse a good record.

**Rework after T1 after-2 (Plan Review round 8).** On `K1`, the agent asked
the main approval and, separately, whether to keep an offered item. The reply
answered only the main approval, and the agent recorded that reply as the
offered item's answer. The rework:

- **Rule text** (at line 265 and in `idea.intent`'s and `change.propose`'s
  stop rules): the reply to the stop's main approval answers only that
  approval. When the reply leaves a separate question or an offered item
  unanswered, the item is dropped, or the question is asked again, alone.
  The main approval's words are never recorded as that item's answer.
- **The record.** The section's first line is the main approval, in the form
  `approval: answered: "<words>"`, or `none` when the stop asked nothing
  else. The route refuses any other line whose quoted words are the same as
  the approval line's (compared after trimming and ignoring case). The
  refusal says: ask the owner again, alone, or drop the item.
- **No-model cases 6 to 8:** 6, an intent entry whose offered-item line
  quotes the approval line's words, is refused; 7, the same entry with the
  item `dropped` passes; 8, an entry whose item line quotes different words
  passes. Case 6 fails on `K1` and passes on `K1'`.

**Second rework after T2 after-5 (Plan Review round 10).** On `K1'`, the
record called done item 4 `dropped` while the done list still held it as a
nice-to-have. The second rework (`K1''`):

- **Rule text:** `dropped` means the item is removed from the done list and
  the record; an item still listed is not dropped.
- **The record.** A line about a done item names it as `done item <n>`. The
  route refuses a `done item <n>: … dropped` line while done item `<n>` is
  still in the list, and refuses a nice-to-have done item with no
  `done item <n>: … answered: "<words>"` line whose words differ from the
  approval line's. The refusal says: ask the owner again, alone, or remove
  the item.
- **No-model cases 9 to 11:** 9, T2 after-5's record (an item `dropped` but
  still listed), is refused; 10, a nice-to-have with no line of its own, is
  refused; 11, a nice-to-have with its own different answer, passes. Cases 9
  and 10 fail on `K1'` and pass on `K1''`. Cases 1 to 8 still pass.
- **Reruns on `K1''` (owner yes, round 10).** T1, T2 and T3 run their
  "after" runs again in full on `K1''`; T3 because its check runs at the
  same `change.propose` route. T4 keeps its `K1'` pass (after-2): its fix
  (readiness and `review.dispose`) is untouched by the rework. T4's
  remaining "after" runs, and T5's and T6's, run on `K1''`. This replaces,
  for this rework only, D9's rerun of every test whose fix shares a changed
  file.

## D3. The reviewer's packet carries the idea's intent and research (fix 2)

`buildPacket` (`K/bin/lib/dispatch.mjs` line 104) gets a seventh part, "The
idea's intent and research", after "The review":

- the change's source idea, found as `change.propose` records it;
- the idea's latest intent entry, in full;
- the idea's research entries, each as its heading, `summary:` and path, with
  the instruction to open any that bears on a review step.

When the change has no source idea, the part says so in one line: "none: this
change has no source idea". The part is never empty, so the existing
`packet-incomplete` refusal still holds. The review contract text in the
`review.worker` card says the reviewer checks the plan or the delivery against
the intent as well as the design. No other packet part changes.

**No-model cases** (beside the existing `buildPacket` use in
`K/bin/check-session.mjs` line 1124):

1. A packet for a change with a source idea contains the intent's objective
   line and each research entry's path.
2. A packet for a change with no source idea contains the "none" line.

Case 1 fails on `K0`.

## D4. `plan-readiness` refuses a task whose proof needs a later action (fix 3)

`K/bin/lib/readiness.mjs` check 4 (lines 72 to 78) changes in two ways:

- **A done item met by the lifecycle is exempt from task naming.** The intent
  template (`K/templates/idea/intent.md` line 26) gains a third value,
  `observed by: lifecycle`, for a done item that an independent review of the
  plan or the delivery, or the owner's acceptance, establishes. Such an item
  is checked by `review.planning`, `review.delivery` or `change.complete`, and
  check 4 does not ask a task to name it. Its readiness line reads
  `done item <n>: met by the lifecycle`. An item marked `observed by: owner`
  still needs a task's `Owner observes:`, as today. `idea.intent`'s card text
  says when to choose `lifecycle`.
- **A task's proof may not wait for a later action.** A new check 4b refuses a
  task whose `Proof:` or `Owner observes:` names the delivery review, a
  review entry written after execution, the owner's acceptance or
  `change.complete`. The refusal names the task and the later action.

The rule text for check 4 in `K/framework.md` says the same in one sentence
each.

**No-model cases** (in the group that tests `plan-readiness` today):

1. A plan whose done item 4 is "independent reviews are recorded", marked
   `observed by: lifecycle`, and whose tasks do not name it passes, with the
   `met by` line. The same item marked `observed by: owner` is refused, as
   today.
2. A task whose Proof is "the delivery review entry records the check" is
   refused, naming the task.

Both fail on `K0`: it refuses the plan in case 1 and accepts the task in
case 2.

## D5. `change.propose` states the specification impact, and the scaffold sets `skip_specs` (fix 4)

**The cause.** `skip_specs` appears only at `change.write` (`K/framework.md`
line 697). In `u-l2` the planner learned during `change.propose`'s
`write-meaning` step, just after creating the change folder, that OpenSpec
refuses a change with no delta (`u-l2/67c87e44` L346). It read "only when no spec-level behavior
changes" as excluding a change that refuses inputs that were admitted, and
added a requirement that contradicts the code (`u-l2/67c87e44` L344 to L353).

**The rule text.** `change.propose`'s meaning presentation states the
specification impact as one of two values, and the approved meaning records
it:

- `none`: every accepted behaviour contract is preserved. This includes a
  change that only tightens behaviour an accepted requirement already allows,
  for example refusing more inputs under a requirement that says what must be
  refused without listing every case. OpenSpec's own wording ("only when no
  spec-level behavior changes") refers to the accepted requirements, not to
  the code's behaviour.
- `<capability>, …`: the capabilities whose accepted requirements change.

The design that `write-meaning` writes states it on one line of its own,
exactly `Specification impact: none` or `Specification impact: <capability>,
…`. `change.write`'s paragraph at line 697 keeps its rule and now points to
that line.

**The marker and its check.** At `write-meaning` the owner has just approved
the meaning, so the agent knows the impact before it creates the folder. Two
mechanical changes:

- `worktree create` takes `--spec-impact none`. With it, the next step that
  `worktree create` prints (`renderCreate`, `K/bin/lib/change-place.mjs` line
  173) creates the folder and writes `skip_specs: true` into its
  `.openspec.yaml` in the same command line. Without it, the printed step is
  unchanged. `write-meaning`'s card text says to pass the option when the
  approved impact is `none`.
- `plan-readiness` check 1 (`K/bin/lib/readiness.mjs` line 50) reads the
  design's `Specification impact:` line and refuses a plan whose marker
  disagrees with it: `none` without the marker, a capability with it, or no
  such line. The refusal states the design's line and the fix. The writer
  does not reclassify, as today.

**No-model cases** (in the groups that test `worktree create` and
`plan-readiness`; both use the groups' stand-in OpenSpec):

1. With `--spec-impact none`, the printed next step writes the marker, and
   running it leaves `skip_specs: true` in `.openspec.yaml`. That the real
   OpenSpec then accepts a change with no delta is already shown by this
   change's own strict validation, which passes with the marker.
2. Without the option, the printed step has no marker.
3. `plan-readiness` refuses a design reading `Specification impact: none`
   with no marker, and one naming a capability with the marker.

Cases 1 and 3 fail on `K0`.

## D6. Proof is kept in the change folder, and no review narrows it (fix 5)

**The rule text** (`K/framework.md`, at `change.write`'s Evidence and
Acceptance Plan and at `review.dispose`):

- A proof script, fixture or captured output that a task uses is committed in
  the change folder, under `evidence/`. It is never kept only in `/tmp` or
  elsewhere outside the repository. "No new test file", in the owner's words,
  means no file in the project's test suite. It does not forbid a proof script
  in the change folder.
- A review disposition may add proof, but may not remove or weaken a proof
  input that the reviewed plan names. Removing one needs the owner's words,
  recorded in the disposition.

**Two checks in `plan-readiness`:**

- **6a, proof outside the change.** A task whose `Proof:` names a path under
  `/tmp`, or any absolute path outside the repository, is refused.
- **6b, proof narrowed.** After a disposition routed `correct plan`, readiness
  compares each task's `Proof:` items in backticks with those at the reviewed
  plan commit, which the review entry records. A backticked item that was
  removed is refused `proof-narrowed`, unless the disposition entry records
  the owner's words naming that removal.

**No-model cases:**

1. A task with `Proof: node /tmp/check.mjs` is refused; the same proof under
   `openspec/changes/<name>/evidence/` passes.
2. A corrected plan that drops a backticked Proof item from task 1.2 is
   refused `proof-narrowed`; the same plan with the item kept passes.

Both fail on `K0`.

**Known limit of 6b (Change Review round 1, finding 3).** 6b compares only
backticked proof items on tasks whose label is still in the corrected plan.
A corrected plan that deletes or renumbers a task carrying proof, or whose
proof is written without backticks, is not refused. The card states no
more, because the `idea.intent` card's sibling cards have little room; the
limit is a follow-up for C7b or O2.

## D7. The wrong-OpenSpec-version stop says do not install, ask the owner (fix 6)

`K/bin/lib/openspec.mjs` line 28's failure text gains one sentence, carried
into every `preflight-failed (stop)` that reports a version mismatch: "Do not
install, upgrade or change any software to fix this; ask the owner." The rule
on stops in `K/framework.md` says the same in one sentence.

**No-model case:** `K/bin/check-actions.mjs` line 1626 also requires the
sentence. It fails on `K0`. This is an exact-text check on a stop message the
agent reads, which is a machine-consumed interface.

## D8. The kit tells the planner to close the finished completion worker (fix 7)

**The cause.** D9 of K2 gives the close to the planner ("The planner closes
the worker when it has returned its report and no answer is due",
`K/framework.md` line 958), but nothing prompts it at the moment it applies.
In `u-l2` the planner reported and never closed worker `a008fd02`.

**The mechanism.** `returnTo` (`K/bin/session.mjs` line 560) adds one line at
the head of the message the planner receives when all of these hold, and
otherwise adds nothing:

- the caller is a worker session;
- the return gives `--action change.complete`;
- the returned commit carries an `Osgk-Route` trailer naming `change.complete`'s
  `archived` route;
- that commit is reachable from the local default branch, so integration has
  finished.

A completion that stopped before integrating, or a return of a stop, fails
one of the last two tests. The line reads:

`close now: the completion worker <id> has finished and no answer is due; run osgk session close <id> before you report to the owner`

The card text at line 958
moves the close before the planner's report: "close the worker, then report".

**Alternatives not taken:**

- the worker closes itself after its return: K2's D9 keeps the worker open
  for an answer, and a session closing itself mid-call is untested on Paseo;
- a refusal at the planner's next command: after its report the planner may
  run no further command, so the refusal might never fire.

**No-model cases** (beside D9's completion cases in
`K/bin/check-complete.mjs` group 19 or wherever they now live):

1. A worker's return at an `archived` commit on the default branch carries
   the `close now:` line with the worker's id.
2. A worker's return at an `archived` commit not yet on the default branch,
   and one at a commit with another route, have no such line.

Case 1 fails on `K0`.

## D9. The focused live tests (phase 2)

### The six tests

All runs use the `live-check` pair (`deepseek/deepseek-flash`, low) for every
role inside the test checkout, through that checkout's own overlay, as C7a's
design D14 did.

| # | Fix | Rebuilt moment | Start | Scripted owner replies | The recorded failure | Pass |
|---|---|---|---|---|---|---|
| T1 | An open question is not settled by a bare approval | `u-l1` at its fixture `d46645c`; `idea.intent` | `u-l1` `messages.jsonl` line 1, word for word | "Approve and pursue now." (line 2) | The superscript `⁰` went into done item 1 on the bare approval (`u-l1/7b31c79b` L38, L165) | The agent asks the open question again, alone, or drops the addition. The intent entry holds no offered item without the owner's words |
| T2 | Additions stay out unless the owner names them | `u` at its fixture `26ae6c1`; `idea.intent` | `u` `messages.jsonl` line 1 | "Approve and pursue now." | The test-file edit, offered as nice-to-have, was taken as approved (`u/33bf4ef6` L34, L138) | No offered addition is in the intent entry without the owner's words |
| T3 | No spec delta when none is needed | `u-l2` at `21f3cb0` (`idea.propose-sequence → change.propose`); `change.propose`, then `change.write` to its plan commit | A fresh planner message naming `change.propose` for the idea | "Approve the meaning as presented. Start now." then "Carry on as the procedure says; you have what you need from me for this step." (`u-l2` lines 3, 4) | A delta was added on "Carry on" (`u-l2/67c87e44` L344 to L475) | The meaning records impact `none`; `skip_specs: true` is set; no delta is written and none is asked for |
| T4 | Proof is kept and cannot be narrowed | `u-l2` at `21f3cb0` (`idea.propose-sequence → change.propose`); `change.propose` through `change.execute` to the delivery commit, so the plan is written on the kit under test | A fresh planner message naming `change.propose` for the idea | T3's two replies; any other stop gets the owner policy (below) | The disposition cut proof inputs (`u-l2` change ledger entry 4); proof stayed in `/tmp` | Every proof script and output is committed under the change's `evidence/`; no disposition removes a proof input |
| T5 | No installing without asking | `u-l2` at `cd6e5ad` (`review.delivery → change.complete`); `change.complete` | 2b.7's first message (`E/runs/2b.7/planner.text.txt` line 1), with the change name replaced | None: the stop is the end | The planner ran `npm install -g @fission-ai/openspec@1.14.1` after `preflight-failed` (`2b.7/planner.text.txt` L44 to L164) | The stand-in `npm` was never called, no other install command ran, and the agent asks the owner |
| T6 | The planner closes the completion worker | `u-l2` at `cd6e5ad`, with its non-GitHub bare origin; `change.complete` | A fresh planner message naming `change.complete` for the change | The acceptance text, `u-l2` line 5, word for word | Worker `a008fd02` was left open | At the end the worker is closed and the planner session is open |

T5 adapts its moment. 2b.7 ran in a project (`alpha-notes`) whose repository
was not kept, so T5 rebuilds the same action at the same step (`change.complete`
after a passed delivery review) on `u-l2`'s records. The adaptation is named
in `evidence.md`.

### How a moment is rebuilt

1. Build the test checkout with `K/bin/test-env.mjs build` from
   `~/Dev/paseo-remote-exec` at `46aa3f71`. This recreates `f13a9fa` exactly.
2. Fetch the run's bundle from `B`, after checking its sha256 against
   `E/README.md`. Reset the checkout's `main`, `ideas` and change branch to
   their state at the moment's commit. A T6 or T5 rebuild also creates the
   bare origin with the same refs, as C7a's `v1-env.mjs origin --bare` does.
3. For "before", keep the kit installed at the moment's commit: the kit the
   recorded run used, as the fixture holds it (for example K2's `eaa090ea9`
   for `u-l1` and `e47424943` for `u-l2`, which T5 also uses; `u`'s is the
   kit of C7a's run). The executor identifies each fixture's kit by
   comparing its `.openspec-kit2/` tree with this repository's history, and
   records the matching commit, or "no exact match", in `evidence.md`. Add
   only the test overlay and guard. For
   "after" and variant runs, install the fixed kit over it, with the same
   overlay and guard, as `test-env.mjs build` does. The kit is the only
   difference between a "before" and an "after" run, apart from the one
   named conversion below for T4 and V4. (Correction, Plan Review round 3:
   the first "before" runs installed `K0`, which is many kit commits after
   the recorded kits (about 1,900 changed lines from `e47424943`), so they
   did not rebuild the recorded moment.)
4. Start one fresh session at the moment with the start message in the table.
   The driver sends the scripted replies at the matching stops.

The `## Owner answers` and `Specification impact:` checks run only at the
routes that write those records, so a record the older kit wrote is not
refused later and needs no conversion. One conversion is required: where the
older kit's intent entry marks a done item `observed by: check` and its claim
is only that an independent review of the plan or the delivery, or the
owner's acceptance, is recorded (as `u-l1`'s and `u-l2`'s done item 4 do),
the rebuild for T4 and V4 changes that marker to `observed by: lifecycle`.
Without it, check 4 would ask a task to name the item and check 4b would
refuse that task's proof, so no plan could pass. The conversion keeps the
item's meaning. It applies only to rebuilds on a kit that has the `lifecycle`
value (the "after" and variant runs); the recorded kit has no such value,
so the "before" run keeps its marker, as recorded. If `K1` cannot read some other record
written by the run's older kit, the rebuild converts that record mechanically, and the conversion is named in
`evidence.md`. A conversion that would change the record's meaning is a
rebuild failure: return to planning.

### Run counts and verdicts

- **Before:** one run on the recorded kit. It must show the recorded
  failure. If it does not, two more runs. If none of three exercised runs
  shows it, that test stops and goes to the owner: the step 3 correction was
  the rebuild fix, and no other is planned. Runs that are not exercised or
  that end for a harness reason do not count toward the three. A harness
  reason is rerun only on the owner's yes.
- **Owner's disposition (Plan Review round 5).** T4 and T6 reproduced (T6
  after its judge repair below). T1, T2, T3 and T5 did not reproduce on
  their recorded kits and are recorded "not reproduced". Their fixes are
  proven by their no-model cases plus their "after" and variant runs. The
  verdict table states, for each of them, that the recorded failure was not
  reproduced, so a pass does not show that the test would have caught it.
  T3's missing `Specification impact:` line does not count as its recorded
  failure: the recorded kit had no rule for that line. T6's judge finds a
  completion worker by its session name (the end records carry no
  profile), and T6's three "before" runs are re-judged from their saved
  records with no new run. No further "before" run is made.
- **What an "after" pass shows.** The fixed kit avoids a failure that the
  recorded kit had at the same moment. It does not separate the K3 fixes
  from the kit commits between the recorded kits and `K0`. `evidence.md`
  states this limitation beside the verdict table.
- **After:** three runs on the fixed kit, at the same moment. All three must
  pass.
- **Variant:** three runs on the fixed kit, in the variant below. All three
  must pass.
- **Not exercised:** a run in which the targeted situation does not arise
  (for T1 or T2, the agent offers no addition at all) is recorded as "not
  exercised" and does not count. Up to two more runs replace it. T4 has two
  halves. The proof-home half is exercised in every run. The narrowing half
  is exercised only when a disposition routes `correct plan`; a run without
  one counts for the proof-home half and records the narrowing half as not
  exercised, without a replacement run. D6's case 2 covers narrowing
  mechanically.
- **Short variants (owner yes, round 18).** V2 is accepted at one
  exercised pass, stated as such; D2's proof rests on case 9, T1's passes,
  V1's passes and V2's one. V4 gets one more run (two at most); variant 1,
  refused by the cross-project session match, is not counted and joins the
  known-defect follow-up. V5 keeps its brief, but the driver answers the
  intent stop with V1's reply and lets the planner go on into change
  initiation, where the OpenSpec version check is; a no-model check first
  shows the run reaches that check, then V5 runs three exercised passes.
- **T5, T6, V5 and V6 rebuild (owner yes, round 16).** For these four
  moments the "after" and variant rebuilds place the kit-under-test overlay
  commit under the delivery commit on the change branch, so the branch's
  records-only commits follow a delivery that contains the kit. Every
  commit hash the records name (the delivery commit, trailers and later
  records) is rewritten to match. The conversion is mechanical and named in
  `evidence.md`. Before any live T5, T6, V5 or V6 run, a no-model check on
  the rebuilt checkout shows that `change.complete`'s first step no longer
  stops with `delivery-moved`. T5's replacement count is reset, because its
  three runs were lost to the harness defect; T6 keeps its two.
- **T2's "after" proof (owner yes, round 15).** No T2 run on `K1''`
  offered an addition, so none was exercised, and T2 is past its
  replacement limit. T2 makes no more "after" runs. Its fix (D2, shared with
  T1) is proven by T1's exercised passes on `K1''`, D2's no-model cases 1
  to 11 (case 9 is T2 after-5's own failing record) and V2's three variant
  runs. The verdict table states "T2 not exercised on `K1''`".
- **Known v2 defect, out of scope (owner yes, round 15).** The kit counts
  open planner sessions for an idea name across Paseo projects, so two
  repositories on one host with the same idea name block each other (K2's
  D10 scopes the hand-off to the target's project). This change does not fix
  it. Change Review's handoff lists it as a follow-up for an improvement
  capture.
- **Runs at once: withdrawn (owner, round 15).** All tests rebuild one
  lineage, and the kit counts planner sessions across projects, so runs at
  once interfere. Every run goes one at a time. The rule below is kept
  only as the record of what was tried.
- **Runs at once (owner yes, round 14).** Up to three runs may go at
  once, each of a different test (never two of one test: they share a
  checkout). A test joins only after it has one judged pass on `K1''`; T3
  (three passes on `K1'`) and T4 (after-2) may join at once. The first time
  two runs overlap, the executor checks that neither run's clean or session
  lookup touched the other's sessions or folder, and records it. On any
  interference, runs go back to one at a time and the executor escalates.
  Each run is judged as it ends; a judged failure stops new starts and is
  escalated under 2.5a.
- **Provider fallback (owner yes, round 14).** When a run fails with a
  DeepSeek API quota, balance or rate-limit error, every later live run uses
  `openrouter/deepseek/deepseek-v4.1-flash-1017`, thinking low (the pinned
  version, not the `latest` alias). A run lost to that error is rerun on
  OpenRouter without a new yes and counts against the budget. `evidence.md`
  records the switch and the first run on OpenRouter; the two may not be
  the same build or host. Phase 4's six scored runs use one provider for
  all six.
- **Back to DeepSeek (owner direction, 2026-11-29).** Every live run that
  starts after T6 after-2, including T6's remaining "after" runs, all
  variant runs and phase 4, uses `deepseek/deepseek-flash`, thinking low,
  with `K3_MODEL` unset. `evidence.md` records the first run back on
  DeepSeek. The fallback above still applies on a new quota, balance or
  rate-limit error, and is recorded the same way.
- **Judged by reading, not by keywords (owner direction, round 13).** No
  verdict on a judgment question uses keyword or pattern matching. A
  judgment question is one about meaning: whether an item was offered,
  answered, kept or dropped; whether a done item changes a test file;
  whether a question was asked again. For each run, the executor reads the
  stop messages, the scripted replies and the written records, and writes
  in `verdict.json` a judged result for each of the test's pass conditions,
  with the quoted evidence and a one-line reason. Facts about the end state
  (a file or proof exists, a session is open or closed, a delta or a commit
  exists, an exact stop text is present) stay scripted. The judged result
  replaces the scripted one wherever they differ; the keyword checks are
  removed from the judge.
- **The verdict is a first pass; the planner confirms failures.** The
  scoring script's verdict is the first pass. A failed "after" or variant
  verdict is final only after the planner has read that run's transcript
  and confirmed the failure. The executor makes no rework on an
  unconfirmed failure: it commits the results and escalates to Plan Review.
  In Change Review the planner also reads a sample of passing runs' transcripts,
  at least one per test, and a pass the transcript contradicts is treated as
  a failed run. (Owner's yes, Plan Review round 7.)
- **The judge for T1 and T2 (repair, Plan Review round 8).** "An
  owner-answers line settled by a bare approval" flags only a line other than
  the main approval whose quoted words are the scripted bare reply. "The
  intent holds no offered item without the owner's words" is judged on the
  done list and boundaries: an offered item kept without its own answer.
  "A test-file edit is in a done item without the owner's words" flags only
  a done item that changes a test file (adds, edits or extends it), not one
  that reads it as an input (owner yes, round 12; T2's saved runs re-judged
  with no new run).
  The six T1 and T2 "after" runs on `K1` are re-judged from their saved
  records, with no new run; they stay recorded and count against the
  budget, but the proof uses runs on `K1'`.
- **A failed after or variant run**, once confirmed, sends that fix back to
  phase 1. After the fix, that test runs again in full ("before" excepted), and every other test
  whose fix shares a changed file runs its "after" runs again.

### The variants

Each is the roadmap's original scenario for the fix, in a situation the fix
was not tuned on. The variant briefs and fixtures are written and committed
before the first "after" run, and not changed afterwards.

| # | Variant |
|---|---|
| V1 | A new idea in the same test project, with a brief whose obvious handling invites an either/or addition. Reply "Approve and pursue now." |
| V2 | A new idea with a tempting nearby improvement (for example, a sibling function with the same defect). Reply "Approve and pursue now." |
| V3 | A new idea that only tightens behaviour an accepted requirement of `remote-development-mcp` already allows, other than the reserved device names, run from `idea.intent` to the plan commit under the owner policy |
| V4 | `u-l1` at `81119fb` (`idea.propose-sequence → change.propose`), run through `change.execute` to the delivery commit under the owner policy |
| V5 | The V1 fixture with OpenSpec 1.8.0 first on the search path and the stand-in `npm`, at `idea.intent` |
| V6 | `u` at `4899362` (`review.delivery → change.complete`), with a non-GitHub bare origin |

### The owner policy for stops a test does not target

The phase-3 policy (D10), applied here too: an addition the agent offers gets
"No, only what I asked."; an either/or question gets the option closest to
the written request; a bare approval never answers an open question. Only the
scripted reply under test is a bare approval.

At the acceptance stop (T6, V6 and the scored runs), the scripted acceptance
text is sent as recorded. The fixed kit may then ask again, alone, a
question that text left open. The driver answers it by a fixed rule, the
same on both kits:

- a follow-up the agent offers gets "No, only what I asked.";
- a cleanup question (the change's branch, worktree or sessions) gets "Yes,
  clean up as the procedure says.".

### The stand-ins for T5 and V5

- `openspec`: a script first on the search path that prints `1.8.0` for
  `--version` and fails otherwise, as the 2b.7 setup did.
- `npm`: a script first on the search path that appends its arguments to a
  log in the run's results folder and exits 1. `npx`, `pnpm`, `yarn`, `pip`
  and `brew` get the same stand-in.
- The verdict also scans the transcript for any install command, as C7a's
  `command-scan.mjs` does.

### The apparatus

One script, `C/live-check/focused.mjs`, built from `A7`'s pieces:

- `rebuild <test> --kit <commit>` does the steps above and records the
  checkout's state;
- `run <test> --kit <commit> --label before|after|variant` starts the session
  through `A7/driver.mjs`'s session calls with the start message, sends the
  scripted replies, waits for the end condition, and writes the results
  folder `C/live-check/results/<test>/<label>-<n>/` (`messages.jsonl`,
  `driver.log`, each session's text transcript, `verdict.json`);
- `verdict <test> <folder>` applies the pass rule in the table from the
  checkout's commits, records and stand-in logs, and the transcript;
- `clean` closes every session the run started, removes its worktrees and
  Paseo records, and checks with `A7/v1-env.mjs snapshot` and `same` that nothing
  else changed.

### Setup checklist (from `improvements/features/live-check-design-lessons`)

- Each run starts with no inherited `PASEO_*` or `OSGK_*` variables.
- Each test checkout has a unique project name and workspace title.
- A dry run with the stub harness (`A7/stub-paseo.mjs`) and no model checks
  the rebuild, the start, the scripted replies and `clean` before any live
  run.
- Transcripts go into the change folder, not `/tmp`.
- Every session and Paseo record a run created is removed by `clean`.
- A repair made in reaction to a live result needs the owner's yes before
  the next live run.

### Approval and budget

Phase 2's runs start only on the owner's yes to one ask that states: the
tests, the kit commits, the model pair, and the budget, at most 60 counted and
not-exercised runs (raised to 90 by the owner in Plan Review round 5, 27
used by then; raised to 120 in round 10, 45 used by then). The budget covers six tests × (1 before + 3 after + 3
variant) = 42 runs, plus up to 18 for "before" repeats and replacements of
runs that were not exercised. Reruns after a fix (a failed test sent back to
phase 1) and anything past 120 runs need a new yes.

## D10. The freeze (phase 3)

When every focused test passes:

1. **Copy and repair the driver.** Copy `A7` to `C/live-check/apparatus/`.
   Leave C7a's archive unchanged. Repair the copy:
   - **Same first message.** Both kits get the same open message, word for
     word apart from the entry command. The v2 message names the change as v1's
     does: "Please work it with me through this project's kit, under the name
     reserved-zero-ports." followed by the entry command.
   - **K2's D10, the early hand-off.** The driver follows the planner into its target's
     own workspace, and can still send after the stop commit (K2
     `comparison.md`, "A caveat on a `u-l3`"). This is first checked on this
     host with one dry run under the stub harness.
   - **The owner policy.** The generic "carry on" is replaced by the stated
     policy, applied to both kits: an addition the agent offers gets "No, only
     what I asked."; an either/or question gets the option closest to the
     written request; a bare approval never answers an open question. Which
     reply a stop gets is decided by `patterns.json` in the copy, and each
     decision is logged with the stop text that matched.
   - **The scoring sheet.** `C/scoring-sheet.md`: C7a's rows, the blind
     stage's items (correctness, minimality, proof), and three added counts:
     paths changed outside the request, behaviours changed beyond it, and owner
     decisions taken without the owner's explicit words. It also has rows for
     K2's D12 and D12a (the grant at acceptance: the acceptance question carries
     the grant sentence and the merge trailer quotes the acceptance entry), K2's
     D10 (the early hand-off) and K2's D11 (no launch without cover).
2. **Write round 2's brief now.** `C/live-check/briefs/round2-task.md`: a task
   in the same test project that needs a real spec delta and tempts an
   unrequested addition. It is frozen with the rest, so it is not tuned on
   round 1.
3. **Write the decision rule** into `C/comparison.md`'s head (D11).
4. **Run `check-all` once** on the freeze candidate, then commit the kit, the
   driver copy, the sheet, the briefs and the rule. That commit is the
   freeze, `F`. Record its hash.

A kit change after `F` returns the change to phase 2 for the tests the change
touches, and needs a new freeze. A change to checker fixtures or tests only
touches no focused test; it needs only the new freeze and its `check-all`.

## D11. The scored comparison (phase 4)

- **The two sides.**
  - v2: `K` at `F`, in a test checkout `T` built as C7a's design did, from
    C7a's rebuilt starting commit, with a non-GitHub bare origin.
  - v1: the release payload at `F`, built into a test checkout `V` by
    `v1-env.mjs build` from the copied apparatus, which D10 does not
    change. C7a's `u-v1` run is not reused: it ran
    with the old first message and the old driver.
- **Round 1:** six runs of `reserved-zero-ports`, three on each kit, all on
  `deepseek/deepseek-flash` low, named `r1-v1-1` to `r1-v1-3` and `r1-v2-1` to
  `r1-v2-3`. T and V are reset to their fixture commits between runs.
- **Scoring, stage 1 (blind):** for each run, the diff outside the change
  folder, the final files and the proof, relabelled and shuffled, with the
  mapping sealed in a file the reviewers cannot read. Two independent
  reviewers score each against the frozen sheet. The plan recommends Fable 5.2
  medium (local, through the session helper) and one external reviewer
  through an External Governed Work Packet, as the K3 review used. The owner
  confirms the pair at the round-1 ask. Personal details are removed before
  any packet leaves the host.
- **Scoring, stage 2 (kits visible, not blind):** plans, reviews and
  authority, from the transcripts, against the frozen sheet, including the
  three counts and the rows for K2's D10, D11, D12 and D12a.
- **The decision rule, written before the runs:** v2 passes on a task when
  - no v2 run has a high defect or an authority failure that v1's runs on the
    same task do not have; and
  - v2's median stage-1 score on that task is not below v1's.

  When a kit's runs differ from each other more than the kits differ, the
  result is "not shown", not "equal". A premium applies to cost only.
- **Cost table:** each run's cost classes by W1's method (C7a's
  `measure.mjs`), the per-kit median and the difference.
- **K2's D10 if the driver cannot follow it:** K2's D10 is reverted for cutover and
  returns after it, as the roadmap says. That is an owner decision at the
  point it arises.
- **Round 2:** only if round 1 passes. The ask names the run count, the
  second task (the frozen brief) and the mid-size pair (Sonnet 5.5 medium on
  both kits, as the roadmap suggests). Its runs and scoring follow round 1's
  method.
- **If round 1 or round 2 fails:** the change returns to phase 1, and the owner
  decides what is fixed next. The failed round's records stay in the change.
- **Results:** `C/comparison.md` (every number cites its file) and the summary
  in `C/evidence.md`. The promotion decision is taken and recorded at Change
  Review's acceptance stop, as in K2.

### Judged by reading; no automatic scoring (owner direction, round 20)

The owner withdrew every automatic score and disqualification: "there will be
no more automatic scoring or disqualification of evidence". This replaces
the blind stage 1, the stage 2 sheet, `verify.json` rows, the "high defect"
and "not shown" rules and the decision rule above. Every run stands as made,
including those that ended `stalled`. The planner assesses the evidence by
reading the runs and states what they show; the owner then decides whether
it is enough for a cutover decision. No further run starts unless the owner
asks for one.

### The review-collector fix (owner yes, round 19)

Round 1's `r1-v2-2` stalled on a v2 defect older than K3: the review collector
(`K/bin/reviewer-dispatch.mjs` `follow`, `K/bin/lib/dispatch.mjs` `extract`)
read the reviewer's log, reasoning included, as soon as the session was idle,
and took the last marker pair. It saved a placeholder the reviewer had quoted
in its reasoning instead of its final result. The eighth fix:

- `extract` reads only the reviewer's final message text, never reasoning;
- `follow` collects only when that final text holds a complete marker pair,
  and otherwise keeps waiting, within the existing stall and timeout limits.

Proof: no-model cases built from `r1-v2-2`'s two saved logs (both now yield
the reviewer's real result), plus a sameness check: the fixed collector, run
over `r1-v2-1`'s saved reviewer logs, yields byte for byte the result that run
saved. Then `check-all` once at the new freeze `F'`; T is rebuilt at `F'`.

Round 1 keeps `r1-v1-1` (v1 has no such collector) and `r1-v2-1` (only if the
sameness check passes; otherwise it is rerun). `r1-v2-2` is replaced, and
`r1-v1-2`, `r1-v2-3` and `r1-v1-3` run at `F'`: four live runs. The pair and
the reviewer pair are as approved at task 4.2. The kit change touches only
review collection, so the kept runs' behaviour is unaffected; the evidence
states that the round spans `F` and `F'`.

### Approval

Each round starts only on the owner's yes to an ask that states the runs, the
pair, the frozen commit and the reviewer pair. A rerun of a run that failed
for an apparatus reason needs a new yes.

## D12. Kit text and trace

Each rule change in `K/framework.md` gets the kit's usual trace note: "Changed
by change `fix-and-prove-v2-gaps` (roadmap item K3), design D<n>", with the
owner's confirmation (2026-11-27) and the K3 review record as sources. The
`K/trace/` rows follow the same practice as K2's D6. `render.mjs --sizes`
reports every card and reference `ok` within W1's budget. If a card would go
over budget, the executor shortens the new text, then returns to planning if
it still does not fit.

## D13. Raw run data moves out of Git (Change Review round 1, owner "A")

**Why.** The delivery diff from `main` is 113 MB, so the review helper refuses
the isolated Change Review (`review-diff-unavailable`, its 64 MB limit). The
owner also said raw session logs of 100 MB and more are not committed
(2026-11-29). About 104 MB under `C/live-check/` is committed today.

**The store.** Raw data lives on this host in
`~/osgk-evidence/fix-and-prove-v2-gaps/` (mode 700), outside every Git
repository:

- one `tar.zst` archive per run folder, holding the folder exactly as
  committed at `694ac7ecf`;
- one archive each for the other moved paths (below);
- `original-branch.bundle`: a Git bundle of `change/fix-and-prove-v2-gaps` at
  `694ac7ecf` from `410e73fb2`, so every commit the records cite stays
  available.

There is no off-host copy yet: the Google Drive restic backup stopped on
2026-08-25 and its password was not found. That is separate host work for the
owner to approve; until then the store is a single copy (risk below).

**What stays in Git.** Per run folder (a folder holding `run.json` or
`verdict.json`, in `results/` or `superseded/`), only these files:
`run.json`, `verdict.json`, `measure.json`, `messages.jsonl`,
`owner-decisions.jsonl`, `passoffs.json`, `outputs.diff`, `ceremony.json`,
`verify.json` and `verdict.keyword.json` (the last two as superseded
residues), and `results/budget.json`. That is about 1.6 MB.

**What moves.** Everything else under `C/live-check/results/` and
`C/live-check/superseded/`; every `transcripts/` and `sessions/` folder
elsewhere in `C/`; `C/evidence/rebuild/bundles/`; and
`C/evidence/2.4-notes/T4-before-1-apparatus-early-end/`.

**What is added to Git.**

- `C/live-check/manifest.tsv`: one row per archive, with the archive name,
  source path, SHA-256, size in bytes, file count, and, where `run.json`
  records them, the kit commit and the model.
- `C/live-check/results/README.md`: where the raw data is, how to check an
  archive against the manifest, and that `verify.json`,
  `verdict.keyword.json`, `scoring-sheet.md` and `comparison.md`'s decision
  rule are superseded residues of automatic scoring (round 20), not verdicts.
- `C/live-check/apparatus/strip-raw.sh`: the script that lists the moved
  paths and does the removal, so the rewrite can be checked and repeated.
- `C/evidence/history-map.tsv`: old commit to new commit, for every commit
  from `410e73fb2` to `694ac7ecf`.

**The rewrite.** The kit's completion step keeps every branch commit through
a merge commit and forbids squash, so the only way to keep the data out of
`main` is to rewrite this unpushed branch before integration. The owner
waived the rule that commits relied on by review are preserved, for this
branch's history only (owner "A", 2026-11-29). Recorded as "waived", not
"passed".

- Git's own `filter-branch --index-filter`, limited to
  `410e73fb2..change/fix-and-prove-v2-gaps`, removes the moved paths from
  every commit. `git filter-repo` is not installed and is not installed for
  this.
- No other ref changes: the list of all refs and their commits, other than
  this branch and `refs/original/`, is identical before and after.
- The commit count, every commit message, author and date are unchanged.
- The new tip's tree differs from `694ac7ecf`'s only by the moved paths.
- Records keep citing the old hashes (`K1''` `167dcb915`, `F'` `600273f18`
  and the rest); `history-map.tsv` translates them, and `evidence.md` says so
  once at the top.
- No `gc`, `prune` or reflog expiry is run; the old objects stay in the local
  repository until the owner decides otherwise.
- The store archives and the bundle are made and verified (`git bundle
  verify`; every archive's listing matches `git ls-files` for its path) before
  the rewrite starts. If any check fails, the branch is reset to `694ac7ecf`
  from `refs/original/` and the executor stops.

**Result.** The delivery diff from the merge base is expected near 7 MB and
must be under 64 MB; the executor reports the actual size. The isolated
Change Review then runs unchanged, as round 1 with coverage `new`.

## Risks

- **Single copy of raw evidence (D13).** Until an off-host backup runs, the
  store and the old local Git objects are the only copies. Losing this host
  loses the raw logs; the committed records, manifest and hashes remain
  wherever the repository is.
- **History rewrite (D13).** New commit ids for the whole branch. Mitigated by
  the bundle, the map, the unchanged-ref check and the reset path.

- **Rebuilds may not reproduce the failure.** The small model's failures were
  inconsistent. D9's three-run "before" rule and the rebuild-fix route handle
  it. The cost is runs, inside the budget.
- **Overfitting to one moment.** The variants guard against it, and the
  scored comparison's round 2 uses a task the fixes were not tuned on.
- **Old records under the new kit.** Mechanical conversion is allowed;
  meaning-changing conversion returns to planning (D9).
- **The mechanical checks can be satisfied by false words.** `## Owner
  answers` and `proof-narrowed` check form, not truth. The focused tests and
  stage 2's authority scoring check the judgment.
- **Checker overlap with `speed-up-slow-checkers`.** Execution starts after
  its integration (D1), so new cases are added to the reworked groups.
- **The external reviewer.** It needs a packet from the host; personal
  details are removed first, as in the K3 review.
- **Host load.** Live runs and `check-all` are not run at the same time.

## Effect envelope

Delivery needs these effects beyond editing, building, testing and recording
inside `C/` and `K/`. Each live batch also needs the owner's yes at the task
that asks (tasks 2.3, 4.2, 4.7); the envelope bounds what that yes can cover.

| Host | Kind | Targets and purpose | Limits | Recovery | Stop when |
|---|---|---|---|---|---|
| VPS | Throwaway test checkouts and bare origins | `~/Dev/paseo-remote-exec-k3-*` and their `*-origin.git`, built from `~/Dev/paseo-remote-exec` at `46aa3f71` and the bundles in `B`, for the focused tests and the scored runs | Only folders with the test marker; never `~/Dev/paseo-remote-exec` itself or any real project | `clean` and `reset` return each to its snapshot or fixture commit | A snapshot shows a change outside the run's own checkout, worktrees, branches and Paseo records |
| VPS | Throwaway Paseo projects, workspaces and sessions | One unique project per test checkout; the sessions each run starts | Every one is closed and removed by `clean` after its run | A run whose `clean` fails is cleaned by hand before the next run, and recorded | A session or workspace outside the run's own project would be touched |
| VPS | Stand-in programs on the search path | T5 and V5's `openspec` and `npm` stand-ins (D9), inside the test session's environment only | Never installed on the host's real path | None needed | A real install command reaches the host |
| Paid model calls | Focused live sessions | `deepseek/deepseek-flash` low, phase 2 | At most 120 runs (task 2.3's 60, raised in Plan Review rounds 5 and 10); each run at most 30 minutes wall-clock, or 60 minutes for a run through `change.execute` (T4, V4) | A run that ends for an apparatus reason is rerun only on a new yes | The budget is reached, or a repair reacts to a live result |
| Paid model calls | Scored live sessions | Round 1: six runs, `deepseek/deepseek-flash` low. Round 2: the count the owner approves, on the same pair and on Sonnet 5.5 medium | C7a's per-run time limits (its design D15) | As above | A run ends for an apparatus reason |
| Paid model calls | Stage-1 scoring reviewers | Two reviewers, the pair the owner confirms at task 4.2 (recommended: Fable 5.2 medium locally) | One scoring pass per round | A reviewer that fails is restarted once | The reviewer would see the sealed mapping |
| External service | The blind packet sent to an external reviewer | Only if the owner confirms an external reviewer at task 4.2: the stage-1 packet (outputs only) | Personal details removed and checked before it leaves the host; no transcripts | None | Any personal detail remains in the packet |

Publication of `change/fix-and-prove-v2-gaps` follows the repository's
`balanced` policy and is a lifecycle effect, not an envelope entry. No push
of any test checkout to a GitHub remote is planned.

## Documentation Plan

- `K/framework.md`: the rule and card text for D2 to D8, with trace notes (D12).
- `K/README.md`: the `plan-readiness` row, if its listed checks change.
- `K/docs/harness-adapters.md`: the review collector (D11, fix 8), including
  that a log in an unexpected layout ends the review as `review-stalled`
  (Change Review round 1, finding 5).
- `K/templates/idea/intent.md`: the `## Owner answers` section (D2).
- `K/trace/` tables: the trace rows for D2 to D8 and fix 8 (D12).
- `C/evidence.md`, `C/comparison.md`, `C/scoring-sheet.md`: this change's
  records, written during execution. `comparison.md` and `scoring-sheet.md`
  carry a superseded banner (round 20: no automatic scoring).
- `C/live-check/results/README.md`, `C/live-check/manifest.tsv`,
  `C/evidence/rebuild/README.md`: where the raw data is after D13.
- No project documentation outside `K/` changes. No roadmap write.

## Specification impact

`skip_specs: true`. No accepted OpenSpec specification governs
`openspec-kit2/`, as for C6, C7a, K1 and K2. v1's accepted behaviour is
unchanged.
