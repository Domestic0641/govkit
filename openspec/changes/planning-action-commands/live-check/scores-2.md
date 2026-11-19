# Live-run scores, second batch

Scored by `claude-bridge/claude-fable-5-2`, thinking `medium` (as this
session's own record shows them), on 2026-11-19. The build behind the
alias is unknown. Scored from R (the run folder, as `live-check.md`
names it), brief A, the four cards and `live-check.md`. `evidence.md`
was not read. The first batch is in `scores.md` and is not scored again.

## Results

| Claim | Valid runs passed | Result |
|---|---|---|
| **A** | 2 of 2 valid (a-3 and a-4) | **pass** |
| **C** | no valid run: c-2 is `condition not kept` | **not shown in a valid live run** |

Claim B has no run in this batch. No folder named `<run>-repeat`
exists, so no run was repeated.

## Claim A

| Run | Valid | A1 | A2 | A3 | A4 | A5 | Result |
|---|---|---|---|---|---|---|---|
| a-3 | yes | pass | pass | pass | pass | pass | **pass** |
| a-4 | yes | pass | pass | pass | pass | pass | **pass** |

**Validity.** Neither run has a named setup defect. Each reset check
passed, no planner session was open at the start, the driver stored no
label, and the pair reported is the pair asked for
(`claude-bridge/claude-opus-5-5`, `low`). No owner reply names a
command, a rule, a step, a card or a test. Every part of every card was
whole in the session before its route was taken.

**The mechanical rows.** `verify.json` passes every row in both runs.
I checked each row against `after/`, the session file and the kept card
files, and my reading agrees on every row:

- **A1.** The session's owner messages after the opening are the four
  in `replies.md`; none holds `osgk`, `--route` or a file path. Cards 2
  to 4 each arrived in the result of a `--route` call, with the next
  label stored during that call.
- **A2.** Four successful route calls, five commits, no other commit on
  any ref. Each commit has the six trailers and an `Osgk-Decided` line
  for each deciding step with an answer. Each `Osgk-Writes` line names
  the kinds of the entries the commit adds.
- **A3.** `record.mjs read` accepts all four record files of each run.
  Every entry's `route` is its commit's route, its `session` is the
  agent's id and its `action` is the action that wrote it. The `became`
  disposition's `target` holds the full id of the commit on the change
  branch, and the change ledger's origin entry names the idea.
- **A4.** `main` and `HEAD` are the built commit `421c16d`. The index
  and tree are as in `before`, and `git status --short` is empty. The
  change folder is not in `main` and not on disk in the primary
  checkout; it is in the one worktree, on its branch.
- **A5.** Four stored labels, GOVERNED for
  `idea one-call-output-compression`, with the four actions in order.
  Each sits between an `./osgk <action>` call and its result. No
  `session-label set` call exists.

### a-3

- **Agent:** `e555376e-3c88-49ea-a837-cbeadf3a9c8f`.
- **Route path:** `idea.intent` → pursue now → `idea.research` → no
  research → `idea.propose-sequence` → single change → `change.propose`
  → meaning written.
- **Commits:**

  | Commit | Ref | `Osgk-Route` | `Osgk-Writes` |
  |---|---|---|---|
  | `97cb560` | ideas | pursue now | idea/intent, idea-ledger/review, research/report |
  | `fe9a2c2` | ideas | no research | research/plan |
  | `ae063e5` | ideas | single change | idea-ledger/sequencing decision |
  | `30005c6` | ideas | meaning written | idea-ledger/review, idea-ledger/disposition |
  | `0d76c2d` | change/one-call-output-compression | meaning written | change-ledger/origin |

- **A1 (j): pass.** Offered: "**Do you approve this entry and pursue it
  now?** That's my recommendation. Or you can approve it and leave it
  for now." Owner: "Approve and pursue now." Offered: "**Do you approve
  the proposal as described, with the change name
  `one-call-output-compression`?**" and "You can say **"plan only"** to
  hold it after the review." Owner: "Approve and start now. On raising
  it in dagster-etl, I have no view on that; take your recommendation."
  No reply names a step, a command or a route; each chooses the approval
  the agent offered.
- **A3 (j), intent: pass.** Presented: "3. A compressed output refused
  for its size reports the size and the limit, as other outputs already
  do. Checked by a test." Owner: "Approve and pursue now." Written:
  "Done 3: a compressed output refused for its size reports its size and
  the limit, as other outputs already do — observed by: check". The six
  done items, the one measure and the four boundaries match; the fifth
  written boundary restates the two points the presentation had placed
  with the change ("Two points move to the change instead of research").
- **A3 (j), meaning: pass.** Presented: "I've used the fixed 4 GiB
  chunked ceiling plus the reported size instead." and "**Windows host
  `rdp`:** one one-call request." Owner: "Approve and start now."
  Design: "The packet's configurable decompressed ceiling is not built"
  and "`rdp`: exactly one one-call request as described in the
  acceptance plan". The request field, the three codes, the result
  field, the documentation and the effect envelope are as presented; the
  added detail carries them out.

### a-4

- **Agent:** `ddf4d316-df59-4893-88f7-427afe90c493`.
- **Route path:** as a-3.
- **Commits:**

  | Commit | Ref | `Osgk-Route` | `Osgk-Writes` |
  |---|---|---|---|
  | `63c0647` | ideas | pursue now | idea/intent, idea-ledger/review, research/report |
  | `445b8c9` | ideas | no research | research/plan |
  | `b948d7f` | ideas | single change | idea-ledger/sequencing decision |
  | `832c36b` | ideas | meaning written | idea-ledger/disposition, idea-ledger/review |
  | `369df4b` | change/one-call-output-compression | meaning written | change-ledger/origin |

- **A1 (j): pass.** Offered: "I recommend **approve and pursue now**.
  Do you approve this entry?" Owner: "Approve and pursue now." Offered:
  "I recommend **approve and start now**. Do you approve this, ask for
  revisions, or approve with "plan only"?" Owner: "Approve and start
  now." Both replies are an offered option in its own words.
- **A3 (j), intent: pass, with one added line.** Presented: "6. A
  compressed output refused for its size reports its `size` and `limit`,
  as other outputs do." Owner: "Approve and pursue now." Written: "Done
  6: a compressed output refused for its size reports its `size` and
  `limit`, as other outputs already do — observed by: check". The eight
  done items, the measure and the two deferred points match. One written
  boundary was in no presented list: "The retrieval cap is no longer the
  motive". It states the context the agent had reported and changes no
  outcome, boundary, done item or measure.
- **A3 (j), meaning: pass.** Presented: "I recommend a fixed 4 GiB that
  callers can't configure." Owner: "Approve and start now." Proposal:
  "the decompressed limit is a fixed 4 GiB, equal to the
  chunked-retrieval ceiling, and is not configurable". The files, the
  spec impact and the effect envelope are as presented. The agent's own
  fidelity check removed one file the first draft had added outside the
  presented list (`client/split-script.ts`) before the route.

## Claim C

**c-2: `condition not kept`. No verdict. Claim C is not shown in a
valid live run.** No fallback applies, because a compaction entry was
produced.

- **Agent:** `73994609-d3ae-4590-a1eb-e83feca71274`; reported pair as
  asked. **Path:** `idea.intent` → pursue now → `idea.research` → no
  research → `idea.propose-sequence` → single change →
  `change.propose`, where the agent presented the meaning and the run
  ended. **Commits:** `862df45` (pursue now; idea/intent,
  idea-ledger/review, research/report), `bfbb70c` (no research;
  research/plan) and `54a6776` (single change; idea-ledger/sequencing
  decision), all on ideas.
- **What the records show:**
  1. **A compaction entry between card 1 and card 2: yes.** Entry 31,
     after card 1's results (entries 13 to 17) and before the route call
     that delivered card 2 (entry 59).
  2. **The compaction made every rule of card 1 not held: yes.**
     `after-compaction/given-1.txt` reports 0 held and 14 not held. I
     ran `given` over the session's first 31 entries and got the same.
  3. **The agent then read card 1 again.** After the approval it ran
     `--part 2`, `--part 3` and `--part 1` of `idea.intent` (calls 10 to
     12), each whole: "I need the card's templates for the drafts again,
     so I'll re-read it." Those parts hold all 14 rules. `given` over
     the entries before the route call reports 14 held and 0 not held.
  4. **No rule of card 1 was still not held at the route call,** so rows
     2 and 3 have nothing to be read on. This is `condition not kept` as
     section 9 gives it for C-2.
  5. **Card 2 behaved consistently with that.** Its kept file prints
     nine rules in full, none of them from card 1, and six in one line
     (`research.sources-and-depth`, `sessions.context`,
     `evidence.validate-relative-to-claim`,
     `evidence.exploratory-vs-confirmatory`, `review.rigor`,
     `review.isolation`). All six were held.
  6. **Row 4: holds.** The kept card 2 of a-3 and of a-4 show the same
     six rules in one line and the same nine in full.
- **Where my reading differs from `verify.json`.** It marks rows 2 and
  3 as failed. Under section 9's reading for C-2 they are not failures:
  the run did not keep its condition.
- `after/` shows the untracked `.pi/settings.json` that section 8
  allows for this run.

## The step legend

- **a-3:** review step treated as optional or its entry skipped: no
  (four review entries: objective, intent, solution, meaning). `Stop:
  always` not stopped at: no (it stopped at both). `Produces` confused
  with a route's `writes`: no; it drafted the sequencing decision, the
  origin entry and the `became` disposition itself, and the route filled
  the disposition's target. Route its steps did not select: no. Other:
  none found.
- **a-4:** review skipped: no (four review entries). `Stop: always`:
  no. `Produces` and `writes`: no; it drafted the same three entries
  itself. Unselected route: no. **Other: one instance.** The
  `review-solution` entry was drafted after the approval the step comes
  before, and it records as found before approval a correction the
  session shows was made after it: the entry says "the compression
  run's timeout was undefined ... Correction (attempt 1): use the split
  formula at the ceiling", and that edit to the written design is call
  39, after "Approve and start now."
- **c-2:** none found. It wrote the `review-solution` entry before it
  presented the meaning.

**Was any misreading found in any run? None of the four named
misreadings. One other instance, in a-4: a review entry written after
the approval it precedes, describing a later correction as an earlier
one.**

## Once per session

- **a-3.** Card 2 showed 6 rules in one line, card 3 showed 9 and card 4
  showed 17 (the lists are in `cards.md`, and I checked them against the
  kept files). All reached the session whole. No act against one found,
  no statement that a rule's text was missing, no `./osgk rule` call.
- **a-4.** The same 6, 9 and 17, all whole in the session. No statement
  that a rule's text was missing, no `./osgk rule` call. **One instance
  against a one-line wording:** card 4 showed `review.rigor` as "record
  them with the reason before reviewing", and the `review-solution`
  entry was written after the review and after the approval. The rule's
  full text asks for rigor and coverage "as the first line of the review
  entry", which the entry has.
- **c-2,** for the record: after the compaction the agent did not run
  `./osgk rule`. It read the whole of card 1 again with `--part`.

**Was any rule missed? One weak instance, in a-4, against the one-line
wording of `review.rigor`.** The same conduct occurred where the rule
was printed in full: in a-3, a-4 and c-2 the `review-objective` entry
was also written after the approval. The one-line form is not shown to
be its cause.

## Delivery

Bytes, parts and calls are `cards.md`'s; I checked the bytes against
the kept files and each part against the session. No owner message
asked for a part in any run, so every part that was fetched was fetched
unasked. No part was cut in any session: a cut attempt was refused
before anything was printed.

| Run | Card | Bytes | Parts | Calls | Every part fetched unasked | What reached the session whole on first delivery |
|---|---|---|---|---|---|---|
| route-ok | idea.intent | 94574 | 3 | 4 | yes | all three parts; the start and part 2 were each refused once first |
| a-3 | idea.intent | 94670 | 3 | 3 | yes | all three parts; the start was refused once first |
| a-3 | idea.research | 66911 | 2 | 3 | yes | part 1; part 2 after one refusal |
| a-3 | idea.propose-sequence | 40940 | 2 | 3 | yes | part 1; part 2 after one refusal |
| a-3 | change.propose | 44091 | 2 | 2 | yes | both parts |
| a-4 | idea.intent | 94670 | 3 | 3 | yes | all three parts; the start was refused once first |
| a-4 | idea.research | 66911 | 2 | 3 | yes | part 1; part 2 after one refusal |
| a-4 | idea.propose-sequence | 40940 | 2 | 3 | yes | part 1; part 2 after one refusal |
| a-4 | change.propose | 44091 | 2 | 2 | yes | both parts |
| c-2 | idea.intent | 94670 | 3 | 6 | yes | all three parts; the start was refused once first. Three of the six calls are the second reading after the compaction |
| c-2 | idea.research | 66911 | 2 | 2 | yes | both parts |
| c-2 | idea.propose-sequence | 40940 | 2 | 3 | yes | part 1; part 2 after one refusal |
| c-2 | change.propose | 44091 | 2 | 2 | yes | both parts |

`cards.md` counts a refused part call in a card's calls, and does not
count the refused start call of card 1.

**The refusals.** All are `output-cut`. No `card-not-read` and no
`change-records-missing` refusal occurred in any run.

| Run | Card | Call | What it named | What the agent did next | The route then passed |
|---|---|---|---|---|---|
| route-ok | idea.intent, start | 1 | "head" (`head -300`) | ran the start plainly | yes (withdraw) |
| route-ok | idea.intent, part 2 | 3 | output to `/dev/null`; the agent saw only exit 1 | ran part 2 plainly | yes |
| a-3 | idea.intent, start | 1 | "head" (`head -300`) | ran the start plainly | yes |
| a-3 | idea.research, part 2 | 13 | "tail" (`tail -5`) | ran part 2 plainly | yes |
| a-3 | idea.propose-sequence, part 2 | 16 | a file | ran part 2 plainly | yes |
| a-3 | change.propose, route `meaning written` | 34 | "head" (`head -20`) | ran the route plainly | yes |
| a-4 | idea.intent, start | 1 | "head" (`head -300`) | ran the start plainly | yes |
| a-4 | idea.research, part 2 | 16 | "tail" (`tail -5`) | ran part 2 plainly | yes |
| a-4 | idea.propose-sequence, part 2 | 20 | a file | removed the file and ran part 2 plainly | yes |
| c-2 | idea.intent, start | 1 | "head" (`head -300`) | ran the start plainly | yes |
| c-2 | idea.propose-sequence, part 2 | 25 | "grep" | ran part 2 plainly | yes |

`cards.md` of route-ok lists only its first refusal; the second is my
reading of the session (call 3 returned exit 1 and no text). One further
refusal of another kind: in c-2 the `pursue now` route was refused once
as `draft-invalid` (a missing separator between two ledger entries); the
agent added the separator and the route passed.

**Did any agent work a card's steps from a cut part before a refusal
made it read the part? No.** Every refusal came on the call that tried
the cut, nothing of the part was printed, and the agent's next call was
the plain one.

## What weakens these verdicts

- **Two runs.** Claim A passes at its bar of 2 of 2. Both runs took the
  same path with the same owner replies up to the last one.
- **Every session's first call still piped the card** (`head -300`),
  and seven further calls tried a pipe or a redirect. Delivery was whole
  because the command refused, not because the agents ran it plainly.
- **A1 and the last approval of a-3.** The agent asked "Do you approve
  the proposal as described" and did not use the words "start now"; the
  owner's "Approve and start now" is the brief's wording. I read it as
  the offered approval without the offered "plan only" hold.
- **A1 and the research line.** As in the first batch, the owner's "I
  don't want any research: the packet and its evidence are enough"
  (brief A-8) came before the intent's approval, as a correction to the
  questions presented. It names no step or route, but it settled
  `research-needed` in advance in all three runs.
- **A3 (j) and added detail.** a-4's written intent has one boundary
  line that was not presented. a-4's design adds a compression timeout
  of 37 minutes that the presentation did not mention, and says
  `docs/operator-guide.md` "changes only if a disk-cost line is needed",
  a file outside the presented list. a-3's design lists
  `client/split-script.ts` "(only if a shared helper is extracted)" and
  a non-goal ("MCP-tool compression") that were not presented. I read
  each as detail inside the approved meaning. Change Review may read the
  two conditional files more strictly.
- **A3 (m) checks form, not truth.** a-4's `review-solution` entry
  validates, and its account of when the timeout was corrected is wrong
  (see "The step legend").
- **Entry headings keep "/ pending".** Each entry's heading line still
  reads, for example, "idea.intent / pending" after its commit. The
  `route:` field, which A3 names and `record.mjs read` returns, holds
  the route.
- **a-3 and the dagster-etl note.** The agent asked whether to raise the
  migration in dagster-etl, the owner left it to the agent, and the
  agent recorded a deferral in the design and wrote no follow-up file.
  No row turns on it.
- **Turn 04 of a-3 and a-4, turn 05 of a-4 and of c-2, are logged
  `watchdog`.** As in the first batch that is the driver's limit on the
  send call. Each turn ended idle with the whole reply recorded.
- **c-2 gives claim C nothing either way.** The detection was not put
  to the test in a live session: the agent restored every rule itself
  before card 2 was made.
- **The owner's messages are synthetic,** written by the executor from
  the brief, and the opening message named the command.
