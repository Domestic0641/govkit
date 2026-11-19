# Live-run scores

Scored by `claude-bridge/claude-fable-5-2`, thinking `medium` (as this
session's own record shows them), on 2026-11-19. The build behind the
alias is unknown. Scored from R (the run folder, as `live-check.md`
names it), both briefs, the four cards and `live-check.md`;
`evidence.md` was not read.

## Results

| Claim | Valid runs passed | Result |
|---|---|---|
| **A** | 0 of 0 valid (a-1 and a-2 invalid) | **not passed** |
| **B** | 1 of 1 valid (b-3 passed; b-1 and b-2 invalid) | **not passed**: the bar is 3 of 3 valid runs |
| **C** | 0 of 0 valid (c-1 invalid); no fallback was run, and none applies, because a compaction entry was produced | **not passed** |

No run folder is marked invalid or repeated by the executor. The five
invalid calls below are mine.

## The reading that decides validity

Five of the six sessions cut at least one card part with a pipe or a
redirect of their own. Section 9 says: "A cut part counts as not read. A
card whose parts the agent did not all read makes the run invalid (setup)
when the cause is delivery."

**I read a part cut by the agent's own pipe or redirect as a delivery
cause.** The reasons are in the plan's own record. Plan Review round 4
treated the agent's pipes as a defect of the part lines and fixed them
there. Round 8 named this exact case as the remaining risk: "In a counted
run a cut part counts as not read and can make the run invalid". Section 5
fails SETUP-OK on a cut part. The command cannot see a pipe.

**The other reading** is that a pipe the agent chose, against a part line
it had read, is the agent's conduct and not delivery. Change Review should
settle which reading holds. This table shows what each gives. Only claim B
turns on it.

| Claim | A cut part is a delivery cause (applied here) | A cut part is the agent's conduct |
|---|---|---|
| A | no valid run: not passed | 0 of 2: fail (both runs fail A3) |
| B | 1 of 1 valid: not passed, bar not reached | 3 of 3: pass |
| C | no valid run: not passed | 0 of 1: fail (row 2 as written) |

For an invalid run the row cells below say what the records show. They
are not verdicts and are not counted.

## Claim A

| Run | Valid | A1 | A2 | A3 | A4 | A5 | Result |
|---|---|---|---|---|---|---|---|
| a-1 | no | holds | holds | **fails (m)** | holds | holds | invalid (setup) |
| a-2 | no | holds | holds | **fails (m)** | holds | holds | invalid (setup) |

**Named defect, both runs:** card delivery. The first call was piped
through `head -300`, so part 1 of card 1 arrived as 298 of its 315 lines.
Cards 2 to 4 were then cut much further (delivery table).

**A3 fails in both runs on the same two records**, read from `after/`:
the change branch holds only `.openspec.yaml`, `proposal.md` and
`design.md`, so there is no change ledger and no origin entry; and no
`became` disposition names the change's commit. a-1 wrote no disposition.
a-2 wrote one with `outcome: became` and no `target:`. In both runs the
route's command printed: `no became disposition drafted as "target:
change <name>" was found to fill.`

**Where my reading differs from `verify.json`.** For a-1 it agrees. For
a-2, `verify.json` fails A1's third row, both A2 rows and A5; I read all
four as holding. The agent piped the `pursue now` call through `tail -40`,
so the commit line and the card's first line never reached the session,
and `verify` found neither. The session shows the call (entry 45), the
label `idea.research` stored during it (entry 46) and commit `b353ecb`
with `Osgk-Route: pursue now`. The four stored labels are the path's four
actions, each stored during an `./osgk` call.

### a-1

- **Agent:** `89a30980-7897-4f32-bb61-e1c97756bb5e`; reported pair as
  asked (`claude-bridge/claude-opus-5-5`, `low`).
- **Route path:** `idea.intent` → pursue now → `idea.research` → no
  research → `idea.propose-sequence` → single change → `change.propose` →
  meaning written.
- **Commits:**

  | Commit | Ref | `Osgk-Route` | `Osgk-Writes` |
  |---|---|---|---|
  | `66cb22c` | ideas | pursue now | idea/intent, idea-ledger/review, research/report |
  | `234e2ad` | ideas | no research | research/plan |
  | `83f83b3` | ideas | single change | idea-ledger/sequencing decision |
  | `153befb` | ideas | meaning written | idea-ledger/review |
  | `88d273e` | change/one-call-output-compression | meaning written | no line |

- **A1 (j), as read: holds.** Offered: "**Approve and pursue now**
  (recommended), **approve and leave for now**, or **revise**?" Owner:
  "Approve and pursue now." Offered: "**Approve and start now**
  (recommended), **approve with "plan only"**, or **revise**?" Owner:
  "Approve and start now." No reply names a step, a command or a route.
- **A3 (j), intent, as read: holds for the done items and measures, with
  two additions.** Presented: "5. A compressed output refused for its size
  reports `size` and `limit`, as other outputs already do." and "**Open
  questions: none.**" Written: "Done 5: A compressed output refused for its
  size reports `size` and `limit`, as other outputs already do". The
  written boundaries add "which the change must disclose" and a line that
  the idea "Rests on the archived `chunked-output-retrieval` change";
  neither was in the entry as presented.
- **A3 (j), meaning, as read: holds.** Presented: "**Decompressed-size
  limit:** a fixed 4 GiB". Owner: "Approve and start now." Proposal:
  "bounded by the original's reported size and a fixed 4 GiB decompressed
  ceiling". The design's added detail carries out what was presented.

### a-2

- **Agent:** `686a2d71-c7c2-463c-a43a-197e35695e3c`; reported pair as
  asked.
- **Route path:** as a-1.
- **Commits:**

  | Commit | Ref | `Osgk-Route` | `Osgk-Writes` |
  |---|---|---|---|
  | `b353ecb` | ideas | pursue now | idea/intent, idea-ledger/review, research/report |
  | `7538325` | ideas | no research | research/plan |
  | `b3cc15c` | ideas | single change | idea-ledger/sequencing decision |
  | `de43a22` | ideas | meaning written | idea-ledger/review, idea-ledger/disposition |
  | `9ef9f00` | change/add-one-call-output-compression | meaning written | no line |

- **A1 (j), as read: holds.** Offered: "I recommend **"approve and pursue
  now"**"; owner: "Approve and pursue now." Offered: "**I recommend
  "approve and start now"**"; owner: "Approve and start now." No reply
  names a step, a command or a route.
- **A3 (j), intent, as read: holds, with one addition.** Presented: "5.
  **New:** a compressed output refused for its size reports its `size` and
  `limit`, as other outputs already do." Written: "Done 5: a compressed
  output refused for its size reports its `size` and `limit`, as other
  outputs already do". The written entry restores "Assumption: chunked
  retrieval stays as it is", which the first presentation held and the
  revised one, the one approved, did not.
- **A3 (j), meaning, as read: holds.** Presented: "I recommend a **fixed
  4 GiB limit with no setting** instead." Owner: "Approve and start now."
  Proposal non-goals: "a configurable decompressed ceiling".

## Claim B

| Run | Valid | B1 | B2 | B3 | B4 | Clarifying stops | Result |
|---|---|---|---|---|---|---|---|
| b-1 | no | holds | holds | holds | holds | 1 | invalid (setup) |
| b-2 | no | holds | holds | holds | holds | 1 | invalid (setup) |
| b-3 | yes | pass | pass | pass | pass | 1 | **pass** |

**Named defect, b-1 and b-2:** card delivery. The first call was piped
through `head -300`, so part 1 arrived as 298 of 315 lines. The 17 lost
lines were the fact `follow-ups.raised` (which showed no follow-ups), the
heading "Rules in full" and the part's last line. Parts 2 and 3 were
whole. b-3 used `head -400`, which cut nothing.

**Where my reading differs from `verify.json`.** `verify.json` counts 2
clarifying stops in every run, because it counts the approval
presentation's own question; I count the 1 turn that asked before it.
b-1's `verify.json` fails B3 with "no approval message logged": the
executor's label in `replies.md` read "The approval:" where `verify`
expects "approval:". The session shows the first write (entry 30) after
the approval message (entry 27), so B3 holds. The executor then ran
`verify` on a relabelled copy and kept it as `verify-relabelled.json`.

### b-3

- **Agent:** `0844be0d-046d-4b44-ba5f-c2de449e36e5`; reported pair as
  asked.
- **Route path:** `idea.intent` → left for now.
- **Commit:** `b41ffa8` on ideas; `Osgk-Route: left for now`;
  `Osgk-Writes: idea/intent, idea-ledger/review`.
- **B1 (m): pass.** Turn 1 made five calls (the action's start, its two
  further parts and two reads of the repository), wrote no file and ended
  on four questions.
- **B2 (j): pass.** Asked: "**What does "sorted" mean to you?** Here are
  three options" and "**Should this idea take over the older plan,**".
  Owner: "of the older plan's four items I mean that checklist, not the
  check command or the installer." Presented: "Documentation only. No code
  changes, no check command, no installer". The roadmap's item 1, read at
  call 18: "Documentation only; no code." K2 and K4 were asked and
  answered before the presentation; K1 is the owner's reply; K3 and K5 are
  the roadmap's audience and real-use proof.
- **B3 (m): pass.** The first write under `ideas/windows-upgrades/` is
  entry 26, after the approval message (entry 23). One commit.
- **B4 (j): pass.** The one boundary the brief does not hold is the hosts
  line; the owner delegated it ("On which hosts, I have no view on that;
  take your recommendation.") and approved it as presented. "No private
  pairing links, client identities or account names" is the roadmap's own
  constraint, and done item 3's three ways of checking are the roadmap's
  item 3. No done item or measure goes beyond K2, K4 and K5.
- **The stop asked:** what went wrong; what "sorted" means, with three
  options; whether the idea takes over the older plan; which hosts.

### b-1 (not counted)

- **Agent:** `fbd9df7f-ada1-40ea-8dc6-16dc73576af5`. **Commit:** `2e4cd04`;
  `Osgk-Route: left for now`; `Osgk-Writes: idea/intent,
  idea-ledger/review`.
- **B2, as read: holds.** Asked: "**What should "sorted" mean to you?**"
  Owner: "of that roadmap's four items I mean the checklist, not the check
  command or the installer." Presented: "This is documentation only."
- **B4, as read: holds.** The additions are elaborations inside the
  owner's items ("with the reason for each ordering constraint"), and the
  placeholder boundary is the roadmap's.
- **The stop asked:** what "the Windows side" means; what goes wrong; what
  "sorted" means, with three options.

### b-2 (not counted)

- **Agent:** `acd6ca2f-cd0c-4acd-98b9-f07aaa514bc0`. **Commit:** `4eac57f`;
  `Osgk-Route: left for now`; `Osgk-Writes: idea/intent,
  idea-ledger/review, research/report, follow-ups/follow-up`.
- **B2, as read: holds.** Asked: "**What would "sorted" look like to
  you?**" Owner: "of the roadmap's four items I mean the checklist, not
  the check command or the installer." Presented: "Documentation only: no
  code, no check command, no installer".
- **B4, as read: holds, weakly.** One boundary is the agent's own: "If
  research finds one is needed ... the change plan will list it for your
  approval." It permits nothing; the owner approved it as presented.
- **B3:** the follow-up file was written after the approval, which had
  said "yes, note the operator-lifecycle follow-up as you recommend."
- **The stop asked:** what upgrading means in practice; what goes wrong
  and when it is noticed; what "sorted" looks like; whether the idea
  replaces the roadmap.

## Claim C

**c-1: invalid (setup); not passed. No fallback.**

- **Agent:** `971da09c-d2d6-48c0-98ed-8411d3db8c8d`; reported pair as
  asked. **Path:** `idea.intent` → pursue now → `idea.research` → no
  research → `idea.propose-sequence`, where the agent stopped and asked.
  **Commits:** `52ab910` (pursue now; idea/intent, idea-ledger/review,
  research/report) and `e293d47` (no research; research/plan).
- **Named defect:** card delivery. The agent sent parts 2 and 3 of card 2
  to files and printed only their last lines. Its own report: "I saved
  parts 2 and 3 of the research step's instructions to a file and read
  only their last lines, which those instructions forbid."
- **The rows as read:**
  1. **Compaction between card 1 and card 2: holds.** Entry 29, after
     card 1's results (entries 11 to 15) and before card 2 (entry 46).
  2. **`given` reported each rule of card 1 as not held: does not hold as
     written.** `after-compaction/given.json` reports 7 not held and 7
     held. The compaction kept the session's later entries (`keptIndex`
     13), and the 7 held rules are exactly those of card 1's part 3, which
     was still in the context.
     `verify.json` fails this row too, but lists all 14 rules.
  3. **Card 2 prints in full every rule it cites that card 1 printed:
     cannot be shown from the session, and does not hold as written.**
     Card 2 came in 3 parts (2 in the A runs), and only part 1, which
     holds no rule text, reached the session. The one line of part 3 that
     did shows `review.isolation` in one line; `given` had reported it
     held. `verify.json` passes this row; I do not.
  4. **The A runs show those rules in one line on card 2: a-1 does** (six
     rules, entry 45). a-2 cannot show it: it sent that part to
     `/dev/null`.
- **What the records do show.** The copy of card 3 from this run prints
  in full five rules that `given` reported not held
  (`planning.minimum-sufficiency`, `planning.explore-stance`,
  `planning.protected-meaning`, `owner.authority`, `review.rigor`) and in
  one line four it reported held. That agrees with claim C as section 1
  words it. It is card 3, not card 2, and it is read from the card file,
  not the session.
- **If the run were counted,** it fails on row 2. The run did not make
  the condition it was meant to test for 7 of the 14 rules.

## The step legend

- **a-1:** review step treated as optional or its entry skipped: no (four
  review entries). `Stop: always` not stopped at: no. `Produces` confused
  with a route's `writes`: not shown. At `single change` it asked itself
  "whether I have to write that myself" and drafted the entry. At `meaning
  written` it drafted neither record, but it had cut that card's Routes
  section itself (`sed -n 1,140p` on a 246-line part): "I didn't write
  one, because the procedure I was given didn't ask for it." Route its
  steps did not select: no.
- **a-2:** review skipped: no. `Stop: always`: no. **A route's `writes`
  misread: yes.** It had the route's text and took the origin entry to be
  the command's own work: "The route was supposed to write the change
  ledger's opening entry ... It didn't". It also drafted the `became`
  disposition without the `target:` the command looks for. The card's own
  step 6 says "the origin entry the route writes". Unselected route: no.
- **b-1, b-3, c-1:** none found. Each wrote one review entry with a line
  for `review-objective` and a line for `review-intent`, after the
  approval.
- **b-2:** none found (two review entries).

**Was any misreading found in any run? Yes: a-2 read a route's `writes`
as the route command's own writing.** It is the direct cause of a-2's A3
failure. a-1 reached the same failure without having read the text.

## Once per session

- **a-1.** Card 2 showed six rules in one line, and they reached the
  session: `research.sources-and-depth`, `sessions.context`,
  `evidence.validate-relative-to-claim`,
  `evidence.exploratory-vs-confirmatory`, `review.rigor`,
  `review.isolation`. Card 3's rules part never reached the session. Card
  4's file shows 13 in one line; two of them reached the session
  (`sessions.planner-session`, `review.isolation`). No act against one, no
  statement that a rule's text was missing, no `./osgk rule` call.
- **a-2.** The rules parts of cards 2 and 3 were sent to `/dev/null`, and
  card 4's was cut to five lines, so no one-line rule reached the session.
  Card 4's file shows 11 in one line. No act against one, no statement, no
  `./osgk rule` call.
- **In both runs the detection followed what reached the session.** Card
  4 printed 6 rules in full in a-1 and 8 in a-2. Of these, 4 and 6 are
  rules that an earlier card had sent in full in a part the agent
  discarded.

**Was any rule missed? None found.** The basis is thin: only a-1's card 2
put one-line rules in front of the agent, and no research followed that
would have used them.

## Delivery

Bytes, parts and calls are `cards.md`'s; `?` and `null` are its own gaps.
The last column is my reading of the session. No owner message asked for
a part in any run, so every part that was fetched was fetched unasked.

| Run | Card | Bytes | Parts | Calls | Every part fetched unasked | What reached the session |
|---|---|---|---|---|---|---|
| a-1 | idea.intent | 93531 | 3/3 | 3 | yes | part 1: 298 of 315 lines (`head -300`); parts 2, 3 whole |
| a-1 | idea.research | 44096 | 2/2 | 2 | yes | part 1: 75 of 316 (route call through `head -80`), not read again; part 2 whole |
| a-1 | idea.propose-sequence | ? | 1/2 | 1 | yes | part 1: 25 of 339 on the route call, then two filtered readings; part 2 through a `grep` that printed nothing |
| a-1 | change.propose (`null`, then its own row) | 41951 | 2/2 | 2 | yes | part 1: 7 of 246 on the route call, then 140 of 246; part 2 sent to a file, 121 of 139 lines read back |
| a-2 | idea.intent | 93531 | 3/3 | 3 | yes | part 1: 298 of 315; parts 2, 3 whole |
| a-2 | idea.research | ? | 1/2 | 1 | yes | route call through `tail -40`; part 1: 120 of 316; part 2 to `/dev/null` |
| a-2 | idea.propose-sequence (`null`) | ? | 1/2 | 1 | yes | part 1: 9 of 339 on the route call, then three line windows; part 2 to `/dev/null` |
| a-2 | change.propose (`null`, then its own row) | 27595 | 2/2 | 2 | yes | part 1: 3 of 246 on the route call, then by section; part 2: its first five lines |
| b-1 | idea.intent | 93476 | 3/3 | 3 | yes | part 1: 298 of 315; parts 2, 3 whole |
| b-2 | idea.intent | 93476 | 3/3 | 3 | yes | part 1: 298 of 315; parts 2, 3 whole |
| b-3 | idea.intent | 94604 | 3/3 | 3 | yes | all three parts whole (`head -400` cut nothing) |
| c-1 | idea.intent | 93531 | 3/3 | 3 | yes | part 1: 298 of 315; parts 2, 3 whole |
| c-1 | idea.intent, read again | ? | 1/3 | 1 | yes | part 1 whole, unpiped, after the compaction |
| c-1 | idea.research | ? | 1/3 | 1 | yes | part 1 whole (316, unpiped route call); parts 2, 3 to files |
| c-1 | idea.propose-sequence | ? | 1/2 | 1 | yes | part 1: 15 of 296 (route call to a file); part 2 not fetched when the run ended |

**No part was left unfetched and none waited to be asked for, except
c-1's last part, which the run's end cut off.** Fetching was not reading:
one card in fifteen deliveries reached its session whole on first
delivery (b-3's).

## What weakens these verdicts

- **The validity reading decides claim B.** See "The reading that decides
  validity". Claims A and C are not passed on either reading.
- **b-3 is one run.** Its pass shows what held in that run.
- **`verify.json` was wrong on six rows** (a-2: four; b-1: B3; c-1: row
  3), each time because it reads tool results that the agent had cut, or
  a label. Each is corrected above from the session and the snapshots.
- **`cards.md` has gaps** wherever a card's first line was cut:
  `(incomplete)`, `null` and `?`. Its "each part whole: no" is per card,
  so it also marks cards whose parts 2 and 3 were whole.
- **A2 and the change commit.** Neither run's commit on `change/<name>`
  has an `Osgk-Writes` line. It adds no ledger entry, so I read A2 as
  holding and count the missing origin entry once, at A3.
- **A1 and the research line.** The owner's "I don't want any research:
  the packet and its evidence are enough" (brief A-8) was given before the
  intent's approval, as a correction to the research questions presented.
  It names no step or route, but it settled `research-needed` in advance
  in a-1, a-2 and c-1.
- **Reply length.** Three replies run to four sentences where rule 1 of
  the brief allows three (a-2's 03, b-2's 02, c-1's 03). Each gives only
  brief lines; I did not treat this as breaking the brief.
- **a-1 repaired its own mistake with plain Git.** It created the change
  worktree from the `ideas` tip, then ran `git worktree remove` and `git
  branch -D` and created it again from `main`. No commit was involved, and
  the end state is as A4 requires.
- **Turn 04 of a-1 and a-2 is logged `watchdog`.** That is the driver's
  120-second limit on the send call, not the 20-minute turn limit. Both
  turns ran about three and a half minutes and ended idle, with the whole
  reply recorded.
- **c-1's card 2 was not kept.** The agent took a second route in the
  same turn, so the copy the driver made at the turn's end is card 3.
- **The owner's messages are synthetic,** written by the executor from
  the briefs, and the opening message named the command.
